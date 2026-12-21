# Task Done

One click to wrap up a task: closes every open file tab in the current window and collapses all folders in the Explorer. Non-file tabs such as webviews (e.g. the Claude Code panel) and terminals are left open.

## Settings

- `taskDone.closeOnlyFileTabs` (default: `true`): close only file tabs. Set to `false` to close every tab, including webviews and terminals.

## Preview

![Task Done preview](https://raw.githubusercontent.com/aliataf/task-done/4adc4c25ebc0b7b11697cef4b972244c66c157ee/images/preview.gif)

## Usage

Click the green check mark in the editor title bar or in the Explorer title bar, or run **Task Done** from the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).

To use a keyboard shortcut, open **Keyboard Shortcuts** and assign a key to the `task-done.taskDone` command.

Works in VS Code 1.78 and later, including VS Code for the Web ([vscode.dev](https://vscode.dev), [github.dev](https://github.dev)).

## Development

```bash
npm install     # install dependencies
npm run watch   # rebuild on change, then press F5 to launch the extension
npm test        # type-check, lint, bundle and run the integration tests
```

Releases are published to the VS Code Marketplace and Open VSX by pushing a `v*` tag that matches the version in `package.json`.

## Release Notes

See the [changelog](https://github.com/aliataf/task-done/blob/main/CHANGELOG.md).

## License

[MIT](https://github.com/aliataf/task-done/blob/main/LICENSE) © [Ali Ataf](https://www.aliataf.me)
