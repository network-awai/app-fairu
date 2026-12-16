// One file: details, rename, move, copy, trash, and the link to Awai Drive
// (opened in the hozon app, never embedded).
import { copyEntry, Entry, Folder, linkEntryToHozonFile, moveEntry, renameEntry, trashEntry, Volume } from "@app/osdk";
import { useOsdkObject, useOsdkObjects } from "@osdk/react";
import { useState } from "react";
import { AppBar, Button, Confirm, Empty, Loading, TextPrompt, formatBytes, formatDateTime, newId, useAction, useOpenInApp } from "../ui/kit";
import { CATEGORY_LABEL, FolderPicker } from "./common";

export function EntryScreen({ entryId, onBack }: { entryId: string; onBack: () => void }) {
  const { object: entry, isLoading } = useOsdkObject(Entry, entryId);
  const { object: folder } = useOsdkObject(Folder, String(entry?.folderId ?? ""), { enabled: Boolean(entry?.folderId) });
  const { object: volume } = useOsdkObject(Volume, String(entry?.volumeId ?? ""), { enabled: Boolean(entry?.volumeId) });
  const [dialog, setDialog] = useState<"rename" | "move" | "copy" | "trash" | "link" | null>(null);
  const rename = useAction(renameEntry);
  const move = useAction(moveEntry);
  const copy = useAction(copyEntry);
  const trash = useAction(trashEntry);
  const link = useAction(linkEntryToHozonFile);
  const openInApp = useOpenInApp();

  if (!entry) return isLoading ? <Loading what="ファイル" /> : <p className="app-main">ファイルが見つかりません。</p>;
  const trashed = entry.lifecycleState === "trashed";
  return (
    <>
      <AppBar title={String(entry.entryName)} onBack={onBack} />
      <main className="app-main">
        {trashed ? <p className="banner">このファイルはゴミ箱にあります。</p> : null}
        <dl className="detail-list awai-card">
          <dt>種類</dt>
          <dd>{CATEGORY_LABEL[String(entry.category)] ?? entry.category}（{entry.mimeType}）</dd>
          <dt>サイズ</dt>
          <dd>{formatBytes(entry.sizeBytes)}</dd>
          <dt>更新日時</dt>
          <dd>{formatDateTime(entry.modifiedAt)}</dd>
          <dt>場所</dt>
          <dd>
            {volume?.volumeName ?? "—"} / {folder?.folderName ?? "—"}
          </dd>
          {entry.hozonFileId ? (
            <>
              <dt>Awai Drive</dt>
              <dd>保存済み</dd>
            </>
          ) : null}
        </dl>
        {!trashed ? (
          <div className="toolbar">
            <Button onClick={() => setDialog("rename")}>名前を変更</Button>
            <Button onClick={() => setDialog("move")}>移動</Button>
            <Button onClick={() => setDialog("copy")}>コピー</Button>
            {entry.hozonFileId ? (
              <Button onClick={() => openInApp("hozon", { objectType: "File", primaryKey: String(entry.hozonFileId) })}>Awai Drive で開く</Button>
            ) : (
              <Button onClick={() => setDialog("link")}>Awai Drive と関連付け</Button>
            )}
            <Button kind="text" onClick={() => setDialog("trash")}>ゴミ箱へ移動</Button>
          </div>
        ) : null}
      </main>
      {dialog === "rename" ? (
        <TextPrompt
          title="名前を変更"
          label="ファイル名"
          initial={String(entry.entryName)}
          onSubmit={(name) => rename.run({ objectToModifyParameter: entry.entryId, entryName: name }, "名前を変更しました")}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "move" ? (
        <FolderPicker
          title="移動先のフォルダ"
          excludeFolderId={String(entry.folderId)}
          onPick={(f) => move.run({ objectToModifyParameter: entry.entryId, folderId: f.folderId, volumeId: f.volumeId }, `「${f.folderName}」へ移動しました`)}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "copy" ? (
        <FolderPicker
          title="コピー先のフォルダ"
          onPick={(f) => copy.run({ entryId: newId("ent"), copiedFromEntryId: entry.entryId, folderId: f.folderId, volumeId: f.volumeId }, `「${f.folderName}」にコピーしました`)}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "trash" ? (
        <Confirm
          title="ゴミ箱へ移動しますか？"
          body={`「${entry.entryName}」をゴミ箱へ移動します。ゴミ箱から元に戻せます。`}
          confirmLabel="ゴミ箱へ移動"
          onConfirm={async () => {
            const ok = await trash.run({ objectToModifyParameter: entry.entryId, lifecycleState: "trashed" }, "ゴミ箱へ移動しました");
            if (ok) onBack();
            return ok;
          }}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "link" ? (
        <TextPrompt
          title="Awai Drive と関連付け"
          label="Awai Drive のファイル ID"
          submitLabel="関連付け"
          onSubmit={(fileId) => link.run({ objectToModifyParameter: entry.entryId, hozonFileId: fileId }, "Awai Drive と関連付けました")}
          onClose={() => setDialog(null)}
        />
      ) : null}
    </>
  );
}

/** Awai Drive asked to show one of its files: open the entry linked to it. */
export function DriveFileScreen({ hozonFileId, onBack }: { hozonFileId: string; onBack: () => void }) {
  const { data } = useOsdkObjects(Entry, { where: { hozonFileId } });
  const entry = data?.find((e) => e.lifecycleState === "active") ?? data?.[0];
  if (entry) return <EntryScreen entryId={entry.entryId} onBack={onBack} />;
  return (
    <>
      <AppBar title="ファイル" onBack={onBack} />
      <main className="app-main">{data ? <Empty>この端末のファイルで、Awai Drive のこのファイルとつながっているものはありません。</Empty> : <Loading what="ファイル" />}</main>
    </>
  );
}
