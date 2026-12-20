// Part 4 — Comparison, evidence, special situations, evaluation, conclusion
const C9 = (p) => `Cohen's Pathways of the Pulp 12e, Ch.9, PDF p.${p} (repo notes)`;
const S = "SUPP";

module.exports = [
  { type: "sec", num: 11, title: "Comparison of Obturation Approaches", sub: "Properties, evidence and choosing a technique" },

  { type: "tbl", title: "Comparison Table — Technique Basics", src: C9("1120–1126") + " + SUPP", cw: [2.4, 3.0, 3.0, 3.0],
    head: ["Feature", "Cold lateral", "Warm vertical (Schilder)", "Continuous wave"],
    rows: [
      ["Master cone", "Standardised ISO", "Non-standardised, trimmed", "Greater taper / non-standardised"],
      ["Cone position", "At WL with tug-back", "0.5–2 mm short of WL", "At or near WL"],
      ["Main instrument", "Spreader", "Heat carrier + pluggers", "Heat plugger (System B)"],
      ["Heat", "None (searing only)", "Yes, staged", "Yes, single wave"],
      ["Force direction", "Lateral (wedge)", "Vertical (hydraulic)", "Vertical (hydraulic)"],
      ["Canal shape needed", "Room for spreader", "Continuous taper, small foramen", "Taper to plugger binding point"],
    ],
    n: "Comparison table part 1." },

  { type: "tbl", title: "Comparison Table — Quality of Fill", src: C9("1120, 1124") + " + SUPP", cw: [2.4, 3.0, 3.0, 3.0],
    head: ["Feature", "Cold lateral", "Warm vertical (Schilder)", "Continuous wave"],
    rows: [
      ["Nature of mass", "Laminated cones + sealer", "Homogeneous", "Homogeneous"],
      ["Irregularities / fins", "Poorly filled", "Well filled", "Well filled"],
      ["Lateral canals", "Rarely filled", "Frequently filled", "Frequently filled"],
      ["GP : sealer ratio", "Lower", "High", "High"],
      ["Voids", "Between cones / spreader tracts", "Between back-fill increments", "Between back-fill increments"],
      ["Length control", "Excellent", "Moderate", "Good"],
    ],
    n: "Comparison table part 2." },

  { type: "tbl", title: "Comparison Table — Clinical Practicalities", src: C9("1123–1124") + " + SUPP", cw: [2.4, 3.0, 3.0, 3.0],
    head: ["Feature", "Cold lateral", "Warm vertical (Schilder)", "Continuous wave"],
    rows: [
      ["Extrusion risk", "Low", "Higher", "Moderate"],
      ["Root fracture risk", "Wedging stress (1.5 kg)", "Vertical stress if plugger binds", "Similar to Schilder"],
      ["Heat risk to PDL", "None", "Present", "Present (controlled)"],
      ["Time", "Moderate–long", "Long", "Short–moderate"],
      ["Equipment cost", "Low", "Moderate", "High"],
      ["Learning curve", "Easy", "Steep", "Moderate"],
      ["Post space / retreatment", "Easy", "Easy (partial back-fill)", "Easy"],
    ],
    n: "Comparison table part 3." },

  { type: "custom", title: "Comparison at a Glance", src: S,
    draw: async (s, k) => {
      const { pres, C, HEX, MX, BODY_Y } = k;
      const rows = [["Length control", 5, 3, 4], ["Homogeneity", 2, 5, 5], ["Fills irregularities", 2, 5, 5], ["Simplicity", 5, 2, 3], ["Low cost", 5, 3, 2], ["Speed", 3, 2, 4], ["Low extrusion risk", 5, 2, 3]];
      const heads = ["Cold lateral", "Warm vertical", "Continuous wave"];
      const x0 = MX + 3.2, cw = 2.95, rh = 0.62;
      heads.forEach((h, i) => s.addText(h, { x: x0 + i * cw, y: BODY_Y, w: cw, h: 0.45, fontSize: 16, bold: true, color: C.text2, align: "center", margin: 0, isTextBox: true, objectName: "Column heading" }));
      rows.forEach((r, j) => {
        const y = BODY_Y + 0.6 + j * rh;
        s.addText(r[0], { x: MX, y, w: 3.1, h: rh - 0.1, fontSize: 15, bold: true, color: C.text1, valign: "middle", margin: 0, isTextBox: true, objectName: "Row label" });
        for (let i = 0; i < 3; i++) for (let d = 0; d < 5; d++) {
          const filled = d < r[i + 1];
          s.addShape(pres.shapes.OVAL, { x: x0 + i * cw + 0.38 + d * 0.45, y: y + 0.12, w: 0.3, h: 0.3, fill: { color: filled ? HEX.accent1 : HEX.lt2 }, line: { color: filled ? HEX.accent1 : "C9D6D4" }, objectName: "Rating dot" });
        }
      });
      s.addText("Relative ratings (5 = best) — a teaching summary of the tables, not measured data.", { x: MX, y: BODY_Y + 0.6 + 7 * rh + 0.05, w: 12, h: 0.4, fontSize: 13, italic: true, color: C.accent4, margin: 0, isTextBox: true, objectName: "Footnote" });
    },
    n: "Visual summary of the comparison tables. Emphasise that these are qualitative teaching ratings, not measured values." },

  { type: "bul", title: "In Vitro Evidence: Leakage Studies", icon: "FaMicroscope", src: "Endodontic Prognosis via repo [4] + SUPP", b: [
    "Many dye, fluid-filtration and bacterial leakage studies compare techniques",
    "Results are **inconsistent** — methods vary, and lab leakage poorly predicts clinical outcome",
    "Leakage appears determined mainly by the **sealer**, not the core or method (repo)",
    "Warm techniques give a more complete fill of irregular anatomy in the lab (repo)",
  ], key: "Leakage studies can't settle the question — clinical outcome studies are needed.",
    n: "Balanced view of laboratory evidence." },

  { type: "bul", title: "Micro-CT and Void Analysis", icon: "FaSearch", src: S, b: [
    "Micro-CT allows 3D quantification of voids and filling percentage",
    "Warm vertical techniques generally show **higher GP percentage** and fewer voids in irregular canals",
    "Cold lateral shows voids between cones and along spreader tracts",
    "In round, well-shaped canals differences narrow",
    "Voids do not necessarily mean leakage or failure",
  ], key: "Better fill in the lab ≠ proven better healing.",
    n: "Supplementary — cite specific micro-CT studies if presenting numbers." },

  { type: "bul", title: "Clinical Outcome: Toronto Study", icon: "FaChartBar", src: C9(1119), b: [
    "Prospective Toronto studies suggested warm vertical compaction **may** outperform lateral compaction",
    "This finding has **not been confirmed** as definitive",
    "Honest, unresolved point — not a settled technique hierarchy",
  ], key: "Neither technique has been demonstrated definitively superior on outcome-level evidence.",
    n: "Directly from the repo (Cohen's PDF p.1119)." },

  { type: "bul", title: "Clinical Outcome: Systematic Review (2007)", icon: "FaChartBar", src: "Endodontic Prognosis via repo [4]; Peng et al. 2007 (SUPP)", b: [
    "A 2007 systematic review comparing **warm GP techniques** (including carrier-based) vs **cold lateral condensation**",
    "Found **no difference in clinical outcome** (repo)",
    "Also reported: no difference in post-operative pain; **more overextension** with warm GP (Peng et al., J Endod 2007 — verify)",
  ], key: "Outcome is comparable; warm techniques trade length control for homogeneity.",
    n: "Repo states no outcome difference. Details on pain and overextension are supplementary from Peng et al. 2007 — verify." },

  { type: "bul", title: "What Really Determines Outcome?", icon: "FaBullseye", src: C9(1067) + " + SUPP", b: [
    "Pre-operative status (presence/size of periapical lesion)",
    "Quality of disinfection (cleaning and shaping, irrigation)",
    "**Quality** of root filling: length and density — not the technique name",
    "Quality of coronal restoration — similar odds to poor root filling (repo)",
    "Absence of procedural errors",
  ], key: "A good filling made with any accepted technique beats a poor filling made with the 'best' technique.",
    n: "Puts technique in perspective." },

  { type: "bul", title: "Post-Operative Pain", icon: "FaUserMd", src: S, b: [
    "No consistent difference in post-operative pain between warm and cold techniques",
    "Extrusion of sealer/GP may increase short-term discomfort",
    "Pain more closely linked to pre-operative pain, debris extrusion during instrumentation and occlusion",
  ], key: "Choose the technique for the anatomy — not to reduce pain.",
    n: "Supplementary." },

  { type: "custom", title: "Choosing a Technique — Decision Flow", src: S,
    draw: async (s, k) => {
      const { pres, C, HEX, arrow, MX, BODY_Y } = k;
      const box = (x, y, w, h, t, fill, col) => { s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill }, objectName: "Node" }); s.addText(t, { x, y, w, h, fontSize: 14, bold: true, color: col, align: "center", valign: "middle", margin: 4, isTextBox: true, objectName: "Node text" }); };
      const q = (x, y, t) => box(x, y, 3.6, 0.8, t, HEX.dk2, "FFFFFF");
      const a = (x, y, t) => box(x, y, 3.0, 0.8, t, HEX.lt2, HEX.dk2);
      q(MX, BODY_Y, "Open apex / no apical resistance?");
      a(MX + 4.4, BODY_Y, "Apical barrier (MTA/bioceramic) then backfill");
      arrow(s, MX + 3.6, BODY_Y + 0.4, MX + 4.4, BODY_Y + 0.4, C.accent1); s.addText("Yes", { x: MX + 3.6, y: BODY_Y, w: 0.8, h: 0.35, fontSize: 12, color: C.accent1, align: "center", margin: 0, isTextBox: true, objectName: "Edge label" });
      q(MX, BODY_Y + 1.35, "Irregular anatomy? (C-shape, resorption, fins)");
      a(MX + 4.4, BODY_Y + 1.35, "Warm vertical / continuous wave");
      arrow(s, MX + 1.8, BODY_Y + 0.8, MX + 1.8, BODY_Y + 1.35, C.accent4); s.addText("No", { x: MX + 1.85, y: BODY_Y + 0.85, w: 0.6, h: 0.35, fontSize: 12, color: C.accent4, margin: 0, isTextBox: true, objectName: "Edge label" });
      arrow(s, MX + 3.6, BODY_Y + 1.75, MX + 4.4, BODY_Y + 1.75, C.accent1); s.addText("Yes", { x: MX + 3.6, y: BODY_Y + 1.35, w: 0.8, h: 0.35, fontSize: 12, color: C.accent1, align: "center", margin: 0, isTextBox: true, objectName: "Edge label" });
      q(MX, BODY_Y + 2.7, "Severe curvature / thin root?");
      a(MX + 4.4, BODY_Y + 2.7, "Cold lateral with NiTi spreader / hybrid");
      arrow(s, MX + 1.8, BODY_Y + 2.15, MX + 1.8, BODY_Y + 2.7, C.accent4); s.addText("No", { x: MX + 1.85, y: BODY_Y + 2.2, w: 0.6, h: 0.35, fontSize: 12, color: C.accent4, margin: 0, isTextBox: true, objectName: "Edge label" });
      arrow(s, MX + 3.6, BODY_Y + 3.1, MX + 4.4, BODY_Y + 3.1, C.accent1); s.addText("Yes", { x: MX + 3.6, y: BODY_Y + 2.7, w: 0.8, h: 0.35, fontSize: 12, color: C.accent1, align: "center", margin: 0, isTextBox: true, objectName: "Edge label" });
      q(MX, BODY_Y + 4.05, "Routine, well-shaped canal");
      a(MX + 4.4, BODY_Y + 4.05, "Any accepted technique — operator's choice");
      arrow(s, MX + 1.8, BODY_Y + 3.5, MX + 1.8, BODY_Y + 4.05, C.accent4); s.addText("No", { x: MX + 1.85, y: BODY_Y + 3.55, w: 0.6, h: 0.35, fontSize: 12, color: C.accent4, margin: 0, isTextBox: true, objectName: "Edge label" });
      arrow(s, MX + 3.6, BODY_Y + 4.45, MX + 4.4, BODY_Y + 4.45, C.accent1);
      k.addBullets(s, ["A teaching guide — not a rigid rule", "Operator skill and available equipment matter", "Length control vs homogeneity is the core trade-off", "ESE guideline accepts all main techniques"], 8.4, BODY_Y, 4.35, 5.2, { ctx: "decision" });
    },
    n: "Decision flow. Supplementary teaching guide." },

  { type: "bul", title: "Operator Factors", icon: "FaUserMd", src: S, b: [
    "Experience with a technique influences results more than the technique itself",
    "Warm techniques have a steeper learning curve",
    "Training in at least one cold and one warm technique gives flexibility",
    "Consistency: use a technique often enough to stay proficient",
  ], key: "The best technique is one you can perform well and consistently.",
    n: "Supplementary." },

  // Special situations
  { type: "sec", num: 12, title: "Special Clinical Situations", sub: "Matching the technique to the anatomy" },

  { type: "bul", title: "Curved Canals", icon: "FaStream", src: S, b: [
    "Cold lateral: stainless steel spreaders don't reach WL — use **NiTi finger spreaders**",
    "Warm vertical: pluggers may not reach the apical third",
    "Continuous wave: flexible/NiTi heat pluggers help",
    "Hybrid: lateral apically + warm coronally is a practical option",
    "Greater-taper cones reduce reliance on spreader depth",
  ], key: "Curvature limits instrument reach — choose flexible instruments or hybrid methods.",
    n: "Supplementary." },

  { type: "bul", title: "C-Shaped Canals", icon: "FaTooth", src: S, b: [
    "Common in mandibular second molars; fins and isthmuses connect canals",
    "Cold lateral compaction cannot fill the connecting fins",
    "**Warm vertical / continuous wave preferred** — softened GP flows into the C-shape",
    "Ultrasonic activation of irrigants and sealer helps",
    "CBCT helps understand the configuration",
  ], key: "C-shaped anatomy = thermoplastic technique.",
    n: "Supplementary." },

  { type: "bul", title: "Internal Resorption", icon: "FaTooth", src: "Endodontic Prognosis via repo [4] + SUPP", b: [
    "Resorptive defect is wider than the canal above and below it",
    "Cold cones cannot fill the defect",
    "Warm techniques give more complete fill of internal resorption defects (repo)",
    "Down-pack apical portion first, then back-fill the defect",
    "Perforating resorption: repair with MTA/bioceramic",
  ], key: "Thermoplastic GP fills what cones cannot reach.",
    n: "Repo mentions more complete fill in internal resorption defects." },

  { type: "bul", title: "Open Apex / Immature Teeth", icon: "FaExclamationTriangle", src: S, b: [
    "No apical constriction — both standard techniques risk extrusion",
    "Apexification or apical barrier with **MTA / bioceramic** (4–5 mm)",
    "After barrier sets: warm back-fill or cold lateral with custom cone",
    "Thin walls → fracture risk; avoid high forces",
    "Regenerative endodontics in selected immature teeth (separate topic)",
  ], key: "Build the apical stop first, then obturate.",
    n: "Supplementary." },

  { type: "bul", title: "Dens Invaginatus and Complex Anatomy", icon: "FaTooth", src: "Endodontic Prognosis via repo [4] + SUPP", b: [
    "Irregular spaces, invaginations and communications",
    "Warm/thermoplastic techniques give more complete fill (repo)",
    "Magnification and CBCT aid planning",
    "Combine with apical barriers when apex is open",
  ], key: "Complex anatomy favours thermoplastic techniques.",
    n: "Repo: warm techniques achieve more complete fill in dens invaginatus." },

  { type: "bul", title: "Lateral Canals and Isthmuses", icon: "FaStream", src: S, b: [
    "Isthmus: narrow connection between two canals in one root (e.g. mesial roots of mandibular molars)",
    "Disinfection (irrigation, activation) matters most",
    "Warm vertical/continuous wave move GP and sealer into isthmuses",
    "Cold lateral leaves isthmuses filled mainly with sealer or empty",
  ], key: "Isthmuses are filled by flow — not by cones.",
    n: "Supplementary." },

  { type: "bul", title: "Merging Canals (Vertucci Type II)", icon: "FaProjectDiagram", src: S, b: [
    "Two canals join and exit through one foramen",
    "Cold lateral: fit master cone in one canal to WL; second cone fitted to the junction (cut back)",
    "Compact both canals carefully",
    "Warm vertical: down-pack the main canal, then the second canal to the junction",
  ], key: "Only one cone can reach the shared foramen.",
    n: "Supplementary." },

  { type: "bul", title: "Thin Roots and Fracture-Prone Teeth", icon: "FaShieldAlt", src: C9("1123–1124") + " + SUPP", b: [
    "Mandibular incisors, mesial roots of molars, maxillary premolars",
    "Cold lateral wedging stresses → fracture risk (1.5 kg can fracture a root)",
    "Warm techniques: heat risk to thin roots",
    "Options: light-force finger/NiTi spreaders, controlled continuous wave, single-cone (Topic 5)",
    "Preserve dentin during shaping",
  ], key: "Thin roots: minimal force, minimal heat.",
    n: "Repo for fracture risk." },

  { type: "bul", title: "Retreatment Considerations", icon: "FaRedo", src: S, b: [
    "GP placed by either technique can be removed with heat, solvents and files",
    "Cold lateral: cones removed relatively easily (laminated)",
    "Warm vertical: dense mass; heat pluggers help remove",
    "Carrier-based fills are harder to retreat (Topic 5 — GuttaCore improves this)",
    "Sealer type affects removal (bioceramic and resin sealers harder)",
  ], key: "Both cold lateral and warm vertical fillings are readily retreatable.",
    n: "Supplementary." },

  // Evaluation
  { type: "sec", num: 13, title: "Evaluation of Obturation", sub: "Clinical, radiographic and three-dimensional assessment" },

  { type: "bul", title: "Criteria for Evaluation", icon: "FaClipboardList", src: C9(1067) + " + SUPP", b: [
    "**Length**: 0.5–2 mm short of radiographic apex",
    "**Density**: no voids within the filling or at the walls",
    "**Taper**: continuous, reflecting the preparation",
    "**Level of GP**: appropriate for the planned restoration",
    "**Coronal seal**: adequate restoration placed",
  ], key: "Length, density, taper, level, coronal seal.",
    n: "Repo (Cohen's PDF p.1067) lists length, taper, density, level of fill and coronal seal." },

  { type: "tbl", title: "Radiographic Classification of Root Filling Length", src: S, cw: [2.8, 5.4, 3.0],
    head: ["Category", "Definition", "Interpretation"],
    rows: [
      ["Adequate", "Ends 0–2 mm short of radiographic apex", "Acceptable"],
      ["Short", "Ends > 2 mm short of radiographic apex", "Risk of persistent disease"],
      ["Overextended", "Material extends beyond radiographic apex", "Risk if canal underfilled"],
      ["Voids", "Radiolucent gaps in filling or along walls", "Reduced density"],
    ],
    n: "Common categories used in research and clinical audit. Verify thresholds with ESE guidance." },

  { type: "bul", title: "Limitations of Radiographic Evaluation", icon: "FaXRay", src: C9(1067) + " + SUPP", b: [
    "Radiographs cannot show the actual apical seal (repo)",
    "2D projection — buccolingual voids hidden",
    "Sealer radiopacity can mask voids",
    "Use angled views; CBCT in selected cases",
  ], key: "A radiograph shows appearance, not seal.",
    n: "Repo-based caveat." },

  { type: "bul", title: "CBCT in Evaluating Obturation", icon: "FaSearch", src: S, b: [
    "Shows voids and fill in three dimensions",
    "Useful for complex anatomy and outcome assessment",
    "Artefacts (beam hardening) from GP and sealer",
    "Not for routine post-op evaluation — radiation dose (ALARA)",
  ], key: "CBCT is a selective tool, not a routine check.",
    n: "Supplementary." },

  { type: "bul", title: "Follow-Up and Healing", icon: "FaStopwatch", src: S, b: [
    "Recall at 6 months, 1 year, and annually up to 4 years (ESE guidance)",
    "Assess symptoms, signs, and radiographic healing (PAI score)",
    "Healing indicates success regardless of technique used",
  ], key: "Outcome is measured at recall — not on the post-op radiograph.",
    n: "Supplementary — verify current ESE recall recommendations." },

  // Conclusion
  { type: "sec", num: 14, title: "Summary & Exam Preparation", sub: "Take-home messages, university questions and MCQs" },

  { type: "bul", title: "Take-Home Messages (1)", icon: "FaLightbulb", src: C9("1067, 1119–1126"), b: [
    "Obturation **reflects** cleaning and shaping — it cannot correct it",
    "Cold lateral compaction: most broadly applicable, **predictable length control**, laminated fill",
    "Warm vertical compaction: **3D homogeneous** fill; needs a funnel taper, cone fitted short",
    "Continuous wave: Schilder's principle in a single controlled wave with System B",
  ], key: "Know the principle behind each step — then any variant makes sense.",
    n: "Summary part 1." },

  { type: "bul", title: "Take-Home Messages (2)", icon: "FaLightbulb", src: C9("1119–1124") + "; ESE guideline via repo", b: [
    "Light spreader force only — **1.5 kg** can fracture a root",
    "Finger and NiTi spreaders: better control, deeper penetration, better seal",
    "Neither technique is **definitively superior** on outcome evidence",
    "Leakage depends mainly on the **sealer**",
    "Match technique to anatomy — guidelines accept all main techniques",
  ], key: "A well-done filling with any accepted technique is the goal.",
    n: "Summary part 2." },

  { type: "tbl", title: "University Questions on This Topic", src: "Question Paper Bank — ENDODONTICS_MASTER_REPOSITORY.md (repo)", cw: [6.6, 1.5, 3.1],
    head: ["Question", "Marks", "Exam"],
    rows: [
      ["Discuss in detail about obturation techniques and materials", "25", "Nov 2021"],
      ["Describe various obturation techniques; add a note on monoblock", "25", "Jul/Aug 2023 (NU)"],
      ["Define obturation; classify techniques; recent advances", "20", "May 2019 (RGUHS)"],
      ["Classify obturating techniques; discuss thermoplasticised techniques", "20", "Nov 2016 (RGUHS)"],
      ["Discuss obturation techniques and materials", "20", "Mar 2010"],
      ["Describe various obturation techniques and latest advances", "100", "Oct 2008 (RGUHS)"],
      ["Newer obturation techniques", "50", "Dec 2025 (TN MGR)"],
      ["Obturation techniques (short note)", "7", "2015 (NU)"],
      ["Thermoplasticised gutta-percha / indications", "5", "Jun 2017; Oct 2019"],
    ],
    n: "From the repo's question bank. Note: the repo observes continuous wave / System B is not asked by name — it appears within generic obturation technique questions." },

  { type: "tbl", title: "Numbers to Remember", src: C9("1122–1126") + " + SUPP", cw: [5.2, 2.6, 3.4],
    head: ["Parameter", "Value", "Source"],
    rows: [
      ["Spreader prefit (cold lateral)", "1–2 mm short of WL", "Cohen 12e (repo)"],
      ["Force that can fracture a root", "1.5 kg", "Cohen 12e (repo)"],
      ["Master cone position (warm vertical)", "0.5–2 mm short of WL", "Cohen 12e (repo)"],
      ["Sectional back-fill segments", "3–4 mm", "Cohen 12e (repo)"],
      ["Apical plug after down-pack", "~4–5 mm", "Supplementary"],
      ["Safe root-surface temperature rise", "< 10 °C", "Supplementary"],
      ["Ideal end of root filling", "0.5–2 mm short of radiographic apex", "ESE (supplementary)"],
      ["Continuous wave plugger binding point", "~5–7 mm short of WL", "Supplementary"],
    ],
    n: "Quick revision table of the key numbers in this seminar, with where each came from." },

  { type: "two", title: "Rapid-Fire Viva Questions (1)", src: S,
    l: { h: "Questions", icon: "FaQuestionCircle", b: ["Why is 'compaction' preferred to 'condensation'?", "What is tug-back and why can it mislead?", "Why are finger spreaders safer than hand spreaders?", "Why is the master cone fitted short in warm vertical?"] },
    r: { h: "Answers", icon: "FaCheckCircle", b: ["GP is not condensable — it is only compacted / deformed", "Resistance to withdrawal; may come from coronal binding", "Better tactile control, less force, lower fracture risk", "Softened GP moves apically under vertical pressure"] },
    n: "Use as an interactive audience quiz — reveal answers after asking." },

  { type: "two", title: "Rapid-Fire Viva Questions (2)", src: S,
    l: { h: "Questions", icon: "FaQuestionCircle", b: ["What does 'continuous wave' mean?", "Why hold plugger pressure for ~10 s?", "Which technique gives better length control?", "What mainly determines leakage?"] },
    r: { h: "Answers", icon: "FaCheckCircle", b: ["Down-pack in one continuous movement with a heated tapered plugger (System B)", "GP shrinks on cooling — pressure compensates", "Cold lateral compaction", "The sealer (repo: Endodontic Prognosis)"] },
    n: "Second set of quick viva questions." },

  { type: "two", title: "When to Prefer Each Technique", src: S,
    l: { h: "Prefer cold lateral", icon: "FaLayerGroup", b: ["Routine straight or moderately curved canals", "Strict length control needed", "Thin roots where heat is a concern (with light force)", "Limited equipment; teaching settings"] },
    r: { h: "Prefer warm compaction", icon: "FaFire", b: ["C-shaped canals, isthmuses, fins", "Internal resorption, dens invaginatus", "Suspected lateral canals", "Well-tapered canals with a small foramen"] },
    n: "Practical summary of the decision." },

  { type: "bul", title: "How to Structure an Essay Answer", icon: "FaGraduationCap", src: S, b: [
    "Introduction and definition",
    "Objectives / ideal requirements",
    "Classification of techniques",
    "Cold lateral compaction: principle, armamentarium, steps, pros/cons (with diagram)",
    "Warm vertical compaction: principle, armamentarium, steps, pros/cons (with diagram)",
    "Continuous wave and other variants",
    "Comparison table and evidence",
    "Conclusion",
  ], key: "Diagrams + a comparison table score highly.",
    n: "Exam tip slide." },

  { type: "mcq", q: "In cold lateral compaction, the spreader should ideally penetrate to:", o: ["The canal orifice", "Within 1–2 mm of working length", "Exactly working length", "Beyond the apex"], a: 1, e: "Spreader prefit to within 1–2 mm of WL; deeper penetration correlates with better seal (Cohen 12e).", src: C9("1122–1123") },
  { type: "mcq", q: "The force reported as capable of fracturing a root during lateral compaction is:", o: ["0.5 kg", "1.5 kg", "5 kg", "10 kg"], a: 1, e: "As little as 1.5 kg (Cohen 12e). Use light pressure only.", src: C9("1123–1124") },
  { type: "mcq", q: "In Schilder's warm vertical compaction, the master cone is fitted:", o: ["At working length", "0.5–2 mm short of working length", "1 mm beyond working length", "At the orifice"], a: 1, e: "Fitted 0.5–2 mm short with resistance to displacement; heat and pressure move GP apically.", src: C9("1124–1125") },
  { type: "mcq", q: "Which master cone is used in warm vertical compaction?", o: ["Standardised ISO cone", "Non-standardised cone replicating canal taper", "Silver cone", "Resilon cone"], a: 1, e: "A non-standardised cone replicates the canal taper, permitting hydraulic pressure.", src: C9("1124–1125") },
  { type: "mcq", q: "The 'continuous wave' technique is associated with:", o: ["McSpadden", "Schilder", "Buchanan / System B", "Johnson / Thermafil"], a: 2, e: "Buchanan's continuous wave uses the System B heat source.", src: C9(1125) + " + SUPP" },
  { type: "mcq", q: "Which spreader gives deeper penetration and less stress in curved canals?", o: ["Long-handled stainless steel", "NiTi finger spreader", "Plugger", "Lentulo spiral"], a: 1, e: "NiTi spreaders: flexible, reduced stress, deeper penetration (Cohen 12e).", src: C9("1122–1123") },
  { type: "mcq", q: "The sectional back-fill method uses segments of approximately:", o: ["0.5–1 mm", "3–4 mm", "8–10 mm", "Full canal length"], a: 1, e: "3–4 mm preheated segments sized to the canal (Cohen 12e).", src: C9(1126) },
  { type: "mcq", q: "Based on current evidence, which statement is correct?", o: ["Warm vertical is proven superior in outcome", "Cold lateral is proven superior in outcome", "No technique is definitively superior on outcome", "Technique is the main determinant of leakage"], a: 2, e: "Toronto studies suggested a possible advantage for warm vertical but not confirmed; a 2007 systematic review found no outcome difference; leakage depends mainly on sealer.", src: C9(1119) + "; Endodontic Prognosis [4]" },
  { type: "mcq", q: "The accepted safe limit of temperature rise on the external root surface is about:", o: ["2 °C", "10 °C", "25 °C", "50 °C"], a: 1, e: "About 10 °C above body temperature (Eriksson & Albrektsson 1983 — verify).", src: S },
  { type: "mcq", q: "Which canal anatomy is best suited to a thermoplastic (warm) technique?", o: ["Straight, round canal with apical stop", "C-shaped canal", "Open apex without barrier", "Severely curved narrow canal"], a: 1, e: "Warm GP flows into fins and isthmuses of C-shaped canals.", src: S },

  { type: "refs", title: "References (1) — Repository Sources", src: "Repo: Module 2, SubModule 4.5 reference list", b: [
    "Cohen S, Hargreaves KM, Berman LH, eds. Cohen's Pathways of the Pulp, 12th ed. Elsevier; 2021. Ch.9.",
    "Jain P, ed. Current Therapy in Endodontics. Wiley-Blackwell; 2017.",
    "Ingle JI, Bakland LK, Baumgartner JC, eds. Ingle's Endodontics, 7th ed. PMPH-USA; 2019. Ch.22.",
    "Chugal N, Lin LM, eds. Endodontic Prognosis. Springer; 2017.",
    "Gulabivala K, Ng Y-L. Endodontics, 4th ed. Mosby Elsevier; 2014.",
    "Peters OA, ed. The Guidebook to Molar Endodontics, 2nd ed. Springer; 2022.",
    "Berman LH, Hargreaves KM, et al. Harty's Endodontics in Clinical Practice, 7th ed. Elsevier; 2021.",
    "Pameijer CH, Zmener O. Resin materials for root canal obturation. Dent Clin North Am 2010;54(2):325–344.",
  ], n: "Reference list from the repo." },

  { type: "refs", title: "References (2) — Supplementary (Verify)", src: S, b: [
    "Schilder H. Filling root canals in three dimensions. Dent Clin North Am 1967;11:723–744.",
    "Schilder H. Cleaning and shaping the root canal. Dent Clin North Am 1974;18:269–296.",
    "Buchanan LS. The continuous wave of obturation technique. Dent Today 1996.",
    "Allison DA, Weber CR, Walton RE. Influence of canal preparation on apical and coronal obturation. J Endod 1979.",
    "Sjögren U, Hägglund B, Sundqvist G, Wing K. Factors affecting long-term results of endodontic treatment. J Endod 1990;16:498–504.",
    "Peng L, Ye L, Tan H, Zhou X. Outcome of root canal obturation by warm gutta-percha vs cold lateral condensation: a meta-analysis. J Endod 2007;33:106–109.",
    "Eriksson AR, Albrektsson T. Temperature threshold levels for heat-induced bone tissue injury. J Prosthet Dent 1983;50:101–107.",
    "Grossman's Endodontic Practice, 14th ed.; European Society of Endodontology quality guidelines (2006).",
  ], n: "Supplementary references — verify details before use." },

  { type: "end", title: "Thank You", sub: "Questions & Discussion" },
];
