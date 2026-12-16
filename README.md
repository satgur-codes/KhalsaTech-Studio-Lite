# KhalsaTech Studio Lite

**KhalsaTech Studio Lite** is an ultra-lightweight, VS Code-inspired desktop and web IDE built for fast, interactive Python 3 development, file management, and data/ML lab workflows.

## Key Features

- **Interactive Python 3 Execution:** Run scripts instantly with `Ctrl + Enter` or the **Run** button, with full support for interactive standard input (`input()` / `stdin`).
- **Integrated Output Panels:** View console output, generated plots, live previews, and interactive inputs in dedicated tabs.
- **Workspace & File Explorer:** Open individual files or entire project folders, create new files/folders, and drag-and-drop files directly into your workspace.
- **Fast Navigation & Editing:** Quick-open files (`Ctrl + P`), syntax-highlighted code editor, one-click code formatting, and local file saving.
- **Native Desktop Integration:** Custom frameless dark title bar, Windows Start Menu and Desktop shortcuts, and automatic background updates via GitHub Releases.

## Download & Installation (Windows)

1. Go to the [Releases](https://github.com/satgur-codes/KhalsaTech-Studio-Lite/releases) page.
2. Under the latest release, download **`KhalsaTech Studio Lite Setup 1.0.3.exe`**.
3. Run the installer and follow the setup wizard (**Next → Next → Install → Finish**).
4. Launch **KhalsaTech Studio Lite** from your Desktop shortcut or Windows Start Menu.

> **Note on Windows SmartScreen:** Until open-source code signing is active on releases, Windows Defender SmartScreen may display an *"Unrecognized app"* prompt on first launch. Click **More info → Run anyway** to proceed.

## Build from Source

All official Windows installers are built transparently from this repository using GitHub Actions. To build locally on Windows:

```bash
git clone [https://github.com/satgur-codes/KhalsaTech-Studio-Lite.git](https://github.com/satgur-codes/KhalsaTech-Studio-Lite.git)
cd KhalsaTech-Studio-Lite
npm install
npm run build
