#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::Manager;

fn main() {
  tauri::Builder::default()
    .plugin(tauri_plugin_log::Builder::default().build())
    .plugin(tauri_plugin_dialog::init())
    .plugin(tauri_plugin_fs::init())
    .plugin(tauri_plugin_shell::init())
    .plugin(tauri_plugin_window::init())
    .plugin(tauri_plugin_notification::init())
    .plugin(tauri_plugin_path::init())
    .plugin(tauri_plugin_process::init())
    .plugin(tauri_plugin_clipboard::init())
    .setup(|app| {
      #[cfg(debug_assertions)]
      {
        let window = app.get_window("main").expect("main window");
        window.open_devtools();
      }
      Ok(())
    })
    .invoke_handler(tauri::generate_handler![
      // Phase 2: No backend commands yet - placeholder for Phase 3+ provider commands
    ])
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
