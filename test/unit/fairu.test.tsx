import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ACTION_BINDINGS } from "../../osdk/constants.mts";
import { QUERIES } from "../../osdk/domain.mts";
import { App, FAIRU_REASONS } from "../../src/App";
import { renderApp, usedApiNames, type Harness } from "./harness";

const reached = { actions: new Set<string>(), queries: new Set<string>() };
function track(h: Harness) {
  return () => {
    const u = usedApiNames(h.engine);
    u.actions.forEach((a) => reached.actions.add(a));
    u.queries.forEach((q) => reached.queries.add(q));
  };
}

async function start(options = {}) {
  const h = await renderApp(App, { reasons: FAIRU_REASONS, ...options });
  return { h, user: userEvent.setup(), done: track(h) };
}

const dialog = () => screen.getByRole("dialog");

describe("閲覧", () => {
  it("shows volumes, categories and opens folders with hidden files on request", async () => {
    const { user, done } = await start();
    expect(await screen.findByText("Internal storage")).toBeInTheDocument();
    expect(screen.getByText("SD card")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /画像（2）/ })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Internal storage/ }));
    await user.click(await screen.findByRole("button", { name: /Download/ }));
    expect(await screen.findByText("sample-clip.mp4")).toBeInTheDocument();
    expect(screen.queryByText(".nomedia")).not.toBeInTheDocument();
    await user.click(screen.getByLabelText("隠しファイルを表示"));
    expect(await screen.findByText(".nomedia")).toBeInTheDocument();
    done();
  });

  it("creates, renames and trashes a folder, registers a file and grants an app", async () => {
    const { user, done } = await start();
    await user.click(await screen.findByRole("button", { name: /Internal storage/ }));
    await user.click(await screen.findByRole("button", { name: /Download/ }));
    await user.click(await screen.findByRole("button", { name: "新しいフォルダ" }));
    await user.type(within(dialog()).getByLabelText("フォルダ名"), "旅行");
    await user.click(within(dialog()).getByRole("button", { name: "作成" }));
    await user.click(await screen.findByRole("button", { name: /旅行/ }));
    await user.click(await screen.findByRole("button", { name: "フォルダ名を変更" }));
    const input = within(dialog()).getByLabelText("フォルダ名");
    await user.clear(input);
    await user.type(input, "旅行2026");
    await user.click(within(dialog()).getByRole("button", { name: "保存" }));
    expect(await screen.findByRole("heading", { name: "旅行2026" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "ファイルを登録" }));
    await user.type(within(dialog()).getByLabelText("ファイル名"), "しおり.pdf");
    await user.click(within(dialog()).getByRole("button", { name: "登録" }));
    expect(await screen.findByText("しおり.pdf")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "アプリに許可" }));
    await user.type(within(dialog()).getByLabelText("アプリの ID"), "network.awai.shashin");
    await user.click(within(dialog()).getByRole("button", { name: "許可する" }));
    await screen.findByText("許可しました");
    await user.click(screen.getByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(within(dialog()).getByRole("button", { name: "ゴミ箱へ移動" }));
    await screen.findByText("ゴミ箱へ移動しました");
    done();
  });

  it("adds and ejects a storage volume", async () => {
    const { user, done } = await start();
    await user.click(await screen.findByRole("button", { name: "保存場所を追加" }));
    await user.type(within(dialog()).getByLabelText("名前"), "USB メモリ");
    await user.selectOptions(within(dialog()).getByLabelText("種類"), "usb");
    await user.click(within(dialog()).getByRole("button", { name: "追加" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(await screen.findByText("USB メモリ")).toBeInTheDocument();
    const card = screen.getByRole("article", { name: "SD card" });
    await user.click(within(card).getByRole("button", { name: "取り外す" }));
    await user.click(within(dialog()).getByRole("button", { name: "取り外す" }));
    expect(await within(card).findByText(/取り外し済み/)).toBeInTheDocument();
    done();
  });

  it("lists a category", async () => {
    const { user, done } = await start();
    await user.click(await screen.findByRole("button", { name: /動画（1）/ }));
    expect(await screen.findByText("sample-clip.mp4")).toBeInTheDocument();
    done();
  });
});

describe("ファイルの詳細", () => {
  it("renames, moves, copies, links to Awai Drive and opens it there, then trashes", async () => {
    const { h, user, done } = await start({ initialOpen: { objectType: "Entry", primaryKey: "ent-manual" } });
    expect(await screen.findByRole("heading", { name: "sample-manual.pdf" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "名前を変更" }));
    const input = within(dialog()).getByLabelText("ファイル名");
    await user.clear(input);
    await user.type(input, "説明書.pdf");
    await user.click(within(dialog()).getByRole("button", { name: "保存" }));
    expect(await screen.findByRole("heading", { name: "説明書.pdf" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "移動" }));
    await user.click(await within(dialog()).findByRole("button", { name: "Pictures" }));
    expect(await screen.findByText(/Internal storage \/ Pictures/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "コピー" }));
    await user.click(await within(dialog()).findByRole("button", { name: "SD card" }));
    await screen.findByText("「SD card」にコピーしました");
    await user.click(screen.getByRole("button", { name: "Awai Drive と関連付け" }));
    await user.type(within(dialog()).getByLabelText("Awai Drive のファイル ID"), "fil-plan");
    await user.click(within(dialog()).getByRole("button", { name: "関連付け" }));
    await user.click(await screen.findByRole("button", { name: "Awai Drive で開く" }));
    expect(h.opened).toEqual([{ app: "hozon", ref: { objectType: "File", primaryKey: "fil-plan" } }]);
    await user.click(screen.getByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(within(dialog()).getByRole("button", { name: "ゴミ箱へ移動" }));
    await screen.findByText("ゴミ箱へ移動しました");
    done();
  });

  it("shows a refused action in Japanese", async () => {
    const { user, done } = await start({ initialOpen: { objectType: "Entry", primaryKey: "ent-photo-dup" } });
    await user.click(await screen.findByRole("button", { name: "名前を変更" }));
    const input = within(dialog()).getByLabelText("ファイル名");
    await user.clear(input);
    await user.type(input, "sample-clip.mp4");
    await user.click(within(dialog()).getByRole("button", { name: "保存" }));
    expect(await screen.findByText("同じ名前のものがすでにあります。")).toBeInTheDocument();
    done();
  });
});

describe("整理・ゴミ箱", () => {
  it("finds duplicates and large files and cleans them up", async () => {
    const { user, done } = await start();
    await user.click(await screen.findByRole("link", { name: /整理/ }));
    expect(await screen.findByText(/同じ内容のファイル 2 件/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /重複 1 件を削除/ }));
    await user.click(within(dialog()).getByRole("button", { name: "ゴミ箱へ移動" }));
    expect(await screen.findByText("重複しているファイルはありません。")).toBeInTheDocument();
    const large = screen.getByRole("heading", { name: "大きいファイル" }).parentElement!;
    expect(await within(large).findByText("sample-clip.mp4")).toBeInTheDocument();
    await user.click(within(large).getByRole("button", { name: "SD card" }));
    expect(await within(large).findByText("この大きさのファイルはありません。")).toBeInTheDocument();
    await user.click(within(large).getByRole("button", { name: "すべての保存場所" }));
    await user.click(await within(large).findByRole("button", { name: "ゴミ箱へ" }));
    await user.click(within(dialog()).getByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(screen.getByRole("link", { name: /ゴミ箱/ }));
    expect(await screen.findByText("sample-clip.mp4")).toBeInTheDocument();
    expect(screen.getByText("sample-photo (1).jpg")).toBeInTheDocument();
    const clipRow = screen.getByText("sample-clip.mp4").closest("li")!;
    await user.click(within(clipRow).getByRole("button", { name: "元に戻す" }));
    await waitFor(() => expect(screen.queryByText("sample-clip.mp4")).not.toBeInTheDocument());
    const dupRow = screen.getByText("sample-photo (1).jpg").closest("li")!;
    await user.click(within(dupRow).getByRole("button", { name: "完全に削除" }));
    await user.click(within(dialog()).getByRole("button", { name: "完全に削除" }));
    expect(await screen.findByText("ゴミ箱は空です。")).toBeInTheDocument();
    done();
  });

  it("restores and deletes trashed folders", async () => {
    const { user, done } = await start();
    await user.click(await screen.findByRole("button", { name: /SD card/ }));
    await user.click(await screen.findByRole("button", { name: "新しいフォルダ" }));
    await user.type(within(dialog()).getByLabelText("フォルダ名"), "古い");
    await user.click(within(dialog()).getByRole("button", { name: "作成" }));
    await user.click(await screen.findByRole("button", { name: /古い/ }));
    await user.click(await screen.findByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(within(dialog()).getByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(await screen.findByRole("link", { name: /ゴミ箱/ }));
    const row = (await screen.findByText("古い")).closest("li")!;
    await user.click(within(row).getByRole("button", { name: "元に戻す" }));
    await waitFor(() => expect(screen.queryByText("古い")).not.toBeInTheDocument());
    await user.click(screen.getByRole("link", { name: /閲覧/ }));
    await user.click(await screen.findByRole("button", { name: /SD card/ }));
    await user.click(await screen.findByRole("button", { name: /古い/ }));
    await user.click(await screen.findByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(within(dialog()).getByRole("button", { name: "ゴミ箱へ移動" }));
    await user.click(await screen.findByRole("link", { name: /ゴミ箱/ }));
    const again = (await screen.findByText("古い")).closest("li")!;
    await user.click(within(again).getByRole("button", { name: "完全に削除" }));
    await user.click(within(dialog()).getByRole("button", { name: "完全に削除" }));
    await waitFor(() => expect(screen.queryByText("古い")).not.toBeInTheDocument());
    done();
  });
});

describe("管理", () => {
  it("revokes a grant, stops a source and adds one", async () => {
    const { user, done } = await start();
    await user.click(await screen.findByRole("link", { name: /管理/ }));
    expect(await screen.findByText("app.example.gallery")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "取り消す" }));
    expect(await screen.findByText("許可しているフォルダはありません。")).toBeInTheDocument();
    const row = screen.getByText("Awai Drive", { selector: ".row__title" }).closest("li")!;
    await user.click(within(row).getByRole("button", { name: "停止" }));
    expect(await within(row).findByText(/停止中/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "読み取り元を追加" }));
    await user.type(within(dialog()).getByLabelText("名前"), "カメラ");
    await user.click(within(dialog()).getByRole("button", { name: "追加" }));
    expect(await screen.findByText("カメラ")).toBeInTheDocument();
    done();
  });

  it("loads the synthetic sample on an empty device", async () => {
    const { user, done } = await start({ sample: false });
    await user.click(await screen.findByRole("link", { name: /管理/ }));
    await user.click(await screen.findByRole("button", { name: "サンプルを入れる" }));
    await user.click(await screen.findByRole("link", { name: /閲覧/ }));
    expect(await screen.findByText("Internal storage")).toBeInTheDocument();
    done();
  });
});

describe("Awai Drive から開く", () => {
  it("explains when no file on this device is linked to the Drive file", async () => {
    const { done } = await start({ initialOpen: { objectType: "File", primaryKey: "fil-unknown" } });
    expect(await screen.findByText(/つながっているものはありません/)).toBeInTheDocument();
    done();
  });
});

describe("coverage", () => {
  it("reaches every ontology action and Function from a screen", () => {
    expect([...reached.queries].sort()).toEqual(QUERIES.map((q) => q.apiName).sort());
    expect([...reached.actions].sort()).toEqual(Object.keys(ACTION_BINDINGS).sort());
  });
});
