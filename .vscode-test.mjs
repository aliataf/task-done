import { defineConfig } from '@vscode/test-cli';

export default defineConfig({
	files: 'out/test/**/*.test.js',
	// Set VSCODE_VERSION to test against a specific release, e.g. the minimum in `engines.vscode`.
	version: process.env.VSCODE_VERSION || 'stable',
	launchArgs: [
		'--disable-extensions',
		'--disable-gpu',
		'--disable-workspace-trust',
		'--skip-welcome',
		'--skip-release-notes',
	],
	mocha: {
		ui: 'tdd',
		timeout: 20000,
	},
});
