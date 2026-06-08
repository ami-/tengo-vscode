# tengo-vscode (experimental)

VSCode extension providing LSP support for the [Tengo](https://github.com/d5/tengo) scripting language.

Syntax highlighting for Tengo is already available [Tengo Language](https://github.com/d5/tengo). This extension adds IDE features on top of it.

## Features

Powered by [`tengols`](https://github.com/ami-/tengo-language-tools) — the Tengo language server:

- Diagnostics (parse errors shown inline)
- Hover documentation
- Go to definition
- Find references
- Document symbols
- Rename
- Code completion
- Formatting (`tengofmt`)

## Installation

Download the latest `.vsix` from the [Releases](https://github.com/ami-/tengo-vscode/releases) page, then install it:

```sh
code --install-extension tengo-vscode-*.vsix
```

Or via VSCode UI: **Extensions** (`Ctrl+Shift+X`) → `···` → **Install from VSIX…**

## Requirements

Build `tengols` and `tengofmt` from [tengo-language-tools](https://github.com/ami-/tengo-language-tools):

```sh
git clone https://github.com/ami-/tengo-language-tools
cd tengo-language-tools
make
```

This produces two binaries: `tengols` (language server) and `tengofmt` (formatter). Place them on your `$PATH` or configure the path explicitly (see below).

## Configuration

| Setting | Default | Description |
|---|---|---|
| `tengols.serverPath` | `""` | Absolute path to the `tengols` binary. Leave empty to use `tengols` from `$PATH`. |
| `tengofmt.maxLineLen` | `100` | Maximum line length for the formatter. `0` means always expand. |

Example `settings.json`:

```json
{
  "tengols.serverPath": "/home/you/bin/tengols",
  "tengofmt.maxLineLen": 100
}
```

## Development

```sh
git clone https://github.com/ami-/tengo-vscode
cd tengo-vscode
npm install
npm run compile
```

Open the repo in VSCode and press **F5** to launch the Extension Development Host.

## License

MIT — see [LICENSE](LICENSE).
