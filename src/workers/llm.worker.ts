/// <reference lib="webworker" />

import { env, pipeline, type Message, type TextGenerationPipelineType } from "@huggingface/transformers";

const MODEL_ID = "onnx-community/Qwen2.5-0.5B-Instruct";
const ONNX_ASSET_BASE =
  "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0-dev.20250409-89f8206ba4/dist/";
let generator: TextGenerationPipelineType | null = null;
let loading: Promise<TextGenerationPipelineType> | null = null;
let activeDevice: "WebGPU" | "WASM" | undefined;

type RequestMessage = {
  id: number;
  type: "init" | "generate";
  task?: "roles" | "question" | "evaluate";
  input?: Record<string, unknown>;
};

const workerScope = self as DedicatedWorkerGlobalScope;

function sendStatus(
  status: string,
  progress?: number,
  detail?: string,
  device?: string,
  task?: RequestMessage["task"],
  elapsedSeconds?: number,
) {
  workerScope.postMessage({ type: "status", status, progress, detail, device, task, elapsedSeconds });
}

async function loadModel(): Promise<TextGenerationPipelineType> {
  if (generator) return generator;
  if (loading) return loading;

  loading = (async () => {
    env.useBrowserCache = true;
    env.allowLocalModels = false;
    const wasmBackend = env.backends.onnx.wasm;
    if (wasmBackend) {
      const hardwareThreads = navigator.hardwareConcurrency || 1;
      wasmBackend.numThreads = workerScope.crossOriginIsolated ? Math.max(1, Math.min(4, hardwareThreads)) : 1;
      wasmBackend.wasmPaths = ONNX_ASSET_BASE;
    }
    sendStatus("loading", 0, "Downloading model files");
    const progress_callback = (event: { status?: string; progress?: number; file?: string }) => {
      const progress = typeof event.progress === "number" && event.file?.toLowerCase().includes("model")
        ? Math.min(99, Math.round(event.progress))
        : undefined;
      sendStatus("loading", progress, event.file ? `Loading ${event.file.split("/").pop()}` : undefined);
    };

    try {
      const webgpuGenerator = await pipeline("text-generation", MODEL_ID, {
        device: "webgpu",
        dtype: "q4f16",
        progress_callback,
      });
      sendStatus("loading", 99, "Warming up WebGPU inference");
      await webgpuGenerator("Warm up the local model.", {
        max_new_tokens: 1,
        do_sample: false,
        return_full_text: false,
      });
      generator = webgpuGenerator;
      activeDevice = "WebGPU";
      sendStatus("ready", 100, "Model ready in this browser", "WebGPU");
    } catch (webgpuError) {
      sendStatus("loading", undefined, "WebGPU unavailable; switching to WASM");
      try {
        const wasmGenerator = await pipeline("text-generation", MODEL_ID, {
          device: "wasm",
          dtype: "q4",
          progress_callback,
        });
        sendStatus("loading", 99, "Warming up WASM inference");
        await wasmGenerator("Warm up the local model.", {
          max_new_tokens: 1,
          do_sample: false,
          return_full_text: false,
        });
        generator = wasmGenerator;
        activeDevice = "WASM";
        sendStatus("ready", 100, "Model ready in this browser", "WASM");
      } catch (wasmError) {
        const reason = wasmError instanceof Error ? wasmError.message : String(wasmError);
        const gpuReason = webgpuError instanceof Error ? webgpuError.message : String(webgpuError);
        throw new Error(`Could not load the local model. WebGPU: ${gpuReason}. WASM: ${reason}`);
      }
    }
    if (!generator) throw new Error("The local model did not initialize.");
    return generator;
  })();

  try {
    return await loading;
  } finally {
    loading = null;
  }
}

function textFromOutput(output: unknown): string {
  if (Array.isArray(output) && output.length) {
    const generated = output[0]?.generated_text;
    if (typeof generated === "string") return generated;
    if (Array.isArray(generated)) {
      const lastMessage = generated[generated.length - 1];
      if (typeof lastMessage?.content === "string") return lastMessage.content;
    }
  }
  throw new Error("The local model returned an unsupported response format.");
}

function parseJson<T>(text: string): T {
  const unfenced = text.replace(/```(?:json)?/gi, "").trim();
  try {
    return JSON.parse(unfenced) as T;
  } catch {
    const start = unfenced.indexOf("{");
    const end = unfenced.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(unfenced.slice(start, end + 1)) as T;
    }
    throw new Error("The model response was not valid JSON. Please try again.");
  }
}

function createPrompt(task: RequestMessage["task"], input: Record<string, unknown>) {
  const payload = JSON.stringify(input);
  let instruction: string;
  let context: string;
  if (task === "roles") {
    instruction = `Match this student's interests and skills to 3 distinct entries in availableRoles. Return ONLY compact JSON: {"roles":[{"title":"exact role title","fitScore":80,"reason":"short profile-specific fit"}]}. Use integer fitScore 55-98. No prose or markdown.`;
    context = `Student profile: ${payload}`;
  } else if (task === "question") {
    const role = String(input.role ?? "the target role");
    const gaps = Array.isArray(input.skillGaps) ? input.skillGaps.filter((item): item is string => typeof item === "string") : [];
    const focus = gaps[0] ?? "a core technical responsibility";
    instruction = `You are a technical hiring manager interviewing for ${role}. Ask exactly ONE clear, natural question about ${focus}. It must be a complete question ending in "?". Return ONLY JSON: {"question":"..."} Do not include an answer, explanation, or extra text.`;
    context = `Candidate background: ${payload}`;
  } else if (task === "evaluate") {
    instruction = `You are a fair technical interviewer. Evaluate the candidate's answer to the question for the stated role. Return only valid JSON with exactly these keys: {"readinessScore":6,"strengths":["..."],"missingConcepts":["..."],"idealResponse":"..."}. Use an integer score from 1 to 10, at most 2 strengths, at most 3 missing concepts, and an ideal response under 45 words.`;
    context = `Candidate and answer: ${payload}`;
  } else {
    throw new Error("Unknown model task.");
  }
  return [
    { role: "system", content: instruction },
    { role: "user", content: context },
  ] satisfies Message[];
}

function validateResult(task: RequestMessage["task"], value: unknown, input: Record<string, unknown>) {
  if (task === "question") {
    const result = value && typeof value === "object" ? (Array.isArray(value) ? value[0] : value) as Record<string, unknown> : {};
    const question = firstString(result, ["question", "interviewQuestion", "interview_question", "questionText", "question_text", "prompt"])
      ?? (typeof value === "string" ? value.trim() : "");
    if (!question || !isUsableQuestion(question)) {
      throw new Error("The model did not return a usable interview question. Please retry.");
    }
    const context = firstString(result, ["context", "competency", "skillAssessed", "skill_assessed", "focus"]);
    const gaps = Array.isArray(input.skillGaps) ? input.skillGaps.filter((item): item is string => typeof item === "string") : [];
    return {
      question,
      context: context ?? (gaps.length ? `Focus area: ${gaps.slice(0, 2).join(", ")}` : `Role: ${String(input.role ?? "target role")}`),
    };
  }
  if (!value || typeof value !== "object") throw new Error("The model response did not contain the expected data.");
  const result = (Array.isArray(value) ? value[0] : value) as Record<string, unknown> | undefined;
  if (!result || typeof result !== "object") throw new Error("The model response did not contain the expected data.");
  if (task === "roles") {
    const rawRoles = findRoleList(value);
    if (!rawRoles?.length) throw new Error("The model did not return any role recommendations. Please retry.");
    const available = Array.isArray(input.availableRoles) ? input.availableRoles as string[] : null;
    const roles = rawRoles.map((item) => {
      if (!item || typeof item !== "object") return null;
      const role = item as Record<string, unknown>;
      const title = role.title ?? role.role ?? role.name;
      const reason = role.reason ?? role.explanation ?? role.rationale;
      if (typeof title !== "string") return null;
      const canonicalTitle = available?.find((name) => name.toLowerCase() === title.trim().toLowerCase()) ?? title.trim();
      if (available && !available.some((name) => name.toLowerCase() === canonicalTitle.toLowerCase())) return null;
      const numericScore = Number(role.fitScore ?? role.fit_score ?? role.score);
      return {
        title: canonicalTitle,
        reason: typeof reason === "string" ? reason : "Recommended from your profile and selected interests.",
        fitScore: Number.isFinite(numericScore) ? Math.max(0, Math.min(100, Math.round(numericScore))) : 0,
      };
    }).filter(Boolean);
    if (!roles.length) throw new Error("The model returned unsupported role names. Please retry.");
    return { roles };
  }
  if (task === "evaluate") {
    const idealResponse = firstString(result, ["idealResponse", "ideal_response", "sampleAnswer", "sample_answer", "modelAnswer", "model_answer"]);
    if (!idealResponse) {
      throw new Error("The model did not return a complete evaluation. Please retry.");
    }
    const strengths = stringList(result, ["strengths", "keyStrengths", "key_strengths"]);
    const missingConcepts = stringList(result, ["missingConcepts", "missing_concepts", "improvements", "gaps"]);
    return {
      readinessScore: Math.max(1, Math.min(10, Math.round(Number(result.readinessScore ?? result.readiness_score ?? result.score) || 1))),
      strengths,
      missingConcepts,
      idealResponse,
    };
  }
  throw new Error("Unknown model task.");
}

function firstString(record: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    if (typeof record[key] === "string" && (record[key] as string).trim()) return (record[key] as string).trim();
  }
  return undefined;
}

function stringList(record: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = record[key];
    if (Array.isArray(value)) return value.filter((item): item is string => typeof item === "string");
    if (typeof value === "string" && value.trim()) return [value.trim()];
  }
  return [];
}

function extractQuestion(text: string) {
  const cleaned = text.replace(/```(?:json)?/gi, "").trim();
  const labeled = cleaned.match(/(?:question|interview[_ ]?question|prompt)\s*["']?\s*:\s*["']?([^}\n]+)/i);
  let candidate = (labeled?.[1] ?? cleaned).replace(/^["'\s{]+|["'\s}]+$/g, "").trim();
  const questionMark = candidate.indexOf("?");
  if (questionMark >= 0) candidate = candidate.slice(0, questionMark + 1).trim();
  return isUsableQuestion(candidate) ? candidate : null;
}

function isUsableQuestion(question: string) {
  const cleaned = question.replace(/\s+/g, " ").trim();
  const words = cleaned.match(/[a-z0-9]+/gi) ?? [];
  const uniqueWords = new Set(words.map((word) => word.toLowerCase()));
  return cleaned.length >= 18
    && cleaned.length <= 240
    && cleaned.endsWith("?")
    && words.length >= 5
    && uniqueWords.size / words.length >= 0.55;
}

function findRoleList(value: unknown): unknown[] | undefined {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "object") return undefined;
  const record = value as Record<string, unknown>;
  const preferred = ["roles", "recommendations", "recommended_roles", "role_recommendations"];
  for (const key of preferred) {
    if (Array.isArray(record[key])) return record[key] as unknown[];
  }
  for (const nested of Object.values(record)) {
    if (Array.isArray(nested)) return nested;
    const found = findRoleList(nested);
    if (found) return found;
  }
  return undefined;
}

async function generateStructuredResponse(
  model: TextGenerationPipelineType,
  task: NonNullable<RequestMessage["task"]>,
  input: Record<string, unknown>,
) {
  let responseText = "";
  try {
    const output = await model(createPrompt(task, input), {
      max_new_tokens: task === "evaluate" ? 96 : task === "question" ? 48 : 72,
      do_sample: task === "question",
      ...(task === "question" ? { temperature: 0.7, top_p: 0.9 } : {}),
      return_full_text: false,
    });
    responseText = textFromOutput(output);
    try {
      return validateResult(task, parseJson(responseText), input);
    } catch (error) {
      if (task === "question") {
        const extracted = extractQuestion(responseText);
        if (extracted) return validateResult(task, { question: extracted }, input);
      }
      throw error;
    }
  } catch (error) {
    const lastError = error instanceof Error ? error : new Error(String(error));
    if (task === "evaluate") return buildFallbackEvaluation(input);
    if (task !== "question") throw lastError;
  }

  if (task === "question") {
    const role = String(input.role ?? "your target role");
    const gaps = Array.isArray(input.skillGaps) ? input.skillGaps.filter((item): item is string => typeof item === "string") : [];
    const focus = gaps[0] ?? "a core technical responsibility";
    return {
      question: `How would you apply ${focus} to solve a real challenge in a ${role} role?`,
      context: `Fallback question: the local model did not return a valid interview question. Focus area: ${focus}.`,
    };
  }
  throw new Error("The local model did not return a valid response.");
}

function buildFallbackEvaluation(input: Record<string, unknown>) {
  const answer = String(input.answer ?? "").trim();
  const question = String(input.question ?? "");
  const role = String(input.role ?? "the target role");
  const gaps = Array.isArray(input.skillGaps) ? input.skillGaps.filter((item): item is string => typeof item === "string") : [];
  const focus = gaps[0] ?? role;
  const answerWordList = answer.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const answerWords = new Set(answerWordList);
  const focusWords = (focus.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((word) => word.length > 3);
  const addressesFocus = focusWords.some((word) => answerWords.has(word));
  const describesStep = /\b(first|then|next|identify|find|inspect|configure|compare|isolate|measure|document|prioritize|remediate|deploy|monitor|test|verify)\b/i.test(answer);
  const verifiesOutcome = /\b(verify|validate|confirm|monitor|test|check|measure|review)\b/i.test(answer);
  const explainsTradeoff = /\b(trade[- ]?off|risk|impact|priority|because|so that)\b/i.test(answer);
  const wordCount = answerWordList.length;
  const securityFocused = /\b(vulnerab|exploit|attack|penetration|scan|security|threat|weakness)\w*\b/i.test(`${question} ${focus} ${answer}`);
  const readinessScore = Math.min(
    10,
    2 + Number(addressesFocus) * 2 + Number(describesStep) * 2 + Number(verifiesOutcome) * 2 + Number(explainsTradeoff) + Number(wordCount >= 30),
  );
  const strengths = securityFocused
    ? ["You identified vulnerability discovery as a relevant goal."]
    : addressesFocus
      ? [`You connected your answer to ${focus}.`]
      : ["You gave a direct response to the scenario."];
  const missingConcepts = securityFocused
    ? [
      "Confirm authorization and assessment scope before testing.",
      "Explain how you would prioritize findings and recommend remediation.",
      "Describe how you would verify fixes safely.",
    ]
    : [
      `Explain one concrete step for ${focus}.`,
      "Name the signals or criteria you would use to assess the result.",
      "Describe how you would verify the outcome and explain key trade-offs.",
    ];
  const idealResponse = securityFocused
    ? "I would first confirm authorization and scope. Then I would use approved checks to identify and prioritize weaknesses, document findings, recommend remediation, and verify fixes safely."
    : `I would clarify the goal, describe a specific ${focus} approach, explain key trade-offs, and verify the outcome with a measurable result.`;

  return {
    readinessScore,
    strengths,
    missingConcepts,
    idealResponse,
    fallbackNotice: "The local model returned an unreadable evaluation. This score uses a simple on-device rubric, not an AI assessment.",
  };
}

let inferenceQueue: Promise<void> = Promise.resolve();

async function handleMessage(message: RequestMessage) {
  let progressTimer: ReturnType<typeof setInterval> | undefined;
  try {
    const model = await loadModel();
    if (message.type === "init") {
      workerScope.postMessage({ id: message.id, ok: true, result: { ready: true } });
      return;
    }
    if (!message.task || !message.input) throw new Error("A task and input are required.");
    const startedAt = Date.now();
    sendStatus("generating", undefined, "Generating a response", undefined, message.task, 0);
    progressTimer = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
      sendStatus("generating", undefined, "Generating a response", undefined, message.task, elapsedSeconds);
    }, 1000);
    const result = await generateStructuredResponse(model, message.task, message.input);
    clearInterval(progressTimer);
    progressTimer = undefined;
    sendStatus("ready", 100, "Model ready in this browser", activeDevice);
    workerScope.postMessage({ id: message.id, ok: true, result });
  } catch (error) {
    if (progressTimer) clearInterval(progressTimer);
    const messageText = error instanceof Error ? error.message : String(error);
    if (!generator) sendStatus("error", undefined, messageText);
    else sendStatus("ready", 100, "Model ready; the last request could not be completed", activeDevice);
    workerScope.postMessage({ id: message.id, ok: false, error: messageText });
  }
}

workerScope.addEventListener("message", (event: MessageEvent<RequestMessage>) => {
  const message = event.data;
  inferenceQueue = inferenceQueue.then(() => handleMessage(message));
});

export {};
