"use client";

import type React from "react";
import { usePublicConfig } from "@/lib/config/config.query";
import { useAppName } from "@/lib/hooks/use-app-name";

interface MaintenanceModeGateProps {
  children: React.ReactNode;
}

export function MaintenanceModeGate({ children }: MaintenanceModeGateProps) {
  const { data, isError, isLoading } = usePublicConfig();
  const appName = useAppName();
  const maintenanceMode = data?.maintenanceMode;

  if (isLoading && !data) {
    return null;
  }

  if (!isError && maintenanceMode?.enabled) {
    return (
      <main className="min-h-screen w-full bg-background text-foreground flex items-center justify-center px-6">
        <section className="w-full max-w-xl text-center space-y-4">
          <p className="text-sm font-medium text-muted-foreground">
            Maintenance mode
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">
            {appName} is temporarily unavailable
          </h1>
          <p className="text-base leading-7 text-muted-foreground whitespace-pre-wrap">
            {maintenanceMode.message}
          </p>
        </section>
      </main>
    );
  }

  return <>{children}</>;
}
