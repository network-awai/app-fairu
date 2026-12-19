import { ActionButton } from "@osdk/react-components/primitives";
import { Card, Heading, Stack } from "@awai/ui/react";
import type { ScreenState } from "./FairuScreen.js";

const meta = { title: "Fairu/FairuConsent", component: Card, parameters: { layout: "padded" } };
export default meta;
const states: ScreenState[] = ["loading", "empty", "denied", "error", "stale", "unknown"];

export const LightAndDark = {
  render: () => (
    <div>
      {(["light", "dark"] as const).flatMap((theme) =>
        states.map((state) => (
          <div key={`${theme}-${state}`} data-awai-theme={theme} data-state={state}>
            <Card><Stack><Heading level={2}>操作の確認</Heading><p>この操作を実行してよいか確認します。</p><ActionButton variant="primary">実行する</ActionButton></Stack></Card>
          </div>
        )),
      )}
    </div>
  ),
};
