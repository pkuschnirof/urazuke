# Step 1 — The working agreement (step contract)

**Stretch:** start-up.
**When:** once only, immediately after eligibility; revised when a hard lesson
demands it.
**Form:** one shot, with one adjustment round from you.
**Size:** mandatory in every project. It is the cheapest step of all and the one that prevents
the most frustration.

## What it is for

Put in writing, before the first line of code, how you and the agent are going to work. It looks
like a formality and it is not: it is what prevents the agent from "helping" by expanding the
scope, leaving debt for later, or reporting as done what it believes it did. In my tool this file
is called `SQ.md` (quality standards); the name does not matter, the content does.

Think of it this way: the agent is a new collaborator who arrives every morning with no memory of
yesterday. The agreement is what you tell them on the first day, and what they will reread every
day. If you do not write it down, you will have to say it every time, and you will say it
differently every time. I wrote it for the first time when I had spent two weeks repeating the
same things in every session [Ref. 1](../REFERENCIAS.md#ref-1), and nothing I put in it was new
in systems engineering; what was new was having to write it for someone without memory.

## 1. Required context

What follows is the generic list. The concrete files you have to have made before each prompt,
with their content and their minimum state, are in section 2, in the "Before sending the
prompt" block that precedes each one.

- None from the project: it is the first file.
- From you: your working preferences (language, how you want to be asked, what you consider a
  waste of your time, what level of autonomy you give the agent).

## 2. Prompts

**Opening:**

**Before sending the prompt**, this has to exist, and you (or the business with you) make it, not
the agent:

- Nothing from the project: it is the first file that gets written. If you already did step 0,
  `docs/ELIGIBILITY.md` exists and it is fine for the agent to see it, but it is not needed.
- Your working preferences, thought through before starting and written down in a short list you
  keep at hand (on a piece of paper, or in `docs/MY_PREFERENCES.md` if you want it to stay in the
  repository): in what language you want the conversation; how much you want it to ask you
  (little and with a recommendation, or a lot); what you consider a waste of your time; how much
  autonomy you give it (can it commit on its own? can it deploy to test on its own? never to
  production?); what you will not tolerate. The agent is going to ask you about this; the list is
  so that you answer in one line and do not improvise.
- The project folder created and the agent opened there.
- Minimum acceptable state: you know how to answer each one of those five questions. The
  agreement that comes out is going to be as good as your answers.

> Before we write any code, we are going to set the working agreement between you and me. Write
> `docs/WORKING_AGREEMENT.md` with at least these rules, each with one line explaining what it
> prevents: (1) My time is sacred: do not ask me what you can resolve on your own, and when you do
> ask, ask in prose, with your recommendation. (2) Zero technical debt: whatever breaks is fixed
> at the root, with its regression test, in the same session. (3) Exact scope: no more and no less
> than what was asked; if you see something else, log it as a pending item, do not do it. (4)
> Documentation is updated in the same commit as the change. (5) Never report as done something
> you have not verified, and separate what you verified from what you believe in three boxes and
> not two: verified by a machine; verified without a gate, which is a human measurement anyone
> can repeat and that no guard watches; and believed. Whatever sits in the middle box names the
> gate that would turn it green and says who measured it and when; without those two it is a
> belief with a better name. (6) Speak my
> language. (7) Every figure you hand me that a decision rests on comes with its receipt: what it
> counted, how many it expected to count, what it depended on, and what it reports when you could
> not look; if it reads the same when you could not look, it is not a figure. (8) A command you
> present as read-only runs without permission to write, and a check that exercises a destructive
> operation runs where its statement cannot land: that nothing changed is measured, not promised.
> (9) After writing a file, read it back from disk and report what you read and not what you wrote:
> that it exists, that it has the size you expected, that it starts and ends where it should, and
> that it has no bytes nobody put there. It is the mechanism of rule (5) and not a rule beside it:
> the layer that writes is not the disk, and its answer is not a reading. (10) The name of a file
> that the method or a gate asks you for is protocol and does not get translated: it travels in the
> language the data declares, and what gets translated is what is inside it. If I ask you for the
> documentation in my language, that is about the content: a file renamed into my language leaves the
> step red with the work done and nobody able to see why.
> Add any rules you think this project needs, marked as proposals, and bring each one with the
> measured failure that made it necessary: a rule without its failure does not come in. There is
> no rule budget -- what needs a written reason is a rule with nothing behind it, not the ninth
> one -- and the total in force is counted by a gate and never by a line written by hand. If you
> need to know something
> about how I work in order to write this, ask me.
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

What I am asking for: the ten minimum rules, each with the failure it prevents (that is what makes
them rules and not advice); that it propose rules of its own for the project but mark them as
proposals, so that you accept or reject them; and that it ask whatever it needs to know about you.
An agreement drafted without a single question is suspicious: the agent does not know the person
it is going to work with.

**Closing:**

**Before sending the prompt**, you have to have this at hand:

- The draft of `docs/WORKING_AGREEMENT.md` the agent wrote, read in full by you. For every rule
  it proposed, your verdict: you accept it or you reject it, and if you reject it, a one-line
  reason. That goes into the [X, Y] and [Z] gaps of the prompt, and you are the one who fills
  them in.
- The answers to what it asked you about how you work, already given in the chat.
- Minimum acceptable state: no proposed rule is left without a verdict. A rule you neither
  accepted nor rejected stays in the agreement as if you had accepted it.

> I accept rules 1 to 10 and your proposals [X, Y]; I reject [Z] because [reason]. Every proposal
> that stays comes with the measured failure that made it necessary, in its own line: a rule
> without its failure does not stay, whatever the count, and the total in force is counted by a
> gate and not by a line written by hand. Finalize the
> agreement with today's date and a version number. Then add to the project file the
> instruction to read this agreement at the start of every session.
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

What I am asking for: that it close the agreement with a date and a version, and that it hook it
into the project file so that it is read in every session. Without that hook the agreement exists
but does not act.

## 3. Expected result

A file `docs/WORKING_AGREEMENT.md` (or `SQ.md`, or `CONTRATO.md`) with:

- Date and version.
- Each rule numbered, in one or two sentences, with the failure it prevents.
- The project's own rules, marked as such.
- A line at the foot saying that the agent proposes changes but does not edit the agreement on
  its own.

And a line in the project file (`PROJECT.md` or `CLAUDE.md`) ordering it to be read at the start
of every session.

## 4. Completeness check

- Are the ten minimum rules there, each with the failure it prevents? Rules (7) and (8) are the
  conduct version of the two receipt rules of Annex H (CQ-19 and CQ-20) and not a copy of their
  statement: the annex demands the receipt of the instruments of the system, and the agreement
  demands it of the figures the agent hands you in the conversation that a decision rests on. And
  (9) is not one more rule: it is the **mechanism** of (5), because between "I wrote it" and "it is
  written" there is a disk nobody read. And (10) is the only one that is not about conduct but about
  **addresses**: the name of the file is the address another piece looks it up by, so asking for the
  documentation in your language is asking for the content and never for the name.
- Does (5) have its three boxes, and does whatever sits in the middle one name the gate that
  would turn it green and say who measured it and when? Without those two, "verified without a
  gate" is a belief with a better name and the box becomes an escape hatch. Whether a given
  claim is in the right box is yours to judge: no check can see that.
- Is the count of rules in force given by a gate, or by a line written by hand? Ask for the
  counter and not for the number: the only real agreement the method measured stated one figure
  and had another, until a gate counted them.
- Is any rule written as an aspiration ("try to…", "whenever possible…")? If there is one, it is
  useless: rules are either followed or not.
- Does the project file order it to be read in every session?
- Did the agent ask you at least one question about how you work? If it drafted everything
  without asking anything, it is suspicious: it does not know you.

## 5. Warning signs

- The agreement has a rule without the measured failure that made it necessary. **That** is the
  signal, and not the quantity: what makes an agreement unrespectable is not how many rules it
  has but having one nobody can justify. A figure set as a ceiling would leave the project that
  applied the method most carefully in breach, for having done what the method asked of it, and
  the legacy path would be born red on day one. The total is counted by a gate.
- A rule says "the agent may modify this agreement when it considers it necessary". No.
- Two weeks later, the agent does something the agreement forbids and nobody notices. The
  agreement is not being read: check the hook in the project file.
