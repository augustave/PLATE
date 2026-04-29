const surgeScenario = {
  baseline: {
    title: "LRIP baseline",
    summary: "Tooling posture is serviceable for current rate, with two certification watch items.",
    readiness: 82,
    currentRate: "4 / week",
    targetRate: "9 / week",
    taktGap: "-18%",
    releaseable: 3,
    blocked: 1,
    evidence: 2,
    cycleRisk: "Medium"
  },
  surge: {
    title: "Surge exposure",
    summary: "Rate increase exposes robot clearance, inspection access, and fixture certification gaps.",
    readiness: 58,
    currentRate: "4 / week",
    targetRate: "9 / week",
    taktGap: "-37%",
    releaseable: 1,
    blocked: 3,
    evidence: 5,
    cycleRisk: "High"
  },
  review: {
    title: "Release review",
    summary: "Director decision view: clear evidence blockers or hold tooling package release.",
    readiness: 71,
    currentRate: "6 / week",
    targetRate: "9 / week",
    taktGap: "-21%",
    releaseable: 2,
    blocked: 2,
    evidence: 3,
    cycleRisk: "Medium"
  }
};

const toolPackages = [
  {
    id: "asm-jig",
    name: "Assembly Jig",
    family: "Final assembly jig",
    mounting: "Bench-mounted",
    owner: "MFG Eng",
    cycleImpact: "-6%",
    description: "Primary fuselage-to-wing mate jig with replaceable hard stops and line-side calibration targets.",
    statuses: { baseline: "verified", surge: "warning", review: "warning" },
    gate: "First article alignment"
  },
  {
    id: "transport-fixture",
    name: "Transport Fixture",
    family: "Handling fixture",
    mounting: "Manual",
    owner: "Production",
    cycleImpact: "-3%",
    description: "Low-profile transport fixture for moving the mated structure between work zones without datum loss.",
    statuses: { baseline: "verified", surge: "blocked", review: "blocked" },
    gate: "Lifting and handling"
  },
  {
    id: "robot-eoat",
    name: "Robot EOAT",
    family: "Robot-mounted EOAT",
    mounting: "Robot-mounted",
    owner: "Automation",
    cycleImpact: "-14%",
    description: "End effector for repeatable access to fastener and probe locations while preserving fail-safe grip behavior.",
    statuses: { baseline: "warning", surge: "blocked", review: "blocked" },
    gate: "Collision and grip margin"
  },
  {
    id: "inspection-nest",
    name: "Inspection Nest",
    family: "Inspection fixture",
    mounting: "Machine-mounted",
    owner: "Quality",
    cycleImpact: "-8%",
    description: "Golden-part nest used for line-side verification, calibration drift checks, and release evidence capture.",
    statuses: { baseline: "verified", surge: "warning", review: "verified" },
    gate: "Calibration record"
  },
  {
    id: "drill-jig",
    name: "Drill/Rivet Jig",
    family: "Drill and rivet jig",
    mounting: "Bench-mounted",
    owner: "Tooling",
    cycleImpact: "-11%",
    description: "Configurable drill and rivet guide with serviceable wear bushings and access windows for inspection.",
    statuses: { baseline: "unverified", surge: "blocked", review: "warning" },
    gate: "Reach and access"
  }
];

const datumLineage = {
  "asm-jig": {
    status: "Traceable",
    design: "CAD Datum A/B/C",
    tooling: "Jig hard stops J1-A/J1-B",
    inspection: "Laser tracker nest frame",
    blocker: "No active release blocker."
  },
  "transport-fixture": {
    status: "Broken in surge",
    design: "Mate datum A with transport surrogate",
    tooling: "Replaceable cradle pads T2-P",
    inspection: "Post-move tracker check",
    blocker: "Transport surrogate datum is not yet tied to inspection frame after assisted lift."
  },
  "robot-eoat": {
    status: "Blocked",
    design: "Fastener pattern datum F1/F2",
    tooling: "EOAT wrist frame R3-W",
    inspection: "Robot TCP plus tracker target",
    blocker: "Robot frame transform is missing final certification and full-motion collision evidence."
  },
  "inspection-nest": {
    status: "Traceable",
    design: "Key characteristic datum K1",
    tooling: "Nest pins I4-P/I4-Q",
    inspection: "Golden-part baseline",
    blocker: "Calibration interval must be re-approved for surge cadence."
  },
  "drill-jig": {
    status: "At risk",
    design: "Hole pattern datum H1/H2",
    tooling: "Bushing plate D5-B",
    inspection: "Borescope and gauge access",
    blocker: "Two inspection points are partially blocked when the surge support bracket is installed."
  }
};

const coveClaims = {
  "asm-jig": [
    ["Tool preserves design datum intent", "Datum lineage audit", "pass", "CAD to tooling to inspection map is complete."],
    ["Operators can perform required tasks in-tool", "Ergonomic reach audit", "warning", "Surge support stand narrows one service path."],
    ["Tooling can be sustained in production", "PM schedule review", "pass", "Wear hard stops are replaceable without rebuilding the jig."]
  ],
  "transport-fixture": [
    ["Tool will not create unsafe lifting conditions", "Structural and lifting review", "warning", "Assisted lift procedure is defined, but surge move cadence needs signoff."],
    ["Tool preserves design datum intent", "Datum lineage audit", "fail", "Surrogate datum lacks reversible inspection transform."],
    ["Tooling can be sustained in production", "Maintenance plan review", "pass", "Pad replacement interval is documented."]
  ],
  "robot-eoat": [
    ["EOAT will not drop the payload", "Grip force validation", "pass", "Fail-safe grip margin exceeds planned motion profile."],
    ["Tool will not crash in operation", "Kinematic collision check", "fail", "Surge path collides with D5 access envelope at two poses."],
    ["Operators or robots can perform required tasks", "Reach and access validation", "warning", "Robot reach passes, inspection access remains constrained."]
  ],
  "inspection-nest": [
    ["Tool preserves design datum intent", "Datum lineage audit", "pass", "Golden-part baseline maps to design datum K1."],
    ["Tooling can be sustained in production", "Calibration scheme review", "warning", "Surge interval shortens recalibration window."],
    ["Tolerances will not stack to failure", "RSS and worst-case stack", "pass", "Alignment budget remains inside release threshold."]
  ],
  "drill-jig": [
    ["Operators can perform required tasks in-tool", "Reach and access validation", "fail", "Inspection probe cannot reach two points with surge bracket installed."],
    ["Tolerances will not stack to failure", "Tolerance stack analysis", "warning", "Bushing wear allowance consumes most remaining hole-position budget."],
    ["Tooling can be sustained in production", "Wear item review", "pass", "Guide bushings are replaceable line-side."]
  ]
};

const readinessActions = {
  "asm-jig": ["Release package review", "Approve release package when first-article alignment record and calibration interval are attached.", "Owner: Quality", "Impact: 0.5 day"],
  "transport-fixture": ["Restore datum chain", "Add tracker target transform for the assisted-lift condition and re-run post-move validation.", "Owner: Tooling", "Impact: 1.5 days"],
  "robot-eoat": ["Run robot-zone recovery", "Revise the surge path or D5 bracket envelope, then repeat kinematic collision and TCP certification checks.", "Owner: Automation", "Impact: 2 days"],
  "inspection-nest": ["Shorten calibration interval", "Approve temporary surge calibration interval and attach golden-part validation evidence.", "Owner: Metrology", "Impact: 1 day"],
  "drill-jig": ["Recover probe access", "Cut inspection access window or move the surge support bracket, then repeat reach audit.", "Owner: Tooling", "Impact: 2.5 days"]
};

const phaseButtons = Array.from(document.querySelectorAll("[data-mode]"));
const toolNodes = Array.from(document.querySelectorAll("[data-tool-id]"));
const toolDeck = document.querySelector("#toolDeck");
const factoryMap = document.querySelector("#factoryMap");
const runSurge = document.querySelector("#runSurge");
const clearBlocker = document.querySelector("#clearBlocker");
const surgeProgress = document.querySelector("#surgeProgress");
const surgeNarrative = document.querySelector("#surgeNarrative");

let currentPhase = "baseline";
let selectedToolId = "asm-jig";
let clearedBlockers = new Set();
let timer = null;

const statusLabel = (status) => ({
  verified: "Verified",
  warning: "At Risk",
  blocked: "Blocked",
  unverified: "Unverified"
})[status] || status;

const effectiveStatus = (tool) => {
  if (clearedBlockers.has(tool.id)) return "verified";
  return tool.statuses[currentPhase];
};

const setText = (id, text) => {
  document.querySelector(id).textContent = text;
};

const renderScenario = () => {
  const scenario = surgeScenario[currentPhase];
  setText("#readinessScore", scenario.readiness);
  setText("#phaseTitle", scenario.title);
  setText("#phaseSummary", scenario.summary);
  setText("#currentRate", scenario.currentRate);
  setText("#targetRate", scenario.targetRate);
  setText("#taktGap", scenario.taktGap);
  setText("#releaseableCount", scenario.releaseable + clearedBlockers.size);
  setText("#blockedCount", Math.max(0, scenario.blocked - clearedBlockers.size));
  setText("#evidenceCount", Math.max(0, scenario.evidence - clearedBlockers.size));
  setText("#cycleRisk", scenario.cycleRisk);

  phaseButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === currentPhase);
  });

  factoryMap.classList.remove("phase-baseline", "phase-surge", "phase-review");
  factoryMap.classList.add(`phase-${currentPhase}`);
};

const renderTools = () => {
  toolDeck.innerHTML = "";

  toolPackages.forEach((tool) => {
    const status = effectiveStatus(tool);
    const node = toolNodes.find((item) => item.dataset.toolId === tool.id);
    node.className = `tool-node ${status}${tool.id === selectedToolId ? " selected" : ""}`;

    const card = document.createElement("button");
    card.type = "button";
    card.className = `tool-card ${tool.id === selectedToolId ? "selected" : ""}`;
    card.dataset.toolId = tool.id;
    card.innerHTML = `
      <div class="tool-card-header">
        <p class="label">${tool.id.toUpperCase()}</p>
        <span class="status-pill ${status}">${statusLabel(status)}</span>
      </div>
      <h3>${tool.name}</h3>
      <dl>
        <div><dt>Gate</dt><dd>${tool.gate}</dd></div>
        <div><dt>Cycle impact</dt><dd>${tool.cycleImpact}</dd></div>
      </dl>
    `;
    card.addEventListener("click", () => selectTool(tool.id));
    toolDeck.appendChild(card);
  });
};

const renderInspector = () => {
  const tool = toolPackages.find((item) => item.id === selectedToolId);
  const lineage = datumLineage[selectedToolId];
  const claims = coveClaims[selectedToolId];
  const action = readinessActions[selectedToolId];
  const status = effectiveStatus(tool);

  setText("#selectedName", tool.name);
  setText("#selectedDescription", tool.description);
  setText("#selectedFamily", tool.family);
  setText("#selectedMounting", tool.mounting);
  setText("#selectedOwner", tool.owner);
  setText("#selectedCycle", tool.cycleImpact);
  setText("#datumStatus", clearedBlockers.has(tool.id) ? "Traceable" : lineage.status);
  setText("#designDatum", lineage.design);
  setText("#toolingDatum", lineage.tooling);
  setText("#inspectionDatum", lineage.inspection);
  setText("#blockerCopy", clearedBlockers.has(tool.id) ? "Simulated recovery complete. Release evidence is now attached for demo purposes." : lineage.blocker);
  setText("#actionTitle", action[0]);
  setText("#actionBody", action[1]);
  setText("#actionOwner", action[2]);
  setText("#actionImpact", action[3]);

  const selectedStatus = document.querySelector("#selectedStatus");
  selectedStatus.className = `status-pill ${status}`;
  selectedStatus.textContent = statusLabel(status);

  const claimList = document.querySelector("#claimList");
  claimList.innerHTML = "";
  claims.forEach(([claim, method, claimStatus, implication]) => {
    const finalStatus = clearedBlockers.has(tool.id) && claimStatus === "fail" ? "pass" : claimStatus;
    const item = document.createElement("li");
    item.innerHTML = `
      <div class="claim-row">
        <strong>${claim}</strong>
        <span class="claim-status ${finalStatus}">${finalStatus}</span>
      </div>
      <p>${method}: ${implication}</p>
    `;
    claimList.appendChild(item);
  });
};

const render = () => {
  renderScenario();
  renderTools();
  renderInspector();
};

const selectTool = (toolId) => {
  selectedToolId = toolId;
  render();
};

phaseButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentPhase = button.dataset.mode;
    surgeNarrative.textContent = `${surgeScenario[currentPhase].title}: ${surgeScenario[currentPhase].summary}`;
    surgeProgress.style.width = currentPhase === "baseline" ? "0%" : currentPhase === "surge" ? "62%" : "100%";
    render();
  });
});

toolNodes.forEach((node) => {
  node.addEventListener("click", () => selectTool(node.dataset.toolId));
});

runSurge.addEventListener("click", () => {
  window.clearInterval(timer);
  currentPhase = "surge";
  let progress = 0;
  surgeNarrative.textContent = "Running surge exposure across tooling gates...";
  render();

  timer = window.setInterval(() => {
    progress += 10;
    surgeProgress.style.width = `${progress}%`;

    if (progress === 40) {
      selectedToolId = "robot-eoat";
      surgeNarrative.textContent = "Robot EOAT collision envelope is now the pacing blocker.";
      render();
    }

    if (progress === 70) {
      selectedToolId = "transport-fixture";
      surgeNarrative.textContent = "Transport fixture datum transfer fails surge release criteria.";
      render();
    }

    if (progress >= 100) {
      window.clearInterval(timer);
      currentPhase = "review";
      surgeNarrative.textContent = "Release review ready. Blocked packages require evidence recovery before surge approval.";
      render();
    }
  }, 220);
});

clearBlocker.addEventListener("click", () => {
  clearedBlockers.add(selectedToolId);
  surgeNarrative.textContent = "Demo recovery attached: selected blocker cleared and package evidence updated.";
  render();
});

render();
