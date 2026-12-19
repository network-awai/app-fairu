# app-fairu — React screens on OSDK

Fairu's list-centered file workspace is a React screen over the repository's generated OSDK client. It uses the Phase 0 template shape: `OsdkProvider`, `OsdkThemeProvider`, `@osdk/react` hooks, `@osdk/react-components` primitives, and the vendored `@awai/ui/react` adapter.

## Screen and states

- Volumes, categories, folders, entry details, cleanup, trash and permissions read through `@osdk/react` hooks. The screens do not construct a second client or call `fetch`.
- Loading, empty, denied, error, stale and unknown are distinct. Unconfirmed states do not render zero as a substitute for a value.
- Stories live beside the components in `src/*.stories.tsx` for the single awai-os Storybook glob. Each covers Light and Dark across the six states.
- Every action passes through `VALIDATE_ONLY` and executes the identical payload only after a `VALID` receipt. The external share operation is declared behind the canonical `kotoba-client-runtime` broker.
- `App.tsx` applies `bind_native` at the root. The Android host compiles `awai-system-bars/android` and calls `SystemBars.applyForUiMode` on creation and configuration changes.
- The existing `src/app_fairu/bounded.kotoba`, `bounded_validate.kotoba`, and `page/model/source.cljk` remain. Rendering does not replace the confinement validator; removing the legacy CLJK surface is a separate follow-up.

## Develop and test

```console
pnpm install
pnpm test
pnpm run typecheck
pnpm run build
```
