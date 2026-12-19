import { ActionButton } from "@osdk/react-components/primitives";
import { Card, Heading, Stack } from "@awai/ui/react";
import type { ScreenState } from "./FairuScreen.js";

const meta = { title: "Fairu/FairuDetail", component: Card, parameters: { layout: "padded" } };
export default meta;
const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

export const LightAndDark = {
  render: () => (
    <div>
      {(["light", "dark"] as const).flatMap((theme) =>
        states.map((state) => (
          <div key={`${theme}-${state}`} data-awai-theme={theme} data-state={state}>
            <Card><Stack><Heading level={2}>ファイルの詳細</Heading><p>名前、サイズ、場所を確認します。</p><ActionButton variant="primary">名前を変更</ActionButton></Stack></Card>
          </div>
        )),
      )}
    </div>
  ),
};
