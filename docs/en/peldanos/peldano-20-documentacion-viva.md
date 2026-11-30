# Step 20 — Living documentation and manuals a person can follow without AI (step contract)

**Stretch:** going live.
**When:** the user manual grows with every functional block, at its close, with the new screens;
fed by the closed pending items, which are the documentation of what was done. The three complete
manuals are generated in the go-live stretch, after step 15, and the test with a person who does
not program is done before the first deployment. The same-commit routine applies throughout
operation.
**Form:** routine; plus one long shot when the manuals are generated.
**Size:** proportional. A small system needs, at minimum, the infrastructure and recovery manual;
the user manual can be one page. What does not change: if the person who built it disappears,
somebody else has to be able to carry on.

## What it is for

Make the system usable, maintainable and recoverable without the agent and without you. If on the
day there is no agent it cannot be deployed, it is not finished. In the classical method
documentation was expensive and it aged; here regenerating it is free, so the rule becomes "in the
same commit" and "reproducible by hand". The manuals I wrote for the Health Fund with that
criterion are the model [Ref. 24](../REFERENCIAS.md#ref-24); and the project file that turned into
a history of thousands of lines is the counterexample [Ref. 41](../REFERENCIAS.md#ref-41).

A quality criterion for the recovery manual, which lets you judge it without being technical: **a
trusted person who does not program has to be able to follow it, at three in the morning, with
the system down and the agent offline**. If at any step it says "check with the developer" or
"depending on the case", that step is incomplete.

And that test **leaves three things written down**, because if it leaves nothing, the gate is
fulfilled without measuring anything -- which is the cheapest way to have a decorative gate. The
three are: the **measured time** end to end (when the person started, when the system was working
again), the **exact point where they got stuck** (the step of the manual, in their words, not in
yours), and **every word they did not understand**. The three go with a date and the name of
whoever ran the test. And every word they did not understand **opens a pending item**: either the
manual explains it, or the thing gets renamed across the whole system. That list of words is, on
top of that, the best input for the user glossary of step 2, and the retrospective of step 23 uses
it as a proposed change.

Without these manuals, said in one word that needs no explanation: **the owner is not an owner,
they are a tenant**. They have the system, they pay for it, and they cannot get in without asking
permission from whoever built it.

And a source you must not waste: the closed pending items. Each one carries its specification, its
decision, its evidence and its date. The user manual is not written from scratch at the end: it is
assembled, block by block, from the pending items that were closed, and the changelog comes
straight out of them.

## 1. Required context

What follows is the generic list. The concrete files you have to have made before each prompt,
with their content and their minimum state, are in section 2, in the "Before sending the
prompt" block that precedes each one.

- Who the readers of each manual are: the end user, the one who maintains, the one who operates
  the infrastructure. The business knows; the agent asks if it is not clear.
- The system running in the test environment, to take real screenshots.
- The closed pending items of the block, with their closing documentation (step 5).
- `docs/DEPLOYMENT.md` (step 15) and `docs/LOCKS.md` (step 14), which are inputs.

## 2. Prompts

**Routine (goes in the working agreement):**

**Before sending the prompt**, this has to exist, and you (or the business with you) make it, not
the agent:

- `docs/WORKING_AGREEMENT.md`, where the routine goes.
- The decision about which manuals the system is going to have and who each one is for (the end
  user, the one who maintains it, the one who operates the infrastructure), written in
  `PROJECT.md` or said in the chat, so that "the corresponding manual" means something.
- Minimum acceptable state: there is a list of manuals, each one with its reader.

> Every change that modifies what the user sees, what the operator does, or how the system is
> deployed, updates the corresponding manual in the same commit. At the close of every
> functional block, add to the user manual the screens and flows of the pending items closed
> in that block, with real screenshots from the test environment, and add their entries to the
> changelog. If you do not know which manual, ask.
>
> When you need a decision from me, ask it with the four parts of UX-28
> (`docs/ANEXO_HEURISTICAS.md`) and in this order: the data that makes the question necessary,
> listed; one paragraph of at most five lines that links that data and lets the question be seen;
> the question itself with its possible answers numbered; and your recommendation. Say it at the
> technical depth the project declared in `communication_depth` -- `beginner`, `decision_maker` or
> `technical`; if the project declared none, use `decision_maker`.
>
> When what you need is not a decision but to learn something -- what serves the users, or what
> shape the design should take -- ask it open, as talk, with the four demands of UX-29
> (`docs/ANEXO_HEURISTICAS.md`): no numbered list of answers, because the list would be written by
> whoever does not know yet; name what you do not know and why it matters, one thing at a time;
> leave that open space in the design too, before any option; and before you fill in a low-level
> design rule the design does not state, say what you are about to infer and where you take it
> from, and ask me whether I have my own rules for it. When in doubt between deciding and
> learning, treat the question as one that learns.
>
> Before you propose how something will be handled, ask me how deep the coverage has to go and
> write it in `coverage_depth` -- `demo`, `production` or `enterprise`; the project declares it,
> there is no default, and if it is not declared do not assume one. Say in that same question that
> what gets built asks for professional knowledge and that the difference between a demonstration
> and a professional product is exactly which cases are left out. Then research the matter in
> depth and bring, with the eight demands of UX-31 (`docs/ANEXO_HEURISTICAS.md`): the general
> case, the most complex case, the minor casuistics that enrich the solution, and the edge cases
> that come out of the most complex use the functional frame makes predictable, enumerated in all
> their variants; one framework that resolves all of them and not a patch per case; for each case,
> where you researched it, your alternatives and what it costs; and the question of whether there
> is a case I would add that you did not see. You rate the effort; I choose what stays in and what
> stays out, and what stays out gets written down as left out.

What I am asking for: the same-commit rule, which is the only one that keeps a manual up to date;
the close of the block as the moment when the closed pending items become manual and changelog;
and the question when it is not clear which manual it goes to.

**To generate the manuals:**

**Before sending the prompt**, you have to have this at hand:

- The system running in the test environment with realistic data, not empty: the screenshots come
  from there.
- The closed pending items with their closing documentation (step 5), which are the source of the
  user manual and of the changelog.
- `docs/DEPLOYMENT.md` (step 15) and `docs/LOCKS.md` (step 14), which are the input of the
  infrastructure and recovery manual.
- What only the business knows, prepared for when the agent asks: who is responsible for what,
  what phone number gets called when it goes down, who makes the backup, in what language the
  user reads.
- Minimum acceptable state: there is data in the test environment, and you know whom to call at
  three in the morning.

> Generate three manuals from the system as it is today in the test environment: the user
> manual (screen by screen, with real screenshots, in the user's language, no jargon); the
> maintenance manual (how it is built, where everything is, how to run the test suite, how to
> add a module); and the infrastructure and recovery manual (how to deploy, how to roll back,
> how to restore a backup, what to do if it goes down; written for a person who has to do it by
> hand, without AI, at three in the morning). If for any section you need something only the
> business knows (who is responsible for what, which phone number to call), ask me; do not leave
> a gap and do not invent. Each manual carries a date and the system version.
>
> Then run a real restore drill and write it to `docs/RESTORE_DRILL.md`. First ask me the
> `acceptable_data_loss_window` -- how much data loss I accept; I decide it, you do not assume
> it -- and contrast the `backup_cadence` against it. Then, on a copy of the system and never
> on production, record `destroyed_and_restored`: DESTROY the database, restore it from the
> backup, and write the `rows_before` and `rows_after` counted per table and the `schema_after`
> migration the schema was left at. Restoring onto an empty database proves less, which is why
> the drill destroys first. A manual that names the procedure is not a restore that happened,
> and if there is no backup to restore from, tell me so as a red instead of closing the step.
>
> Reply in my language.
>
> When you need a decision from me, ask it with the four parts of UX-28
> (`docs/ANEXO_HEURISTICAS.md`) and in this order: the data that makes the question necessary,
> listed; one paragraph of at most five lines that links that data and lets the question be seen;
> the question itself with its possible answers numbered; and your recommendation. Say it at the
> technical depth the project declared in `communication_depth` -- `beginner`, `decision_maker` or
> `technical`; if the project declared none, use `decision_maker`.
>
> When what you need is not a decision but to learn something -- what serves the users, or what
> shape the design should take -- ask it open, as talk, with the four demands of UX-29
> (`docs/ANEXO_HEURISTICAS.md`): no numbered list of answers, because the list would be written by
> whoever does not know yet; name what you do not know and why it matters, one thing at a time;
> leave that open space in the design too, before any option; and before you fill in a low-level
> design rule the design does not state, say what you are about to infer and where you take it
> from, and ask me whether I have my own rules for it. When in doubt between deciding and
> learning, treat the question as one that learns.
>
> Before you propose how something will be handled, ask me how deep the coverage has to go and
> write it in `coverage_depth` -- `demo`, `production` or `enterprise`; the project declares it,
> there is no default, and if it is not declared do not assume one. Say in that same question that
> what gets built asks for professional knowledge and that the difference between a demonstration
> and a professional product is exactly which cases are left out. Then research the matter in
> depth and bring, with the eight demands of UX-31 (`docs/ANEXO_HEURISTICAS.md`): the general
> case, the most complex case, the minor casuistics that enrich the solution, and the edge cases
> that come out of the most complex use the functional frame makes predictable, enumerated in all
> their variants; one framework that resolves all of them and not a patch per case; for each case,
> where you researched it, your alternatives and what it costs; and the question of whether there
> is a case I would add that you did not see. You rate the effort; I choose what stays in and what
> stays out, and what stays out gets written down as left out.

What I am asking for: the three manuals with their readers; **real** screenshots from the test
environment (not drawings or descriptions); the three-in-the-morning criterion for the recovery
manual; the completeness clause in its form for documenting: what only the business knows is
asked, and **no gap is left and nothing is invented**; and date and version, so that it is known
which system each manual corresponds to.

## 3. Expected result

- `docs/USER_MANUAL.md` (or HTML), with real, embedded screenshots, which grew block by block.
- `docs/MAINTENANCE_MANUAL.md`.
- `docs/INFRASTRUCTURE_AND_RECOVERY_MANUAL.md`: step by step, for a person.
- `docs/CHANGELOG.md`, fed by the closed pending items.
- Each one with a date and the version of the system it documents.
- In the commits that change screens, operation or deployment: the manual updated.
- **The record of the recovery-manual test**, with four things: the date and the name of whoever
  ran it; the measured end-to-end time; the exact step where they got stuck, in their words; and
  the list of words they did not understand. Plus one pending item opened for each of those words.
  Where it gets written is your choice -- at the end of the recovery manual itself is enough --;
  what is not optional is that it exists.
- `docs/RESTORE_DRILL.md`: the receipt of a real restore drill, with the
  `acceptable_data_loss_window` you declared, the `backup_cadence` contrasted against it, and a run
  that **destroyed and restored** with the `rows_before` and `rows_after` counted and the
  `schema_after`. That there is no backup, written honestly, does not close this step (CQ-22.3).

## 4. Completeness check

- Open the user manual at a random screen: does the screenshot match what is in the test
  environment today?
- Could you, or a trusted person who does not program, follow the recovery manual? Read the "it
  went down" section: does it say what to do, in order, with the commands?
- Did the recovery-manual test leave its record: how long it took, where the person got stuck and
  which words they did not understand, with a date and a name? And of those words, did every one
  open a pending item? If the record says "the test was done" and nothing else, the test cannot be
  repeated or compared: the gate is fulfilled on paper.
- Pick a recent commit that changed a screen: did it touch the manual?
- Does the changelog have one entry for every pending item closed in the last block?
- Is there a gap of the kind "[to be completed]" or "check with the person responsible"? There the
  agent had to ask.
- Does each manual say which version of the system it is valid for?

## 5. Warning signs

- The user manual has screenshots of a version that no longer exists. It was generated once and
  not maintained: the same-commit rule is not in the agreement or is not being applied.
- The recovery manual starts with "open a session with the agent". If the agent is a
  prerequisite, it is not a manual for a person.
- Nobody outside the builder ever read the recovery manual. Ask somebody to follow it in the test
  environment; whatever gets them stuck is what has to be fixed.
- The test was done and was not recorded, or was recorded as "it went fine". Then nobody can say
  how long it took nor where it came close to not working, and next time you start from zero.
- The record does not have a single word on the list of the ones that were not understood. It
  happens now and then and it is true; it happens always and it means nobody asked.
