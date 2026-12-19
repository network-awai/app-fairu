import type { Client } from "@osdk/client";
import { OsdkThemeProvider } from "@osdk/react-components/experimental/theme";
import { bind_native } from "@awai/ui/react";
import { useEffect } from "react";
import { FairuScreen } from "./FairuScreen.js";
import { AwaiProvider } from "./awai-osdk/osdk.js";
import type { AwaiHost } from "./osdk/awaiHost.js";
import type { LocalOntologyEngine } from "./osdk/localOntologyEngine.js";

export interface AppProps {
  readonly client: Client;
  readonly engine: LocalOntologyEngine;
  readonly host: AwaiHost;
  readonly initialOpen?: { readonly objectType: string; readonly primaryKey: string } | null;
}

export function App({ client, engine, host, initialOpen }: AppProps) {
  useEffect(() => bind_native(document.documentElement), []);
  return (
    <OsdkThemeProvider defaultTheme="system">
      <AwaiProvider client={client} engine={engine} host={host}>
        <FairuScreen initialOpen={initialOpen} />
      </AwaiProvider>
    </OsdkThemeProvider>
  );
}
