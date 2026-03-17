"use client";

import { useEffect, useState } from "react";
import { getHealth } from "@/services/health-service";

export function BackendStatus() {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");

  useEffect(() => {
    getHealth()
      .then(() => setStatus("ok"))
      .catch(() => setStatus("error"));
  }, []);

  if (status === "idle") return null;

  return (
    <div
      className="rounded-full border border-zinc-700 px-3 py-1.5 text-[12px] text-zinc-400"
      role="status"
      aria-label={status === "ok" ? "Backend connected" : "Backend unavailable"}
    >
      {status === "ok" ? "API connected" : "API offline"}
    </div>
  );
}
