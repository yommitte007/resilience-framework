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

if (typeof module !== "undefined" && module.exports) {
  module.exports = { LINKS: LINKS, PILLARS: PILLARS, QUESTIONS: QUESTIONS, BANDS: BANDS,
    totalWeight: totalWeight, pillarWeight: pillarWeight, scoreAnswers: scoreAnswers,
    bandFor: bandFor, actionPlan: actionPlan };
}

// ---- Browser wiring ----
if (typeof document !== "undefined") {
  (function () {
    var form = document.getElementById("assessment");
    var resultsEl = document.getElementById("results");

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
          html += '<li><p><strong>' + (i + 1) + '. ' + item.text + '</strong> ' +
            '<span class="status">(' + item.status + ', ' + pillarName + ')</span></p>' +
            '<p>' + item.action + '</p>' +
            '<p>Guidance: <a href="' + item.link.url + '" target="_blank" rel="noopener">' + item.link.label + '</a></p></li>';
        });
        html += "</ol>";
        planEl.innerHTML = html;
      }

      resultsEl.hidden = false;
      resultsEl.scrollIntoView({ behavior: "smooth" });
    }

    document.getElementById("show-results").addEventListener("click", showResults);
    document.getElementById("print-results").addEventListener("click", function () { window.print(); });
    document.getElementById("reset-all").addEventListener("click", function () {
      form.reset();
      resultsEl.hidden = true;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  })();
}
