"use client";

export type EngineStatus = {
  status: "idle" | "loading" | "generating" | "ready" | "error";
  progress: number;
  detail: string;
  device?: string;
  task?: "roles" | "question" | "evaluate";
  elapsedSeconds?: number;
};

type PendingRequest = {
  resolve: (value: unknown) => void;
  reject: (reason: Error) => void;
};

const listeners = new Set<(status: EngineStatus) => void>();
const pending = new Map<number, PendingRequest>();
let worker: Worker | null = null;
let nextId = 1;
let currentStatus: EngineStatus = { status: "idle", progress: 0, detail: "Waiting to initialize" };

function publish(status: EngineStatus) {
  currentStatus = status;
  listeners.forEach((listener) => listener(status));
}

function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL("../workers/llm.worker.ts", import.meta.url), { type: "module" });
  worker.addEventListener("message", (event: MessageEvent) => {
    const data = event.data;
    if (data.type === "status") {
      publish({
        status: data.status,
        progress: typeof data.progress === "number" ? data.progress : currentStatus.progress,
        detail: data.detail ?? currentStatus.detail,
        device: data.device,
        task: data.task,
        elapsedSeconds: data.elapsedSeconds,
      });
      return;
    }
    const request = pending.get(data.id);
    if (!request) return;
    pending.delete(data.id);
    if (data.ok) request.resolve(data.result);
    else request.reject(new Error(data.error ?? "The local model request failed."));
  });
  worker.addEventListener("error", (event) => {
    const error = new Error(event.message || "The local AI worker failed.");
    worker = null;
    pending.forEach((request) => request.reject(error));
    pending.clear();
    publish({ status: "error", progress: currentStatus.progress, detail: error.message });
  });
  return worker;
}

function request<T>(message: Record<string, unknown>): Promise<T> {
  const id = nextId++;
  return new Promise<T>((resolve, reject) => {
    pending.set(id, { resolve: resolve as (value: unknown) => void, reject });
    getWorker().postMessage({ ...message, id });
  });
}

export function subscribeToEngine(listener: (status: EngineStatus) => void, initialize = true) {
  listeners.add(listener);
  listener(currentStatus);
  if (initialize) request({ type: "init" }).catch(() => undefined);
  return () => {
    listeners.delete(listener);
  };
}

export function askLocalModel<T>(task: "roles" | "question" | "evaluate", input: Record<string, unknown>) {
  return request<T>({ type: "generate", task, input });
}
