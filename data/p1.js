// Paper 1 crash-course content: repeat counts (from 9 full past papers 2021–2026 + 2025 memory-based sets),
// solving tricks and flashcards. Card format: [front, back, memory hook (optional)].
// Counts were made by matching each question's text to a topic; "n" = in how many of the 9 full papers it appeared.

var P1_REPEATS = [
 {u:6, t:"Indian logic – pramāṇas, anumāna, hetvābhāsa", n:9, ex:"Upanaya = minor premise; upamāna = name–object relation; satpratipakṣa = inference vs inference"},
 {u:8, t:"Computer memory & storage (RAM/ROM, cache, SSD, units)", n:8, ex:"RAM volatile, ROM not; cache > RAM > SSD > optical by speed"},
 {u:2, t:"Research types & designs (experimental, ex post facto, action, longitudinal)", n:8, ex:"Ex post facto = no manipulation of the independent variable"},
 {u:9, t:"Air pollution, smog, ozone, GHGs", n:8, ex:"O₃ = criteria pollutant + GHG; PAN; photochemical vs classical smog"},
 {u:6, t:"Categorical propositions & square of opposition", n:7, ex:"“No birds are mammals” ≡ “No mammals are birds” (asked 3 times)"},
 {u:2, t:"Research paradigms (positivism, ontology, qualitative)", n:7, ex:"Ontology = nature of social entities; qualitative = constructionism"},
 {u:9, t:"Energy (solar, hydro, geothermal, biomass, ISA)", n:7, ex:"ISA HQ in India; biomass called ‘carbon neutral’"},
 {u:2, t:"Research steps, ethics, referencing terms", n:7, ex:"ibid. = same place; et al. = and others; cf. = compare"},
 {u:8, t:"Networks & internet (LAN/WAN, HTTP, modem)", n:7, ex:"PAN < LAN < MAN < WAN; Tim Berners-Lee 1989"},
 {u:1, t:"Memory, metacognition, learning styles", n:6, ex:"Metacognition = thinking about your own thinking"},
 {u:2, t:"Statistics in research (p-value, ANOVA, SE)", n:6, ex:"ANOVA compares means of 3+ groups"},
 {u:6, t:"Syllogism – mood, figure, formal fallacies", n:6, ex:"Illicit major/minor, undistributed middle, exclusive premises"},
 {u:1, t:"Teaching methods, maxims, models, Gagné", n:6, ex:"Gain attention → recall → guidance → feedback"},
 {u:10, t:"Regulators, councils & university governance", n:6, ex:"Visitor → Chancellor → VC → Dean → HoD"},
 {u:10, t:"NEP 2020 numbers", n:6, ex:"GER 50% by 2035; 3,000+ students per HEI by 2040"},
 {u:4, t:"Media theories (agenda-setting, spiral of silence…)", n:6, ex:"Agenda-setting = media decide WHAT we think about"},
 {u:8, t:"ICT acronyms & file formats", n:6, ex:"MIDI, PSTN, VPN, OMR; .wav is audio"},
 {u:10, t:"Ancient Indian education & treatises", n:6, ex:"Nyāya Sūtra – Gautama; Līlāvatī – Bhāskara II"},
 {u:9, t:"Toxics, water quality, waste", n:6, ex:"BOD; leachate; nephrotoxic → kidney"},
 {u:9, t:"Biodiversity, missions, biosphere reserves", n:6, ex:"Ex-situ = botanical gardens, seed banks, zoos"},
 {u:5, t:"Percentages, profit, successive discounts", n:6, ex:"a% then b% → a + b + ab/100"},
 {u:4, t:"Communication models & their chronology", n:4, ex:"Aristotle → Lasswell → Newcomb → Gerbner → Dance"},
 {u:10, t:"Commissions & chronology of education", n:4, ex:"Radhakrishnan 1948 → Mudaliar 1952 → UGC 1956 → Kothari 1964"},
 {u:8, t:"Number systems (binary, octal, hex)", n:4, ex:"(21)₁₆ = 33; (1110)₂ = 14"},
 {u:3, t:"Reading comprehension (always the last 5 Qs)", n:9, ex:"One passage, 5 questions, every paper"},
 {u:7, t:"Data interpretation (always the first 5 Qs)", n:9, ex:"One table/chart, 5 questions, every paper"}
];

var P1_TRICKS = [
 {id:"format", u:0, title:"Crack the 6 question formats", mins:3, html:`
<p>Every NTA paper mixes six formats. Each has a fast way in:</p>
<ul class="tips">
<li><b>Match the lists</b> – find the <em>one pair you are surest of</em> and cross out every option that doesn't have it. Usually a second sure pair leaves one option.</li>
<li><b>Arrange in sequence</b> – decide only the <em>first</em> and the <em>last</em> item. That alone usually leaves one option.</li>
<li><b>“Choose the correct statements A–E”</b> – judge the statement that appears in the <em>most</em> options first, then eliminate.</li>
<li><b>Assertion–Reason</b> – three checks in order: Is A true? Is R true? Only if both are true: read it as “A <em>because</em> R” – does it make sense?</li>
<li><b>Two statements</b> – judge Statement I and II separately, as if they were two true/false questions.</li>
<li><b>“Which is NOT…”</b> – NTA loves negatives. Circle the NOT in your head before reading options.</li>
</ul>`},
 {id:"square", u:6, title:"Propositions & square of opposition", mins:3, html:`
<table class="mini"><tr><th>Type</th><th>Form</th><th>Distributes</th></tr>
<tr><td><b>A</b></td><td>All S are P</td><td>S only</td></tr>
<tr><td><b>E</b></td><td>No S are P</td><td>S and P</td></tr>
<tr><td><b>I</b></td><td>Some S are P</td><td>nothing</td></tr>
<tr><td><b>O</b></td><td>Some S are not P</td><td>P only</td></tr></table>
<p class="hook">Hook: <b>“Un-Never”</b> – <b>U</b>niversals distribute the Subject, <b>N</b>egatives distribute the Predicate.</p>
<ul class="tips">
<li><b>Contradictories</b> A–O and E–I: always one true, one false.</li>
<li><b>Contraries</b> A–E: can't both be true (can both be false).</li>
<li><b>Sub-contraries</b> I–O: can't both be false (can both be true).</li>
<li><b>Subalterns</b> A→I, E→O: truth flows <em>down</em>, falsity flows <em>up</em>.</li>
<li><b>Conversion</b> valid for <b>E</b> and <b>I</b> (“No birds are mammals” = “No mammals are birds” – asked in 2023, 2024 and 2025!). A converts only “by limitation” (All S are P → Some P are S). O never converts.</li>
<li><b>Contraposition</b> valid for <b>A</b> and <b>O</b>, not for I (asked Dec 2025).</li>
<li><b>Obversion</b> works for all four: change quality + negate predicate (All S are P → No S are non-P).</li>
</ul>
<p><b>Given-true/false table:</b> A true → E false, I true, O false · E true → A false, I false, O true · I false → A false, E true, O true · O false → A true, E false, I true. Any other case: the others are <em>undetermined</em>.</p>`},
 {id:"syllo", u:6, title:"Syllogism rules & fallacies (60-second check)", mins:3, html:`
<ol class="tips">
<li>Middle term must be distributed at least once → else <b>undistributed middle</b>.</li>
<li>A term distributed in the conclusion must be distributed in its premise → else <b>illicit major</b> (predicate term) / <b>illicit minor</b> (subject term).</li>
<li>Two negative premises → <b>exclusive premises</b>, no conclusion.</li>
<li>A negative premise needs a negative conclusion → else <b>affirmative conclusion from a negative premise</b>.</li>
<li>Exactly three terms → else <b>four terms</b>.</li>
<li>Two universal premises can't give a particular conclusion (Boolean) → <b>existential fallacy</b>.</li>
</ol>
<p><b>Worked (Jun 2026):</b> All bats are mammals. No rats are bats. ∴ No rats are mammals. “Mammals” is distributed in the conclusion (E) but not in the premise (A) → <b>illicit major</b>.</p>
<p><b>Figures</b> (where the middle term M sits): 1 = M-P, S-M · 2 = P-M, S-M · 3 = M-P, M-S · 4 = P-M, M-S. <b>AAA-1</b> (Barbara) is valid; <b>AAA-2</b> is invalid (undistributed middle, not exclusive premises – asked Dec 2025). <b>EIO is valid in all four figures.</b></p>
<p><b>Informal fallacies</b>: ad hominem (attack the person) · straw man (distort the opponent's view) · red herring (change the topic) · appeal to ignorance (true because not disproved) · hasty generalisation (few cases → rule) · false cause (post hoc) · begging the question &amp; complex question (assume too much in the premises) · amphiboly (grammatical ambiguity).</p>`},
 {id:"nyaya", u:6, title:"Indian logic – asked in all 9 papers", mins:4, html:`
<p><b>Six pramāṇas</b> (means of knowledge): <b>Pratyakṣa</b> (perception) · <b>Anumāna</b> (inference) · <b>Upamāna</b> (comparison – knowing the relation between a <em>name</em> and the object it names) · <b>Śabda</b> (verbal testimony) · <b>Arthāpatti</b> (postulation – fat Devadatta doesn't eat by day, so he eats at night) · <b>Anupalabdhi</b> (non-apprehension – knowing absence).</p>
<table class="mini"><tr><th>How many</th><th>School</th></tr>
<tr><td>1</td><td>Cārvāka – only perception</td></tr>
<tr><td>2</td><td>Buddhism, Vaiśeṣika – + inference</td></tr>
<tr><td>3</td><td>Sāṅkhya, Yoga, Viśiṣṭādvaita – + śabda</td></tr>
<tr><td>4</td><td>Nyāya – + upamāna</td></tr>
<tr><td>5</td><td>Prābhākara Mīmāṃsā – + arthāpatti</td></tr>
<tr><td>6</td><td>Bhāṭṭa Mīmāṃsā, Advaita Vedānta – + anupalabdhi</td></tr></table>
<p class="hook">Hook: count up <b>C-B-S-N-P-B</b>: “Cārvāka Buys Sweets, Nyāya Packs Boxes”.</p>
<p><b>Inference terms</b> (the hill has fire because it has smoke): <b>Pakṣa</b> = hill (minor term) · <b>Sādhya</b> = fire (major term) · <b>Hetu / liṅga</b> = smoke (middle term) · <b>Vyāpti</b> = the universal rule “wherever smoke, there fire”.</p>
<p><b>Five-member syllogism</b> (parārthānumāna, inference for others): Pratijñā (thesis) → Hetu (reason) → Udāharaṇa (example + rule ≈ major premise) → <b>Upanaya</b> (application ≈ <b>minor premise</b>) → Nigamana (conclusion). Svārthānumāna = inference for oneself.</p>
<p><b>Hetu must</b> be present in the pakṣa, present in all positive cases (sapakṣa), absent in all negative cases (vipakṣa), and not contradicted or counter-balanced.</p>
<p><b>Five hetvābhāsas</b> (fallacies of the middle term): <b>Savyabhicāra</b> (irregular/inconclusive) · <b>Viruddha</b> (contradictory – proves the opposite) · <b>Satpratipakṣa</b> (one inference countered by another) · <b>Asiddha</b> (unproved) · <b>Bādhita</b> (contradicted by perception: “fire is not hot”).</p>
<p>Inference types by vyāpti: <b>Kevalānvayī</b> (only positive concomitance) · <b>Kevalavyatirekī</b> (only negative) · <b>Anvaya-vyatirekī</b> (both). Nyāya syllogism is <b>formal-material</b> and <b>deductive-inductive</b>; all its fallacies are material.</p>`},
 {id:"math", u:5, title:"Maths shortcuts that keep paying", mins:3, html:`
<ul class="tips">
<li><b>Successive % change</b> a then b: <b>a + b + ab/100</b>. Discounts 10% &amp; 15% → −23.5%.</li>
<li><b>Price rises r%</b> → cut consumption by <b>r/(100 + r) × 100</b> (25% → 20%).</li>
<li><b>Speed</b>: km/h × 5/18 = m/s. Train passes a platform: (train + platform) ÷ relative speed. Boat = (down + up)/2, stream = (down − up)/2. Same distance at x and y → average speed <b>2xy/(x + y)</b>.</li>
<li><b>Work</b>: men × days is constant (N×12 = (N+6)×8 → N = 12). Together: add 1/a + 1/b.</li>
<li><b>Clock angle</b> = |30H − 5.5M| (5:15 → 67.5°).</li>
<li><b>Sums</b>: 1+…+n = n(n+1)/2 · first n odd numbers = n² · 1/(n(n+1)) = 1/n − 1/(n+1) (telescoping).</li>
<li><b>Series</b>: check differences, then ratios, then squares/cubes ±1, then alternate terms. Letters: A1 … Z26, “EJOTY” = 5, 10, 15, 20, 25; opposite letters add to 27.</li>
<li><b>Ordering fractions</b>: convert to decimals to 2 places – fastest.</li>
</ul>`},
 {id:"di", u:7, title:"Data interpretation & reading passage", mins:2, html:`
<ul class="tips">
<li>DI is <b>always the first 5 questions</b>, RC <b>always the last 5</b>. Together they're 20 marks – don't leave them for the last minute.</li>
<li>DI: read the <b>title, units and totals</b> first. “% distribution” means a share of a given total – multiply by that total.</li>
<li>Look at the options before calculating. If they're far apart, round hard.</li>
<li>Handy fractions: 1/8 = 12.5% · 1/6 = 16.7% · 1/7 ≈ 14.3% · 1/9 ≈ 11.1% · 1/11 ≈ 9.1% · 1/12 ≈ 8.3%.</li>
<li>% change = (new − old) ÷ old × 100. Average of percentages ≠ overall percentage when the bases differ.</li>
<li>RC: read the questions first, then the passage. Answer only from the passage, never from your own knowledge. Avoid options with absolute words (“always”, “only”) unless the passage says so.</li>
</ul>`}
];

// Flashcards by unit: [front, back, hook]
var P1_CARDS = {
1: ["Teaching Aptitude", [
 ["Levels of teaching – order and who proposed each", "Memory (Herbart) → Understanding (Morrison) → Reflective (Hunt)", "H-M-H"],
 ["Bloom's cognitive domain, lowest to highest (1956)", "Knowledge → Comprehension → Application → Analysis → Synthesis → Evaluation", "Revised (2001): Remember, Understand, Apply, Analyse, Evaluate, Create"],
 ["Affective domain (Krathwohl), in order", "Receiving → Responding → Valuing → Organisation → Characterisation", "“Characterisation” = affective (asked Dec 2025)"],
 ["Psychomotor domain (Simpson), in order", "Perception → Set → Guided response → Mechanism → Complex overt response → Adaptation → Origination", ""],
 ["Bloom's three domains – which is NOT one?", "Cognitive, affective, psychomotor. ‘Conative’ is not a Bloom domain.", ""],
 ["Formative vs summative evaluation", "Formative = during learning, diagnostic, improves teaching. Summative = at the end, for grades/certification.", ""],
 ["Norm-referenced vs criterion-referenced test", "NRT ranks a learner against the group (relative position). CRT checks mastery against a fixed standard.", "‘Relative position in a group’ is NOT CRT"],
 ["Test qualities – which error does each minimise?", "Reliability → variable error · Validity → constant error · Objectivity → personal error · Norms → interpretive error", "Dec 2025 match question"],
 ["Gagné's events of instruction (first five)", "Gain attention → Inform objectives → Recall prior learning → Present content → Learning guidance → (practice, feedback, assess, transfer)", ""],
 ["Wallas – stages of creative thinking", "Preparation → Incubation → Illumination → Evaluation (verification) → Revision", "P-I-I-E-R"],
 ["Kolb's learning styles", "Diverger = feel + watch · Assimilator = think + watch · Converger = think + do · Accommodator = feel + do", ""],
 ["Who gave which development theory?", "Psycho-sexual – Freud · Psycho-social – Erikson · Cognitive – Piaget · Moral – Kohlberg", "Adolescence (Erikson) = Identity vs Role confusion"],
 ["Piaget's four stages", "Sensorimotor (0–2) → Pre-operational (2–7) → Concrete operational (7–11) → Formal operational (11+)", ""],
 ["Metacognition is…", "Thinking about your own thinking – knowing how you learn and controlling it", ""],
 ["Maxims of teaching", "Known → unknown · Simple → complex · Concrete → abstract · Particular → general · Analysis → synthesis · Empirical → rational", ""],
 ["CBCS grade points (UGC)", "O 10 · A+ 9 · A 8 · B+ 7 · B 6 · C 5 · P 4 · F 0", "B = 6 (asked 2023)"],
 ["Common ed-tech tools", "Kahoot = live quiz with instant feedback · Moodle, Canvas = LMS · Mindmeister = mind maps · Padlet = online wall", "Most liberal OER licence: CC-BY"]
]],
2: ["Research Aptitude", [
 ["Scales of measurement, lowest to highest", "Nominal → Ordinal → Interval → Ratio", "NOIR · Interval = order + equal units, no true zero"],
 ["Which scale has a true zero?", "Ratio (height, weight, income). Interval (°C, IQ) has no true zero.", ""],
 ["Probability vs non-probability sampling", "Probability: simple random, systematic, stratified, cluster. Non-probability: convenience, purposive, quota, snowball.", ""],
 ["Experimental vs ex post facto research", "Experimental: researcher manipulates and controls the independent variable. Ex post facto: the cause has already happened – no manipulation.", ""],
 ["Action research cycle", "Plan → Act → Observe → Reflect (then repeat)", "Practitioner solves own immediate problem"],
 ["Panel vs cohort vs trend study", "Panel = the same people studied repeatedly · Cohort = same group-type, different people · Trend = general population over time. Cross-sectional = one point in time.", ""],
 ["Ontology vs epistemology", "Ontology = nature of reality / social entities. Epistemology = nature of knowledge – how we know.", "Qualitative ontology = constructionism"],
 ["Positivism vs interpretivism", "Positivism: objective reality, quantitative, deductive. Interpretivism/constructionism: socially built reality, qualitative, inductive.", "Empiricism = knowledge only through the senses"],
 ["Types of variable", "Independent = cause (manipulated) · Dependent = effect (measured) · Intervening = links them, not observed · Confounding = uncontrolled rival cause", ""],
 ["p-values from least to most significant", "0.5 → 0.05 → 0.01 → 0.001 → 0.0001", "Smaller p = more significant"],
 ["Which test compares the means of 3+ groups?", "ANOVA (analysis of variance). t-test for 2 groups; chi-square for frequencies; regression to predict.", ""],
 ["Type I vs Type II error", "Type I = rejecting a true null hypothesis (α). Type II = accepting a false null (β).", ""],
 ["Standard error of the mean", "σ ÷ √n – bigger sample, smaller error", ""],
 ["Referencing Latin terms", "et al. = and others · ibid. = in the same place · op. cit. = in the work cited · cf. = compare · viz. = namely · ante = before", ""],
 ["Steps of research", "Identify problem → Review literature → Hypothesis → Research plan/design → Collect data → Analyse → Conclude → Report", ""],
 ["UGC plagiarism levels (2018)", "Up to 10% – no penalty · 10–40% Level 1 · 40–60% Level 2 · above 60% Level 3", ""],
 ["Triangulation vs meta-analysis", "Triangulation = several methods/sources on one question. Meta-analysis = statistical synthesis of many studies.", ""],
 ["Predatory journals", "Journals that put self-interest before scholarship: false information, poor editorial practice, aggressive solicitation", "Check the UGC-CARE list"]
]],
4: ["Communication", [
 ["Communication models in chronological order", "Aristotle → Lasswell (1948) → Shannon–Weaver (1949) → Newcomb ABX (1953) → Osgood–Schramm (1954) → Gerbner (1956) → Berlo SMCR (1960) → Dance helix (1967)", "Asked Jun 2026 and Jun 2023"],
 ["Lasswell's model, in order", "Who → Says what → In which channel → To whom → With what effect", ""],
 ["Match: ABX · Helix · Encoder–decoder–interpreter", "ABX = Newcomb · Helix = Dance · Encoder–decoder–interpreter = Osgood–Schramm (circular)", ""],
 ["Levels of communication, most personal first", "Intrapersonal → Interpersonal → Intragroup → Intergroup → Institutional (then public/mass)", ""],
 ["Four kinds of noise", "Physical (outside distractions – sound, bright lights) · Physiological (the body – fatigue, hearing loss) · Psychological (prejudice, emotion) · Semantic (words not understood, jargon)", ""],
 ["Kinesics · Proxemics · Haptics · Chronemics", "Body movement · Use of space · Touch · Use of time", "Paralanguage = how it's said (pitch, tone); pitch = highness/lowness of voice"],
 ["Agenda-setting theory", "Media decide WHAT issues people think about (McCombs & Shaw)", ""],
 ["Spiral of silence", "People with views opposed to the dominant opinion stay silent (Noelle-Neumann)", ""],
 ["Uses & gratifications / active audience", "Focus on what PEOPLE do with media", ""],
 ["Normative theories of the press", "How media OUGHT to operate under a political-economic system (authoritarian, libertarian, social responsibility, Soviet)", ""],
 ["Diffusion of innovations – adopter order", "Innovators → Early adopters → Early majority → Late majority → Laggards (Rogers)", ""],
 ["Three forms of propaganda (Jowett & O'Donnell)", "White · Grey · Black", ""],
 ["Mass-communication audience is…", "Large, heterogeneous, anonymous and scattered; messages made by professionals; feedback delayed", ""],
 ["Transmission technologies in order", "Telegraph → Telephone → Broadcasting → Narrowcasting → Podcasting", "Telegraph first separated transport from communication"],
 ["Selective perception", "Mentally recasting a message so it fits your existing beliefs", "Viral advertising = word-of-mouth spread"]
]],
8: ["ICT", [
 ["Quick conversions", "(21)₁₆ = 33 · (1110)₂ = 14 · (100000)₂ = 32 · (3013)₄ = 199", "Powers of 2: 1 2 4 8 16 32 64 128 256 512 1024"],
 ["Memory, fastest/costliest to slowest/cheapest", "Registers → Cache → RAM → SSD → Hard disk → Optical disc", ""],
 ["RAM vs ROM", "RAM is volatile (lost when power goes). ROM is non-volatile (kept without power).", ""],
 ["Storage capacity, smallest to largest", "CD (~700 MB) → DVD (4.7 GB) → Blu-ray (25 GB) → Hard disk (TB)", "CD/DVD/Blu-ray = optical; HDD = magnetic; SSD = flash"],
 ["Smallest unit of data", "Bit. 4 bits = nibble, 8 bits = byte, 1 KB = 1024 bytes", ""],
 ["Computers by processing power", "Supercomputer > Mainframe > Minicomputer > Microcomputer", ""],
 ["Networks by coverage", "PAN < LAN < MAN < WAN", ""],
 ["Web basics", "WWW – Tim Berners-Lee, 1989 (CERN) · HTTP = web transfer protocol · Modem = digital ↔ analogue · Intranet = private company network using internet tech", "IPv4 = 32-bit, IPv6 = 128-bit"],
 ["Phishing · Hacking · Spam · Cookies", "Fake messages to steal details · Unauthorised access · Unsolicited bulk email · Small files a website stores on your computer", ""],
 ["Acronyms that came", "MIDI = Musical Instrument Digital Interface · PSTN = Public Switched Telephone Network · VPN = Virtual PRIVATE Network · CPU = Central Processing Unit · OMR = Optical Mark Recognition", ""],
 ["File types", "Image: .jpg .png .gif .bmp · Audio: .mp3 .wav .wma .aif · Video: .avi .mp4 .mov · .xls spreadsheet · .mdb database", ".wav is NOT an image"],
 ["System vs application software", "Application: word processor, spreadsheet, database. System: operating system, compiler, utilities. Windows = software, not hardware.", ""],
 ["Excel: =B$1+C$3+5 in D9 copied to F12", "=D$1+E$3+5 — columns move 2 right, $-locked rows stay", ""],
 ["Who runs what on SWAYAM?", "UGC – non-technical PG · NPTEL – engineering · CEC – UG · IGNOU – out-of-school · NCERT/NIOS – school · AICTE · IIM-B – management", "NPTEL uses Google's Course Builder; IITBombayX uses Open edX"]
]],
9: ["People, Development & Environment", [
 ["SDGs vs MDGs in numbers", "SDGs: 17 goals, 169 targets, adopted 2015 for 2030. MDGs: 8 goals, 21 targets (2000–2015).", ""],
 ["SDG numbers most asked", "4 Quality education · 6 Clean water & sanitation · 7 Clean energy · 10 Reduced inequalities · 13 Climate action · 17 Partnerships", ""],
 ["Environmental treaties in order", "Ramsar 1971 → Stockholm 1972 → Vienna 1985 → Montreal 1987 → Rio/UNFCCC 1992 → Kyoto 1997 → Paris 2015", "Montreal = the only UN treaty ratified by every country"],
 ["Kyoto Protocol gases", "CO₂, CH₄, N₂O, HFCs, PFCs, SF₆ – Doha amendment (2nd period) added NF₃", ""],
 ["Global warming potential, low to high", "CO₂ (1) < CH₄ (~28) < N₂O (~265) < CFCs (thousands) < SF₆ (~23,500)", ""],
 ["GHG lifetime, short to long", "Water vapour (days) < CH₄ (~12 yr) < N₂O (~120 yr) < SF₆ (~3,200 yr)", ""],
 ["Primary vs secondary pollutants", "Primary – emitted directly (SO₂, NOx, CO, particulates). Secondary – formed in the air (O₃, PAN, smog).", "O₃ is both a criteria pollutant and a GHG"],
 ["Photochemical vs classical smog", "Photochemical: NO₂ + hydrocarbons/VOCs + sunlight → O₃, PAN (summer, LA-type). Classical: smoke + SO₂ + fog (winter, London-type).", ""],
 ["Least ozone-depleting of CFC, halon, CCl₄, HCFC", "HCFCs", ""],
 ["Indian environment Acts in order", "Wildlife 1972 → Water 1974 → Forest Conservation 1980 → Air 1981 → Environment Protection 1986 → Biodiversity 2002 → NGT 2010", ""],
 ["CPCB noise limits, day/night, dB(A)", "Industrial 75/70 · Commercial 65/55 · Residential 55/45 · Silence zone 50/40", "Silence zone = 100 m around schools, hospitals, courts"],
 ["BOD", "Oxygen used by microbes to break down organic matter in water – high BOD = polluted", "Leachate = liquid seeping out of a landfill"],
 ["Toxicant → organ", "Nephrotoxic – kidney · Hepatotoxic – liver · Hematotoxic – blood · Pulmonotoxic – lungs · Teratogen – foetus · Mutagen – DNA · Carcinogen – cancer", ""],
 ["In-situ vs ex-situ conservation", "In-situ: national parks, sanctuaries, biosphere reserves, sacred groves. Ex-situ: botanical gardens, zoos, seed/gene banks.", ""],
 ["India's climate numbers", "500 GW non-fossil capacity by 2030 · net-zero by 2070 · ISA headquartered in India (Gurugram) · NAPCC 2008 with 8 missions", "Himalayan ecosystem mission covers traditional knowledge"],
 ["Bhopal gas tragedy", "1984 – methyl isocyanate (MIC)", "POPs = Persistent Organic Pollutants"]
]],
10: ["Higher Education", [
 ["First universities in India", "Calcutta, Bombay, Madras – 1857 (Lord Canning) · Punjab 1882 · Allahabad 1887 (5th)", "Then BHU 1916 → Delhi 1922 → JNU 1969"],
 ["Colonial milestones", "Charter Act 1813 → Macaulay's Minute 1835 → Wood's Despatch 1854 (“Magna Carta of English education”) → Hunter Commission 1882 → Universities Act 1904 (Curzon) → Sadler 1917 → Sargent Plan 1944", ""],
 ["Post-independence commissions in order", "University Education (Radhakrishnan) 1948 → Secondary (Mudaliar) 1952 → UGC 1956 → Kothari 1964–66 → Chattopadhyay 1983 → Ramamurti 1990 → Birla-Ambani 2000 → Knowledge Commission 2005", ""],
 ["Who recommended what", "Radhakrishnan – set up UGC · Mudaliar – attach Class 12 to university · Kothari – Indian Educational Service, 3-language formula, 6% of GDP · Knowledge Commission – independent HE regulator", ""],
 ["NEP 2020 numbers", "GER 50% by 2035 · every HEI multidisciplinary with 3,000+ students by 2040 · teacher-education institutions multidisciplinary by 2030 · 6% of GDP · 5+3+3+4", ""],
 ["NEP 2020: HECI's four verticals", "NHERC (regulation) · NAC (accreditation) · HEGC (funding) · GEC (standards)", ""],
 ["National Credit Framework", "1 credit = 30 notional learning hours · 4-year bachelor's = level 6 · PhD = level 8", ""],
 ["Regulator for each field", "Technical – AICTE · Teacher education – NCTE · Legal – BCI · Pharmacy – PCI · Medical – NMC · Skills – NCVET (2018)", ""],
 ["Central university hierarchy", "Visitor (President) → Chancellor → Vice-Chancellor → Dean → Head of Department", ""],
 ["Digital initiatives", "Shodhganga = full theses · Shodhgangotri = synopses · Shodh Shuddhi = plagiarism check · Shodh Sindhu = e-journals · NDL = digital library · NAD = digital certificates · SWAYAM Prabha = DTH TV via satellite · e-Vidwan = expert database · FOSSEE = open-source software", ""],
 ["Article 21A", "Right to Education (86th Amendment, 2002)", "Education moved to the Concurrent List by the 42nd Amendment (1976)"],
 ["Research councils by founding year", "IIAS 1965 → ICSSR 1969 → ICHR 1972 → ICPR 1977 → NCRI 1995", ""],
 ["Chronology of open learning", "Correspondence → Distance → Open education → SWAYAM MOOCs → Academic Bank of Credits", ""],
 ["Ancient treatises & authors", "Līlāvatī – Bhāskara II · Yoga Sūtra – Patañjali · Nyāya Sūtra – Gautama · Arthaśāstra – Kauṭilya (Chāṇakya)", ""],
 ["Ancient universities", "Takṣaśilā (oldest, now Pakistan) · Nālandā (Gupta, Kumāragupta I) · Vikramaśilā (Pāla, Dharmapāla) · Valabhī (Gujarat, Maitraka) · Odantapurī (Pāla)", ""],
 ["Fewest in number in India", "Central universities (vs state, deemed and private)", "GPI = female GER ÷ male GER"]
]]
};
