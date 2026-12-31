![PromptDoctor. Give your next prompt the context it needs.](docs/cover.svg)

<p align="center"><strong><a href="https://github.com/aryaanay/PromptDoctor/releases/latest/download/PromptDoctor.zip">Download for Chrome</a></strong> · <a href="#install">Install</a> · <a href="RESEARCH.md">Test results</a> · <a href="https://github.com/aryaanay/PromptDoctor/issues">Report a bug</a></p>

# PromptDoctor

Type the short version. PromptDoctor helps turn it into a clear request inside **ChatGPT, Claude or Gemini**. Review the wording, answer a missing question if one comes up, then put the prompt back in the chat box.

**Free extension. No API key. You press Send.**

## See what needs a second look

![Inline flags for a repeated word, an unclear quantity and a vague deadline in a test editor](docs/flags.png)

In supported Chrome editors, violet underlines mark phrases as you type. Open the orb to fix a repeated word or answer a question about a deadline or quantity. These English checks run locally. When Chrome AI is available, its review can also flag a phrase it finds ambiguous. Plain text areas show suggestions in the panel.

Open **Full draft** to check the entire proposed text. If the editor immediately reports a partial change, the panel offers both versions for manual recovery. Check the text before sending.

## One panel, one rewrite

Click the orb. When Chrome AI is ready, it reads recent user messages and suggests earlier requirements and a question. Choose the exact quotes you want, add any missing details and click **Rewrite**. The extension keeps your original draft. Check dates and corrections before you send, since even a verbatim quote can be outdated.

Without Chrome AI, local English checks suggest questions and optional instructions. Select a unique phrase before opening the orb for quick rephrasing. Reopen after an edit to undo it.

## Windows inline preview

<p><img src="docs/inline-dark.png" width="310" alt="Dark Windows panel with a draft and an extra context field"> <img src="docs/inline-light.png" width="310" alt="Light Windows panel with a longer question"></p>

The panel follows your Windows app theme. These examples use test drafts at 150% display scale.

[Download for Windows](https://github.com/aryaanay/PromptDoctor/releases/latest/download/PromptDoctor-Windows.zip), extract the folder and run **PromptDoctor.exe**. Look for the orb in the system tray. Focus a draft in ChatGPT or Codex for Windows. If the app exposes a compatible writable ProseMirror field, a second orb appears just above the editor.

Click it to review the draft. Edit the text or add a requirement, then choose **Rewrite**. Reopen the orb in the same unchanged field within two minutes to undo. PromptDoctor never presses Send. Right-click the tray icon to exit.

**Use this chat’s context** adds a visible instruction asking the current assistant to use relevant earlier details, respect corrections and ask before guessing. The assistant interprets the conversation when you press Send. The Windows orb reads only the focused draft. It runs no local model, opens no new chats and never sends on its own. Windows shows one clickable wording suggestion above the draft when it finds a match. Longer drafts get a scrolling preview. Chrome adds live underlines and supports on-device chat review.

### Other editors

Right-click the tray icon and choose **Open companion**, or open **desktop.html** in Chrome. Paste earlier instructions and a draft, then copy your reviewed prompt into any app. It does not monitor other windows. If Chrome AI is unavailable, copy the review request to your chat and paste the response back. This shares both fields with the chat provider and uses your normal message allowance.

![Desktop test rejecting an unverified recurrence while preserving the word limit](docs/desktop.png)

## Example from the 0.2 chat review

In a live ChatGPT test, the conversation covered two library workshops. The second had changed dates. The audience and word limit were several messages back.

**What we typed**

> Use the second one. Make it inviting.

**What PromptDoctor put in the composer after chat review**

> Write an inviting announcement for parents about our library's coding workshop, which has moved from Friday to Tuesday. Use 25 words or fewer and no emojis.

The rewrite recovered the topic, schedule, audience and writing constraints. The next answer still got a detail wrong. [Read the full test](RESEARCH.md).

## Install

1. [Download PromptDoctor.zip](https://github.com/aryaanay/PromptDoctor/releases/latest/download/PromptDoctor.zip) and extract it somewhere permanent.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Refresh your chat, type a draft and click the pink orb in the lower right.

To update, replace the extracted files, reload the extension in Chrome and refresh the chat.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/claude.ai.png">
  <img src="docs/chatgpt.com.png" alt="Local checks in a simulated chat. PromptDoctor recognizes an audience already supplied and offers three summary lengths.">
</picture>

*Local checks in a simulated chat. [Narrow layout](docs/gemini.google.com.png)*

## Privacy and limits

The extension runs on chatgpt.com, claude.ai and gemini.google.com. It has no analytics, external backend or automatic sending. Chrome AI receives user instructions from the last eight rendered turns, capped at 1,500 trailing characters per user message, plus your draft. Only the Windows companion offers manual chat review. Sites can see and save composer edits. Keep secrets out.

We tested a fictional workshop in temporary ChatGPT, Claude and Gemini chats. See [the results and limitations](RESEARCH.md) for the date error that led us to remove generated replacements.

## Chat skill

[PromptDoctor Full Draft Review](https://agensi.io/skills/promptdoctor-full-draft-review) works inside a chat on the text you provide. It asks the assistant to identify up to three issues and check every section before returning a complete rewrite. It has no access to other chats.

[Read the skill instructions](skill/SKILL.md)

[![Example draft](docs/preview1.png)](docs/preview1.png)

[See the flagged phrases](docs/preview2.png) · [Read the complete rewrite](docs/preview3.png)

## For developers

Load [extension/](extension/) directly. No build step is required. Run `node bench.cjs` for the rule comparison and see [browser test requirements](RESEARCH.md) for the Playwright suite. Please use fictional prompts in bug reports.
