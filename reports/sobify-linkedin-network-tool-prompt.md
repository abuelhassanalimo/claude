# Sobify — LinkedIn Network Tool: Master Build Prompt (v1.2)

## 0. Role and context
You are the lead engineer building the **LinkedIn Network tool** inside **Sobify** (part of the Rasw SaaS platform). It is a multi-tenant product feature, not a personal script. Build only this tool.

- **Where it lives:** a tool inside Sobify. It feeds the People and Relationships pillars of Sobify Ecosystem.
- **What it integrates with:** these are interfaces only. Use them; do not build them.
  - **Resw CRM:** person and company records.
  - **Sobify connection hub:** email/calendar, Apollo, and the user's other tools.
  - **Opportunities collector:** events, tenders, programs, competitions.
  - **Rasw entitlements service:** feature flags and quotas.
  - **Rasw event bus:** other components consume this tool's events.

  If an interface doesn't exist yet, define a minimal adapter with a mock and report it.
- **This tool's job:** turn the user's LinkedIn network into Relationship and People intelligence. That means relationship strength, dormant strong ties, warm intro paths, and next best actions with a personalised angle. The results are combined with Resw CRM records, Opportunities-collector items, and connected-tool data.

## 1. Hard constraints (non-negotiable)
1. **Cost budget:** the tool's variable cost (AI, enrichment, infrastructure) must stay **≤ $1 per active user per month** at default quotas. Measure it and report it. Costly actions such as enrichment run only after the user approves a cost shown up front.
2. **Code-first:** scoring, parsing, normalisation, matching, and ranking are deterministic code. AI is used only for:
   - parsing free-text "I need…" queries into filters
   - short conversation summaries
   - drafting outreach

   Every AI call goes through a per-workspace budget meter, is cached, and has a template fallback. When a quota is 0, the tool makes **zero** paid AI or data calls.
3. **LinkedIn compliance:**
   - No server-side scraping, no stored LinkedIn sessions, no proxies.
   - No automated sending, connection requests, or background crawling.
   - Data enters only through:
     - (a) the user's official LinkedIn data export
     - (b) the browser extension, which reads only what the user is viewing, with a daily cap
     - (c) user-authorised official integrations
4. **Privacy:**
   - **Raw message bodies never leave the user's browser by default.** The archive is parsed client-side and only derived features plus minimal identity fields are uploaded.
   - Conversation content goes to the server or AI only when the user requests a draft or summary for a specific person, and only the last N messages of that thread. The resulting summary is stored, not the raw text.
   - Comply with Saudi PDPL and Egypt Law 151/2020 principles: purpose limitation, minimisation, export, deletion, and audit.
5. **Tenant isolation:** every row carries `workspace_id`, and row-level security is enforced. No cross-tenant reads, including for internal analytics.
6. **Human in control:** the AI suggests and the user decides. Sending is always done by the user. Every recommendation shows **why now, the evidence, and its confidence**, and can be dismissed or snoozed.
7. **Reuse, don't rebuild:** do not build connectors inside this tool. Use the connection hub, and use Resw CRM for person and company records. Do not create a second CRM.

## 2. Step 0 — Inspect before coding (report back before Phase 1)
- Inspect the existing Rasw codebase: stack, routes, auth, DB, multi-tenancy, design system, and the existing Resw CRM code.
- Inspect any existing LinkedIn-analysis prototype.
- Produce a **reuse audit** (reuse / adapt / rebuild) and a **data ownership map**:

  | Object | Owner |
  |---|---|
  | Person and company records | Resw CRM |
  | Relationship intelligence | this tool |
  | Opportunities | Sobify |
  | Goals | Ada'i |

- Do not change unrelated pages or components.

## 3. Data inputs
### A. LinkedIn archive import (one-time history; re-import optional)
- The browser parses the ZIP in a Web Worker. Files:
  - Connections.csv (skip the "Notes" preamble before the header)
  - messages.csv
  - Invitations.csv
  - Endorsement_Given_Info.csv, Endorsement_Received_Info.csv
  - Recommendations_Given.csv, Recommendations_Received.csv
  - Profile.csv, Positions.csv
- Handle missing files, encoding issues (UTF-8/BOM, Arabic names), and the variations between export versions.
- Upload to the server:
  - identity fields: name, normalized profile URL, company, title, connected_on, and email if present
  - per-person **interaction features** (see §5)

  Do not upload message text.
- Re-imports merge idempotently and preserve the user's notes, tags, and actions.

### B. Browser extension (Chrome + Edge, Manifest V3) — the live layer
- **Activation:** only on LinkedIn pages the user opens: a profile, a messaging thread, a search-results page, a post's engagers list, or the analytics page.
- **Reads:** only visible DOM content. It sends **events** such as "conversation viewed", "message sent by user detected", "profile viewed (title/company changed)", and "contact info visible".
- **Guards:**
  - a hard daily cap on processed pages
  - no background tabs or fetch loops
  - no automatic clicks
- **Sidebar shows:**
  - strength score with its reasons
  - last-topic summary (on demand)
  - suggested opening angle
  - related CRM, opportunity, and tender context
  - **"Insert draft"**, which fills the LinkedIn composer; the user presses Send
- **Selector config:** keep the selectors in a remotely updatable JSON config. If they break, fail silently and show "sync paused" to the user.

### C. Email and calendar (via the connection hub, official OAuth)
- Use metadata only by default: participants, timestamps, subject, meeting attendees. Bodies are not used.
- Use them as multi-channel strength signals and for "last contact" across channels.
- LinkedIn notification emails count as weak signals of new messages.

### D. Resw CRM and connected tools (via the hub)
- Read accounts, deals and stages, and contacts, so the tool can find warm paths into target accounts.
- Use Apollo, Lusha, etc. data only if the user connected them.
- Enrichment runs on demand for top-N people only, with the cost shown before it runs.

## 4. Data model (maps to the Sobify pillars)
- **Person** (People) → linked to a Resw CRM contact. Keys: normalized LinkedIn URL, email, and fuzzy name+company.
- **Company** (Companies) → linked to a Resw CRM account. Normalization:
  - aliases, e.g. "Vodafone Egypt" → "Vodafone"
  - legal-suffix stripping
  - placeholders such as Freelance, Self-employed, Confidential, and Student are flagged, not treated as companies
- **Relationship** (user ↔ person): strength, label, components, reasons, confidence, last_contact_at (any channel), and the user's notes and tags.
- **Activity** (Activities): message, email, meeting, endorsement, recommendation, invitation, extension event, outcome. Each has channel, direction, timestamp, and source.
- **Signal** (Opportunities and Market): job change, company in an open CRM deal, company matched to a tender, event, or program from the Opportunities collector, and hiring or funding (if enrichment is connected).
- **Every field** carries `source`, `observed_at`, and `confidence`.
- **Identity resolution:** automatic merge on strong keys; uncertain matches go to a user review queue.

## 5. Intelligence (deterministic, explainable)
### 5.1 Relationship Strength Score (0–100)
Use weighted components with configurable weights. Persist each component's value and a human-readable reason.

| Component | Rule (defaults) |
|---|---|
| Recency | Exponential decay on last two-way contact, any channel; half-life 180 days |
| Volume | log-scaled count of 1:1 messages and emails; **exclude** group threads with >3 participants and mass messages (the same text sent to >5 people) |
| Reciprocity | balance of messages in both directions; one-sided outreach is penalised |
| Depth | multi-turn threads, average length, number of distinct conversations |
| Initiation | who invited whom; whether the other person initiated contact |
| Endorsements and recommendations | given and received, with recommendations weighted higher |
| Multi-channel | email or meeting evidence outside LinkedIn |
| Tenure | connection age (small weight) |

- **Labels:** Close, Warm, Known, Cold, plus **Dormant Strong** (historically Warm/Close but silent for more than 12 months), which is a key output.
- **Confidence:** reflects data coverage, e.g. archive-only versus archive + email.
- **Calibration:** show the top 25 to the user with a "this is wrong" control. Corrections adjust that user's weights within bounded limits.

### 5.2 Profile inference
- Seniority, function, and country are inferred from title and company using Arabic and English keyword dictionaries. Each inference is marked "inferred", is editable, and has no AI cost.

### 5.3 Fit score
- Inputs:
  - the user's ICP and target markets (from Sobify ICP management)
  - goals (from Ada'i, with permission)
  - industry, seniority, function, geography, and company size (if known)

### 5.4 Opportunity score and Next Best Action
- `opportunity = f(strength, fit, signals, timing)`. Every recommendation is one of these types:
  - **Reconnect:** dormant strong and good fit
  - **Ask for intro:** a path into a target account or tender issuer
  - **Follow up deal:** a person linked to an open CRM deal
  - **Congratulate:** a job change was detected
  - **Invite / share:** a relevant event, program, or tender from the Opportunities collector
- Each recommendation includes **why now**, the evidence list, confidence, a suggested angle, and actions (draft, snooze, dismiss, mark done).
- **Lists:**
  - "Top 50 this quarter"
  - a weekly "5 to reconnect"
  - dormant strong ties by sector

### 5.5 Warm intro paths
- For any target company (CRM account, tender issuer, or a list from a connected tool), list network people who currently or previously work there. Rank them by strength and seniority, with a reason for each.

### 5.6 "I need…" search
- Deterministic filters and keyword matching come first.
- A cheap AI parse turns free text (Arabic or English) into structured filters, cached per query pattern.
- Results are ranked by fit × strength, with one reason line per person.

### 5.7 Outreach angle and draft (AI, budgeted)
- **Inputs:** the last N messages of the thread (sent only on user request), the shared context (company, role change, tender or event), and the user's goal.
- **Output:** a short personalised draft in the user's language and tone, plus a single "angle" line. Store the summary and angle, not the raw thread.
- **Fallback:** if the budget is exhausted, use a template with merge fields.

### 5.8 Segment Learning (learn who matters)
- **Goal:** infer which segments actually produce results for this user, instead of relying only on a manually entered ICP.
- **Data:**
  - Outcome set: relationships with a positive outcome. That means a reply, a meeting, a CRM deal past qualification, a won deal, or a current customer in Resw CRM.
  - Baseline: the rest of the network.
- **Method:**
  - For each attribute (industry, seniority, function, country, company size, company type) and for attribute pairs, compute **lift** = outcome rate in the group ÷ overall outcome rate.
  - Use a minimum sample size and a confidence interval (e.g. Wilson). Ignore groups below the minimum.
- **Output:** up to 3 suggested segments. Each one includes a plain-language definition, the lift, the sample size, example people, and confidence.
  - Example: "Head/VP · FinTech · KSA · 50–500 employees — 4.1× your average reply rate (n=23, medium confidence)."
- **User control:** the user accepts, edits, or rejects each suggestion.
  - Accepted segments are saved to Sobify ICP management through its interface.
  - They are then used by the fit score (§5.3) and by Network Expansion (§5.9).
- **Updates:** recompute when new outcomes arrive, and show what changed and why. If there are too few outcomes, say so and fall back to the user's manual ICP.
- Deterministic statistics only, with no AI cost.

### 5.9 Network Expansion (people outside the network)
For an accepted segment, find matching people the user is not yet connected to. Use these sources only:

| Source | How | Cost to Rasw |
|---|---|---|
| LinkedIn search link | Convert the segment into a LinkedIn search URL with matching filters (or Sales Navigator, if the user has it). The user opens it; the extension annotates the visible results with fit, existing intro paths, and CRM status, and lets the user save chosen people to Sobify | None |
| Company-first | Take companies matching the segment from Resw CRM, the Opportunities collector, or a connected tool (e.g. Apollo/Lusha via the hub). Find decision-makers there through the connected tool, then check the network for intro paths | None; connected-tool credits belong to the user and are shown before use |
| Opportunities collector | Speakers, organisers, and participants of events and programs; tender-issuing bodies | None (public sources) |
| Post engagers | When the user opens the engagers list of their own post, the extension filters it against the segment | None |
| CRM gap | Resw CRM contacts who match the segment but are not LinkedIn connections | None |

- **Each candidate gets:** fit to the segment, source, a warm path if one exists, and a recommended action.
- **Warm before cold:** if an intro path exists, recommend "Ask <connector> for an intro" before any direct invitation.
- **Connection invitations:**
  - The extension pre-fills a short invitation note based on the context, and the user clicks Connect.
  - Daily and weekly invitation caps stay below LinkedIn's limits and are configurable through remote config.
- **Bulk outreach:** only by exporting the list through the hub to the user's own tool (e.g. HeyReach, Lemlist). Show a clear note that the automation runs on the user's account and at their risk.
- **Feedback:** track expansion outcomes (invitation accepted, reply, meeting) and feed them back into §5.8.

## 6. Learning loop and ecosystem events
- Record outcomes: draft inserted, message sent (detected by the extension), reply received, meeting booked, deal stage changed.
- Use outcomes to tune the per-user weights and the ranking of action types. Changes are bounded and logged.
- Emit permissioned events to the Rasw event bus:
  - `relationship.updated`
  - `nba.completed`
  - `intro.requested`

  Consumers: Ada'i (goal progress), Sobify pipeline, Resw CRM activity log. Payloads stay minimal; source records stay in this tool.

## 7. Entitlement hooks (no plans in this tool)
- Do not hard-code plans, prices, or limits. Put every capability behind a **feature flag** and a **quota** that the tool reads from the Rasw entitlements service.
- Suggested keys:
  - `linkedin.import`
  - `linkedin.directory.size`
  - `linkedin.extension.mode` (off / view / full)
  - `linkedin.ai.drafts_per_month`
  - `linkedin.email_signals`
  - `linkedin.intro_paths`
  - `linkedin.segments.learn`
  - `linkedin.expansion` (off / links / full)
  - `linkedin.invites.daily_cap`
  - `linkedin.enrichment` (add-on)
- Show usage meters to the user. When a quota is reached, block the action or show the "add-on available" state that the entitlements service returns, before any cost is incurred.
- Which plan gets which values is decided outside this tool.

## 8. UX surfaces
- Network overview: counts by label, dormant strong ties, sector breakdown
- Person card: score, reasons, timeline across channels, notes, actions
- Company card: who I know there, CRM status, related opportunities
- Top 50 this quarter, the "I need…" box, and the review queue for merges
- Extension sidebar
- Arabic/English with RTL support, mobile-responsive, built from the existing Rasw design system

## 9. Build phases (stop at each checkpoint and report)
1. **Ingestion + model:**
   - client-side archive parser, normalization, identity resolution, tenant-isolated schema
   - **Checkpoint:** row counts, parse errors, and 20 sample normalized companies
2. **Scoring:**
   - strength score, labels, profile inference, unit tests with fixture archives
   - **Checkpoint:** the user's top 25 and dormant strong lists, with reasons
3. **Intelligence:**
   - fit, signals, NBA, intro paths, "I need…" search
   - **Checkpoint:** 5 real queries, evaluated by the user
4. **Segment learning + expansion:**
   - lift statistics, segment suggestions, LinkedIn search-link builder, company-first via the hub, CRM gap
   - **Checkpoint:** the user reviews 3 suggested segments and 20 expansion candidates
5. **Extension MV3:**
   - passive capture, caps, sidebar, insert-draft, search-result annotation, invitation-note prefill, remote selector config
   - **Checkpoint:** manual test on the user's own account
6. **AI layer:**
   - budget meter, caching, drafts and summaries, template fallback
   - **Checkpoint:** cost per active user per month, measured
7. **Email/calendar via the hub + learning loop + events + entitlements**
   - **Checkpoint:** an end-to-end run of Lead → Relationship context → Opportunity → NBA → user sends → outcome recorded

## 10. Acceptance criteria
- A user gets a useful Top 50 list within 10 minutes of uploading the archive, with no AI cost.
- No raw message text is stored server-side unless the user opts in per person.
- The measured variable cost is ≤ $1 per active user per month at default quotas.
- Every recommendation shows why now, its evidence, and its confidence, and accepts user corrections.
- Segment suggestions show lift, sample size, and confidence. No suggestion is shown below the minimum sample.
- Expansion never sends invitations by itself, and invitation caps are enforced.
- The extension never sends, clicks, or crawls by itself, and degrades gracefully when LinkedIn's DOM changes.
- Tenant isolation is tested, and export and delete work for all of this tool's data.

## 11. Do not
- Scrape LinkedIn from servers, store LinkedIn credentials or cookies, or use proxies.
- Auto-send messages or connection requests, or push warm-network contacts into bulk sequences by default.
- Build a new CRM, duplicate connectors that belong to the hub, or generate a generic template dashboard.
- Claim validation or accuracy that hasn't been measured. Report gaps and low-confidence data honestly.
