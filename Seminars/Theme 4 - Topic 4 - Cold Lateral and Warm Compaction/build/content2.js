// Part 2 — Cold lateral compaction
const C9 = (p) => `Cohen's Pathways of the Pulp 12e, Ch.9, PDF p.${p} (repo notes)`;
const S = "SUPP";

module.exports = [
  { type: "sec", num: 6, title: "Cold Lateral Compaction", sub: "Principles · Armamentarium · Technique · Modifications · Errors" },

  { type: "def", title: "Cold Lateral Compaction — Definition", term: "COLD LATERAL COMPACTION", src: C9("1120–1124"),
    text: "A technique in which a standardised master gutta-percha cone, fitted to working length, is compacted laterally with a spreader, and the spaces created are filled with successive accessory cones until the canal is filled.",
    cite: "Paraphrased from Cohen's Pathways of the Pulp 12e, Ch.9",
    b: ["Also called **lateral condensation** (older term)", "The most common and broadly applicable obturation technique"],
    n: "Definition paraphrased from the repo's description of Cohen's Ch.9." },

  { type: "bul", title: "Why It Remains the Most Widely Used Technique", icon: "FaGraduationCap", src: C9("1120, 1124"), b: [
    "Usable in **nearly any clinical situation**",
    "Offers **predictable length control** — master cone is fitted to WL with tug-back",
    "Simple, inexpensive armamentarium",
    "Taught as the foundation technique in dental schools",
    "Long-term clinical documentation; frequently the **reference standard** against which other techniques are tested",
  ], key: "Lateral compaction is the 'benchmark' — new techniques are usually compared against it.",
    n: "Repo: most common and broadly applicable, predictable length control. 'Gold standard' framing is supplementary." },

  { type: "bul", title: "Principle of Lateral Compaction", icon: "FaArrowsAltH", src: C9("1120–1124"), b: [
    "Master cone seated at WL provides apical seal and length control",
    "A tapered **spreader** pushed alongside deforms the master cone laterally and apically",
    "This creates space for an **accessory cone**",
    "Repeating the process builds a mass of cones bound together by sealer",
    "Result: a **laminated** filling — separate cones + sealer, not a homogeneous mass",
  ], key: "Lateral compaction fills by wedging cones together — it does not fuse them.",
    n: "The mechanics: the spreader is a wedge, not a compactor of GP." },

  { type: "custom", title: "Laminated vs Homogeneous Fill — Cross-Section", src: C9("1120, 1124"),
    draw: async (s, k) => {
      const { pres, C, HEX, addBullets, MX, BODY_Y } = k;
      const circ = (cx, cy, d, col, name) => s.addShape(pres.shapes.OVAL, { x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill: { color: col }, line: { color: "8A3A22", width: 0.75 }, objectName: name });
      // lateral
      const cx1 = MX + 1.7, cy = BODY_Y + 2.1;
      s.addShape(pres.shapes.OVAL, { x: cx1 - 1.45, y: cy - 1.15, w: 2.9, h: 2.3, fill: { color: HEX.accent3 }, line: { color: HEX.accent4, width: 1.5 }, objectName: "Canal with sealer" });
      circ(cx1, cy, 0.95, HEX.accent1, "Master cone");
      [[-0.85, -0.35], [-0.8, 0.45], [0.85, -0.4], [0.85, 0.4], [0, -0.82], [0, 0.82], [-0.45, 0.0], [0.5, 0.05]].forEach(([dx, dy], i) => circ(cx1 + dx * 0.95, cy + dy * 0.95, 0.42, "E88E6C", "Accessory cone"));
      s.addText("Cold lateral compaction", { x: MX, y: cy + 1.3, w: 3.4, h: 0.4, fontSize: 15, bold: true, color: C.text2, align: "center", margin: 0, isTextBox: true, objectName: "Caption" });
      // warm
      const cx2 = MX + 5.3;
      s.addShape(pres.shapes.OVAL, { x: cx2 - 1.45, y: cy - 1.15, w: 2.9, h: 2.3, fill: { color: HEX.accent3 }, line: { color: HEX.accent4, width: 1.5 }, objectName: "Canal with sealer" });
      s.addShape(pres.shapes.OVAL, { x: cx2 - 1.38, y: cy - 1.08, w: 2.76, h: 2.16, fill: { color: HEX.accent1 }, line: { color: "8A3A22", width: 0.75 }, objectName: "Homogeneous GP" });
      s.addText("Warm vertical compaction", { x: cx2 - 1.7, y: cy + 1.3, w: 3.4, h: 0.4, fontSize: 15, bold: true, color: C.text2, align: "center", margin: 0, isTextBox: true, objectName: "Caption" });
      s.addText([{ text: "■ ", options: { color: HEX.accent1 } }, { text: "Gutta-percha   ", options: {} }, { text: "■ ", options: { color: HEX.accent3 } }, { text: "Sealer", options: {} }], { x: MX, y: cy + 1.85, w: 7, h: 0.4, fontSize: 14, color: C.text1, margin: 0, isTextBox: true, objectName: "Legend" });
      addBullets(s, [
        "Lateral: master + accessory cones bound together by sealer; sealer-filled spaces and possible voids",
        "Warm: a single, dense mass of GP adapted to the canal outline with a thin sealer film",
        "Oval and irregular canals accentuate the difference",
        "Clinical outcome difference is not proven (see Comparison)",
      ], 8.0, BODY_Y, 4.75, 5.3, { ctx: "laminated" });
    },
    n: "Schematic cross-section: the laminated nature of lateral compaction vs the homogeneous mass of warm vertical compaction. Repo: lateral compaction is 'fundamentally laminated'." },

  { type: "two", title: "Indications for Cold Lateral Compaction", src: C9(1124) + " + SUPP",
    l: { h: "Well suited", icon: "FaCheckCircle", b: ["Most straight and moderately curved canals", "Canals with a definite apical stop / constriction", "When **length control** is critical (e.g. close to vital structures)", "Teaching and routine general practice", "When post space is needed (easy GP removal)"] },
    r: { h: "Also useful", icon: "FaLightbulb", b: ["Canals prepared with hand instruments (.02 taper)", "When warm-technique equipment is unavailable", "Combined with custom cones for wide canals", "Apical portion in hybrid techniques", "After an apical barrier in open apices"] },
    n: "Repo: usable in nearly any clinical situation. Specific indications are supplementary." },

  { type: "two", title: "Limitations / Relative Contraindications", src: C9("1120, 1124") + " + SUPP", pc: true,
    l: { h: "Anatomy that limits it", b: ["Severely curved canals — spreader cannot reach WL", "Canal irregularities, fins, isthmuses, C-shaped canals", "Internal resorption defects", "Very wide or open apices (no apical resistance)"] },
    r: { h: "Why", b: ["Cold cones cannot flow into irregular spaces", "Resulting mass is laminated, not homogeneous", "Wedging forces in thin or weakened roots → fracture risk", "Lateral and accessory canals usually not filled with GP"] },
    n: "Repo: does not fill canal irregularities as completely as thermoplastic techniques. Other limitations supplementary." },

  // Armamentarium
  { type: "cards", title: "Armamentarium — Overview", src: S, c: [
    { h: "Gutta-percha cones", t: "Standardised master cones (ISO); non-standardised / ISO accessory cones", i: "FaLayerGroup", bg: "D9603B" },
    { h: "Spreaders", t: "Hand spreaders (D11, D11T, MA57) and finger spreaders — stainless steel or NiTi", i: "FaWrench" },
    { h: "Pluggers", t: "For vertical compaction of the coronal GP after searing", i: "FaArrowsAltV" },
    { h: "Sealer & carriers", t: "Sealer, glass slab/spatula, lentulo spiral, paper points", i: "FaTint", bg: "D69A2D" },
    { h: "Heat instrument", t: "Heated plugger / Touch 'n Heat / System B to sear off excess cones", i: "FaFire", bg: "B23A48" },
    { h: "Ancillary", t: "Locking tweezers, endo ruler, GP gauge, scalpel, rubber stops, radiographs", i: "FaTools" },
  ], n: "Overview of the instruments. Each is covered in the following slides." },

  { type: "two", title: "Hand Spreaders vs Finger Spreaders", src: C9("1122–1123"),
    l: { h: "Hand (long-handled) spreaders", icon: "FaWrench", b: ["e.g. D11, D11T, MA57, GP-3 designs", "Long handle → large mechanical advantage", "Easy to generate excessive force", "Less tactile sensitivity", "Higher root-fracture risk"] },
    r: { h: "Finger spreaders", icon: "FaHandPaper", b: ["Short handle, held between fingers like a file", "**Better tactile control**", "**Lower root-fracture risk** than hand spreaders", "Available in ISO sizes (colour coded) and A–D series", "Easier access in posterior teeth"] },
    n: "Repo (Cohen's): finger spreaders offer better tactile feedback and lower fracture risk than the traditional hand spreader. Specific instrument names are supplementary." },

  { type: "two", title: "Stainless Steel vs NiTi Spreaders", src: C9("1122–1123"),
    l: { h: "Stainless steel", icon: "FaWrench", b: ["Stiffer, cheaper", "Adequate in straight canals", "In curved canals: binds on outer curve, penetrates less deeply", "Generates more stress on canal walls"] },
    r: { h: "Nickel-titanium", icon: "FaBolt", b: ["**Flexible** — follows curvature", "**Reduced stress** on root dentin", "**Deeper penetration** than stainless steel", "Deeper penetration → better quality seal", "Preferred in curved canals"] },
    n: "Repo (Cohen's): NiTi spreaders provide flexibility, reduced stress and deeper penetration — spreader choice is a genuine technical variable." },

  { type: "bul", title: "Spreader Design Features", icon: "FaCogs", src: S, b: [
    "Smooth, tapered, pointed working end",
    "Tip sharp enough to slide alongside the cone, but not so sharp that it pierces the master cone",
    "Taper should **match the accessory cones** to be used",
    "Lengths 21, 25, 31 mm; marked or used with rubber stops",
    "Finger spreaders: ISO sizes 15–40 (colour coded) and non-ISO A, B, C, D (fine → large)",
  ], key: "Spreader size is chosen to match the accessory cone — not the master cone.",
    n: "Design features of spreaders. Exact ISO and A–D dimensions vary by manufacturer; verify with catalogue data." },

  { type: "bul", title: "Matching Spreader and Accessory Cone", icon: "FaBalanceScale", src: S, b: [
    "Accessory cone should be the same size or slightly smaller than the spreader",
    "If the cone is larger than the spreader space → cone cannot reach the depth of the spreader track → voids",
    "Commonly paired: finger spreader B with FF/MF cones; ISO spreader 25 with ISO 25 accessory, etc.",
    "Standardised (ISO) accessory cones matched to ISO finger spreaders improve depth of placement",
    "Check by inserting the accessory cone into the spreader track — it should go to the same depth",
  ], key: "A spreader track that the accessory cone cannot fill is a void.",
    n: "One of the most overlooked technical details of lateral compaction. Specific pairings vary by manufacturer — verify." },

  { type: "bul", title: "Pluggers in Lateral Compaction", icon: "FaArrowsAltV", src: S, b: [
    "Flat-ended instruments for vertical compaction of GP at the orifice after searing",
    "Removes the coronal 'brush' of cones and creates a dense coronal mass",
    "Seals the orifice and prepares for coronal restoration / orifice barrier",
    "Pluggers must never be used as spreaders, and vice versa",
    "Both are available as hand-held or finger instruments",
  ], key: "Spreader = pointed (lateral). Plugger = flat (vertical).",
    n: "Distinguish spreaders from pluggers — common viva question." },

  { type: "img", title: "Armamentarium — Clinical Photograph", src: S,
    ph: ["Photograph of cold lateral compaction tray (cones, finger spreaders, hand spreader, plugger, sealer, heat source)"],
    b: ["Arrange instruments in the order of use", "Pre-measure spreader with rubber stop at WL − 1 to 2 mm", "Master cone and accessory cones disinfected and ready", "Sealer mixed just before use"],
    n: "Insert a photo of your own department's lateral compaction tray. Talk through the order of use." },

  // Technique
  { type: "steps", title: "Cold Lateral Compaction — Overview of Steps", src: C9("1122–1124") + " + SUPP", s: [
    ["Prepare & dry", "Final irrigation, smear layer removal, dry with paper points"],
    ["Master cone", "Select, fit to WL with tug-back, confirm radiographically"],
    ["Spreader prefit", "Spreader reaches within 1–2 mm of WL alongside master cone"],
    ["Sealer", "Coat canal walls and master cone; seat cone to WL"],
    ["Compact", "Spreader in, out; accessory cone into the space; repeat"],
    ["Finish", "Sear off, vertically compact at orifice, clean chamber, seal, radiograph"],
  ], n: "Six-stage overview; each stage is detailed next." },

  { type: "bul", title: "Step 1 — Preparing the Canal for Obturation", icon: "FaFlask", src: S, b: [
    "Confirm working length and patency (if used) with the master apical file",
    "Final irrigation sequence: NaOCl → EDTA (smear layer removal) → final rinse per protocol",
    "Dry with paper points matched to the master apical size",
    "Note the length of the paper point — wetness at its tip gives information about the periapex",
    "Ensure the access cavity provides straight-line access for spreaders",
  ], key: "Spreaders need straight-line access just as much as files do.",
    n: "Preparation for obturation." },

  { type: "bul", title: "Step 2 — Selecting the Master Cone", icon: "FaRulerVertical", src: C9(1122), b: [
    "Choose a **standardised** cone with tip/taper matching the prepared canal (usually same ISO size as master apical file)",
    "Measure and grasp it with locking pliers at the WL, or notch it at the reference point",
    "Insert to working length — it should go fully to length",
    "Confirm **tug-back** (resistance to displacement) at WL",
    "Confirm with a **cone-fit radiograph**",
  ], key: "Three checks: visual length, tactile tug-back, radiographic confirmation.",
    n: "Repo (Cohen's): standardised master cone matching tip/taper, tug-back at WL, radiographically confirmed." },

  { type: "bul", title: "Tug-Back", icon: "FaHandPaper", src: S, b: [
    "Slight resistance felt when withdrawing a seated master cone",
    "Indicates the cone binds in the apical few millimetres — the apical seat",
    "Absent tug-back: cone too small, apex over-enlarged, or binding coronally instead",
    "Tug-back can be misleading if the cone binds coronally (inadequate flare) — always confirm radiographically",
    "Some clinicians accept a well-fitted cone without tug-back in wide canals if radiographs are acceptable",
  ], key: "Tug-back should come from the apical third — not from the coronal walls.",
    n: "Definition and limitations of tug-back." },

  { type: "img", title: "Cone-Fit Radiograph", src: S,
    ph: ["Cone-fit radiograph — master cone at working length", "Cone-fit radiograph — showing an error (short / long / buckled)"],
    b: ["Cone should end 0.5–1 mm short of radiographic apex (at WL)", "Follows canal curvature without buckling", "In multi-rooted teeth use angled views to separate canals"],
    n: "Insert your own radiographs. Contrast a correct cone fit with one showing an error." },

  { type: "tbl", title: "Master Cone Problems and Solutions", src: S, cw: [2.6, 4.2, 4.4],
    head: ["Problem", "Likely cause", "Solution"],
    rows: [
      ["Cone short of WL", "Dentin debris packed apically; ledge; cone too large; under-prepared taper", "Recapitulate with irrigation; select smaller cone; refine taper"],
      ["Cone beyond WL", "Cone too small; apical constriction destroyed", "Choose larger cone or trim tip with GP gauge; consider custom cone"],
      ["S-shaped / buckled cone", "Cone too small and soft for canal; ledge", "Use larger cone; check for ledge"],
      ["No tug-back at WL", "Cone too small; over-enlarged apex", "Trim cone tip 0.5 mm at a time until tug-back at WL"],
      ["Tug-back short of WL", "Coronal or middle-third binding (inadequate flare)", "Improve coronal flare; reselect cone"],
      ["Cone follows different canal", "Merging canals (e.g. Vertucci type II)", "Fit one cone, cut back, fit second cone to junction"],
    ],
    n: "Classic troubleshooting table — very likely in viva." },

  { type: "bul", title: "Customising the Master Cone Tip", icon: "FaWrench", src: S, b: [
    "When a cone of the right size goes past WL, trim it — don't just push a larger cone",
    "Use a **GP gauge** (calibrated holes) to cut the tip to an exact diameter",
    "Or cut 0.5 mm at a time with a sharp scalpel, refitting after each cut",
    "Cut cleanly with one stroke on a glass slab — a ragged tip won't seat properly",
    "Re-verify tug-back and length radiographically",
  ], key: "Small increments: trim, test, trim again.",
    n: "Tip trimming technique." },

  { type: "bul", title: "Custom (Tailor-Made) Master Cone", icon: "FaTools", src: S, b: [
    "Indicated when the canal is wider than the largest available cone (open/wide apices, immature teeth with barriers, resorption)",
    "**Rolled cone:** several large cones warmed and rolled on a glass slab with a spatula to the required size",
    "**Impression cone:** cone tip softened briefly in chloroform (1–2 s) and pushed to WL to take an impression of the apical canal",
    "Mark orientation, allow to harden, then re-insert with sealer in the same orientation",
    "Then proceed with standard lateral compaction",
  ], key: "The custom cone records the shape of the apical canal — insert it in exactly the same orientation.",
    n: "Custom cone methods. Chloroform use is restricted in some regions — eucalyptol is an alternative. Verify times." },

  { type: "bul", title: "Step 3 — Spreader Selection and Prefit", icon: "FaRulerVertical", src: C9(1122), b: [
    "Choose a spreader that reaches **within 1–2 mm of WL** alongside the master cone",
    "Prefit spreader in the empty canal first, then alongside the seated cone",
    "Place a rubber stop at WL − 1 mm (or − 2 mm) as a depth guide",
    "Spreader should go to depth without binding on the canal walls",
    "In curved canals, choose a NiTi spreader or pre-curve stainless steel slightly",
  ], key: "Deeper spreader penetration = better apical seal.",
    n: "Repo (Cohen's): spreader prefit to within 1–2 mm of WL." },

  { type: "diag", title: "Spreader Prefit — Depth Matters", src: C9("1122–1123") + " + Allison et al. 1979 (SUPP)",
    p: [
      { items: [{ t: "cone", to: 1, off: -0.35, frac: 0.5 }, { t: "spreader", to: 0.92, off: 0.45 }, { t: "mark", at: 0.92, label: "1–2 mm" }], cap: "Correct depth" },
      { items: [{ t: "cone", to: 1, off: -0.35, frac: 0.5 }, { t: "spreader", to: 0.55, off: 0.45 }, { t: "mark", at: 0.55, label: "Too short" }], cap: "Shallow spreader" },
    ],
    b: ["Deeper spreader penetration correlates with a better apical seal (Cohen 12e)", "Allison et al. (1979): better apical seal when spreader reached within ~1 mm of prepared length", "Shallow penetration leaves the apical third filled by a single cone + sealer"],
    n: "Visual: spreader reaching close to WL vs a shallow spreader. Allison 1979 citation is supplementary — verify." },

  { type: "bul", title: "Step 4 — Sealer Application", icon: "FaTint", src: S, b: [
    "Mix sealer to the manufacturer's consistency (ZOE: string test ~1 inch)",
    "Coat canal walls using the master apical file (counter-clockwise), a paper point, or a lentulo spiral",
    "Coat the apical third of the master cone",
    "Avoid flooding the canal — excess sealer is pushed apically by the cone",
    "Accessory cones: dip only the tip in sealer",
  ], key: "Thin, even coating — the cones do the filling.",
    n: "Sealer application in lateral compaction." },

  { type: "bul", title: "Step 5 — Seating the Master Cone", icon: "FaArrowsAltV", src: S, b: [
    "Insert slowly to WL — allows air and excess sealer to escape coronally",
    "A gentle 'pumping' motion helps distribute sealer along the walls",
    "Confirm it reaches the same reference point as at cone fit",
    "If it doesn't seat fully: sealer or debris has blocked the canal — remove, clean, re-dry and repeat",
    "Many operators take a second radiograph after seating (or after first few accessory cones)",
  ], key: "Slow insertion prevents a piston effect that drives sealer through the foramen.",
    n: "Seating the master cone." },

  { type: "bul", title: "Step 6 — Spreader Insertion", icon: "FaCompress", src: C9("1123–1124") + " + SUPP", b: [
    "Insert spreader alongside the master cone to its prefit depth (stopper at WL − 1–2 mm)",
    "Use **light apical pressure** only — finger pressure, not wrist force",
    "Spreader can be moved with a slight back-and-forth rotation to reach depth",
    "Hold momentarily so GP deforms (stress relaxation)",
    "Withdraw with a back-and-forth rotation to avoid pulling the master cone out",
  ], key: "As little as 1.5 kg can fracture a root — light pressure only.",
    n: "Repo (Cohen's): light pressure only; 1.5 kg can fracture a root. Rotation details supplementary." },

  { type: "bul", title: "Step 7 — Placing Accessory Cones", icon: "FaLayerGroup", src: C9(1122), b: [
    "Immediately place an accessory cone (tip dipped in sealer) into the space left by the spreader",
    "It should reach the same depth as the spreader",
    "Re-insert spreader alongside the new cone, remove, place another cone",
    "Each new spreader track lies progressively more coronal",
    "Use locking pliers with the cone held at its measured length",
  ], key: "Each vacated spreader space is filled by the next cone — immediately.",
    n: "Repo: each vacated spreader space filled by the next cone." },

  { type: "bul", title: "Step 8 — End Point of Compaction", icon: "FaStopwatch", src: C9(1122), b: [
    "Continue until the spreader **no longer penetrates beyond the coronal third** of the canal (2–3 mm into the orifice)",
    "Number of accessory cones varies with canal size and taper — typically several",
    "A mid-fill radiograph can confirm apical density before searing (optional)",
    "If voids are seen: remove cones and restart, or add cones with deeper spreader penetration",
  ], key: "Canal is full when the spreader can only enter the coronal few millimetres.",
    n: "Repo (Cohen's): repeat until the spreader no longer penetrates past the coronal third." },

  { type: "diag", title: "Lateral Compaction — Sequence (1)", src: C9("1122–1124"),
    p: [
      { items: [{ t: "cone", to: 1, frac: 0.55 }], cap: "1. Master cone at WL" },
      { items: [{ t: "cone", to: 1, off: -0.35, frac: 0.5 }, { t: "spreader", to: 0.9, off: 0.45 }], cap: "2. Spreader in" },
      { items: [{ t: "cone", to: 1, off: -0.35, frac: 0.5 }, { t: "cone", to: 0.9, off: 0.45, frac: 0.3, color: "F6C3A9" }], cap: "3. Accessory cone" },
    ],
    b: ["Master cone seated with sealer", "Spreader creates space beside it", "First accessory cone fills the spreader track"],
    n: "Visual sequence part 1." },

  { type: "diag", title: "Lateral Compaction — Sequence (2)", src: C9("1122–1124"),
    p: [
      { items: [{ t: "cone", to: 1, off: -0.35, frac: 0.5 }, { t: "cone", to: 0.9, off: 0.45, frac: 0.3, color: "F6C3A9" }, { t: "spreader", to: 0.72, off: -0.05 }], cap: "4. Repeat" },
      { items: [{ t: "cone", to: 1, off: -0.35, frac: 0.5 }, { t: "cone", to: 0.9, off: 0.45, frac: 0.3, color: "F6C3A9" }, { t: "cone", to: 0.72, off: 0.0, frac: 0.3, color: "F6C3A9" }, { t: "cone", to: 0.5, off: 0.7, frac: 0.25, color: "F6C3A9" }, { t: "cone", to: 0.35, off: -0.7, frac: 0.25, color: "F6C3A9" }], cap: "5. Canal full" },
      { items: [{ t: "fill", from: 0.06, to: 1, frac: 0.9 }, { t: "plugger", to: 0.06, frac: 0.8 }], cap: "6. Sear + compact" },
    ],
    b: ["Spreader tracks move coronally", "Stop when spreader enters only the coronal third", "Sear off at orifice; vertically compact the warm coronal GP"],
    n: "Visual sequence part 2. Final panel simplified as a dense mass for the coronal part after searing." },

  { type: "bul", title: "Step 9 — Searing Off and Coronal Compaction", icon: "FaFire", src: S, b: [
    "Remove excess cones at the orifice with a **heated instrument** (heated plugger, Touch 'n Heat, System B)",
    "Then compact the warm coronal GP vertically with a cold plugger",
    "Improves density and adaptation in the coronal portion and seals the orifice",
    "Never cut cones with a cold instrument — it pulls the cones out",
    "Wipe sealer off the pulp chamber walls",
  ], key: "Coronal vertical compaction converts the laminated 'brush' of cones into a dense coronal plug.",
    n: "Finishing steps." },

  { type: "two", title: "Level of Searing: Anterior vs Posterior Teeth", src: S,
    l: { h: "Anterior teeth", icon: "FaTooth", b: ["Remove GP and sealer to ~1–2 mm **below the CEJ / gingival margin**", "Prevents grey discolouration through the crown", "Clean pulp chamber with solvent / alcohol", "Place a bonded restoration or orifice barrier"] },
    r: { h: "Posterior teeth", icon: "FaTooth", b: ["Sear at the canal orifice level", "Optionally remove 2–3 mm for an orifice barrier (GIC / resin)", "Clean the pulp chamber floor of sealer", "Restore promptly — coronal seal is critical"] },
    n: "Aesthetics in anterior teeth: GP and sealers (especially ZOE and silver-containing sealers) stain the crown. Topic 6 covers coronal seal in depth." },

  { type: "bul", title: "Step 10 — Cleaning, Sealing and Post-Op Radiograph", icon: "FaXRay", src: S, b: [
    "Clean the pulp chamber of excess sealer and GP — prevents staining and gives a clean bonding surface",
    "Place an orifice barrier and/or definitive coronal restoration as soon as possible",
    "Take a post-operative radiograph (straight and angled views as needed)",
    "Evaluate length, density, taper and coronal seal (see Evaluation section)",
    "Record the obturation technique, cones, sealer and any extrusion in the case notes",
  ], key: "The case isn't complete until the coronal seal is in place.",
    n: "Final step. Ties to Topic 6 (coronal seal)." },

  { type: "bul", title: "Obturating Multi-Canal Teeth", icon: "FaProjectDiagram", src: S, b: [
    "Fit and radiograph **all** master cones together before mixing sealer",
    "Obturate the most difficult (narrowest / most curved) canal first, or the canal whose cone would block access to others",
    "Maxillary molars: commonly MB (and MB2) first, then DB, then palatal",
    "Mandibular molars: mesial canals before distal",
    "Keep sealer working time in mind — mix fresh sealer if needed",
    "Sear and compact each canal at its orifice before moving on",
  ], key: "Plan the order so that one canal's cones never block the next canal's spreader.",
    n: "Practical sequencing for multi-rooted teeth. The order varies between clinicians; the principle is not to block access." },

  { type: "img", title: "Clinical Case — Cold Lateral Compaction", src: S,
    ph: ["Pre-operative radiograph", "Master cone-fit radiograph", "Post-obturation radiograph"],
    n: "Insert a case from your department showing the three stages. Describe the case briefly: tooth, diagnosis, WL, master apical size, cone, sealer." },

  // Fracture risk & spreader evidence
  { type: "bul", title: "Spreader Penetration and Seal Quality", icon: "FaMicroscope", src: C9("1122–1123") + " + SUPP", b: [
    "Deeper spreader penetration correlates directly with **higher-quality seal** (Cohen 12e)",
    "NiTi finger spreaders penetrate deeper in curved canals than stainless steel",
    "Greater-taper preparations (rotary) allow deeper spreader penetration",
    "Mismatched cones leave unfilled spreader tracks apically",
  ], key: "Spreader choice is a genuine technical variable, not an interchangeable detail.",
    n: "Repo: deeper penetration correlates with higher-quality seal." },

  { type: "stat", title: "Root Fracture Risk in Lateral Compaction", src: C9("1123–1124"),
    st: [["1.5 kg", "compaction force that can fracture a root"], ["Light", "pressure is all that is needed"], ["Dentin", "loss in preparation compounds the risk"]],
    b: ["The spreader acts as a wedge — stresses are highest on thin buccal/lingual walls", "Excessive dentin removal during shaping increases risk independently of compaction force", "Finger spreaders and NiTi spreaders reduce stress"],
    n: "Repo (Cohen's) — quantified fracture risk." },

  { type: "bul", title: "Minimising Fracture Risk", icon: "FaShieldAlt", src: C9("1122–1124") + " + SUPP", b: [
    "Use **finger** spreaders rather than long-handled hand spreaders",
    "Use **NiTi** spreaders in curved or thin roots",
    "Apply **light** apical force; let stress relaxation work",
    "Avoid over-enlargement of canals during shaping (preserve pericervical dentin)",
    "Match spreader and accessory cone size; don't force cones",
    "Consider warm techniques or single-cone techniques in thin roots (e.g. mandibular incisors, mesial roots of molars)",
  ], key: "Prevention is the only treatment — vertical root fractures usually mean extraction.",
    n: "Fracture prevention strategies." },

  { type: "two", title: "Advantages of Cold Lateral Compaction", src: C9("1120, 1124") + " + SUPP",
    l: { h: "Clinical advantages", icon: "FaCheckCircle", b: ["Usable in nearly any case", "**Predictable length control**", "Less risk of GP/sealer extrusion", "Simple, low-cost armamentarium", "Easy to learn and teach"] },
    r: { h: "Later advantages", icon: "FaCheckCircle", b: ["Easy post-space preparation", "Easy retreatment", "Compatible with any sealer", "Long clinical track record", "Reference standard for research"] },
    n: "Advantages of cold lateral compaction — clinical ones at the time of obturation, and later ones relevant to post space and retreatment." },

  { type: "bul", title: "Disadvantages of Cold Lateral Compaction", icon: "FaTimesCircle", src: C9("1120, 1123–1124") + " + SUPP", b: [
    "Laminated, **non-homogeneous** mass — cones joined by sealer, possible voids and spreader tracts",
    "Poor adaptation to canal irregularities, fins, isthmuses, internal resorption",
    "Lateral/accessory canals are usually sealed only with sealer, if at all",
    "Wedging forces → **root fracture** risk",
    "Time-consuming in large canals (many accessory cones)",
    "Difficult in severely curved canals; relies on relatively more sealer",
  ], key: "Most disadvantages trace back to one fact: cold GP cannot flow.",
    n: "Disadvantages, mostly from the repo; the time and sealer points are supplementary." },

  { type: "tbl", title: "Errors in Lateral Compaction and Their Prevention", src: S, cw: [2.6, 4.2, 4.4],
    head: ["Error", "Cause", "Prevention / correction"],
    rows: [
      ["Master cone pulled out with spreader", "Spreader withdrawn straight; too little sealer; cone not binding", "Rotate spreader on withdrawal; hold cone with plugger; confirm tug-back"],
      ["Voids apically", "Shallow spreader; mismatched accessory cones", "Prefit spreader to 1–2 mm; match cone and spreader"],
      ["Cone extruded beyond apex", "Excess spreader force; no apical stop", "Light force; establish apical stop; custom cone"],
      ["Cones buckle on insertion", "Cones too fine or old/brittle; tracks too narrow", "Use stiffer/ISO accessory cones; replace old cones"],
      ["Root fracture", "Excessive force; thin dentin", "Finger/NiTi spreaders, light force"],
      ["Spreader pierces master cone", "Too sharp/large spreader; soft cone", "Choose appropriate spreader size"],
    ],
    n: "Common errors and remedies." },

  { type: "bul", title: "Overextension vs Overfilling", icon: "FaRulerVertical", src: S, b: [
    "**Overextension**: GP extends beyond the apex vertically, regardless of whether the canal is well filled",
    "**Overfilling**: canal is completely filled in all dimensions AND excess material extrudes",
    "**Underfilling**: canal is not filled completely in any dimension — voids and/or short",
    "An overextended but underfilled canal is the worst combination — no seal plus a foreign body",
    "Lateral compaction gives better length control than most warm techniques",
  ], key: "Overextension is a description of length; underfilling is a description of seal.",
    n: "Terminology commonly asked in viva." },

  { type: "bul", title: "Managing Overextension", icon: "FaWrench", src: S, b: [
    "Detected on mid-fill or post-op radiograph",
    "If detected immediately: remove cones, re-establish apical stop, refit a larger or customised master cone",
    "Small amounts of extruded sealer are often resorbed over time (resin-based sealers more persistent)",
    "Extruded GP is generally tolerated but may cause chronic inflammation — monitor",
    "Surgical removal only if symptomatic or associated with persistent disease",
  ], key: "Prevent with an apical stop, correct cone fit, and light force.",
    n: "Management." },

  // Modifications
  { type: "bul", title: "Modifications of Lateral Compaction", icon: "FaCogs", src: S, b: [
    "**Greater-taper master cones** (.04/.06) matched to rotary preparations",
    "**Chemically softened** master cone (chloroform dip / custom impression)",
    "**Warm lateral compaction** — heated spreader (Endotec, System B / Touch 'n Heat spreader tips)",
    "**Ultrasonic lateral compaction** — ultrasonically activated spreader",
    "**Hybrid technique** (Tagger) — lateral apically + thermomechanical coronally",
    "Lateral + vertical: lateral compaction apically, warm vertical compaction coronally",
  ], key: "Each modification tries to keep lateral compaction's length control while improving homogeneity.",
    n: "Modifications listing. Warm lateral and hybrid are covered in the warm section." },

  { type: "bul", title: "Lateral Compaction with Greater-Taper Cones", icon: "FaLayerGroup", src: S, b: [
    "Rotary NiTi files produce .04–.08 tapered canals",
    "A matching greater-taper master cone fills more of the canal volume",
    "Fewer accessory cones needed; less sealer",
    "But: spreader space alongside a large-taper cone may be limited apically",
    "Shades into the **matched-taper single-cone** technique (Topic 5)",
  ], key: "Greater-taper cones reduce chair time but can limit spreader depth.",
    n: "Modern variation of lateral compaction." },

  { type: "bul", title: "Chemically Softened Lateral Compaction", icon: "FaFlask", src: S, b: [
    "Apical 2–3 mm of master cone dipped in chloroform (or eucalyptol / halothane) for 1–2 s",
    "Softened cone takes an impression of the apical canal when pushed to WL",
    "Improves apical adaptation in irregular or slightly wide apices",
    "Then standard lateral compaction",
    "Drawbacks: shrinkage as solvent evaporates; solvent toxicity/irritation; chloroform restrictions",
  ], key: "Solvent-softened GP shrinks as the solvent evaporates — use sparingly.",
    n: "Supplementary; verify timings." },

  { type: "bul", title: "Ultrasonic Lateral Compaction", icon: "FaBolt", src: S, b: [
    "Ultrasonically energised spreader inserted alongside master cone",
    "Frictional heat and vibration plasticise GP around the spreader",
    "Improves density and homogeneity compared with cold lateral compaction in lab studies",
    "Risk: heat generation with prolonged activation; spreader breakage",
    "Less widely used clinically",
  ], key: "Vibration + frictional heat — a bridge between cold and warm lateral techniques.",
    n: "Supplementary — less commonly used. Verify citations if presenting specific studies." },

  { type: "bul", title: "Radiographic Appearance of Cold Lateral Compaction", icon: "FaXRay", src: S, b: [
    "Multiple cone outlines visible, especially in the coronal and middle thirds",
    "Fine radiolucent lines between cones = sealer or voids",
    "Lateral canals rarely visible as filled",
    "Good apical length control; well-defined apical terminus",
    "Spreader tracts may appear as linear voids",
  ], key: "Cone lines are normal; radiolucent streaks along the walls are not.",
    n: "Radiographic appearance." },

  { type: "bul", title: "Clinical Pearls — Cold Lateral Compaction", icon: "FaLightbulb", src: S, b: [
    "Prefit spreader **before** sealer is mixed",
    "Use finger spreaders and match accessory cones to them",
    "Hold, don't push — light force with brief dwell",
    "Rotate spreader on withdrawal to keep the master cone in place",
    "Use a heated instrument to sear and then vertically compact coronally",
    "Mid-fill radiograph in difficult cases saves a re-treatment",
  ], key: "Most lateral compaction problems are solved before the sealer is mixed.",
    n: "Summary pearls." },

  { type: "bul", title: "Cold Lateral Compaction — Summary", icon: "FaClipboardList", src: C9("1120–1124"), b: [
    "Most common, broadly applicable technique with **predictable length control**",
    "Standardised master cone + spreader + accessory cones → **laminated** filling",
    "Spreader to within 1–2 mm of WL; deeper penetration = better seal",
    "Finger and NiTi spreaders: better tactile control, less stress, deeper penetration",
    "Light force only — 1.5 kg can fracture a root",
    "Does not fill irregularities as completely as thermoplastic techniques",
  ], key: "Simple, predictable, safe for length — limited in irregular anatomy.",
    n: "Section summary drawn from the repo's Cohen-based notes." },
];
