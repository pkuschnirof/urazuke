# Step 3 — Size before designing the architecture (step contract)

**Stretch:** start-up.
**When:** once, after the definition and before building the skeleton; redone
if the business changes scale.
**Form:** conversation: the agent computes and presents options; you choose.
**Size:** always mandatory, but proportional: in a small project the sizing can be half a page and
a single decision ("it fits in SQLite for years"). What it cannot be is skipped, because the
question "how much is it going to grow?" costs five minutes and the wrong answer costs weeks.

## What it is for

Make the structural decisions —which database engine, whether the interface is synchronous or
asynchronous, how much concurrency— with numbers and not with taste. It is the step that costs the
most to skip, and I say so from experience: in one of my systems I started with JSON files and
when I measured it turned out it was going to generate 3.4 million rows per year; changing the
interface afterwards cost a whole stage of re-engineering [Ref. 15](../REFERENCIAS.md#ref-15).

There is a key point worth keeping in mind: **there is data that only the business has** (how
many entities, how many events per entity, how many operators at the peak, how much has to be
kept) and the model cannot infer it. What it can infer is what is derived. That is why the prompt
requires it to evaluate whether the primary data is complete and to ask for what is missing,
instead of estimating it with a straight face. The one who knows what it lacks in order to
compute is the model, not a form.

And a second idea I want you to take away: **asymmetric decisions**. There are decisions that cost
very little if you make them and they turn out unnecessary, and a great deal if you do not make
them and they turn out necessary. The asynchronous persistence interface from line one is the
canonical example: if the engine ends up synchronous, one `await` was superfluous; if it ends up
asynchronous and you did not plan for it, everything has to be rewritten. Make those decisions
whenever they are cheap, even if they are not needed today.

And there is a second half that the name of the step has announced since day one: **the design**.
Sizing is not an end; it is what lets you choose the coarse shape of the system -- one program or
several that talk to each other, one database or several, with or without a buffer between the parts
-- with the numbers in plain sight. That is why the step has a third prompt, chained to the record
the second one has just written: the same numbers, used for the most expensive decision to change
later.

## 1. Required context

What follows is the generic list. The concrete files you have to have made before each prompt,
with their content and their minimum state, are in section 2, in the "Before sending the
prompt" block that precedes each one.

- **Volume data survey** of the business, named generically: main entities and their growth,
  events per entity, simultaneous operators and peak hours, data retention time, exceptional
  loads (campaigns, closings), expected growth. The survey is incomplete by nature; the agent
  evaluates and asks.
- If there is a previous system: read access to its database to get real numbers instead of
  estimates.
- `PROJECT.md` and the semantic tree (step 2): the entities in the tree are the ones to size.

- **The magnitudes that force the shape of the system**, named generically: users, relevant data,
  clients and stored data, transactions per day per client and per user, interfaces with other
  systems and exchanges per interface, features that use artificial intelligence and calls per day,
  and whatever is particular to the system that none of those lines names. They are business data:
  the agent asks for them, it does not estimate them.

## 2. Prompts

**Opening:**

**Before sending the prompt**, this has to exist, and you (or the business with you) make it, not
the agent:

- `docs/VOLUME_SURVEY.md`: the volume survey, written with the domain owner (or with yourself, if
  the project is yours). For every main entity of the semantic tree: how many there are today,
  how many get added per month, how many events each one generates (an appointment generates
  three messages; an authorization generates so many queries); how many people operate at the
  peak and what time the peak is; how long the data is kept; what exceptional loads there are
  (campaigns, month-end closes, the Monday after a holiday); what growth they expect and whether
  the system could be sold to others. And the most important part: for each number, where it
  comes from ("the manager said so", "counted in the September notebook", "assumption"). The
  assumptions are marked as assumptions; they are not disguised as data.
- `PROJECT.md` and `docs/SEMANTIC_TREE.md` (step 2), closed: the entities that have to be sized
  are the ones in the tree.
- If there is a previous system with a database: read-only access so that the agent can pull real
  numbers instead of estimates, with the connection string kept outside the repository and the
  name of the variable written down in the survey.
- Minimum acceptable state: every entity in the tree has at least one number with its source,
  even if several of them say "assumption". The agent is going to ask you for the assumptions;
  that request is the step working.

> Before proposing any architecture we are going to size the system. Read `PROJECT.md` and the
> volume survey in `docs/VOLUME_SURVEY.md`. Distinguish primary data (facts only the business
> knows) from derived data (what can be computed from the primary data). Evaluate whether the
> primary data is complete enough to compute what follows; if any primary figure is missing, or
> is marked as an assumption, ask me for all the missing figures before going on. Never estimate
> a primary figure. If a previous system can be queried, use its real numbers and state where
> each came from. With the primary data complete, compute, showing the arithmetic: rows per year
> for the three largest tables, peak concurrency, data size at five years, and what breaks first
> if everything is multiplied by ten. Then present three options for persistence and concurrency,
> each with the cost of migrating to the others later. Do not choose: I choose. Do not write code.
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
>
> Reply in my language.

What I am asking for, clause by clause: distinguish primary from derived (it is the distinction
that prevents the invention); **ask for the missing primary figures and never estimate them**;
use real numbers from the previous system when there is one, with their source; compute what is
derived with the arithmetic in plain sight, so that you can redo it; the "times ten" scenario,
which is what reveals what breaks first; three options with the cost of migrating between them,
because the decision is not only "which one" but "how much does it cost to be wrong"; and that it
neither choose nor write code, because this step is about deciding, not building.

**Closing:**

**Before sending the prompt**, you have to have this at hand:

- The three options the agent presented, read, and at least one calculation redone by hand by you
  (rows per year of the largest table, for example): it has to give you the same.
- The primary data it asked you for, actually obtained (in the notebook, by asking the owner) and
  given in the chat; none of it estimated by you to get out of the way.
- Your choice, with the letter of the option and a one-line reason, decided by you and, if there
  is an owner, with them.
- Minimum acceptable state: the redone calculation matches, the assumptions turned into data with
  a source, and the option is chosen. If the calculation does not match, do not close: ask.

> I choose option [B]. Record in `docs/SIZING.md`: the primary data with its source, the derived
> data with its arithmetic, the three options, the chosen one and why, and the decisions we are
> taking "just in case" even though they are not needed today (for example: the persistence
> interface is asynchronous from line one, even if the first engine is synchronous). Include the
> questions you asked and my answers.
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

What I am asking for: the complete record, with sources and arithmetic; the chosen option and the
reason; and the asymmetric decisions written down, because if they stay implicit they are not
respected.

**Architecture:**

**Before sending the prompt**, you have to have this, and the magnitudes are written by you, not
by the agent:

- `docs/SIZING.md`, closed by the previous prompt: the primary data with its source, the derived
  data with its arithmetic, the chosen option and the asymmetric decisions. The shape of the system
  is chosen against those numbers; if they are not there, there is nothing to choose it against.
- The magnitudes of the system, added to the survey (`docs/VOLUME_SURVEY.md`) with the source of
  each one: how many users; how much relevant data; how many clients and how much stored data; how
  many transactions per day, per client and per user; how many interfaces with other systems and how
  many exchanges per interface per day; how many features are going to use artificial intelligence
  and how many calls per day; and whatever is particular to your system that none of those lines
  names. That last line is not filler: it is what keeps the shape of the system from being chosen
  against somebody else's list.
- The magnitude you do not know, write as "I do not know" and not as a number. The agent is going to
  ask you for it, and that request is the step working: a figure invented here is paid for in the
  shape of the system, which is the most expensive decision to change later.
- Minimum acceptable state: the sizing closed, every magnitude with a value and its source or with a
  written "I do not know", and you with time to choose, because this choice is not delegated.

> Now we are going to choose the shape of the system, against the numbers we have just measured
> and not by taste. Read `docs/SIZING.md`, `PROJECT.md` and the volume survey in
> `docs/VOLUME_SURVEY.md`. The magnitudes that force the shape are these, and they are facts of
> my business, never yours to estimate: how many users; how much relevant data; how many clients
> and how much stored data; how many transactions per day, per client and per user; how many
> interfaces with other systems and how many exchanges per interface per day; how many features
> will use artificial intelligence and how many calls to it per day; and whatever is particular
> to this system that none of those lines names. Evaluate whether those magnitudes are complete;
> if any one of them is missing, or is written as something I do not know, ask me for all the
> missing ones before going on, and never estimate one. With them complete, present the shape of
> the system along these axes, and for each axis give the option you recommend, the magnitude
> that forces it, and what it would cost to migrate to the other options later: one program or
> several that talk to each other; one persistence or a split one; which layers the system is
> divided into and whether each one can be deployed on its own; with or without a buffer between
> the parts that absorbs the peaks; and, when the magnitudes say the demand is high, what the
> system does so as not to saturate its own stack -- if it does nothing, say so in those words
> instead of leaving it out. Then, outside those axes, write what is particular to this system
> and no axis covers: that space is part of the answer and not an extra. Do not choose: I
> choose. Once I have chosen, record it in `docs/ARCHITECTURE.md`: the magnitudes with their
> source, the shape chosen axis by axis with the magnitude that forces it and the cost of
> migrating, what is particular to this system, what it does under high demand, and the
> questions you asked me with my answers. Do not write code.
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
>
> Reply in my language.

What I am asking for, clause by clause: that the shape of the system be chosen **against the
numbers** and not against a habit; that the magnitudes be mine and that it ask me for them instead
of estimating them, which is the same demand as the first prompt applied to the most expensive
decision to reverse; fixed axes, because there are things that get decided in every system and it is
better to decide them in plain sight than by omission; that each axis name **the magnitude that
forces it**, which is the only thing that tells an architecture that was chosen from one inherited
from the model's habit; the cost of migrating, because the question is not only "which one" but "how
much does it cost to be wrong"; the open space outside the axes, because no list of axes covers what
is particular to a system and UX-29 asks for that space in the design too; what it does under high
demand **stated even when it does nothing**, because "it does nothing" is an answer and silence is
not; and that it neither choose nor write code, because this step is still about deciding, not
building.

## 3. Expected result

A file `docs/SIZING.md` with:

- Date and who decided.
- Table of primary data: value, source (reported by the business / measured in the previous
  system), date. None with source "assumption".
- Table of derived data: value, which primary figures it comes from, the arithmetic.
- The "times ten" scenario: what breaks first.
- The three options, numbered, with the cost of migrating between them.
- The chosen one and the reason, in one or two sentences.
- The asymmetric decisions, listed.
- The questions the agent asked and the answers.

And a `docs/ARCHITECTURE.md` file with:

- Date and who chose.
- The magnitudes, with their value and their source. None with source "assumption".
- The chosen shape, axis by axis: the option, the magnitude that forces it and the cost of migrating
  to the others.
- What is particular to this system, outside the axes.
- What the system does under high demand so as not to saturate its own stack, or the sentence that
  says it does nothing.
- The questions the agent asked and the answers.

## 4. Completeness check

- Is there any primary figure with source "assumption" or with no source? If there is, the step
  is not climbed: the agent had to ask for it.
- Does each derived figure show which primary figures it comes from and with what arithmetic?
  Can you redo one calculation by hand and get the same result?
- Are there three options and one chosen with a written reason?
- Does it say what happens if the volume is multiplied by ten?
- Are the asymmetric decisions written down, or did they stay implicit?
- Did the agent ask? If it presented numbers without having asked a single question, be
  suspicious.

- Does `docs/ARCHITECTURE.md` exist, dated and saying who chose?
- Does each axis name the magnitude that forces it? An axis chosen with no number next to it is
  taste written up in a format.
- Is the cost of migrating to the other options there, axis by axis?
- Is there anything written outside the axes? If there is nothing particular, the shape was chosen
  against somebody else's list and not against your system.
- Does it say what it does under high demand? "It does nothing" counts; saying nothing does not.

## 5. Warning signs

- The three option scenarios lead to the same conclusion. The agent had already chosen and built
  the other two to comply.
- A derived figure has more precision than the primary figures it comes from ("1,234,567 rows"
  from "about 5,000 families"). The precision is false.
- The "times ten" scenario says "nothing happens". Something always happens; if it did not find
  it, it did not look.
- The chosen shape is the one the agent always proposes, and the numbers appear on no line. It chose
  before measuring and then looked for something to justify it with.
- The magnitudes of the architecture came out complete and round without the agent asking anything.
  Either it estimated them, or it copied them from the survey without looking at whether they were
  there.
