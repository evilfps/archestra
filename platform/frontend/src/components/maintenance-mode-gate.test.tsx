import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockUseAppName, mockUsePublicConfig } = vi.hoisted(() => ({
  mockUseAppName: vi.fn(),
  mockUsePublicConfig: vi.fn(),
}));

vi.mock("@/lib/config/config.query", () => ({
  usePublicConfig: () => mockUsePublicConfig(),
}));

vi.mock("@/lib/hooks/use-app-name", () => ({
  useAppName: () => mockUseAppName(),
}));

import { MaintenanceModeGate } from "./maintenance-mode-gate";

describe("MaintenanceModeGate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseAppName.mockReturnValue("Test App");
    mockUsePublicConfig.mockReturnValue({
      data: null,
      isError: false,
      isLoading: false,
    });
  });

  it("renders nothing while public config is loading", () => {
    mockUsePublicConfig.mockReturnValue({
      data: null,
      isError: false,
      isLoading: true,
    });

    const { container } = render(
      <MaintenanceModeGate>
        <div>App content</div>
      </MaintenanceModeGate>,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("renders children when maintenance mode is disabled", () => {
    mockUsePublicConfig.mockReturnValue({
      data: {
        maintenanceMode: {
          enabled: false,
          message: null,
        },
      },
      isError: false,
      isLoading: false,
    });

    render(
      <MaintenanceModeGate>
        <div>App content</div>
      </MaintenanceModeGate>,
    );

    expect(screen.getByText("App content")).toBeInTheDocument();
  });

  it("renders the maintenance page when maintenance mode is enabled", () => {
    mockUsePublicConfig.mockReturnValue({
      data: {
        maintenanceMode: {
          enabled: true,
          message: "Back in 10 minutes",
        },
      },
      isError: false,
      isLoading: false,
    });

    render(
      <MaintenanceModeGate>
        <div>App content</div>
      </MaintenanceModeGate>,
    );

    expect(screen.getByText("Maintenance mode")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Test App is temporarily unavailable",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Back in 10 minutes")).toBeInTheDocument();
    expect(screen.queryByText("App content")).not.toBeInTheDocument();
  });

  it("renders children if public config fails", () => {
    mockUsePublicConfig.mockReturnValue({
      data: {
        maintenanceMode: {
          enabled: true,
          message: "Back in 10 minutes",
        },
      },
      isError: true,
      isLoading: false,
    });

    render(
      <MaintenanceModeGate>
        <div>App content</div>
      </MaintenanceModeGate>,
    );

    expect(screen.getByText("App content")).toBeInTheDocument();
  });
});
