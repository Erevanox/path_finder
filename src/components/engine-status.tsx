"use client";

import { useEffect, useState } from "react";
import { Cpu, LoaderCircle, WifiOff } from "lucide-react";
import { subscribeToEngine, type EngineStatus } from "@/lib/llm-client";

export function EngineStatusPill() {
  const [engine, setEngine] = useState<EngineStatus>({
    status: "idle",
    progress: 0,
    detail: "Waiting to initialize",
  });

  useEffect(() => {
    const unsubscribe = subscribeToEngine(setEngine);
    return () => unsubscribe();
  }, []);

  const ready = engine.status === "ready";
  const failed = engine.status === "error";
  const generating = engine.status === "generating";
  const Icon = ready ? Cpu : failed ? WifiOff : LoaderCircle;
  const label = ready
    ? `AI Engine · ${engine.device ?? "Ready"}`
    : failed
      ? "AI Engine · Error"
      : generating
        ? `AI · Thinking ${engine.elapsedSeconds ?? 0}s`
        : `AI Engine · ${engine.progress}%`;

  return (
    <div
      className={`engine-pill ${ready ? "engine-ready" : failed ? "engine-error" : generating ? "engine-generating" : ""}`}
      title={engine.detail}
      aria-live="polite"
    >
      <Icon size={14} className={!ready && !failed ? "spin" : ""} />
      <span>{label}</span>
      {ready && <span className="engine-dot" />}
    </div>
  );
}
