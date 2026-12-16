// 閲覧: storage volumes with their space, file categories, and one folder's
// contents (Functions listSubfolders / listFolder).
import {
  createFolder,
  ejectVolume,
  Entry,
  Folder,
  grantFolderAccess,
  indexEntry,
  listFolder,
  listSubfolders,
  mountVolume,
  renameFolder,
  SourceProvider,
  trashFolder,
  Volume,
} from "@app/osdk";
import { useOsdkObject, useOsdkObjects } from "@osdk/react";
import { useState } from "react";
import { useFunctionObjects } from "../osdk/useFunctionObjects";
import { AppBar, Button, Chip, Confirm, Dialog, Empty, Field, Loading, TextPrompt, formatBytes, newId, nowIso, useAction } from "../ui/kit";
import { CATEGORY_ICON, CATEGORY_LABEL, EntryList, VOLUME_KIND_LABEL, type EntryObj, type FolderObj, type VolumeObj } from "./common";

export type Nav =
  | { kind: "folder"; folderId: string }
  | { kind: "entry"; entryId: string }
  | { kind: "category"; category: string }
  | { kind: "drive-file"; hozonFileId: string };

export function BrowseScreen({ go }: { go: (n: Nav) => void }) {
  const { data: volumes, isLoading } = useOsdkObjects(Volume, { orderBy: { volumeName: "asc" } });
  const { data: roots } = useOsdkObjects(Folder, { where: { lifecycleState: "active", parentFolderId: { $isNull: true } } });
  const { data: active } = useOsdkObjects(Entry, { where: { lifecycleState: "active", isHidden: false } });
  const [adding, setAdding] = useState(false);
  const [ejecting, setEjecting] = useState<VolumeObj | null>(null);
  const eject = useAction(ejectVolume);
  const counts = new Map<string, number>();
  for (const e of active ?? []) counts.set(String(e.category), (counts.get(String(e.category)) ?? 0) + 1);

  return (
    <>
      <AppBar title="ファイル" />
      <main className="app-main">
        <h2 className="section-title">種類</h2>
        <div className="chips" role="list">
          {Object.keys(CATEGORY_LABEL).map((c) => (
            <span role="listitem" key={c}>
              <Chip selected={false} onClick={() => go({ kind: "category", category: c })}>
                <span aria-hidden="true">{CATEGORY_ICON[c]} </span>
                {CATEGORY_LABEL[c]}（{counts.get(c) ?? 0}）
              </Chip>
            </span>
          ))}
        </div>
        <h2 className="section-title">保存場所</h2>
        {isLoading && !volumes ? <Loading what="保存場所" /> : null}
        {(volumes ?? []).map((v) => {
          const root = roots?.find((f) => f.volumeId === v.volumeId);
          const total = Number(v.totalBytes);
          const used = Math.max(0, total - Number(v.freeBytes));
          const mounted = v.mountState === "mounted";
          return (
            <article key={v.volumeId} className="awai-card" aria-label={String(v.volumeName)}>
              <div className="row row--flush">
                <span className="row__icon" aria-hidden="true">{v.volumeKind === "internal" ? "▤" : "▭"}</span>
                <button type="button" className="row__main" disabled={!mounted || !root} onClick={() => root && go({ kind: "folder", folderId: root.folderId })}>
                  <span className="row__title">{v.volumeName}</span>
                  <span className="row__meta">
                    {VOLUME_KIND_LABEL[String(v.volumeKind)] ?? v.volumeKind} · {mounted ? `空き ${formatBytes(v.freeBytes)} / ${formatBytes(v.totalBytes)}` : "取り外し済み"}
                  </span>
                </button>
                {mounted && v.volumeKind !== "internal" ? (
                  <button type="button" className="small-button" onClick={() => setEjecting(v)}>
                    取り外す
                  </button>
                ) : null}
              </div>
              {mounted ? <meter className="meter" aria-label={`${v.volumeName}の使用量`} min={0} max={total} value={used} /> : null}
            </article>
          );
        })}
        {volumes && volumes.length === 0 ? <Empty>保存場所がありません。</Empty> : null}
        <div className="toolbar">
          <Button onClick={() => setAdding(true)}>保存場所を追加</Button>
        </div>
      </main>
      {adding ? <MountDialog onClose={() => setAdding(false)} /> : null}
      {ejecting ? (
        <Confirm
          title={`${ejecting.volumeName}を取り外しますか？`}
          body="取り外すと、この保存場所のファイルは一覧に出なくなります。ファイルは消えません。"
          confirmLabel="取り外す"
          onConfirm={() => eject.run({ objectToModifyParameter: ejecting.volumeId, mountState: "ejected" }, "取り外しました")}
          onClose={() => setEjecting(null)}
        />
      ) : null}
    </>
  );
}

function MountDialog({ onClose }: { onClose: () => void }) {
  const { data: providers } = useOsdkObjects(SourceProvider, { where: { providerActive: true } });
  const mount = useAction(mountVolume);
  const folder = useAction(createFolder);
  const [name, setName] = useState("");
  const [kind, setKind] = useState("sd-card");
  const [providerId, setProviderId] = useState("");
  const [totalGb, setTotalGb] = useState("32");
  const [freeGb, setFreeGb] = useState("32");
  const pid = providerId || providers?.[0]?.providerId || "";
  const submit = async () => {
    const volumeId = newId("vol");
    const total = Math.round(Number(totalGb) * 1e9);
    const free = Math.round(Number(freeGb) * 1e9);
    const ok = await mount.run({ volumeId, volumeName: name.trim(), volumeKind: kind, providerId: pid, totalBytes: total, freeBytes: free });
    if (!ok) return;
    if (await folder.run({ folderId: newId("fld"), folderName: name.trim(), volumeId }, "保存場所を追加しました")) onClose();
  };
  return (
    <Dialog
      title="保存場所を追加"
      onClose={onClose}
      footer={
        <>
          <Button kind="text" onClick={onClose}>キャンセル</Button>
          <Button kind="primary" disabled={!name.trim() || !pid || mount.pending} onClick={submit}>追加</Button>
        </>
      }
    >
      <Field label="名前">{(id) => <input id={id} value={name} maxLength={80} onChange={(e) => setName(e.target.value)} />}</Field>
      <Field label="種類">
        {(id) => (
          <select id={id} value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="sd-card">SD カード</option>
            <option value="usb">USB ドライブ</option>
            <option value="internal">内部ストレージ</option>
          </select>
        )}
      </Field>
      <Field label="読み取り元">
        {(id) => (
          <select id={id} value={pid} onChange={(e) => setProviderId(e.target.value)}>
            {(providers ?? []).map((p) => (
              <option key={p.providerId} value={p.providerId}>{p.providerName}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label="容量（GB）">{(id) => <input id={id} inputMode="decimal" value={totalGb} onChange={(e) => setTotalGb(e.target.value)} />}</Field>
      <Field label="空き（GB）">{(id) => <input id={id} inputMode="decimal" value={freeGb} onChange={(e) => setFreeGb(e.target.value)} />}</Field>
    </Dialog>
  );
}

export function CategoryScreen({ category, go, onBack }: { category: string; go: (n: Nav) => void; onBack: () => void }) {
  const { data } = useOsdkObjects(Entry, { where: { lifecycleState: "active", isHidden: false, category }, orderBy: { modifiedAt: "desc" } });
  return (
    <>
      <AppBar title={CATEGORY_LABEL[category] ?? category} onBack={onBack} />
      <main className="app-main">
        {!data ? <Loading what="ファイル" /> : null}
        <EntryList entries={data as EntryObj[] | undefined} onOpen={(e) => go({ kind: "entry", entryId: e.entryId })} empty="この種類のファイルはありません。" />
      </main>
    </>
  );
}

export function FolderScreen({ folderId, go, onBack }: { folderId: string; go: (n: Nav) => void; onBack: () => void }) {
  const { object: folder } = useOsdkObject(Folder, folderId);
  const [showHidden, setShowHidden] = useState(false);
  const subfolders = useFunctionObjects(listSubfolders, Folder, { params: { folderId }, dependsOn: [Folder] });
  const entries = useFunctionObjects(listFolder, Entry, { params: { folderId, includeHidden: showHidden }, dependsOn: [Entry] });
  const [dialog, setDialog] = useState<"new" | "rename" | "trash" | "index" | "grant" | null>(null);
  const create = useAction(createFolder);
  const rename = useAction(renameFolder);
  const trash = useAction(trashFolder);
  if (!folder) return <Loading what="フォルダ" />;
  return (
    <>
      <AppBar
        title={String(folder.folderName)}
        onBack={onBack}
        actions={
          <button type="button" className="icon-button" aria-label="フォルダ名を変更" onClick={() => setDialog("rename")}>
            ✎
          </button>
        }
      />
      <main className="app-main">
        <div className="toolbar">
          <Button onClick={() => setDialog("new")}>新しいフォルダ</Button>
          <Button onClick={() => setDialog("index")}>ファイルを登録</Button>
          <Button onClick={() => setDialog("grant")}>アプリに許可</Button>
          {folder.parentFolderId ? (
            <Button kind="text" onClick={() => setDialog("trash")}>ゴミ箱へ移動</Button>
          ) : null}
        </div>
        <label className="consent-check">
          <input type="checkbox" checked={showHidden} onChange={(e) => setShowHidden(e.target.checked)} />
          <span>隠しファイルを表示</span>
        </label>
        {subfolders.data && subfolders.data.length > 0 ? (
          <ul className="row-list" aria-label="フォルダ">
            {(subfolders.data as FolderObj[]).map((f) => (
              <li className="row" key={f.folderId}>
                <span className="row__icon" aria-hidden="true">📁</span>
                <button type="button" className="row__main" onClick={() => go({ kind: "folder", folderId: f.folderId })}>
                  <span className="row__title">{f.folderName}</span>
                  <span className="row__meta">フォルダ</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {entries.isLoading && !entries.data ? <Loading what="ファイル" /> : null}
        <EntryList entries={entries.data as EntryObj[] | undefined} onOpen={(e) => go({ kind: "entry", entryId: e.entryId })} empty={subfolders.data?.length ? "このフォルダにファイルはありません。" : "このフォルダは空です。"} />
      </main>
      {dialog === "new" ? (
        <TextPrompt
          title="新しいフォルダ"
          label="フォルダ名"
          submitLabel="作成"
          onSubmit={(name) => create.run({ folderId: newId("fld"), folderName: name, volumeId: folder.volumeId, parentFolderId: folder.folderId }, "フォルダを作成しました")}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "rename" ? (
        <TextPrompt
          title="フォルダ名を変更"
          label="フォルダ名"
          initial={String(folder.folderName)}
          onSubmit={(name) => rename.run({ objectToModifyParameter: folder.folderId, folderName: name }, "名前を変更しました")}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "trash" ? (
        <Confirm
          title="フォルダをゴミ箱へ移動しますか？"
          body={`「${folder.folderName}」をゴミ箱へ移動します。ゴミ箱から元に戻せます。`}
          confirmLabel="ゴミ箱へ移動"
          onConfirm={async () => {
            const ok = await trash.run({ objectToModifyParameter: folder.folderId, lifecycleState: "trashed" }, "ゴミ箱へ移動しました");
            if (ok) onBack();
            return ok;
          }}
          onClose={() => setDialog(null)}
        />
      ) : null}
      {dialog === "index" ? <IndexEntryDialog folder={folder as FolderObj} onClose={() => setDialog(null)} /> : null}
      {dialog === "grant" ? <GrantDialog folder={folder as FolderObj} onClose={() => setDialog(null)} /> : null}
    </>
  );
}

const MIME_BY_CATEGORY: Readonly<Record<string, string>> = {
  image: "image/jpeg",
  video: "video/mp4",
  audio: "audio/mpeg",
  document: "application/pdf",
  apk: "application/vnd.android.package-archive",
  archive: "application/zip",
  other: "application/octet-stream",
};

/** Adds a file that is already on the volume to the index (index-entry). */
function IndexEntryDialog({ folder, onClose }: { folder: FolderObj; onClose: () => void }) {
  const index = useAction(indexEntry);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("document");
  const [sizeMb, setSizeMb] = useState("1");
  const submit = async () => {
    const sha = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, "0")).join("");
    const ok = await index.run(
      {
        entryId: newId("ent"),
        entryName: name.trim(),
        volumeId: folder.volumeId,
        folderId: folder.folderId,
        mimeType: MIME_BY_CATEGORY[category],
        category,
        sizeBytes: Math.round(Number(sizeMb) * 1e6),
        contentSha256: sha,
        modifiedAt: nowIso(),
        isHidden: name.trim().startsWith("."),
      },
      "ファイルを登録しました",
    );
    if (ok) onClose();
  };
  return (
    <Dialog
      title="ファイルを登録"
      onClose={onClose}
      footer={
        <>
          <Button kind="text" onClick={onClose}>キャンセル</Button>
          <Button kind="primary" disabled={!name.trim() || index.pending} onClick={submit}>登録</Button>
        </>
      }
    >
      <p className="awai-muted awai-caption">この保存場所にあるファイルを一覧に加えます。ファイルの中身は読み取りません。</p>
      <Field label="ファイル名">{(id) => <input id={id} value={name} maxLength={160} onChange={(e) => setName(e.target.value)} />}</Field>
      <Field label="種類">
        {(id) => (
          <select id={id} value={category} onChange={(e) => setCategory(e.target.value)}>
            {Object.entries(CATEGORY_LABEL).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label="サイズ（MB）">{(id) => <input id={id} inputMode="decimal" value={sizeMb} onChange={(e) => setSizeMb(e.target.value)} />}</Field>
    </Dialog>
  );
}

/** Lets another app on this device read (or read and write) this folder (grant-folder-access). */
function GrantDialog({ folder, onClose }: { folder: FolderObj; onClose: () => void }) {
  const grant = useAction(grantFolderAccess);
  const [appId, setAppId] = useState("");
  const [level, setLevel] = useState("read");
  const [days, setDays] = useState("30");
  const valid = /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(appId.trim());
  const submit = async () => {
    const issued = new Date();
    const expires = new Date(issued.getTime() + Math.max(1, Number(days) || 1) * 86_400_000);
    const ok = await grant.run(
      { grantId: newId("grant"), folderId: folder.folderId, granteeAppId: appId.trim(), accessLevel: level, issuedAt: issued.toISOString(), expiresAt: expires.toISOString() },
      "許可しました",
    );
    if (ok) onClose();
  };
  return (
    <Dialog
      title="アプリにフォルダを許可"
      onClose={onClose}
      footer={
        <>
          <Button kind="text" onClick={onClose}>キャンセル</Button>
          <Button kind="primary" disabled={!valid || grant.pending} onClick={submit}>許可する</Button>
        </>
      }
    >
      <p className="awai-muted awai-caption">「{folder.folderName}」を、この端末のほかのアプリが使えるようにします。期限が来るか取り消すまで有効です。</p>
      <Field label="アプリの ID" hint="例: network.awai.shashin">{(id) => <input id={id} value={appId} maxLength={120} autoCapitalize="none" onChange={(e) => setAppId(e.target.value)} aria-invalid={appId !== "" && !valid} />}</Field>
      <Field label="できること">
        {(id) => (
          <select id={id} value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="read">見るだけ</option>
            <option value="read-write">見る・変更する</option>
          </select>
        )}
      </Field>
      <Field label="期限（日）">{(id) => <input id={id} inputMode="numeric" value={days} onChange={(e) => setDays(e.target.value)} />}</Field>
    </Dialog>
  );
}
