// React glue between the generated OSDK client and the on-device engine.
// Screens use the public @osdk/react hooks; this adapter owns only context,
// notices and the validation receipt required before every execution.
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Client } from "@osdk/client";
import { OsdkProvider, useObservableClient, useOsdkAction } from "@osdk/react";
import { createClientConsentHost, createClientOperationBroker, type ClientOperationBroker } from "../../vendor/awai-ui/kotoba-client-runtime.js";
import type { AwaiHost } from "../osdk/awaiHost";
import type { LocalOntologyEngine } from "../osdk/localOntologyEngine";

interface AwaiContextValue {
  readonly engine: LocalOntologyEngine;
  readonly host: AwaiHost;
  readonly notify: (text: string, tone?: "info" | "error") => void;
}

const AwaiContext = createContext<AwaiContextValue | null>(null);

export function useAwai(): AwaiContextValue {
  const value = useContext(AwaiContext);
  if (!value) throw new Error("AwaiProvider is missing");
  return value;
}

export function AwaiProvider(props: { client: Client; engine: LocalOntologyEngine; host: AwaiHost; children: ReactNode }) {
  const [notice, setNotice] = useState<{ text: string; tone: "info" | "error" } | null>(null);
  const notify = useCallback((text: string, tone: "info" | "error" = "info") => setNotice({ text, tone }), []);
  const value = useMemo(() => ({ engine: props.engine, host: props.host, notify }), [props.engine, props.host, notify]);
  return (
    <OsdkProvider client={props.client}>
      <AwaiContext.Provider value={value}>
        {props.children}
        <p className={notice?.tone === "error" ? "kit-toast app-notice--error" : "kit-toast"} role="status" aria-live="polite">
          {notice?.text ?? ""}
        </p>
      </AwaiContext.Provider>
    </OsdkProvider>
  );
}

export function reasonOf(err: unknown): string {
  const value = err as { validation?: { submissionCriteria?: Array<{ configuredFailureMessage?: string }> }; message?: string };
  return value?.validation?.submissionCriteria?.map((c) => c.configuredFailureMessage).filter(Boolean).join(" ") || value?.message || String(err);
}

const MESSAGES: ReadonlyArray<readonly [RegExp, string]> = [
  [/already exists/, "同じ名前のものがすでにあります。"],
  [/Duplicate .* primary key/, "同じものがすでにあります。"],
  [/points to a missing|No .* with|No .* to copy from/, "対象が見つかりません。"],
  [/already in that folder/, "すでにそのフォルダにあります。"],
  [/needs .* or |has .*=/, "今の状態ではこの操作はできません。"],
  [/Green-Cross/, "端末の外への送信は許可されていません。"],
  [/Credential Cards/, "パスワードや鍵などの秘密情報は保存できません。"],
];

export function toJapanese(reason: string): string {
  return MESSAGES.find(([pattern]) => pattern.test(reason))?.[1] ?? "この操作はできませんでした。";
}

/** Runs VALIDATE_ONLY and applies the identical payload only after a VALID receipt. */
export function useAction(def: Parameters<typeof useOsdkAction>[0]) {
  const action = useOsdkAction(def);
  const observable = useObservableClient();
  const { notify } = useAwai();
  const run = useCallback(async (params: Record<string, unknown>, done?: string): Promise<boolean> => {
    try {
      const validation = await action.validateAction(params as never);
      if (!validation || (validation as { result?: string }).result !== "VALID") {
        throw new Error(reasonOf({ validation }));
      }
      await action.applyAction(params as never);
      if (done) notify(done);
      return true;
    } catch (err) {
      notify(toJapanese(reasonOf(err)), "error");
      return false;
    }
  }, [action, observable, notify]);
  return { run, pending: action.isPending };
}

export function newId(prefix: string): string {
  const bytes = new Uint8Array(6);
  globalThis.crypto.getRandomValues(bytes);
  return `${prefix}-${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")}`;
}

export const nowIso = () => new Date().toISOString();

export const CONSENT_SELECTOR = Object.freeze({ capability: "awai.fairu.share", service: "user-selected-app", operation: "share-folder" });
export function consentOperation() {
  return Object.freeze({ ...CONSENT_SELECTOR, consent: "each-operation", "data-categories": Object.freeze(["folder-name"]), endpoint: Object.freeze({ "browser-action": "share", recipient: "user-selected-app" }), disclosure: Object.freeze({ recipient: "利用者がこの端末で選ぶアプリ", country: "JP", data: Object.freeze(["フォルダ名"]), "special-care": false, purpose: "選んだアプリにフォルダへの許可を共有する", frequency: "one-time" }) });
}
export function createConsentBroker(onApprove: (payload: { folderId: string }) => Promise<unknown>): ClientOperationBroker {
  const operation = consentOperation();
  const descriptor = Object.freeze({ schema: "kotoba.app.client-runtime.v1", target: "browser", profile: "restricted-wasm-v1", entry: "index.html", "local-state": { adapter: "memory", schema: "awai.fairu.consent.v1", version: 1 }, workers: [], operations: [operation] });
  return createClientOperationBroker({ runtime: descriptor, requestedCapabilities: [CONSENT_SELECTOR.capability], approvedOperations: descriptor.operations, hostSupportedOperations: [[CONSENT_SELECTOR.capability, CONSENT_SELECTOR.service, CONSENT_SELECTOR.operation]], consentHost: createClientConsentHost(), browserAdapters: { [CONSENT_SELECTOR.service]: { [CONSENT_SELECTOR.operation]: async ({ payload }: { payload: { folderId: string } }) => onApprove(payload) } } });
}
export async function shareThroughCanonicalConsent(folderId: string, onApprove: (payload: { folderId: string }) => Promise<unknown>) {
  return createConsentBroker(onApprove).invoke(CONSENT_SELECTOR, { folderId });
}
