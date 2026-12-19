// Compatibility kit for existing Fairu screens. Presentation primitives are
// the shared @awai/ui React adapter and @osdk/react-components; actions use
// the single validation-first wrapper in awai-osdk/osdk.tsx.
import { ActionButton, SkeletonBar } from "@osdk/react-components/primitives";
import { Button as AwaiButton, Field as AwaiField, Heading, Stack, Status } from "@awai/ui/react";
import { useCallback, useId, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { useAction as validatedAction, useAwai, newId, nowIso, reasonOf, toJapanese } from "../awai-osdk/osdk";

export { newId, nowIso };
export { formatBytes, formatDateTime } from "../format";
export { reasonOf, toJapanese };
export { useAwai };
export const useApp = useAwai;
export function useAction(def: Parameters<typeof validatedAction>[0]) {
  const { run, pending } = validatedAction(def);
  return { run, pending };
}
export function useOpenInApp() {
  const { host, notify } = useAwai();
  return useCallback(async (app: Parameters<typeof host.openObject>[0], ref: Parameters<typeof host.openObject>[1]) => {
    const result = await host.openObject(app, ref);
    if (result === "opened") return;
    notify(result === "not-installed" ? "ほかのアプリが見つかりません。Awai ストアから入れてください。" : "この画面からはほかのアプリを開けません。", "error");
  }, [host, notify]);
}
export function AppProvider({ children }: { host?: unknown; reasons?: unknown; children: ReactNode }) {
  return <>{children}</>;
}
export function AppBar({ title, onBack, actions }: { title: string; onBack?: () => void; actions?: ReactNode }) {
  return <header className="app-bar"><AwaiButton variant="text" onClick={onBack} aria-label="戻る">←</AwaiButton><Heading level={1} className="app-bar__title">{title}</Heading><div>{actions}</div></header>;
}
export interface Tab<K extends string> { readonly key: K; readonly label: string; readonly icon: string; }
export function BottomNav<K extends string>({ tabs, current, onSelect, label }: { tabs: readonly Tab<K>[]; current: K; onSelect: (k: K) => void; label: string }) {
  return <nav className="awai-navigation" aria-label={label}><ul>{tabs.map((t) => <li key={t.key}><a href={`#${t.key}`} aria-current={t.key === current ? "page" : undefined} onClick={(e) => { e.preventDefault(); onSelect(t.key); }}>{t.label}</a></li>)}</ul></nav>;
}
export function Button({ kind = "tonal", destructive, children, ...rest }: { kind?: "primary" | "tonal" | "text"; destructive?: boolean; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const variant = kind === "text" ? "text" : kind === "primary" ? "primary" : "tonal";
  return <AwaiButton variant={variant} destructive={destructive} {...rest}>{children}</AwaiButton>;
}
export { ActionButton, SkeletonBar, Stack, Status, Heading };
export function Empty({ children }: { children: ReactNode }) { return <p className="awai-muted">{children}</p>; }
export function Loading({ what }: { what: string }) { return <Stack><Status>{`${what}を読み込んでいます。`}</Status><SkeletonBar width="72%" height={16} /></Stack>; }
export function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return <button type="button" className="chip" aria-pressed={selected} onClick={onClick}>{children}</button>;
}
export function Dialog({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="fairu-dialog-backdrop">
      <section className="fairu-dialog" role="dialog" aria-modal="true" aria-label={title}>
        <Heading level={2}>{title}</Heading>
        <div>{children}</div>
        {footer ? <div className="toolbar">{footer}</div> : null}
        <ActionButton aria-label="Close dialog" appearance="minimal" onClick={onClose}>閉じる</ActionButton>
      </section>
    </div>
  );
}
export function Field({ label, hint, children }: { label: string; hint?: string; children: (id: string) => ReactNode }) {
  const id = useId();
  return <AwaiField id={id} label={label} hint={hint}>{() => children(id)}</AwaiField>;
}
export function TextPrompt({ title, label, initial = "", submitLabel = "保存", onSubmit, onClose }: { title: string; label: string; initial?: string; submitLabel?: string; onSubmit: (value: string) => Promise<boolean> | boolean; onClose: () => void }) {
  const [value, setValue] = useState(initial); const [busy, setBusy] = useState(false);
  const submit = async () => { if (!value.trim()) return; setBusy(true); const ok = await onSubmit(value.trim()); setBusy(false); if (ok) onClose(); };
  return <Dialog title={title} onClose={onClose} footer={<><Button kind="text" onClick={onClose}>キャンセル</Button><ActionButton variant="primary" disabled={!value.trim() || busy} onClick={submit}>{submitLabel}</ActionButton></>}><Field label={label}>{(id) => <input id={id} value={value} maxLength={160} onChange={(e) => setValue(e.target.value)} />}</Field></Dialog>;
}
export function Confirm({ title, body, confirmLabel, destructive, onConfirm, onClose }: { title: string; body: ReactNode; confirmLabel: string; destructive?: boolean; onConfirm: () => Promise<boolean> | boolean; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  return <Dialog title={title} onClose={onClose} footer={<><Button kind="text" onClick={onClose}>キャンセル</Button><AwaiButton variant="primary" disabled={busy} onClick={async () => { setBusy(true); const ok = await onConfirm(); setBusy(false); if (ok) { onClose(); } }}>{confirmLabel}</AwaiButton></>}><p>{body}</p></Dialog>;
}
