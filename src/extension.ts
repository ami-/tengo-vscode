import * as vscode from 'vscode';
import { LanguageClient, LanguageClientOptions, ServerOptions, TransportKind } from 'vscode-languageclient/node';

let client: LanguageClient | undefined;

export function activate(context: vscode.ExtensionContext) {
  const config = vscode.workspace.getConfiguration('tengols');
  const serverPath = config.get<string>('serverPath') || 'tengols';
  const maxLineLen = vscode.workspace.getConfiguration('tengofmt').get<number>('maxLineLen', 100);

  const serverOptions: ServerOptions = {
    command: serverPath,
    args: [],
    transport: TransportKind.stdio,
  };

  const clientOptions: LanguageClientOptions = {
    documentSelector: [{ scheme: 'file', language: 'tengo' }],
    initializationOptions: { maxLineLen },
  };

  client = new LanguageClient('tengols', 'Tengo Language Server', serverOptions, clientOptions);
  client.start();
  context.subscriptions.push(client);
}

export function deactivate(): Thenable<void> | undefined {
  return client?.stop();
}
