"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  Server,
  Database,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import {
  getBackendHealth,
  getDatabaseHealth,
} from "@/lib/api";

type ServiceStatus = "checking" | "online" | "offline";

interface StatusItemProps {
  title: string;
  description: string;
  status: ServiceStatus;
  icon: typeof Server;
  onlineLabel: string;
}

function StatusItem({
  title,
  description,
  status,
  icon: Icon,
  onlineLabel,
}: StatusItemProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/40 p-4">
      <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-brand-dark">
          {title}
        </p>

        <p className="text-xs text-muted-foreground">
          {description}
        </p>
      </div>

      {status === "checking" && (
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <LoaderCircle className="h-4 w-4 animate-spin" />
          Checking
        </span>
      )}

      {status === "online" && (
        <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          {onlineLabel}
        </span>
      )}

      {status === "offline" && (
        <span className="flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-4 w-4" />
          Unavailable
        </span>
      )}
    </div>
  );
}

export function SystemStatus() {
  const [backend, setBackend] =
    useState<ServiceStatus>("checking");

  const [database, setDatabase] =
    useState<ServiceStatus>("checking");

  const [loading, setLoading] = useState(true);

  const [lastChecked, setLastChecked] =
    useState<string | null>(null);

  const checkStatus = useCallback(async () => {
    setLoading(true);
    setBackend("checking");
    setDatabase("checking");

    const [backendResult, databaseResult] =
      await Promise.allSettled([
        getBackendHealth(),
        getDatabaseHealth(),
      ]);

    setBackend(
      backendResult.status === "fulfilled" &&
        backendResult.value.data.status === "healthy"
        ? "online"
        : "offline"
    );

    setDatabase(
      databaseResult.status === "fulfilled" &&
        databaseResult.value.data.status === "connected"
        ? "online"
        : "offline"
    );

    setLastChecked(new Date().toLocaleTimeString());
    setLoading(false);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void checkStatus();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [checkStatus]);

  return (
    <section
      className="glass-card rounded-3xl p-5 sm:p-6"
      aria-label="System status"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
            <Activity className="h-5 w-5" />
          </div>

          <div>
            <h2 className="font-bold text-brand-dark">
              System Status
            </h2>

            <p className="text-xs text-muted-foreground">
              Live service connectivity
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void checkStatus()}
          disabled={loading}
          aria-label="Refresh system status"
          title="Refresh system status"
          className="rounded-xl border border-white/70 bg-white/50 p-3 text-indigo-600 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              loading ? "animate-spin" : ""
            }`}
          />
        </button>
      </div>

      <div
        className="space-y-3"
        aria-live="polite"
        aria-busy={loading}
      >
        <StatusItem
          title="Backend API"
          description="FastAPI service"
          status={backend}
          icon={Server}
          onlineLabel="Online"
        />

        <StatusItem
          title="Cloud Database"
          description="Supabase PostgreSQL"
          status={database}
          icon={Database}
          onlineLabel="Connected"
        />
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        {loading
          ? "Checking service connectivity..."
          : `Last checked: ${lastChecked}`}
      </p>
    </section>
  );
}