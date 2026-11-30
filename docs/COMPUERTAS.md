# The gates, as data

**This document is generated.** It comes out of `gates/` with `node build/gates_doc.mjs`, and the
build fails when what is on disk does not match the data. Do not edit it: fix the source.

**It is written in English on purpose** (decision D-051). It is tool documentation, it is not part
of the translated corpus of the method, and whatever is not translated is published in the
canonical language of the profession. Translating for the comprehension of an end user is the job
of the consumer tool, not of this document.

Catalog version: **2026.10.22** - schema **2**
- content fingerprint `ab4d4564a6be7154...` - published at `docs/html/api/gates.json`.

## What this is, and why it lives here

The mechanical definition of the gates of the method -- which artifact has to exist at each step,
what it has to say, and with which strategy it is verified -- used to live compiled inside the tool
that enforces it. Which meant it changed when the tool shipped a version, not when the method
decided. Since decision D-050 the method owns the definition and publishes it as data, exactly as
it already publishes the prompts, and the tool consumes it.

## The version: what a project freezes

What a project pins, and what it costs to change it. A project pins ONE catalog_version the day it starts and keeps it until the end. That is not convenience: raising the version in the middle of a project is a REGRESSION of the completeness state, because a version that adds a requirement to a step already closed reopens that step, and what was green yesterday is not green today. Raising it is allowed and it is the owner decision, written with its date in the project decision record; what is not allowed is raising it in silence, or discovering mid-project that the gate is measuring against a definition nobody chose.

For that to be possible, what is published has to be identifiable and stable:

- **`catalog_version`** (`2026.10.22`): declared by hand by the method. It is what a project freezes, and
  what has to read back the same two years from now.
- **`content_hash`** (`sha256`): computed by the build over the enforceable content, with the keys sorted
  and without the publication metadata. The consumer **recomputes it and compares**: if it only read
  it, a frozen copy edited by hand or truncated by a merge would be undetectable.
- **`git_commit`**: informative, and no comparison looks at it. The identifier a build can know about
  itself is always the one of the change *before* the change that contains it, because it is computed
  before saving; it is useless as the identity of what is published.

Covered by the fingerprint: `schema_version`, `catalog_version`, `languages`, `evaluators`, `evaluator_semantics`, `compatibility`, `tramos`, `steps`, `stations`, `loop_entry`, `heuristics`, `adapters`, `project_config`, `counts`, `what`, `pinning`.
Left out: `generated_at`, `git_commit`, `git_commit_note`, `source`, `license`, `content_hash`.
Nothing in between: Every key of the published payload is either covered or excluded, and the validator checks it. A requirement-bearing key left out of both would travel without protection: a frozen copy could be altered there and the recomputed hash would still match.

When the version moves: Any change to a key listed in hash_covers raises catalog_version, even when no requirement changed: the content hash moves with it, and two different contents published under one declared version would make a freeze unreadable. A regeneration that only rewrites generated_at or git_commit changes nothing covered, so it leaves the version alone. Amended on 2026-11-29 (D-103): what a change to a covered key raises is the version the next PUBLICATION will carry, and not one version per edit. If the declared version has not been served yet, a change updates THAT version -- its entry, its recorded hash and its narrative -- instead of declaring a new one, because a version nobody was served is not a contract with anybody, and declaring one per edit loses the content of every intermediate version the moment the next edit overwrites it. Measured on 2026-11-29: eleven versions across three resources, declared over five lots on a working tree, none of them served and none of them recoverable (PND-142).

The ledger: gates/catalog.json#changelog records, for each catalog_version, the content hash it produced. The build refuses to publish when the hash of the current content is not the one recorded for the current version: that is what forces the bump instead of trusting it. The ledger is append-only and a hash already recorded is never edited, for the same reason the base is not edited. It is not part of the published payload, so recording a new entry cannot change the hash it records. Amended on 2026-11-29 (D-103): one entry per PUBLISHED version. An entry whose version was never served folds into the entry of the publication that follows it, keeping its narrative under the decision that wrote it, and its version number goes back to being free. What is never edited is the hash of a version that WAS served: that is what D-053 froze, it is what a project that pinned that version contrasts against, and the amendment makes it precise instead of relaxing it.

- **2026.10.1** (2026-10-23, D-050) -- `8f9aa195001e2a00...`
- **2026.10.2** (2026-10-23, D-053) -- `3bd03ac3bf79a600...`
- **2026.10.3** (2026-10-24, D-055) -- `0f3c1b472f922428...`
- **2026.10.4** (2026-10-26, D-061) -- `ad88adccfcbfff7d...`
- **2026.10.5** (2026-10-27, D-065) -- `6fc83add4a1245d3...`
- **2026.10.6** (2026-10-27, D-067) -- `649f10179cc1a4ef...`
- **2026.10.7** (2026-10-27, D-068) -- `7575673f723e498c...`
- **2026.10.8** (2026-10-27, D-070) -- `54b57e7871914e28...`
- **2026.10.9** (2026-10-27, D-071) -- `a4f6c78fa040f72e...`
- **2026.10.10** (2026-10-27, D-073) -- `280d8745797b66f2...`
- **2026.10.11** (2026-10-29, D-076) -- `c17a09557a5f216b...`
- **2026.10.12** (2026-11-01, D-078) -- `91f3ec00a638322f...`
- **2026.10.13** (2026-11-02, D-079, D-080) -- `b719312dc8eaca97...`
- **2026.10.14** (2026-11-02, D-081, D-082) -- `f11bfce27e8d82b4...`
- **2026.10.15** (2026-11-02, D-083, D-084) -- `e1b415a8a01ff391...`
- **2026.10.16** (2026-11-03, D-087) -- `a3fc6b7b81e780f4...`
- **2026.10.17** (2026-11-07, D-089) -- `c8aacd1f4e360435...`
- **2026.10.18** (2026-11-08, D-095) -- `3efa805d932c73ca...`
- **2026.10.19** (2026-11-28, D-096) -- `fee1b5793ccb7af3...`
- **2026.10.20** (2026-11-28, D-097) -- `7fe36295cc3a0864...`
- **2026.10.21** (2026-11-30, D-098, D-099, D-100, D-101, D-102, D-103, D-105, D-078) -- `3def826224358b07...`
- **2026.10.22** (2026-11-30, D-109, D-110) -- `ab4d4564a6be7154...`

## Pinning: what a tool that freezes the method owes

The pair a project freezes: `catalog_version`, `content_hash`.

- **It records**: A tool that pins records, in whatever it writes for the project, the catalog_version it pinned and the content_hash that version declares. Those two, by those names.
- **It contrasts**: It contrasts that pair against the version ledger: an append-only record of (declared version -> content hash) that lives in the method repository and not on the host that served this file, so the pair can be checked against a second source. Its address is published per resource by the index of this data interface, under resources[].version_ledger: url is the page a person reads and fetch_url is the same file as JSON, which is the one a tool downloads. Read both from the index; do not derive one from the other and do not hardcode either, because a derived address is an invented address. Written this way on 2026-10-27: the first wording of this clause pointed the consumer at a key of the sources that no published payload carries, and the index declared only the human page, so the one consumer that implemented the obligation had to guess the address it downloads (PND-056).
- **On a mismatch**: Red, and it says which of the two moved: the content under a declared version, or the version under one content. Never green, and never a silent re-pin to whatever the host is serving today.
- **Forbidden**: Pinning to an internal compiled identity that the method cannot name. It looks like pinning and it is not: nobody outside the tool can audit it, and the differential against a published version cannot be computed, so the project cannot be told what an upgrade would reopen.
- Why it is written: Measured on 2026-10-27: a consumer that already pinned, and pinned correctly in its own terms, pinned to an identity of its own that is not a catalog_version and appears in no ledger. The data said what to freeze and never said what to freeze it BY.

**Raising the version.** Who decides: `owner`.

- Before deciding: Compute the differential and show it: which requirements enter between the pinned version and the candidate, and which steps they anchor. A project is told what an upgrade reopens before it is raised, not after.
- How the differential is computed: Every entry the method added after the freeze declares since_version. An entry with no since_schema comes from the frozen base and is present in every published version. So the differential between a pinned version X and a candidate Y is every entry whose since_version is greater than X and not greater than Y; it needs no network beyond the two files.
- What a newly required evaluator means: An installation that cannot measure a required evaluator reports declared and not measured, and the step does not advance (see compatibility). That is the mechanism by which an upgrade stops a project, and it is the intended behaviour, not a defect.
- Every covered key has existed since **2026.10.1**. Every top-level key the fingerprint covers has existed since the first version the method published, so no consumer can hold a pinned version that is missing one of them. A key added later records its arrival in the ledger entry of its version.

**A prior version.** The canonical URL serves `current_only`,
and every published version also has an address of its own: `<canonical base>/<resource folder>/<version>.json -- one folder per resource, because each resource declares its own version line and a folder named after one version would be naming the other resource's content with it.`.

- The address that returns THIS version and only this version, for as long as the method publishes. The canonical URL keeps serving whatever is current, so a tool that points at it is updated in silence and the hash moves under its feet. A project that pinned a version re-reads that exact version here, by address, instead of having to keep a copy of its own and instead of searching a repository history.
- Where it is declared: Declared, never derived, and NOT in this file: the index of this data interface declares per resource the base, the address of the current version and the full list of versions that have one, under resources[].immutable. This file declares only its own path relative to that base, in immutable_path. The reason it stops there is measured and not stylistic: the data layer of this method names no tool, no protocol and no host (see the neutrality claim the method publishes with the command that counts the occurrences), and an absolute address carries the host name. A derived address is an invented address (D-069), so the absolute one is declared -- in the one file whose job is to be a directory.
- This version lives at `gates/2026.10.22.json` under the canonical base, and the first version with an address is **2026.10.1**.
- No purge: Versions are never removed. An immutable address that disappears one day is worse than never having published it, because it breaks exactly whoever trusted the promise. The growth is about 165 KB per version, which is not a problem worth solving.
- Which versions have an address: Every version that was SERVED, and the ledger is what makes that a complete promise: it records one entry per published version, so every entry has its address and no address is owed for something that never existed outside a working tree. A version declared and never served has no address and no entry of its own -- it folds into the publication that follows it, which keeps its narrative under the decision that wrote it -- and the address of the version being prepared is written from the very file that is about to be published, so it exists from the moment the version does. Written this way on 2026-11-29 (D-103): the first wording owed an address to every DECLARED version, and a version that an edit overwrote on a working tree before anybody was ever served it cannot have one, so the norm demanded what nobody could deliver and the verifier of the addresses was red for something that was not a defect of what is published. Eleven versions across three resources were in that state the day this was written, and they fold into one published version each (PND-142).
- What the address promises: The covered payload of THAT version, not the bytes, and not more than that version's own hash covered. The keys a hash excludes are publication metadata and a regeneration can move them, so promising the bytes would be promising something the first regeneration breaks; recompute the hash and compare, which is what a consumer does anyway. And the scope is per version, measured, because the coverage grew: for this catalogue the versions from 2026.10.1 to 2026.10.5 do not cover `what` and `counts`, which 2026.10.6 closed, so for one of those versions an address can only promise what that version could prove. That is a property of a hash already published, which is never edited, and not something a later version can repair backwards.
- Not guaranteed: Byte identity is not promised, only the covered content, for the reason above. And an address on this host is not a substitute for the ledger: if this host is compromised, both the file and its hash can be rewritten together, so the pair (version -> hash) is still checked against the ledger, which lives elsewhere.
- The canonical URL serves the current version only. The content of a prior version is in the method repository: the ledger gives the pair (version -> content hash) and the published file is committed there, so searching that history for a recorded hash finds the commit that published that version.

## The language of each text

Which language each human-readable text of this file is in. It is declared mechanically because the file is bilingual: reading `data` as a single language would make a consumer show Spanish to an English reader.

- Declared: `languages.data` = `mixed`, default `en`.
- Spanish scope: `tramos`, `steps`, `stations`, `loop_entry`, told apart by `since_schema`.
- Rule: Inside the keys listed in `spanish_scope`, a text is Spanish when neither its own node nor any enclosing node declares `since_schema` >= 2: it comes from the frozen base, and the base is not edited. A node with `since_schema` >= 2 is new, and its text is English. Every text outside `spanish_scope` is English.
- Readable text fields: `title`, `summary`, `verify`, `label`, `text`, `note`.
- Ids, step and station keys, evaluator names, enum values, file paths and the regular expressions of must_contain / should_contain are not prose and carry no language. The regular expressions are deliberately bilingual, so that a gate matches a document written in either language.
- The method checks this declaration on every build: every text the rule calls Spanish has to appear literally in gates/baseline.json, and no text the rule calls English may read as Spanish. If the declaration stops being true, nothing is published.
- **For a consumer:** Do not print these texts to an end user. Read the stable `id` -- an opaque key that is never translated -- and take the text from your own catalogue. That holds for the English texts too: this file is the definition of the gates, not a translated user interface.

## What an installation cannot measure

- Unknown evaluator, **required**: The installation does NOT report green. It reports "declared, not measured by this installation", naming the evaluator, and the step does not advance.
- Unknown evaluator, not required: A warning: it names it and the step may advance.
- Forbidden: Approximating with the closest evaluator, or ignoring the block. Zero silent damage.

## The evaluator vocabulary

An evaluator is the strategy a tool uses to decide whether a step is fulfilled. The vocabulary is
closed and **only grows**: none is removed, none is renamed and none changes meaning, exactly like
a stable error code.

| evaluator | since schema | what it checks |
|---|---|---|
| `artifacts` | 1 | Every declared artifact exists, passes its min_bytes, satisfies each must_contain and, if it is a glob, the newest one is within its fresh_days. A should_contain that does not appear leaves a warning, not a red. |
| `sizing` | 1 | The artifacts, plus an admissible sizing record: volumetry, retention per data class and hardware envelope, all declared by the owner. |
| `ci` | 1 | The artifacts, plus a continuous integration definition that exists in the repository. |
| `pendings_spec` | 1 | The artifacts, plus every open pending item carrying its full specification (acceptance criteria and how it is verified). An empty plan is red, not green. |
| `receipts` | 1 | The artifacts, plus evidence receipts including at least one proven red and one green. No receipt, no step. |
| `reports` | 1 | The artifacts, plus every closed pending item having its honest report (verified / believed / blind spot). No closure yet is red, not green. |
| `meters` | 1 | A meter exists in the repository and the meter has a test of its own. |
| `owner` | 1 | Nothing mechanical: the owner verifies it and signs it. No step of the catalogue chooses it today; the state exists for a step that leaves no machine check at all, and that is why the name is published anyway. |
| `heuristics` | 2 | The Annex H rule catalogue is declared and active per group; every active rule has an instrument, a severity and a checker; every switched-off rule has its record with reason, author and review date (switched off without a record is red, not the absence of a rule); every undeclared threshold is reported as undeclared instead of invented; and the report emits the two figures with the ruleset fingerprint. A switched-off group is never read as fulfilled. |
| `profile_matrix` | 2 | The functionality-by-profile matrix exists and is consistent: every functionality has at least one profile, every profile has at least one functionality and its entry point, and navigation is derived from the matrix rather than hand-written. And for every profile, the end-to-end test compares what is reachable against its row: neither less nor more. |
| `manual_cases_per_profile` | 2 | Every manual test case was run once per affected profile, derived from the matrix. A case run with a single profile does not count as executed. |
| `pendings_profiles` | 2 | Every pending item that touches a screen declares its functional convergence group, the profiles that have it and one acceptance criterion per profile. Without that declaration the pending item does not pass the step. |

## The ladder: twenty-four steps

The titles, summaries and completeness questions of the base are reproduced in the Spanish of the
method, which is the language they were frozen in: the base is not edited (D-051). Whatever the
method declares from now on is in English, and it is marked as new.

### I. Arranque

| # | step | form | demand | evaluators | inputs | artifacts | checks |
|---|---|---|---|---|---|---|---|
| 0 | Este proyecto se puede encarar asi? (elegibilidad) | conversation | always | `artifacts` | 1 | 1 | 3 |
| 1 | El contrato de convivencia | one_shot | always | `artifacts` | 2 | 1 | 3 |
| 2 | La definicion del proyecto, el arbol semantico y la lectura obligatoria | conversation | always | `artifacts` | 2 | 5 | 5 |
| 3 | Dimensionar antes de disenar la arquitectura | conversation | always | `sizing` | 3 | 2 | 8 |
| 4 | El esqueleto con sus compuertas | one_shot | always | `ci` | 3 | 2 | 6 |

### II. Bucle de construccion

| # | step | form | demand | evaluators | inputs | artifacts | checks |
|---|---|---|---|---|---|---|---|
| 5 | El plan son los pendientes | routine | always | `pendings_spec`, `pendings_profiles` (new) | 2 | 3 | 8 |
| 6 | Las decisiones se escriben junto al codigo | conversation | always | `artifacts` | 1 | 2 | 3 |
| 7 | Medir antes de construir, con un instrumento que tambien se verifica | one_shot | proportional | `meters` | 0 | 0 | 3 |
| 8 | Tests como candados, probados en rojo | routine | always | `receipts`, `profile_matrix` (new) | 2 | 1 | 8 |
| 9 | Calidad del codigo verificada por maquina, con compuerta | routine | minimum | `ci`, `heuristics` (new) | 1 | 9 | 11 |
| 10 | Los casos de prueba manual se escriben con la funcionalidad y los ejecutan personas | routine | always | `artifacts`, `manual_cases_per_profile` (new) | 2 | 4 | 8 |
| 11 | Simetria entre productor y consumidor, y el registro de anti-patrones | routine | minimum | `artifacts` | 1 | 4 | 5 |
| 12 | Verificacion honesta y reporte proporcional | routine | always | `reports`, `heuristics` (new) | 1 | 4 | 7 |

### III. Salida a produccion

| # | step | form | demand | evaluators | inputs | artifacts | checks |
|---|---|---|---|---|---|---|---|
| 13 | La auditoria periodica como insumo del plan | one_shot | minimum | `artifacts` | 2 | 9 | 11 |
| 14 | Fail-closed, candados y cero dano silencioso | conversation | minimum | `artifacts` | 2 | 2 | 6 |
| 15 | Integracion continua, entornos, secretos y despliegue como parte del producto | one_shot | minimum | `ci` | 1 | 2 | 4 |
| 16 | Observabilidad y trazabilidad totales, con nivel configurable | one_shot | minimum | `artifacts` | 2 | 1 | 3 |
| 17 | Optimizacion de la capa de persistencia, medida antes y despues | one_shot | proportional | `artifacts` | 2 | 1 | 2 |
| 18 | Escaneo y solucion de vulnerabilidades, en la cadena y con calendario | one_shot | minimum | `ci` | 2 | 2 | 4 |
| 19 | Pruebas de rendimiento en volumen y punto de ruptura | one_shot | proportional | `artifacts` | 2 | 3 | 5 |
| 20 | Documentacion viva y manuales que una persona puede seguir sin IA | routine | minimum | `artifacts` | 3 | 5 | 5 |

### IV. Operacion

| # | step | form | demand | evaluators | inputs | artifacts | checks |
|---|---|---|---|---|---|---|---|
| 21 | Monitoreo de recursos, funciones y consultas fuera de rango, con reporte ciclico | routine | minimum | `artifacts` | 2 | 2 | 2 |
| 22 | Monitoreo de errores y reporte ciclico: ningun error sin pendiente | routine | always | `artifacts` | 2 | 3 | 3 |
| 23 | El agente adentro del sistema, y la retrospectiva con numero | conversation | minimum | `artifacts` | 2 | 5 | 6 |

### What each step demands, in detail

**0 - Este proyecto se puede encarar asi? (elegibilidad)** (`u00-elegibilidad`, prompt `peldano-00`)

> Decidir, con criterios excluyentes y ponderados, si el proyecto se puede construir con el metodo.

Inputs the owner has ready before the first prompt:
- `docs/INITIAL_SURVEY.md` -- relevamiento inicial escrito por el dueno

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/ELIGIBILITY.md` -- veredicto de elegibilidad; has to say: `eligib|elegib`

Completeness check, without reading code:
- Hay un veredicto escrito (elegible / no elegible / elegible con proyectos previos)?
- Cada criterio excluyente tiene su verificacion, no una opinion?
- Lo que falta quedo como pendiente, no como suposicion?

**1 - El contrato de convivencia** (`u01-contrato-de-convivencia`, prompt `peldano-01`)

> Las reglas que el agente cumple en cada sesion, escritas antes del codigo.

Inputs the owner has ready before the first prompt:
- `docs/ELIGIBILITY.md`
- `docs/MY_PREFERENCES.md` -- tus preferencias, en una pagina; at least 50 bytes, so that a sketch does not count

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/WORKING_AGREEMENT.md` -- contrato de convivencia; has to say: `evidence|evidencia`

Completeness check, without reading code:
- El contrato dice que ninguna afirmacion de "hecho" vale sin evidencia?
- Dice que el agente pide lo que falta en vez de estimar?
- Esta cargado donde la herramienta lo lee en cada sesion?

**2 - La definicion del proyecto, el arbol semantico y la lectura obligatoria** (`u02-definicion-y-lectura`, prompt `peldano-02`)

> Que es el sistema, para quien, con que casos de uso, y que se lee en cada sesion.

Inputs the owner has ready before the first prompt:
- `docs/INITIAL_SURVEY.md`
- `docs/WORKING_AGREEMENT.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `PROJECT.md` -- definicion del proyecto
- `docs/SEMANTIC_TREE.md` -- arbol semantico
- `docs/STATUS.md` -- estado del proyecto; at least 80 bytes, so that a sketch does not count
- `docs/GLOSSARY.md` -- the user glossary, in the words the business uses; at least 80 bytes, so that a sketch does not count; **new in schema 2**
- `docs/PROFILES.md` -- the list of profiles, who each one is and what they come to do; at least 80 bytes, so that a sketch does not count; **new in schema 2**

Completeness check, without reading code:
- PROJECT.md explica el sistema a alguien que no lo conoce?
- El arbol semantico tiene cada caso de uso que vos nombraste?
- Lo inferido esta marcado como inferido?
- Is the user glossary written, with the words people actually use for things? **(new in schema 2, anchor prior_input_1)**
- Is the list of profiles written, saying who each one is and what they come to do? **(new in schema 2, anchor prior_input_2)**

**3 - Dimensionar antes de disenar la arquitectura** (`u03-dimensionar`, prompt `peldano-03`)

> Volumetria, retencion, concurrencia y envoltura de hardware antes de elegir la persistencia.

Inputs the owner has ready before the first prompt:
- `docs/VOLUME_SURVEY.md` -- relevamiento de volumen; at least 80 bytes, so that a sketch does not count
- `PROJECT.md`
- `docs/SEMANTIC_TREE.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/SIZING.md` -- dimensionamiento escrito
- `docs/ARCHITECTURE.md` -- the shape of the system, chosen against the numbers; at least 80 bytes, so that a sketch does not count; **new in schema 2**

Completeness check, without reading code:
- Cada numero tiene su fuente (vos, el negocio, medido), no una estimacion del agente?
- La persistencia elegida tiene su envoltura de validez escrita?
- El registro de dimensionamiento esta admisible?
- Does the record of the shape of the system exist, and does every axis of it name the magnitude that forces that choice? An axis chosen with no magnitude beside it is a preference, and the step measured the magnitudes so that it would not be one. **(new in schema 2, D-098)**
- Is the cost of migrating to the other options written, axis by axis? The decision is not only which shape, but how much being wrong about it costs. **(new in schema 2, D-098)**
- Is there anything written outside the fixed axes, particular to this system? A set of axes covers what repeats, never what only this system has. **(new in schema 2, D-098)**
- Does the record say what the system does under high demand so as not to saturate its own stack, or state that it does nothing? Stating that it does nothing is an answer; saying nothing is not. **(new in schema 2, D-098)**
- Is every figure this step declared written as an affirmation that will become a ROW of the specification table when it is born at step 5 -- the volumetry, the hardware envelope, the pretended response time -- instead of staying in the prose of this record? An affirmation in prose can be neither counted nor contrasted (CQ-28.1). **(new in schema 2, D-102)**

**4 - El esqueleto con sus compuertas** (`u04-esqueleto`, prompt `peldano-04`)

> Repositorio, integracion continua, entornos y las compuertas que nadie puede saltar.

Inputs the owner has ready before the first prompt:
- `docs/ENVIRONMENTS_SURVEY.md` -- relevamiento de entornos; at least 80 bytes, so that a sketch does not count
- `docs/SIZING.md`
- `docs/ARCHITECTURE.md` -- the shape of the system chosen at step 3, which the skeleton has to hold to; at least 80 bytes, so that a sketch does not count; **new in schema 2**

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/GATES.md` -- las compuertas escritas
- `docs/STATUS.md` -- STATUS con el comando de la bateria; has to say: `test`

Completeness check, without reading code:
- La cadena corre sola en cada push y se pone en rojo cuando corresponde?
- Hay un comando conocido para correr la bateria, anotado en STATUS?
- Las compuertas estan escritas en GATES.md?
- Does the skeleton correspond, axis by axis, to the shape the record of step 3 declared -- one program or several that talk to each other, one persistence or several, the layers it is split into and whether each one is deployed on its own, and with or without the buffer that absorbs the peaks? The agent builds the skeleton and the agent builds the chain, so holding to what was decided is the expectation and not a favour. **(new in schema 2, D-100)**
- Is every deviation from that shape written down where the shape lives, saying what the record declared, what was built instead, why, and whether it is an improvement found while building or a prerequisite that turned out to be impossible? A deviation nobody wrote leaves a record that has stopped being true, and that record is what the steps after this one read. **(new in schema 2, D-100)**
- Was each deviation approved by the owner BEFORE it was built? An approval after the fact is not an approval: it is a notice, and the decision it reports was taken by the agent in place of the owner. **(new in schema 2, D-100)**

**5 - El plan son los pendientes** (`u05-pendientes`, prompt `peldano-05`)

> Cada pendiente lleva su especificacion completa: criterios de aceptacion y como se verifica.

Inputs the owner has ready before the first prompt:
- `docs/blocks/*.md` -- el pedido del bloque, escrito por vos
- `docs/SEMANTIC_TREE.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/PROFILE_MATRIX.md` -- the functionality-by-profile matrix; has to say: `perfil|profile`; **new in schema 2**
- `docs/PROFILE_MATRIX.md` -- every row of the specification table declares its category with the name the data declares (functional or non_functional); has to say: `functional`; **new in schema 2**
- `docs/SPEC.md` -- the specification document, written FROM the specification table; at least 80 bytes, so that a sketch does not count; **new in schema 2**

Completeness check, without reading code:
- Cada pendiente abierto tiene criterios de aceptacion "dado, cuando, entonces"?
- Cada pendiente dice como se verifica sin leer codigo?
- Los pendientes cerrados conservan su especificacion (documentacion del hecho)?
- Does every pending item that touches a screen declare its convergence group, its profiles and one acceptance criterion per profile? **(new in schema 2, anchor 1)**
- Does the path by which the owner authorises a forced close WRITE the field the register declares mandatory for it, or does the project declare which record carries the fact and which field is not it? A forced close counted by reading prose is the count the field came in to avoid (CQ-24.1). **(new in schema 2, D-089)**
- Does every affirmation of what the system has to MEET have its row in the specification table, with its category, and not only the functionalities: the volumetry it holds, the pretended response time, the design conditions of the general case, of the particular cases and of the edge cases, and the pieces to build (CQ-28.1)? **(new in schema 2, D-102)**
- Is the specification document written FROM the table and updated in the same pending item that moved it, with no affirmation that is in one and not in the other (CQ-28.5)? **(new in schema 2, D-102)**
- Before the block closes, did the agent walk what the project declared and say, affirmation by affirmation, which ones reached the table and which stayed in prose, and did the owner judge that list with his name and the date (CQ-29)? **(new in schema 2, D-102)**

**6 - Las decisiones se escriben junto al codigo** (`u06-decisiones`, prompt `peldano-06`)

> Cada decision con dueno, fecha, la frase textual de origen y donde se aplica.

Inputs the owner has ready before the first prompt:
- `docs/WORKING_AGREEMENT.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/DECISIONS.md` -- registro de decisiones
- `docs/ACCEPTED_RISKS.md` -- the register of accepted risks, each one with the mechanism that tells somebody the day the case happens; at least 60 bytes, so that a sketch does not count; **new in schema 2**

Completeness check, without reading code:
- Cada decision tiene quien, cuando y la frase textual?
- El agente pregunta antes de decidir lo que es tuyo?
- Does every accepted risk declare what will tell somebody the day the case happens, and where that is looked at? An acceptance with no mechanism does not close the decision: the owner chose to pay a price, not to be the last to know. **(new in schema 2, D-109)**

**7 - Medir antes de construir, con un instrumento que tambien se verifica** (`u07-medir`, prompt `peldano-07`)

> Un numero que alimenta una decision se mide con un programa que tiene su propio test.

Completeness check, without reading code:
- El medidor esta en el repositorio y tiene su test?
- El numero viene con el comando que lo produce y la fecha?
- Lo aproximado esta marcado como aproximado, con su margen?

**8 - Tests como candados, probados en rojo** (`u08-tests-en-rojo`, prompt `peldano-08`)

> El rojo contra el codigo anterior como recibo, el verde, la regresion y la prueba de punta a punta.

Inputs the owner has ready before the first prompt:
- `docs/WORKING_AGREEMENT.md`
- `docs/STATUS.md` -- has to say: `test`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/WORKING_AGREEMENT.md` -- la rutina del rojo en el contrato; has to say: `red|rojo`

Completeness check, without reading code:
- El rojo es un recibo (comando, version, numeros, codigo de salida) y no un relato?
- La regresion corrio en la misma sesion, con numeros?
- La prueba de pantalla verifica tambien el efecto en el backend?
- Was the matrix seen failing first: for each profile, what is reachable against its row, neither less nor more? **(new in schema 2, anchor 2)**
- For every port this item doubled, is there one run that crosses it to the real other side? A test that instantiates the real adapter against a fake environment went through the adapter and still never saw the event (CQ-21.1). **(new in schema 2, D-087)**
- Is the red of every receipt a FAILED ASSERTION and not an exception -- code that does not compile, a file that does not parse, an environment that did not start? A red that never reached its assertion falsified nothing, because the assertion neither passed nor failed (CQ-21.4). **(new in schema 2, D-089)**
- Did the chain that produced this green run AFTER the last change that affects what it measures, and over the tree that stays? A green that is true and old reads exactly like a current one (CQ-23.1). **(new in schema 2, D-089)**
- Does the row of every affirmation this item covers name the test that covers it AND the red with which that test was seen failing, instead of the green alone (CQ-28.2, CQ-28.3)? **(new in schema 2, D-102)**

**9 - Calidad del codigo verificada por maquina, con compuerta** (`u09-calidad-de-codigo`, prompt `peldano-09`)

> Linter, formateador, limites de tamano y complejidad, duplicacion, codigo muerto, cobertura con trinquete.

Inputs the owner has ready before the first prompt:
- `docs/GATES.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/CODE_QUALITY.md` -- herramientas, limites y valores medidos
- `docs/GATES.md` -- la calidad como compuerta; has to say: `quality|calidad|lint`
- `docs/CODE_QUALITY.md` -- the result per rule, not as a single number; has to say: `CQ-\d\d`; **new in schema 2**
- `docs/USABILITY.md` -- the result per usability rule, with its declared exceptions; has to say: `UX-\d\d`; **new in schema 2**
- `docs/CODE_QUALITY.md` -- the compliance document declares its denominator and who verified: how many criteria apply, how many a program verified, how many a person signed, and the debt with its pending verifier; has to say: `criteria_total.{0,20}\d` and `criteria_verified_by_a_program.{0,20}\d` and `criteria_verified_by_a_person.{0,20}\d` and `verification_debt[\s\S]{0,40}(none|pending_verifier)`; **new in schema 2**
- `docs/CODE_QUALITY.md` -- every criterion declares the instrument that judged it, with the vocabulary the data declares, so that one judged by a person cannot be read as one a program verified; has to say: `verified_by` and `(auto_gate|matrix_query|e2e_per_profile|manual_case)`; **new in schema 2**
- `docs/USABILITY.md` -- the compliance document declares its denominator and who verified: how many criteria apply, how many a program verified, how many a person signed, and the debt with its pending verifier; has to say: `criteria_total.{0,20}\d` and `criteria_verified_by_a_program.{0,20}\d` and `criteria_verified_by_a_person.{0,20}\d` and `verification_debt[\s\S]{0,40}(none|pending_verifier)`; **new in schema 2**
- `docs/USABILITY.md` -- every criterion declares the instrument that judged it, with the vocabulary the data declares, so that one judged by a person cannot be read as one a program verified; has to say: `verified_by` and `(auto_gate|matrix_query|e2e_per_profile|manual_case)`; **new in schema 2**
- `docs/CODE_QUALITY.md` -- every figure this document decides with carries its verdict next to it -- it passes or it does not -- and not only its measured value (CQ-22.1); has to say: `verdict`; **new in schema 2**

Completeness check, without reading code:
- La ultima corrida de la cadena tiene la calidad en verde?
- Una funcion de cien lineas en una rama pone la cadena en rojo?
- La cobertura de hoy es mayor o igual que la del bloque anterior?
- Is the rule catalogue complete, with its frontend adapter and its declared thresholds (and does whatever is undeclared say so)? **(new in schema 2, anchor 3)**
- Does every switched-off rule have its record with reason, author and review date? **(new in schema 2, anchor 3)**
- With real users, is the mutation score measured per block, and did every surviving mutant in new code open a pending item? **(new in schema 2, anchor 3)**
- Does every instrument this step decides with carry its receipt: which set it expected to walk next to how much of it it walked, what it depends on, and what it reports when it could not look (CQ-19)? **(new in schema 2, anchor 3)**
- Take a criterion that reads as met and ask who said so: if its instrument is a manual case, is there a name and a date, instead of a criterion nobody judged reading as one that was verified? **(new in schema 2, D-084)**
- Does criteria_total count the rules nobody has looked at yet, rather than only the ones that were verified? **(new in schema 2, D-084)**
- Is every mutant declared caught backed by a failed assertion, rather than by a red the mutated code produced before the run reached the assertion (CQ-21.4)? **(new in schema 2, D-089)**
- Does the row of every affirmation name the mutant its test caught, so that a green nobody saw in red is not reported as coverage (CQ-28.3)? **(new in schema 2, D-102)**

**10 - Los casos de prueba manual se escriben con la funcionalidad y los ejecutan personas** (`u10-casos-de-prueba-manual`, prompt `peldano-10`)

> Cada pendiente deja su caso de prueba manual; cada fallo humano vuelve como pendiente.

Inputs the owner has ready before the first prompt:
- `PROJECT.md`
- `docs/WORKING_AGREEMENT.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/MANUAL_TESTS.md` -- casos de prueba manual
- `docs/MANUAL_TESTS.md` -- the manual tests separate the cases that are written from the ones a person executed, and the gap travels as a declared debt with its pending verifier; has to say: `cases_written.{0,20}\d` and `cases_executed_by_a_person.{0,20}\d` and `execution_debt[\s\S]{0,40}(none|pending_verifier)`; **new in schema 2**
- `docs/SCREEN_WALKTHROUGH.md` -- the agent walked the screens itself to find defects, with the denominator of how many there are, and that walk is not the execution a person owes; has to say: `screens_total.{0,20}\d` and `screens_walked.{0,20}\d` and `walkthrough_findings.{0,20}\d`; **new in schema 2**
- `docs/MANUAL_TESTS.md` -- a case that failed and whose failure was fixed comes back whole: the file carries the re-run later than the fix, covering every step, and not only the verification of the step that failed; has to say: `rerun_after_a_fix`; **new in schema 2**

Completeness check, without reading code:
- Cada pendiente cerrado tiene su caso de prueba manual, con pasos y resultado esperado?
- Los casos se ejecutaron al cierre del bloque, con fecha y quien?
- Cada fallo abrio un pendiente?
- Was each case run once per affected profile, derived from the matrix? A case run with a single profile does not count. **(new in schema 2, anchor 4)**
- Does cases_executed_by_a_person come from the signed execution tables rather than from the reading of the agent, and does the debt name who owes it and since when? **(new in schema 2, D-082)**
- Does the walk count the screens it could not open inside the total, with their reason, instead of leaving them out of the denominator? **(new in schema 2, D-082)**
- If nobody has signed a single case yet, does the text of the step answer the same thing the gate answers -- that the step does not advance -- instead of leaving the reader to deduce it? **(new in schema 2, D-083)**
- Does every case that failed and was fixed have an execution row LATER than the fix covering all of its steps, instead of closing on the row that failed? A row reports how far the person got: the steps it did not reach neither passed nor failed (CQ-21.3). **(new in schema 2, D-087)**

**11 - Simetria entre productor y consumidor, y el registro de anti-patrones** (`u11-simetria-y-antipatrones`, prompt `peldano-11`)

> Nadie cambia una estructura compartida sin tocar a todos sus consumidores; cada golpe queda escrito.

Inputs the owner has ready before the first prompt:
- `docs/SEMANTIC_TREE.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/PRODUCER_CONSUMER_MAP.md` -- mapa productor-consumidor
- `docs/GOTCHAS.md` -- registro de anti-patrones; at least 50 bytes, so that a sketch does not count
- `docs/PRODUCER_CONSUMER_MAP.md` -- the map carries the ports that were doubled for testing, with its denominator: how many ports have a double, how many of those have a run that crosses them to the real other side, and what that other side is. A port whose crossing run says none is a declared hole and not an absence nobody wrote down; has to say: `ports_with_a_test_double` and `ports_total.{0,20}\d` and `ports_with_a_crossing_run.{0,20}\d` and `crossing_run[\s\S]{0,200}(browser|operating_system|database|network|none)`; **new in schema 2**
- `docs/GOTCHAS.md` -- the anti-pattern register says at which step it was opened and how many of its rows were written looking backwards, so that a stretch with no register is read as not recorded and never as zero incidents (CQ-24.2); has to say: `register_opened_at_step.{0,20}\d` and `rows_written_retroactively.{0,20}\d`; **new in schema 2**

Completeness check, without reading code:
- El mapa nombra cada estructura compartida con sus lectores y escritores?
- Cada golpe de los ultimos bloques esta en GOTCHAS.md con su regla?
- Does every port that was doubled for testing carry the run that crosses it to the real other side, and does that other side name what the port is doubling -- a browser, an operating system, a database, the network -- instead of another double? **(new in schema 2, D-087)**
- Do ports_total and ports_with_a_crossing_run come from the same table they describe, so that a port with no crossing run is visible instead of being left out of the denominator? **(new in schema 2, D-087)**
- Does the register say at which step it was opened, and are the rows that describe earlier steps marked as written retroactively? Steps before the register reporting zero incidents means there was no register, not that nothing happened (CQ-24.2). **(new in schema 2, D-089)**

**12 - Verificacion honesta y reporte proporcional** (`u12-verificacion-honesta`, prompt `peldano-12`)

> Cada reporte separa lo verificado, lo creido y el punto ciego, y ocupa lo que la evidencia da.

Inputs the owner has ready before the first prompt:
- `docs/WORKING_AGREEMENT.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/WORKING_AGREEMENT.md` -- la rutina del reporte honesto; has to say: `verif` and `blind|ciego`
- `docs/WORKING_AGREEMENT.md` -- the routine assigns each finding its destination: product, method or tool; has to say: `findings_by_destination`; **new in schema 2**
- `docs/WORKING_AGREEMENT.md` -- the honest report declares the reach of the manual cases of this closing: how many it touches, how many of those have a signed execution row, and who signed them -- in the report where decisions are made and not only in the file where the case lives; has to say: `cases_touched` and `cases_with_an_execution_row` and `executed_by`; **new in schema 2**
- `docs/WORKING_AGREEMENT.md` -- the honest report declares the provenance of every verdict it cites: that the run is later than the last change affecting what it measures, and where its output lives -- a verdict that travelled inside a response died with it (CQ-23); has to say: `verdict_after_last_change` and `verdict_output_lives_in`; **new in schema 2**

Completeness check, without reading code:
- El ultimo reporte separa verificado / creido / punto ciego?
- Lo verificado tiene su recibo?
- Does the report say what was measured, what was left warning and which rule is switched off, with reason, author and review date? **(new in schema 2, anchor 5)**
- Do the two figures travel with their ruleset fingerprint, and does neither of them close a block? **(new in schema 2, anchor 5)**
- Does every finding that is not about the product carry its destination, and was its pending item opened in the register of that destination? **(new in schema 2, D-080)**
- Does the report say how many manual cases this closing touches, how many of them a person signed and who, with all the letters when the answer is none? A figure somebody has to go and look for stops nobody (CQ-21.2). **(new in schema 2, D-087)**
- For every verdict the report cites: is it later than the last change that affects what it measures, and did its output land somewhere the next turn can read? A verification that can last longer than the turn that launched it is launched with a record (CQ-23.1, CQ-23.2). **(new in schema 2, D-089)**

**13 - La auditoria periodica como insumo del plan** (`u13-auditoria`, prompt `peldano-13`)

> Otra sesion, idealmente otro modelo, revisa todo y sus hallazgos entran al plan como pendientes.

Inputs the owner has ready before the first prompt:
- `docs/SEMANTIC_TREE.md`
- `docs/STATUS.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/AUDIT_*.md` -- auditoria reciente; should say: `^\s*\**\s*auditor\s*\**\s*:` (if not, it warns and does not block); the newest one, less than 60 days old
- `docs/AUDIT_*.md` -- the audit reproduces receipts and declares which model performed it; has to say: `recibo|receipt`; should say: `modelo|model` (if not, it warns and does not block); the newest one, less than 60 days old; **new in schema 2**
- `docs/AUDIT_*.md` -- the audit declares why this auditor and not another one, under its fixed key and with one of its declared values; has to say: `auditor_choice.{0,40}(different_model|same_model_declared|tool_constraint)`; the newest one, less than 60 days old; **new in schema 2**
- `docs/AUDIT_*.md` -- the audit measured the health of the register of the evidence, which is a dimension of it and not optional; has to say: `evidence_register_health`; the newest one, less than 60 days old; **new in schema 2**
- `docs/AUDIT_*.md` -- every finding of the audit carries its destination: product, method or tool; has to say: `findings_by_destination`; the newest one, less than 60 days old; **new in schema 2**
- `docs/AUDIT_*.md` -- the audit declares itself complete under its fixed key, with how many findings it announced and how many it wrote; has to say: `audit_completeness.{0,20}\bcomplete\b` and `findings_announced.{0,20}\d` and `findings_written.{0,20}\d`; the newest one, less than 60 days old; **new in schema 2**
- `docs/AUDIT_*.md` -- the audit carries the grade of every dimension it audited, under its fixed key; has to say: `dimension_grades`; the newest one, less than 60 days old; **new in schema 2**
- `docs/AUDIT_*.md` -- the audit reproduced at least one receipt and wrote its verdict, which a receipt that was only read does not have; has to say: `receipts_reproduced[\s\S]{0,60}(reproduces|does_not_reproduce)`; the newest one, less than 60 days old; **new in schema 2**
- `docs/AUDIT_*.md` -- the audit declares what it did not audit, and nothing left out of it travels without its pending item; has to say: `not_audited[\s\S]{0,40}(none|with_pending)`; the newest one, less than 60 days old; **new in schema 2**

Completeness check, without reading code:
- La auditoria la hizo una sesion distinta de la que construye?
- Cada hallazgo P0 y P1 tiene pendiente?
- Vuelve a correr una muestra de los recibos de rojo?
- Did you literally reproduce two or three receipts of closed pending items (same command, same numbers), rather than just reading them? **(new in schema 2, D-042)**
- Was the audit done, where possible, by a model other than the one that builds? **(new in schema 2, D-042)**
- Does the report declare, under auditor_choice, why this auditor and not another one, and does it say so with those words when a limit of the tool chose it? **(new in schema 2, D-079)**
- Does the health of the register of the evidence come with the command that measured each figure, and does a figure that could not be measured say so instead of reading as zero? **(new in schema 2, D-080)**
- Does every finding carry its destination, and was its pending item opened in the register of that destination? **(new in schema 2, D-080)**
- Do findings_announced and findings_written say the same figure, counted by hand against the findings the report actually wrote? **(new in schema 2, D-081)**
- Does every part the report names as not audited have its pending item open? **(new in schema 2, D-081)**
- Is there at least one receipt with its verdict, with the command and the output, rather than a receipt that was only read? **(new in schema 2, D-081)**

**14 - Fail-closed, candados y cero dano silencioso** (`u14-fail-closed`, prompt `peldano-14`)

> Cada accion con consecuencia real tiene su candado; ante la duda, el sistema se detiene.

Inputs the owner has ready before the first prompt:
- `docs/CONSEQUENTIAL_ACTIONS_SURVEY.md` -- tu lista de acciones con consecuencia; at least 50 bytes, so that a sketch does not count
- `docs/SEMANTIC_TREE.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/LOCKS.md` -- registro de candados
- `docs/THIRD_PARTY_EXECUTION.md` -- the inventory of the third-party code the system EXECUTES -- not the code it imports: install scripts, binaries put on the path, background processes, hooks that run on an event -- with the privilege each one runs with, and a DECISION per entry. An inventory whose entries nobody resolved is the measurement nobody contrasted (CQ-22.4); has to say: `entries_total.{0,20}\d` and `entries_with_a_decision.{0,20}\d` and `privilege` and `runs_as`; **new in schema 2**

Completeness check, without reading code:
- Cada accion de tu lista tiene su candado en LOCKS.md, con el test que lo prueba?
- Ante un dato que falta, el sistema se detiene en vez de inventar?
- Does every verification declare the privilege it ran with, and does the probe that exercises a destructive operation run where its statement cannot land, with the state counted before and after (CQ-20)? **(new in schema 2)**
- Does the inventory cover the third-party code that RUNS and not the code that is imported, and does every entry carry its decision -- accepted, narrowed or rejected, with who and when -- rather than the list merely existing (CQ-22.4)? **(new in schema 2, D-089)**
- Does every entry declare the privilege it runs with, and is there one that runs with more than it needs without a written decision saying why (CQ-20.1)? **(new in schema 2, D-089)**
- Is the inventory verified against WHAT IS SERVED, over the network, and not against the repository: are the pages a reader receives asked for over the network, do the bytes that come back match the ones the repository holds once the declared injections are subtracted, and does the contrast run on a schedule and not only on a commit (CQ-25)? **(new in schema 2, D-095)**

**15 - Integracion continua, entornos, secretos y despliegue como parte del producto** (`u15-ci-entornos-secretos-deploy`, prompt `peldano-15`)

> Despliegue repetible, configuracion afuera del codigo, secretos en su lugar y vuelta atras probada.

Inputs the owner has ready before the first prompt:
- `docs/ENVIRONMENTS_SURVEY.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/DEPLOYMENT.md` -- procedimiento de despliegue y vuelta atras; has to say: `rollback|vuelta atras`
- `docs/DEPLOYMENT.md` -- the migration with an undo or compensation plan of its own; has to say: `migrac|migration` and `deshacer|compensar|undo|compensat`; **new in schema 2**

Completeness check, without reading code:
- El despliegue es un comando, no una lista de pasos a mano?
- La vuelta atras se probo al menos una vez?
- Ningun secreto vive en el repositorio?
- Does every schema or data migration have its own undo or compensation plan? Rolling the code back is not enough. **(new in schema 2, D-042)**

**16 - Observabilidad y trazabilidad totales, con nivel configurable** (`u16-observabilidad-y-trazabilidad`, prompt `peldano-16`)

> Cada accion deja un registro estructurado con su identificador; el nivel se configura sin tocar codigo.

Inputs the owner has ready before the first prompt:
- `docs/SEMANTIC_TREE.md`
- `docs/DEPLOYMENT.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/OBSERVABILITY.md` -- que se registra, donde y con que nivel

Completeness check, without reading code:
- Pediste una traza real de una accion y la leiste de punta a punta?
- El nivel de registro se cambia por configuracion?
- Take ONE real error and follow it: does it leave a structured line that says what it was, with the same trace on both sides? Counting errors is not seeing them -- a counter can count over something the collector could not read (CQ-19.2). **(new in schema 2, D-089)**

**17 - Optimizacion de la capa de persistencia, medida antes y despues** (`u17-persistencia`, prompt `peldano-17`)

> Indices, fin de los bucles N+1, presupuestos de consultas por camino; todo con numero antes y despues.

Inputs the owner has ready before the first prompt:
- `docs/SIZING.md`
- `docs/VOLUME_SURVEY.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/PERSISTENCE.md` -- medicion antes y despues

Completeness check, without reading code:
- Cada cambio tiene su numero de antes y de despues?
- Hay un presupuesto de consultas por camino, con test?

**18 - Escaneo y solucion de vulnerabilidades, en la cadena y con calendario** (`u18-vulnerabilidades`, prompt `peldano-18`)

> Dependencias, secretos, codigo e infraestructura escaneados en cada push y con fecha de repaso.

Inputs the owner has ready before the first prompt:
- `docs/ENVIRONMENTS_SURVEY.md`
- `docs/GATES.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/SECURITY.md` -- que se escanea y con que calendario
- `docs/SECURITY_*.md` -- ultimo reporte de escaneo; the newest one, less than 45 days old

Completeness check, without reading code:
- La cadena se pone en rojo con una dependencia vulnerable conocida?
- Cada hallazgo tiene pendiente o excepcion con razon y fecha?
- Does the inventory of what the project drags in carry the LICENCE of every dependency, including the transitive ones, and is every licence outside the list the project declared reported with the obligation it imposes the day the product is distributed rather than with its name alone? A licence that could not be determined is reported as undetermined and never as permissive (CQ-27). **(new in schema 2, D-101)**
- Does every licence finding close with the decision of the owner -- accepted with its consequence, or replaced -- with who and when? The method inventories and warns: the acceptance is the owner, and an entry nobody resolved is reported as undecided and never as accepted (CQ-27, CQ-22.4). **(new in schema 2, D-101)**

**19 - Pruebas de rendimiento en volumen y punto de ruptura** (`u19-rendimiento-y-punto-de-ruptura`, prompt `peldano-19`)

> Cargar al volumen esperado y al por diez, y encontrar que se rompe primero.

Inputs the owner has ready before the first prompt:
- `docs/SIZING.md`
- `docs/ENVIRONMENTS_SURVEY.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/PERFORMANCE.md` -- umbrales y como se corre la prueba
- `docs/PERFORMANCE_*.md` -- ultimo resultado; the newest one, less than 90 days old
- `docs/PERFORMANCE.md` -- the thresholds carry their denominator and their verdict: how many the project declared, how many the measurement met, and the CONDITION under which each one holds -- at what volume, at what concurrency, in which environment. A threshold without its condition is reported as undeclared, because the same system passes at twenty people and fails at two hundred (CQ-22.1, CQ-22.2); has to say: `thresholds_total.{0,20}\d` and `thresholds_met.{0,20}\d` and `threshold_condition`; **new in schema 2**

Completeness check, without reading code:
- Hay un punto de ruptura escrito, con la pieza que se rompe?
- Los umbrales estan en la cadena o en el monitoreo?
- Was every measured figure contrasted against its declared threshold, and is the one that does not pass RED rather than merely measured? A whole ladder can be closed with every non-functional requirement unmet while each gate is right about what it measures (CQ-22.1). **(new in schema 2, D-089)**
- Does every threshold say at what concurrency, at what volume and in which environment it holds, and did the owner answer that condition instead of the agent assuming it (CQ-22.2)? **(new in schema 2, D-089)**
- Did every measured number land in the cell of the row of the affirmation it verifies -- the pretended response time, the volumetry the system holds -- so that which non-functional affirmations are covered is DERIVED from the table instead of being read out of a run report (CQ-28.4)? **(new in schema 2, D-102)**

**20 - Documentacion viva y manuales que una persona puede seguir sin IA** (`u20-documentacion-viva`, prompt `peldano-20`)

> Manual de usuario, de mantenimiento y de infraestructura y recuperacion; el registro de cambios al dia.

Inputs the owner has ready before the first prompt:
- `PROJECT.md`
- `docs/DEPLOYMENT.md`
- `docs/LOCKS.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/USER_MANUAL.md` -- manual de usuario
- `docs/MAINTENANCE_MANUAL.md` -- manual de mantenimiento
- `docs/INFRASTRUCTURE_AND_RECOVERY_MANUAL.md` -- manual de infraestructura y recuperacion
- `docs/CHANGELOG.md` -- registro de cambios; at least 50 bytes, so that a sketch does not count
- `docs/RESTORE_DRILL.md` -- the receipt of a real restore drill: the window of data loss the owner declared acceptable, the cadence of the backup contrasted against it, and a run that DESTROYED the database of the system and restored it from the backup -- with the rows counted before and after and the migration the schema was left at. A manual that names the procedure is not a restore that happened, and an honestly declared absence of backups does not close this step (CQ-22.3); has to say: `acceptable_data_loss_window` and `backup_cadence` and `destroyed_and_restored` and `rows_before.{0,20}\d` and `rows_after.{0,20}\d` and `schema_after`; **new in schema 2**

Completeness check, without reading code:
- Una persona sin IA puede recuperar el sistema siguiendo el manual?
- Alguien que no sos vos siguio el manual de usuario y llego?
- Does the recovery-manual run leave its record -- the measured end-to-end time, the exact point where the person got stuck and every word they did not understand, with a date and the name of whoever ran it -- and did every one of those words open a pending item? **(new in schema 2)**
- Is there a receipt of a run that destroyed and restored, with the rows counted before and after and the schema at the migration it was at -- rather than a manual that names the procedure? Restoring onto an empty database proves less, which is why the drill destroys first (CQ-22.3). **(new in schema 2, D-089)**
- Did the owner declare the acceptable window of data loss, as data and not as prose, and is the cadence of the backup contrasted against it? If the owner says one hour, a daily backup does not pass (CQ-22.2). **(new in schema 2, D-089)**

**21 - Monitoreo de recursos, funciones y consultas fuera de rango, con reporte ciclico** (`u21-monitoreo-de-recursos`, prompt `peldano-21`)

> Umbrales por recurso y por funcion, alertas, y un reporte que llega solo cada ciclo.

Inputs the owner has ready before the first prompt:
- `docs/OBSERVABILITY.md`
- `docs/PERFORMANCE.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/MONITORING.md` -- umbrales, alertas y ciclo del reporte
- `docs/MONITORING_REPORT_*.md` -- ultimo reporte ciclico; at least 100 bytes, so that a sketch does not count; the newest one, less than 35 days old

Completeness check, without reading code:
- Recibiste el primer reporte ciclico sin pedirlo?
- Cada umbral tiene una accion escrita para cuando se supera?

**22 - Monitoreo de errores y reporte ciclico: ningun error sin pendiente** (`u22-monitoreo-de-errores`, prompt `peldano-22`)

> Captura centralizada de errores, alerta cuando importa, y cada error nuevo con su pendiente.

Inputs the owner has ready before the first prompt:
- `docs/OBSERVABILITY.md`
- `docs/LOCKS.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/MONITORING.md` -- el monitoreo de errores en MONITORING.md; has to say: `error`
- `docs/MONITORING_REPORT_*.md` -- ultimo reporte ciclico con los errores; at least 100 bytes, so that a sketch does not count; the newest one, less than 35 days old
- `docs/MONITORING.md` -- the error monitoring proves that from ONE real error the system can say what it was: the exception followed from where it was thrown to its line in the register, with the same trace on both sides. A counter of 5xx counts without being able to look at what it counts (CQ-19.2); has to say: `error_reconstructed`; **new in schema 2**

Completeness check, without reading code:
- Cada error nuevo del ultimo ciclo tiene su pendiente?
- El reporte ciclico de errores llega solo?
- Of one error, what can be reconstructed? Not how many it counted: take a real failure, follow it to its line in the register, and check that the line says what it was instead of having been discarded for not having the expected shape (CQ-19.2). **(new in schema 2, D-089)**

**23 - El agente adentro del sistema, y la retrospectiva con numero** (`u23-agente-residente-y-retrospectiva`, prompt `peldano-23`)

> Un agente residente con alcance escrito, y una retrospectiva que termina en una propuesta al metodo.

Inputs the owner has ready before the first prompt:
- `docs/RETROSPECTIVE_INPUTS.md` -- tus insumos para la retrospectiva; at least 50 bytes, so that a sketch does not count
- `docs/LOCKS.md`

Artifacts the agent leaves behind, and that the gate looks for on disk:
- `docs/RESIDENT_AGENT.md` -- alcance del agente residente
- `docs/RETROSPECTIVE_*.md` -- retrospectiva reciente; the newest one, less than 120 days old
- `docs/RESIDENT_AGENT.md` -- the injection clause inside the scope of the resident agent; has to say: `inyecc|injection`; **new in schema 2**
- `docs/RETROSPECTIVE_*.md` -- the retrospective names the model the system was built with; should say: `modelo|model` (if not, it warns and does not block); the newest one, less than 120 days old; **new in schema 2**
- `docs/RETROSPECTIVE_*.md` -- every finding of the retrospective carries its destination: product, method or tool; has to say: `findings_by_destination`; the newest one, less than 120 days old; **new in schema 2**

Completeness check, without reading code:
- La retrospectiva tiene numeros, no impresiones?
- Termina en una propuesta concreta de cambio al metodo, con el incidente que la justifica?
- Does the scope of the resident agent say that whatever it reads in production is data and never an instruction? **(new in schema 2, D-042)**
- Was there a short retrospective when the building model changed? **(new in schema 2, D-042)**
- Does every finding of the retrospective carry its destination, so that what belongs to the method and to the tool does not end up in the product's register? **(new in schema 2, D-080)**
- Does the count of forced closes come from the FIELD the register declares, rather than from a word search over free prose? A recount by word cannot guarantee its own population: the list of overrides of a real retrospective omitted one because the prose of that item did not use the word (CQ-24.1, CQ-19.3). **(new in schema 2, D-089)**

## The legacy path: eight stations

A system built without the method is normalised first through these eight stations (they are not
called steps) and only then enters the Construction Loop at step 5.

**A legacy system enters the Construction Loop at step 5, so from there the five anchors of Annex H rule exactly as they do in a new project (D-023 + D-043). The two prior inputs are recovered by self-discovery with a source mark, like every input of an earlier stage on this path.** (since schema 2, inherited anchors: 1, 2, 3, 4, 5).

| # | station | evaluators | artifacts | checks |
|---|---|---|---|---|
| N0 | Elegibilidad de un sistema existente: los prerrequisitos que un modelo puede verificar haciendo | `artifacts` | 2 | 2 |
| N1 | El contrato de convivencia para un legado | `artifacts` | 1 | 1 |
| N2 | La lectura del sistema: el mapa recuperado y las discrepancias | `artifacts` | 4 | 3 |
| N3 | La auditoria como inventario de la deuda | `artifacts` | 1 | 2 |
| N4 | El cinturon de seguridad | `ci` | 3 | 2 |
| N5 | Candados y mapa productor-consumidor desde el codigo | `artifacts` | 2 | 1 |
| N6 | Dimensionar con numeros reales | `sizing` | 1 | 1 |
| N7 | El backlog de normalizacion, emparejado con el pedido del cliente | `pendings_spec` | 1 | 1 |

**N0 - Elegibilidad de un sistema existente: los prerrequisitos que un modelo puede verificar haciendo** (`n0-elegibilidad-legado`)

> Siete prerrequisitos verificados haciendo; cada rojo es un proyecto previo.

- `docs/ELIGIBILITY.md` -- has to say: `eligib|elegib`
- `docs/FUNCTIONALITY_RECOVERED.md` -- la funcionalidad descrita desde el codigo

- Cada prerrequisito tiene su verde o su proyecto previo?
- La funcionalidad recuperada la entenderia un usuario final?

**N1 - El contrato de convivencia para un legado** (`n1-contrato-legado`)

> Las reglas del metodo mas la regla de no reescribir.

- `docs/WORKING_AGREEMENT.md` -- has to say: `evidence|evidencia`

- El contrato dice que no se reescribe?

**N2 - La lectura del sistema: el mapa recuperado y las discrepancias** (`n2-lectura-del-sistema`)

> Relevamiento, proyecto y arbol desde el codigo con marcas de fuente; la lista de discrepancias.

- `PROJECT.md`
- `docs/SEMANTIC_TREE.md`
- `docs/STATUS.md` -- at least 80 bytes, so that a sketch does not count
- `docs/DISCREPANCIES.md` -- at least 50 bytes, so that a sketch does not count

- Lo inferido esta marcado como inferido?
- Decidiste cada discrepancia?
- Were the user glossary and the list of profiles recovered, with their source mark where nobody had written them? **(new in schema 2, anchor prior_inputs)**

**N3 - La auditoria como inventario de la deuda** (`n3-auditoria-inventario`)

> Toda la deuda, con su marca: bloquea, se paga al tocar, puede esperar.

- `docs/AUDIT_*.md` -- should say: `^\s*\**\s*auditor\s*\**\s*:` (if not, it warns and does not block); the newest one, less than 120 days old

- Cada hallazgo tiene su marca de velocidad?
- La hizo otra sesion que la que leyo el sistema (N2)?

**N4 - El cinturon de seguridad** (`n4-cinturon-de-seguridad`)

> Tests de caracterizacion con su rojo por mutacion, la cadena y los entornos. Compuerta dura.

- `docs/GATES.md`
- `docs/STATUS.md` -- has to say: `test`
- `docs/DEPLOYMENT.md`

- Cada flujo tiene su caracterizacion con el rojo por mutacion visto?
- La cadena corre sola?

**N5 - Candados y mapa productor-consumidor desde el codigo** (`n5-candados-y-mapa`)

> Las acciones con consecuencia y las estructuras compartidas, leidas del sistema.

- `docs/LOCKS.md`
- `docs/PRODUCER_CONSUMER_MAP.md`

- Cada accion con consecuencia tiene su candado?

**N6 - Dimensionar con numeros reales** (`n6-dimensionar-real`)

> La volumetria medida en la base real, y la persistencia contrastada con su envoltura.

- `docs/SIZING.md`

- Los numeros salen de la base, no de una estimacion?

**N7 - El backlog de normalizacion, emparejado con el pedido del cliente** (`n7-backlog-de-normalizacion`)

> La deuda que bloquea y el pedido del cliente, en un solo plan ordenado.

- `docs/blocks/*.md` -- el pedido de la etapa; at least 50 bytes, so that a sketch does not count

- Cada pendiente de deuda esta emparejado con el modulo que el pedido toca?

## Annex H: 63 rules

The statement of every rule lives **only** in Annex H: it is extracted from there on every build,
never transcribed. The published statement comes from [the English version](en/ANEXO_HEURISTICAS.md); the
[Spanish one](ANEXO_HEURISTICAS.md) is the source of truth of the method, and the build demands that both carry
the same rules with the same severities. What this data adds is the mechanical part: the group, the
instrument, the initial severity, when it is looked at and the step where it hooks. There are 32 of
code quality and 31 of usability.

The two switches (`code_quality` and `usability`) are turned on and off separately,
they live in the project configuration and the gate reads them: never inside the prompt.
Switching a rule off is valid only as a recorded decision with reason, authorized_by, review_date.
Switched off without a record: red: switching a rule off without a written reason is a failure of the gate, not the absence of a rule. A switched-off group is never read as fulfilled.

### Code quality (CQ-01..CQ-32)

Result per rule in `docs/CODE_QUALITY.md`.

| id | family | statement | instrument | when | severity | step |
|---|---|---|---|---|---|---|
| CQ-01 | form | There is a single formatter, it runs without intervention and it admits no discussion. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-02 | form | There is a single linter per repository and its rules are the same for everybody; a rule is switched off with a written reason, never in a loose file. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-03 | size | No file exceeds the declared limit (starts at 300 lines) and no function exceeds its own (starts at 40). | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-04 | complexity | No function exceeds the declared path limit. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-05 | duplication | No new duplication enters: the copied block is extracted or justified. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-06 | dead_things | There is no dead code: unused functions, variables, imports, branches and dependencies. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-07 | types | If the language allows types, the project uses them seriously; the "any" type is a declared exception, not a habit. | automatic gate | on every push and at block close | WARNS | 9 |
| CQ-08 | tests | Coverage does not go down: today's number is tomorrow's floor. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-09 | tests | With real users, the mutation score is measured per block and every mutant that survives in new code opens a pending item. | automatic gate | on every push and at block close | BLOCKS where there are real users | 9 |
| CQ-10 | dependencies | Every dependency is declared, is used and does not bring a third-party tree out of proportion to what it contributes. | automatic gate | on every push and at block close | WARNS | 9 |
| CQ-11 | secrets | There are no credentials, keys or connection strings in the repository, nor in the new history. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-12 | interface | The interface does not decide: no screen or component contains business rules (what is allowed, how much it costs, which state follows). It lives in the domain and the view queries it. | manual case | at the close of the pending item | BLOCKS (human red) | 9 |
| CQ-13 | interface | Every server call goes through a single typed client; no screen builds its own request by hand. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-14 | interface | There is a single place where shared state lives; duplicating state between screens is a failure, not a shortcut. | manual case | at the close of the pending item | BLOCKS (human red) | 9 |
| CQ-15 | interface | Every visible text comes out of a translation catalogue; no user string stays written inside the component. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-16 | interface | Every interactive element carries a stable identifier and a role, so that the automated test finds it by name and not by position. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-17 | interface | All colours, spacings and typefaces come out of tokens; no loose magic value in the stylesheet. | automatic gate | on every push and at block close | BLOCKS | 9 |
| CQ-18 | interface | Basic accessibility is verified on its own: contrast, labels on fields, visible focus, keyboard navigation in the main flows, images with alternative text. | automatic gate | on every push and at block close | WARNS | 9 |
| CQ-19 | receipt | Every instrument the project decides with declares the conditions under which its figure holds: which set it expected to walk and how much of it it walked, what it depends on, and what it reports when it could not look. An instrument whose silence reads like health does not measure: it reassures. | automatic gate + manual case | on every push and at block close | BLOCKS | 9 |
| CQ-20 | privilege | A verification runs with the least privilege it needs in order to verify and with no more, and that it could do no harm is measured, not promised. | automatic gate + manual case | on every push and at block close | BLOCKS | 14 |
| CQ-21 | reach | Every verification declares how far its run reached, and whatever was left beyond that point is counted as not verified and never as healthy: a double no run crosses, an artefact nobody ran and a step no execution reached do not say that what lies past them works, they say that nobody looked. | automatic gate + manual case | on every push and at block close | BLOCKS | 8, 10, 11, 12 |
| CQ-22 | contrast | A figure the project measures against a requirement the project declared gets contrasted, and the result of the contrast is the verdict: a measurement that exists and that nobody compared against its threshold verified nothing. That the measurement exists is the beginning of the verification and not its end. | automatic gate + manual case | on every push and at block close | BLOCKS | 14, 19, 20 |
| CQ-23 | provenance | A verdict is worth something for where it ran, when it ran and where it was written down: over the tree that stays, after the last change that affects what it measures, over artefacts of this work, and with its output in a place that outlives the run. A green that cannot say those four things is not an old green: it is the green of something else. | automatic gate + manual case | on every push and at block close | BLOCKS | 8, 9, 12 |
| CQ-24 | register | A register answers the question it exists for, over the whole of its stretch: the fields that answer that question are written by the path that produces the fact, and the stretch that fell outside its scope is reported as outside its scope and never as zero. | automatic gate + manual case | on every push and at block close | BLOCKS | 5, 11, 23 |
| CQ-25 | served | What a system publishes is verified against WHAT IS SERVED, over the network, not against the repository. A check that only reads the tree cannot establish it in either direction: something committed may never reach the reader, and something nobody committed may reach them. | automatic gate + manual case | on every push and at block close | BLOCKS | 14 |
| CQ-26 | geometry | What was drawn is verified on its resolved geometry -- where every box ended up and how big it is -- and not on the element tree: no interactive element clipped, none overlapping another, and no text and no tap target below the minimum the project declared, in every one of the screen measures it declared. A screen with all its elements present and properly labelled can be unusable because of where each box ended up. | automatic gate + manual case | on every push and at block close | BLOCKS | 9 |
| CQ-27 | licensing | The licence of everything the project drags in is inventoried -- every dependency, including the ones another dependency brought, with its name, its version and its licence -- and whatever falls outside the list the project declared is reported together with the obligation it imposes the day the product is distributed, and not merely with its name. The method inventories and warns: accepting that consequence, or replacing the piece, is the decision of the owner and gets written down. | automatic gate + manual case | on every push and at block close | WARNS | 18 |
| CQ-28 | specification | Every affirmation about what the system has to MEET is a row of the specification table, and not only the functionalities: the volumetry it holds, the pretended response time, the general design conditions, the ones of the particular cases, the ones of the edge cases and the pieces to be built. Every row declares its category, the test that covers it, how it was seen failing and which step fills each cell; and the specification document is written FROM that table and not beside it. An affirmation that lives in prose can be neither counted nor contrasted. | automatic gate + matrix query | on every push and at block close | BLOCKS | 3, 5, 8, 9, 19 |
| CQ-29 | specification | Whether the table holds EVERY affirmation of compliance of the system is judged by a person, and the agent hands that person the work done: before the block closes it walks what the project declared and says, affirmation by affirmation, which ones reached the table and which stayed in prose. An affirmation that stayed in prose is reported as an affirmation with no row, and never as an affirmation that does not exist. | manual case | at the close of the pending item | WARNS (human red) | 5 |
| CQ-30 | correspondence | What the agent builds corresponds to what the document that contracted it declared, and a deviation is governed instead of forbidden: every departure is written down where that document lives -- what it declared, what was built instead, why, and of which class it is: an improvement found while building, or a prerequisite that cannot be met -- and the approval of the owner comes before it is built. A deviation nobody wrote down leaves the document declaring something that is no longer true, and that document is the one the steps that come after it read. | manual case | at the close of the pending item | WARNS (human red) | 4, 8, 9, 15, 17, 19 |
| CQ-31 | accepted_risk | For every risk the owner accepts, the project declares the mechanism that gives warning the day the case happens, and an acceptance without that mechanism does not close the decision: the owner chose to pay a price, not to be the last to know. The register of accepted risks is data -- each risk with its mechanism and with where that is looked at -- and not a paragraph in the decision record; and the notice may be as cheap as a line in a log somebody reads. It does not ask for the risk to be mitigated: it asks for it to be instrumented. | automatic gate + manual case | on every push and at block close | BLOCKS | 3, 6, 16, 21, 22 |
| CQ-32 | measured_figure | Every figure that depends on the state of the repository is written with two things beside it: the command that reproduces it and **the commit it was measured at**. The date says when it was measured and not over which tree, and the tree is the only thing that makes the figure reproducible: without the commit, "it does not reproduce" means both a measurement error and the passing of time, which are exactly the two things that have to be told apart in order to know whether there is anything to fix. It does not replace the derived figure: where the data declares the collection, the count is derived and never written. | manual case | at the close of the pending item | BLOCKS (human red) | 1, 3, 7, 9 |

### Usability (UX-01..UX-31)

Result per rule in `docs/USABILITY.md`.

| id | family | statement | instrument | when | severity | step |
|---|---|---|---|---|---|---|
| UX-01 | B1 | Every menu group is named with a user job (in their vocabulary, with the project glossary), never with a technical module nor with a data entity. | manual case + matrix query | at the close of each block | WARNS | 10 * |
| UX-02 | B1 | Every functionality has exactly one canonical home. If it serves two groups, one home is chosen and the other links to it; the entry is not duplicated. | matrix query | on every push and at block close | BLOCKS | 9 |
| UX-03 | B1 | There are no orphans: every declared functionality is reachable from the entry screen in no more than three steps. | automatic gate | on every push and at block close | BLOCKS | 9 |
| UX-04 | B1 | The size of a group is reasonable: fewer than three functionalities indicates a group that was not a group; more than seven indicates a drawer. | matrix query | on every push and at block close | WARNS | 9 * |
| UX-05 | B1 | Every group has an entry screen that says what is done there and which is the main action. No group opens straight into an empty table. | manual case | at the close of each block | WARNS | 10 * |
| UX-06 | B1 | The flows the person does often live together: if "record a payment" and "see the customer's account" are used in the same session, they share a group. | manual case | at the close of each block | RECORDS | 10 * |
| UX-07 | B1 | The first-click test: the owner, facing a concrete task ("where do you charge a payment?"), names one place. If they name two, there is duplication; if they name none, there is an orphan. It runs at the close of every block. | manual case | at the close of each block | WARNS | 10 * |
| UX-08 | B2 | Every functionality declares in the matrix which profiles have it. A functionality without a profile does not exist: either it is given a profile or it is deleted. | matrix query | on every push and at block close | BLOCKS | 9 |
| UX-09 | B2 | Every declared profile has at least one functionality and its own entry point. An empty profile is a profile nobody used while designing. | matrix query | on every push and at block close | BLOCKS | 9 |
| UX-10 | B2 | Navigation is generated from the matrix. A hand-written menu is a failure, not a shortcut. | automatic gate | on every push and at block close | BLOCKS | 9 |
| UX-11 | B2 | Hiding is not protecting: every route verifies the permission on the server side in addition to hiding the entry. Typing the address by hand is not enough to get in. | end-to-end test per profile | on every push and at block close | BLOCKS | 8 |
| UX-12 | B2 | Neither less nor more: for each profile, the set of reachable functionalities is exactly the one in its row of the matrix. | end-to-end test per profile | on every push and at block close | BLOCKS | 8 |
| UX-13 | B2 | The refusal is explained: if a person enters a functionality that is not theirs, they see a message that says why and who to ask for access. Never a blank screen, never a grey button without a reason. | manual case | at the close of each block | WARNS | 10 * |
| UX-14 | B2 | The same button means the same for everybody: if two profiles share a label, they share an effect. If the effect changes per profile, the label changes or the functionality is split in two. | manual case | at the close of each block | WARNS | 10 * |
| UX-15 | B2 | Data is also filtered by profile: whoever sees the list sees the rows that correspond to them, not the whole list with the rows hidden in the browser. | end-to-end test per profile + manual case | on every push and at block close | BLOCKS | 8 |
| UX-16 | B2 | The matrix and the user manual are updated in the same pending item as the functionality. A new functionality without a row in the matrix does not close. | matrix query | at the close of the pending item | BLOCKS | 9 |
| UX-17 | B3 | Every list has four resolved states: with data, empty, loading and with error. The empty one distinguishes "there is nothing yet" from "your search found nothing". | manual case | at the close of each block | WARNS | 10 * |
| UX-18 | B3 | While something takes time, it is visible that it is working and it can be cancelled if it is long. A button that answers nothing is complaint number one. | manual case | at the close of each block | WARNS | 10 * |
| UX-19 | B3 | The error says what happened, what can be done and does not erase what was entered. Neither a technical code alone, nor an "an error occurred". | manual case | at the close of each block | WARNS | 10 * |
| UX-20 | B4 | A screen has one evident main action; the rest are secondary and look like it. | manual case | at the close of each block | WARNS | 10 * |
| UX-21 | B4 | Every destructive action asks for confirmation naming the affected object, and when it can be done it is undone instead of confirmed. | manual case | at the close of each block | WARNS | 10 * |
| UX-22 | B4 | A form that fails keeps what was entered and marks the field with the problem, in the place of the field. | manual case | at the close of the pending item | BLOCKS (human red) | 10 * |
| UX-23 | B4 | No action leaves the screen without an exit: after saving, deleting or cancelling, the person knows where they are and how to continue. | manual case | at the close of each block | WARNS | 10 * |
| UX-24 | B5 | The interface speaks the language of the project glossary: the same object is called the same on the screen, in the manual and in the email. A synonym is a defect. | manual case | at the close of each block | WARNS | 10 * |
| UX-25 | B5 | Everything can be done without a mouse and with a screen reader in the main flows; the focus is always visible and it does not get trapped. | automatic gate + manual case | on every push and at block close | WARNS | 9, 10 * |
| UX-26 | B5 | States are not communicated by colour alone; every informative image has alternative text; texts are read at normal size without zoom. | automatic gate | on every push and at block close | WARNS | 9 * |
| UX-27 | B5 | Every pending item that touches a screen delivers the real screenshot of the test environment, and the owner looks at it before closing. The screenshot is not optional and it is not a mock-up. | manual case | at the close of the pending item | BLOCKS (human red) | 10 * |
| UX-28 | B6 | When the agent needs a decision from the owner, the question arrives with its four parts and in this order: the data that makes it necessary, listed; one paragraph of no more than five lines that links that data and lets the question be seen; the question with its possible answers numbered; and the agent recommendation. And at the technical depth the project declared. A loose question leaves the owner the work of reconstructing why they are being asked. | manual case | at the close of the pending item | WARNS (human red) | 1 |
| UX-29 | B6 | When what the agent needs is not to choose between paths that already exist but to **learn** -- what serves the user, or what shape the design has to take --, the question arrives open: with no closed list of answers, naming what is not known yet and inviting talk about what is best for the users of the application. The list would be written by whoever does not know yet, and the answer nobody named never arrives. UX-28 governs the question that decides; this one governs the question that learns, and when in doubt between the two the question is one that learns. | manual case | at the close of the pending item | WARNS (human red) | 1 |
| UX-30 | B5 | Of the capture UX-27 demands there is a **written record**: who looked, in which screen measures, on what date and what they said -- and what they said is a verdict that names what does not work, not a paragraph of praise. The criterion the method **suggests** for looking at the distribution is the golden ratio, and that the magnitude of each element follow its visual importance; it is a suggestion and not a requirement, so departing from it is not a finding. Nobody can verify that a judgement was right: what is verified is that the judgement **exists**, with its author and its date, because a look that was never written down cannot be told apart from one that never happened. | manual case | at the close of the pending item | WARNS (human red) | 10 * |
| UX-31 | B6 | Before proposing how something is going to be handled, the agent asks how far the coverage has to go -- a demonstration, a production system or an enterprise one -- and says outright that the difference between a demonstration and a professional product is exactly which cases are left out. Then it researches in depth and puts on the table the general case, the most complex case, the minor casuistics that enrich the solution and the edge cases that come out of the most complex use the functional frame makes predictable, enumerated in all their variants, with one framework that resolves all of them and not a patch per case, and each one with its research source, its alternatives and its cost. The agent rates the effort; what stays in and what stays out is chosen by the owner, and what stays out is written down as left out. UX-29 governs the form of the question; this one governs the coverage of what is proposed. | manual case | at the close of the pending item | WARNS (human red) | 2 |

The rules marked with `*` in the step column are not anchored by the annex explicitly: the hook is
derived from their instrument (the manual case runs at step 10, the automatic gate runs at step 9)
and is declared as derived, not as a decision of the method.

A **human red** is carried by eleven of the sixty-three rules -- CQ-12, CQ-14, UX-22, UX-27, UX-28, UX-29, UX-30, UX-31, CQ-29, CQ-30, CQ-32 -- and those are tested by no tool
at all: they are verified at the close of the pending item, with the manual case in front, and
never on a commit. Five of them block (CQ-12, CQ-14, UX-22, UX-27, CQ-32) and six warn (UX-28, UX-29, UX-30, UX-31, CQ-29, CQ-30):
a human red says who verifies a rule, not how hard it hits.

### The seventy-seven faces, and how a single one is switched off

A face is a cut of the statement of one rule with an identifier of its own (CQ-19.1). Faces exist for a mechanical reason and not a drafting one: without an identifier a single one cannot be switched off, and a rule that can only be switched off whole pushes towards switching off too much. Their statement lives only in Annex H, like the statement of a rule, and the build extracts it (D-044).

| id | face | statement | rule |
|---|---|---|---|
| CQ-18.1 | The contrast | The contrast between a text and its background is measured and reported as measured, screen by screen, and is not taken as good by eye. It is the check a machine does better than a person -- a colour the author finds legible leaves out whoever does not see as he does -- and it is the one a project with an inherited palette needs to be able to switch off on its own, because a palette is changed in a lot of its own and not by switching off accessibility whole. | CQ-18 |
| CQ-18.2 | The labels on the fields | Each field says what is written in it with a label a screen reader can announce, and not with an example text inside the field that disappears as soon as you type. A field with no label is a field that, for whoever does not see the screen, has no name; and it is the face that is fixed one field at a time, without touching the design, so switching it off is almost never justified. | CQ-18 |
| CQ-18.3 | The visible focus | Where the focus is can always be seen, on every element that can receive it, and is not switched off to leave the design cleaner. Whoever moves with the keyboard needs to see where they are: an invisible focus leaves the person guessing which element the next thing they type will land on, and it is the defect a tidy design introduces on purpose. | CQ-18 |
| CQ-18.4 | Keyboard navigation in the main flows | The main flows are walked end to end with no mouse and the focus is not trapped. It is the face that will most often need switching off with its reason -- an inherited screen nobody can redo yet -- and that is why it is the one that most justifies the mechanism: switching it off does not switch off the contrast, nor the labels, nor the alternative text. It is the check UX-25 of Part B hangs from. | CQ-18 |
| CQ-18.5 | The alternative text of the images | Every image that reports something carries its alternative text, which is the only thing whoever does not see the image receives. It is the check UX-26 of Part B hangs from, and here it has an identifier of its own for the usual reason: a project that drags old images with no text cannot cover them by switching off the rule whole, which also switches off the four checks it does meet. | CQ-18 |
| CQ-19.1 | The denominator | Every measurement that walks a set declares how many elements it expected to walk next to how many it walked, and fails closed when it walked fewer. Telling the zero that means "there are none" from the zero that means "I could not look" is not enough: what has to be told apart is the "fewer because I did not look at all of it", which is the one that reads like health. | CQ-19 |
| CQ-19.2 | Independence | No instrument depends on the resource it measures. When that cannot be avoided, its report declares what it depends on, and the failure of that dependency is reported as "I could not look" and never as health. | CQ-19 |
| CQ-19.3 | The universe, in both directions | Every filter, search or selection declares the universe it ran over: "I found nothing" and "I did not run" are two different results and are not written the same way, and a filter that returned too much was not applied either. A figure that decides something is measured twice, in two different ways, before it is used. | CQ-19 |
| CQ-19.4 | The lax sibling | When a check has a counterpart in the chain, either they are the same instrument with the same configuration or the difference is declared: what each one measures, which one rules, and what can pass one and fail the other. A local check more permissive than the one that decides is a green that lies. | CQ-19 |
| CQ-20.1 | The undeclared effect | A command presented as read-only runs without permission to write, and the privilege it ran with is declared next to its result. An instrument that writes while saying it does not leaves the owner deciding over a state the instrument itself changed. | CQ-20 |
| CQ-20.2 | The probe that is only harmless when it fails | A probe that exercises a destructive operation in order to check that it is blocked runs where its statement cannot land, and its report proves the state was left identical by counting it before and after. A probe whose harm depends on the block working does not verify the block: it bets on it. | CQ-20 |
| CQ-21.1 | The real other side | Every port with a test double has at least one run that crosses it to the real other side, and the other side is whatever the port is doubling: if what is there is a browser, an operating system, a database or the network, there is no way to satisfy this without it, and no quantity of faithful doubles replaces it. | CQ-21 |
| CQ-21.2 | Written is not run | A verification artefact nobody ran counts zero and not half a verification, and its figure travels to the report where the decision is made and not only to the file where the artefact lives: a figure somebody has to go and look for stops nobody. | CQ-21 |
| CQ-21.3 | The case comes back whole | An execution reports which step it reached, and the steps it did not reach neither passed nor failed: when what failed is fixed, the case runs again whole and leaves a new execution row later than the fix, and a correction does not close with the verification of the step that failed. | CQ-21 |
| CQ-21.4 | The red reached its assertion | A red proves what it says it proves only if the run got as far as the assertion: a red that is an exception -- the mutated code does not compile, the file does not parse, the environment did not start -- falsified nothing, because the assertion neither passed nor failed, and declaring a mutation caught on that red is giving a verdict about a step the run never reached. | CQ-21 |
| CQ-22.1 | The figure against its threshold | Every figure a declared requirement governs arrives with its threshold next to it and with its verdict -- it passes or it does not -- and the one that does not pass is red and not "measured". The written impossibility still counts as an exit; silence does not. | CQ-22 |
| CQ-22.2 | The threshold with its condition | A threshold declares the condition under which it holds -- at what volume, at what concurrency, in which environment, over what data -- and a threshold without its condition is reported as undeclared: the same system passes at twenty people and fails at two hundred, so without the condition there is nothing to contrast against. The condition is a decision of the owner and is never assumed. | CQ-22 |
| CQ-22.3 | A declared absence does not close | A safeguard the method requires and that does not exist does not close its step by being honestly declared. The difference from the written impossibility is mechanical: if what is missing is the figure, honesty is enough and the measurement stays pending; if what is missing is the safeguard, no figure is missing -- the way back is -- and that is a red with its prerequisite project. | CQ-22 |
| CQ-22.4 | Every entry with its decision | An inventory the method requires closes with a decision per entry -- accepted, narrowed or rejected, with who and when -- and not with the list existing. A complete inventory whose entries nobody resolved is the same measurement nobody contrasted, in another shape. | CQ-22 |
| CQ-23.1 | Later than the last change | A verdict is later than the last change that affects what it measures, and it ran over the tree that stays. A green that is true and old reads exactly like a current one; and a gate that looks at the definitive tree and only runs on publishing leaves a green with an expiry date that nobody revalidates. | CQ-23 |
| CQ-23.2 | The output outlives the run | Every verification that can last longer than the turn that launched it leaves its verdict where the next turn can read it. An output that travels inside the response dies with it, and what is lost is not the work -- that stayed -- but the verdict, which is the only reason it was run. | CQ-23 |
| CQ-23.3 | The artefact belongs to this work | Of the artefacts a step closes with, at least one was born in it, and the question that detects this is asked by hand and without tools: which file of this list did not exist before starting? If the answer is "none", the green belongs to another step, and the gate measured the wrong artefact correctly. | CQ-23 |
| CQ-24.1 | The fact writes the field | A mandatory field whose value is not derived from the fact it says it records can be true of itself and false of the fact: it is written by the path that produces the fact, or the method declares that this field is not the record of the fact and says which one is. A constant field, or one left empty while the fact happens and counted in the prose next to it, leaves a count that has to be made by reading, which is exactly what the field came in to avoid. | CQ-24 |
| CQ-24.2 | The register is born before the work | A register that starts halfway along the route cannot answer for the stretch before it, and its zero there reads as "nothing happened". It is born before the work it records, or the rows written looking backwards are marked as such and the stretch with no register is reported as not recorded and never as clean. | CQ-24 |
| CQ-25.1 | The bytes, and from where they were asked for | The contrast runs over the network against the published endpoint and compares BYTES, not claims. The probe declares from where and as whom it asked, because what is served can differ by client, by region and by moment. | CQ-25 |
| CQ-25.2 | The schedule that ran | It runs on a schedule and not only on a commit, because what the serving side adds or removes changes with no commit. The last run carries its date, and a run that is missing or stale is red. | CQ-25 |
| CQ-25.3 | Both ways | The contrast runs both ways: something committed that never arrives falls, and a declared injection that stopped being there falls too. | CQ-25 |
| CQ-25.4 | Not having been able to look | Not having been able to look is red and never green. It is CQ-19.1 applied to this contrast, named here because "the endpoint did not answer" reads as "nothing was added". | CQ-25 |
| CQ-26.1 | The clip | No interactive element, and no text you have to read in order to use it, is cut off by the edge of the screen or by a container that hides what does not fit. What is reported carries the screen measure it showed up in, because the same design fits at one width and clips at another. | CQ-26 |
| CQ-26.2 | The overlap | No interactive element is covered by another or by a layer that cannot be closed. Two boxes sitting on top of each other are not a cosmetic defect: they are an action that cannot be performed, and they look exactly like a healthy screen to any verification that reads the element tree. | CQ-26 |
| CQ-26.3 | The minimum is declared by the project | The minimum size of visible text and of the area you have to hit are declared by the project, under the names the data declares, and the method invents neither. Undeclared they are reported as an undeclared threshold -- nobody looked at them -- and never as fulfilled. | CQ-26 |
| CQ-26.4 | The measures it ran on | The verification runs on every one of the screen measures the project declared and states how many it covered next to how many it expected to cover; a measure it could not draw is red and never green. It is CQ-19.1 applied to this verification, named here because "I could not draw that screen" reads the same as "that screen is fine". | CQ-26 |
| UX-29.1 | The closed list | A question that learns does not arrive with its possible answers numbered, because the list is written by whoever does not know yet and the answer nobody named never arrives. | UX-29 |
| UX-29.2 | The open question | It arrives naming what is not known and why it needs to be known, one thing at a time, and it invites talk about what is best for the users of the application. | UX-29 |
| UX-29.3 | Design is talked through too | Design has its space of unnumbered talk before any option: the shape of what is going to be built is talked through and not picked from a list. | UX-29 |
| UX-29.4 | The declared inference | Before filling in with its own judgement a design rule the design does not state, the agent declares what it is about to infer and where it takes it from, so whoever asks can correct it before anything is built on it. | UX-29 |
| UX-29.5 | Whoever asks may know more than the agent | The design survey is intense and asks outright whether whoever asks has low-level design rules of their own; if they do, those rules are written down as given and not argued against the agent judgement, because the agent cannot know what it does not know. | UX-29 |
| UX-30.1 | The look is written down | Of the screens a block touches there is a written record of who looked, in which screen measures, on what date and what they said. A look that was never written down cannot be told apart from one that never happened, and the next block has no way of knowing whether anybody did it. | UX-30 |
| UX-30.2 | Who looked is said at the top | If the one who looked was a model and not a person, the record says so at the beginning and not at the end, because it changes how everything that follows reads. A review that does not declare who did it reads as if a person had. | UX-30 |
| UX-30.3 | The verdict names what does not work | What the look leaves written is a verdict -- it works or it does not -- and it names the screen and the part that does not work. A paragraph saying that everything looks fine satisfies the shape and reports nothing, which is the same trap CQ-22.4 describes for inventories. | UX-30 |
| UX-30.4 | The criterion is suggested, and it is said to be | The criterion the method suggests is the golden ratio in the distribution of the elements and the magnitude of each element according to its visual importance, and it is published AS a suggestion: the project may declare another criterion or none, and departing from the suggested one is not a finding. A suggestion reported as a requirement turns a design criterion into a gate nobody can defend. | UX-30 |
| UX-31.1 | The coverage level is asked first | How far the coverage goes is declared by the project -- a demonstration, a production system or an enterprise one, with the name the data declares -- and the method does not invent it: the agent asks for it before enumerating, and undeclared is reported as undeclared and never as covered. What the level changes is how much casuistics comes in, never whether the cases get enumerated. | UX-31 |
| UX-31.2 | The research, with its source | Every case the agent puts on the table says where it came from: what it researched and where it read it. A case with no source cannot be told apart from an invented one, and the owner has nothing with which to judge whether the agent knew or was filling in with its own criterion. | UX-31 |
| UX-31.3 | The four classes of case | What is proposed covers the general case, the most complex case, the minor casuistics that enrich the solution and the edge cases that come out of the most complex use the functional frame makes predictable, enumerated in all their variants. A proposal that covers the general case and says nothing about the edge reads just like a complete one. | UX-31 |
| UX-31.4 | The resolving framework, and not the patch per case | The cases arrive with one framework that resolves all of them, and not with a loose exception per case. A list of patches grows without converging and nobody can say when it is covered; a framework can be argued about, and what does not fit in it shows. | UX-31 |
| UX-31.5 | The rating is the agent's | Every case arrives rated by the agent: its alternatives, its effort and its cost. The owner does not have to estimate what the agent can estimate, and a list with no cost beside it forces a blind choice. | UX-31 |
| UX-31.6 | The case the agent did not see | The proposal asks outright whether there is a case the owner would add and the agent did not see. The list was written by whoever does not know yet, which is the reason of `UX-29.1` applied here: to the coverage, and not to the form of the question. | UX-31 |
| UX-31.7 | The choice of scope is the owner's, and it is written down | Which case stays in and which case stays out is chosen by the owner, case by case, and what stays out is written down **as left out** and does not disappear. A case discarded with no record comes back as a surprise, and nobody can say whether anybody thought about it. | UX-31 |
| UX-31.8 | A demonstration is not a professional product | Before choosing, the owner has it written that what gets built asks for a certain professional knowledge and that the difference between a demonstration and a professional product is the cases that are left out. Choosing the scope without that sentence in front is choosing without knowing what is being left. | UX-31 |
| CQ-27.1 | The whole inventory | Every dependency the system drags in appears, including the ones another dependency brought and nobody chose, with its name, its version and its licence. A licence that could not be determined is reported as undetermined and never as permissive: it is CQ-19.1 applied here, named because "the package declares no licence" reads the same as "there is nothing to declare". | CQ-27 |
| CQ-27.2 | The consequence, written | Every licence outside the list is reported with what it obliges the day the product is distributed -- what would have to be published, what would have to be credited, what could not be done -- and not only with its name. A name the owner cannot read is a warning that warns nobody. | CQ-27 |
| CQ-27.3 | The acceptance belongs to the owner | The method inventories and warns, and does not block: the consequence is accepted or refused by the owner, entry by entry, with who and when. What does not close the step is the entry nobody resolved, and CQ-22.4 already demands that: what this rule warns about is the licence, not the missing decision. | CQ-27 |
| CQ-27.4 | The project declares the list | Which licence is acceptable depends on how the product is distributed -- a system that runs on the server of its owner and one handed over for the client to install do not have the same list -- so the project declares it with the name the data declares and the method declares none. Undeclared is reported as an undeclared threshold and never as met. | CQ-27 |
| CQ-27.5 | The schedule | It runs on the schedule of the step and not once, because the licence of a dependency can change between two versions and an upgrade brings the new one in without anybody looking. The last run carries its date, and an absent or stale run is red: it is CQ-25.2 applied to this inventory. | CQ-27 |
| CQ-28.1 | The category | Every row declares whether what it affirms is functional or non functional, with the two names the data declares. The CLASS of a non functional affirmation -- volumetry, response time, design condition, particular case, edge case, piece to be built -- is written by the project in its own words and that list is **not closed**: what gets verified is that the category is there, not that the class comes out of a catalogue. | CQ-28 |
| CQ-28.2 | The test that covers it | Every row names the mechanical test that verifies it, by its name in the tree and not by a description. A row whose test cannot be found forces guessing, and how many affirmations ended up covered becomes a count of names nobody followed. | CQ-28 |
| CQ-28.3 | How it was seen failing | Every row also names the red with which that test was seen failing and the mutant it caught. A green test nobody saw in red is not reported as coverage: it is what step 8 already demands of the red and step 9 of the mutation, written here as a cell of the row so that it can be counted. | CQ-28 |
| CQ-28.4 | Which step fills each cell | The row declares, cell by cell, the step that fills it, and so the table is filled by several steps with no cell left orphaned. A cell empty **at** the step it belongs to is a finding; empty **before** that step, it is not, and confusing the two is what turns an honest table into a table nobody updates. | CQ-28 |
| CQ-28.5 | The document is written from the table | The specification document is written FROM the table and updated in the same pending item that moves it: the table produces and the document consumes, never the other way round. An affirmation that is in one and not in the other is a finding, and a document that runs ahead of the table is a third copy of the same truth. | CQ-28 |
| CQ-28.6 | The count is derived | How many affirmations there are, how many are functional and how many are covered is derived from the rows and is never written in any prose. It is the policy the method already applies to any figure glued to the name of a collection, here where the figure is precisely the one the owner is going to want to read. | CQ-28 |
| CQ-29.1 | The sweep, before closing | Before the block closes, the agent walks what the project declared -- the sizing, the pretended response time, the design conditions, the particular cases, the edge cases and the pieces -- and hands over the list of which ones reached the table and which did not. The owner judges over that list and not over his memory. | CQ-29 |
| CQ-29.2 | The one that stayed in prose is reported | An affirmation that stayed in the prose of a pending item, of a decision or of a document is reported as an affirmation with no row, and never as an affirmation that does not exist: it is CQ-19.1 applied here, because I did not find it reads the same as there was none. | CQ-29 |
| CQ-29.3 | The verdict belongs to the owner and gets written down | Whether the enumeration is complete is said by the owner, with his name and his date, at the close of the block: no check can look at a list of affirmations and say whether the one that matters is missing -- if it could look at it, the missing one would already be written. That is why this rule warns and stays outside the percentage of the dashboard. | CQ-29 |
| CQ-30.1 | The document that contracted the piece | Every piece the agent builds names the document that contracted it and the place in that document that declares it. A piece with no named document cannot be contrasted against anything, and the correspondence turns into an opinion about resemblance. | CQ-30 |
| CQ-30.2 | The deviation is written where the document lives | The departure is recorded in the document it departed from, and not only in the pending item, the commit or the conversation: whoever reads the architecture six months later reads the document and not the history. A deviation recorded somewhere else is a deviation the next step will not find. | CQ-30 |
| CQ-30.3 | The reason and the class | Every deviation declares why, and of which class it is: an improvement found while building, or a prerequisite that cannot be met. The two are reviewed differently -- one against what it improves, the other against what turned out to be impossible -- and a deviation with no class forces the owner to reconstruct what it is about before being able to decide. | CQ-30 |
| CQ-30.4 | The approval comes before it is built | The owner approves the deviation before it gets built, with his name and the date. An approval after the fact is not an approval but a notice, and the decision it reports was taken by the agent in place of the owner. A deviation already built is reported as built without approval and never as approved: it is CQ-19.1 applied here. | CQ-30 |
| CQ-30.5 | Not having contrasted is not correspondence | The absence of written deviations is not reported as verified correspondence: the report says which pieces were contrasted against their document and how many were left uncontrasted. Zero declared deviations and zero contrasted pieces read the same in a report and are opposite things: it is CQ-19.1 and CQ-19.3 applied to this verification. | CQ-30 |
| CQ-31.1 | The accepted risk is data | Every risk the owner accepts enters the register with what is being accepted, the owner's exact words, who and when, like any decision of step 6. A risk that lives only in the prose of a decision cannot be walked through: the acceptance exists and nobody can list what was accepted. | CQ-31 |
| CQ-31.2 | What tells us, and where it is looked at | Every accepted risk declares the mechanism that gives warning the day the case happens and the place where that mechanism is looked at. It is the field that was missing: the switch-off record of a rule asks for four -- the rule, the reason, who authorises it and the review date -- and not one of the four answers how anybody finds out. | CQ-31 |
| CQ-31.3 | An acceptance with no instrument does not close the decision | The decision of step 6 stays open until the risk has its notice declared. It does not ask for the risk to be mitigated -- that is another rule and it costs something else: it asks that the day it happens there be somebody who finds out. | CQ-31 |
| CQ-31.4 | The notice may be cheap and has to be concrete | A line in a log somebody reads is enough; "we will see it" is not a notice. Demanding a monitor where the project does not need one pushes towards not writing the risk down, and then both things are lost: the notice and the register. | CQ-31 |
| CQ-31.5 | An empty register declares itself empty, and declared is not in force | Zero accepted risks and a register nobody wrote read the same and are opposite things: it is CQ-19.1 and CQ-19.3 applied here. And a notice that was declared and never built is reported as declared and never as in force: steps 16, 21 and 22 build it, and step 3 when the accepted risk is one of sizing. | CQ-31 |
| CQ-32.1 | The command + commit pair | Every figure that depends on the state of the repository carries beside it the command that reproduces it and the commit it was measured at. It is not carelessness on the part of whoever measured: it is a property -- the act of saving it changes it -- so it is born aged, and the only thing that saves it is saying over which tree it was measured. | CQ-32 |
| CQ-32.2 | "It does not reproduce" has to mean one single thing | With the commit beside it, whoever reproduces knows, without asking anybody, whether the different number is a measurement error or the passing of time. Without it both readings are equally reasonable, and a reproduction that decides nothing is not a verification. | CQ-32 |
| CQ-32.3 | Where it can be derived, it is not written | A figure next to a collection the data declares is **derived** and does not carry this pair: the rule of the derived figure already demands that. This pair is for the figure nobody can derive -- one day of measurement, written by hand in prose -- and a reader who reads both rules has to be able to tell which one applies. | CQ-32 |
| CQ-32.4 | A control that goes red for the passing of time switches itself off | The check that watches a measured figure **warns** -- it says the tree has moved past that photograph -- and never goes red for having aged. A gate that is born red switches itself off, and then it watches nothing: that is the reason of the rule and not an exception to it. | CQ-32 |

Switching one off: The record of project_config.switch_off_record, with the id of a face written in its `rule` field. A record whose id resolves neither to a rule nor to a face is a dangling switch-off: red, by the same criterion as a rule switched off without a record.
A rule with any face switched off is never reported as fulfilled. The report says "three of four faces, one switched off with its reason" and never a percentage alone: a partial compliance whose figure reads like a complete one is the silent damage this whole family is about.
On the scoreboard: For a rule that has faces the scoreboard counts faces and not rules, or the two figures of section 12 of the annex stop meaning what they say.

Eighteen of the sixty-three rules have faces (CQ-18: five, CQ-19: four, CQ-20: two, CQ-21: four, CQ-22: four, CQ-23: three, CQ-24: two, CQ-25: four, CQ-26: four, UX-29: five, UX-30: four, UX-31: eight, CQ-27: five, CQ-28: six, CQ-29: three, CQ-30: five, CQ-31: five, CQ-32: four). WHICH rules have faces is derived from this data and is not written here, by the same argument as the count (D-077): read the faces of each rule. What used to be written here was the one exception no data carried: CQ-18 stated five checks with no identifier of their own, so a single one of them could not be switched off and a project that needed one off had to switch off basic accessibility whole. It got its five ids on 2026-11-30 (register PND-082), in the shape added_after_publication describes: new entries with their own since_version, the statement of the rule not edited and its severity not moved. There is no exception left to write here: ask the data.

### The five anchors and the two prior inputs

| anchor | step | what it adds | evaluator |
|---|---|---|---|
| 1 | 5 | every pending item that touches a screen declares its convergence group, its profiles and acceptance criteria per profile | `pendings_profiles` |
| 2 | 8 | the matrix as a test that is seen failing first | `profile_matrix` |
| 3 | 9 | the full CQ catalogue with its adapter and declared thresholds, and the matrix as a gate | `heuristics` |
| 4 | 10 | one manual case per affected profile, derived from the matrix | `manual_cases_per_profile` |
| 5 | 12 | the report says what was measured, what was left warning and which rule is switched off, with reason, author and review date | `heuristics` |

- **the user glossary** (step 2): without it, UX-01 and UX-24 have nothing to compare against. Declared path: `docs/GLOSSARY.md`. The annex requires it when scope is defined. Since 2026-10-26 the step 2 contract asks for it in writing, and since 2026-10-27 the method also declares its canonical path, which the owner decided: the step 2 artifact list carries it like the other three, so a gate can look at the file instead of trusting a checklist. The path is the only thing a consumer may assume; what the file says is read by a person.
- **the list of profiles** (step 2): without it, the B2 matrix gets invented at step 5. Declared path: `docs/PROFILES.md`. Same status as prior input 1: asked for by the step 2 contract since 2026-10-26, with its canonical path declared by the owner on 2026-10-27 and carried as a step 2 artifact.

### The five artifacts

- `docs/CODE_QUALITY.md` (extended): the result per code-quality rule, not a single number
- `docs/USABILITY.md` (new): the result per usability rule and the declared exceptions
- `docs/PROFILE_MATRIX.md` (new): the matrix: a document and the source of the menu at the same time
- `docs/SPEC.md` (new): the specification document, written FROM the specification table and updated in the same pending item that moves it
- `docs/ACCEPTED_RISKS.md` (new): the register of the risks the owner accepted, each one with the mechanism that tells somebody the day the case happens

## The adapters and the thresholds

Layer 2 of Annex H: per frontend family, with what each rule is measured and with which default threshold. Whatever the annex declares is here; whatever the annex leaves to the project is published as UNDECLARED, never with an invented value. The tool names in the example of the annex (section 7) are illustrative and are therefore NOT copied here: a tool named in this data would read as a default, and it is not one.

| frontend family | column in the annex | rules that do not apply |
|---|---|---|
| `react-vite` | spa | - |
| `next` | spa | - |
| `angular` | spa | - |
| `server-templates` | server-templates | - |
| `mobile-native` | mobile-native | - |
| `cli` | cli | CQ-17, CQ-18 |

| threshold | rule | value | declared? | who declares it |
|---|---|---|---|---|
| `lines_per_file` | CQ-03 | 300 | yes, annex | the core of the annex |
| `lines_per_function` | CQ-03 | 40 | yes, annex | the core of the annex |
| `paths_per_function` | CQ-04 | - | **no** | the owner |
| `minimum_coverage` | CQ-08 | - | **no** | the ratchet, over what is measured |
| `mutation_target` | CQ-09 | - | **no** | the owner, once the project has real users |
| `end_users_outside_the_organisation` | CQ-18 | - | **no** | the owner |
| `acceptable_data_loss_window` | CQ-22 | - | **no** | the owner |
| `minimum_text_size` | CQ-26 | - | **no** | the owner |
| `minimum_tap_target` | CQ-26 | - | **no** | the owner |
| `screen_sizes` | CQ-26 | - | **no** | the owner |
| `layout_proportion` | UX-30 | golden_ratio | yes, annex | the core of the annex |
| `accepted_licences` | CQ-27 | - | **no** | the owner |

**it is reported as an undeclared threshold. No approximating, no silent inheriting and no inventing: the same rule as the sizing of the architecture step.**

## The project configuration

The shape of the per-project configuration that the gate reads (layer 3 of Annex H). It lives in the project, never inside a prompt (D-046), and these are the field names a consumer tool has to write and read. Declared here so no tool has to guess them.

| field | what it holds |
|---|---|
| `frontend` | Id of the adapter family (see gates/adapters.json families). |
| `real_users` | Boolean. Rules with applies_if real_users only run where it is true, and that is scope, not an exception. |
| `switches` | One entry per rule group: true, or an object { on: false, reason, authorized_by, review_date }. |
| `switched_off` | List of individual rules switched off, each with the full record. |
| `thresholds` | Declared values, by threshold id. Whatever is not here is reported as undeclared, never invented. |
| `tools` | Tool names and versions actually used, for the ruleset fingerprint. |
| `communication_depth` | One of `project_config.enums.communication_depth` -- beginner, decision_maker or technical: the technical depth at which the agent speaks to the owner (UX-28). Undeclared means decision_maker, and the agent says which one it is using. |
| `coverage_depth` | One of `project_config.enums.coverage_depth` -- demo, production or enterprise: how far the coverage of cases has to go (UX-31). The owner declares it and the method does not invent it: undeclared is reported as undeclared and never as covered, and the agent asks for it before it enumerates. It is not a quality level, it is a scope: what changes with it is how much of the casuistry comes in, never whether the cases get enumerated. |

The value list of every field above that names one, resolved here so a consumer does not have to guess it. It is not transcribed: the lists are declared once in the sources and the published block is derived from them, so a field that names an enum which does not exist is refused by the validator. Written this way on 2026-10-27: the field above said "One of communication_depth" and no key of the published file carried that name, so a tool that wanted to validate the declared depth had to guess the three values and could see only two of them mentioned in prose -- a partial list that reads as complete, which is worse than none (PND-059).

| enum | values |
|---|---|
| `project_config.enums.communication_depth` | `beginner`, `decision_maker`, `technical` |
| `project_config.enums.coverage_depth` | `demo`, `production`, `enterprise` |

The switch-off record is `rule`, `reason`, `authorized_by`, `review_date`. Without it: red, and the ruleset is invalid: the scoreboard emits no figures at all (D-046, D-047).

## The scoreboard

Two figures, never one (D-047). Switching a rule off **raises** compliance and **lowers** coverage,
so with a single figure the shortest path to a better number is to stop measuring.

| figure | formula | how it moves |
|---|---|---|
| compliance | `rules_passing / rules_active` | goes up when something is fixed |
| gate_coverage | `rules_active / rules_declared` | goes down when a rule is switched off |

Ruleset fingerprint on every record: `catalog_version`, `rules_active`, `rules_switched_off`, `adapter`, `tool_versions`.
Ratchet over compliance: it goes down only with a recorded decision.
Out of the percentage, because a person judges it: CQ-29, CQ-30, UX-06, UX-07, UX-27, UX-28, UX-29, UX-30, UX-31, every manual case.
The scoreboard **does not close blocks**, and an invalid ruleset emits no figures at all.

Order in the step 12 report: binary verdict -> the two figures -> what is switched off and until when -> movement against the previous block with its cause.

## The decisions that govern this

D-050 (the method owns the definition of the gates), D-051 (the data layer and this document are
published in English), and the Annex H ones: D-043, D-044, D-045, D-046, D-047, D-048, D-049, D-070, D-078, D-087, D-089, D-095, D-096, D-097, D-099, D-101, D-102, D-105, D-109, D-110. They are in the
[decision register](DECISIONES.md), written in Spanish, which is the language of the method.
