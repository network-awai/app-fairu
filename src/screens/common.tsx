// Fairu parts used by several screens: entry rows, the folder picker and
// labels for the closed vocabularies in osdk/enums.mts.
import { Entry, Folder, Volume } from "@app/osdk";
import type { Osdk } from "@osdk/client";
import { useOsdkObjects } from "@osdk/react";
import { useMemo, useState } from "react";
import { Button, Dialog, Empty, formatBytes, formatDateTime } from "../ui/kit";

export type EntryObj = Osdk.Instance<Entry>;
export type FolderObj = Osdk.Instance<Folder>;
export type VolumeObj = Osdk.Instance<Volume>;

export const CATEGORY_LABEL: Readonly<Record<string, string>> = {
  image: "画像",
  video: "動画",
  audio: "音声",
  document: "文書",
  apk: "アプリ",
  archive: "圧縮ファイル",
  other: "その他",
};
export const CATEGORY_ICON: Readonly<Record<string, string>> = {
  image: "🖼",
  video: "🎞",
  audio: "♪",
  document: "📄",
  apk: "▣",
  archive: "🗜",
  other: "•",
};
export const VOLUME_KIND_LABEL: Readonly<Record<string, string>> = {
  internal: "内部ストレージ",
  "sd-card": "SD カード",
  usb: "USB ドライブ",
  hozon: "Awai Drive",
};
export const PROVIDER_KIND_LABEL: Readonly<Record<string, string>> = {
  "local-fs": "この端末",
  "document-provider": "ほかのアプリの保存場所",
  hozon: "Awai Drive",
};

export function EntryRow({ entry, onOpen, actions }: { entry: EntryObj; onOpen?: () => void; actions?: React.ReactNode }) {
  return (
    <li className="row">
      <span className="row__icon" aria-hidden="true">
        {CATEGORY_ICON[String(entry.category)] ?? "•"}
      </span>
      <button type="button" className="row__main" onClick={onOpen} disabled={!onOpen}>
        <span className="row__title">{entry.entryName}</span>
        <span className="row__meta">
          {formatBytes(entry.sizeBytes)} · {formatDateTime(entry.modifiedAt)}
          {entry.isHidden ? " · 隠しファイル" : ""}
        </span>
      </button>
      {actions ? <span className="row__actions">{actions}</span> : null}
    </li>
  );
}

export function EntryList({ entries, onOpen, empty, actions }: { entries: EntryObj[] | undefined; onOpen?: (e: EntryObj) => void; empty: string; actions?: (e: EntryObj) => React.ReactNode }) {
  if (!entries) return null;
  if (entries.length === 0) return <Empty>{empty}</Empty>;
  return (
    <ul className="row-list">
      {entries.map((e) => (
        <EntryRow key={e.entryId} entry={e} onOpen={onOpen ? () => onOpen(e) : undefined} actions={actions?.(e)} />
      ))}
    </ul>
  );
}

/** Pick a destination folder on a mounted volume. */
export function FolderPicker({ title, excludeFolderId, onPick, onClose }: { title: string; excludeFolderId?: string; onPick: (folder: FolderObj) => Promise<boolean>; onClose: () => void }) {
  const { data: volumes } = useOsdkObjects(Volume, { where: { mountState: "mounted" } });
  const { data: folders } = useOsdkObjects(Folder, { where: { lifecycleState: "active" }, orderBy: { folderName: "asc" } });
  const [busy, setBusy] = useState(false);
  const byVolume = useMemo(() => {
    const map = new Map<string, FolderObj[]>();
    for (const f of folders ?? []) if (f.folderId !== excludeFolderId) map.set(String(f.volumeId), [...(map.get(String(f.volumeId)) ?? []), f]);
    return map;
  }, [folders, excludeFolderId]);
  return (
    <Dialog title={title} onClose={onClose} footer={<Button kind="text" onClick={onClose}>キャンセル</Button>}>
      {(volumes ?? []).map((v) => (
        <section key={v.volumeId} aria-label={String(v.volumeName)}>
          <h3 className="section-title">{v.volumeName}</h3>
          <ul className="row-list">
            {(byVolume.get(String(v.volumeId)) ?? []).map((f) => (
              <li key={f.folderId} className="row">
                <span className="row__icon" aria-hidden="true">📁</span>
                <button
                  type="button"
                  className="row__main"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    const ok = await onPick(f);
                    setBusy(false);
                    if (ok) onClose();
                  }}
                >
                  <span className="row__title">{f.folderName}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {volumes && volumes.length === 0 ? <Empty>使える保存場所がありません。</Empty> : null}
    </Dialog>
  );
}
