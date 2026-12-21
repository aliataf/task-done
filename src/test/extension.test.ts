import * as assert from 'assert';
import * as vscode from 'vscode';

const EXTENSION_ID = 'aliataf.task-done';
const COMMAND_ID = 'task-done.taskDone';

function openTabCount(): number {
	return vscode.window.tabGroups.all.reduce((count, group) => count + group.tabs.length, 0);
}

// The extension host learns about closed tabs through an event, so give it a moment to arrive.
async function waitFor(condition: () => boolean, timeout = 5000): Promise<void> {
	const start = Date.now();
	while (Date.now() - start < timeout) {
		if (condition()) {
			return;
		}
		await new Promise((resolve) => setTimeout(resolve, 50));
	}
	throw new Error('Condition not met within timeout');
}

suite('Task Done Extension Test Suite', () => {
	suiteSetup(async () => {
		const extension = vscode.extensions.getExtension(EXTENSION_ID);
		assert.ok(extension, 'Extension should be present');
		await extension.activate();
	});

	teardown(async () => {
		await vscode.commands.executeCommand('workbench.action.closeAllEditors');
	});

	test('Extension should activate', () => {
		assert.strictEqual(vscode.extensions.getExtension(EXTENSION_ID)?.isActive, true);
	});

	test('Command should be registered', async () => {
		const commands = await vscode.commands.getCommands(true);
		assert.ok(commands.includes(COMMAND_ID));
	});

	test('Command should be contributed to the editor and Explorer title bars', () => {
		const menus = vscode.extensions.getExtension(EXTENSION_ID)?.packageJSON.contributes.menus;
		assert.strictEqual(menus['editor/title'][0].command, COMMAND_ID);
		assert.strictEqual(menus['view/title'][0].command, COMMAND_ID);
	});

	test('Command should close a single editor', async () => {
		const doc = await vscode.workspace.openTextDocument({ content: 'Test' });
		await vscode.window.showTextDocument(doc);
		await waitFor(() => openTabCount() === 1);

		await vscode.commands.executeCommand(COMMAND_ID);

		await waitFor(() => openTabCount() === 0);
		assert.strictEqual(vscode.window.visibleTextEditors.length, 0);
	});

	test('Command should close editors in every editor group', async () => {
		const doc1 = await vscode.workspace.openTextDocument({ content: 'Doc 1' });
		const doc2 = await vscode.workspace.openTextDocument({ content: 'Doc 2' });
		const doc3 = await vscode.workspace.openTextDocument({ content: 'Doc 3' });

		await vscode.window.showTextDocument(doc1, { viewColumn: vscode.ViewColumn.One, preview: false });
		await vscode.window.showTextDocument(doc2, { viewColumn: vscode.ViewColumn.One, preview: false });
		await vscode.window.showTextDocument(doc3, { viewColumn: vscode.ViewColumn.Two, preview: false });
		await waitFor(() => openTabCount() === 3);

		await vscode.commands.executeCommand(COMMAND_ID);

		await waitFor(() => openTabCount() === 0);
		assert.strictEqual(vscode.window.visibleTextEditors.length, 0);
	});

	test('Command should not close webview tabs', async () => {
		const panel = vscode.window.createWebviewPanel('taskDoneTest', 'Webview', vscode.ViewColumn.One, {});
		const doc = await vscode.workspace.openTextDocument({ content: 'File' });
		await vscode.window.showTextDocument(doc, { viewColumn: vscode.ViewColumn.One, preview: false });
		await waitFor(() => openTabCount() === 2);

		await vscode.commands.executeCommand(COMMAND_ID);

		await waitFor(() => openTabCount() === 1);
		const remaining = vscode.window.tabGroups.all.flatMap((group) => group.tabs);
		assert.ok(remaining.every((tab) => tab.input instanceof vscode.TabInputWebview));
		panel.dispose();
	});

	test('Command should close webview tabs when closeOnlyFileTabs is disabled', async () => {
		const config = vscode.workspace.getConfiguration('taskDone');
		await config.update('closeOnlyFileTabs', false, vscode.ConfigurationTarget.Global);
		try {
			vscode.window.createWebviewPanel('taskDoneTest', 'Webview', vscode.ViewColumn.One, {});
			await waitFor(() => openTabCount() === 1);

			await vscode.commands.executeCommand(COMMAND_ID);

			await waitFor(() => openTabCount() === 0);
		} finally {
			await config.update('closeOnlyFileTabs', undefined, vscode.ConfigurationTarget.Global);
		}
	});

	test('Command should be safe to run with no editors', async () => {
		await vscode.commands.executeCommand('workbench.action.closeAllEditors');
		await waitFor(() => openTabCount() === 0);

		await vscode.commands.executeCommand(COMMAND_ID);

		assert.strictEqual(openTabCount(), 0);
	});
});
