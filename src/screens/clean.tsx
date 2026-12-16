// 整理 (large files, duplicates), ゴミ箱 and 管理 (sources and folder
// permissions for other apps).
import {
  deactivateSourceProvider,
  deleteEntry,
  deleteFolder,
  duplicateFiles,
  Entry,
  Folder,
  Grant,
  largeFiles,
  registerSourceProvider,
  restoreEntry,
  restoreFolder,
  revokeGrant,
  SourceProvider,
  trashedEntries,
  trashEntry,
  Volume,
} from "@app/osdk";
import { useOsdkObjects } from "@osdk/react";
import { useMemo, useState } from "react";
import { useFunctionObjects } from "../osdk/useFunctionObjects";
import { AppBar, Button, Chip, Confirm, Dialog, Empty, Field, Loading, formatBytes, formatDateTime, newId, nowIso, useAction } from "../ui/kit";
import { EntryList, PROVIDER_KIND_LABEL, type EntryObj, type FolderObj } from "./common";
import type { Nav } from "./browse";

const SIZES = [
  { label: "10 MB 以上", bytes: 10_000_000 },
  { label: "100 MB 以上", bytes: 100_000_000 },
  { label: "1 GB 以上", bytes: 1_000_000_000 },
] as const;

export function CleanScreen({ go }: { go: (n: Nav) => void }) {
  const [min, setMin] = useState<number>(SIZES[1].bytes);
  const [volumeId, setVolumeId] = useState("");
  const { data: volumes } = useOsdkObjects(Volume, { where: { mountState: "mounted" } });
  const large = useFunctionObjects(largeFiles, Entry, { params: { minSizeBytes: min, volumeId, limit: 50 }, dependsOn: [Entry] });
  const dups = useFunctionObjects(duplicateFiles, Entry, { params: undefined, dependsOn: [Entry] });
  const trash = useAction(trashEntry);
  const [confirm, setConfirm] = useState<EntryObj[] | null>(null);

  const groups = useMemo(() => {
    const map = new Map<string, EntryObj[]>();
    for (const e of (dups.data ?? []) as EntryObj[]) map.set(String(e.contentSha256), [...(map.get(String(e.contentSha256)) ?? []), e]);
    for (const list of map.values()) list.sort((a, b) => String(a.modifiedAt).localeCompare(String(b.modifiedAt)));
    return [...map.values()];
  }, [dups.data]);
  const extra = groups.flatMap((g) => g.slice(1));
  const saving = extra.reduce((n, e) => n + Number(e.sizeBytes), 0);

  return (
    <>
      <AppBar title="整理" />
      <main className="app-main">
        <section aria-labelledby="dup-title" className="section-stack">
          <h2 id="dup-title" className="section-title">重複しているファイル</h2>
          {dups.isLoading && !dups.data ? <Loading what="重複ファイル" /> : null}
          {groups.length === 0 && dups.data ? <Empty>重複しているファイルはありません。</Empty> : null}
          {groups.map((g) => (
            <article key={String(g[0].contentSha256)} className="awai-card">
              <p className="row__meta">同じ内容のファイル {g.length} 件 · 古いものを残します</p>
              <EntryList
                entries={g}
                onOpen={(e) => go({ kind: "entry", entryId: e.entryId })}
                empty=""
                actions={(e) =>
                  e.entryId === g[0].entryId ? (
                    <span className="row__meta">残す</span>
                  ) : (
                    <button type="button" className="small-button" onClick={() => setConfirm([e])}>
                      ゴミ箱へ
                    </button>
                  )
                }
              />
            </article>
          ))}
          {extra.length > 0 ? (
            <div className="toolbar">
              <Button kind="primary" onClick={() => setConfirm(extra)}>
                重複 {extra.length} 件を削除（{formatBytes(saving)} 空く）
              </Button>
            </div>
          ) : null}
        </section>
        <section aria-labelledby="large-title" className="section-stack">
          <h2 id="large-title" className="section-title">大きいファイル</h2>
          <div className="chips">
            {SIZES.map((s) => (
              <Chip key={s.bytes} selected={min === s.bytes} onClick={() => setMin(s.bytes)}>
                {s.label}
              </Chip>
            ))}
          </div>
          <div className="chips">
            <Chip selected={volumeId === ""} onClick={() => setVolumeId("")}>すべての保存場所</Chip>
            {(volumes ?? []).map((v) => (
              <Chip key={v.volumeId} selected={volumeId === v.volumeId} onClick={() => setVolumeId(v.volumeId)}>
                {v.volumeName}
              </Chip>
            ))}
          </div>
          {large.isLoading && !large.data ? <Loading what="大きいファイル" /> : null}
          <EntryList
            entries={large.data as EntryObj[] | undefined}
            onOpen={(e) => go({ kind: "entry", entryId: e.entryId })}
            empty="この大きさのファイルはありません。"
            actions={(e) => (
              <button type="button" className="small-button" onClick={() => setConfirm([e])}>
                ゴミ箱へ
              </button>
            )}
          />
        </section>
      </main>
      {confirm ? (
        <Confirm
          title={confirm.length === 1 ? "ゴミ箱へ移動しますか？" : `${confirm.length} 件をゴミ箱へ移動しますか？`}
          body={confirm.length === 1 ? `「${confirm[0].entryName}」をゴミ箱へ移動します。` : "選んだファイルをゴミ箱へ移動します。ゴミ箱から元に戻せます。"}
          confirmLabel="ゴミ箱へ移動"
          onConfirm={async () => {
            let ok = true;
            for (const e of confirm) ok = (await trash.run({ objectToModifyParameter: e.entryId, lifecycleState: "trashed" })) && ok;
            return ok;
          }}
          onClose={() => setConfirm(null)}
        />
      ) : null}
    </>
  );
}

export function TrashScreen() {
  const entries = useFunctionObjects(trashedEntries, Entry, { params: undefined, dependsOn: [Entry] });
  const { data: folders } = useOsdkObjects(Folder, { where: { lifecycleState: "trashed" } });
  const restore = useAction(restoreEntry);
  const remove = useAction(deleteEntry);
  const restoreF = useAction(restoreFolder);
  const removeF = useAction(deleteFolder);
  const [forever, setForever] = useState<{ kind: "entry"; e: EntryObj } | { kind: "folder"; f: FolderObj } | null>(null);
  return (
    <>
      <AppBar title="ゴミ箱" />
      <main className="app-main">
        <p className="awai-muted awai-caption">ゴミ箱のファイルは、完全に削除するまで元に戻せます。</p>
        {folders && folders.length > 0 ? (
          <ul className="row-list" aria-label="ゴミ箱のフォルダ">
            {(folders as FolderObj[]).map((f) => (
              <li className="row" key={f.folderId}>
                <span className="row__icon" aria-hidden="true">📁</span>
                <span className="row__main">
                  <span className="row__title">{f.folderName}</span>
                  <span className="row__meta">{formatDateTime(f.trashedAt)} に削除</span>
                </span>
                <span className="row__actions">
                  <button type="button" className="small-button" onClick={() => restoreF.run({ objectToModifyParameter: f.folderId, lifecycleState: "active" }, "元に戻しました")}>
                    元に戻す
                  </button>
                  <button type="button" className="small-button" data-destructive="true" onClick={() => setForever({ kind: "folder", f })}>
                    完全に削除
                  </button>
                </span>
              </li>
            ))}
          </ul>
        ) : null}
        {entries.isLoading && !entries.data ? <Loading what="ゴミ箱" /> : null}
        <EntryList
          entries={entries.data as EntryObj[] | undefined}
          empty={folders?.length ? "" : "ゴミ箱は空です。"}
          actions={(e) => (
            <>
              <button type="button" className="small-button" onClick={() => restore.run({ objectToModifyParameter: e.entryId, lifecycleState: "active" }, "元に戻しました")}>
                元に戻す
              </button>
              <button type="button" className="small-button" data-destructive="true" onClick={() => setForever({ kind: "entry", e })}>
                完全に削除
              </button>
            </>
          )}
        />
      </main>
      {forever ? (
        <Confirm
          title="完全に削除しますか？"
          body={`「${forever.kind === "entry" ? forever.e.entryName : forever.f.folderName}」を完全に削除します。元に戻せません。`}
          confirmLabel="完全に削除"
          destructive
          onConfirm={() =>
            forever.kind === "entry"
              ? remove.run({ objectToDeleteParameter: forever.e.entryId }, "完全に削除しました")
              : removeF.run({ objectToDeleteParameter: forever.f.folderId }, "完全に削除しました")
          }
          onClose={() => setForever(null)}
        />
      ) : null}
    </>
  );
}

export function ManageScreen({ onLoadSample, empty }: { onLoadSample: () => Promise<void>; empty: boolean }) {
  const { data: providers } = useOsdkObjects(SourceProvider, { orderBy: { providerName: "asc" } });
  const { data: grants } = useOsdkObjects(Grant, { where: { grantState: "active" }, orderBy: { issuedAt: "desc" } });
  const { data: folders } = useOsdkObjects(Folder);
  const deactivate = useAction(deactivateSourceProvider);
  const revoke = useAction(revokeGrant);
  const [adding, setAdding] = useState(false);
  const folderName = (id: unknown) => folders?.find((f) => f.folderId === id)?.folderName ?? "—";
  return (
    <>
      <AppBar title="管理" />
      <main className="app-main">
        {empty ? (
          <section className="awai-card">
            <p>まだファイルがありません。動作を試すための合成データ（実在しないファイル）を入れられます。</p>
            <div className="toolbar">
              <Button kind="primary" onClick={onLoadSample}>サンプルを入れる</Button>
            </div>
          </section>
        ) : null}
        <h2 className="section-title">ほかのアプリへの許可</h2>
        {grants && grants.length === 0 ? <Empty>許可しているフォルダはありません。</Empty> : null}
        {grants && grants.length > 0 ? (
          <ul className="row-list">
            {grants.map((g) => (
              <li className="row" key={g.grantId}>
                <span className="row__icon" aria-hidden="true">🔑</span>
                <span className="row__main">
                  <span className="row__title">{g.granteeAppId}</span>
                  <span className="row__meta">
                    {folderName(g.folderId)} · {g.accessLevel === "read" ? "見るだけ" : "見る・変更する"} · {formatDateTime(g.expiresAt)} まで
                  </span>
                </span>
                <button type="button" className="small-button" onClick={() => revoke.run({ objectToModifyParameter: g.grantId, grantState: "revoked" }, "許可を取り消しました")}>
                  取り消す
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <h2 className="section-title">読み取り元</h2>
        <ul className="row-list">
          {(providers ?? []).map((p) => (
            <li className="row" key={p.providerId}>
              <span className="row__icon" aria-hidden="true">⇅</span>
              <span className="row__main">
                <span className="row__title">{p.providerName}</span>
                <span className="row__meta">
                  {PROVIDER_KIND_LABEL[String(p.providerKind)] ?? p.providerKind} · {p.providerActive ? "使用中" : "停止中"}
                </span>
              </span>
              {p.providerActive ? (
                <button type="button" className="small-button" onClick={() => deactivate.run({ objectToModifyParameter: p.providerId, providerActive: false }, "停止しました")}>
                  停止
                </button>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="toolbar">
          <Button onClick={() => setAdding(true)}>読み取り元を追加</Button>
        </div>
      </main>
      {adding ? <ProviderDialog onClose={() => setAdding(false)} /> : null}
    </>
  );
}

function ProviderDialog({ onClose }: { onClose: () => void }) {
  const register = useAction(registerSourceProvider);
  const [name, setName] = useState("");
  const [kind, setKind] = useState("document-provider");
  return (
    <Dialog
      title="読み取り元を追加"
      onClose={onClose}
      footer={
        <>
          <Button kind="text" onClick={onClose}>キャンセル</Button>
          <Button
            kind="primary"
            disabled={!name.trim() || register.pending}
            onClick={async () => {
              if (await register.run({ providerId: newId("prov"), providerName: name.trim(), providerKind: kind, registeredAt: nowIso() }, "追加しました")) onClose();
            }}
          >
            追加
          </Button>
        </>
      }
    >
      <Field label="名前">{(id) => <input id={id} value={name} maxLength={80} onChange={(e) => setName(e.target.value)} />}</Field>
      <Field label="種類">
        {(id) => (
          <select id={id} value={kind} onChange={(e) => setKind(e.target.value)}>
            {Object.entries(PROVIDER_KIND_LABEL).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        )}
      </Field>
    </Dialog>
  );
}
