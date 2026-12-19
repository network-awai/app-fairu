// Shared formatting and Japanese explanations for the Fairu React screens.
export function formatBytes(bytes: unknown): string {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n < 0) return "—";
  if (n < 1000) return `${n} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let v = n / 1000;
  let i = 0;
  while (v >= 1000 && i < units.length - 1) { v /= 1000; i++; }
  return `${v >= 100 ? Math.round(v) : v.toFixed(1)} ${units[i]}`;
}
const dateTime = new Intl.DateTimeFormat("ja-JP", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
export function formatDateTime(value: unknown): string {
  const ms = Date.parse(String(value ?? ""));
  return Number.isFinite(ms) ? dateTime.format(ms) : "—";
}
const REASONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/state-unavailable/, "保存データを読み込めませんでした。データは消さずに残しています。"],
  [/save-failed|state-conflict|storage-unavailable|data-too-large/, "保存できませんでした。もう一度お試しください。"],
  [/Green-Cross/, "端末の外への送信は許可されていません。"],
  [/Credential Cards/, "パスワードや鍵などの秘密情報は保存できません。"],
  [/(?<!access )already exists/, "同じ名前のものがすでにあります。"],
  [/already in that folder/, "すでにそのフォルダにあります。"],
  [/Duplicate .* primary key/, "同じものがすでにあります。"],
  [/points to a missing|No .* with|No .* to copy from/, "対象が見つかりません。"],
  [/Missing required parameter|must be one of|non-negative/, "入力内容を確認してください。"],
  [/needs .* or |has .*=/, "今の状態ではこの操作はできません。"],
];
export function reasonOf(err: unknown): string {
  const e = err as { validation?: { submissionCriteria?: Array<{ configuredFailureMessage?: string }> }; message?: string };
  return e?.validation?.submissionCriteria?.map((c) => c.configuredFailureMessage).filter(Boolean).join(" ") || e?.message || String(err);
}
export function toJapanese(reason: string): string {
  return REASONS.find(([re]) => re.test(reason))?.[1] ?? "この操作はできませんでした。";
}
