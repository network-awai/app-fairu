// Fairu (Files by Google counterpart): browse volumes and folders, file
// types, large and duplicate files, trash, and folder permissions.
import { useObservableClient } from "@osdk/react";
import { useEffect, useState } from "react";
import type { RootProps } from "./osdk/startApp";
import { loadSample } from "./osdk/sample";
import { BrowseScreen, CategoryScreen, FolderScreen, type Nav } from "./screens/browse";
import { CleanScreen, ManageScreen, TrashScreen } from "./screens/clean";
import { DriveFileScreen, EntryScreen } from "./screens/entry";
import { BottomNav, useApp, type Tab } from "./ui/kit";
import { useStack } from "./ui/useStack";
import { useOsdkClient } from "@osdk/react";

type TabKey = "browse" | "clean" | "trash" | "manage";
const TABS: readonly Tab<TabKey>[] = [
  { key: "browse", label: "閲覧", icon: "▤" },
  { key: "clean", label: "整理", icon: "✦" },
  { key: "trash", label: "ゴミ箱", icon: "🗑" },
  { key: "manage", label: "管理", icon: "⚙" },
];

export const FAIRU_REASONS: ReadonlyArray<readonly [RegExp, string]> = [
  [/Volume .* mountState/, "取り外した保存場所には書き込めません。"],
  [/providerActive/, "停止した読み取り元は使えません。"],
];

export function App({ engine, initialOpen }: RootProps) {
  const [tab, setTab] = useState<TabKey>("browse");
  const stack = useStack<Nav>(
    initialOpen?.objectType === "Entry"
      ? [{ kind: "entry", entryId: initialOpen.primaryKey }]
      : initialOpen?.objectType === "Folder"
        ? [{ kind: "folder", folderId: initialOpen.primaryKey }]
        : initialOpen?.objectType === "File"
          ? [{ kind: "drive-file", hozonFileId: initialOpen.primaryKey }]
          : [],
  );
  const [empty, setEmpty] = useState(engine.isEmpty());
  const client = useOsdkClient();
  const observable = useObservableClient();
  const { notify } = useApp();
  useEffect(() => {
    if (engine.status.loadError) notify("保存データを読み込めませんでした。データは消さずに残しています。", "error");
  }, [engine, notify]);

  const sample = async () => {
    await loadSample(client);
    await observable.invalidateAll?.();
    setEmpty(engine.isEmpty());
    notify("サンプルを入れました");
  };

  const top = stack.top;
  let screen;
  if (top?.kind === "folder") screen = <FolderScreen key={top.folderId} folderId={top.folderId} go={stack.push} onBack={stack.pop} />;
  else if (top?.kind === "entry") screen = <EntryScreen key={top.entryId} entryId={top.entryId} onBack={stack.pop} />;
  else if (top?.kind === "drive-file") screen = <DriveFileScreen key={top.hozonFileId} hozonFileId={top.hozonFileId} onBack={stack.pop} />;
  else if (top?.kind === "category") screen = <CategoryScreen category={top.category} go={stack.push} onBack={stack.pop} />;
  else if (tab === "clean") screen = <CleanScreen go={stack.push} />;
  else if (tab === "trash") screen = <TrashScreen />;
  else if (tab === "manage") screen = <ManageScreen onLoadSample={sample} empty={empty} />;
  else screen = <BrowseScreen go={stack.push} />;

  return (
    <div className="app">
      {screen}
      <BottomNav
        label="ファイル"
        tabs={TABS}
        current={tab}
        onSelect={(k) => {
          stack.reset();
          setTab(k);
        }}
      />
    </div>
  );
}
