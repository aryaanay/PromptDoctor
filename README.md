![PromptDoctor. Give your next prompt the context it needs.](docs/cover.svg)

<p align="center"><strong><a href="https://github.com/aryaanay/PromptDoctor/releases/latest/download/PromptDoctor.zip">Download for Chrome</a></strong> · <a href="#install">Install</a> · <a href="RESEARCH.md">Test results</a> · <a href="https://github.com/aryaanay/PromptDoctor/issues">Report a bug</a></p>

# PromptDoctor

Type the short version. PromptDoctor helps turn it into a clear request inside **ChatGPT, Claude or Gemini**. Review the wording, answer a missing question if one comes up, then put the prompt back in the chat box.

**Free extension. No API key. You press Send.**

## Keep your requirements intact

Version 0.3 starts with your original draft. The AI explains its interpretation and proposes earlier sentences. Only sentences that match your earlier wording appear as selectable quotes. Pick the ones that still apply. A quote can be accurate but out of date. Expand **AI suggestion** to inspect the full rewrite and explicitly choose it if you prefer. That optional text is model-generated and may change details.

## Windows companion

[Download for Windows](https://github.com/aryaanay/PromptDoctor/releases/latest/download/PromptDoctor-Windows.zip), extract the whole folder and open **PromptDoctor.cmd**. It runs in a separate Chrome app window. Paste earlier instructions and a draft, then copy your reviewed prompt into any app. It does not monitor other windows. If Chrome AI is unavailable, copy the review request to your chat and paste the response back. This shares both fields with the chat provider and uses your normal message allowance.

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

## Pick your review

| Mode | Best for | How it works |
| --- | --- | --- |
| **Review on device** | Keeping a review off the chat thread | Chrome AI reads recent messages and returns an editable preview. Appears on supported setups with the model ready. |
| **Prepare chat review** | Following a long conversation | Send one review request in the current chat. When the reply finishes, reopen the orb with the composer empty. Uses one extra message from your plan. |
| **Quick edits without AI** | A fast change of tone, length or format | Local English rules suggest edits. Select a unique phrase before opening the orb to rephrase just that passage. |

Add project details the chat cannot see in the optional field. Check the preview and click **Apply AI rewrite**. Reopen the orb before changing the draft to undo. If the chat returns an unexpected format, copy the suggested prompt from its reply.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/claude.ai.png">
  <img src="docs/chatgpt.com.png" alt="Quick edits in a simulated chat. PromptDoctor recognizes an audience already supplied and offers three summary lengths.">
</picture>

*Quick edits in a simulated chat. [Narrow layout](docs/gemini.google.com.png)*

## Privacy and limits

The extension runs on chatgpt.com, claude.ai and gemini.google.com. It has no analytics, external backend or automatic sending. Chrome AI receives user instructions from the last eight rendered turns, capped at 1,500 trailing characters per user message, plus your draft and project field. Quick edits can use two recent user messages. Chat review shares the draft and project field with the current provider when sent. Sites can see and save composer edits. Keep secrets out.

Both AI paths ran in ChatGPT on 0.2. The 0.3 review request was tested directly in Claude and Gemini. Browser insertion on those two sites has fixture coverage only. Models can carry over outdated details. Check dates, numbers and exclusions before sending.

## For developers

Load [extension/](extension/) directly. No build step is required. Run `node bench.cjs` for the rule comparison and see [browser test requirements](RESEARCH.md) for the Playwright suite. Please use fictional prompts in bug reports.
