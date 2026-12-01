# AI workflow log: Roleview prototype

Tool: Claude Code (Claude Opus 5.5) in the Claude desktop app. Time box for the prototype: about 1 hour.

## What Claude did

1. **Read the inputs.** Read `prototype-build-brief.md` (source of truth) and the diagnosis whiteboard (a Claude artifact, read through its database, not edited).
2. **Proposed a plan before any code.** Screens, the full branching interview script (every question, answer button and agent reply), a sample persona (Sam, Accounts Payable, Finance) and a neutral product name (Roleview). Waited for Andy's OK.
3. **Built the prototype** as static HTML, CSS and JavaScript in `prototype/`. The interview is a script object in `app.js`, so wording is easy to change without touching the logic.
4. **Tested it** in the browser pane, walking each branch, including the guardrail branch.
5. **Published** to GitHub Pages (see below).

## Corrections from Andy

- **Privacy message on the invite.** Claude's plan put "who sees what" only on screen 2. Andy asked for the core of it to appear already on the invite (screen 1), then be repeated in full on screen 2, to really land the message. Fixed: the invite now lists anonymous, groups of 5 or more, raw answers deleted, and approve before sharing.

## Things Claude got wrong or had to work around

- **Guardrail wording slip (caught by Claude in testing).** The first draft of the "How much of my job could AI take?" reply said the parts needing judgment "are not the parts AI is good at". That is a soft prediction and reassurance, which the guardrail forbids. Rewritten to only help the employee name those parts so leadership hears them.
- The `file://` preview could not load CSS and JS, so Claude ran a tiny local Node server for testing instead.
- Local `git` and `python3` were blocked because the Xcode license had not been accepted on the machine. Claude read the whiteboard data with `grep` instead of Python.

## Design choices worth noting

- The "Will I lose my job?" answer is visually marked as the key option, and the agent reply is preceded by a visible "Guardrail applied" box listing the rules.
- A follow-up option, "But how much of my job could AI take?", shows the second eval case from the brief (no percentages).
- The agent quotes leadership's stance word for word and says it cannot add to it, rather than reassuring on leadership's behalf.
- An "Output check passed" label appears before the summary, to hint at the real version's output check.
- After approval the chat is visibly cleared and the done screen counts the raw messages deleted.
