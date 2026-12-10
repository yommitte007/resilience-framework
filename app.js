// Infrastructure Resilience Framework
// Assessment data and scoring. Exported for Node testing.

var LINKS = {
  nistCsf: { label: "NIST Cybersecurity Framework 2.0", url: "https://www.nist.gov/cyberframework" },
  nist160: { label: "NIST SP 800-160 Vol. 2, Developing Cyber-Resilient Systems", url: "https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final" },
  nist61: { label: "NIST SP 800-61, Computer Security Incident Handling Guide", url: "https://www.nist.gov/publications/computer-security-incident-handling-guide" },
  cisa: { label: "CISA, Critical Infrastructure Security and Resilience", url: "https://www.cisa.gov/topics/critical-infrastructure-security-and-resilience" },
  ncscCaf: { label: "NCSC Cyber Assessment Framework", url: "https://www.ncsc.gov.uk/collection/cyber-assessment-framework" },
  icao: { label: "ICAO Aviation Cybersecurity Guidance Material", url: "https://www.icao.int/aviation-cybersecurity/guidance-material" },
  caa: { label: "UK CAA CAP1244, Guidance for UK airports on disruption", url: "https://www.caa.co.uk/data-and-publications/publications/documents/content/cap1244/" }
};

var PILLARS = [
  { id: "ops", name: "Aviation operational systems", short: "Operational systems",
    desc: "The communications, navigation aids, surveillance, and power systems that safe operations depend on, and how they are kept running." },
  { id: "cyber", name: "Cybersecurity controls", short: "Cybersecurity controls",
    desc: "The controls that keep operational systems and data safe from attack and misuse." },
  { id: "monitor", name: "Monitoring and visibility", short: "Monitoring and visibility",
    desc: "Knowing what is connected, what is happening, and what is failing, in time to act." },
  { id: "ir", name: "Incident response", short: "Incident response",
    desc: "Being ready to respond, communicate, recover, and learn when something goes wrong." }
];

// weight 3 = high impact, 2 = medium impact. Each pillar totals 15, so all four pillars count equally.
var QUESTIONS = [
  // Pillar 1: Aviation operational systems
  { id: "ops1", pillar: "ops", weight: 3,
    text: "You have a current inventory of your critical operational systems: communications, navigation aids, surveillance, and power.",
    action: "List every system that safe operation depends on, with its owner and location, and review the list each quarter.",
    link: "ncscCaf" },
  { id: "ops2", pillar: "ops", weight: 2,
    text: "Navigation aids and communication equipment are maintained on a written schedule, and critical spares are held on site.",
    action: "Put maintenance dates and spares on a single schedule and check it monthly so nothing slips.",
    link: "caa" },
  { id: "ops3", pillar: "ops", weight: 3,
    text: "Backup power (UPS and generators) is tested regularly under load, not just switched on.",
    action: "Run a load test on backup power at least twice a year and record the result.",
    link: "caa" },
  { id: "ops4", pillar: "ops", weight: 2,
    text: "There is an alternative communication path if the primary link fails, for example a second bearer, a radio link, or a satellite link.",
    action: "Identify one fallback path for each critical link and test that it works.",
    link: "cisa" },
  { id: "ops5", pillar: "ops", weight: 2,
    text: "Maintenance, calibration, and configuration records are kept up to date and stored where the duty team can reach them.",
    action: "Keep one current copy of each record with the duty team and one copy off site.",
    link: "nistCsf" },
  { id: "ops6", pillar: "ops", weight: 3,
    text: "Written degraded-mode procedures say how to keep operating safely when a system fails, including when to switch to manual operation.",
    action: "Write a one-page degraded-mode procedure for each critical system and walk the duty team through it.",
    link: "cisa" },
  // Pillar 2: Cybersecurity controls
  { id: "cyber1", pillar: "cyber", weight: 3,
    text: "Multi-factor authentication is required for all remote access and all privileged accounts.",
    action: "Turn on multi-factor authentication for every remote and privileged account, with no exceptions.",
    link: "ncscCaf" },
  { id: "cyber2", pillar: "cyber", weight: 3,
    text: "Operational systems are segmented from the corporate network, with only approved connections between them.",
    action: "Map the connections between operational and corporate networks and close every one that is not approved.",
    link: "nistCsf" },
  { id: "cyber3", pillar: "cyber", weight: 2,
    text: "Operational systems are patched or mitigated on a schedule, including systems that cannot be patched easily.",
    action: "Keep a patch list for operational systems and record a mitigation for anything that cannot be patched.",
    link: "nistCsf" },
  { id: "cyber4", pillar: "cyber", weight: 2,
    text: "Access is reviewed regularly and removed promptly when staff change roles or leave.",
    action: "Review access every quarter and remove accounts on the day someone leaves.",
    link: "ncscCaf" },
  { id: "cyber5", pillar: "cyber", weight: 3,
    text: "Backups of system configurations and critical data are kept offline or immutable, and restoration has been tested.",
    action: "Take one backup offline, restore it in a test, and record how long it takes.",
    link: "cisa" },
  { id: "cyber6", pillar: "cyber", weight: 2,
    text: "Supplier and vendor remote access is controlled, time limited, and monitored.",
    action: "List every supplier with remote access, give each an expiry date, and review the list monthly.",
    link: "ncscCaf" },
  // Pillar 3: Monitoring and visibility
  { id: "mon1", pillar: "monitor", weight: 3,
    text: "Operational and security events are logged centrally, in one place the duty team can see.",
    action: "Send logs from all critical systems to one central store the duty team can search.",
    link: "ncscCaf" },
  { id: "mon2", pillar: "monitor", weight: 3,
    text: "Alerts go to a named person or team on duty, not to an inbox nobody watches.",
    action: "Give every alert a named owner on each shift and test that alerts reach them.",
    link: "nistCsf" },
  { id: "mon3", pillar: "monitor", weight: 2,
    text: "A dashboard or status board shows the health of critical systems at a glance.",
    action: "Build one status view that shows green, amber, or red for each critical system.",
    link: "nistCsf" },
  { id: "mon4", pillar: "monitor", weight: 3,
    text: "You know what is connected to your operational network, including devices added without approval.",
    action: "Scan the operational network regularly and chase down anything you cannot account for.",
    link: "ncscCaf" },
  { id: "mon5", pillar: "monitor", weight: 2,
    text: "Logs and alerts are reviewed on a routine schedule, not only after something goes wrong.",
    action: "Set a weekly review of the highest severity alerts, even in a quiet week.",
    link: "ncscCaf" },
  { id: "mon6", pillar: "monitor", weight: 2,
    text: "Logs are kept long enough to investigate an incident after the event.",
    action: "Set a retention period that covers at least the time an incident might take to surface, and check storage can hold it.",
    link: "nist61" },
  // Pillar 4: Incident response
  { id: "ir1", pillar: "ir", weight: 3,
    text: "There is a written incident response plan covering both cyber attacks and operational disruption.",
    action: "Write one plan that covers cyber and operational incidents, with clear triggers for starting it.",
    link: "nist61" },
  { id: "ir2", pillar: "ir", weight: 2,
    text: "An incident lead and deputies are named, and everyone knows who is in charge at any hour.",
    action: "Name the incident lead and two deputies, and put the rota where the duty team can see it.",
    link: "nist61" },
  { id: "ir3", pillar: "ir", weight: 2,
    text: "Communication procedures say who tells staff, partners, regulators, and the public, and in what order.",
    action: "Write a contact list with the order of notification and keep a printed copy with the duty team.",
    link: "cisa" },
  { id: "ir4", pillar: "ir", weight: 3,
    text: "Tabletop exercises or live drills are run at least once a year, including a scenario where systems are unavailable.",
    action: "Run one exercise this quarter with a scenario where a critical system is down.",
    link: "nist61" },
  { id: "ir5", pillar: "ir", weight: 2,
    text: "Every incident gets a post-incident review, and the actions from it are tracked until they are done.",
    action: "Hold a review within two weeks of every incident and track each action to completion.",
    link: "ncscCaf" },
  { id: "ir6", pillar: "ir", weight: 3,
    text: "Recovery has been practised: restoring systems from backup and switching to manual operation.",
    action: "Practise one full restore and one switch to manual operation this year, and time both.",
    link: "cisa" }
];

var BANDS = [
  { min: 85, name: "Resilient",
    meaning: "Your organisation has the four pillars in place. Keep testing them: run exercises, review the results, and fix the gaps before an incident finds them." },
  { min: 65, name: "Developing",
    meaning: "The foundations are there, but one or more pillars need work. Start with the actions at the top of the list below, then re-check in three months." },
  { min: 40, name: "Vulnerable",
    meaning: "Important gaps remain. A single failure or attack could stop critical services. Work through the action plan in order and get the highest impact items done first." },
  { min: 0, name: "At risk",
    meaning: "Several pillars are missing or weak. Treat this as urgent: name an owner for the action plan, start with backups and incident response, and seek outside help if you need it." }
];

function totalWeight() {
  return QUESTIONS.reduce(function (sum, q) { return sum + q.weight; }, 0);
}

function pillarWeight(pillarId) {
  return QUESTIONS.filter(function (q) { return q.pillar === pillarId; })
    .reduce(function (sum, q) { return sum + q.weight; }, 0);
}

// answers: object mapping question id to "yes", "partly", or "no". Missing answers count as "no".
function scoreAnswers(answers) {
  var earned = 0;
  var perPillar = {};
  PILLARS.forEach(function (p) { perPillar[p.id] = { earned: 0, total: pillarWeight(p.id) }; });
  QUESTIONS.forEach(function (q) {
    var a = answers[q.id] || "no";
    var points = a === "yes" ? q.weight : (a === "partly" ? q.weight / 2 : 0);
    earned += points;
    perPillar[q.pillar].earned += points;
  });
  var total = totalWeight();
  var score = Math.round(100 * earned / total);
  var pillarScores = {};
  PILLARS.forEach(function (p) {
    pillarScores[p.id] = Math.round(100 * perPillar[p.id].earned / perPillar[p.id].total);
  });
  return { score: score, earned: earned, total: total, pillarScores: pillarScores };
}

function bandFor(score) {
  for (var i = 0; i < BANDS.length; i++) {
    if (score >= BANDS[i].min) return BANDS[i];
  }
  return BANDS[BANDS.length - 1];
}

// Action plan: "no" answers first, then "partly" answers, each group sorted by
// weight (highest impact first), then by pillar order, then by question order.
function actionPlan(answers) {
  var pillarOrder = {};
  PILLARS.forEach(function (p, i) { pillarOrder[p.id] = i; });
  function sortItems(items) {
    return items.sort(function (a, b) {
      if (b.weight !== a.weight) return b.weight - a.weight;
      if (pillarOrder[a.pillar] !== pillarOrder[b.pillar]) return pillarOrder[a.pillar] - pillarOrder[b.pillar];
      return QUESTIONS.indexOf(a) - QUESTIONS.indexOf(b);
    });
  }
  var nos = QUESTIONS.filter(function (q) { return (answers[q.id] || "no") === "no"; });
  var partlys = QUESTIONS.filter(function (q) { return answers[q.id] === "partly"; });
  var ordered = sortItems(nos).concat(sortItems(partlys));
  return ordered.map(function (q) {
    return {
      id: q.id, pillar: q.pillar, weight: q.weight,
      status: (answers[q.id] || "no") === "no" ? "Not in place" : "Partly in place",
      text: q.text, action: q.action, link: LINKS[q.link]
    };
  });
}

// ---- Incident response plan generator ----
// Structure follows NIST SP 800-61 Rev. 2 (four-phase lifecycle) and the
// CISA Incident Response Plan (IRP) Basics fact sheet (1 Feb 2024), with
// NCSC CAF principles D1 (response and recovery planning) and D2 (lessons
// learned). Severity levels are a practical four-level scale written for
// this tool; NIST SP 800-61 Rev. 2 does not prescribe severity levels.

var SEVERITY_LEVELS = [
  { level: "Level 1, Minor",
    definition: "One system or one account is affected. Safe operations continue and no data has been exposed.",
    notify: "Incident lead",
    timing: "Same working day" },
  { level: "Level 2, Moderate",
    definition: "More than one system is affected, or a service is degraded, but safe operations continue.",
    notify: "Incident lead and technical manager",
    timing: "Within one hour" },
  { level: "Level 3, Major",
    definition: "A critical system is down or at risk, safe operations are affected, or data may have been exposed.",
    notify: "Incident lead, technical manager, communications manager and senior management",
    timing: "Immediately" },
  { level: "Level 4, Critical",
    definition: "The safety of people or aircraft is at risk, or a major outage has stopped the operation.",
    notify: "All of the above, plus the regulator and, where needed, law enforcement",
    timing: "Immediately" }
];

var PLAN_ROLES = [
  { id: "lead", title: "Incident Manager",
    desc: "Leads the response, keeps the timeline, assigns tasks, manages communication, and watches the clock for reporting deadlines. Does no technical work." },
  { id: "tech", title: "Technical Manager",
    desc: "Subject matter expert. Leads containment, eradication and recovery, and brings in other technical help as needed, with the incident manager's agreement." },
  { id: "comms", title: "Communications Manager",
    desc: "Talks to staff, partners, regulators, the media and other external stakeholders. Drafts and sends updates, and keeps a record of what was said and when." },
  { id: "deputy1", title: "Deputy Incident Manager (first)",
    desc: "Stands in for the incident manager when they are unavailable, and covers nights, weekends and leave." },
  { id: "deputy2", title: "Deputy Incident Manager (second)",
    desc: "Second cover for the incident manager, so the role is never left empty." }
];

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function cleanName(v) {
  return (v && String(v).trim()) ? String(v).trim() : null;
}

// details: optional { org, lead, deputy1, deputy2, tech, comms,
// contacts: [{ name, role, phone }] }. Everything is optional; missing
// names are flagged as not yet assigned, never invented.
function generatePlan(answers, details) {
  details = details || {};
  var result = scoreAnswers(answers);
  var band = bandFor(result.score);
  var gaps = actionPlan(answers);
  var a = function (id) { return answers[id] || "no"; };
  var org = cleanName(details.org) || "Your organisation";
  var names = {
    lead: cleanName(details.lead),
    deputy1: cleanName(details.deputy1),
    deputy2: cleanName(details.deputy2),
    tech: cleanName(details.tech),
    comms: cleanName(details.comms)
  };
  var contacts = (details.contacts || []).filter(function (c) {
    return c && (cleanName(c.name) || cleanName(c.role) || cleanName(c.phone));
  }).map(function (c) {
    return { name: cleanName(c.name) || "Not given", role: cleanName(c.role) || "Not given", phone: cleanName(c.phone) || "Not given" };
  });
  var anyUnassigned = PLAN_ROLES.some(function (r) { return !names[r.id]; });

  var sections = [];

  sections.push({
    id: "purpose", title: "1. Purpose and scope (Preparation)",
    blocks: [
      { type: "p", text: "This plan says what " + org + " does when a cyber attack or an operational disruption threatens the systems that safe operations depend on: communications, navigation aids, surveillance, power, and the IT systems that support them." },
      { type: "p", text: "An incident is any event that harms, or could harm, the safety, security or availability of those systems, or exposes data. Suspected incidents count. Act on suspicion and do not wait for proof." },
      { type: "p", text: "The incident manager, or the senior manager on duty, can declare an incident. Anyone can report a suspected incident; only the incident manager declares one." },
      { type: "p", text: "This plan was built from the Infrastructure Resilience Framework assessment. Assessment score: " + result.score + " / 100 (" + band.name + "). The gaps found by the assessment are listed in section 8, in priority order." }
    ]
  });

  var roleRows = PLAN_ROLES.map(function (r) {
    return [r.title, names[r.id] || "Not yet assigned", r.desc];
  });
  var roleBlocks = [
    { type: "p", text: "One person holds each role at any time. Deputies cover nights, weekends and leave, so no role is ever left empty." },
    { type: "table", headers: ["Role", "Named person", "What they do"], rows: roleRows }
  ];
  if (anyUnassigned) {
    roleBlocks.push({ type: "p", text: "Roles marked 'Not yet assigned' must be filled in before this plan is approved. Do not leave a response role empty during an incident." });
  }
  if (a("ir2") !== "yes" && !names.lead && !names.deputy1 && !names.deputy2) {
    roleBlocks.push({ type: "p", text: "Note from the assessment: no incident lead or deputies have been named yet. Name them and put the rota where the duty team can see it." });
  }
  roleBlocks.push({ type: "p", text: "Decision authority: the incident manager, with senior management, can isolate a system, shut down a service, reset privileged credentials, or call in outside help. Those decisions are recorded with the time they were made." });
  sections.push({ id: "roles", title: "2. Roles and responsibilities (Preparation)", blocks: roleBlocks });

  sections.push({
    id: "severity", title: "3. Severity levels (Preparation)",
    blocks: [
      { type: "p", text: "The incident manager sets the severity level as soon as the incident is understood, and changes it if the picture changes. The level decides who is told and how fast." },
      { type: "table", headers: ["Level", "What it means", "Who is told", "How fast"], rows: SEVERITY_LEVELS.map(function (s) { return [s.level, s.definition, s.notify, s.timing]; }) },
      { type: "p", text: "These four levels are a practical scale written for this plan. They are not a prescribed standard; adjust the definitions to match your own organisation and any rules your regulator sets." }
    ]
  });

  var detectionBlocks = [
    { type: "p", text: "Anyone who sees something odd reports it to the incident manager straight away, by phone if systems are down. Do not wait to be sure it is an incident." },
    { type: "ul", items: [
      "Record the time, what was seen, which systems are affected, and who reported it.",
      "Preserve evidence. Do not delete logs, and do not wipe or rebuild affected systems until the technical manager says so.",
      "The incident manager decides the severity level and whether to declare an incident.",
      "If the incident affects safety of operations, tell the duty manager and the incident manager at once."
    ]}
  ];
  if (a("mon1") !== "yes") detectionBlocks.push({ type: "p", text: "Note from the assessment: there is no central log yet, so keep a written incident log from the first report, with the time of every action and decision." });
  if (a("mon2") !== "yes") detectionBlocks.push({ type: "p", text: "Note from the assessment: alerts do not yet go to a named person on duty, so the incident manager must check for reports directly until that is fixed." });
  if (a("mon6") !== "yes") detectionBlocks.push({ type: "p", text: "Note from the assessment: logs are not kept long enough to investigate after the event. Set a retention period that covers the time an incident might take to surface." });
  sections.push({ id: "detection", title: "4. Detection and reporting (Detection and Analysis)", blocks: detectionBlocks });

  var commBlocks = [
    { type: "p", text: "The communications manager speaks for the organisation during an incident. Nobody else talks to the media or to external stakeholders about the incident without their agreement." },
    { type: "ul", items: [
      "Staff first: tell the duty team what has happened, what to do, and what not to do.",
      "Partners and suppliers next, where the incident affects them.",
      "Regulator and, where needed, law enforcement, in line with your reporting duties and the severity level.",
      "Public and media only through the communications manager, with a short holding statement until the facts are known."
    ]},
    { type: "p", text: "Use a channel that works when systems are down. Keep a printed copy of this plan and the contact list with the duty team, and keep one copy off site or offline." }
  ];
  if (contacts.length > 0) {
    commBlocks.push({ type: "table", headers: ["Name", "Role", "Phone"], rows: contacts.map(function (c) { return [c.name, c.role, c.phone]; }) });
  } else {
    commBlocks.push({ type: "p", text: "No contacts have been added yet. Add the names and phone numbers of the people and services to call, including at least one number that works without company email, and keep a printed copy with the duty team." });
  }
  if (a("ir3") !== "yes") commBlocks.push({ type: "p", text: "Note from the assessment: no written communication procedure exists yet. Use the steps in this section as the starting point and write the full procedure before the next exercise." });
  sections.push({ id: "comms", title: "5. Communication (all phases)", blocks: commBlocks });

  var containBlocks = [
    { type: "p", text: "Contain first, then remove the cause, then recover. Do not skip ahead: restoring a system before the cause is removed lets the incident happen again." },
    { type: "ul", items: [
      "Short-term containment: isolate affected systems, block the attacker's access, and keep services running where it is safe to do so.",
      "Eradication: remove the cause, revoke exposed credentials, patch the vulnerability, and rebuild affected systems from known-good media.",
      "Recovery: restore systems in a planned order, most critical first, and monitor them before returning to normal operation.",
      "Keep a record of every action with its time, and keep the evidence collected during detection."
    ]}
  ];
  if (a("cyber5") !== "yes") containBlocks.push({ type: "p", text: "Note from the assessment: backups are not kept offline or immutable, or restoration has not been tested. Do not assume a backup will work. Test a restore in isolation before relying on it." });
  if (a("ops6") !== "yes") containBlocks.push({ type: "p", text: "Note from the assessment: no degraded-mode procedure exists yet. Until one is written, the incident manager decides how to keep operating safely, including when to switch to manual operation." });
  if (a("ir6") !== "yes") containBlocks.push({ type: "p", text: "Note from the assessment: recovery has not been practised. Practise one full restore and one switch to manual operation this year, and time both." });
  sections.push({ id: "containment", title: "6. Containment, eradication and recovery (Containment, Eradication and Recovery)", blocks: containBlocks });

  var reviewBlocks = [
    { type: "p", text: "Hold a blameless retrospective within two weeks of every incident. The incident manager reports the timeline and asks everyone to add what they saw." },
    { type: "ul", items: [
      "Find the root cause, not just the trigger. Ask why the control that should have stopped it did not work.",
      "Turn every lesson into a named action with an owner and a date, and track it until it is done.",
      "Feed the lessons back into this plan, the assessment, and staff training.",
      "Record what was learned so the next incident starts from a better plan."
    ]}
  ];
  if (a("ir5") !== "yes") reviewBlocks.push({ type: "p", text: "Note from the assessment: post-incident reviews have not been held before. Name an owner for the first retrospective now, so it happens rather than being put off." });
  sections.push({ id: "review", title: "7. Review and lessons learned (Post-Incident Activity)", blocks: reviewBlocks });

  var gapBlocks = [];
  if (gaps.length === 0) {
    gapBlocks.push({ type: "p", text: "All 24 items from the assessment are in place. That does not remove the need for this plan: a plan is what turns good controls into a fast response when something goes wrong." });
  } else {
    gapBlocks.push({ type: "p", text: "These are the gaps the assessment found, in the same priority order as the action plan. Work through them in order, starting with the highest impact items." });
    gapBlocks.push({ type: "ol", items: gaps.map(function (g) { return g.text + " Next step: " + g.action + " (" + g.status + ")"; }) });
  }
  sections.push({ id: "gaps", title: "8. What to fix first: your gaps", blocks: gapBlocks });

  var testBlocks = [
    { type: "p", text: "A plan that has never been exercised is a guess, not a capability. Exercise this plan at least once a year, including a scenario where a critical system is unavailable." },
    { type: "ul", items: [
      "Review this plan every quarter and after every incident or major change.",
      "Re-exercise the plan after major changes to systems, staff or suppliers.",
      "Keep a printed copy with the duty team and one copy off site or offline, so the plan is reachable when systems are down."
    ]}
  ];
  if (a("ir4") !== "yes") testBlocks.push({ type: "p", text: "Note from the assessment: no exercise has been run yet. Run a tabletop exercise this quarter with a scenario where a critical system is down." });
  sections.push({ id: "testing", title: "9. Testing and keeping the plan current", blocks: testBlocks });

  return {
    org: org, score: result.score, band: band.name, gaps: gaps, sections: sections,
    date: new Date().toISOString().slice(0, 10)
  };
}

function planToMarkdown(plan) {
  var lines = [];
  lines.push("# Incident Response Plan");
  lines.push("");
  lines.push("Organisation: " + plan.org);
  lines.push("Generated on: " + plan.date);
  lines.push("Built from the Infrastructure Resilience Framework assessment. Assessment score: " + plan.score + " / 100 (" + plan.band + ").");
  lines.push("");
  lines.push("This plan is a starting template built from your answers. It is not a finished or compliant plan. Adapt it to your organisation, fill in the blanks, and get it approved through your own governance before you rely on it.");
  lines.push("");
  plan.sections.forEach(function (s) {
    lines.push("## " + s.title);
    lines.push("");
    s.blocks.forEach(function (b) {
      if (b.type === "p") { lines.push(b.text); lines.push(""); }
      else if (b.type === "ul") { b.items.forEach(function (it) { lines.push("- " + it); }); lines.push(""); }
      else if (b.type === "ol") { b.items.forEach(function (it, i) { lines.push((i + 1) + ". " + it); }); lines.push(""); }
      else if (b.type === "table") {
        lines.push("| " + b.headers.join(" | ") + " |");
        lines.push("| " + b.headers.map(function () { return "---"; }).join(" | ") + " |");
        b.rows.forEach(function (r) { lines.push("| " + r.join(" | ") + " |"); });
        lines.push("");
      }
    });
  });
  return lines.join("\n");
}

function planToHtml(plan) {
  var html = "";
  html += "<h3>Incident Response Plan</h3>";
  html += "<p><strong>Organisation:</strong> " + escapeHtml(plan.org) + "<br><strong>Generated on:</strong> " + escapeHtml(plan.date) + "<br><strong>Assessment score:</strong> " + plan.score + " / 100 (" + escapeHtml(plan.band) + ")</p>";
  html += "<p class=\"plan-warning\">This plan is a starting template built from your answers. It is not a finished or compliant plan. Adapt it to your organisation, fill in the blanks, and get it approved through your own governance before you rely on it.</p>";
  plan.sections.forEach(function (s) {
    html += "<h3>" + escapeHtml(s.title) + "</h3>";
    s.blocks.forEach(function (b) {
      if (b.type === "p") { html += "<p>" + escapeHtml(b.text) + "</p>"; }
      else if (b.type === "ul") { html += "<ul>"; b.items.forEach(function (it) { html += "<li>" + escapeHtml(it) + "</li>"; }); html += "</ul>"; }
      else if (b.type === "ol") { html += "<ol>"; b.items.forEach(function (it) { html += "<li>" + escapeHtml(it) + "</li>"; }); html += "</ol>"; }
      else if (b.type === "table") {
        html += "<div class=\"table-wrap\"><table class=\"plan-table\"><thead><tr>";
        b.headers.forEach(function (h) { html += "<th>" + escapeHtml(h) + "</th>"; });
        html += "</tr></thead><tbody>";
        b.rows.forEach(function (r) { html += "<tr>"; r.forEach(function (c) { html += "<td>" + escapeHtml(c) + "</td>"; }); html += "</tr>"; });
        html += "</tbody></table></div>";
      }
    });
  });
  return html;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { LINKS: LINKS, PILLARS: PILLARS, QUESTIONS: QUESTIONS, BANDS: BANDS,
    totalWeight: totalWeight, pillarWeight: pillarWeight, scoreAnswers: scoreAnswers,
    bandFor: bandFor, actionPlan: actionPlan, SEVERITY_LEVELS: SEVERITY_LEVELS,
    PLAN_ROLES: PLAN_ROLES, generatePlan: generatePlan, planToMarkdown: planToMarkdown,
    planToHtml: planToHtml, escapeHtml: escapeHtml };
}

// ---- Browser wiring ----
if (typeof document !== "undefined") {
  (function () {
    var form = document.getElementById("assessment");
    var resultsEl = document.getElementById("results");
    var currentPlan = null;

    // Build the questions from the data.
    PILLARS.forEach(function (pillar) {
      var section = document.getElementById("pillar-" + pillar.id);
      var list = section.querySelector(".questions");
      QUESTIONS.filter(function (q) { return q.pillar === pillar.id; }).forEach(function (q, idx) {
        var item = document.createElement("div");
        item.className = "question";
        var num = PILLARS.indexOf(pillar) * 6 + idx + 1;
        item.innerHTML =
          '<p class="q-text"><span class="q-num">' + num + '.</span> ' + q.text + '</p>' +
          '<div class="answers" role="radiogroup" aria-label="Question ' + num + '">' +
          '<label><input type="radio" name="' + q.id + '" value="yes"> Yes</label>' +
          '<label><input type="radio" name="' + q.id + '" value="partly"> Partly</label>' +
          '<label><input type="radio" name="' + q.id + '" value="no"> No</label>' +
          '</div>';
        list.appendChild(item);
      });
    });

    function readAnswers() {
      var answers = {};
      QUESTIONS.forEach(function (q) {
        var checked = form.querySelector('input[name="' + q.id + '"]:checked');
        answers[q.id] = checked ? checked.value : "no";
      });
      return answers;
    }

    function showResults() {
      var answers = readAnswers();
      var result = scoreAnswers(answers);
      var band = bandFor(result.score);

      document.getElementById("score-number").textContent = result.score + " / 100";
      document.getElementById("band-name").textContent = band.name;
      document.getElementById("band-meaning").textContent = band.meaning;

      var pillarHtml = "";
      PILLARS.forEach(function (p) {
        var pct = result.pillarScores[p.id];
        var label = pct >= 85 ? "Strong" : (pct >= 65 ? "Developing" : (pct >= 40 ? "Weak" : "At risk"));
        pillarHtml += '<div class="pillar-row"><span class="pillar-name">' + p.short + '</span>' +
          '<div class="bar"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
          '<span class="pillar-pct">' + pct + '% - ' + label + '</span></div>';
      });
      document.getElementById("pillar-breakdown").innerHTML = pillarHtml;

      var plan = actionPlan(answers);
      var planEl = document.getElementById("action-list");
      if (plan.length === 0) {
        planEl.innerHTML = "<p>Every item is in place. Keep testing the plan with regular exercises so it stays that way.</p>";
      } else {
        var html = "<ol>";
        plan.forEach(function (item, i) {
          var pillarName = PILLARS.filter(function (p) { return p.id === item.pillar; })[0].short;
          html += '<li><p><strong>' + item.text + '</strong> ' +
            '<span class="status">(' + item.status + ', ' + pillarName + ')</span></p>' +
            '<p>' + item.action + '</p>' +
            '<p>Guidance: <a href="' + item.link.url + '" target="_blank" rel="noopener">' + item.link.label + '</a></p></li>';
        });
        html += "</ol>";
        planEl.innerHTML = html;
      }

      resultsEl.hidden = false;
      resultsEl.scrollIntoView({ behavior: "smooth" });

      // New answers may change the plan, so hide the old one until it is
      // generated again.
      var planOut = document.getElementById("plan-output");
      planOut.hidden = true;
      planOut.innerHTML = "";
      document.getElementById("download-plan").hidden = true;
      currentPlan = null;
    }

    function readPlanDetails() {
      function val(id) { var el = document.getElementById(id); return el ? el.value : ""; }
      var contacts = [];
      document.querySelectorAll(".contact-row").forEach(function (row) {
        contacts.push({
          name: row.querySelector(".c-name").value,
          role: row.querySelector(".c-role").value,
          phone: row.querySelector(".c-phone").value
        });
      });
      return {
        org: val("plan-org"),
        lead: val("plan-lead"),
        deputy1: val("plan-deputy1"),
        deputy2: val("plan-deputy2"),
        tech: val("plan-tech"),
        comms: val("plan-comms"),
        contacts: contacts
      };
    }

    document.getElementById("show-results").addEventListener("click", showResults);
    document.getElementById("print-results").addEventListener("click", function () { window.print(); });
    document.getElementById("generate-plan").addEventListener("click", function () {
      currentPlan = generatePlan(readAnswers(), readPlanDetails());
      var out = document.getElementById("plan-output");
      out.innerHTML = planToHtml(currentPlan);
      out.hidden = false;
      document.getElementById("download-plan").hidden = false;
      out.scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("download-plan").addEventListener("click", function () {
      if (!currentPlan) return;
      var blob = new Blob([planToMarkdown(currentPlan)], { type: "text/markdown" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      var slug = currentPlan.org.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      a.href = url;
      a.download = (slug && slug !== "your-organisation") ? slug + "-incident-response-plan.md" : "incident-response-plan.md";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
    document.getElementById("reset-all").addEventListener("click", function () {
      form.reset();
      resultsEl.hidden = true;
      var planOut = document.getElementById("plan-output");
      planOut.hidden = true;
      planOut.innerHTML = "";
      document.getElementById("download-plan").hidden = true;
      currentPlan = null;
      document.querySelectorAll("#plan-builder input").forEach(function (el) { el.value = ""; });
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  })();
}
