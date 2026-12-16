// Awai Shell host v1 for this app: app-scoped state lives in the WebView;
// the only native operations are the host handshake and the allowlisted
// Awai OPEN_OBJECT intent (show an object in another Awai app, or read the
// one this app was opened with). No network, path or command authority.
#[cfg(target_os = "android")]
struct AwaiShell(tauri::plugin::PluginHandle<tauri::DynRuntime>);

const APPS: [&str; 4] = ["hozon", "fairu", "shashin", "renrakusaki"];

fn valid_type(s: &str) -> bool {
    let b = s.as_bytes();
    !b.is_empty() && b.len() <= 64 && b[0].is_ascii_alphabetic() && b.iter().all(|c| c.is_ascii_alphanumeric())
}
fn valid_key(s: &str) -> bool {
    let b = s.as_bytes();
    !b.is_empty() && b.len() <= 120 && b[0].is_ascii_alphanumeric() && b.iter().all(|c| c.is_ascii_alphanumeric() || b"._:-".contains(c))
}

#[tauri::command]
fn awai_host_info() -> serde_json::Value {
    serde_json::json!({"schema": "awai.shell.host.v1", "openObject": cfg!(target_os = "android")})
}

#[tauri::command]
async fn awai_open_object(_handle: tauri::AppHandle, app: String, object_type: String, primary_key: String) -> Result<serde_json::Value, String> {
    if !APPS.contains(&app.as_str()) || !valid_type(&object_type) || !valid_key(&primary_key) {
        return Err("refused".into());
    }
    #[cfg(target_os = "android")]
    {
        use tauri::Manager;
        let result: serde_json::Value = _handle.state::<AwaiShell>().0
            .run_mobile_plugin_async("openObject", serde_json::json!({"app": app, "objectType": object_type, "primaryKey": primary_key}))
            .await.map_err(|_| "open-failed")?;
        return Ok(result);
    }
    #[cfg(not(target_os = "android"))]
    Ok(serde_json::json!({"opened": false}))
}

#[tauri::command]
async fn awai_pending_open(_handle: tauri::AppHandle) -> Result<serde_json::Value, String> {
    #[cfg(target_os = "android")]
    {
        use tauri::Manager;
        let result: serde_json::Value = _handle.state::<AwaiShell>().0
            .run_mobile_plugin_async("pendingOpen", serde_json::json!({})).await.map_err(|_| "pending-failed")?;
        return Ok(result);
    }
    #[cfg(not(target_os = "android"))]
    Ok(serde_json::Value::Null)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .runtime(tauri_runtime_wry::Wry::default())
        .plugin(tauri::plugin::Builder::<tauri::DynRuntime, ()>::new("awai-shell").setup(|_app, _api| {
            #[cfg(target_os = "android")]
            {
                use tauri::Manager;
                let handle = _api.register_android_plugin("network.awai.shell", "AwaiShellPlugin")?;
                _app.manage(AwaiShell(handle));
            }
            Ok(())
        }).build())
        .invoke_handler(tauri::generate_handler![awai_host_info, awai_open_object, awai_pending_open])
        .run(tauri::generate_context!())
        .expect("initialization failed");
}
