# GarudieTime for VS Code

Coding time tracking for [Garuda Hacks](https://garudahacks.com). Works in VS Code and editors built on it, such as Cursor.

## Connect

1. Install this extension.
2. On your GarudieTime setup page, click **Connect VS Code** and confirm.

No button? Run **GarudieTime: Connect** from the Command Palette, then enter your server address and API key.

If you already ran the GarudieTime setup command, you are connected: the extension reads `~/.wakatime.cfg`.

## What is sent

File names, project names, branch names, languages, line and cursor positions and timestamps, to the server you connected. Your source code is not sent. Nothing is sent until a server is configured.

Reading AI tool transcripts is off unless you turn on `garudietime.aiTranscriptSync.enabled`.

## How it works

The extension downloads [hackatime-cli](https://github.com/hackclub/hackatime-cli), an open source sender compatible with the WakaTime protocol, into `~/.wakatime`.

## Licence

BSD 3-Clause. Based on [vscode-wakatime](https://github.com/wakatime/vscode-wakatime) by Alan Hamlett. This project is not affiliated with or endorsed by WakaTime.
