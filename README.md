![PromptDoctor. Give your next prompt the context it needs.](docs/cover.svg)

<p align="center"><strong><a href="https://github.com/aryaanay/PromptDoctor/releases/latest/download/PromptDoctor.zip">Download for Chrome</a></strong> · <a href="#install">Install</a> · <a href="RESEARCH.md">Test results</a> · <a href="https://github.com/aryaanay/PromptDoctor/issues">Report a bug</a></p>

# PromptDoctor

Type the short version. PromptDoctor helps turn it into a clear request inside **ChatGPT, Claude or Gemini**. Review the wording, answer a missing question if one comes up, then put the prompt back in the chat box.

**Free extension. No API key. You press Send.**

## One panel, one rewrite

Click the moving orb next to your chat. PromptDoctor automatically checks recent user messages when Chrome AI is ready. Pick the earlier sentences you want to keep, fill in any missing detail, then click **Rewrite**. Your original draft stays intact unless you select the suggested wording. Only exact matches qualify as earlier quotes, but an exact quote can still be irrelevant. Check the model’s proposed wording separately.

Without Chrome AI, local English checks suggest questions and optional instructions. Select a unique phrase before opening the orb for quick rephrasing. Reopen after an edit to undo it.

## Windows inline preview

<p><img src="docs/inline-dark.png" width="310" alt="Dark Windows panel with a draft and an extra context field"> <img src="docs/inline-light.png" width="310" alt="Light Windows panel with a longer question"></p>

The panel follows your Windows app theme. These examples use test drafts at 150% display scale.

[Download for Windows](https://github.com/aryaanay/PromptDoctor/releases/latest/download/PromptDoctor-Windows.zip), extract the folder and run **PromptDoctor.exe**. Look for the orb in the system tray. Focus a draft in ChatGPT or Codex for Windows. If the app exposes a compatible writable ProseMirror field, a second orb appears just above the editor.

Click it to review the draft. Edit the text or add a requirement, then choose **Rewrite**. Reopen the orb in the same unchanged field within two minutes to undo. PromptDoctor never presses Send. Right-click the tray icon to exit.

This preview reads only the focused draft when you click. For drafts under 3,500 characters it asks an existing local Ollama installation for questions using `qwen2.5:1.5b` at `127.0.0.1:11434` if at least 2,400 MiB is available. It downloads nothing. Without the model you can still edit manually. Only your edits and additions go into the field. Use the extension for automatic chat context.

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

Both AI paths ran in ChatGPT on 0.2. The 0.3 review request was tested directly in Claude and Gemini. Browser insertion on those two sites has fixture coverage only. Models can carry over outdated details. Check dates, numbers and exclusions before sending.

## For developers

Load [extension/](extension/) directly. No build step is required. Run `node bench.cjs` for the rule comparison and see [browser test requirements](RESEARCH.md) for the Playwright suite. Please use fictional prompts in bug reports.
