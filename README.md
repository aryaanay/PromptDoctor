# PromptDoctor

**Catch the missing detail before you hit send.**

[Download the Chrome extension](https://github.com/aryaanay/PromptDoctor/releases/latest/download/PromptDoctor.zip) · [How we tested it](RESEARCH.md) · [Privacy](#privacy)

![PromptDoctor spotting an audience already supplied in chat and offering three summary lengths in a dark sample editor](docs/claude.ai.png)

You already told the assistant who the summary is for. You type “Summarize this.” PromptDoctor checks the recent conversation, recognizes the audience and asks how short the summary should be. Pick **3 bullets** and press **Apply rewrite**. The revised prompt lands in the composer for your review.

## Try it in Chrome

1. Download and extract **PromptDoctor.zip**. Keep the extracted folder.
2. Open `chrome://extensions`, enable **Developer mode**, choose **Load unpacked**, then select the folder containing `manifest.json`.
3. Refresh ChatGPT, Claude or Gemini on the web. Start a draft and click the pink orb in the lower right. A dot means the draft alone may be missing a detail.
4. Change the task if the guess is wrong. Choose a suggestion or type your own answer. Expand **Project context** for constraints the conversation doesn't include.
5. Review the preview and press **Apply rewrite**. Reopen the orb for **Undo** before changing the draft. You control Send.

For a smaller edit, select a unique phrase like “make this better” first, then click the orb and pick a replacement. Repeated selections are skipped to avoid replacing the wrong occurrence.

![Light theme with a sample ChatGPT composer](docs/chatgpt.com.png)

## What runs locally

The default English editor uses task-specific rules for debugging, comparisons, summaries, writing, planning, explanations and revisions. A general fallback asks about your goal. Short drafts and mixed requests can fool it. Correct the task in the dropdown or turn off **Using recent chat**.

**Refine on device** appears only if the browser reports an already available [LanguageModel API](https://developer.chrome.com/docs/ai/prompt-api). This optional experiment can rewrite the preview more freely. Check names, numbers and constraints before applying. The standard editor works without it.

## Privacy

The extension runs on chatgpt.com, claude.ai and gemini.google.com. It checks the composer for missing details. Opening a review can read up to 1,200 trailing characters from each of two recent rendered user messages. Reference cues determine whether they inform suggestions. The optional local model receives the draft, task, applicable history and answers when requested.

No analytics, account, remote API, saved chat database or automatic sending. The last undo is held in tab memory. The host site can see edits placed into its composer and may save drafts before you send. Treat the panel as part of that page. Never paste secrets.

## Preview status

Screenshots show the running extension over synthetic chats. [Narrow layout](docs/gemini.google.com.png). Site updates can break detection. Hidden project files, attachments and assistant responses are outside this version's context. Use plain text. Some rich drafts are blocked and formatting may be lost. If the orb disappears, check that only one composer is visible.

Run `node bench.cjs` for the self-contained comparison. See [the test notes](RESEARCH.md) for browser coverage and limitations. No build step or runtime dependencies.
