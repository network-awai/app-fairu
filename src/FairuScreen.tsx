// Fairu's list-centered React screen: volumes, folders, file details,
// cleanup, trash and permissions, composed on @osdk/react and @awai/ui.
import { useEffect, useState } from "react";
import { useObservableClient } from "@osdk/react";
import { ActionButton } from "@osdk/react-components/primitives";
import { Card, Container, Heading, Navigation, Stack, Status } from "@awai/ui/react";
import { useAwai } from "./awai-osdk/osdk.js";
import { loadSample } from "./osdk/sample.js";
import { BrowseScreen, CategoryScreen, FolderScreen, type Nav } from "./screens/browse.js";
import { CleanScreen, ManageScreen, TrashScreen } from "./screens/clean.js";
import { DriveFileScreen, EntryScreen } from "./screens/entry.js";
import { useStack } from "./ui/useStack.js";

export type ScreenState = "loading" | "empty" | "denied" | "error" | "stale" | "unknown";

export interface FairuScreenProps {
  readonly forcedState?: ScreenState;
  readonly initialOpen?: { readonly objectType: string; readonly primaryKey: string } | null;
}

type TabKey = "browse" | "clean" | "trash" | "manage";
const TABS: ReadonlyArray<{ key: TabKey; label: string }> = [
  { key: "browse", label: "閲覧" },
  { key: "clean", label: "整理" },
  { key: "trash", label: "ゴミ箱" },
  { key: "manage", label: "管理" },
];

const STATE_COPY: Record<ScreenState, { title: string; detail: string }> = {
  loading: { title: "ファイルを読み込んでいます。", detail: "読み込みが終わるまで、値は表示しません。" },
  empty: { title: "ファイルはまだありません。", detail: "保存場所を追加すると、ここに表示されます。" },
  denied: { title: "ファイルを表示できません。", detail: "この端末では、ファイルを見る許可がありません。" },
  error: { title: "ファイルを読み込めませんでした。", detail: "もう一度読み込んでください。" },
  stale: { title: "ファイルが古い可能性があります。", detail: "読み込み済みの内容は残していますが、最新とは確認できません。" },
  unknown: { title: "ファイルの状態を確認できません。", detail: "値が未確認のため、件数や内容を表示しません。" },
};

function stateFromError(error: unknown): ScreenState {
  const value = error as { status?: number; code?: string } | null;
  if (value?.status === 401 || value?.status === 403 || value?.code === "PERMISSION_DENIED" || value?.code === "DENIED") return "denied";
  if (value?.status === 503 || value?.status === 504 || value?.code === "STALE") return "stale";
  if (value?.status === 502 || value?.code === "UNKNOWN") return "unknown";
  return "error";
}

function StateCard({ state }: { state: ScreenState }) {
  const copy = STATE_COPY[state];
  return (
    <Container className="fairu-shell awai-native-host" data-state={state}>
      <Stack><Heading level={1}>ファイル</Heading><Status>{state}</Status><Card><Heading level={2}>{copy.title}</Heading><p>{copy.detail}</p>{state === "error" ? <ActionButton variant="primary" onClick={() => window.location.reload()}>再読み込み</ActionButton> : null}</Card></Stack>
    </Container>
  );
}

export function FairuScreen({ forcedState, initialOpen }: FairuScreenProps) {
  if (forcedState) return <StateCard state={forcedState} />;
  return <FairuWorkspace initialOpen={initialOpen} />;
}

function FairuWorkspace({ initialOpen }: { initialOpen?: FairuScreenProps["initialOpen"] }) {
  const [tab, setTab] = useState<TabKey>("browse");
  const { engine } = useAwai();
  const [epoch, setEpoch] = useState(0);
  const observable = useObservableClient();
  const stack = useStack<Nav>(
    initialOpen?.objectType === "Entry" ? [{ kind: "entry", entryId: initialOpen.primaryKey }]
      : initialOpen?.objectType === "Folder" ? [{ kind: "folder", folderId: initialOpen.primaryKey }]
      : initialOpen?.objectType === "File" ? [{ kind: "drive-file", hozonFileId: initialOpen.primaryKey }] : [],
  );
  const [empty, setEmpty] = useState(engine.isEmpty());
  const [loadError, setLoadError] = useState(engine.status.loadError);
  useEffect(() => { setLoadError(engine.status.loadError); }, [engine]);
  if (loadError) return <StateCard state="error" />;
  const top = stack.top;
  let screen;
  if (top?.kind === "folder") screen = <FolderScreen key={top.folderId} folderId={top.folderId} go={stack.push} onBack={stack.pop} />;
  else if (top?.kind === "entry") screen = <EntryScreen key={top.entryId} entryId={top.entryId} onBack={stack.pop} />;
  else if (top?.kind === "drive-file") screen = <DriveFileScreen key={top.hozonFileId} hozonFileId={top.hozonFileId} onBack={stack.pop} />;
  else if (top?.kind === "category") screen = <CategoryScreen category={top.category} go={stack.push} onBack={stack.pop} />;
  else if (tab === "clean") screen = <CleanScreen go={stack.push} />;
  else if (tab === "trash") screen = <TrashScreen />;
  else if (tab === "manage") screen = <ManageScreen empty={empty} onLoadSample={async () => { await loadSample(engine.createClient()); await observable.invalidateAll?.(); setEmpty(false); setEpoch((n) => n + 1); }} />;
  else screen = <BrowseScreen key={epoch} go={stack.push} />;
  return (
    <Container className="fairu-shell awai-native-host" data-state={empty ? "empty" : "ready"}>
      {screen}
      <div onClick={(event) => {
        const link = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[href]");
        const key = link?.hash.slice(1) as TabKey | undefined;
        if (!key || !TABS.some((item) => item.key === key)) return;
        event.preventDefault();
        stack.reset();
        setTab(key);
      }}>
        <Navigation label="ファイルの画面" current={tab} items={TABS.map((item) => ({ id: item.key, label: item.label, href: `#${item.key}` }))} />
      </div>
    </Container>
  );
}

export function FairuNav({ onSelect }: { onSelect: (tab: TabKey) => void }) { return <>{TABS.map((t) => <button key={t.key} onClick={() => onSelect(t.key)}>{t.label}</button>)}</>; }
export { stateFromError };
