// Part 3 — Warm compaction: Schilder warm vertical, continuous wave, other warm variants
const C9 = (p) => `Cohen's Pathways of the Pulp 12e, Ch.9, PDF p.${p} (repo notes)`;
const S = "SUPP";

module.exports = [
  { type: "sec", num: 7, title: "Warm Compaction — Overview", sub: "Using heat to make gutta-percha flow" },

  { type: "bul", title: "Rationale for Warm Compaction", icon: "FaFire", src: C9("1124–1125"), b: [
    "Obturate the canal system **three-dimensionally** — not as a laminated stack of cones",
    "Heat-softened GP flows into irregularities, fins, isthmuses and lateral canals",
    "Vertical pressure generates hydraulic forces that distribute GP and sealer",
    "Maximises GP volume, minimises sealer",
    "Electronic heat sources give **more consistent heat** than flame-heated instruments",
  ], key: "Warm compaction turns many cones into one adapted mass.",
    n: "Repo-sourced rationale (Cohen's): Schilder introduced warm vertical compaction specifically for 3D obturation." },

  { type: "custom", title: "Family of Warm Compaction Techniques", src: S,
    draw: async (s, k) => {
      const { pres, C, HEX, arrow, MX, BODY_Y } = k;
      const box = (x, y, w, h, t, fill, col) => { s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill }, objectName: "Node" }); s.addText(t, { x, y, w, h, fontSize: 15, bold: true, color: col, align: "center", valign: "middle", margin: 3, isTextBox: true, objectName: "Node text" }); };
      box(4.9, BODY_Y, 3.5, 0.8, "Warm compaction techniques", HEX.dk2, "FFFFFF");
      const cols = [
        ["Vertical", ["Warm vertical (Schilder)", "Continuous wave (Buchanan)", "Sectional back-fill"]],
        ["Lateral", ["Warm lateral (Endotec)", "Heated spreader tips", "Ultrasonic lateral"]],
        ["Thermomechanical", ["McSpadden compactor", "Microseal / Quick-Fill", "Tagger hybrid"]],
        ["Outside canal (Topic 5)", ["Injection (Obtura, Calamus)", "Carrier-based (Thermafil)", "—"]],
      ];
      const cw = 2.85, gap = 0.23;
      cols.forEach(([h, items], i) => {
        const x = MX + i * (cw + gap);
        arrow(s, 6.65, BODY_Y + 0.8, x + cw / 2, BODY_Y + 1.5, C.accent4, 1.5);
        box(x, BODY_Y + 1.5, cw, 0.7, h, i === 3 ? HEX.accent4 : HEX.accent1, "FFFFFF");
        items.forEach((t, j) => { if (t !== "—") box(x, BODY_Y + 2.45 + j * 0.95, cw, 0.75, t, HEX.lt2, HEX.dk2); });
      });
    },
    n: "A family tree of warm techniques. The first three columns are in scope; injection and carrier-based are Topic 5 and are mentioned only as back-fill or for comparison." },

  { type: "tbl", title: "Heat Sources for Warm Compaction", src: C9(1125) + " + SUPP", cw: [2.8, 4.0, 4.4],
    head: ["Heat source", "Description", "Comments"],
    rows: [
      ["Flame-heated instruments", "Heat carrier heated in a flame (Bunsen/alcohol lamp)", "Original Schilder method; uncontrolled temperature; cools quickly"],
      ["Touch 'n Heat", "Battery/electric unit heating interchangeable tips", "Controlled heat; spreader and plugger tips"],
      ["System B", "Electronic unit with temperature control and tapered heat pluggers", "Basis of continuous wave; consistent heat"],
      ["Combined units", "Heat plugger + GP extruder (e.g. Elements, Calamus Dual, BeeFill 2in1)", "Down-pack and back-fill from one unit"],
      ["Cordless pens", "Battery heat pluggers (e.g. Elements Free, Fast-Pack type)", "Portable; verify specifications"],
    ],
    n: "Repo: Touch 'n Heat and System B give more consistent heat than flame-heated instruments. Product names supplementary — verify current availability." },

  // Schilder
  { type: "sec", num: 8, title: "Warm Vertical Compaction (Schilder)", sub: "Principles · Armamentarium · Down-pack · Back-pack · Errors" },

  { type: "def", title: "Warm Vertical Compaction — Definition", term: "WARM VERTICAL COMPACTION", src: C9("1124–1126"),
    text: "A technique in which a non-standardised gutta-percha cone, fitted slightly short of working length, is progressively heated and compacted apically with pluggers in waves, followed by incremental back-filling, to obturate the canal system in three dimensions.",
    cite: "Paraphrased from Cohen's Pathways of the Pulp 12e, Ch.9 (Schilder, 1967)",
    b: ["Introduced by **Herbert Schilder (1967)**: 'Filling root canals in three dimensions'", "Two phases: **down-pack** (apical) and **back-pack** (coronal)"],
    n: "Definition paraphrased from the repo summary of Cohen's." },

  { type: "bul", title: "Schilder's Philosophy", icon: "FaBook", src: C9("1124–1125") + " + SUPP", b: [
    "Canal 'system', not canal — includes lateral canals, fins, isthmuses, deltas",
    "Cleaning and shaping and obturation are interdependent: the shape is created **for** the obturation",
    "Heat makes GP flow; vertical pressure moves it into every space",
    "Minimal sealer — gutta-percha should fill the system",
    "Radiographic evidence of filled lateral canals ('puffs') seen as a sign of 3D obturation",
  ], key: "Shape for the fill: warm vertical compaction begins at the shaping stage.",
    n: "Schilder's concept. The 'puffs' are commonly cited; the meaning of filled lateral canals for outcome is debated." },

  { type: "two", title: "Indications and Contraindications", src: S,
    l: { h: "Indications", icon: "FaCheckCircle", b: ["Canals with irregularities, fins, isthmuses", "Internal resorption", "C-shaped canals", "Lateral/accessory canals suspected", "Dens invaginatus", "Well-tapered canals with a small apical foramen"] },
    r: { h: "Contraindications / caution", icon: "FaExclamationTriangle", b: ["Open apex without barrier", "Severely curved, narrow canals (plugger can't reach)", "Thin roots — heat and force risk", "Inadequately tapered preparation", "Operator inexperience / no equipment"] },
    n: "Indications and contraindications — supplementary list consistent with standard texts." },

  { type: "diag", title: "Canal Shape for Warm Vertical Compaction", src: C9(1124),
    p: [
      { items: [], cap: "Continuous taper, small foramen", o: { canTop: 0.62, canApex: 0.04 } },
      { items: [{ t: "plugger", to: 0.65, frac: 0.82 }, { t: "mark", at: 0.65, label: "Plugger ≈ 4–5 mm from WL" }], cap: "Plugger reaches apical third", o: { canTop: 0.62, canApex: 0.04 } },
    ],
    b: ["Requires a **continuously tapering funnel shape** (Cohen 12e)", "**As small an apical foramen as possible**", "Taper gives resistance to apical movement of softened GP", "Coronal flare must let pluggers reach within ~4–5 mm of WL"],
    n: "Repo: funnel shape with as small an apical foramen as possible. Plugger depth supplementary." },

  { type: "cards", title: "Armamentarium — Warm Vertical Compaction", src: C9(1125) + " + SUPP", c: [
    { h: "Non-standardised cones", t: "Chosen to replicate the canal taper (F, FM, M…), trimmed to fit", i: "FaLayerGroup", bg: "D9603B" },
    { h: "Schilder pluggers", t: "Graduated series of flat-ended pluggers, marked at 5 mm intervals", i: "FaArrowsAltV" },
    { h: "Heat carrier / source", t: "Flame-heated carrier, Touch 'n Heat or System B", i: "FaFire", bg: "B23A48" },
    { h: "Back-fill", t: "GP segments (sectional) or injection device (Obtura / extruder)", i: "FaSyringe" },
    { h: "Sealer", t: "Thin coat; heat-tolerant sealer", i: "FaTint", bg: "D69A2D" },
    { h: "Ancillary", t: "Paper points, GP gauge, scalpel, radiographs, dappen dish with alcohol", i: "FaTools" },
  ], n: "Armamentarium. Repo mentions Touch 'n Heat and System B; the rest is supplementary." },

  { type: "img", title: "Armamentarium — Warm Vertical Tray", src: S,
    ph: ["Photograph: non-standardised cones, Schilder plugger set, heat source (Touch 'n Heat / System B), back-fill device"],
    b: ["Pluggers laid out from largest to smallest", "Rubber stops set at prefit depths", "Heat source tested before the patient is seated", "Back-fill device warmed and ready"],
    n: "Insert a photo of your department's warm vertical tray." },

  { type: "bul", title: "Schilder Pluggers", icon: "FaArrowsAltV", src: S, b: [
    "Series of stainless steel hand pluggers in graduated sizes (commonly #8 to #12 including half sizes)",
    "Flat, smooth working ends; serrations/markings every **5 mm** to gauge depth",
    "Larger pluggers for the coronal third, smaller for middle and apical thirds",
    "Plugger must compact GP — not bind on the dentin walls",
    "NiTi pluggers available for curved canals",
  ], key: "A plugger that binds on dentin transmits force to the root, not the gutta-percha.",
    n: "Supplementary — verify Schilder plugger numbering and markings with the manufacturer's catalogue." },

  { type: "diag", title: "Plugger Prefit — Three Pluggers, Three Levels", src: S,
    p: [
      { items: [{ t: "plugger", to: 0.25, frac: 0.85 }], cap: "Coronal plugger", o: { canTop: 0.6 } },
      { items: [{ t: "plugger", to: 0.45, frac: 0.85 }], cap: "Middle plugger", o: { canTop: 0.6 } },
      { items: [{ t: "plugger", to: 0.65, frac: 0.85 }, { t: "mark", at: 0.65, label: "4–5 mm" }], cap: "Apical plugger", o: { canTop: 0.6 } },
    ],
    b: ["Prefit pluggers **before** obturation", "Each should reach its level without binding", "Mark depths with rubber stops", "Smallest plugger: within ~4–5 mm of WL"],
    n: "Plugger prefit is a critical preparatory step. Values supplementary." },

  { type: "bul", title: "Master Cone Selection — Non-Standardised", icon: "FaRulerVertical", src: C9("1124–1125"), b: [
    "A **non-standardised** cone is chosen to closely replicate the canal's own taper",
    "This permits genuine **hydraulic pressure** during compaction",
    "Cone tip is trimmed (GP gauge / scalpel) until it binds near the terminus",
    "Fit **0.5–2 mm SHORT** of the prepared working length, with resistance to displacement",
    "Cone diameter is intentionally **larger than the canal at the terminus**",
  ], key: "In warm vertical compaction the cone is fitted SHORT — heat and pressure carry it to length.",
    n: "Directly from the repo (Cohen's PDF p.1124–1125)." },

  { type: "diag", title: "Why Fit the Cone Short?", src: C9("1124–1125"),
    p: [
      { items: [{ t: "cone", to: 0.9, frac: 0.95 }, { t: "mark", at: 0.9, label: "0.5–2 mm short" }], cap: "Cone fitted short", o: { canTop: 0.55 } },
      { items: [{ t: "fill", from: 0.62, to: 1 }, { t: "plugger", to: 0.62, frac: 0.8 }, { t: "down" }], cap: "Softened GP moves apically", o: { canTop: 0.55 } },
    ],
    b: ["Softened GP moves apically under vertical pressure", "A cone fitted at full length would be pushed beyond the foramen", "Cone larger than canal at terminus = apical resistance", "Confirm with a cone-fit radiograph"],
    n: "Visual explanation: the down-pack moves softened GP apically by about 0.5–2 mm." },

  { type: "bul", title: "Sealer in Warm Vertical Compaction", icon: "FaTint", src: S, b: [
    "Use a **thin coat** — applied to the canal walls with the master cone or a paper point",
    "Sealer acts as a lubricant and fills micro-gaps, not as a space filler",
    "Excess sealer + hydraulic pressure → sealer extrusion ('puffs')",
    "Heat accelerates setting of some sealers (e.g. ZOE) — work efficiently",
    "Use sealers that tolerate heat (epoxy resin; heat-tolerant bioceramic formulations)",
  ], key: "Warm vertical compaction is GP-dominant: sealer is a thin film.",
    n: "Supplementary — sealer handling in warm techniques." },

  { type: "steps", title: "Warm Vertical Compaction — Overview of Steps", src: C9("1125–1126"), s: [
    ["Prefit", "Pluggers prefit to coronal, middle and apical levels"],
    ["Cone fit", "Non-standardised cone 0.5–2 mm short with tug-back; radiograph"],
    ["Sealer + seat", "Thin sealer coat; seat cone; sear off at orifice"],
    ["Down-pack", "Heat → remove increment → compact; repeat to apical 4–5 mm"],
    ["Back-pack", "Fill coronal two-thirds with heated GP segments or injection"],
    ["Finish", "Compact at orifice, clean chamber, seal, radiograph"],
  ], n: "Overview of Schilder's technique as summarised in the repo." },

  { type: "bul", title: "Down-Pack (Apical Phase) — Step by Step", icon: "FaArrowsAltV", src: C9("1125–1126") + " + SUPP", b: [
    "Sear off the cone at the orifice with the heat carrier; compact with the largest plugger",
    "Insert heated carrier 3–4 mm into the GP; withdraw — removes a coronal increment",
    "Immediately compact the softened GP apically with the prefit plugger",
    "Repeat: heat, remove, compact — each **wave** moves 3–4 mm deeper",
    "Stop when the **apical 4–5 mm** remains as a dense compacted plug",
  ], key: "Each 'heat–remove–compact' cycle is one wave of compaction.",
    n: "Repo (Cohen's): coronal GP removed in successive increments with a heated plugger or spreader, compacting the remaining material in stages until the apical portion is reached. Increment sizes are supplementary." },

  { type: "diag", title: "Down-Pack — Waves of Compaction", src: C9("1125–1126"),
    p: [
      { items: [{ t: "fill", from: 0, to: 1 }, { t: "plugger", to: 0.02, frac: 0.85 }, { t: "heat", at: 0.05 }], cap: "1. Sear at orifice", o: { canTop: 0.6 } },
      { items: [{ t: "fill", from: 0.25, to: 1 }, { t: "plugger", to: 0.25, frac: 0.85 }, { t: "heat", at: 0.3 }], cap: "2. Coronal wave", o: { canTop: 0.6 } },
      { items: [{ t: "fill", from: 0.45, to: 1 }, { t: "plugger", to: 0.45, frac: 0.85 }, { t: "heat", at: 0.5 }], cap: "3. Middle wave", o: { canTop: 0.6 } },
      { items: [{ t: "fill", from: 0.65, to: 1 }, { t: "plugger", to: 0.65, frac: 0.85 }, { t: "lateral", at: 0.8, side: 1, filled: true }, { t: "mark", at: 0.65, label: "4–5 mm" }], cap: "4. Apical plug", o: { canTop: 0.6 } },
    ],
    n: "Four-panel visual of the down-pack. The lateral canal is shown filling under hydraulic pressure in the final wave." },

  { type: "bul", title: "Apical Plug and Length Control", icon: "FaBullseye", src: S, b: [
    "Final apical plug typically 4–5 mm long",
    "Plugger reaching this depth with firm pressure seals the apical portion",
    "Hydraulic pressure may push sealer/GP into lateral canals and through the foramen",
    "Control comes from: cone fitted short, small foramen, continuous taper, controlled pressure",
    "Optional radiograph after down-pack to check apical fill before back-pack",
  ], key: "Length control in warm vertical compaction is built into the preparation and cone fit — not the plugger.",
    n: "Supplementary — length control." },

  { type: "bul", title: "Post Space at the Down-Pack Stage", icon: "FaWrench", src: S, b: [
    "If a post is planned, back-pack only partially — or not at all",
    "Apical plug of ~4–5 mm GP remains as the seal",
    "Avoids later GP removal with rotary instruments, which can disturb the apical seal",
    "Post-space preparation itself is covered in Topic 8",
  ], key: "Warm vertical compaction creates the post space as part of the technique.",
    n: "Practical advantage of warm vertical. Topic 8 covers post-space preparation." },

  { type: "bul", title: "Back-Pack (Coronal Phase) — Sectional Method", icon: "FaLayerGroup", src: C9(1126), b: [
    "Coronal two-thirds back-filled with small **preheated GP segments**",
    "'Sectional' method: **3–4 mm segments** sized to the canal",
    "Each segment is placed, heated and compacted in turn",
    "Continue to the orifice",
    "Avoid trapping air between segments — compact each fully before the next",
  ], key: "Back-fill in small increments; large increments trap voids.",
    n: "Repo (Cohen's PDF p.1126): back-filling with 3–4 mm preheated segments." },

  { type: "bul", title: "Back-Pack — Injection Devices", icon: "FaSyringe", src: S, b: [
    "Thermoplasticised GP delivered by an injection gun (Obtura II type) or extruder",
    "Needle placed against the apical plug; inject 3–4 mm increments while needle backs out",
    "Compact each increment with a plugger",
    "Faster than sectional back-fill",
    "Device details and stand-alone injection technique belong to **Topic 5**",
  ], key: "Injection back-fill is fast — but each increment still needs compaction.",
    n: "Brief, to avoid overlap with Topic 5." },

  { type: "diag", title: "Back-Pack — Sectional Increments", src: C9(1126),
    p: [
      { items: [{ t: "fill", from: 0.65, to: 1 }, { t: "seg", from: 0.48, to: 0.65 }], cap: "1. First segment", o: { canTop: 0.6 } },
      { items: [{ t: "fill", from: 0.48, to: 1 }, { t: "seg", from: 0.3, to: 0.48 }, { t: "plugger", to: 0.3, frac: 0.85 }], cap: "2. Heat + compact", o: { canTop: 0.6 } },
      { items: [{ t: "fill", from: 0.04, to: 1 }, { t: "plugger", to: 0.04, frac: 0.85 }], cap: "3. Complete", o: { canTop: 0.6 } },
    ],
    b: ["3–4 mm segments, heated and compacted in turn", "Fill to orifice", "Seal and restore"],
    n: "Visual of the sectional back-fill." },

  { type: "bul", title: "Filling Lateral and Accessory Canals", icon: "FaStream", src: S, b: [
    "Hydraulic pressure pushes sealer (and sometimes GP) into lateral canals — radiographic 'puffs'",
    "Seen more often with warm vertical than with cold lateral compaction",
    "Shows the 3D nature of the fill",
    "But: filled lateral canals do not clearly improve outcome; what matters is disinfection",
    "Extruded sealer puffs at lateral canal exits are usually tolerated",
  ], key: "Radiographic 'puffs' are a sign of hydraulic flow — not by themselves a guarantee of success.",
    n: "Supplementary — balanced view of lateral canal filling." },

  { type: "stat", title: "Temperature Safety in Warm Vertical Compaction", src: S,
    st: [["< 10 °C", "acceptable root-surface temperature rise"], ["Seconds", "short heat applications"], ["Thin roots", "highest risk"]],
    b: ["Flame-heated carriers have unknown, variable temperature", "Electronic sources: set temperature, short activation", "Avoid prolonged heat inside the canal; keep instruments moving", "Mandibular incisors and premolars with thin walls: extra caution"],
    n: "Supplementary — thermal safety." },

  { type: "two", title: "Advantages and Disadvantages — Warm Vertical", src: C9("1124–1126") + " + SUPP", pc: true,
    l: { h: "Advantages", b: ["**3D, homogeneous**, dense filling", "Excellent adaptation to irregularities, resorptions, C-shapes", "Lateral/accessory canals filled", "High GP-to-sealer ratio", "Easy post space (partial back-fill)"] },
    r: { h: "Disadvantages", b: ["Technique-sensitive, longer learning curve", "Less length control; risk of extrusion", "Needs specific taper — more coronal dentin removal", "Heat risk to PDL", "Equipment cost; difficult in curved canals"] },
    n: "Pros and cons. Repo states it fills 3D rather than laminated; others are supplementary." },

  { type: "tbl", title: "Errors in Warm Vertical Compaction", src: S, cw: [2.7, 4.1, 4.4],
    head: ["Error", "Cause", "Prevention / correction"],
    rows: [
      ["GP pulled out with heat carrier", "Carrier not hot enough or withdrawn too slowly", "Correct temperature; brief activation; quick withdrawal"],
      ["Extrusion of GP/sealer", "Cone fitted at length; large foramen; excess pressure", "Fit 0.5–2 mm short; small foramen; controlled pressure"],
      ["Voids in back-fill", "Large increments; insufficient compaction", "3–4 mm increments; compact each"],
      ["Plugger binds on walls", "Inadequate taper; wrong size", "Prefit pluggers; refine shaping"],
      ["Apical portion not filled", "Plugger short; cone too short", "Deeper shaping; prefit plugger to 4–5 mm"],
      ["Heat injury", "Prolonged / excessive heat", "Electronic heat source; short activation"],
    ],
    n: "Errors and remedies — supplementary." },

  { type: "img", title: "Clinical Case — Warm Vertical Compaction", src: S,
    ph: ["Pre-operative radiograph", "Down-pack radiograph (apical plug)", "Post-obturation radiograph showing lateral canal fill"],
    n: "Insert a warm vertical case. Highlight lateral canal fill or irregular anatomy filled." },

  { type: "bul", title: "Warm Vertical Compaction — Summary", icon: "FaClipboardList", src: C9("1124–1126"), b: [
    "Introduced by Schilder for 3D obturation of the canal **system**",
    "Requires a continuously tapering funnel with a small apical foramen",
    "Non-standardised cone fitted **0.5–2 mm short** with resistance to displacement",
    "Down-pack in heat–remove–compact waves to the apical 4–5 mm",
    "Back-pack with 3–4 mm preheated segments (sectional) or injection",
    "Controlled heat sources (Touch 'n Heat, System B) more consistent than flame",
  ], key: "Shape for it, fit the cone short, compact in waves, back-fill in increments.",
    n: "Section summary from the repo." },

  // Continuous wave
  { type: "sec", num: 9, title: "Continuous Wave of Condensation", sub: "Buchanan's single-wave down-pack with System B" },

  { type: "bul", title: "Concept of Continuous Wave", icon: "FaBolt", src: C9(1125) + " + SUPP", b: [
    "Developed by **L. Stephen Buchanan** (1990s) as a simplification of Schilder's technique",
    "Down-pack done in **one continuous movement** with an electronically heated, tapered plugger",
    "Called 'continuous wave' when performed with the **System B** unit (Cohen 12e)",
    "Heat and compaction applied **simultaneously** — one wave instead of several",
    "Back-fill with injection or segments",
  ], key: "One heated plugger, one smooth movement, one wave.",
    n: "Repo: the technique is often called continuous wave when performed with System B. History supplementary." },

  { type: "cards", title: "Armamentarium — Continuous Wave", src: S, c: [
    { h: "System B heat source", t: "Temperature-controlled unit (≈200 °C setting for down-pack); 'touch' activation", i: "FaThermometerHalf", bg: "B23A48" },
    { h: "Buchanan heat pluggers", t: "Tapered tips — e.g. Fine (.06), Fine-Medium (.08), Medium (.10), Medium-Large (.12)", i: "FaArrowsAltV" },
    { h: "Greater-taper cones", t: "Matched to final rotary file taper, or non-standardised cones", i: "FaLayerGroup", bg: "D9603B" },
    { h: "Cold pluggers", t: "Hand pluggers to compact apical plug and back-fill", i: "FaWrench" },
    { h: "Back-fill device", t: "Obtura / Calamus / Elements extruder or GP segments", i: "FaSyringe" },
    { h: "Sealer", t: "Thin coat; heat-tolerant", i: "FaTint", bg: "D69A2D" },
  ], n: "Supplementary — verify plugger sizes and temperatures with the System B / Elements manual." },

  { type: "bul", title: "Master Cone Fit — Continuous Wave", icon: "FaRulerVertical", src: S, b: [
    "Use a greater-taper cone matching the final shaping file, or a non-standardised cone",
    "Fit to full WL (or 0.5 mm short) with tug-back",
    "Trim 0.5–1 mm from the tip if needed so it binds at the terminus",
    "Confirm with radiograph",
    "Matched-taper cones fill more of the canal before heat is applied",
  ], key: "A well-fitted cone is the foundation for a controlled single wave.",
    n: "Supplementary — verify current recommendations." },

  { type: "bul", title: "Heat Plugger Prefit (Binding Point)", icon: "FaRulerVertical", src: S, b: [
    "Choose the heat plugger that binds ~**5–7 mm short of WL**",
    "Set a rubber stop at the binding point depth",
    "The plugger should not reach the apical third — heat must not extrude GP",
    "If the plugger binds too coronally → canal under-tapered; refine shaping",
    "If it goes too deep → choose the next larger plugger",
  ], key: "The binding point defines how deep the down-pack goes.",
    n: "Supplementary — verify with Buchanan's protocol." },

  { type: "steps", title: "Continuous Wave — Down-Pack", src: S, s: [
    ["Sear", "Activate heat; sear cone at orifice"],
    ["Drive", "With heat on, move plugger smoothly apically in ~2 s to just short of its binding point"],
    ["Release heat", "Stop heating at depth"],
    ["Hold", "Maintain firm apical pressure ~10 s while GP cools and shrinks"],
    ["Separation burst", "Brief ~1 s heat burst to free plugger; withdraw with coronal GP"],
    ["Compact", "Compact apical plug with a cold plugger"],
  ], n: "Continuous wave down-pack. Exact times (2 s drive, 10 s hold, 1 s burst) are as commonly taught — verify." },

  { type: "diag", title: "Continuous Wave — Visual Sequence", src: S,
    p: [
      { items: [{ t: "cone", to: 1, frac: 0.95 }, { t: "plugger", to: 0.05, frac: 0.8, heat: true }], cap: "1. Heat on, sear", o: { canTop: 0.6 } },
      { items: [{ t: "fill", from: 0.6, to: 1 }, { t: "plugger", to: 0.6, frac: 0.8, heat: true }, { t: "heat", at: 0.55 }, { t: "down" }], cap: "2. Drive to binding point", o: { canTop: 0.6 } },
      { items: [{ t: "fill", from: 0.6, to: 1 }, { t: "plugger", to: 0.6, frac: 0.8 }, { t: "lateral", at: 0.82, side: -1, filled: true }], cap: "3. Hold ~10 s cool", o: { canTop: 0.6 } },
      { items: [{ t: "fill", from: 0.6, to: 1 }, { t: "seg", from: 0.05, to: 0.6 }], cap: "4. Back-fill", o: { canTop: 0.6 } },
    ],
    n: "Four-panel visual of continuous wave." },

  { type: "bul", title: "Why Hold Pressure While Cooling?", icon: "FaStopwatch", src: S, b: [
    "GP shrinks as it cools",
    "Sustained apical pressure compensates for shrinkage",
    "Keeps the apical plug adapted to walls",
    "Releasing pressure early → apical shrinkage voids",
    "Same principle applies to every warm technique",
  ], key: "Heat expands, cooling shrinks — hold through the cooling.",
    n: "Physics of GP shrinkage." },

  { type: "bul", title: "Back-Fill in Continuous Wave", icon: "FaSyringe", src: S, b: [
    "Injection device needle placed against apical plug and held briefly to re-soften its surface",
    "Inject 3–5 mm increments; allow back-pressure to push needle out",
    "Compact each increment with a hand plugger",
    "Or use sectional segments as in Schilder's technique",
    "Leave space coronally for an orifice barrier if planned",
  ], key: "Back-fill in increments and compact each one.",
    n: "Back-fill detail. Device-specific technique is Topic 5." },

  { type: "tbl", title: "Schilder vs Continuous Wave", src: S, cw: [2.6, 4.3, 4.3],
    head: ["Feature", "Schilder warm vertical", "Continuous wave"],
    rows: [
      ["Heat source", "Flame carrier / Touch 'n Heat", "System B type with temperature control"],
      ["Waves", "Several heat–remove–compact cycles", "Single continuous movement"],
      ["Pluggers", "Graduated series of hand pluggers", "Tapered heat pluggers + small hand pluggers"],
      ["Cone", "Non-standardised, 0.5–2 mm short", "Greater taper / non-standardised, at or near WL"],
      ["Time", "Longer", "Faster"],
      ["Heat control", "Variable", "Consistent"],
      ["Learning curve", "Steeper", "Moderate"],
    ],
    n: "Comparison of the two vertical techniques." },

  { type: "two", title: "Advantages and Disadvantages — Continuous Wave", src: S, pc: true,
    l: { h: "Advantages", b: ["Faster than multi-wave Schilder technique", "Consistent, controlled heat", "Good apical density and adaptation", "Fills lateral canals", "Simultaneous heat + compaction"] },
    r: { h: "Disadvantages", b: ["Equipment cost", "Needs adequate taper for plugger", "Risk of extrusion if plugger too deep", "Heat risk with long activation", "Heat-sensitive sealers"] },
    n: "Supplementary." },

  { type: "bul", title: "Continuous Wave — Errors and Tips", icon: "FaExclamationTriangle", src: S, b: [
    "Plugger too deep → extrusion; respect the binding point",
    "Heat too long → PDL injury; keep activation brief",
    "Not holding pressure → apical voids",
    "Separation burst too long → apical plug pulled out",
    "Check apical plug with a radiograph if unsure before back-fill",
  ], key: "Most errors are about depth and time — mark the depth, count the seconds.",
    n: "Practical errors." },

  { type: "img", title: "Clinical Case — Continuous Wave", src: S,
    ph: ["Cone-fit radiograph (greater-taper cone)", "Post-down-pack radiograph", "Final radiograph"],
    n: "Insert continuous wave case." },

  // Other warm variants
  { type: "sec", num: 10, title: "Other Warm Compaction Variants", sub: "Warm lateral · Thermomechanical · Hybrid · Newer devices" },

  { type: "bul", title: "Warm Lateral Compaction", icon: "FaFire", src: S, b: [
    "Combines lateral compaction's **length control** with heat-induced **homogeneity**",
    "A heated spreader (e.g. **Endotec**, or Touch 'n Heat / System B spreader tips) softens GP as it is inserted",
    "Accessory cones placed as in cold lateral compaction",
    "Produces a denser, more homogeneous mass than cold lateral",
    "Lower heat than vertical techniques; less extrusion risk",
  ], key: "Warm lateral: lateral technique, warm material.",
    n: "Supplementary." },

  { type: "steps", title: "Warm Lateral Compaction — Technique", src: S, s: [
    ["Master cone", "Standardised cone fitted to WL with tug-back"],
    ["Cold spreader", "Initial cold lateral compaction with 1–2 accessory cones"],
    ["Heated spreader", "Heated spreader inserted alongside — softens and compacts"],
    ["Accessory cones", "Cone placed in the space; repeat"],
    ["Finish", "Sear, vertically compact coronally"],
  ], n: "Supplementary — verify device-specific steps." },

  { type: "bul", title: "Thermomechanical Compaction (McSpadden)", icon: "FaCogs", src: S, b: [
    "McSpadden compactor (1979): engine-driven instrument like a reverse-turned Hedström",
    "Friction generates heat that plasticises GP; flutes drive it apically and laterally",
    "Fast; good adaptation",
    "Risks: extrusion, instrument fracture, heat, gouging of walls",
    "Successors: Quick-Fill, Microseal, GuttaCondensor (largely Topic 5)",
  ], key: "Frictional heat from rotation — fast but less controllable.",
    n: "Supplementary — brief because it overlaps with Topic 5." },

  { type: "bul", title: "Hybrid Technique (Tagger)", icon: "FaLayerGroup", src: S, b: [
    "Tagger et al. (1984)",
    "Apical portion: **cold lateral compaction** (length control)",
    "Coronal portion: **thermomechanical compaction** (homogeneity)",
    "Reduces extrusion risk of thermomechanical compaction",
    "Good example of combining the strengths of both approaches",
  ], key: "Use lateral where length control matters, warm where density matters.",
    n: "Supplementary — verify citation." },

  { type: "bul", title: "Lateral–Vertical Combination", icon: "FaArrowsAltV", src: S, b: [
    "Cold lateral compaction in apical third",
    "Then heated plugger removes coronal cones and vertically compacts",
    "Coronal two-thirds back-filled",
    "Useful in curved canals where the plugger can't reach the apical third",
    "Common in practice",
  ], key: "Combines apical length control with coronal density.",
    n: "Supplementary." },

  { type: "bul", title: "Newer Warm Compaction Devices", icon: "FaBolt", src: S, b: [
    "Combined down-pack/back-fill units (Elements, Calamus Dual, BeeFill 2in1 type)",
    "Cordless heat pluggers and extruders",
    "Temperature-controlled pluggers with smaller, more flexible tips (NiTi)",
    "Bioceramic sealers formulated to tolerate heat",
    "Verify current brand names and specifications — the market changes quickly",
  ], key: "Devices change; principles don't.",
    n: "Supplementary — brand landscape changes rapidly." },

  { type: "bul", title: "Warm Compaction with Bioceramic Sealers", icon: "FaFlask", src: S, b: [
    "Original bioceramic sealers designed for single-cone (cold) technique",
    "Heat may alter flow, setting time and properties of some formulations",
    "Heat-tolerant ('HiFlow'-type) formulations developed for warm techniques",
    "Evidence still evolving",
    "Single-cone hydraulic technique is Topic 5",
  ], key: "Check the manufacturer's guidance before heating a bioceramic sealer.",
    n: "Supplementary — verify current literature." },
];
