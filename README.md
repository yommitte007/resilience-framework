# Infrastructure Resilience Framework

A free, static, single-page web tool. A self-assessment for airports, air
navigation service providers, transport hubs, and other operators of
critical infrastructure. It checks four pillars that have to work together:
aviation operational systems, cybersecurity controls, monitoring and
visibility, and incident response. The result is a score out of 100, a score
for each pillar, and a prioritised action plan with a practical next step and
a link to official guidance for every gap. The results can then be turned
into a written incident response plan, tailored to the user's answers, shown
on the page and downloadable as a Markdown file.

No backend, no build step, no tracking, no external requests. Everything
runs in the browser. Nothing entered is sent anywhere.

## Files

- `index.html` - page, introduction, framework diagram, questions, results,
  plan builder, limits, and sources
- `style.css` - styling, mobile friendly, print styles
- `app.js` - questions, scoring, action plan, plan generator, page wiring.
  The scoring and the plan generator are exported so they can be tested
  from Node (`node test.js`).
- `test.js` - local test suite (81 checks; not part of the deployed site)

## The framework

The four pillars come from the user's own proposal: an integrated
infrastructure resilience framework that combines aviation operational
systems, cybersecurity controls, monitoring technologies, and incident
response capabilities, to improve visibility across critical systems, support
faster identification of operational issues, and strengthen overall
infrastructure reliability. The diagram on the page shows the four pillars
holding up resilient operations, which in turn give three outcomes: see what
is happening, spot problems faster, and keep services running.

## Sources (verified 10 December 2026)

Each source was checked against the original publication or an official
page, and every guidance link on the page was fetched and returned HTTP 200
on 10 December 2026, except the security.gov.uk CAF introduction page,
which returned 403 to a scripted fetch (bot protection) and is not linked
from the page.

- **NIST Cybersecurity Framework 2.0** (CSWP 29, February 2024).
  Contributed the overall structure of the assessment: six functions,
  Govern, Identify, Protect, Detect, Respond, Recover. The questions on
  asset inventory, access control, patching, monitoring, and response map
  to Identify, Protect, Detect, and Respond. Linked from the page at
  https://www.nist.gov/cyberframework
- **NIST SP 800-160 Vol. 2 Rev. 1, Developing Cyber-Resilient Systems**
  (December 2021). Contributed the resilience idea itself: four goals,
  Anticipate, Withstand, Recover, Adapt, and eight supporting objectives.
  This is why the tool is scored as resilience (keeping services running)
  rather than as a security checklist. Linked at
  https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final
- **NIST SP 800-61 Rev. 2, Computer Security Incident Handling Guide**
  (August 2012). Contributed the incident response pillar and the plan
  generator: the four-phase lifecycle, Preparation, Detection and Analysis,
  Containment, Eradication and Recovery, Post-Incident Activity. Linked at
  https://www.nist.gov/publications/computer-security-incident-handling-guide
  Note: NIST published Revision 3 in April 2025, which reframes incident
  response around the six functions of the Cybersecurity Framework 2.0.
  This tool keeps the Rev. 2 four-phase lifecycle, which is the structure
  most response plans still follow.
- **CISA, Incident Response Plan (IRP) Basics** (1 February 2024).
  Contributed the plan generator: an incident response plan is a written
  document, formally approved by the senior leadership team, that helps an
  organisation before, during, and after a confirmed or suspected security
  incident. It names three roles, an incident manager who leads and does
  no technical work, a technical manager who is the subject matter expert,
  and a communications manager for reporters and external stakeholders.
  It also says to print the plan and the contact list, to review the plan
  quarterly, and to hold a blameless retrospective after an incident.
  Linked at
  https://www.cisa.gov/resources-tools/resources/incident-response-plan-irp-basics
- **NCSC Cyber Assessment Framework, version 4.0** (August 2025).
  Contributed the outcome-based approach and several questions: four
  objectives (A managing security risk, B protecting against cyber attack,
  C detecting cyber security events, D minimising the impact of incidents)
  and 14 principles, including A3 asset management, A4 supply chain, B2
  identity and access control, B5 resilient networks and systems, C1
  security monitoring, D1 response and recovery planning, and D2 lessons
  learned. Principle D1 (outcomes D1.a response plan, D1.b response and
  recovery capability, D1.c testing and exercising) is why the plan must
  be reachable during a disruption and exercised regularly. Principle D2
  (outcomes D2.a post incident analysis, D2.b using incidents to drive
  improvements) is why the plan ends with a blameless review whose actions
  are tracked to completion. Linked at
  https://www.ncsc.gov.uk/collection/cyber-assessment-framework
- **CISA, Critical Infrastructure Security and Resilience**, including the
  CI Fortify guidance (May 2026) on isolation and recovery for operators:
  know which operational assets are vital, keep business continuity plans
  that allow isolated operation, document systems, keep backups, and
  practise replacing systems and switching to manual operation. Linked at
  https://www.cisa.gov/topics/critical-infrastructure-security-and-resilience
- **ICAO Aviation Cybersecurity Guidance Material**, including Annex 17
  Standard 4.9.1 on aviation cybersecurity, Chapter 18 of the Aviation
  Security Manual (Doc 8973, Restricted), the Air Traffic Management
  Security Manual (Doc 9985, Restricted), and the Cybersecurity Policy
  Guidance on protecting the resilience of civil aviation critical
  infrastructure. Linked at
  https://www.icao.int/aviation-cybersecurity/guidance-material
- **UK CAA CAP1244, Guidance for UK airports** (2014). Contributed the
  airport disruption principles used in the operational pillar:
  collaboration with other organisations at the airport, identification and
  management of risks, contingency measures, communication with
  passengers, practising procedures, and learning lessons. Linked at
  https://www.caa.co.uk/data-and-publications/publications/documents/content/cap1244/

Nothing was invented: no standard, requirement, or figure is quoted that
does not come from one of the sources above. Where a source is restricted
(ICAO Doc 8973 and Doc 9985), the page links to the public ICAO guidance
material page rather than to the restricted document.

## Questions

24 questions, 6 per pillar, each answered Yes, Partly, or No.

- Pillar 1, Aviation operational systems: system inventory; maintenance
  schedule and spares; backup power load testing; alternative communication
  paths; maintenance and configuration records; degraded-mode procedures.
- Pillar 2, Cybersecurity controls: multi-factor authentication; network
  segmentation between operational and corporate systems; patching and
  mitigation; access review; offline or immutable backups with tested
  restoration; supplier and vendor remote access.
- Pillar 3, Monitoring and visibility: central logging; alerts to a named
  person on duty; system health dashboard; knowing what is connected;
  routine review of logs and alerts; log retention.
- Pillar 4, Incident response: written plan covering cyber and operational
  disruption; named incident lead and deputies; communication procedures;
  exercises and drills; post-incident review with tracked actions; practised
  recovery and manual operation.

## Scoring

Each question has a weight: 3 for high impact, 2 for medium impact. Each
pillar totals 15, so all four pillars count equally, and the total is 60.
Yes earns the full weight, Partly earns half, No earns nothing. The score
is 100 times earned weight divided by 60, rounded to a whole number.
Per-pillar scores are percentages of that pillar's 15.

Maturity bands:

- 85 to 100, Resilient
- 65 to 84, Developing
- 40 to 64, Vulnerable
- 0 to 39, At risk

The action plan lists items that are not in place first, then items that
are only partly in place. Within each group, items are ordered by weight
(highest impact first), then by pillar order. Every action has a practical
next step and a link to the official guidance behind it.

## The incident response plan generator

After the results, the user can fill in optional details (organisation
name, incident lead, two deputies, technical manager, communications
manager, and up to four key contacts) and generate a written incident
response plan. The plan is shown on the page, can be downloaded as a
Markdown file generated client-side with a Blob, and is included when the
results are printed.

The plan has nine sections:

1. Purpose and scope (Preparation)
2. Roles and responsibilities (Preparation)
3. Severity levels (Preparation)
4. Detection and reporting (Detection and Analysis)
5. Communication (all phases)
6. Containment, eradication and recovery (Containment, Eradication and Recovery)
7. Review and lessons learned (Post-Incident Activity)
8. What to fix first: your gaps
9. Testing and keeping the plan current

The plan adapts to the answers. The gaps section lists the user's gaps in
the same priority order as the action plan. Notes are added where the
answers show a missing piece: no named incident lead, no central log, no
tested backups, no degraded-mode procedure, no practised recovery, no
exercises, no post-incident reviews, no written communication procedure.
Roles and contacts left blank are shown as "Not yet assigned" or "No
contacts have been added yet", never filled in with a guess. The four
severity levels are a practical scale written for this tool; NIST SP 800-61
Rev. 2 does not prescribe severity levels.

The page states plainly, in the plan itself and next to the generator, that
the plan is a starting template, not a finished or compliant plan, and that
the user must adapt it to their organisation and get it approved through
their own governance before relying on it.

## How it differs from the small business cyber health check

That tool is for small businesses and follows the NCSC Small Business Guide
and Cyber Essentials: backups, passwords, updates, phishing, Wi-Fi, and
staff access. This tool is for aviation and critical infrastructure
operators: navigation aids, backup power, degraded-mode operation, IT and
OT segmentation, central logging, and incident response with exercises and
manual fallback. The questions, the language, the scoring bands, and the
guidance links are all different, and the page says who it is for.

## Run locally

    python3 -m http.server 8000
    # open http://127.0.0.1:8000/
    node test.js

## Test results (10 December 2026)

- `node --check app.js` passed. No em dashes in any user-facing copy
  (checked in index.html, app.js, style.css, test.js and README.md).
- `node test.js`: 81 checks, all passed.
  - Structure: 24 questions, 6 per pillar, each pillar weight 15, total
    weight 60. Every question has an action and a real guidance link.
  - Scoring: all Yes gives 100, all No gives 0, all Partly gives 50,
    unanswered counts as No. One pillar all Yes and the rest No gives 25
    overall, 100 for that pillar and 0 for the others.
  - Band boundaries: 85 Resilient, 84 Developing, 65 Developing, 64
    Vulnerable, 40 Vulnerable, 39 At risk.
  - Action plan ordering: with a weight 3 No, a weight 2 No, a weight 3
    Partly and a weight 2 Partly, the plan comes out in exactly that
    order. All Yes gives an empty plan.
  - Plan generator: all No gives a plan with all 24 gaps in the same
    order as the action plan; all Yes gives a plan with no gap actions
    and a statement that all items are in place; a mixed set gives only
    the matching gaps; typed role names, organisation name and contacts
    appear in the plan text and HTML; blank roles are flagged as not yet
    assigned and empty contacts are flagged; four severity levels are
    present; all four NIST phases are present; the plan has nine sections;
    the plan carries the assessment score and the starting-template
    disclaimer; user input is escaped in the plan HTML.
- All three site files served HTTP 200 locally.

## Not done (for the parent agent)

- Not deployed. The live site still serves the assessment-only version;
  this addition needs a push and an auto-deploy before it is live.
- Not tested in a real browser (no browser access from this session).
  The plan form, generate and download buttons, plan display, and print
  layout need a live browser check before launch.
- The tool is a self-assessment, not an audit or certification. The page
  says this plainly, with four stated limits. The generated plan is a
  starting template, not a finished or compliant plan, and the page says
  so in the plan itself.
