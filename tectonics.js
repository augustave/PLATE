const data = window.PLATE_DATA;
const viewport = document.querySelector("#timelineViewport");
const canvas = document.querySelector("#timelineCanvas");
const guideLine = document.querySelector("#guideLine");
const annotation = document.querySelector("#annotation");
const laneButtonHost = document.querySelector("#laneButtons");
const taxonomyLayer = document.querySelector("#taxonomyLayer");
const timeAxis = document.querySelector("#timeAxis");
const timelineRows = document.querySelector("#timelineRows");
const phaseTabs = Array.from(document.querySelectorAll("[data-phase]"));
const agentGrid = document.querySelector("#agentGrid");
const simLog = document.querySelector("#simLog");
const machineState = document.querySelector("#machineState");
const machineEvent = document.querySelector("#machineEvent");
const machineAction = document.querySelector("#machineAction");
const machineClock = document.querySelector("#machineClock");

let phase = "baseline";
let selectedToolId = data.tools[0].id;
let selectedBlock = data.tools[0].blocks[0];
let plotterTimer = null;
let simTimer = null;
let simIndex = -1;
let activeAgentId = data.processMachine.steps[0].agent;
let simEvents = [];

const seedEvent = () => ({
  clock: "00",
  copy: "Release Agent: Baseline package ingested. Assembly jig datum chain is traceable."
});

const setText = (id, value) => {
  document.querySelector(id).textContent = value;
};

const selectedTool = () => data.tools.find((tool) => tool.id === selectedToolId);
const findBlockElement = (toolId, blockTitle) => {
  const tool = data.tools.find((item) => item.id === toolId);
  const blockIndex = tool.blocks.findIndex((block) => block.title === blockTitle);
  return document.querySelector(`.time-block[data-tool="${toolId}"][data-index="${blockIndex}"]`);
};

const renderStaticTimeline = () => {
  taxonomyLayer.innerHTML = data.taxonomies
    .map((taxonomy) => `<div class="ghost-taxonomy ${taxonomy.className}">${taxonomy.label}</div>`)
    .join("");

  timeAxis.innerHTML = data.ticks.map((tick) => `<span>${tick}</span>`).join("");

  laneButtonHost.innerHTML = data.tools
    .map((tool) => `<button class="lane-button" type="button" data-tool="${tool.id}">${tool.lane}</button>`)
    .join("");

  timelineRows.innerHTML = data.tools
    .map((tool) => `
      <div class="lane-row" data-tool="${tool.id}">
        ${tool.blocks.map((block, index) => `
          <button
            class="time-block ${block.className}"
            type="button"
            style="--start: ${block.start}; --span: ${block.span};"
            data-tool="${tool.id}"
            data-index="${index}"
            data-score="${block.score}"
          >${block.title.split(" / ")[1]}</button>
        `).join("")}
      </div>
    `)
    .join("");
};

const setPhase = (nextPhase) => {
  phase = nextPhase;
  const phaseState = data.phases[phase];
  setText("#metricReadiness", phaseState.readiness);
  setText("#metricBlocked", phaseState.blocked);
  setText("#metricGap", phaseState.gap);
  setText("#selectedPhase", phaseState.label);
  phaseTabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.phase === phase));
};

const setMetrics = (step) => {
  setText("#metricReadiness", step.readiness);
  setText("#metricBlocked", step.blocked);
  setText("#metricGap", step.gap);
};

const setTool = (toolId) => {
  selectedToolId = toolId;
  document.querySelectorAll(".lane-row").forEach((row) => row.classList.toggle("isolated", row.dataset.tool === toolId));
  document.querySelectorAll(".lane-button").forEach((button) => button.classList.toggle("active", button.dataset.tool === toolId));
  setText("#selectedTool", `Tool: ${selectedTool().label}`);
};

const renderDetail = () => {
  const tool = selectedTool();
  const datum = tool.datum;

  setText("#annotationTitle", selectedBlock.title);
  setText("#annotationBody", selectedBlock.body);
  setText("#selectedTitle", selectedBlock.title);
  setText("#selectedBody", selectedBlock.body);
  setText("#selectedScore", selectedBlock.score);
  setText("#selectedClaim", selectedBlock.claim);

  document.querySelector("#datumChain").innerHTML = `
    <li><span>Design</span>${datum.design}</li>
    <li><span>Tooling</span>${datum.tooling}</li>
    <li><span>Inspection</span>${datum.inspection}</li>
  `;

  document.querySelector("#releasePackage").innerHTML = tool.releasePackage
    .map((item) => `<li>${item}</li>`)
    .join("");
};

const renderAgents = () => {
  agentGrid.innerHTML = data.agents
    .map((agent) => `
      <button class="agent-cell ${agent.id === activeAgentId ? "active" : ""}" type="button" data-agent="${agent.id}">
        <span>${agent.label}</span>
        <strong>${agent.id === activeAgentId ? "Active" : "Standby"}</strong>
        <small>${agent.scope}</small>
      </button>
    `)
    .join("");

  document.querySelectorAll(".agent-cell").forEach((button) => {
    button.addEventListener("click", () => {
      const agent = data.agents.find((item) => item.id === button.dataset.agent);
      const row = document.querySelector(`.lane-row[data-tool="${agent.toolId}"]`);
      activeAgentId = agent.id;
      selectBlockElement(row.querySelector(".time-block"));
      renderAgents();
    });
  });
};

const renderSimLog = () => {
  simLog.innerHTML = simEvents
    .slice(0, 5)
    .map((event) => `<li><span>${event.clock}</span>${event.copy}</li>`)
    .join("");
};

const applyMachineStep = (step) => {
  activeAgentId = step.agent;
  setPhase(step.phase);
  setMetrics(step);
  machineState.textContent = step.state;
  machineEvent.textContent = step.event;
  machineAction.textContent = step.action;
  machineClock.textContent = `${data.processMachine.clockLabel} ${String(simIndex + 1).padStart(2, "0")}`;

  const targetBlock = findBlockElement(step.toolId, step.blockTitle);
  if (targetBlock) {
    selectBlockElement(targetBlock);
    targetBlock.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  const agent = data.agents.find((item) => item.id === step.agent);
  simEvents.unshift({
    clock: String(simIndex + 1).padStart(2, "0"),
    copy: `${agent.label}: ${step.event}`
  });
  renderAgents();
  renderSimLog();
};

const stepSimulation = () => {
  simIndex = (simIndex + 1) % data.processMachine.steps.length;
  applyMachineStep(data.processMachine.steps[simIndex]);
};

const resetSimulation = () => {
  window.clearInterval(simTimer);
  simTimer = null;
  simIndex = -1;
  activeAgentId = data.processMachine.steps[0].agent;
  simEvents = [seedEvent()];
  setPhase("baseline");
  setMetrics(data.processMachine.steps[0]);
  machineState.textContent = data.processMachine.steps[0].state;
  machineEvent.textContent = "Baseline package ingested.";
  machineAction.textContent = data.processMachine.steps[0].action;
  machineClock.textContent = `${data.processMachine.clockLabel} 00`;
  renderAgents();
  renderSimLog();
  selectBlockElement(document.querySelector(".time-block"));
};

const selectBlockElement = (blockElement) => {
  const tool = data.tools.find((item) => item.id === blockElement.dataset.tool);
  selectedToolId = tool.id;
  selectedBlock = tool.blocks[Number(blockElement.dataset.index)];

  document.querySelectorAll(".time-block").forEach((item) => item.classList.remove("active"));
  blockElement.classList.add("active");
  setTool(tool.id);

  const blockRect = blockElement.getBoundingClientRect();
  const canvasRect = canvas.getBoundingClientRect();
  const x = blockRect.left - canvasRect.left + blockRect.width;
  const row = blockElement.closest(".lane-row");

  guideLine.style.left = `${x}px`;
  annotation.style.left = `${Math.min(x + 14, canvas.offsetWidth - 390)}px`;
  annotation.style.top = `${row.offsetTop + 8}px`;
  renderDetail();
};

const bindInteractions = () => {
  document.querySelectorAll(".lane-button").forEach((button) => {
    button.addEventListener("click", () => {
      const row = document.querySelector(`.lane-row[data-tool="${button.dataset.tool}"]`);
      selectBlockElement(row.querySelector(".time-block"));
    });
  });

  document.querySelectorAll(".time-block").forEach((block) => {
    block.addEventListener("click", () => selectBlockElement(block));
    block.addEventListener("mouseenter", () => {
      canvas.classList.add("isolating");
      selectBlockElement(block);
    });
    block.addEventListener("mouseleave", () => {
      canvas.classList.remove("isolating");
    });
  });
};

viewport.addEventListener("wheel", (event) => {
  if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
    viewport.scrollLeft += event.deltaY;
    event.preventDefault();
  }
}, { passive: false });

phaseTabs.forEach((tab) => {
  tab.addEventListener("click", () => setPhase(tab.dataset.phase));
});

document.querySelector("#plotter").addEventListener("click", () => {
  window.clearInterval(plotterTimer);
  const positions = [0, 260, 560, 900, 1220, 1550];
  const blocks = Array.from(document.querySelectorAll(".time-block"));
  let index = 0;
  setPhase("surge");

  plotterTimer = window.setInterval(() => {
    viewport.scrollTo({ left: positions[index], behavior: "smooth" });
    const visibleBlocks = blocks.filter((block) => block.offsetLeft > positions[index] && block.offsetLeft < positions[index] + 520);
    selectBlockElement(visibleBlocks[0] || blocks[index % blocks.length]);
    index += 1;

    if (index >= positions.length) {
      window.clearInterval(plotterTimer);
      setPhase("review");
    }
  }, 520);
});

document.querySelector("#simRun").addEventListener("click", () => {
  window.clearInterval(simTimer);
  stepSimulation();
  simTimer = window.setInterval(stepSimulation, 1200);
});

document.querySelector("#simPause").addEventListener("click", () => {
  window.clearInterval(simTimer);
  simTimer = null;
});

document.querySelector("#simStep").addEventListener("click", stepSimulation);
document.querySelector("#simReset").addEventListener("click", resetSimulation);

renderStaticTimeline();
bindInteractions();
setPhase("baseline");
simEvents = [seedEvent()];
renderAgents();
renderSimLog();
selectBlockElement(document.querySelector(".time-block"));
