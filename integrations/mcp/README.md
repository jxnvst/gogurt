# gogurt-mcp

One command that starts the MCP server of [GoGurt](https://yogurt.so), the free meeting notes app that runs on your own computer. With it, an AI app such as Claude, Cursor or Hermes can search and read your meetings, notes and transcripts.

```json
{
  "mcpServers": {
    "gogurt": {
      "command": "node",
      "args": ["/path/to/gogurt/integrations/mcp/bin/gogurt-mcp.mjs"]
    }
  }
}
```

This package is not published to npm, so `npx gogurt-mcp` does not work: point `node` at `bin/gogurt-mcp.mjs` in
your checkout, or use the helper's own path (below) as the command.

## What you need

- GoGurt installed and opened once, on Mac, Windows or Linux. [Download it here](https://github.com/jxnvst/gogurt/releases/latest).
- In GoGurt, **Settings → AI apps → Let AI apps read your meetings** turned on. It is off until you turn it on. Changing meetings is a second switch, also off.
- Node.js 18 or newer.

## What it does

The MCP server is inside GoGurt. The app ships a small helper, `gogurt-mcp`, that passes messages between an AI app and GoGurt, and opens GoGurt in the background when it's closed. This package finds that helper and starts it, with input and output handed straight through. It is the same as pasting the helper's path from GoGurt's Settings into your AI app, without the path.

It looks here:

| Computer | Place |
| --- | --- |
| Mac | `/Applications/GoGurt.app`, then `~/Applications/GoGurt.app` |
| Windows | where GoGurt was installed (it notes this in `%APPDATA%\GoGurt`), then `%LOCALAPPDATA%\Programs\GoGurt` |
| Linux | `~/.config/GoGurt/bin/gogurt-mcp`, a copy the AppImage leaves there when it opens |

Set `GOGURT_MCP_HELPER` to the helper's full path to use another copy.

## Without GoGurt

The server still starts and lists GoGurt's tools, so an AI app or a directory can see what it offers. Every tool call answers that GoGurt needs to be installed, with the download link. Install GoGurt, then restart your AI app.

## Privacy

This package makes no network calls, sends no telemetry and writes nothing to disk. Your meetings stay in GoGurt. An AI app you connect may send what it reads to its own online model.

## Development

```sh
npm test         # no dependencies to install
npm run tools    # writes tools.json again from the app's tool definitions (needs the repo's pnpm install)
```

`tools.json` is the tool list given when GoGurt isn't installed. A test in the app (`app/test/mcpLauncherTools.test.ts`) fails when it no longer matches the app.

MIT license.
