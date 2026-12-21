# Change Log

All notable changes to the "task-done" extension are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/).

## [1.3.0] - 2026-12-21

### Added

- `taskDone.closeOnlyFileTabs` setting (default: `true`). Thanks to [@joellemd](https://github.com/joellemd) for the contribution ([#1](https://github.com/aliataf/task-done/pull/1)).

### Changed

- Task Done now closes only file tabs and leaves webviews (such as the Claude Code panel) and terminals open. Set `taskDone.closeOnlyFileTabs` to `false` to close every tab as before.

## [1.2.0]

### Added

- Works in VS Code for the Web (vscode.dev, github.dev).
- Task Done button in the Explorer title bar, so it is reachable when no editor is open.
- Works in Restricted Mode (untrusted workspaces) and in virtual workspaces.
- In remote windows (SSH, WSL, Dev Containers) the extension runs locally and no longer needs to be installed on the remote.

### Changed

- New high-resolution Marketplace icon and a sharp vector icon for the toolbar button.
- The `task-done.taskDone` command now completes only after the editors are closed and the folders are collapsed.
- The published package no longer contains development files.
- Build moved from webpack to esbuild, tests moved to `@vscode/test-cli`, and all development dependencies upgraded.

## [1.1.7] - 2026-01-13

### Changed

- Lowered the minimum supported VS Code version to 1.78.

## [1.1.6] - 2026-01-12

### Changed

- Publishing to the VS Code Marketplace and Open VSX now runs as separate jobs.

## [1.1.5] - 2026-01-09

### Added

- The extension is now also published to the Open VSX Registry.

## [1.1.1] – [1.1.4] - 2026-01-09

### Added

- Integration tests and an automated build, test and release pipeline.

### Changed

- Upgraded dependencies and modernized the codebase.
- Removed the redundant activation events.

## [1.0.1]

- Licensed the extension under the MIT license.

## [1.0.0]

- First stable version of the extension.
