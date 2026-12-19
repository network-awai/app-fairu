import { Card, Heading, Status } from "@awai/ui/react";
import type { ScreenState } from "./FairuScreen.js";

const meta = { title: "Fairu/FairuList", component: Card, parameters: { layout: "padded" } };
export default meta;
const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

export const LightAndDark = {
  render: () => (
    <div>
      {(["light", "dark"] as const).flatMap((theme) =>
        states.map((state) => (
          <div key={`${theme}-${state}`} data-awai-theme={theme} data-state={state}>
            <Card><Heading level={2}>ファイル一覧</Heading><Status>{state}</Status><p>{state === "empty" ? "ファイルはまだありません。" : state === "unknown" ? "状態を確認できません。" : "読み込みの状態を表示します。"}</p></Card>
          </div>
        )),
      )}
    </div>
  ),
};
