import { commands, ExtensionContext } from "vscode";

export function activate(context: ExtensionContext) {
  const disposable = commands.registerCommand("task-done.taskDone", async () => {
    await Promise.all([
      commands.executeCommand("workbench.files.action.collapseExplorerFolders"),
      commands.executeCommand("workbench.action.closeAllEditors"),
    ]);
  });
  context.subscriptions.push(disposable);
}

export function deactivate() {}
