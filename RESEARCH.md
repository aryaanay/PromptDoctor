# Does recent chat context save a question?

## Experiment

Take one draft and one earlier message containing a detail that the editor would normally ask for. Run the same editor twice, first with the draft alone and then with the earlier message available. Count whether the question for that detail still appears. Each pair contributes one target question regardless of how many other questions appear.

| Metric | Draft alone | With earlier message |
| --- | ---: | ---: |
| Target questions still asked | 12 / 12 | 1 / 12 |
| Target questions skipped | 0 / 12 | 11 / 12 |

The draft classifier also matched all 12 intended task labels. Run `node bench.cjs` from this folder to inspect the counts. [All cases and assertions](bench.cjs) are public. No prompts were sent to a chat service.

**Example.** With “For our team” above “Summarize this”, the editor skips the audience question. It still asks about length.

**Miss.** “Fix a crash” does not point back to the earlier message “The page should load”. The editor asks again about expected behavior. This is the cost of limiting when older messages affect a new draft.

**False positives.** A line like “I waited for ten minutes” can match the broad audience cue “for”. A skipped question can hide missing information. The 12 hand-written cases exercise known rules and contain helpful history. They do not estimate real-world accuracy, time saved, user preference or answer quality. There was no head-to-head product study.

## Why these checks

[OpenAI's prompting guide](https://developers.openai.com/api/docs/guides/prompt-engineering) discusses instructions and relevant context. That informed the separate project field and task-specific questions. [POSIX, Findings of EMNLP 2024](https://aclanthology.org/2024.findings-emnlp.852/) studies sensitivity to prompt changes. That motivates showing the resulting text and keeping undo available. Neither source evaluates PromptDoctor.

## Browser checks

Run `node browser.cjs` with Playwright resolvable by Node and an extension-capable Chromium executable specified by the CHROMIUM environment variable. CAPTURE=1 refreshes the example images. The release check used Node 22 and local Playwright with Chromium build 1248.

The test intercepts site requests and serves synthetic editors. It clicks the packaged UI with its closed shadow root on each fixture. A disposable copy opens that root for detailed assertions covering preset insertion, undo, selected text, stale drafts, URL changes, ambiguous composers and Enter-event counts. A separate script checks five strict-format examples. The extension never needs Playwright at runtime.

The fixtures do not exercise signed-in pages, real send handlers, model availability or model output. Before claiming improved answer quality, use unseen tasks, include irrelevant and conflicting history, compare raw and revised prompts on the same model, and blind reviewers to the condition. Score factual preservation and task completion separately.
