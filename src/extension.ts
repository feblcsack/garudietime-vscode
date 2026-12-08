import * as vscode from 'vscode';

import {
  COMMAND_LOGIN,
  COMMAND_API_KEY,
  COMMAND_API_URL,
  COMMAND_CONFIG_FILE,
  COMMAND_DASHBOARD,
  COMMAND_DEBUG,
  COMMAND_DISABLE,
  COMMAND_TOGGLE_UNKNOWN_PROJECT_ALERTS,
  COMMAND_LOG_FILE,
  COMMAND_PROXY,
  COMMAND_STATUS_BAR_CODING_ACTIVITY,
  COMMAND_STATUS_BAR_ENABLED,
  COMMAND_AI_TRANSCRIPT_SYNC,
  LogLevel,
} from './constants';

import { Logger } from './logger';
import { GarudieTime } from './wakatime';

var logger = new Logger(LogLevel.INFO);
var garudieTime: GarudieTime;

export function activate(ctx: vscode.ExtensionContext) {
  garudieTime = new GarudieTime(ctx, logger);

  ctx.globalState?.setKeysForSync(['garudietime.apiKey']);

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_LOGIN, function () {
      garudieTime.connect();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_API_KEY, function () {
      garudieTime.promptForApiKey();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_API_URL, function () {
      garudieTime.promptForApiUrl();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_PROXY, function () {
      garudieTime.promptForProxy();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_DEBUG, function () {
      garudieTime.promptForDebug();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_DISABLE, function () {
      garudieTime.promptToDisable();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_TOGGLE_UNKNOWN_PROJECT_ALERTS, function () {
      garudieTime.toggleUnknownProjectAlerts();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_AI_TRANSCRIPT_SYNC, function () {
      garudieTime.promptAiTranscriptSync();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_STATUS_BAR_ENABLED, function () {
      garudieTime.promptStatusBarIcon();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_STATUS_BAR_CODING_ACTIVITY, function () {
      garudieTime.promptStatusBarCodingActivity();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_DASHBOARD, function () {
      garudieTime.openDashboardWebsite();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_CONFIG_FILE, function () {
      garudieTime.openConfigFile();
    }),
  );

  ctx.subscriptions.push(
    vscode.commands.registerCommand(COMMAND_LOG_FILE, function () {
      garudieTime.openLogFile();
    }),
  );

  ctx.subscriptions.push(
    vscode.window.registerUriHandler({
      handleUri: (uri) => void garudieTime.handleUri(uri),
    }),
  );

  ctx.subscriptions.push(garudieTime);

  garudieTime.initialize();
}

export function deactivate() {
  garudieTime.dispose();
}
