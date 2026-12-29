# PromptDoctor

**Ask for a better prompt before you ask for an answer.**

[Download the extension](https://github.com/aryaanay/PromptDoctor/releases/latest/download/PromptDoctor.zip) · [Tests and failures](RESEARCH.md)

You type “Go with the second one and make it inviting.” In a temporary ChatGPT conversation, the review identified a library book swap, kept the updated date, and remembered the audience, emoji restriction and 45-word limit.

## Install in Chrome

Extract PromptDoctor.zip into a permanent folder. Open `chrome://extensions`, enable Developer mode, click **Load unpacked** and select the folder with manifest.json. Refresh the chat page. For an existing unpacked installation, replace its files and reload the extension.

## Review a draft

Click the pink orb in ChatGPT, Claude or Gemini. Add any missing project details. Choose an option.

- **Review on device** uses Chrome’s built-in AI if already available. It receives the draft, project field and up to eight rendered turns, up to 1,000 trailing characters each. It can work without sending a review message. Availability and quality vary.
- **Prepare chat review** puts an editing request in the current composer. Review it and press Send. This consumes a regular chat message and shares the draft and project field with that chat provider. After the reply finishes, reopen the orb with the composer empty. Check the editable prompt, answer any question and choose **Apply AI rewrite**. You decide when to send the result. If the reply format isn't recognized, copy the prompt from the response.
- **Quick edits without AI** uses English rules and up to two recent user messages. Select a unique phrase before opening the orb for simple rephrasings.

The extension has no API key, external backend, telemetry or automatic sends. Use a free chat plan within its limits. Sites can see composer edits and may store drafts. Avoid secrets. Check for details carried over from earlier topics. Reopen the orb to undo before editing the inserted draft.

## Quick edits preview

![Rule-based quick edits in a simulated editor](docs/claude.ai.png)

## Development

Load the extension directory directly. Run `node bench.cjs` for the rule comparison and see [browser test requirements](RESEARCH.md). The chat-assisted workflow relies on the provider's response format. Hidden files and project settings are not read by the extension.
