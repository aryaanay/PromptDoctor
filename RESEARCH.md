## 0.4 browser changes

The current browser suite checks the local fallback in three simulated editors. It exercises keyboard and mouse edits, undo, selected text, stale drafts, navigation and ambiguous composers. The older live results below describe previous builds. The new Chrome AI path still needs a live test.

# Version 0.3 checks

One synthetic desktop review request per service ran in Claude incognito and Gemini temporary chat. Each received the earlier instructions and draft together. Both chose the coding workshop over pottery, kept Tuesday only, addressed parents, preserved the inclusive 25-word maximum and excluded emojis. Gemini included pottery among its evidence quotes. The default preview excludes all quotes until selected.

The browser tests reproduce Claude’s smart quotes and duplicate accessible summary and Gemini’s user prefix. These were fixture checks after the live model calls. The installed extension was not verified end to end on these sites. The desktop preview rejected an invented recurring day and preserved the draft. Its Windows launcher opened successfully. Local model availability on the desktop was not verified.

## Earlier 0.2 findings
# Installed extension test on December 29, 2026

In a temporary ChatGPT conversation in Chrome, the installed extension prepared a review of “Use the second one. Make it inviting.” The test operator sent the request, reopened the orb, verified the parsed preview and applied it. The draft remained unsent until the operator clicked Send. See the [exact rewrite](README.md#see-what-changed).

The response met the 25-word limit and omitted emojis, but said “Tuesdays instead of Fridays”, implying recurrence. Chrome on-device AI then handled “Make the last announcement shorter. Keep the new day.” It identified the coding workshop and inserted a prompt without sending it. It repeated “Tuesdays” and tightened the limit to under 25 words. Both paths worked mechanically. Neither guarantees factual fidelity.
# AI review in a real chat

A manual test in one temporary ChatGPT conversation used synthetic library newsletter drafts. The extension's review text was pasted directly to test the model independently of the installation. This was a qualitative check, with repeated attempts in the same conversation.

- “Go with the second one and make it inviting” resolved to the book swap. The rewrite retained the corrected Tuesday date, parents, no emojis and 45-word maximum.
- Switching to a staff interview produced a useful question about the missing name. The rewrite also carried over the schedule. Two changes to the instructions failed to remove it. The initial brief had left the event's scope ambiguous.
- Explicitly limiting the schedule to the book swap led to a rewrite telling the writer to omit that schedule.

Review the preview before applying. The live test did not establish performance across models or sites. Browser fixtures separately check composing the review, parsing a synthetic response, adding a clarification and applying the result. The following experiment measures the optional rule-based editor only.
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

## Windows inline preview · 0.5

A separate Windows Forms process hosts a synthetic writable field. The test locates it through Windows UI Automation, rejects a stale draft, opens the orb, applies an edited prompt and verifies Undo against the original text. The test build substitutes the fixture process and skips inference. A native ChatGPT field exposed a writable interface during inspection. Full native ChatGPT and Codex edits and local question quality remain unverified.

On 64-bit Windows with .NET Framework 4.x, run these commands in PowerShell from the source folder. Leave the test window focused. Exit code zero means the assertions passed.

```powershell
.\build.ps1 -TestBuild
(Start-Process .\PDFixture.exe -Wait -PassThru).ExitCode
```

Run `.\build.ps1` for the ordinary app. The browser fixtures also check that the clickable orb uses 4.8-second shape and 3.35-second light cycles and stops under reduced motion.

## Same-chat context test · 0.6

We gave ChatGPT, Claude and Gemini the same fictional workshop details in temporary or incognito chats. The invitation had to target first-time volunteers, stay under 60 words, omit prices and use Tuesday only. A one-turn acknowledgement requested only OK.

In the live 0.5.3 extension, Chrome AI on Claude and Gemini suggested recurring Tuesdays. On ChatGPT, local checks asked for an audience already supplied. In 0.6 the browser asks the model for evidence and a question, omits common one-turn acknowledgements and keeps generated prose out of the draft. A regression test rejects the invented recurrence and acknowledgement. The changed extension passed the three browser fixtures. Live checks above precede the change.

We manually sent a follow-up identifying a one-time garden cleanup with the same context instruction the Windows checkbox adds. All three replies used Tuesday once, addressed new volunteers, stayed under 60 words and omitted prices and emojis. All three also assumed no experience was needed. This single case does not establish factual reliability. Review the answer before use.

The Windows app no longer calls Ollama. The synthetic Windows editor passed context insertion, removal, Rewrite and Undo in both themes. Some runs failed the draft or write confirmation check before passing on retry. Real native insertion remains unverified.

## Long drafts and inline feedback · 0.7

The Windows test editor exposed only 2,000 characters of a 40,030-character draft through ValuePattern. Reading the full TextPattern document recovered its final marker. Both theme runs checked the exact 2,000-character boundary and the longer edit, plus the ordinary Rewrite and Undo flow. Editors without full text access may still require manual review.

Chromium fixtures for ChatGPT, Claude and Gemini each tested a draft over 38,000 characters, a repeated word near the start, a final exclusion and Undo. Each also simulated a paste cut to ten characters and checked access to the original and complete proposed text. These tests cover synchronous changes. They cannot guarantee what a provider later saves or sends. Highlight checks used the browser highlight registry and a screenshot. No live provider results are claimed for this build.
