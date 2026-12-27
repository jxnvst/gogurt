# GoGurt for Hermes

Lets a Hermes agent search and read the meetings in [GoGurt](https://yogurt.so), the free meeting notes app that runs on your own computer: notes, summaries, transcripts and calendar details.

```sh
hermes plugins install gogurt
hermes plugins enable gogurt
```

## What you need

- GoGurt installed and opened once, on Mac, Windows or Linux. [Download it here](https://github.com/jxnvst/gogurt/releases/latest).
- In GoGurt, **Settings → AI apps → Let AI apps read your meetings** turned on. It is off until you turn it on.
- Node.js 18 or newer, for `npx`.

## What's in it

- One MCP server, `gogurt`, run as `npx -y gogurt-mcp@0.1.0`. That package ([source](../mcp)) finds the helper inside the installed GoGurt and starts it. The MCP server itself is inside the app.
- One skill, `gogurt:gogurt`, on finding and reading meetings.

## Good to know

- **Network:** `npx` downloads the `gogurt-mcp` package from npm the first time. After that nothing here goes online: the package makes no network calls and has no telemetry, and it talks to GoGurt over a local socket (a named pipe on Windows).
- **What the agent reads:** your meetings, notes, transcripts and calendar details (attendees' names and emails) come back as tool results, so they reach whichever model Hermes is using.
- **Starting GoGurt:** when GoGurt is closed, its helper opens it in the background with no window, unless you quit it yourself.
- **Changes:** GoGurt can also let AI apps rename, file, edit and trash meetings and start or stop a recording. That is a second switch in GoGurt, off by default. The plugin marks the server untrusted, so Hermes asks before each of those tools as well, and they don't run unattended.
- **Tools:** the tool list comes from the installed GoGurt, so it follows the app's version, not this folder's.
- **Without GoGurt:** the server still starts, and every tool answers that GoGurt needs to be installed.
