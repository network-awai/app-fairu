# VM walk-through, 2026-12-16 (UTC)

Awai OS (Android 17 Cuttlefish, aosp_cf_x86_64_only_phone) on gad, 1920×1080. The debug APK was installed in a throwaway user with synthetic sample data only; afterwards the VM was switched back to user 0, the user was removed and the APKs were deleted. Driven by `test/vm/walk.mts` with `test/vm/fairu.walk.json` (real `adb shell input tap` taps; WebView DevTools only to find positions and type text). `walk.log` lists every step.

- `01-browse-empty.png`
- `02-manage-sample.png`
- `03-browse.png`
- `04-folder-download.png`
- `05-entry-detail.png`
- `06-clean-duplicates-large.png`
- `07-trash.png`
- `08-opened-from-drive.png`
