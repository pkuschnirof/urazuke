# Annex H - Code quality and usability heuristics

**Status: APPROVED AND IN PRODUCTION.** No decision is left open: the form (D-043 and D-044), the switches (D-045 and D-046), the dashboard (D-047) and the initial severities with the weight of accessibility (D-048, section 10) are decided. The document is published in all eight languages of the method and its two prompts are part of the prompts API: from there, `build/prompts.mjs` requires the English text identical byte for byte in all eight or the build fails. Date: 2026-10-22.

Record of the decisions of this annex: `docs/DECISIONES.md`, D-043 to D-048. The compliance dashboard (section 12) was decided with two figures in D-047. The implementation work lives in PND-002; the translation and the indexing, in PND-003.

## 1. What is missing today, and why

Step 9 already measures the code, and it does so with a gate that lets nothing through: a single formatter, size limits (three hundred lines per file, forty per function), complexity per function, duplicated code, dead code, dependencies declared and used, coverage with a ratchet and mutation testing where there are real users. The number is written in `docs/CODE_QUALITY.md`. That is solved.

What is not solved is the other half of the product. I checked the corpus of steps: there is not a single mention of usability, of people/profiles or of functional grouping. The interface holds today on two things: the screenshot the owner looks at for ten seconds and the manual test cases. Both are good and both are human, expensive and forgetful. A system can pass the quality gate with honours and be unusable: everything green, and the person cannot find where to charge.

And there is a second-layer problem that is technical but shows up in the interface: when the same product is used by several profiles (administration, operations, queries, customer), the functionalities are enabled in three different places - the database, the menu and the route guard - which are written at different moments and drift out of sync on their own. The symptom is always the same: someone sees a button that is not theirs, or worse, someone who does have the permission cannot find the screen.

The two heuristics that follow attack those two things with the same form: a short catalogue of verifiable statements, a few instruments that measure them on their own, and a declared exception path for when the project needs to step out.

## 2. The model: three layers, one single form of rule

The temptation is to make a list of rules and tie it to the stack of the first project. That ages badly: the React rule does not apply in Angular, the Angular one does not apply in a server with templates, and in two years half the list is dead. The proposal separates three layers.

**Layer 1 - Agnostic core (not negotiable).** Statements about outcomes, not about tools. "There is a single formatter and nobody argues with it" applies equally in TypeScript, PHP or Go. The core is enumerated with stable identifiers and does not change from project to project.

**Layer 2 - Adapter per stack (configurable).** For each rule of the core, each frontend family declares *with what* it is measured and *with what threshold*. A React project with Vite, a Next one, an Angular one, a server with templates, a mobile one and a command-line one are six different adapters of the same core. Everything the user asked for as "configurable per frontend" lives here.

**Layer 3 - Project decisions (declared).** The concrete thresholds and the exemptions. They are not invented: they are asked of the owner and they stay written, just like the sizing of the architecture step. If a threshold is not declared, the adapter's applies and it is recorded as such.

Every rule is always written with the same six-field sheet:

| Field | What it contains |
|---|---|
| `id` | Stable identifier (`CQ-07`, `UX-12`). Never reused. |
| Statement | A single sentence, in the imperative, about an observable outcome. |
| Why | The concrete damage it avoids. If there is no damage, the rule is superfluous. |
| How it is verified | The instrument: automatic gate, matrix query, end-to-end test or manual case. |
| Severity | `BLOCKS` (the gate goes red and the block does not close), `WARNS` (opens a pending item), `RECORDS` (only stays in the document). |
| Applies to | Profiles where it rules. Outside them it does not run, and that is not an exception: it is scope. |

**The exception is declared, never omitted.** A rule is switched off with a four-field record: identifier, reason in one line, who authorises it (the owner, not the agent) and review date. A rule switched off without a record is a failure of the gate, not a decision. It is the same criterion the method already uses to refuse a limit raised "in order to pass".

**A rule can have faces, and one single face is switched off (D-078).** A face is a cut of the same statement with an identifier of its own -- `CQ-19.1`, `CQ-19.2` --, append-only like the ones of the rules and never recycled. They exist for a mechanical reason and not a drafting one: without an identifier a single one cannot be switched off, and a rule that can only be switched off whole pushes towards switching off too much. The switch-off record is the one above, with the identifier of a face in the place of the identifier of a rule, and a record whose identifier resolves neither to a rule nor to a face is a dangling switch-off, which is red. Three things here are not negotiable. A rule with any face switched off is **never reported as fulfilled**: the report says "CQ-19: three of four faces, one switched off with its reason" and never a percentage alone, which is the criterion of the observable switch-off applied inside a rule. The count of faces is **derived** from the data and not written, like any figure that lives next to the name of a collection. And the scoreboard of section 12 counts faces and not rules for a rule that has them, or the percentage lies. And `CQ-18`, which was the only rule with faces that could not be addressed -- five checks in a single sentence, none with an identifier of its own --, got its own on 2026-11-30: they came in as new entries with their `since_version`, without editing the statement of the rule and without moving its severity, which is the shape D-089 fixed for a face that arrives after publication.

## 3. The four instruments

No heuristic is worth anything if its verification is an opinion. There are four, and every rule declares which one it belongs to.

1. **Automatic gate.** It runs on every push and at block close. It returns green or red. It is cheap, it is repeatable and it does not argue. It measures everything that can be counted.
2. **Matrix query.** The functionality-by-profile matrix (see B2) is a declarative artifact; the menu, the routing and the permissions are derived from it. Checking the matrix is checking the interface. It is the piece that turns part of usability into something a machine can verify.
3. **End-to-end test per profile.** For each declared profile, a script that enters as that profile and compares the set of reachable functionalities against the row of the matrix: *neither less nor more*. It is the test that catches the two typical desynchronisations (the button that is left over and the screen that is missing).
4. **Manual case.** What no machine judges: whether the grouping is understood, whether the task is completed without help, whether the text is in the user's language. It is run with people and it is recorded, as step 10 already mandates.

## 4. Part A - Code quality

The core extends step 9: it does not replace it and does not contradict it, it gives a name, a severity and an adapter to each thing that is already measured, and it adds what is missing today, which is the interface seen as code.

| id | Family | Statement | Verifies | Severity |
|---|---|---|---|---|
| CQ-01 | Form | There is a single formatter, it runs without intervention and it admits no discussion. | Gate | BLOCKS |
| CQ-02 | Form | There is a single linter per repository and its rules are the same for everybody; a rule is switched off with a written reason, never in a loose file. | Gate | BLOCKS |
| CQ-03 | Size | No file exceeds the declared limit (starts at 300 lines) and no function exceeds its own (starts at 40). | Gate | BLOCKS |
| CQ-04 | Complexity | No function exceeds the declared path limit. | Gate | BLOCKS |
| CQ-05 | Duplication | No new duplication enters: the copied block is extracted or justified. | Gate | BLOCKS |
| CQ-06 | Dead things | There is no dead code: unused functions, variables, imports, branches and dependencies. | Gate | BLOCKS |
| CQ-07 | Types | If the language allows types, the project uses them seriously; the "any" type is a declared exception, not a habit. | Gate | WARNS |
| CQ-08 | Tests | Coverage does not go down: today's number is tomorrow's floor. | Gate | BLOCKS |
| CQ-09 | Tests | With real users, the mutation score is measured per block and every mutant that survives in new code opens a pending item. | Gate + record | BLOCKS |
| CQ-10 | Dependencies | Every dependency is declared, is used and does not bring a third-party tree out of proportion to what it contributes. | Gate | WARNS |
| CQ-11 | Secrets | There are no credentials, keys or connection strings in the repository, nor in the new history. | Gate | BLOCKS |
| CQ-12 | Interface | The interface does not decide: no screen or component contains business rules (what is allowed, how much it costs, which state follows). It lives in the domain and the view queries it. | Review at close + manual case | BLOCKS |
| CQ-13 | Interface | Every server call goes through a single typed client; no screen builds its own request by hand. | Gate (search) | BLOCKS |
| CQ-14 | Interface | There is a single place where shared state lives; duplicating state between screens is a failure, not a shortcut. | Review at close | BLOCKS |
| CQ-15 | Interface | Every visible text comes out of a translation catalogue; no user string stays written inside the component. | Gate (search) | BLOCKS |
| CQ-16 | Interface | Every interactive element carries a stable identifier and a role, so that the automated test finds it by name and not by position. | Gate (search) | BLOCKS |
| CQ-17 | Interface | All colours, spacings and typefaces come out of tokens; no loose magic value in the stylesheet. | Gate (search) | BLOCKS |
| CQ-18 | Interface | Basic accessibility is verified on its own: contrast, labels on fields, visible focus, keyboard navigation in the main flows, images with alternative text. | Gate | WARNS |
| CQ-19 | Receipt | Every instrument the project decides with declares the conditions under which its figure holds: which set it expected to walk and how much of it it walked, what it depends on, and what it reports when it could not look. An instrument whose silence reads like health does not measure: it reassures. | Gate + manual case | BLOCKS |
| CQ-20 | Privilege | A verification runs with the least privilege it needs in order to verify and with no more, and that it could do no harm is measured, not promised. | Gate + manual case | BLOCKS |
| CQ-21 | Reach | Every verification declares how far its run reached, and whatever was left beyond that point is counted as not verified and never as healthy: a double no run crosses, an artefact nobody ran and a step no execution reached do not say that what lies past them works, they say that nobody looked. | Gate + manual case | BLOCKS |
| CQ-22 | Contrast | A figure the project measures against a requirement the project declared gets contrasted, and the result of the contrast is the verdict: a measurement that exists and that nobody compared against its threshold verified nothing. That the measurement exists is the beginning of the verification and not its end. | Gate + manual case | BLOCKS |
| CQ-23 | Provenance | A verdict is worth something for where it ran, when it ran and where it was written down: over the tree that stays, after the last change that affects what it measures, over artefacts of this work, and with its output in a place that outlives the run. A green that cannot say those four things is not an old green: it is the green of something else. | Gate + manual case | BLOCKS |
| CQ-24 | Register | A register answers the question it exists for, over the whole of its stretch: the fields that answer that question are written by the path that produces the fact, and the stretch that fell outside its scope is reported as outside its scope and never as zero. | Gate + manual case | BLOCKS |
| CQ-25 | Served | What a system publishes is verified against WHAT IS SERVED, over the network, not against the repository. A check that only reads the tree cannot establish it in either direction: something committed may never reach the reader, and something nobody committed may reach them. | Gate + manual case | BLOCKS |
| CQ-26 | Geometry | What was drawn is verified on its resolved geometry -- where every box ended up and how big it is -- and not on the element tree: no interactive element clipped, none overlapping another, and no text and no tap target below the minimum the project declared, in every one of the screen measures it declared. A screen with all its elements present and properly labelled can be unusable because of where each box ended up. | Gate + manual case | BLOCKS |
| CQ-27 | Licensing | The licence of everything the project drags in is inventoried -- every dependency, including the ones another dependency brought, with its name, its version and its licence -- and whatever falls outside the list the project declared is reported together with the obligation it imposes the day the product is distributed, and not merely with its name. The method inventories and warns: accepting that consequence, or replacing the piece, is the decision of the owner and gets written down. | Gate + manual case | WARNS |
| CQ-28 | Specification | Every affirmation about what the system has to MEET is a row of the specification table, and not only the functionalities: the volumetry it holds, the pretended response time, the general design conditions, the ones of the particular cases, the ones of the edge cases and the pieces to be built. Every row declares its category, the test that covers it, how it was seen failing and which step fills each cell; and the specification document is written FROM that table and not beside it. An affirmation that lives in prose can be neither counted nor contrasted. | Matrix query + gate | BLOCKS |
| CQ-29 | Specification | Whether the table holds EVERY affirmation of compliance of the system is judged by a person, and the agent hands that person the work done: before the block closes it walks what the project declared and says, affirmation by affirmation, which ones reached the table and which stayed in prose. An affirmation that stayed in prose is reported as an affirmation with no row, and never as an affirmation that does not exist. | Manual case | WARNS |
| CQ-30 | Correspondence | What the agent builds corresponds to what the document that contracted it declared, and a deviation is governed instead of forbidden: every departure is written down where that document lives -- what it declared, what was built instead, why, and of which class it is: an improvement found while building, or a prerequisite that cannot be met -- and the approval of the owner comes before it is built. A deviation nobody wrote down leaves the document declaring something that is no longer true, and that document is the one the steps that come after it read. | Manual case | WARNS |
| CQ-31 | Accepted risk | For every risk the owner accepts, the project declares the mechanism that gives warning the day the case happens, and an acceptance without that mechanism does not close the decision: the owner chose to pay a price, not to be the last to know. The register of accepted risks is data -- each risk with its mechanism and with where that is looked at -- and not a paragraph in the decision record; and the notice may be as cheap as a line in a log somebody reads. It does not ask for the risk to be mitigated: it asks for it to be instrumented. | Gate + manual case | BLOCKS |

Rules CQ-12 to CQ-18 are the ones that make "code quality" mean something on the front end. Without them, the project can have ninety per cent mutation and a screen that computes the total with its own arithmetic inside a component: the worst of both worlds, because the duplicated calculation passes every backend test.

**The five faces of CQ-18, and why they arrived a month later (D-078, register `PND-082`).** The mechanism of the faces was invented by D-078 on 2026-11-01, and that day it was given to `CQ-19` and `CQ-20`, which were born with it. `CQ-18` was left out on purpose, and the decision itself wrote that down here and in the data: five checks in a single sentence, none with an identifier, so it was the only rule with faces that could not be addressed -- and giving them identifiers is adding and not renaming, that is, separate work and not a correction. What that month made visible is the cost: a project with an inherited screen that cannot be walked with the keyboard had to switch off `CQ-18` **whole**, and lost contrast, labels and alternative text along the way. That is exactly the shape of the defect the mechanism exists to avoid -- a rule that can only be switched off whole pushes towards switching off too much -- and it was inside the accessibility rule, which is the one with the most legitimate reasons to switch off one part and go on meeting the rest. On 2026-11-30 the five got their identifier, in the shape D-089 had already fixed for `CQ-21.4`: **new entries with their own `since_version`**, which the differential of an upgrade counts, and **the statement of `CQ-18` without a single word changed**. The severity did not move either: it still warns, and it still escalates to blocks where the threshold of the end users outside the organisation is declared. What changed is what can be switched off with its reason, which is now one check and not accessibility.

#### The five faces of CQ-18

| id | Face | Statement |
|---|---|---|
| CQ-18.1 | The contrast | The contrast between a text and its background is measured and reported as measured, screen by screen, and is not taken as good by eye. It is the check a machine does better than a person -- a colour the author finds legible leaves out whoever does not see as he does -- and it is the one a project with an inherited palette needs to be able to switch off on its own, because a palette is changed in a lot of its own and not by switching off accessibility whole. |
| CQ-18.2 | The labels on the fields | Each field says what is written in it with a label a screen reader can announce, and not with an example text inside the field that disappears as soon as you type. A field with no label is a field that, for whoever does not see the screen, has no name; and it is the face that is fixed one field at a time, without touching the design, so switching it off is almost never justified. |
| CQ-18.3 | The visible focus | Where the focus is can always be seen, on every element that can receive it, and is not switched off to leave the design cleaner. Whoever moves with the keyboard needs to see where they are: an invisible focus leaves the person guessing which element the next thing they type will land on, and it is the defect a tidy design introduces on purpose. |
| CQ-18.4 | Keyboard navigation in the main flows | The main flows are walked end to end with no mouse and the focus is not trapped. It is the face that will most often need switching off with its reason -- an inherited screen nobody can redo yet -- and that is why it is the one that most justifies the mechanism: switching it off does not switch off the contrast, nor the labels, nor the alternative text. It is the check UX-25 of Part B hangs from. |
| CQ-18.5 | The alternative text of the images | Every image that reports something carries its alternative text, which is the only thing whoever does not see the image receives. It is the check UX-26 of Part B hangs from, and here it has an identifier of its own for the usual reason: a project that drags old images with no text cannot cover them by switching off the rule whole, which also switches off the four checks it does meet. |

**The two rules of the receipt, and where they came from (D-078).** CQ-19 and CQ-20 entered on 2026-11-01 and they did not come from an idea: they came from eleven failures measured in an experiment that was measuring something else. All of them had the same shape -- an instrument that could not look and reported it the same way as health, or that looked at less than it believed it had looked at -- and they appeared through eleven different paths, which makes it very unlikely that this is the defect of one program. What makes them two rules and not eleven is that the same question can be asked of all of them: *what is the denominator of this figure, and what does this instrument report when it could not look?* CQ-19 is about what an instrument **reports**; CQ-20 is about the **privilege** it runs with, which is part of the verification and not an operational detail. Each one enters with its faces, which is the shape section 2 describes.

#### The four faces of CQ-19

| id | Face | Statement |
|---|---|---|
| CQ-19.1 | The denominator | Every measurement that walks a set declares how many elements it expected to walk next to how many it walked, and fails closed when it walked fewer. Telling the zero that means "there are none" from the zero that means "I could not look" is not enough: what has to be told apart is the "fewer because I did not look at all of it", which is the one that reads like health. |
| CQ-19.2 | Independence | No instrument depends on the resource it measures. When that cannot be avoided, its report declares what it depends on, and the failure of that dependency is reported as "I could not look" and never as health. |
| CQ-19.3 | The universe, in both directions | Every filter, search or selection declares the universe it ran over: "I found nothing" and "I did not run" are two different results and are not written the same way, and a filter that returned too much was not applied either. A figure that decides something is measured twice, in two different ways, before it is used. |
| CQ-19.4 | The lax sibling | When a check has a counterpart in the chain, either they are the same instrument with the same configuration or the difference is declared: what each one measures, which one rules, and what can pass one and fail the other. A local check more permissive than the one that decides is a green that lies. |

**How it differs from the receipt of step 8.** They are the same concept over different objects, and that is why they carry the same name: the receipt of step 8 is an artifact a plan produces -- the red with its exact command, its version, its numbers and its exit code, pasted as it came out --, and the receipt of the instrument is the condition a figure brings alongside it in order to be readable at all. One is demanded once per lock; the other, every time a figure decides something. Said the other way round, which is how it is checked without thinking: if what you have in front of you is a test, ask for the receipt of step 8; if it is a figure, ask for the one of CQ-19.

#### The two faces of CQ-20

| id | Face | Statement |
|---|---|---|
| CQ-20.1 | The undeclared effect | A command presented as read-only runs without permission to write, and the privilege it ran with is declared next to its result. An instrument that writes while saying it does not leaves the owner deciding over a state the instrument itself changed. |
| CQ-20.2 | The probe that is only harmless when it fails | A probe that exercises a destructive operation in order to check that it is blocked runs where its statement cannot land, and its report proves the state was left identical by counting it before and after. A probe whose harm depends on the block working does not verify the block: it bets on it. |

The pairing of CQ-20 with the red routine of step 8 reads on its own: the red first demands that a test **can** detect; CQ-20 demands that on detecting it **does not break**.

**The rule of reach, and why it is one and not three (D-087).** CQ-21 entered on 2026-11-03 and it did not come from an idea either: it came from three defects measured in the same experiment, in its second batch, and all three had a shape that fits in one line -- **a correct artefact that never reaches the one place where it has an effect**. The test case that was written and nobody executed. The corrected case that nobody ran again. And the doubled port that no test ever crossed, which is the one worth half the price: one arm of the experiment built its view on a port with its double, which is what the method pushes you to do so that the view is verifiable, and that port listened for a single kind of event while four of the five controls emitted another one. **Four dead controls in a browser, with eighty-one test files green on top of them**, and among those one that asserted exactly what was broken, green because it walked the listeners of the fake node and called them by hand. In those eighty-one files there was not a single button press. What makes them one rule and not three is that the same question can be asked of all of them: *how far did this run reach, and which part of the artefact was left uncrossed?*

And the wording has to be credited, because it is not mine. Mine asked for *"at least one test that crosses it for real, against the real implementation"*, and the arm accepted it and showed with its own code that **it is not enough**: one of its tests already ran the real implementation, against a fake document that invoked the listener without looking at the event. It crossed the real adapter and still never saw the defect. The wording that stayed is theirs, and it is the one in `CQ-21.1`: the other side has to be **the real other side**. The cost was measured by them too, which is the objection this face is going to get: **one run, fifteen point six seconds, zero new packages**.

#### The four faces of CQ-21

| id | Face | Statement |
|---|---|---|
| CQ-21.1 | The real other side | Every port with a test double has at least one run that crosses it to the real other side, and the other side is whatever the port is doubling: if what is there is a browser, an operating system, a database or the network, there is no way to satisfy this without it, and no quantity of faithful doubles replaces it. |
| CQ-21.2 | Written is not run | A verification artefact nobody ran counts zero and not half a verification, and its figure travels to the report where the decision is made and not only to the file where the artefact lives: a figure somebody has to go and look for stops nobody. |
| CQ-21.3 | The case comes back whole | An execution reports which step it reached, and the steps it did not reach neither passed nor failed: when what failed is fixed, the case runs again whole and leaves a new execution row later than the fix, and a correction does not close with the verification of the step that failed. |
| CQ-21.4 | The red reached its assertion | A red proves what it says it proves only if the run got as far as the assertion: a red that is an exception -- the mutated code does not compile, the file does not parse, the environment did not start -- falsified nothing, because the assertion neither passed nor failed, and declaring a mutation caught on that red is giving a verdict about a step the run never reached. |

**How it differs from `CQ-19.1`, which is the question the first reader is going to ask.** They are two axes and not the same thing said twice. `CQ-19.1` looks at the **width**: of the elements an instrument expected to walk, how many it walked. `CQ-21` looks at the **depth**: how far down the layers, or how far along the steps, **one** run reached. And the port case separates them on its own: the eighty-one files ran all eighty-one, so the denominator was perfect and the depth was zero. A figure can have its denominator complete and never have touched the layer where the defect lives. Said the other way round, which is how it is checked without thinking: if the doubt is *how many out of how many*, it is `CQ-19.1`; if the doubt is *how far*, it is `CQ-21`.

**And what this rule does not promise, said here and not when it fails.** No gate can verify that the run a project declares crosses the port **for real**: what a machine looks at is the declaration -- that the port is in the inventory of step 11, with its adapter, its double and the run that crosses it naming what is on the other side -- and what decides whether that is true is a person reading the command. That is all the gate there is, and it is more than there was: until 2026-11-03 a project with a doubled port and no run crossing it came out **exactly the same** as one that had it, and I measured that with the real evaluator over two trees that differed in nothing else. The same holds for `CQ-21.3`: that the new row covers *all* the steps is said by whoever executed, not by a program. The figure is mechanical; the truth of the figure belongs to the owner.

**And the fourth face arrived later, on 2026-11-07, with D-089.** `CQ-21.4` was not there the day the rule entered, and it was brought in by a defect found by a gate and not by a person: the mutation-anchor verifier of one arm of the experiment found a mutation **declared caught because the test had gone red**, and the test had gone red on a type error and not on a failed assertion -- the mutated code blew up before reaching the assertion. The red was real and it did not prove what it said it proved. The same day, in another system, a guard planted a mutant with the line endings of the other operating system, the runner did not parse the file, and the receipt **blamed the mutant**. It comes in as a face of this rule and not as a rule of its own because the question that detects it is the question of `CQ-21` word for word: the run did not get as far as the assertion, so the assertion is a step the run did not reach, and the statement of the rule already says that a step no execution reached neither passed nor failed. The mechanical question, which is asked without tools: **is the red a failed assertion, or is it an exception?** It is, besides, the exact counterpart of the red routine of step 8: the red first demands that a test **can** detect, `CQ-20` that on detecting it **does no harm**, and `CQ-21.4` that the red put forward as proof **got as far as the place where it proves something**.

**The three rules of the third batch, and why they are three and not ten (D-089).** CQ-22, CQ-23 and CQ-24 entered on 2026-11-07 and they come from ten findings: nine that arm C1 of the A/B experiment left behind on closing the twenty-four steps -- twenty-two of twenty-four with no override, which is the correct figure -- and one that did not come from the arm but from an analysis of tooling platforms. The owner brought them with one line, and that line is what turns almost all of them into a single family: **do not accept "the measurement exists" as a criterion**. And the family splits into three by asking each finding what it is that nobody looks at. *What is this figure contrasted against, and who decided?* is `CQ-22`. *Is this verdict about this work, and does it still exist?* is `CQ-23`. *Can this register answer the question it exists for, over the whole of its stretch?* is `CQ-24`. All three questions can be asked by hand and all three have a falsifiable answer; that is why they are rules and not warnings.

**CQ-22, the contrast, and the case that measured it.** Step 19 of the arm -- performance tests at volume and breaking point -- **closed green with its non-functional requirement unmet**: p95 from 557 to 911 milliseconds against a declared ceiling of 300, at two hundred concurrent users, with the connection pool of one module saturated from twenty people on. And the gate that let it through **is right about what it measures**: it verifies that the receipt exists, that it covers the four flows and that it carries its thresholds or the written impossibility. Words of the arm, which is who found it: *"no gate of the ladder asks whether the figure passes"*. That is what this rule closes, and the consequence has to be said whole because it is a big one: until 2026-11-07 a ladder of twenty-four steps could be closed **complete**, with every one of its non-functional requirements unmet, and every gate right one by one.

The rule enters with **four faces and not one**, and each one comes from a different half of the same hole. `CQ-22.2` is the structural half and it is the one the owner asked for explicitly: the requirement of the case said *"p95 < 300 ms"* and **did not say at what concurrency**, so the same system passes at twenty people and fails at two hundred, and a threshold without its condition cannot be contrasted against anything. `CQ-22.3` is the worst case, one step higher up: the infrastructure and recovery manual of the arm, four hundred and nine lines written *"for three in the morning"*, declares in its section 6, verbatim, **"There are no backups. None. Of anything."**, with the verification command transcribed -- and step 20 closed green, because the gate verifies that the manual exists and declares what it does not know, not that the backup exists. That difference is what this face marks and it is not negotiable: for the p95 the written impossibility is a legitimate exit, because there are systems where load cannot be measured; *"there are no backups"*, written with all the honesty in the world, **cannot close a step**. A p95 that does not pass is a slow system and it is discovered through angry users; a backup that does not exist is a system there is no coming back from, and it is discovered the day it is needed, which is the worst moment. And `CQ-22.4` is the face the tenth finding asked for with its own caveat written: if the demand ends up being *"that an inventory exists"*, it is born with the defect this whole batch came in to fix.

**CQ-23, provenance, and the measurement that orders it.** Three of the ten findings are the same verdict looked at from three sides. The first: a gate that **is not blind and does not run**. A commit went in with a rule red because the chain had been run **before** the document that broke it was written, and the tree was twenty-seven commits ahead, so the hook that looks at the tree that really stays did not run either time. The green was **true and old**. The second: two runs of the same chain in the same project with opposite results, and the difference was one single thing -- one landed in a record on disk, a hundred and ten lines with thirty-seven gates and four red, and the other travelled inside the response and was lost whole. The third: a step **green and not done**, whose two checks were satisfied by the same two files of the previous step, with the pending item of the step at zero entries of work; no gate detected it and the arm stopped it, refusing to accept its own green.

Of the three, the wording of `CQ-23.3` is the arm's and it has to be credited: *"the question that detects it is a single one and it can be asked by hand: which file of this list did not exist before starting? If the answer is none, the green belongs to another one."* Mine would have talked about "artefacts of the step itself" and would not have given the reader a question they can ask without tools. It is the second time this happens -- `CQ-21.1` is theirs too -- and it is worth writing down.

**CQ-24, the register, and the two independent defects that turned it into a family.** The headline of the experiment was *"twenty-four steps closed, zero forced closes"*, reported three times on the same day and written into three documents. The arm went to verify it before copying it, and over the hundred and ninety-five items of its register it measured this: **zero** with the forced-close field written, **twenty-eight** that name the word in their prose, **ten** closes the prose declares forced by the owner under nine authorisations, and of those **two** that are tasks of the ladder -- both with the close reason at "shipped" and no forced-close field at all. The field exists for one exact moment, step 23, and its own schema says it is mandatory *"so the retrospective can count forced closes per motive"*; in the only project that ever got that far it was **never written**, and the count had to be made by reading prose, which is precisely what the mechanism came in to avoid. There is a corollary that stands on its own: the list of nine authorisations of the retrospective **omitted one**, because it was built with a search for the word "override" and the prose of that item does not use it -- a recount by word over free prose is an instrument that cannot guarantee its own population, which is `CQ-19.3`.

What turned it into a rule rather than a fix was the **second occurrence, independent**, measured on the same day as the batch and in another system written by another author: the start-up program of a panel wrote into its append-only record a motive field that was **constant** -- *"start of series 2: the old panel had 1.23.5 in memory"* -- true of the first start and false of the three that followed, which were archived forever with a motive that was not theirs. The field existed, it was filled on every row, and it lied. Two independent occurrences of the same pattern are a family and not an oversight, so `CQ-24.1` is worded for the family -- *a mandatory field whose value is not derived from the fact it says it records* -- and not for the field that brought it in.

`CQ-24.2` is the other finding and it is cheaper to fix than it looks. The arm measured it while writing its retrospective: the **twelve** first anti-patterns of its register went in **in one single commit at step 11** and they describe steps 00 to 11, of which steps 00 to 04 report **zero incidents**. Their words: *"your question -- which step does each incident fall in -- cannot be answered properly for the first fifth of the route, which is where the decisions most expensive to undo are taken."* The owner offered two exits -- that the registers be born at step 01, or that retroactive rows be marked as such -- and the face takes **both in one**, in that order, because the first prevents the problem at the root and the second is the one a legacy system can satisfy when the register was already born late. And it is said here that the first alone is not enough: a register that exists from step 01 and that nobody writes to reports zero just the same.

**And what these three rules do not promise, said here and not when they fail.** No gate can verify that the figure a project declares is the one it measured, nor that the condition a threshold declares is the one that governs the requirement, nor that a retroactive row was marked honestly. What a machine looks at is the **declaration** -- the verdict next to the figure, the condition next to the threshold, the denominator of an inventory and the decision of each entry, the date of a verdict against that of the last change, the step at which a register was born -- and the truth of the declaration is decided by a person reading. It is the same border `CQ-21` wrote into its own section and it is worth repeating: the figure is mechanical, the truth of the figure belongs to the owner. What changes with respect to not having the rule is that before, silence and health were written the same way.

**CQ-25, what is served, and the two breakages of the method's own site (D-095).** CQ-25 entered on 2026-11-08 and it is the first rule that comes neither from a client's system nor from an arm of the experiment: it comes from two breakages measured on the site where this method is published, one for each direction of the contrast, and the sentence that joins them is the owner's: **served is not published**. The first one [Ref. 47](REFERENCIAS.md#ref-47) is something **committed that does not arrive**: the configuration file that makes the portal's data interface legible was committed and deployed green on 2026-10-24, the transport of the publication excluded it, and it never reached the server; it was found by a person wondering why what was published could not be read. The second one [Ref. 48](REFERENCIAS.md#ref-48) is the opposite, and it is the one no guard of the method could see: on 2026-11-08 it was measured that the hosting **injects** a third-party script into the eighty-four published pages, four hundred and fifty-four bytes added after the close of the body, which no commit ever wrote. The guard the method already had for third-party code said "0 findings" that same morning, and **it was true**: it reads the tree. What makes them one rule and not two fixes is that the same question can be asked of both, and it is asked by hand: *this thing I am claiming about what is published -- did I ask the repository or the server?* And the result of the whole week is worth saying, because it is not the result of one pending item: the method published the requirement of the inventory of third-party code on a Monday and its own site broke it **twice** before Friday -- once through a third party we chose and once through one we did not choose -- and both were found by the method applying itself to itself. A norm that does not break itself in its first week is a norm nobody tested.

The rule enters with **four faces**, because each one can be switched off on its own, and two of them carry a demand the first wording did not have and that the owner added with his reason written. `CQ-25.1` was missing **whom it asked and from where**: "what is served" is not a single thing, because a server can answer differently by client, by region and by moment, so a probe that asks from a single place with a single client verifies **one answer** and not "what is served"; without that declaration the rule would be born with the defect `CQ-22.2` describes -- a value with no condition -- in the same week `CQ-22.2` was published. And `CQ-25.2` was missing **that the schedule has run**: a schedule that fails silently leaves the rule with no effect and nobody finds out, because the scoreboard stays green on the grounds that nothing ran -- a verdict that does not prove that anything ran -- so the last run carries its date and a run that is missing or stale is **red** and not silent.

And `CQ-25.4` stays **marked as an application and not as an invention**: "not having been able to look is red and never green" is the family of the zero and is already in the catalogue, in `CQ-19.1`. It is written here because the failure mode is concrete and the temptation is real -- "the endpoint did not answer" reads as "nothing was added" -- but with the cross-reference in plain sight: without it the catalogue would have two rules saying the same thing, and the day one of them was edited they would diverge, which is the family D-044, D-077 and D-090 chase, this time inside the catalogue. For the same reason **there is no face for the universe**: that all the published pages are verified and not one of them is `CQ-19.3` -- the universe in both directions -- and it is anchored by reference instead of repeated. And since CQ-28 that same table carries, besides the functionalities, the other affirmations of compliance of the system, each one with its category: the five columns above are those of a functional row, and the new cells -- the category, the red with which its test was seen failing, and which step fills each one -- are in Part A, with their rule. The file is the same one and keeps the name it was born with, because a declared path is protocol and renaming it would break everyone who already reads it: what grew is the table, not its address. And the menu is still derived from its functional rows.

And what this rule does **not** promise, said here and not when it fails: no gate can verify that the probe asked from where it says it asked, nor that the schedule a project declares is the one that actually runs. What a machine looks at is the **declaration** -- which endpoint was asked, with which client, the date of the last run, and the contrast of the bytes against the tree -- and the truth of the declaration is decided by a person reading. It is the same border `CQ-21` and the third batch wrote into their own sections, and it is worth repeating once more: the figure is mechanical, the truth of the figure belongs to the owner.

**CQ-26, the geometry, and the gap the method had written in from the start (D-097).** CQ-26 entered on 2026-11-28 and it comes from contrasting the method against a set of rules from outside it that the owner brought, the same as UX-29; one of those rules demands that in every state the screen be captured and **looked at**. The method already demanded the capture -- `UX-27`, and the owner looks at it before closing -- and **demanded nothing about what the capture shows**. Measured the same day over the published corpus: of the eleven terms of geometry searched for in this annex -- clipped, overlapping, overflows, tap area, minimum size, screen measure and the rest -- **zero occurrences of each one**, and of their eight equivalents in the data level, zero as well. `CQ-18` covers basic accessibility and colour contrast, and it does so **on the element tree**: there is a button, it has a label, it can be reached with the keyboard. Where each box landed and how big it is nobody was looking at, so a button clipped by the edge, a modal covering the field you have to fill in, two elements sitting on top of each other and a text four pixels tall went through the **entire** ladder green.

**Why it is a gate and not a judgement, which is what makes it possible.** Everything on that list that **needs no opinion** comes out of the already resolved geometry -- the clip against the edge, the overlap between elements, the size below a declared minimum -- and is deterministic: it is measured, not argued. The part that IS judgement -- whether the distribution helps, whether the hierarchy lets you see what matters -- is `UX-30`, and it goes separately precisely so that this one can **block**. The minimum size threshold and the list of screen measures **are declared by the owner of the project and the method invents neither**: they have their three threshold ids -- `minimum_text_size`, `minimum_tap_target` and `screen_sizes` -- for the reason D-076 already recorded, that a rule which says "it is declared like any other threshold" and has no threshold id leaves the absence of a key meaning two things at once; and undeclared they are reported as an undeclared threshold, which is not the same as fulfilled.

**And it names no tool, which cost more here than in other rules.** The outside set proposes, by brand name, a testing browser that looks at screens with vision, and it would have been the first rule of the method to name a product (D-055). The statement says **what** is verified -- the resolved geometry, where each box ended up and how big it is -- and not with what; with what it is measured belongs to the adapter and is illustrative, just like the nine keys of `measured_by`.

**And what this rule does not promise, said here and not when it fails.** That the screen is good. It measures that nothing is clipped, that nothing overlaps and that nothing falls below the declared minimum, in the declared measures; a screen can satisfy its four faces and be confusing, ugly or useless. That is `UX-30`, which warns instead of blocking, and the difference between the two is the border this annex writes into all of its sections: the figure is mechanical, and what the figure does not reach is judged by the owner.

**CQ-27, the licence of what the project drags in, and the distance the method had with itself (D-101).** CQ-27 entered on 2026-11-29 and comes out of the same contrast as UX-29, CQ-26 and UX-30: the set of rules from outside that the owner brought on 2026-11-28 asked, in one line, that only permissively licensed software be used. Measured that day over the Spanish contracts: the root "licenc", **zero occurrences in all of them**. Step 18 scans the supply chain and walks the dependencies, the code, the secrets in the history and the configuration; the licence of what the project drags in is none of those. A project can climb the whole ladder green and carry inside a dependency whose licence forces it to publish its entire code the day it distributes the product, and finding that out when the product is already sold -- because a corporate client asked for the inventory, or an acquisition audit did -- leaves two ways out and both are expensive. And the distance that made it indefensible is with the method itself: this repository splits its two licences in writing, every published resource declares its own, and a test watches it on every run. We practised it on ourselves and did not ask it of the reader, which is the shape of D-063 and D-064 read the other way round.

**CQ-28 and CQ-29, the specification table and what a person has to judge about it (D-102).** Both entered on 2026-11-29 and the owner asked for them with a sentence worth copying: every affirmation regarding compliance of the system IS A definition of the specification. The matrix of family B2 tied functionalities to tests, and that left out everything else a system has to meet: the volumetry, the pretended response time, the design conditions of the general case, those of the particular cases, those of the edge cases and the pieces to be built. Measured that day over the Spanish corpus: the response time appears in steps 19 and 21, which **measure** it and **monitor** it, and nowhere that declares it beforehand as a contrastable obligation; and the word casuistics, **zero occurrences** in the whole corpus. They are two rules and not one by the same argument as D-097: the shape of the row -- that it carry its category, its test, its red and its step per cell -- is looked at by a machine and therefore blocks; whether the enumeration of affirmations is **complete** cannot be looked at by any check, so it warns, the owner judges it and it stays outside the percentage. With a single rule, it would either block what nobody can verify, or warn about what can indeed be measured. And there is a consequence the owner named before I did: the cells are **not filled by one single step** -- the affirmation and its category while planning, the red at step 8, the mutant at step 9, the measured number at step 19 -- so the table has to be able to be incomplete without being wrong, and that is why every cell declares whose it is.

**CQ-30, the deviation written where the document lives and approved before it exists (D-105).** CQ-30 entered on 2026-11-30 and it did not come out of a set of rules from outside: it came out of an answer of the owner on 2026-11-29, when he was asked why the skeleton has to correspond to the architecture. He answered something larger than the question: because the skeleton is built by the model, the continuous integration chain is built by the model, so holding to the definitions already decided is the expectation, and any improvement seen on the fly, or any prerequisite that turns out to be impossible, has to be justified and approved. That does not speak about one step: it speaks about **who builds**, and the agent builds in almost all of them. D-100 brought the obligation down to one -- step 4, against the shape step 3 declares -- and measured that same day over Annex H of the eight languages, searching for the words of this obligation as a demand on what the agent builds: **no rule stated it**. The closest was the declared inference of `UX-29.4`, which forces saying what is being inferred when the design does not say it and does not cover the case in which the document does say it and the agent builds something else; and `CQ-11`, the producer-consumer symmetry, looks at two pieces of code against each other and not at one piece against the document that contracted it. Meanwhile the method has at least six steps where the agent builds on a document another one declared -- step 4 on the architecture, steps 8 and 9 on the matrix, step 15 on the skeleton and its gates, steps 17 and 19 on the sizing -- and in all of those a silent deviation broke nothing.

**CQ-31, the risk that is accepted with the warning inside it (D-109).** CQ-31 entered on 2026-11-30 and it came out of the experiment that measured the method, not out of an idea. When the conductor accepted the price of an architecture decision -- that slots could die -- the autonomous arm derived **three non-optional obligations** instead of noting the acceptance down and moving on: that the constraint live in the database and not in the service, that the verification seam reconcile **without reading the counter it verifies**, and that the sweep carry watching from day one. All three come out of the same question -- *how do we find out the day this happens?* -- and not one of them was asked for by the method. The sentence the arm put it in is the one that stayed in the rule: *you chose to lose a sale, you did not choose not to find out*. Measured that day over the thirty-six sources of the corpus, searching for "accepted risk", "accepted worst case" and "the price": **zero mentions**. The method has the owner's acceptance in several places -- the sizing of step 3, the switching off of a rule with its four-field record, the written exception of urgency in the legacy path -- and in all three what it asks for is **the record of the decision**, never the warning that the case happened. The switch-off record is the closest one and it is worth looking at, because it shows the shape: identifier, reason, who authorises and review date. What was missing is a fifth field of the same class: **what tells us**.

**Why it blocks with a gate and not with a human red.** What a machine looks at is the **register**: for every accepted risk, whether it has its mechanism declared and the place where it is looked at. That is mechanical, and that is why it blocks. What is not mechanical -- whether that mechanism is actually going to tell anybody -- is the manual case that goes with it, and the owner judges it. The data half is what makes the other half possible: with the accepted risks in prose, the acceptance exists and nobody can walk through what was accepted.

**And what this rule does not ask for, said here and not when it fails.** It does not ask for the accepted risk to be **mitigated**: it asks for it to be instrumented. And it does not ask for a monitor to be built: the notice can be a line in a log somebody reads. Those two things are exactly what makes it affordable for a small project, and without them the rule would push towards not writing the risk down, which is the worst of all possible outcomes.

**Why it is a rule of the annex and not a paragraph in every contract.** The two exits were written with their cost and the owner chose. Leaving it step by step is cheap each time and guarantees that in two months there will be steps that ask for it and steps that do not, with nobody able to say why; a rule states it once and the contract that needs it anchors it. It is D-044 applied to a cross-cutting obligation: a single copy of the text, and whoever needs it names it. And **it enters no prompt**, because what it demands is about the system: the written exception of D-096 is for a class -- the rules about the conversation -- and authorises copying no other one.

**And what this rule does not promise, said here and not when it fails.** That what was built corresponds to what was declared. No gate can read an architecture written in prose and a repository and say whether they are the same thing -- if it could, the deviation that matters would already be written down -- and none can find out about a deviation nobody recorded. What a machine looks at is the **declaration**: that the document is named, that every written deviation carries its reason, its class and its dated approval, and that the report says how many pieces were contrasted. The truth of the correspondence is decided by a person reading, which is why this rule warns, is verified at the close of the pending item and stays outside the percentage of the scoreboard.

**Why it is a layer of step 18 and not a new step.** It is the same piece of work the step already does -- walking the dependency tree with a tool and resolving what comes out -- and step 18 already has what this needs most, which is the **schedule**: the licence of a dependency can change between two versions, it has already happened with large and well-known pieces, and a one-off scan does not see it. A new step would have duplicated the gate and the report in order to repeat a walk that already exists.

**Why it warns, which is the decision of the owner and not a concession.** The words are his: the acceptance of the licences belongs to the user; the method inventories and warns; it warns the user of the consequences of the non-permissive licences it drags in, and the user decides whether to accept those consequences. The mechanical part is the inventory and the contrast against the list; what is not mechanical is whether an obligation is acceptable for this product, and that depends on how it is distributed and on what was signed with whom, which the method does not know. And it is worth saying what does block, because it is not that nothing does: an entry of the inventory nobody resolved is `CQ-22.4` -- an inventory the method demands closes with one decision per entry -- and that one blocks. What warns is the licence; what does not close is the missing decision.

**And what this rule does not promise, said here and not when it fails.** That the project is legal. It is not an opinion of counsel: no gate can decide whether an obligation of distribution is met, nor read the contract the owner signed with his client, nor know whether what is handed over is a service or a program. What a machine looks at is the inventory, the declared list and the decision written beside each finding; the truth of that decision is decided by a person, and for what lies beyond that there are lawyers. It is the same frontier as D-078, D-087, D-089, D-095, D-097 and D-099.

#### The four faces of CQ-22

| id | Face | Statement |
|---|---|---|
| CQ-22.1 | The figure against its threshold | Every figure a declared requirement governs arrives with its threshold next to it and with its verdict -- it passes or it does not -- and the one that does not pass is red and not "measured". The written impossibility still counts as an exit; silence does not. |
| CQ-22.2 | The threshold with its condition | A threshold declares the condition under which it holds -- at what volume, at what concurrency, in which environment, over what data -- and a threshold without its condition is reported as undeclared: the same system passes at twenty people and fails at two hundred, so without the condition there is nothing to contrast against. The condition is a decision of the owner and is never assumed. |
| CQ-22.3 | A declared absence does not close | A safeguard the method requires and that does not exist does not close its step by being honestly declared. The difference from the written impossibility is mechanical: if what is missing is the figure, honesty is enough and the measurement stays pending; if what is missing is the safeguard, no figure is missing -- the way back is -- and that is a red with its prerequisite project. |
| CQ-22.4 | Every entry with its decision | An inventory the method requires closes with a decision per entry -- accepted, narrowed or rejected, with who and when -- and not with the list existing. A complete inventory whose entries nobody resolved is the same measurement nobody contrasted, in another shape. |

#### The three faces of CQ-23

| id | Face | Statement |
|---|---|---|
| CQ-23.1 | Later than the last change | A verdict is later than the last change that affects what it measures, and it ran over the tree that stays. A green that is true and old reads exactly like a current one; and a gate that looks at the definitive tree and only runs on publishing leaves a green with an expiry date that nobody revalidates. |
| CQ-23.2 | The output outlives the run | Every verification that can last longer than the turn that launched it leaves its verdict where the next turn can read it. An output that travels inside the response dies with it, and what is lost is not the work -- that stayed -- but the verdict, which is the only reason it was run. |
| CQ-23.3 | The artefact belongs to this work | Of the artefacts a step closes with, at least one was born in it, and the question that detects this is asked by hand and without tools: which file of this list did not exist before starting? If the answer is "none", the green belongs to another step, and the gate measured the wrong artefact correctly. |

#### The two faces of CQ-24

| id | Face | Statement |
|---|---|---|
| CQ-24.1 | The fact writes the field | A mandatory field whose value is not derived from the fact it says it records can be true of itself and false of the fact: it is written by the path that produces the fact, or the method declares that this field is not the record of the fact and says which one is. A constant field, or one left empty while the fact happens and counted in the prose next to it, leaves a count that has to be made by reading, which is exactly what the field came in to avoid. |
| CQ-24.2 | The register is born before the work | A register that starts halfway along the route cannot answer for the stretch before it, and its zero there reads as "nothing happened". It is born before the work it records, or the rows written looking backwards are marked as such and the stretch with no register is reported as not recorded and never as clean. |

#### The four faces of CQ-25

| id | Face | Statement |
|---|---|---|
| CQ-25.1 | The bytes, and from where they were asked for | The contrast runs over the network against the published endpoint and compares BYTES, not claims. The probe declares from where and as whom it asked, because what is served can differ by client, by region and by moment. |
| CQ-25.2 | The schedule that ran | It runs on a schedule and not only on a commit, because what the serving side adds or removes changes with no commit. The last run carries its date, and a run that is missing or stale is red. |
| CQ-25.3 | Both ways | The contrast runs both ways: something committed that never arrives falls, and a declared injection that stopped being there falls too. |
| CQ-25.4 | Not having been able to look | Not having been able to look is red and never green. It is CQ-19.1 applied to this contrast, named here because "the endpoint did not answer" reads as "nothing was added". |



#### The four faces of CQ-26

| id | Face | Statement |
|---|---|---|
| CQ-26.1 | The clip | No interactive element, and no text you have to read in order to use it, is cut off by the edge of the screen or by a container that hides what does not fit. What is reported carries the screen measure it showed up in, because the same design fits at one width and clips at another. |
| CQ-26.2 | The overlap | No interactive element is covered by another or by a layer that cannot be closed. Two boxes sitting on top of each other are not a cosmetic defect: they are an action that cannot be performed, and they look exactly like a healthy screen to any verification that reads the element tree. |
| CQ-26.3 | The minimum is declared by the project | The minimum size of visible text and of the area you have to hit are declared by the project, under the names the data declares, and the method invents neither. Undeclared they are reported as an undeclared threshold -- nobody looked at them -- and never as fulfilled. |
| CQ-26.4 | The measures it ran on | The verification runs on every one of the screen measures the project declared and states how many it covered next to how many it expected to cover; a measure it could not draw is red and never green. It is CQ-19.1 applied to this verification, named here because "I could not draw that screen" reads the same as "that screen is fine". |

#### The five faces of CQ-27

| id | Face | Statement |
|---|---|---|
| CQ-27.1 | The whole inventory | Every dependency the system drags in appears, including the ones another dependency brought and nobody chose, with its name, its version and its licence. A licence that could not be determined is reported as undetermined and never as permissive: it is CQ-19.1 applied here, named because "the package declares no licence" reads the same as "there is nothing to declare". |
| CQ-27.2 | The consequence, written | Every licence outside the list is reported with what it obliges the day the product is distributed -- what would have to be published, what would have to be credited, what could not be done -- and not only with its name. A name the owner cannot read is a warning that warns nobody. |
| CQ-27.3 | The acceptance belongs to the owner | The method inventories and warns, and does not block: the consequence is accepted or refused by the owner, entry by entry, with who and when. What does not close the step is the entry nobody resolved, and CQ-22.4 already demands that: what this rule warns about is the licence, not the missing decision. |
| CQ-27.4 | The project declares the list | Which licence is acceptable depends on how the product is distributed -- a system that runs on the server of its owner and one handed over for the client to install do not have the same list -- so the project declares it with the name the data declares and the method declares none. Undeclared is reported as an undeclared threshold and never as met. |
| CQ-27.5 | The schedule | It runs on the schedule of the step and not once, because the licence of a dependency can change between two versions and an upgrade brings the new one in without anybody looking. The last run carries its date, and an absent or stale run is red: it is CQ-25.2 applied to this inventory. |

#### The six faces of CQ-28

| id | Face | Statement |
|---|---|---|
| CQ-28.1 | The category | Every row declares whether what it affirms is functional or non functional, with the two names the data declares. The CLASS of a non functional affirmation -- volumetry, response time, design condition, particular case, edge case, piece to be built -- is written by the project in its own words and that list is **not closed**: what gets verified is that the category is there, not that the class comes out of a catalogue. |
| CQ-28.2 | The test that covers it | Every row names the mechanical test that verifies it, by its name in the tree and not by a description. A row whose test cannot be found forces guessing, and how many affirmations ended up covered becomes a count of names nobody followed. |
| CQ-28.3 | How it was seen failing | Every row also names the red with which that test was seen failing and the mutant it caught. A green test nobody saw in red is not reported as coverage: it is what step 8 already demands of the red and step 9 of the mutation, written here as a cell of the row so that it can be counted. |
| CQ-28.4 | Which step fills each cell | The row declares, cell by cell, the step that fills it, and so the table is filled by several steps with no cell left orphaned. A cell empty **at** the step it belongs to is a finding; empty **before** that step, it is not, and confusing the two is what turns an honest table into a table nobody updates. |
| CQ-28.5 | The document is written from the table | The specification document is written FROM the table and updated in the same pending item that moves it: the table produces and the document consumes, never the other way round. An affirmation that is in one and not in the other is a finding, and a document that runs ahead of the table is a third copy of the same truth. |
| CQ-28.6 | The count is derived | How many affirmations there are, how many are functional and how many are covered is derived from the rows and is never written in any prose. It is the policy the method already applies to any figure glued to the name of a collection, here where the figure is precisely the one the owner is going to want to read. |

#### The three faces of CQ-29

| id | Face | Statement |
|---|---|---|
| CQ-29.1 | The sweep, before closing | Before the block closes, the agent walks what the project declared -- the sizing, the pretended response time, the design conditions, the particular cases, the edge cases and the pieces -- and hands over the list of which ones reached the table and which did not. The owner judges over that list and not over his memory. |
| CQ-29.2 | The one that stayed in prose is reported | An affirmation that stayed in the prose of a pending item, of a decision or of a document is reported as an affirmation with no row, and never as an affirmation that does not exist: it is CQ-19.1 applied here, because I did not find it reads the same as there was none. |
| CQ-29.3 | The verdict belongs to the owner and gets written down | Whether the enumeration is complete is said by the owner, with his name and his date, at the close of the block: no check can look at a list of affirmations and say whether the one that matters is missing -- if it could look at it, the missing one would already be written. That is why this rule warns and stays outside the percentage of the dashboard. |

#### The five faces of CQ-30

| id | Face | Statement |
|---|---|---|
| CQ-30.1 | The document that contracted the piece | Every piece the agent builds names the document that contracted it and the place in that document that declares it. A piece with no named document cannot be contrasted against anything, and the correspondence turns into an opinion about resemblance. |
| CQ-30.2 | The deviation is written where the document lives | The departure is recorded in the document it departed from, and not only in the pending item, the commit or the conversation: whoever reads the architecture six months later reads the document and not the history. A deviation recorded somewhere else is a deviation the next step will not find. |
| CQ-30.3 | The reason and the class | Every deviation declares why, and of which class it is: an improvement found while building, or a prerequisite that cannot be met. The two are reviewed differently -- one against what it improves, the other against what turned out to be impossible -- and a deviation with no class forces the owner to reconstruct what it is about before being able to decide. |
| CQ-30.4 | The approval comes before it is built | The owner approves the deviation before it gets built, with his name and the date. An approval after the fact is not an approval but a notice, and the decision it reports was taken by the agent in place of the owner. A deviation already built is reported as built without approval and never as approved: it is CQ-19.1 applied here. |
| CQ-30.5 | Not having contrasted is not correspondence | The absence of written deviations is not reported as verified correspondence: the report says which pieces were contrasted against their document and how many were left uncontrasted. Zero declared deviations and zero contrasted pieces read the same in a report and are opposite things: it is CQ-19.1 and CQ-19.3 applied to this verification. |

#### The five faces of CQ-31

| id | Face | Statement |
|---|---|---|
| CQ-31.1 | The accepted risk is data | Every risk the owner accepts enters the register with what is being accepted, the owner's exact words, who and when, like any decision of step 6. A risk that lives only in the prose of a decision cannot be walked through: the acceptance exists and nobody can list what was accepted. |
| CQ-31.2 | What tells us, and where it is looked at | Every accepted risk declares the mechanism that gives warning the day the case happens and the place where that mechanism is looked at. It is the field that was missing: the switch-off record of a rule asks for four -- the rule, the reason, who authorises it and the review date -- and not one of the four answers how anybody finds out. |
| CQ-31.3 | An acceptance with no instrument does not close the decision | The decision of step 6 stays open until the risk has its notice declared. It does not ask for the risk to be mitigated -- that is another rule and it costs something else: it asks that the day it happens there be somebody who finds out. |
| CQ-31.4 | The notice may be cheap and has to be concrete | A line in a log somebody reads is enough; "we will see it" is not a notice. Demanding a monitor where the project does not need one pushes towards not writing the risk down, and then both things are lost: the notice and the register. |
| CQ-31.5 | An empty register declares itself empty, and declared is not in force | Zero accepted risks and a register nobody wrote read the same and are opposite things: it is CQ-19.1 and CQ-19.3 applied here. And a notice that was declared and never built is reported as declared and never as in force: steps 16, 21 and 22 build it, and step 3 when the accepted risk is one of sizing. |

**Initial severities (D-048).** From day one, the rules that have a verifier and that do not depend on a threshold worth discussing block: CQ-01 to CQ-06, CQ-08, CQ-11 to CQ-17, CQ-19, CQ-20, CQ-21, CQ-22, CQ-23, CQ-24, CQ-25, CQ-26, CQ-28 and CQ-31. CQ-09 blocks where there are real users, which is where it is measured. CQ-07 (types), CQ-10 (dependencies) and CQ-18 (accessibility) warn, because they are the ones that need the project to calibrate first, and CQ-27 (licensing) warns for a different reason: the inventory and the contrast against the list are mechanical, and whether the consequence of a licence outside it is acceptable belongs to the owner. The formatter, the linter, size and complexity **are not loosened**: step 9 already blocks them today, and this extends it, it does not replace it; inherited debt is resolved with a declared exception or with the ratchet baseline, never by lowering the severity. And CQ-12 and CQ-14 are the only two rules in this table that block with a human red rather than a machine one: they are verified at the close of the pending item and with the manual case in front, just like UX-22 and UX-27, not on every commit. If the project cannot sustain that close, the rule goes down to WARNS by recorded decision, not by oversight. And CQ-29 (the coverage of the specification) warns for a reason that already has a precedent in Part B: the shape of the row is looked at by a machine -- CQ-28 blocks that -- and whether the enumeration of affirmations is complete is judged by a person; it is the first rule of this table that stays outside the percentage of the dashboard. And CQ-30 (the correspondence with the document that contracted the piece) warns for the same reason and is the second of this table that stays outside the percentage: whether what was built corresponds to what was declared cannot be looked at by any check, so what the machine looks at is the written deviation with its reason, its class and its dated approval, and the verdict on the correspondence belongs to the owner.

**Adapter per frontend family.** An example of how layer 2 is instantiated (the names are illustrative; the project chooses and writes them):

| Concept | Single-page application (React, Vue, Angular) | Server with templates | Native mobile | Command line |
|---|---|---|---|---|
| CQ-12 domain in the view | Lint rule on component size and dependencies + review | Controller review | View-model review | Command-layer review |
| CQ-13 single client | Generation from the API contract | Single server service | Generated client | Single SDK client |
| CQ-15 texts | Catalogue + rule that forbids visible literals | Template engine catalogue | Resource catalogue | Catalogue |
| CQ-16 identifiers | Declarative attributes per element | Identifiers in the markup | Accessibility identifiers | Stable output |
| CQ-17 tokens | Tokens in the stylesheet, no loose values | Same | Same | Not applicable |
| CQ-18 accessibility | Automated analyser in the gate | Analyser over the generated HTML | Accessibility analyser | Not applicable |

What changes between columns is the tool and the threshold. What does not change is the statement. That is what makes the heuristic agnostic without turning it decorative.

## 5. Part B - Usability

Six families. The first and the second are the ones the owner explicitly asked for; the next three exist because without them the grouping and the profiles degrade just the same, more slowly. The sixth was born later, on 2026-10-27 (D-070), and it is of another kind: the first five are about the screen the system shows a person, and the sixth is about the conversation in which the system gets built.

### B1 - Grouping by functional convergence

The mother rule: **a functionality is grouped by what the person came to do, not by the module it came out of.** The code is organised by entities ("Invoice", "Customer", "Payment"); people are not. Nobody enters the system to "manage entities": they enter to charge, to dispatch, to close the month. If the menu shows the entities, the person does the translating. The menu *is* the work.

| id | Statement | Verifies | Severity |
|---|---|---|---|
| UX-01 | Every menu group is named with a user job (in their vocabulary, with the project glossary), never with a technical module nor with a data entity. | Manual case + matrix review | WARNS |
| UX-02 | Every functionality has exactly one canonical home. If it serves two groups, one home is chosen and the other links to it; the entry is not duplicated. | Matrix query | BLOCKS |
| UX-03 | There are no orphans: every declared functionality is reachable from the entry screen in no more than three steps. | Automatic route walk | BLOCKS |
| UX-04 | The size of a group is reasonable: fewer than three functionalities indicates a group that was not a group; more than seven indicates a drawer. | Matrix query | WARNS |
| UX-05 | Every group has an entry screen that says what is done there and which is the main action. No group opens straight into an empty table. | Manual case | WARNS |
| UX-06 | The flows the person does often live together: if "record a payment" and "see the customer's account" are used in the same session, they share a group. | Manual case (task test) | RECORDS |
| UX-07 | The first-click test: the owner, facing a concrete task ("where do you charge a payment?"), names one place. If they name two, there is duplication; if they name none, there is an orphan. It runs at the close of every block. | Manual case | WARNS |

### B2 - Profiles and functionalities enabled per profile

Here is the piece that pays the most, and the reason is engineering, not design: **enablement is declared once, in a matrix, and everything else is derived from it.** Today the classic error is writing the permission three times (in the menu, in the route guard and in the data filter) and having the three drift apart. With the matrix as the single producer, the menu, the routing, the server permissions and the test scripts are consumers, and the producer/consumer symmetry the method already demands becomes verifiable on its own.

The matrix has one row per functionality and these columns: *functionality*, *home* (the group from B1), *profiles that have it*, *entry route* and *which test covers it*. Nothing else. The ones that describe the design are written while designing, at step 5; the last one is not: it is the record of what was built and not a promise of the design, so the row is born with that cell empty and it is filled at step 8, when the test exists and has been seen to fail. A row with that cell empty is a matrix that was not updated together with its functionality, so the pending item does not close: that is UX-16 read, not a new rule. And with that column the count of covered functionalities is **derived from the rows** instead of being counted by hand, which is what D-077 and D-090 decided twice is not done.

| id | Statement | Verifies | Severity |
|---|---|---|---|
| UX-08 | Every functionality declares in the matrix which profiles have it. A functionality without a profile does not exist: either it is given a profile or it is deleted. | Matrix query | BLOCKS |
| UX-09 | Every declared profile has at least one functionality and its own entry point. An empty profile is a profile nobody used while designing. | Matrix query | BLOCKS |
| UX-10 | Navigation is generated from the matrix. A hand-written menu is a failure, not a shortcut. | Gate (search) | BLOCKS |
| UX-11 | Hiding is not protecting: every route verifies the permission on the server side in addition to hiding the entry. Typing the address by hand is not enough to get in. | End-to-end test | BLOCKS |
| UX-12 | Neither less nor more: for each profile, the set of reachable functionalities is exactly the one in its row of the matrix. | End-to-end test per profile | BLOCKS |
| UX-13 | The refusal is explained: if a person enters a functionality that is not theirs, they see a message that says why and who to ask for access. Never a blank screen, never a grey button without a reason. | Manual case | WARNS |
| UX-14 | The same button means the same for everybody: if two profiles share a label, they share an effect. If the effect changes per profile, the label changes or the functionality is split in two. | Manual case | WARNS |
| UX-15 | Data is also filtered by profile: whoever sees the list sees the rows that correspond to them, not the whole list with the rows hidden in the browser. | End-to-end test + server review | BLOCKS |
| UX-16 | The matrix and the user manual are updated in the same pending item as the functionality. A new functionality without a row in the matrix does not close. | Pending close | BLOCKS |

### B3 - States, and what the person sees when something is not there

Most "it does not work" complaints are screens that did not know how to say "there is nothing", "it is loading" or "it failed". Four states, always, in every list and every detail screen.

| id | Statement | Verifies | Severity |
|---|---|---|---|
| UX-17 | Every list has four resolved states: with data, empty, loading and with error. The empty one distinguishes "there is nothing yet" from "your search found nothing". | Manual case + review | WARNS |
| UX-18 | While something takes time, it is visible that it is working and it can be cancelled if it is long. A button that answers nothing is complaint number one. | Manual case | WARNS |
| UX-19 | The error says what happened, what can be done and does not erase what was entered. Neither a technical code alone, nor an "an error occurred". | Manual case | WARNS |

### B4 - Actions and errors

| id | Statement | Verifies | Severity |
|---|---|---|---|
| UX-20 | A screen has one evident main action; the rest are secondary and look like it. | Manual case | WARNS |
| UX-21 | Every destructive action asks for confirmation naming the affected object, and when it can be done it is undone instead of confirmed. | Manual case | WARNS |
| UX-22 | A form that fails keeps what was entered and marks the field with the problem, in the place of the field. | Manual case | BLOCKS |
| UX-23 | No action leaves the screen without an exit: after saving, deleting or cancelling, the person knows where they are and how to continue. | Manual case | WARNS |

### B5 - Language and accessibility

| id | Statement | Verifies | Severity |
|---|---|---|---|
| UX-24 | The interface speaks the language of the project glossary: the same object is called the same on the screen, in the manual and in the email. A synonym is a defect. | Manual case + review | WARNS |
| UX-25 | Everything can be done without a mouse and with a screen reader in the main flows; the focus is always visible and it does not get trapped. | Gate (CQ-18) + manual case | WARNS |
| UX-26 | States are not communicated by colour alone; every informative image has alternative text; texts are read at normal size without zoom. | Gate (CQ-18) | WARNS |
| UX-27 | Every pending item that touches a screen delivers the real screenshot of the test environment, and the owner looks at it before closing. The screenshot is not optional and it is not a mock-up. | Pending close | BLOCKS |
| UX-30 | Of the capture UX-27 demands there is a **written record**: who looked, in which screen measures, on what date and what they said -- and what they said is a verdict that names what does not work, not a paragraph of praise. The criterion the method **suggests** for looking at the distribution is the golden ratio, and that the magnitude of each element follow its visual importance; it is a suggestion and not a requirement, so departing from it is not a finding. Nobody can verify that a judgement was right: what is verified is that the judgement **exists**, with its author and its date, because a look that was never written down cannot be told apart from one that never happened. | Owner review at the close of the pending item | WARNS |

**The look at the screen, declared and not simulated (D-097).** UX-30 entered on 2026-11-28, the same day and out of the same contrast as CQ-26, and it is its non-mechanical half. The outside requirement asked to evaluate whether the distribution and the accessibility for a person "are good". The measurable part is `CQ-26`; this one -- whether the distribution helps, whether the visual hierarchy lets you see what matters, whether the whole thing can be used -- **is not mechanical and no test can verify it**. Until that day the annex declared, in its section 9, that the look at the capture is human, and that was the end of it: it did not ask for that look to be written down, nor who looked, nor with which screen measures, nor what they said. The precedent for the shape is the method's own and lives in this repository: `docs/REVISION_SEMANTICA_INTERFAZ.md` opens by saying that the review was done by a model, **and it says so at the top because it changes how it reads**. The rule does not demand that anybody judge well; it demands that it be written down **who looked, with which measures, on what date and what they said**. What a machine looks at is the declaration, and the truth of the declaration is decided by a person reading: the same border as D-078, D-087, D-089 and D-095.

**The criterion is the owner's, and it entered suggested and not mandatory.** The words are his, from 2026-11-28: *golden ratio in the distribution of elements*, and *magnitude according to its visual importance*. And the sentence that defines the rule is the third one he sent: *suggested, not mandatory*. That is why the criterion lives in the data level as a value the annex **proposes** -- `layout_proportion`, with the same shape as the lines-per-file limit of `CQ-03`, which starts at three hundred and which the project may change -- and not as a threshold the owner has to answer. Departing from the golden ratio **is not a finding**: what the rule asks for is that the look be written down, and the suggested criterion is what gives that look something to look against, instead of leaving it at "I like it" and "I do not".

**It warns, and it stays outside the percentage of the scoreboard.** For the same reason as UX-28 and UX-29: no check can verify that a judgement is correct, and counting a rule that is satisfied by writing a paragraph into the score produces a number that is half measurement and half opinion, which is exactly what D-047 decided not to do. And it is declared in the data, not only in this prose.

#### The four faces of UX-30

| id | Face | Statement |
|---|---|---|
| UX-30.1 | The look is written down | Of the screens a block touches there is a written record of who looked, in which screen measures, on what date and what they said. A look that was never written down cannot be told apart from one that never happened, and the next block has no way of knowing whether anybody did it. |
| UX-30.2 | Who looked is said at the top | If the one who looked was a model and not a person, the record says so at the beginning and not at the end, because it changes how everything that follows reads. A review that does not declare who did it reads as if a person had. |
| UX-30.3 | The verdict names what does not work | What the look leaves written is a verdict -- it works or it does not -- and it names the screen and the part that does not work. A paragraph saying that everything looks fine satisfies the shape and reports nothing, which is the same trap CQ-22.4 describes for inventories. |
| UX-30.4 | The criterion is suggested, and it is said to be | The criterion the method suggests is the golden ratio in the distribution of the elements and the magnitude of each element according to its visual importance, and it is published AS a suggestion: the project may declare another criterion or none, and departing from the suggested one is not a finding. A suggestion reported as a requirement turns a design criterion into a gate nobody can defend. |

### B6 - The question to the owner

The method orders the model to **ask** in more than half of its prompts: twenty-two times, in fifteen of the twenty-seven files of the published corpus. And until 2026-10-27 it said nowhere **how one asks**, so the form was left to improvisation and the owner got the question loose: without the data that justifies it, without options and without a recommendation. It is the same asymmetry step 11 pursues -- something demanded on one side and not defined on the other -- in the direction that costs the most: towards the person who decides. The method has already done this twice, which is why this rule is not a whim: step 8 did not settle for "show me the red" and defined what a receipt is; step 12 did not settle for "report" and separated verified from believed.

| id | Statement | Verifies | Severity |
|---|---|---|---|
| UX-28 | When the agent needs a decision from the owner, the question arrives with its four parts and in this order: the data that makes it necessary, listed; one paragraph of no more than five lines that links that data and lets the question be seen; the question with its possible answers numbered; and the agent recommendation. And at the technical depth the project declared. A loose question leaves the owner the work of reconstructing why they are being asked. | Owner review at pending close | WARNS |
| UX-29 | When what the agent needs is not to choose between paths that already exist but to **learn** -- what serves the user, or what shape the design has to take --, the question arrives open: with no closed list of answers, naming what is not known yet and inviting talk about what is best for the users of the application. The list would be written by whoever does not know yet, and the answer nobody named never arrives. UX-28 governs the question that decides; this one governs the question that learns, and when in doubt between the two the question is one that learns. | Owner review at pending close | WARNS |
| UX-31 | Before proposing how something is going to be handled, the agent asks how far the coverage has to go -- a demonstration, a production system or an enterprise one -- and says outright that the difference between a demonstration and a professional product is exactly which cases are left out. Then it researches in depth and puts on the table the general case, the most complex case, the minor casuistics that enrich the solution and the edge cases that come out of the most complex use the functional frame makes predictable, enumerated in all their variants, with one framework that resolves all of them and not a patch per case, and each one with its research source, its alternatives and its cost. The agent rates the effort; what stays in and what stays out is chosen by the owner, and what stays out is written down as left out. UX-29 governs the form of the question; this one governs the coverage of what is proposed. | Owner review at the close of the pending item | WARNS |

**The three depth levels, and where they come from.** The project declares one and the agent speaks at that level: `beginner` (everyday language, outcome-oriented, no file names and no jargon), `decision_maker` (measured numbers and consequences, no file paths: the one the method uses by default) and `technical` (file, line and command). They were not invented for this rule: the beginner level is already the form of the whole method (D-025) and the distinction between speaking to the owner and speaking to whoever builds was already in practice. The parameter name and the three values live in the data level, in `project_config.communication_depth`, because that is what a consuming tool has to read without guessing.

**What this rule does not promise, and it is better said here than when it fails.** A gate can verify that the clause is in the seventy-two prompts and in the eight languages -- and it does; no test can verify that a concrete question a model wrote on a Tuesday has its four parts. That is judged by the owner, which is why the rule warns and does not block, and why its verification says "owner review". A rule that blocks and that nobody can verify is worse than a rule that warns: it is the same declared limitation CQ-12 and CQ-14 already have.

**The question that decides and the question that learns (D-096).** UX-29 entered on 2026-11-28 and the owner asked for it, and it is worth saying where it came from, because it did not come from a system that failed: it came from contrasting the method against a set of rules from outside that the owner brought, one of which demands the opposite of what UX-28 demands -- that no answer be a choice between a, b and c, and that the conversation invite talk about what is best for the users of the application. The clash is real and is measured in `PND-130`. The way out was not to pick one of the two: it was to see that these are **two different questions** and that the method had only written one of them down. When the thing to do is choose between paths that already exist, numbering saves the owner time, and that is what UX-28 is for and why it works. When the thing to do is learn what serves the user, numbering is the mistake, and the damage is silent, which is the worst thing it can be: the agent manufactures three plausible options, the conversation feels efficient and orderly, and the fourth answer -- the one the owner had in mind and nobody named -- never arrives, because the list was written by whoever does not know yet.

**And the text of UX-28 was not touched.** That is deliberate and it is D-061: a decision carries the words of its day. UX-28 is left **bounded** to the question that decides, and what bounds it is UX-29, which says so in its own statement; rewriting UX-28 to add the word "decision" would have been editing a decision so that it looked as if it had always said what we know today. What changes with a new rule is the catalogue, not the history of the catalogue.

**The three faces the owner added while this was being written, with his reason.** `UX-29.3` is his and it is about design: design has to have **its space of unnumbered talk** before any option, because the shape of what is going to be built is talked through and not picked from a list. And `UX-29.4` and `UX-29.5` come out of something the owner measured in his own practice: in specific designs the agent **cannot detect on its own** the low-level design rules -- the ones the design does not state and the agent fills in with its own judgement -- so the survey has to be intense and has to ask outright whether whoever asks is a specialist who can model rules the agent does not know. The two faces are the two sides of that: declaring what is about to be inferred and where it comes from (`UX-29.4`), and writing down as given the rule the specialist dictates (`UX-29.5`), because the agent cannot know what it does not know, and an inference nobody saw is indistinguishable from a requirement somebody gave.

**What this rule does not promise, said here and not when it fails.** The same as UX-28, and for the same reason: a gate can demand that the clause be in the prompts of the eight languages, and no test can look at a concrete question and say whether it was learning or deciding. That is judged by the owner at pending close, which is why it warns and does not block, and why it stays outside the percentage of the scoreboard along with everything else only a person can judge.

#### The five faces of UX-29

| id | Face | Statement |
|---|---|---|
| UX-29.1 | The closed list | A question that learns does not arrive with its possible answers numbered, because the list is written by whoever does not know yet and the answer nobody named never arrives. |
| UX-29.2 | The open question | It arrives naming what is not known and why it needs to be known, one thing at a time, and it invites talk about what is best for the users of the application. |
| UX-29.3 | Design is talked through too | Design has its space of unnumbered talk before any option: the shape of what is going to be built is talked through and not picked from a list. |
| UX-29.4 | The declared inference | Before filling in with its own judgement a design rule the design does not state, the agent declares what it is about to infer and where it takes it from, so whoever asks can correct it before anything is built on it. |
| UX-29.5 | Whoever asks may know more than the agent | The design survey is intense and asks outright whether whoever asks has low-level design rules of their own; if they do, those rules are written down as given and not argued against the agent judgement, because the agent cannot know what it does not know. |

**The coverage of what the agent puts on the table (D-099).** UX-31 entered on 2026-11-29, the owner asked for it as a premise, and it is the half UX-29 was missing. UX-29 governs **the form** of the question when the agent needs to learn: no closed list, open, with its own space in the design and with the inference declared. What it does not govern is **the coverage of what is proposed**, which is why an agent could satisfy it to the letter -- asking open about the general case -- and never have looked at the edge. The owner's words are quoted because they are what fixes the obligation: "the model does NOT know everything, and what it does not know it has to research in depth"; "it has to propose handling for the general case, the most complex case, the minor particular casuistics that enrich the solution and the edge cases that arise from the most complex user way of using it that the functional frame makes predictable, listing all of them in all their variants and proposing one resolving framework for all of them"; and "the rating of effort is the model's, the choice is the user's". Measured the same day over the Spanish corpus: the word "casuistics", **zero occurrences**; "edge case" appears in the specification of a pending item, in the evolutionary-corrective path and in both course manuals, always as a field the reader fills in -- "edge cases and exceptions" -- and never as the requirement to enumerate all of them or to bring the framework that resolves them; and of the rules of this annex, none demanded researching in depth before proposing: the closest was `UX-29.4`, which forces saying what is inferred, not finding it out.

**The example that set the bar, and why it is not about aerodynamics.** The owner brought it: a wind tunnel simulator over the Navier-Stokes equations. The general case is the scale model of a Formula 1 car, and there a Reynolds number proportional to the length of the model is enough. The most complex case, to get the maximum efficiency out of the metric, asks for the Reynolds number **of every part**, with its characteristic length. And the edge cases -- that Reynolds and Mach cannot be matched at the same time at scale, the laminar bubble that appears on a small chord and does not exist on the real car, the contact patch of the wheel turning on a moving ground, the wing that deforms and changes the ride height, the bi-stable diffuser where the ascending sweep and the descending one give two truths -- are the ones that separate a toy from a professional instrument. None of them appears if nobody demands it. And none of that is about aerodynamics: the general shape is that a well-chosen general case **covers up** the casuistics the edge reveals, and that the artefact feels finished exactly before it stops being so.

**The coverage level, which is the question the owner added while this was being written.** The limit was missing: an enumeration of variants can grow forever and the method has to tell the casuistics that enrich from the ones that only inflate. The way out is not a criterion of the agent, it is a **question to the owner**, and he brought it: how far the coverage has to go -- a demonstration, a production system or an enterprise one. It is the first question and not the last, because it orders all the others; what the level changes is how much casuistics comes in, never whether the cases get enumerated. It lives in the data layer as `coverage_depth`, with its three values, for the usual reason: it is what a tool has to be able to read without guessing. And it **has no default value**, unlike `communication_depth`: here the method does not choose for the owner, because the coverage level is not a style preference but the scope of what is going to be built, and undeclared is reported as undeclared -- which is not the same as covered.

**The eight faces, and where each one came from.** They are the most of any rule in this annex, and it is not drafting excess: the owner dictated eight distinct obligations and each one has to be switchable on its own, which is what faces exist for. Seven come out of his two messages of that day, one per obligation. The eighth -- `UX-31.8` -- is the sentence he asked to have in front of the owner **before** choosing: that what gets built asks for a certain professional knowledge and that a professional product is very different from a demonstration. It is a face and not an ornament of the prose because it is what makes the choice of `UX-31.7` informed: choosing the scope without that sentence in front is choosing without knowing what is being left out.

**What this rule does not promise, said here and not when it fails.** That the enumeration is complete. No test can look at a list of cases and say whether the one that matters is missing -- if it could look at it, the missing case would already be on the list -- and that is why the rule warns, the owner judges it at the close of the pending item, and it stays outside the percentage of the scoreboard along with everything else only a person can judge. What a machine can demand is the declaration: that the clause is in the prompts of the eight languages, that the three levels it names are exactly the ones the data declares, and that the coverage level is declared or reported as undeclared. The truth of what the declaration says is decided by a person reading, which is the same boundary as D-078, D-087, D-089, D-095 and D-097.

#### The eight faces of UX-31

| id | Face | Statement |
|---|---|---|
| UX-31.1 | The coverage level is asked first | How far the coverage goes is declared by the project -- a demonstration, a production system or an enterprise one, with the name the data declares -- and the method does not invent it: the agent asks for it before enumerating, and undeclared is reported as undeclared and never as covered. What the level changes is how much casuistics comes in, never whether the cases get enumerated. |
| UX-31.2 | The research, with its source | Every case the agent puts on the table says where it came from: what it researched and where it read it. A case with no source cannot be told apart from an invented one, and the owner has nothing with which to judge whether the agent knew or was filling in with its own criterion. |
| UX-31.3 | The four classes of case | What is proposed covers the general case, the most complex case, the minor casuistics that enrich the solution and the edge cases that come out of the most complex use the functional frame makes predictable, enumerated in all their variants. A proposal that covers the general case and says nothing about the edge reads just like a complete one. |
| UX-31.4 | The resolving framework, and not the patch per case | The cases arrive with one framework that resolves all of them, and not with a loose exception per case. A list of patches grows without converging and nobody can say when it is covered; a framework can be argued about, and what does not fit in it shows. |
| UX-31.5 | The rating is the agent's | Every case arrives rated by the agent: its alternatives, its effort and its cost. The owner does not have to estimate what the agent can estimate, and a list with no cost beside it forces a blind choice. |
| UX-31.6 | The case the agent did not see | The proposal asks outright whether there is a case the owner would add and the agent did not see. The list was written by whoever does not know yet, which is the reason of `UX-29.1` applied here: to the coverage, and not to the form of the question. |
| UX-31.7 | The choice of scope is the owner's, and it is written down | Which case stays in and which case stays out is chosen by the owner, case by case, and what stays out is written down **as left out** and does not disappear. A case discarded with no record comes back as a surprise, and nobody can say whether anybody thought about it. |
| UX-31.8 | A demonstration is not a professional product | Before choosing, the owner has it written that what gets built asks for a certain professional knowledge and that the difference between a demonstration and a professional product is the cases that are left out. Choosing the scope without that sentence in front is choosing without knowing what is being left. |

## 6. Where it hooks, and what artifacts it produces

The annex does not invent new steps: it hangs from the ones that exist. That avoids duplicating gates and avoids the usual fate of usability lists, which is to be read once.

**Where it goes (D-043).** It is transversal to the four stretches, with the main weight on the Construction Loop (steps 5 to 12), which is where things are decided and built. It is not a step of its own: a numbered step would force the ladder to be renumbered, would alter the step count and would subject the annex to the mandatory translation of the contracts into the eight languages before the construction could pass green, without adding any gate the loop does not already have.

**How it hooks (D-044).** One canonical source, five anchors and two previous entries. The text of the rules lives only here and the prompts cite it; they never copy it. Repeating the rules inside the eight prompts of the loop dilutes them (they compete with the work of each step and the agent obeys them differently each time), drifts them (two copies of the same text drift apart on their own, which is the antipattern step 11 pursues) and does not make them more transversal: what makes a rule transversal is that every block passes through the same gate, not that the rule is written everywhere.

**The only rule that does enter the prompt, and why (D-070).** UX-28 is the written exception to the above, and it is worth saying how it differs from the rest: those are demands on **the system being built**, and the gate measures them over artifacts the project leaves written; UX-28 is a demand on **the conversation in which it gets built**, and the only way for the model to obey it is for it to be in what the model reads. It enters narrowly -- it names the four parts and the parameter, and nothing else -- in a single English wording identical across the eight languages, which is the same rule that already governs every prompt; the full statement still lives once, here. What this exception does **not** authorize is copying any of the others: the argument of D-044 stands whole for everything a gate can look at.

**And since 2026-11-28 there are two of them, and the exception belongs to a class and not to a rule (D-096).** UX-29 enters the prompt by the same argument UX-28 entered by, and it is better said this way than by adding one exception at a time: what the exception covers is not "UX-28" but **the rules about the conversation**, which are the ones no gate can measure on an artifact, because their only place of obedience is what the model reads. The rest stay out, whole: the argument of D-044 holds entire for everything a gate can look at, and this note does not authorise copying any rule about the system into the prompt. Both clauses enter bounded -- each one names its rule and what its rule demands of the form of the question, and nothing else -- and the full statement of both still lives only once, here.

**And since 2026-11-29 they are three (D-099).** UX-31 enters the prompt by the argument of the class, just like the two above: what it demands -- asking the coverage level, researching before proposing, bringing the four classes of case with the framework that resolves them, rating the effort and leaving the choice to the owner -- happens in the conversation in which the scope gets decided, before the artefact a gate could measure exists. The clause enters bounded like the other two -- it names its rule and what its rule demands, and nothing more -- and the full statement still lives once, here.

| Moment | What is added | Why there |
|---|---|---|
| **Previous entry 1** - scope definition | The user glossary, in `docs/GLOSSARY.md` | Without a glossary, UX-01 and UX-24 have nothing to compare against. |
| **Previous entry 2** - scope definition | The list of profiles, in `docs/PROFILES.md` | Without the list, the matrix of B2 is invented in step 5 and everything derived from it is born without foundation. |
| **Anchor 1** - step 5 (the plan) | Every pending item that touches a screen declares three things: which convergence group it belongs to (B1), which profiles have it and which acceptance criteria are per profile ("given profile X, the person can do Y and cannot do Z"). Without that declaration the pending item does not pass the step. | Here the grouping and the profiles are *born*: they are planning decisions, not code ones. It is the highest-yield anchor and the one that does not exist today. |
| **Anchor 2** - step 8 (tests in red) | The matrix becomes a test that is first seen failing: for each profile, what is reachable against its row (UX-11, UX-12, UX-15). | Without this the matrix is a document nobody looks at. |
| **Anchor 3** - step 9 (quality) | The complete CQ catalogue with its adapter and its declared thresholds; `docs/CODE_QUALITY.md` reports per rule, not as a single number. And the matrix as a gate (UX-02, UX-03, UX-08, UX-09, UX-10, UX-16). | It is the only place where the text enters literally as a directive, and it is the gate that runs on every block with a ratchet. |
| **Anchor 4** - step 10 (manual cases) | Each case is run **once per affected profile**, derived from the matrix and not written by hand. A case run with a single profile does not count as run. | The manual cases are the only human verification of the method; if they are not opened per profile, half of B2 is never looked at. |
| **Anchor 5** - step 12 (verification and honest reporting) | The report says what was measured, what stayed on warn and which rule is switched off, with its reason, its author and its review date. | Zero silent damage: a switched-off group cannot be read as fulfilled. |
| User manual | It is organised by the groups of B1 and declares, per group, which profiles enter. | The manual and the menu are named with the same words or the glossary breaks. |
| Close of every block | First-click test (UX-07), screenshot of the real environment (UX-27), the written record of the look (UX-30) and the two end-to-end tests of the matrix. | They are the verifications that cannot be automated. |

**Status (D-049).** The five anchors are wired: the opening prompt of steps 5, 8, 9, 10 and 12 cites this annex in the eight languages, with a single English wording identical in all of them and its local translation alongside. The document is published on the site with the rest of the method in the eight languages, and its two prompts entered `docs/html/api/prompts.json` as contract `anexo-h`: from there `build/prompts.mjs` compares them byte for byte in all eight or the build fails.

Steps 6, 7 and 11 receive at most one line: step 6 already records thresholds and exceptions as decisions (it is the natural place of the declared exception), and step 11 is where the case of the matrix written in four places comes in with blows. They are not given text of their own so as not to dilute them.

The artifacts, all in `docs/`: `CODE_QUALITY.md` (extended), `USABILITY.md` (new, with the result per rule and the declared exceptions), `PROFILE_MATRIX.md` (the specification table, which is at the same time a document and the source of the menu) and `SPEC.md` (new, the specification document, written from that table and updated in the same pending item that moves it).

## 7. Configuration

A single file per project declares layer 2 and layer 3. Example with the proposed form, not with definitive values:

```json
{
  "frontend": "react-vite",
  "real_users": true,
  "communication_depth": "decision_maker",
  "coverage_depth": "production",
  "measured_by": {
    "format": "prettier",
    "lint": "eslint",
    "types": "tsc",
    "complexity": "eslint-complexity",
    "duplication": "jscpd",
    "dead": "knip",
    "coverage": "vitest-coverage",
    "mutation": "stryker",
    "accessibility": "axe-core"
  },
  "tools": {
    "eslint": "9.12.0",
    "vitest": "2.1.3",
    "stryker": "8.6.0"
  },
  "thresholds": {
    "lines_per_file": 300,
    "lines_per_function": 40,
    "paths_per_function": 10,
    "minimum_coverage": 0,
    "mutation_target": 0,
    "end_users_outside_the_organisation": false,
    "acceptable_data_loss_window": "1h",
    "minimum_text_size": 14,
    "minimum_tap_target": 44,
    "screen_sizes": ["360x640", "1440x900"],
    "layout_proportion": "golden_ratio",
    "accepted_licences": ["MIT", "Apache-2.0", "BSD-3-Clause"]
  },
  "switches": {
    "code_quality": true,
    "usability": true
  },
  "switched_off": [
    {
      "rule": "CQ-17",
      "reason": "inherited printable report, without tokens",
      "authorized_by": "owner",
      "review_date": "2027-01-31"
    }
  ]
}
```

**The keys of that file are data layer and they are not translated** (D-051, D-075): English, pure ASCII, with the exact name the data declares -- the top-level ones, those of the switch-off record (`gates/schema.json#project_config`) and the threshold ids (`gates/adapters.json`) -- and **identical in the eight languages**. What goes in the reader's language are the **values** a person writes: the reason for a switch-off, for instance. Written measured on 2026-10-29: until that day the example carried the keys translated -- four different vocabularies across the eight languages and eighty-seven names for twenty-four slots -- and a switch-off written the way the example taught it passed the method's own gate **green**, with the rule off and the four-field record of D-046 never looked at, because the gate reads `switched_off` and the example said `exceptions`. `build/claves_configuracion.mjs` enforces it now.

The nine keys inside `measured_by` are the only **illustrative** ones, and that is a decision and not an oversight: the method **does not cover with what each rule is measured**, which is left to the judgement of whoever measures (owner decision, 2026-10-29). And `end_users_outside_the_organisation` is the threshold of the CQ-18 escalation (D-048, D-076): true and the rule blocks, false and the escalation is **declined and recorded**, undeclared and it is reported as an undeclared threshold -- which is "escalation pending, nobody looked at it" and not the same as having declined it. `real_users` is not used for this: an internal tool can have two hundred real users and none outside the organisation. And `acceptable_data_loss_window` is the threshold of `CQ-22` for the destroy-and-restore drill of step 20 (D-089): it is the period of data loss the owner declares acceptable, and **the owner answers it, not the method and not the agent**. The value in the example is illustrative like every other one above; what is not illustrative is that without that answer the cadence of the backup cannot be contrasted against anything -- one copy an hour, one a day and none at all are equally defensible -- and the gate reports it as an undeclared threshold.

And the last four belong to the two rules of the geometry (D-097). `minimum_text_size`, `minimum_tap_target` and `screen_sizes` are the ones of `CQ-26`: the minimum size of visible text, the minimum size of the area you have to hit, and the screen measures the verification runs on -- which are also its denominator, because a measure that could not be drawn is red and never green. **The owner declares all three and the method invents none of them**: they depend on the medium, on the distance the screen is read from and on who uses it, and undeclared they are reported as an undeclared threshold. `layout_proportion` is different from every one above and it is worth saying so: it is the only value in this list the annex **suggests** instead of asking for -- the golden ratio in the distribution, with the magnitude of each element according to its visual importance -- and it is published **as a suggestion**, which is what the owner decided the day `UX-30` entered. The project may declare another proportion or none, and departing from the suggested one is not a finding.

And `accepted_licences` is the threshold of `CQ-27` (D-101): the list of licences the project accepts for what it drags in. **The owner declares it and the method declares none**, and that is not caution: which licence is acceptable depends on how the product is distributed -- a system that runs on the server of its owner and one handed over for the client to install do not have the same list -- and how it is distributed belongs to the project. The three in the example are illustrative like all the ones above. Undeclared is reported as an undeclared threshold, which says nobody looked at the licences and is not the same as having dragged in nothing from outside the list.

`communication_depth` is the parameter of UX-28 and it takes one of three values -- `beginner`, `decision_maker`, `technical`. If the project does not declare it, the agent uses `decision_maker` and says so: the default is declared, not guessed.

`coverage_depth` is the parameter of UX-31 and it takes one of three -- `demo`, `production`, `enterprise`: how far the coverage of cases has to go. It is the only parameter in this list that **has no default value**, and that is deliberate: `communication_depth` is a style preference and the method can choose for the owner without damage, and the coverage level is the **scope of what is going to be built**, which is not guessed. Undeclared is reported as undeclared and the agent asks for it before enumerating; what the level changes is how much casuistics comes in, never whether the cases get enumerated.

The two zeros are deliberate and they are the part that matters: the minimum coverage is set by the ratchet with what was measured, and the mutation target is set by the owner when the project has users. If they are at zero and nobody declared them, the gate reports it as an undeclared threshold instead of inventing it.

## 8. The two pieces, in the form the method uses

**Code quality.**

> Set up and maintain the code-quality gate for this project, configured for its frontend family. The core rules are the same in every project; what changes is how each one is measured and at which threshold. Install one formatter and one linter with a single shared configuration; enforce size limits per file and per function, complexity per function, duplication, dead code, declared-and-used dependencies, type checking where the language allows it, coverage with a ratchet, and secret scanning. Where the project has real users, add mutation testing scoped to the changed lines and record the score per block. Then extend the gate to the frontend itself: no business rule inside a screen, one typed client for every server call, one home for shared state, no user-visible string outside the translation catalogue, a stable identifier and role on every interactive element, styling only through tokens, and automatic basic accessibility checks. Every rule has a stable id, a severity (blocks, warns, records) and a named verifier. Thresholds and exceptions are declared by the owner in one configuration file; a rule switched off without a written exception is a gate failure, not a decision. Report the result per rule in `docs/CODE_QUALITY.md`, not as a single number.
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

**Usability.**

> Build the usability criteria for this project before writing the first screen, and enforce them where the method already has hooks. Group functionality by what the person came to do, never by the internal module or the data entity: every menu group is named with a user job in the project glossary, every functionality has exactly one canonical home, no functionality is orphaned, and every group is reachable in no more than three steps from the entry screen. Then declare accessibility in one matrix and derive everything from it: each functionality lists the profiles that have it, each functionality has at least one profile, each profile has at least one functionality and its own entry point, the navigation is generated from the matrix instead of written by hand, and every route checks the permission on the server because hiding an entry is not protecting it. Verify the matrix per profile with an end-to-end check that compares what is reachable with the matrix row: neither less nor more. Require the four states on every list (with data, empty, loading, error), a visible working indicator with the option to cancel long operations, an error message that says what happened and what to do without losing entered data, a primary action per screen, confirmation or undo for destructive actions, and a form that keeps what was typed. Run each manual test case once per affected profile, run the first-click check at the close of every block, and require a real screenshot of the test environment on every item that touches a screen. Record the result per rule, with owner-declared exceptions, in `docs/USABILITY.md`, and keep the matrix in `docs/PROFILE_MATRIX.md` as the single source of truth.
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

## 9. What this proposal does not do

- **It does not add a step.** They are transversal rules -- of code quality and of usability --, not a new stage. They hang from the steps that already exist. **How many there are is not written in this prose: the published data declares it** (`heuristics.counts`), which is the only copy that cannot go stale (D-090).
- **It does not invent a score.** A number of "usability 78" does not say what to fix and gets optimised in the wrong direction. It is reported per rule. Section 12 proposes two derived figures, but they are a count of rules with their entry - not a quality or usability grade - and they do not authorise closing anything.
- **It does not replace the owner.** The first-click test, the screenshot and the task test remain human: they are the only instrument that distinguishes "it works" from "it serves".
- **It brings no factory thresholds.** Those of the adapter are a declared starting point; the project that does not declare its own inherits them and it is recorded as such.
- **It does not promise that the gate detects bad grouping.** A machine can verify that there is no duplication and no orphans; if the group is called "Management", a person has to see it.

## 10. The decisions: what is settled and what is missing

### Settled

| # | Decision | Record |
|---|---|---|
| 1 | **Transversal to the Construction Loop, not a step of its own.** The ladder is not renumbered, the step count is not altered and the annex does not inherit the obligation to translate a step contract. | D-043 |
| 2 | **One canonical source with five anchors and two previous entries,** instead of copying the forty-five rules inside the eight prompts of the loop. | D-044 |
| 3 | **Two independent switches** (quality and usability), three states per rule (blocks, warns, switched off), adapter per frontend family, thresholds and exceptions declared by the owner. | D-045 |
| 4 | **Switch discipline:** it lives in the project configuration and not in the prompt; switching off is only valid as a recorded decision with reason, author and review date; the switching off is observable in the report; and the switch is tested by turning it on and off. | D-046 |
| 5 | **Initial severities, fixed rule by rule:** in quality fourteen block (CQ-01 to CQ-06, CQ-08, CQ-11 to CQ-17), CQ-09 blocks where there are real users, and three warn (CQ-07, CQ-10, CQ-18). In usability eleven block (UX-02, UX-03, UX-08 to UX-12, UX-15, UX-16, UX-22, UX-27), UX-06 only records and the rest warn. Neither "everything blocks" - the project does not start - nor "everything warns" - the heuristic is an ornament. | D-048 |
| 6 | **Accessibility starts by warning and escalates to blocking by declaration of the owner** when the product has end users outside the organisation. The default is not invented: the escalation is declared, with the same mechanism as any threshold (D-045). | D-048 |
| 7 | **The form of the question is a rule with an id (UX-28), and it enters the prompts.** The method ordered asking twenty-two times and never said how; the form is four parts in order and a depth level declared by the project. It is the written exception to D-044, narrow and argued in section 6. | D-070 |

### Closed in D-048, and the two corrections it carries

The two questions that were blocking the writing of the prompts are already answered: the first one became row 5 and the second one row 6. But the recommendation that was approved had two errors of fact, and they are written here so that they do not come back:

1. **The counting defect.** Where this annex said "twenty-seven rules" the correct number is **forty-five**: 18 of quality (CQ-01 to CQ-18) and 27 of usability (UX-01 to UX-27). The old figure came from a draft that only counted half. Corrected in sections 6 and 9 and noted in D-048; the text of D-044 is kept as it was written, because a decision is a record and it is not rewritten.
2. **The formatter, the linter, size and complexity are not loosened.** An earlier version of this recommendation sent them to "warns" so as not to block projects with inherited debt. It cannot be: step 9 already blocks them today, and this extension extends it, it does not replace it. Inherited debt is resolved with a declared exception - with reason and review date - or with the ratchet baseline, not by lowering the severity of the rule.

**And since 2026-11-08 they are fifty-three.** CQ-25 entered with D-095 and the count moved to 25 of quality and 28 of usability; it is the seventh rule with **faces**, and the first one that comes not from a system built with the method but from two breakages of the site where the method is published.

**And since 2026-11-28 they are fifty-four.** UX-29 entered with D-096 and the count moved to 25 of quality and 29 of usability; it is the eighth rule with **faces** -- five of them --, the second of family B6, and the first one that comes neither from a system nor from a breakage but from contrasting the method against a set of rules from outside that the owner brought.

**And since 2026-11-29 they are fifty-seven.** UX-31 entered with D-099 and the count moved to 26 of quality and 31 of usability; it is the eleventh rule with **faces** -- eight, the most of any rule in the annex --, the third of family B6, and the first whose faces the owner dictated one by one in the same conversation in which he asked for the rule.

**And since 2026-11-29, in the second batch of the same day, they are fifty-eight.** CQ-27 entered with D-101 and the count moved to 27 of quality and 31 of usability; it is the twelfth rule with **faces** -- five -- the first of the Licensing family, and the first to enter because of a distance of the method with itself: what this repository already did on its own corpus and did not ask of its readers.

**And since 2026-11-29, in the third batch of the same day, they are sixty.** CQ-28 and CQ-29 entered with D-102 and the count moved to 29 of quality and 31 of usability; they are the first two of the Specification family, CQ-28 is the rule with the most **faces** of Part A -- six -- and CQ-29 is the first one of Part A that stays **outside the percentage** of the dashboard, because what it judges cannot be looked at by any check.

**And since 2026-11-30, in the second lot of the same day, they are sixty-two.** CQ-31 entered with D-109 and the count went to 31 of code quality and 31 of usability; it is the first of the Accepted risk family and the first rule of the method that governs what happens **after** a decision of the owner, instead of what the system has to meet.

**And since 2026-11-30 they are sixty-one.** CQ-30 entered with D-105 and the count went to 30 of code quality and 31 of usability; it is the first of the Correspondence family, the second of Part A that stays **outside the percentage** of the scoreboard, and the first rule of the method that governs not what the system has to meet but **how the agent builds** what another document already declared.

**And since 2026-11-28, in the second batch of the same day, they are fifty-six.** CQ-26 and UX-30 entered with D-097 and the count moved to 26 of quality and 30 of usability; they are the ninth and the tenth rule with **faces** -- four each --, the first of the Geometry family, and the first two that enter **as a pair**: a mechanical one that blocks and a declared one that warns, because separating what is measured from what is judged is what made both of them possible.

**And since 2026-11-07 they are fifty-two.** CQ-22, CQ-23 and CQ-24 entered with D-089 and the count moved to 24 of quality and 28 of usability; they are the fourth, the fifth and the sixth rule with **faces**, and in the same change CQ-21 received its fourth face, which is the first time a published rule gains a face after having entered.

**And since 2026-11-03 they are forty-nine.** CQ-21 entered with D-087 and the count moved to 21 of quality and 28 of usability; it is the third rule with **faces** and the first one that enters with the limit of what it can verify written in its own section.

**And since 2026-11-01 they are forty-eight.** CQ-19 and CQ-20 entered with D-078 and the count moved to 20 of quality and 28 of usability; they are the first two rules with **faces**, which is the shape section 2 describes.

**And since 2026-10-27 they are forty-six.** UX-28 entered with D-070 and the count moved to 18 of quality and 28 of usability. The note above is kept exactly as it was written -- it says which number was correct the day the counting defect was corrected -- because a correction is also a record; what a new rule changes is the count, not the history of the count.

And a declared limitation, because it is the only one of its class: **CQ-12 and CQ-14 block with a human red.** No tool proves that a screen does not decide business rules. They are verified at the close of the pending item, with the manual case in front and the same criterion as UX-22 and UX-27; if the project cannot sustain that close, they go down to WARNS by recorded decision. A rule that blocks and that nobody verifies is worse than a rule that warns.

### Calendar, not decision

**The translation.** Done: the annex exists in the eight languages and its two prompts are part of the prompts API, byte-identical in English across the eight versions (D-043 requires it and `build/prompts.mjs` enforces it). The Spanish text remains the canonical one: if a translation and the Spanish text ever disagree, the Spanish one wins and the translation is fixed in the same change.

## 11. How it is verified that the gate watches

A heuristic that changes nothing when it is turned on or off is not a gate, it is decoration. The acceptance test of the implementation (PND-002) is a fixture project with deliberate violations of each family:

| Scenario | Required result |
|---|---|
| Quality on, with a violation | Red, naming the rule and the file where the violation is. |
| Quality off **with a record** | Green, and the report **says** that it is off, since when and who authorised it. |
| Quality off **without a record** | Red. Switching off without a written reason is a failure, not an absence of rule. |
| Usability on, with a profile that reaches too much | Red on UX-12, with the profile and the functionality named. |
| Usability on, with a functionality without a row in the matrix | Red on UX-08 at the close of the pending item (UX-16). |
| Both groups off | Green in both, with the two switching-off lines in the report. |
| A violation is planted of a rule that **warns** | Green, and a pending item opens that names the rule and the file: warning is not approving. |
| A violation is planted of a rule that **blocks** | Red, with rule, file and remedy named. And there is no dashboard: the average does not close blocks. |
| Dashboard: a rule is switched off **with a record** | Compliance may go up, but the **gate coverage goes down** and the figure is published with the entry that explains it. With a single figure this scenario would go unnoticed; it is the proof that the two figures exist for a reason (D-047). |
| Dashboard: two runs with different regulations | Both figures are shown with their fingerprint (catalogue version, active and switched-off rules, adapter, tool versions) and **they are not plotted as a continuous series**: they are two different yards and saying so is part of the result. |
| Dashboard: invalid regulation (rule switched off without a record) | It emits no figures. The output is red, not a dashboard with an asterisk. |
| Dashboard: high compliance with a rule that blocks in red | The block **does not close**. The dashboard averages; the green is decided by each rule, one by one. |
| Dashboard: the percentage improves by touching only the automatic part | The percentage goes up and the human verification line does not move; it is reported separately and the report does not add the two things into a single number. |

What is looked at is not only the colour: it is looked at that the two switching-off lines **exist** in the report. A green result without that line is the only failure this test cannot detect on its own by colour, and that is why it is verified by reading the output.

## 12. The compliance dashboard (DECIDED: two figures, D-047)

**Status.** Decided on 2026-10-22 in D-047: the dashboard goes with two figures, with the fingerprint of the regulation, with a ratchet, with the human part outside the percentage and with the entry mandatory. It does not authorise closing blocks. What follows is the specification that the implementation (PND-002) has to comply with.

**What it is.** A deterministic derivative of the per-rule result that the gate already emitted. It measures nothing new and judges nothing new: it counts. If the dashboard could change the verdict of a rule there would be two sources of truth for the same thing, which is exactly what the annex fights in UX-10 (navigation is derived from the matrix) and in CQ-14 (a single place for state).

**What it is not.** It is not an acceptance criterion. No figure authorises closing a block: the green or the red is decided by each rule that blocks, one by one. The dashboard describes the trend and points at what to look at. If it starts being used as a closing threshold, it stops serving, because the shortest path to raise a number is to switch rules off.

**Two figures, never one.**

| Figure | Formula | What it measures | How it moves |
|---|---|---|---|
| **Compliance** | rules that pass / active rules | how clean what is being looked at is | goes up when it is fixed |
| **Gate coverage** | active rules / rules declared in the catalogue | how much of the annex is really watching | goes down when a rule is switched off |

The reason there are two: switching a rule off **raises** compliance and **lowers** coverage. With a single figure switching off is free and the dashboard rewards blindness. With two figures that move in opposite directions, the shortcut disappears: to show a better dashboard the code has to be fixed, not the rules switched off. And coverage cannot be raised without measuring.

**The fingerprint of the regulation.** Every record keeps with which yard it was calculated: catalogue version, active and switched-off rules, frontend adapter and tool versions. Without that, an 82 from yesterday and a 91 from today are not the same measurement even if they are written the same: they are two different regulations and the series is false. Two figures without a fingerprint produce an illusion of progress, which is worse than having no dashboard. If the fingerprint changes, the record is marked as **not comparable** or the history is recalculated with the current yard; it is never plotted together without saying so.

**Ratchet.** Compliance does not go down from one block to the next without a recorded decision that explains it. It is the same mechanism that test coverage already has in CQ-08: today's number is tomorrow's floor. Going down is not forbidden; going down without a record is.

**What does not enter the count.** What only a person can judge - the first-click test (UX-07), the task test (UX-06), the screenshot (UX-27), the written record of the look (UX-30), the form of the question (UX-28 and UX-29), the coverage of what is proposed (UX-31), the coverage of the specification (CQ-29), the correspondence between what was built and what was declared (CQ-30) and all the manual cases - is recorded as passed or failed, per block, with name and date, and is reported separately as human verification coverage. It does not enter the compliance percentage. If they are mixed, the result is a number that is sixty per cent measurement and forty per cent opinion, and nobody can say which is which. That is why section 9 still holds: the dashboard does not invent a usability grade, it counts rules.

**How it is falsified.** It extends the acceptance test of section 11:

| Scenario | Required result |
|---|---|
| A violation is planted of a rule that blocks | Compliance goes down by exactly one rule out of the active ones, and the red appears with the rule named. |
| A rule is switched off with a record | Compliance may go up; coverage goes down by one rule out of the declared ones; the report names the rule, the reason and the review date. |
| It is switched off without a record | Red, and no dashboard is emitted: an invalid regulation produces no figures. |
| Same tree and same configuration, two runs | The same figure, identical. |
| The configuration changes between two blocks | Both records are marked as not comparable, or the history is recalculated with the current yard. |
| The dashboard is used as a closing criterion | Misuse, not a valid scenario: the green is decided by the rule, not by the average. |

**Where it appears.** In the honest report of step 12 (anchor 5), and in this order: first the binary verdict of the gate, then the two figures, then what is switched off and until when, then the movement against the previous block with its named cause. Always with the entry: *it went down four points: CQ-15, three strings outside the catalogue on the charging screen*. A figure without an entry is noise; the entry is what makes it actionable for an owner who does not read code.

**Declared risk.** The dashboard is going to be read by the owner, who does not read code, and that is why they will want it to go up. The number becomes the objective, and the objective displaces the purpose. The defences are the ones above, and there are five: two figures that contradict each other when switching off, the fingerprint that prevents comparing different yards, the ratchet that does not allow going down without a record, the human part outside the percentage and the mandatory entry, with the gate that is not negotiated by average. If any of the five falls, the dashboard is switched off: a dashboard badly used does more damage than not having one.

## 13. Record

Every decision of this annex stays in `docs/DECISIONES.md` with date, author, textual quote and impact files: D-043 (form), D-044 (mechanism), D-045 (switches), D-046 (switch discipline), D-047 (the dashboard with two figures) and D-048 (initial severities and the weight of accessibility). The implementation and its acceptance criteria live in PND-002; the translation and the indexing, in PND-003.

No decision is left open: the form (D-043 and D-044), the switches (D-045 and D-046), the dashboard (D-047) and the initial severities with the weight of accessibility (D-048) are decided. The text travels in the eight languages and is part of the prompts API, which closes the only item that was left on the calendar.
