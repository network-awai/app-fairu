import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FairuScreen, type ScreenState } from "../../src/FairuScreen.js";
import { CONSENT_SELECTOR, createConsentBroker, shareThroughCanonicalConsent } from "../../src/awai-osdk/osdk.js";

const labels: Record<ScreenState, string> = {
  loading: "ファイルを読み込んでいます。", empty: "ファイルはまだありません。", denied: "ファイルを表示できません。",
  error: "ファイルを読み込めませんでした。", stale: "ファイルが古い可能性があります。", unknown: "ファイルの状態を確認できません。",
};

describe("FairuScreen", () => {
  it.each(Object.entries(labels) as Array<[ScreenState, string]>)('renders %s distinctly', (state, label) => {
    render(<FairuScreen forcedState={state} />);
    expect(screen.getByRole("heading", { name: label })).toBeInTheDocument();
    expect(screen.getByText(state)).toBeInTheDocument();
  });
  it("does not show zero for an unconfirmed state", () => {
    render(<FairuScreen forcedState="unknown" />);
    expect(screen.queryByText(/0 件|0件/)).not.toBeInTheDocument();
  });
  it("declares its consent operation through kotoba-client-runtime", () => {
    const operation = createConsentBroker(async () => ({ shared: true })).operations[0] as { consent: string; endpoint: { "browser-action": string } };
    expect(CONSENT_SELECTOR).toMatchObject({ capability: "awai.fairu.share", service: "user-selected-app", operation: "share-folder" });
    expect(operation.consent).toBe("each-operation");
    expect(operation.endpoint["browser-action"]).toBe("share");
  });
});
