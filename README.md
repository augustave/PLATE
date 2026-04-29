# PLATE Surge War Room

## Thesis

Modern aerospace production does not fail only because a part is hard to build. It fails because the factory cannot prove, quickly enough, that the tooling system is still preserving design intent as rate, operators, robots, suppliers, and inspection cadence change.

PLATE treats aerospace tooling as an operational readiness system. Final assembly jigs, transport fixtures, inspection nests, drill/rivet guides, and robotic EOAT are not passive shop-floor assets. They are the physical interface between design engineering, manufacturing engineering, metrology, automation, and production leadership. If their datum lineage, access envelope, calibration state, grip margin, maintenance plan, or verification evidence breaks, the production line does not merely slow down; it loses the authority to release hardware.

The Surge War Room is a director-level command surface for that authority.

<img width="1717" height="954" alt="Screenshot 2026-04-29 at 6 39 12 PM" src="https://github.com/user-attachments/assets/f0c343bf-9a99-477e-85c3-3474b1cbd8aa" />

## Core Claim

The decisive question during a defense manufacturing surge is not “can we build more units?” It is:

> Which tooling packages can be released at surge rate with traceable datum transfer, verified physical access, calibrated inspection linkage, safe handling, and sustainable maintenance evidence?

PLATE makes that question visible as a live release picture. It converts scattered tooling evidence into a shared operational model where every fixture, nest, jig, and EOAT package carries:

- Design-to-tool-to-inspection datum lineage
- CoVe-style claims and evidence
- Release gate status
- Takt and cycle-time impact
- Blocker rationale
- Recovery owner and estimated time impact

## What This Prototype Demonstrates

The current prototype models a fictional CCA-adjacent final assembly cell moving from LRIP posture toward surge production. It is intentionally local-only and uses synthetic data.

The screen is organized around four factory-director decisions:

1. **Baseline:** identify which tooling packages are serviceable at current rate.
2. **Surge:** expose hidden rate blockers across robot motion, transport datum transfer, inspection access, and certification cadence.
3. **Release Review:** determine which packages can release, which must be held, and which recovery action clears the path.
4. **Blocker Recovery:** simulate attaching missing evidence or resolving a physical tooling constraint.

## Tooling Scope

PLATE stays inside the manufacturing tooling domain. It does not redesign the aircraft, primary structure, propulsion system, facility, or PLC logic.

The modeled tooling families are:

- Final assembly jig
- Transport and handling fixture
- Robot-mounted EOAT
- Inspection holding fixture
- Drill/rivet jig

The modeled release concerns are:

- Datum lineage
- Kinematic collision and reach
- Grip and safe handling
- Calibration and golden-part evidence
- Tool-induced deformation risk
- Wear item sustainment
- Takt and cycle-time exposure

## Why It Is Novel

Most factory dashboards report status after the production system has already absorbed the consequence. PLATE starts earlier: at the physical tooling interface where design authority becomes production authority.

The novel move is to combine a war-room view with a verification engine. The factory director does not just see that a station is red or green. They see the claim behind the color, the evidence method behind the claim, the datum or access break behind the blocker, and the recovery action that would restore release authority.

This creates a production language where engineering, quality, automation, and operations can argue from the same evidence graph instead of separate spreadsheets, tribal knowledge, and meeting notes.

## Operating Principle

No tooling package should be considered surge-ready unless it can answer five questions:

1. What design datum does this tool preserve?
2. How does that datum transfer into the tool, machine, robot, or fixture frame?
3. How is the same intent verified by inspection?
4. What physical access, collision, grip, handling, calibration, or maintenance assumption could break at higher rate?
5. What evidence must be attached before release?

If any answer is missing, PLATE treats the package as blocked or at risk.

## Product Direction

The next version should make the prototype more useful as a manufacturing-readiness artifact:

- Add a release package view for CAD, inspection, certification, maintenance, and SOP evidence.
- Add a datum lineage graph that explicitly maps design datums to tooling datums and inspection datums.
- Add a CoVe evidence ledger for each release claim.
- Add scenario comparison for prototype, LRIP, and surge-rate tooling strategies.
- Add exportable readiness reports for executive reviews and supplier/tooling package handoff.

## Alternate Art Direction: Chronological Tectonics

The `tectonics.html` version reframes PLATE as an endless lateral release chronograph. Instead of a dark command map, tooling evidence is organized as flat chronological strata: each jig, fixture, EOAT, inspection nest, certification record, and maintenance plan occupies a strict horizontal lane. Colored blocks represent bounded evidence, gates, risks, and blockers along the surge timeline.

This direction is intentionally academic and printed: a warm museum substrate, one-pixel rules, square geometry, large vertical taxonomy, tiny time indexing, and solid pigment blocks. It adapts the same tooling thesis to a different executive use case: surveying release authority over time rather than inspecting a spatial factory cell.

`index.html` now presents this direction as the main PLATE surface. The chronograph renders from `plate-data.js`, which holds phases, tooling lanes, datum lineage, release package contents, and CoVe claim summaries.

## Agents And Simulation Engine

PLATE now includes a local deterministic simulation layer for dashboard demos. The simulation is intentionally simple and inspectable: agent definitions, process-machine states, and event steps live in `plate-data.js`; the runtime engine lives in `tectonics.js`.

The current simulated agents are:

- Datum Agent: watches design-to-tool-to-inspection lineage.
- Metrology Agent: watches calibration, golden-part, and drift evidence.
- Automation Agent: watches robot EOAT path and TCP release.
- Tooling Agent: watches physical access, wear, and fixture recovery.
- Release Agent: watches certification record and package closure.

The process machine supports run, pause, step, and reset. Each step selects the relevant evidence block, updates readiness metrics, changes the active phase, marks the active agent, and writes a concise event log. This makes PLATE usable as an interactive director-level simulation of how surge pressure exposes tooling release blockers.

## Boundary

This is a fictional, defense-flavored manufacturing readiness demo. It should remain free of controlled technical data, real aircraft design detail, real production procedures, or real facility-specific automation logic.
