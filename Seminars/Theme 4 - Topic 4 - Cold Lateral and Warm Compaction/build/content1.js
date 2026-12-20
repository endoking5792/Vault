// Part 1 — Introduction, history, classification, principles, materials
const C9 = (p) => `Cohen's Pathways of the Pulp 12e, Ch.9, PDF p.${p} (repo notes)`;
const S = "SUPP";

module.exports = [
  { type: "title", title: "Root Canal Obturation Techniques: Cold Lateral Compaction and Warm Compaction",
    sub: "Theme 4 · Obturation & Post-Endodontic Restoration — Seminar Topic 4",
    meta: "Presented by: ______________________\nGuided by: ______________________\nDepartment of Conservative Dentistry & Endodontics\nDate: ______________",
    n: "Welcome. This seminar covers the principles, armamentarium, techniques, indications, advantages, limitations and comparison of cold lateral compaction and warm compaction techniques. Fill in presenter, guide and date before presenting." },

  { type: "bul", title: "Contents", icon: "FaListOl", src: S, b: [
    "Introduction, definitions and objectives of obturation",
    "Historical evolution of compaction techniques",
    "Classification of obturation techniques",
    "Biological and mechanical principles behind compaction",
    "Materials recap: cones, spreaders, pluggers, sealers",
    "**Cold lateral compaction** — principles, armamentarium, technique, modifications",
    "**Warm vertical compaction** (Schilder) and **continuous wave** (Buchanan)",
    "Other warm variants: warm lateral, thermomechanical, hybrid",
    "Comparison, evidence, special situations, evaluation",
    "Summary, university questions, MCQs, references",
  ], n: "Outline of the talk. The two core techniques are cold lateral compaction and warm (vertical) compaction; the rest of the seminar builds the background needed to understand and compare them." },

  { type: "cards", title: "Learning Objectives", src: S, intro: "By the end of this seminar the audience should be able to:", c: [
    { h: "Explain", t: "The biological and mechanical principles on which lateral and vertical compaction are based", i: "FaBook" },
    { h: "Select", t: "The correct armamentarium: cones, spreaders, pluggers, heat sources and sealer", i: "FaTools" },
    { h: "Perform", t: "Each technique step by step, and recognise and correct common errors", i: "FaUserMd" },
    { h: "Compare", t: "Techniques on homogeneity, length control, fracture risk, time and evidence", i: "FaBalanceScale" },
    { h: "Decide", t: "Which technique suits a given canal anatomy or clinical situation", i: "FaProjectDiagram" },
    { h: "Evaluate", t: "The quality of an obturation clinically and radiographically", i: "FaXRay" },
  ], n: "Six learning objectives framed as action verbs. Keep these in mind; the summary at the end maps back to each." },

  { type: "two", title: "Where This Topic Sits in Theme 4", src: S,
    intro: "Seminar topics are complementary — this deck avoids duplicating neighbouring topics.",
    l: { h: "Covered in depth here (Topic 4)", icon: "FaBullseye", b: ["Cold lateral compaction and its modifications", "Warm vertical compaction (Schilder)", "Continuous wave of condensation (System B)", "Warm lateral, thermomechanical and hybrid compaction", "Back-filling as a step of warm compaction", "Comparison of compaction approaches"] },
    r: { h: "Only briefly referenced", icon: "FaStream", b: ["Topic 1: obturation biology/objectives in detail", "Topic 2: sealer classification and chemistry", "Topic 3: gutta-percha composition and core materials", "Topic 5: single-cone/hydraulic, carrier-based, injection systems", "Topics 6–8: coronal seal and post-endodontic restoration"] },
    n: "Explain the boundary with colleagues' topics. Where neighbouring topics are mentioned, it is only to the extent needed to understand compaction." },

  // ---------------- Section 1
  { type: "sec", num: 1, title: "Introduction & Objectives", sub: "What obturation is meant to achieve — and what it cannot" },

  { type: "def", title: "Definition of Obturation", term: "OBTURATION", src: S,
    text: "The method used to fill and seal a cleaned and shaped root canal using a root canal sealer and core filling material.",
    cite: "AAE Glossary of Endodontic Terms (verify current edition wording)",
    b: ["**Compaction** = pressing the core material (gutta-percha) against canal walls and into irregularities", "Term 'condensation' is older usage — gutta-percha is not truly condensable, so 'compaction' is now preferred"],
    n: "Define obturation. Point out the terminology shift from 'condensation' to 'compaction': gutta-percha cannot be condensed (its volume does not reduce meaningfully under pressure), it is only compacted / adapted." },

  { type: "bul", title: "Obturation in the Endodontic Triad", icon: "FaLayerGroup", src: S,
    key: "Obturation is the final step of canal treatment — it seals what cleaning and shaping have achieved, but cannot compensate for what they missed.",
    b: ["Classic 'triad' of root canal treatment:", "- Access cavity preparation", "- Cleaning and shaping (chemomechanical preparation)", "- Obturation (three-dimensional filling and sealing)", "Each step depends on the previous one", "A well-shaped canal is the single biggest determinant of how easily and how well it can be obturated"],
    n: "Situate obturation within the sequence. The shaping step determines which obturation techniques are even possible — e.g. warm vertical needs a continuous taper." },

  { type: "bul", title: "Obturation Reflects Cleaning & Shaping", icon: "FaSearch", src: C9(1067),
    key: "It is NOT possible to judge the actual quality of the apical seal from a radiograph alone.",
    b: ["Obturation quality is a **reflection** of cleaning-and-shaping quality, not an independent correction for it", "Evaluated by: **length, taper, density**, level of GP fill and an adequate **coronal seal**", "No current material or technique prevents leakage entirely", "An impervious seal may not even be achievable — dentin is porous and tubular, and canals are irregular"],
    n: "This is directly from Cohen's Ch.9 as summarised in the repo notes. Stress the honest caveat: radiographs show radiographic appearance, not seal." },

  { type: "cards", title: "Functional Objectives of Obturation", src: C9(1067), c: [
    { h: "Reduce coronal leakage", t: "Limit bacterial contamination re-entering from the oral cavity", i: "FaShieldAlt" },
    { h: "Seal the apex", t: "Prevent periapical tissue fluids from percolating into the canal and nourishing residual bacteria", i: "FaTint" },
    { h: "Entomb irritants", t: "Trap remaining bacteria and debris where host defences cannot reach them", i: "FaLayerGroup" },
  ], n: "The three functional purposes per Cohen's. 'Entombment' is the realistic aim since complete sterilisation of the canal system is not achievable." },

  { type: "bul", title: "Ideal Root Canal Filling — What Compaction Aims For", icon: "FaBullseye", src: S, b: [
    "**Three-dimensional** fill of the entire canal system, including lateral canals, fins and isthmuses",
    "**Dense and homogeneous** — no voids within the mass or at the wall interface",
    "**Correct length** — ending at the apical constriction / within 0.5–2 mm of radiographic apex",
    "**Tapered**, mirroring the prepared canal shape",
    "**Minimal sealer film**, maximal core material — sealer is the weak link (dissolution, shrinkage)",
    "No extrusion of core material or sealer into periapical tissues",
  ], n: "Every compaction technique is trying to approach these ideals. Lateral compaction approaches them by stacking many cones; warm compaction by softening one mass and pressing it into the canal shape." },

  { type: "stat", title: "How Much Does Obturation Matter?", src: S,
    st: [["58%", "failures blamed on incomplete obturation (Washington Study)"], ["Similar odds", "poor root filling vs poor coronal restoration (meta-analysis, repo)"]],
    b: ["Washington Study figure is historical; later authors note 'poor fill' often reflects **poor cleaning & shaping** behind it", "Healing odds are highest when **both** root filling and coronal restoration are adequate (Cohen 12e Ch.9, PDF p.1067)", "Take-home: technique choice matters less than canal disinfection and an immediate coronal seal"],
    n: "Washington study (Ingle) is the classic figure — mark as supplementary and verify exact percentage (commonly quoted 58.66%). The meta-analysis on similar odds is from the repo notes (Cohen 12e)." },

  { type: "steps", title: "Prerequisites Before Obturation", src: S, s: [
    ["Asymptomatic tooth", "No persistent pain, tenderness to percussion or swelling (severe symptoms → delay)"],
    ["Dry canal", "No persistent exudate or haemorrhage; paper points come out dry"],
    ["Completed shaping", "Canal prepared to final size and taper at the correct working length"],
    ["Final irrigation", "Smear layer removed; final rinse completed and canal dried"],
    ["Intact seal", "Temporary restoration intact between visits; no gross recontamination"],
    ["Sinus tract", "If present, not an absolute bar — many clinicians obturate once it has closed"],
  ], n: "Clinical readiness criteria. Note that single-visit treatment is acceptable when these criteria are met at the same appointment." },

  { type: "custom", title: "The Apical Terminus of Obturation", src: S,
    draw: async (s, k) => {
      const { pres, C, HEX, addBullets, arrow, poly, MX, BODY_Y } = k;
      // simplified apex schematic
      const x0 = 1.2, y0 = BODY_Y + 0.2;
      poly(s, [[x0, y0], [x0 + 3.6, y0], [x0 + 2.7, y0 + 4.8], [x0 + 1.8, y0 + 5.2], [x0 + 0.9, y0 + 4.8]], "F4EDE4", HEX.accent4, "Root apex");
      poly(s, [[x0 + 1.35, y0], [x0 + 2.25, y0], [x0 + 1.95, y0 + 3.6], [x0 + 1.88, y0 + 3.9], [x0 + 2.05, y0 + 4.55], [x0 + 1.55, y0 + 4.55], [x0 + 1.72, y0 + 3.9], [x0 + 1.65, y0 + 3.6]], "FFFFFF", HEX.accent4, "Canal");
      poly(s, [[x0 + 1.37, y0 + 0.02], [x0 + 2.23, y0 + 0.02], [x0 + 1.93, y0 + 3.6], [x0 + 1.88, y0 + 3.85], [x0 + 1.72, y0 + 3.85], [x0 + 1.67, y0 + 3.6]], HEX.accent1, null, "Root filling");
      const lab = (yy, t, c) => { arrow(s, x0 + 4.4, yy, x0 + 2.2, yy, c, 1.25); s.addText(t, { x: x0 + 4.45, y: yy - 0.22, w: 2.4, h: 0.44, fontSize: 13, color: c, margin: 0, valign: "middle", isTextBox: true, objectName: "Label" }); };
      lab(y0 + 3.88, "Apical constriction (minor diameter)", C.text2);
      lab(y0 + 4.55, "Apical foramen (major diameter)", C.text2);
      lab(y0 + 5.15, "Radiographic apex", C.accent4);
      addBullets(s, [
        "CDJ / minor diameter is the ideal biological end point",
        "Constriction lies ~0.5–1.0 mm coronal to the major foramen (Kuttler, 1955)",
        "Foramen often exits short of and lateral to the radiographic apex",
        "ESE quality guidelines: filling ends **0.5–2 mm** short of radiographic apex",
        "Electronic apex locators + radiographs give the most reliable working length",
      ], 8.0, BODY_Y, 4.75, 5.3, { ctx: "apical terminus" });
    },
    n: "Schematic of apical anatomy. The compaction technique must respect this terminus: lateral compaction gives good length control because the master cone is fitted to length; warm vertical relies on fitting the cone slightly short and controlled down-packing." },

  { type: "stat", title: "Length of Fill and Outcome", src: "SUPP: Sjögren et al. 1990 — verify figures",
    st: [["~94%", "healing: filling 0–2 mm short of radiographic apex"], ["~76%", "healing: overfilled cases"], ["~68%", "healing: >2 mm short"]],
    b: ["Data from teeth **with** apical periodontitis (Sjögren, Hägglund, Sundqvist, Wing 1990)", "Both over- and under-extension lower success when infection is present", "Length control is a key point of comparison between cold and warm techniques"],
    n: "Classic outcome data. Verify the exact percentages against Sjögren 1990 (J Endod 16:498) before presenting. The message: length control matters, which is a recurring comparison point later." },

  { type: "bul", title: "Single-Visit vs Multiple-Visit Obturation", icon: "FaStopwatch", src: S, b: [
    "Technique of compaction is the same in either case",
    "Single visit: acceptable for vital pulps and many necrotic cases when the canal can be dried and the patient is asymptomatic",
    "Multiple visit: inter-appointment calcium hydroxide when exudate persists, time is limited or symptoms are severe",
    "Before obturation after Ca(OH)₂: remove the dressing completely — residues interfere with sealer setting and seal",
    "Systematic reviews report broadly similar healing between single- and multiple-visit treatment",
  ], key: "The decision is about readiness of the canal, not about the obturation technique chosen.",
    n: "Brief: the compaction technique doesn't change; what changes is timing. Emphasise complete removal of calcium hydroxide before obturation." },

  // ---------------- Section 2 History
  { type: "sec", num: 2, title: "Historical Evolution", sub: "From gold foil to continuous wave" },

  { type: "timeline", title: "Milestones in Root Canal Filling (1)", src: S, ev: [
    ["1757", "Bourdet: gold foil placed into root canals (early recorded filling)"],
    ["1847", "Hill: 'Hill's stopping' — gutta-percha based filling material"],
    ["1867", "Bowman credited with first use of gutta-percha to fill canals"],
    ["1887", "S.S. White Co. begins manufacturing gutta-percha points"],
    ["1914", "Callahan: softening/dissolving GP with rosin–chloroform (chloropercha)"],
  ], n: "Early history. Dates are as commonly quoted in Grossman/Ingle; verify before presenting." },

  { type: "timeline", title: "Milestones in Root Canal Filling (2)", src: S, ev: [
    ["1958–61", "Ingle & Levine: standardised instruments and matching GP cones (basis of ISO sizes)"],
    ["1967", "Schilder: 'Filling root canals in three dimensions' — warm vertical compaction"],
    ["1977–84", "Yee et al.: injectable thermoplasticised GP → Obtura system"],
    ["1978–79", "Johnson: Thermafil carrier; McSpadden: thermomechanical compactor"],
    ["1984", "Tagger: hybrid technique (lateral + thermomechanical)"],
    ["1996", "Buchanan: continuous wave of condensation (System B)"],
  ], n: "Key modern milestones. Standardisation enabled cold lateral compaction with matched master cones; Schilder introduced the 3D concept; Buchanan simplified it into a single 'continuous wave'." },

  { type: "cards", title: "Pioneers Behind Today's Compaction Techniques", src: S, c: [
    { h: "John I. Ingle", t: "Standardised instruments and cones — made a matched master cone and predictable lateral compaction possible", i: "FaRulerVertical" },
    { h: "Herbert Schilder", t: "Introduced warm vertical compaction and the 3D obturation concept; defined shaping objectives for it", i: "FaFire" },
    { h: "L. Stephen Buchanan", t: "Continuous wave of condensation with the System B heat source and tapered heat pluggers", i: "FaBolt" },
    { h: "Others", t: "McSpadden (thermomechanical), Tagger (hybrid), Johnson (Thermafil), Yee (injection) — covered briefly", i: "FaUserMd" },
  ], n: "Associate names with techniques — examiners often ask 'Schilder's technique' or 'Buchanan's continuous wave'." },

  { type: "bul", title: "Why Did Warm Techniques Emerge?", icon: "FaFire", src: C9("1120, 1124–1125"),
    key: "Schilder's aim: obturate the canal system three-dimensionally, not as a laminated stack of individual cones.",
    b: ["Cold lateral compaction produces a **laminated** mass — cones held together by sealer", "Canal systems contain lateral canals, fins, isthmuses and irregularities", "Cold cones cannot flow into these spaces", "Heat-softened GP + vertical pressure → material **flows** and adapts", "Less reliance on sealer, a material that can dissolve over time"],
    n: "Sets up the conceptual contrast that runs through the whole seminar: laminated vs homogeneous." },

  // ---------------- Section 3 classification
  { type: "sec", num: 3, title: "Classification of Obturation Techniques", sub: "Placing lateral and warm compaction in context" },

  { type: "tbl", title: "Classification by Physical State of Gutta-Percha", src: S, cw: [2.2, 4.2, 4.6],
    head: ["Category", "Principle", "Examples"],
    rows: [
      ["Solid (cold) GP", "Cones placed and compacted without softening", "Cold lateral compaction; single cone; custom (tailor-made) cone"],
      ["Chemically softened GP", "Solvent softens cone surface or dissolves GP", "Chloroform dip / chloropercha; eucapercha; custom impression cone"],
      ["Heat-softened GP — in canal", "GP softened inside the canal then compacted", "Warm vertical (Schilder); continuous wave; warm lateral; thermomechanical"],
      ["Heat-softened GP — outside canal", "GP plasticised in a device then delivered", "Injection (Obtura, Ultrafil, Calamus); carrier-based (Thermafil, GuttaCore)"],
      ["Sealer-dominant", "Bioceramic sealer bonds core to dentin", "Single-cone hydraulic (Topic 5)"],
    ],
    n: "A practical classification based on the state of gutta-percha. Our focus is rows 1 and 3. Rows 4 and 5 belong to Topic 5." },

  { type: "tbl", title: "Classification by Direction of Compaction Force", src: S, cw: [2.4, 4.3, 4.3],
    head: ["Direction", "Mechanism", "Techniques"],
    rows: [
      ["Lateral", "Spreader wedges cones sideways; GP is not truly compacted", "Cold lateral, warm lateral"],
      ["Vertical", "Pluggers drive softened GP apically and laterally (hydraulic)", "Warm vertical, continuous wave, sectional"],
      ["Rotary / thermomechanical", "Frictional heat + engine compactor pushes GP apically and laterally", "McSpadden compactor, Quick-Fill, Microseal"],
      ["Combined", "Lateral apically + vertical/thermomechanical coronally", "Tagger hybrid; lateral + vertical"],
      ["None (passive)", "Cone seated into sealer, no compaction", "Single cone, hydraulic"],
    ],
    n: "Second way to classify: by the direction of force. Lateral compaction's force is wedging; vertical compaction's force is directed apically, generating hydraulic pressure." },

  { type: "bul", title: "Grossman / Ingle Style Listing of Techniques", icon: "FaClipboardList", src: S, b: [
    "Lateral compaction — cold / warm",
    "Vertical compaction — warm (Schilder); continuous wave (Buchanan)",
    "Sectional method (Coolidge's 'sectional' / segmental technique)",
    "Chemically plasticised — chloropercha, eucapercha",
    "Thermomechanical compaction (McSpadden)",
    "Thermoplasticised injection — high-temperature (Obtura) / low-temperature (Ultrafil)",
    "Solid-core carrier (Thermafil, GuttaCore)",
    "Custom cone; single cone; paste fillings (historical / special cases)",
  ], key: "University answers often begin with this listing — learn one classification well and use it consistently.",
    n: "Textbook-style enumeration for exam answers. Verify the ordering against your preferred textbook (Grossman 14e / Ingle 7e)." },

  { type: "bul", title: "Techniques Accepted by Current Guidelines", icon: "FaShieldAlt", src: "European Society of Endodontology S3 guideline via Peters, Guidebook to Molar Endodontics, PDF p.187 (repo)", b: [
    "ESE S3-level Clinical Practice Guideline lists as acceptable:",
    "- **Cold lateral compaction**",
    "- **Warm vertical compaction**",
    "- Carrier-based obturation",
    "- Single-cone hydraulic obturation with a bioceramic sealer",
    "No technique is singled out as superior on outcome evidence",
  ], key: "Choose the technique that fits the canal anatomy and your skill — guidelines treat the main techniques as equally acceptable.",
    n: "From the repo: the ESE guideline explicitly lists these as equally acceptable. Useful framing for the comparison section later." },

  // ---------------- Section 4 Principles
  { type: "sec", num: 4, title: "Biological & Mechanical Principles of Compaction", sub: "Canal shape, smear layer, gutta-percha behaviour, heat and force" },

  { type: "bul", title: "Shaping Determines Obturation", icon: "FaCogs", src: C9("1124–1125"), b: [
    "Lateral compaction needs space for the spreader to reach within **1–2 mm of WL** alongside the master cone",
    "Warm vertical compaction needs a **continuously tapering funnel** with as small an apical foramen as practical",
    "Pluggers must reach within ~4–5 mm of WL without binding",
    "Under-prepared canals → shallow spreader/plugger penetration → voids and poor apical density",
    "Over-enlarged canals → loss of dentin and higher fracture risk",
  ], key: "Choose the obturation technique BEFORE shaping — it dictates the taper and coronal flare you need.",
    n: "The canal shape requirements of both techniques; first two lines are from the repo (Cohen), the plugger depth figure is supplementary." },

  { type: "steps", title: "Schilder's Mechanical Objectives of Shaping", src: S, s: [
    ["Continuous taper", "A continuously tapering conical form from orifice to apex"],
    ["Narrower apically", "Cross-sectional diameter narrower at every point apically"],
    ["Multiple planes", "Preparation flows with the shape of the original canal (in multiple planes)"],
    ["Foramen position", "The apical foramen remains in its original spatial position"],
    ["Foramen size", "The apical opening kept as small as practical"],
  ], n: "Schilder 1974, 'Cleaning and shaping the root canal'. Note the link to warm vertical compaction: taper creates the resistance needed for hydraulic pressure; a small foramen limits extrusion." },

  { type: "diag", title: "Canal Shape Needed for Each Technique", src: S,
    p: [
      { items: [{ t: "cone", to: 1, frac: 0.55 }, { t: "spreader", to: 0.88, off: 0.5 }, { t: "mark", at: 0.88, label: "1–2 mm" }], cap: "Lateral: room for spreader" },
      { items: [{ t: "plugger", to: 0.6, frac: 0.8 }, { t: "fill", from: 0.6, to: 1 }, { t: "mark", at: 0.6, label: "4–5 mm" }], cap: "Vertical: deep taper", o: { canTop: 0.55 } },
      { items: [{ t: "cone", to: 1, frac: 0.75 }], cap: "Parallel/under-shaped", o: { flare: false } },
    ],
    b: ["Spreader tip must reach close to working length", "Plugger must reach the apical third without binding on walls", "A parallel, under-flared canal suits neither technique well"],
    n: "Schematic: left, the spreader slips beside the master cone; middle, a tapered canal allows a plugger deep into the apical third; right, a near-parallel under-shaped canal — the spreader and plugger cannot penetrate, leading to voids." },

  { type: "two", title: "Apical Preparation: Stop, Seat or Open?", src: S,
    l: { h: "Apical stop / seat present", icon: "FaCheckCircle", b: ["Definite resistance at WL: master cone stops and resists displacement", "Ideal for cold lateral compaction", "Warm vertical relies on taper and a small foramen rather than a sharp stop", "Prevents overextension during spreader/plugger force"] },
    r: { h: "Open apex / no constriction", icon: "FaExclamationTriangle", b: ["No resistance form → cones and softened GP extrude", "Neither standard technique is predictable", "Options: apical barrier (MTA / bioceramic) then backfill", "Custom (tailor-made) cone with cold lateral compaction"] },
    n: "The apical anatomy after preparation determines length control. An open apex is a contraindication to standard lateral or vertical compaction without a barrier." },

  { type: "bul", title: "Smear Layer Removal Before Obturation", icon: "FaFlask", src: S, b: [
    "Smear layer: 1–2 µm surface layer of debris, packed into tubules up to ~40 µm",
    "Contains bacteria and by-products; interferes with sealer adaptation and tubule penetration",
    "Removal: **17% EDTA** ~1 min, followed by final rinse with NaOCl (or as per protocol)",
    "Removal improves sealer penetration and adaptation of thermoplasticised GP to walls",
    "Warm techniques can drive softened GP and sealer into open tubules and lateral canals",
  ], key: "Most leakage studies favour removing the smear layer before obturation, regardless of technique.",
    n: "Smear layer removal is a prerequisite step. Particularly relevant to warm techniques, where softened GP adapts to the dentin surface." },

  { type: "bul", title: "Drying the Canal", icon: "FaTint", src: S, b: [
    "Dry with paper points matched to the master apical size, inserted to working length",
    "Continue until points come out dry; avoid desiccating dentin with air blasts into canals",
    "Pink/red-tipped point → haemorrhage or periapical fluid; wet point repeatedly → reconsider readiness",
    "Moisture requirement depends on sealer: resin/ZOE need dry canals; bioceramic sealers tolerate/need some moisture",
    "Final ethanol rinse sometimes used to aid drying (protocol-dependent)",
  ], key: "Check the paper point at every stage — it tells you about the periapex.",
    n: "Practical step. A clinical sign: the apical end of a paper point gives information about the periapical status and the working length." },

  { type: "two", title: "Core vs Sealer: Division of Labour", src: S,
    l: { h: "Core (gutta-percha)", icon: "FaLayerGroup", b: ["Bulk of the filling; dimensionally stable", "Carries sealer and drives it into irregularities", "Biologically inert, removable for retreatment", "Does NOT bond to dentin; does not seal on its own"] },
    r: { h: "Sealer", icon: "FaTint", b: ["Fills gaps between cones and between GP and wall", "Seals lateral canals, accessory canals, tubules", "Weak link: may dissolve, shrink or be porous", "Aim for a **thin, even film** — not large sealer volumes"] },
    n: "Both techniques use sealer + core. Lateral compaction tends to have more sealer pooling between cones; warm vertical maximises GP volume and minimises sealer." },

  { type: "bul", title: "Leakage Is Determined Mainly by the Sealer", icon: "FaMicroscope", src: "Endodontic Prognosis (Chugal & Lin) via repo notes [4]", b: [
    "Leakage and bacterial penetration along the filling appear determined mainly by the **sealer**, not the core material or placement method",
    "Warm and carrier-based techniques give a more **complete fill** in laboratory studies, especially in irregular anatomy",
    "But clinical outcomes do not clearly differ between techniques",
    "Implication: sealer selection and correct placement deserve as much attention as technique",
  ], key: "A humbling finding: obturation technique gets far more attention than sealer selection, yet the sealer may matter more for leakage.",
    n: "This is from the repo's audit addition. Useful for discussion — it tempers claims of superiority for any single compaction technique." },

  // GP behaviour
  { type: "tbl", title: "Gutta-Percha Cone Composition (Relevance to Compaction)", src: "SUPP: Friedman et al. 1977 — verify ranges", cw: [2.6, 1.8, 6.6],
    head: ["Component", "Weight %", "Effect on compaction"],
    rows: [
      ["Zinc oxide (filler)", "~59–75%", "Majority of the cone; governs stiffness and brittleness"],
      ["Gutta-percha (matrix)", "~19–22%", "Thermoplastic polymer that softens with heat and flows"],
      ["Heavy metal salts (BaSO₄)", "~1–17%", "Radiopacity"],
      ["Waxes / resins", "~1–4%", "Plasticity, handling"],
    ],
    n: "Only a brief recap — composition is Topic 3. The point: a cone is mostly zinc oxide; only about a fifth is the actual thermoplastic polymer, which is why GP is compactable but not condensable." },

  { type: "custom", title: "Phases of Gutta-Percha and Heat", src: "SUPP: Schilder et al. 1974; verify temperature ranges",
    draw: async (s, k) => {
      const { pres, C, HEX, addBullets, MX, BODY_Y } = k;
      const y = BODY_Y + 0.35, h = 1.15;
      const seg = [["β-phase", "Room temperature — solid, stable, used in cones", "6F8387"], ["α-phase", "~42–49 °C — tacky, soft, plastic", "D69A2D"], ["Amorphous", "~53–59 °C+ — melted, flows", "D9603B"]];
      const sw = (12.1 - 0.5) / 3;
      seg.forEach(([n, t, col], i) => {
        const x = MX + i * (sw + 0.25);
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: sw, h, rectRadius: 0.08, fill: { color: col }, line: { color: col }, objectName: "Phase block" });
        s.addText([{ text: n, options: { bold: true, fontSize: 20, breakLine: true } }, { text: t, options: { fontSize: 14 } }], { x: x + 0.15, y, w: sw - 0.3, h, color: "FFFFFF", valign: "middle", margin: 0, isTextBox: true, objectName: "Phase text" });
        if (i < 2) s.addText("→", { x: x + sw - 0.02, y: y + 0.3, w: 0.3, h: 0.5, fontSize: 22, bold: true, color: C.text2, align: "center", margin: 0, isTextBox: true, objectName: "Arrow" });
      });
      addBullets(s, [
        "On heating, β converts to α, then to an amorphous melt",
        "On cooling, GP **shrinks** — so compaction pressure must be maintained while it cools (key to warm techniques)",
        "Heating to ~60 °C+ does not need to be exceeded at the apical third to make GP flow",
        "Cold lateral compaction works with β-phase GP — cones are deformed only slightly by the spreader",
        "Detailed phase chemistry is covered in Topic 3",
      ], MX, y + h + 0.4, 12.1, 3.5, { ctx: "gp phases" });
    },
    n: "Phase behaviour underpins all warm techniques: the GP must reach the alpha/amorphous range to flow, and because it shrinks on cooling, vertical pressure is held during cooling. Verify ranges against Topic 3's source." },

  { type: "bul", title: "Gutta-Percha Is Compacted, Not Condensed", icon: "FaCompress", src: C9("1123–1124"), b: [
    "In lateral compaction the gutta-percha itself is **not being condensed** — cones are wedged and deformed",
    "Only **light pressure** is needed with a spreader; excess force wedges dentin rather than GP",
    "In vertical compaction, softened GP behaves like a viscous fluid — pressure is transmitted apically and laterally",
    "Volume of GP is not meaningfully reduced by force — it is redistributed to fill space",
  ], key: "Force beyond what is needed to deform the cones goes into the root — not into the filling.",
    n: "Repo-sourced point from Cohen's: GP is not condensed in lateral compaction, unlike vertical compaction. This explains why heavy spreader force is useless and dangerous." },

  { type: "bul", title: "Viscoelastic Behaviour & Stress Relaxation", icon: "FaStopwatch", src: S, b: [
    "GP is viscoelastic: under constant strain, stress gradually decreases (stress relaxation)",
    "Holding the spreader in place briefly lets the cones deform permanently around it",
    "Withdrawing the spreader too quickly → cones spring back → smaller space for the accessory cone",
    "In warm techniques, sustained plugger pressure during cooling counteracts thermal shrinkage",
    "Time, not force, is the friend of compaction",
  ], key: "Hold — don't push harder.",
    n: "A conceptual slide linking material behaviour to clinical technique. Avoid quoting exact holding times unless verified in your textbook." },

  { type: "bul", title: "Hydraulic Principle of Vertical Compaction", icon: "FaArrowsAltV", src: C9("1124–1125"), b: [
    "A **non-standardised** master cone closely replicates the canal taper",
    "When heated and compacted vertically, softened GP is confined by the tapered walls",
    "Vertical force generates **hydraulic pressure** — GP and sealer are pushed laterally and apically",
    "Result: filling of lateral canals, fins and irregularities (the 'puff' of sealer/GP on radiographs)",
    "Needs a continuous taper and a small apical foramen to resist extrusion",
  ], key: "Taper = resistance form for softened GP. Without taper, the hydraulic pressure escapes apically as extrusion.",
    n: "Repo-sourced: matching the cone to the canal taper is what permits genuine hydraulic pressure development." },

  { type: "custom", title: "Direction of Forces: Lateral vs Vertical", src: S,
    draw: async (s, k) => {
      const { canalPanel, arrow, addBullets, C, MX, BODY_Y } = k;
      canalPanel(s, MX + 0.2, BODY_Y + 0.4, 2.4, 4.9, [{ t: "cone", to: 1, off: -0.35, frac: 0.5 }, { t: "spreader", to: 0.85, off: 0.45 }], "Lateral: wedging force");
      arrow(s, MX + 1.6, BODY_Y + 2.6, MX + 2.55, BODY_Y + 2.6, C.accent5, 2.5);
      arrow(s, MX + 1.0, BODY_Y + 2.6, MX + 0.05, BODY_Y + 2.6, C.accent5, 2.5);
      canalPanel(s, MX + 3.2, BODY_Y + 0.4, 2.4, 4.9, [{ t: "fill", from: 0.45, to: 1 }, { t: "plugger", to: 0.45, frac: 0.8 }, { t: "down" }], "Vertical: apical + hydraulic");
      arrow(s, MX + 4.4, BODY_Y + 3.6, MX + 5.25, BODY_Y + 3.3, C.accent5, 2);
      arrow(s, MX + 4.4, BODY_Y + 3.6, MX + 3.55, BODY_Y + 3.3, C.accent5, 2);
      addBullets(s, [
        "**Lateral compaction:** spreader acts as a wedge — stress concentrates on the canal walls, especially thin buccolingual walls",
        "**Vertical compaction:** force directed apically; softened GP redistributes it laterally as hydraulic pressure",
        "Both can fracture roots when force is excessive or dentin thin",
        "As little as **1.5 kg** of lateral compaction force has been reported capable of fracturing a root (Cohen 12e)",
      ], 6.6, BODY_Y, 6.1, 5.3, { ctx: "forces" });
    },
    n: "Visual contrast of force direction. The 1.5 kg figure is from the repo (Cohen's PDF p.1123–1124)." },

  { type: "stat", title: "Heat and the Periodontal Ligament", src: "SUPP: Eriksson & Albrektsson 1983 — verify",
    st: [["37 °C", "body temperature baseline"], ["+10 °C", "accepted safe limit of rise on external root surface"], ["47 °C / 1 min", "threshold for bone injury"]],
    b: ["Heat sources (flame-heated carriers, System B at ~200 °C) are far hotter than needed", "Short activation times + continuous movement keep external root temperature rises small", "Thin roots (mandibular incisors) and long activation times carry highest risk", "Risks: PDL necrosis, ankylosis, resorption"],
    n: "Thermal safety threshold commonly cited from Eriksson & Albrektsson. Relevant to every warm technique; continuous wave instructions (short heat bursts) are designed around it." },

  { type: "bul", title: "Heat Transfer Within the Canal", icon: "FaThermometerHalf", src: S, b: [
    "Heat applied coronally softens GP only a few millimetres apical to the heat carrier tip",
    "This is why warm vertical compaction proceeds in **waves** — heat, remove, compact, go deeper",
    "Apical GP only needs to reach its softening range — not the device temperature",
    "Electronically controlled heat sources deliver **more consistent heat** than flame-heated instruments (Cohen 12e)",
    "Dentin is a poor conductor — but thin roots transmit heat faster to the PDL",
  ], key: "Heat reaches only ~4–5 mm ahead of the carrier — hence the apical plug and the staged down-pack.",
    n: "Mix of repo (controlled heat sources more consistent) and supplementary content. Verify the '4–5 mm' figure in your textbook." },

  { type: "bul", title: "Root Fracture Risk During Obturation", icon: "FaExclamationTriangle", src: C9("1123–1124"), b: [
    "Root fracture risk is **real and quantified** — as little as **1.5 kg** compaction force can fracture a root",
    "Only light pressure should ever be used with a spreader",
    "Excessive dentin removal during preparation compounds the risk, regardless of compaction force",
    "Finger spreaders and NiTi spreaders reduce stress compared with hand spreaders",
    "Vertical root fractures may appear years later — often attributed to obturation stresses",
  ], key: "Light force, appropriate spreader, conservative shaping.",
    n: "Repo content from Cohen's. Vertical root fracture is a devastating complication, usually requiring extraction." },

  // ---------------- Section 5 Materials recap
  { type: "sec", num: 5, title: "Materials Recap for Compaction", sub: "Cones, spreaders, pluggers and sealers — what you need to know for technique" },

  { type: "two", title: "Standardised vs Non-Standardised GP Cones", src: S,
    l: { h: "Standardised (ISO) cones", icon: "FaRulerVertical", b: ["Sized to match ISO files (15–140)", "2% taper; colour coded as per files", "Used as **master cone** in lateral compaction", "Tip diameter matches the master apical file"] },
    r: { h: "Non-standardised cones", icon: "FaLayerGroup", b: ["Sized by tip AND taper: XF, FF, MF, F, FM, M, ML, L, XL", "Greater taper, finer tips", "Used as **accessory cones** (lateral) or **master cone** (warm vertical)", "Trimmed to fit the prepared canal"] },
    n: "The cone type follows the technique: standardised master cone for lateral compaction, non-standardised for warm vertical (to replicate the canal taper). Composition is Topic 3." },

  { type: "tbl", title: "Cone Types and Their Role in Each Technique", src: S, cw: [2.6, 3.4, 2.7, 2.6],
    head: ["Cone", "Description", "Lateral compaction", "Warm vertical"],
    rows: [
      ["ISO standardised (.02)", "Tip matches ISO file size", "Master cone", "Rarely"],
      ["Greater taper (.04 / .06)", "Matched to rotary files", "Master cone (fewer accessories)", "Master cone (continuous wave)"],
      ["Non-standardised (F, FM, M…)", "Fine tip, wider taper", "Accessory cones", "Master cone, trimmed"],
      ["Accessory ISO sizes (A–D / 15–25)", "Small, matched to finger spreaders", "Accessory cones", "—"],
      ["Back-fill pellets / sticks", "For injection devices", "—", "Back-pack"],
    ],
    n: "Summary table linking cone types to techniques." },

  { type: "bul", title: "Cone Tolerances and Calibration", icon: "FaRulerVertical", src: "SUPP: ISO 6877 / ANSI-ADA No. 78 — verify tolerances", b: [
    "Manufacturing tolerance of cones is wider than that of files",
    "A cone labelled #30 may be slightly larger or smaller at its tip",
    "Use a **GP gauge** to verify or trim the tip to the exact diameter",
    "Cut with a sharp scalpel or blade in one clean stroke — never tear",
    "Always confirm cone fit clinically (tug-back) and radiographically — the label is not enough",
  ], key: "Trust tug-back and the radiograph, not the number printed on the box.",
    n: "Practical point. Cone size variation is why master cone fitting is a clinical step and not just a selection step." },

  { type: "bul", title: "Disinfection of Gutta-Percha Cones", icon: "FaShieldAlt", src: "SUPP: Senia et al. 1975 — verify protocol", b: [
    "Cones cannot be heat-sterilised — they are supplied clean but may be contaminated by handling",
    "Rapid disinfection: immerse in **5.25% NaOCl for ~1 minute** before use",
    "Rinse (e.g. with alcohol / sterile water) and dry to remove NaOCl crystals",
    "Handle cones with sterile locking pliers; avoid touching the apical portion",
    "Store cones away from light and heat — they become brittle with age (oxidation)",
  ], key: "Brittle, old cones fracture during spreader insertion — check flexibility before use.",
    n: "Cone disinfection protocol. Verify exact concentrations and times with your department protocol." },

  { type: "tbl", title: "Sealer Families — Implications for Compaction", src: "SUPP (sealer chemistry: Topic 2)", cw: [2.4, 4.3, 4.3],
    head: ["Sealer", "Cold lateral compaction", "Warm compaction"],
    rows: [
      ["Zinc oxide–eugenol", "Long clinical record; good working time", "Heat accelerates setting — work efficiently"],
      ["Epoxy resin (AH Plus type)", "Widely used reference sealer", "Tolerates heat reasonably; widely used with warm vertical"],
      ["Calcium hydroxide-based", "Usable; solubility concerns", "Usable"],
      ["Glass ionomer", "Bonds to dentin; hard to retreat", "Limited use"],
      ["Calcium silicate (bioceramic)", "Usable; designed for single cone", "Use heat-tolerant ('HiFlow'-type) formulations"],
    ],
    n: "Only the technique implications. Detailed sealer classification is Topic 2. Verify the heat-tolerance statements with manufacturer data." },

  { type: "tbl", title: "Methods of Sealer Placement", src: S, cw: [2.6, 4.6, 4.0],
    head: ["Method", "How", "Comments"],
    rows: [
      ["Master cone", "Coat apical third of cone and pump gently to length", "Simple; most common"],
      ["File / reamer", "Last file coated, rotated counter-clockwise at WL", "Good wall coverage"],
      ["Lentulo spiral", "Slow-speed, inserted short of WL, withdrawn while rotating", "Good coverage; risk of extrusion if too deep or fast"],
      ["Paper point", "Sealer-coated paper point wiped along walls", "Controlled, thin coat"],
      ["Ultrasonic", "Ultrasonic file activates sealer onto walls", "Good penetration of irregularities"],
      ["Syringe / tip", "Direct delivery (premixed bioceramic sealers)", "Common for bioceramics"],
    ],
    n: "Sealer placement method affects sealer coverage. In both techniques, the aim is a thin even coat. Avoid filling the canal with sealer before inserting the master cone in cold lateral compaction." },

  { type: "bul", title: "How Much Sealer?", icon: "FaTint", src: S, b: [
    "Aim: thin, uniform coat on canal walls + apical third of master cone",
    "Excess sealer → extrusion, voids within sealer, more soluble material in the filling",
    "Too little → gaps between cones and at the wall interface",
    "Cold lateral compaction: more total sealer (fills spaces between many cones)",
    "Warm vertical: **thin coat** — softened GP should do most of the filling; sealer acts as lubricant and fills microgaps",
  ], key: "Warm compaction is a 'core-dominant' filling; cold lateral is relatively 'sealer-richer'.",
    n: "Relative sealer use in the two techniques is a frequent viva question." },
];
