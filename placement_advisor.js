// Christ Infinity Academy — Interactive Pre-K–12 Placement Diagnostic Advisor
// Multi-step live skill checkup (4 Math + 4 Reading/ELA questions calibrated by grade band)
// Generates real placement recommendations, saves results to the child's record & syncs to Supabase Cloud!

(function () {
  function fmtGrade(g) {
    const n = Number(g);
    if (n === -1) return "Pre-K (Ages 3–5)";
    if (n === 0) return "Kindergarten (K)";
    return `Grade ${n}`;
  }

  function getDiagnosticBank(gradeNum) {
    const g = Number(gradeNum);

    // PRE-K (-1)
    if (g === -1) {
      return {
        bandLabel: "Pre-K Readiness Checkup (Ages 3–5)",
        questions: [
          { subj: "math", q: "Point and count the apples together: 🍎 🍎 🍎 — How many apples?", options: ["3", "1", "5", "2"], correct: 0 },
          { subj: "math", q: "Which shape is ROUND like a ball or wheel with zero corners? ⚪", options: ["Circle", "Triangle", "Square", "Rectangle"], correct: 0 },
          { subj: "math", q: "What comes NEXT in this pattern? 🍎 ⭐ 🍎 ⭐ 🍎 ___", options: ["⭐ Star", "🍎 Apple", "🚗 Car", "🐶 Dog"], correct: 0 },
          { subj: "math", q: "Which group has MORE stars? (⭐⭐⭐⭐⭐ vs. ⭐⭐)", options: ["5 stars", "2 stars", "Both have 1", "Zero stars"], correct: 0 },
          { subj: "ela", q: "What letter starts the word APPLE 🍎 (/a/)?", options: ["A", "M", "T", "Z"], correct: 0 },
          { subj: "ela", q: "Which word RHYMES with CAT 🐱?", options: ["HAT 🎩", "DOG 🐶", "BUS 🚌", "CUP 🥤"], correct: 0 },
          { subj: "ela", q: "What little (lowercase) letter matches BIG 'B'?", options: ["b", "m", "s", "t"], correct: 0 },
          { subj: "ela", q: "When we open a storybook, where do we start reading?", options: ["Front cover, left to right", "Upside down from the back", "Only the last page", "Skipping the pictures"], correct: 0 }
        ]
      };
    }

    // KINDERGARTEN (0)
    if (g === 0) {
      return {
        bandLabel: "Kindergarten Readiness Checkup (Grade K)",
        questions: [
          { subj: "math", q: "What number comes RIGHT AFTER 9 when counting? (7, 8, 9, ___)", options: ["10", "8", "12", "6"], correct: 0 },
          { subj: "math", q: "You have 3 apples 🍎🍎🍎 and get 2 MORE 🍎🍎. How many apples altogether?", options: ["5", "4", "6", "1"], correct: 0 },
          { subj: "math", q: "If a ten-frame has 7 dots filled in, how many MORE dots make 10?", options: ["3", "2", "5", "4"], correct: 0 },
          { subj: "math", q: "Which 3D solid shape looks like a soup can with two flat circles?", options: ["Cylinder", "Cube", "Cone", "Triangle"], correct: 0 },
          { subj: "ela", q: "Blend these three sounds together: /s/ - /u/ - /n/. What word is it?", options: ["sun", "sit", "cat", "dog"], correct: 0 },
          { subj: "ela", q: "Which word RHYMES with FROG 🐸?", options: ["DOG 🐶", "BIRD 🐦", "FISH 🐟", "STAR ⭐"], correct: 0 },
          { subj: "ela", q: "Which sight word finishes the sentence: 'I ___ a red kite.'", options: ["see", "cat", "blue", "jump"], correct: 0 },
          { subj: "ela", q: "What sound does the letter 'M' make at the start of MOON 🌙?", options: ["/mmm/", "/sss/", "/ttt/", "/kkk/"], correct: 0 }
        ]
      };
    }

    // GRADES 1–2
    if (g <= 2) {
      return {
        bandLabel: `Lower Elementary Placement Checkup (${fmtGrade(g)})`,
        questions: [
          { subj: "math", q: g === 1 ? "What is 8 + 6?" : "What is 38 + 25?", options: g === 1 ? ["14", "13", "15", "12"] : ["63", "53", "61", "513"], correct: 0 },
          { subj: "math", q: g === 1 ? "What is 15 − 7?" : "What is 52 − 18?", options: g === 1 ? ["8", "7", "9", "6"] : ["34", "44", "36", "46"], correct: 0 },
          { subj: "math", q: g === 1 ? "In the number 47, what does the digit 4 stand for?" : "In the number 364, what is the value of the digit 6?", options: g === 1 ? ["4 tens (40)", "4 ones (4)", "400", "7 tens"] : ["60 (6 tens)", "6 ones", "600", "36"], correct: 0 },
          { subj: "math", q: "A quarter is 25¢ and a dime is 10¢. How much money is 1 quarter + 1 dime?", options: ["35¢", "30¢", "15¢", "45¢"], correct: 0 },
          { subj: "ela", q: "Which word has a LONG 'A' sound (because of silent 'e')?", options: ["cake", "cat", "map", "hat"], correct: 0 },
          { subj: "ela", q: "Choose the sentence that is written correctly:", options: ["The brown puppy ran across the yard.", "the brown puppy ran across the yard", "The brown puppy ran across the yard?", "the Brown puppy ran!"], correct: 0 },
          { subj: "ela", q: "In a story, 'Mia grabbed her umbrella and put on yellow boots before stepping outside.' What is the weather likely doing?", options: ["It is raining outside.", "It is a dry desert day.", "She is going swimming.", "It is bedtime."], correct: 0 },
          { subj: "ela", q: "Which word is an ACTION VERB?", options: ["jumped", "blue", "table", "happy"], correct: 0 }
        ]
      };
    }

    // GRADES 3–5
    if (g <= 5) {
      return {
        bandLabel: `Upper Elementary Placement Checkup (${fmtGrade(g)})`,
        questions: [
          { subj: "math", q: g === 3 ? "What is 7 × 8?" : g === 4 ? "Compute 36 × 7:" : "Compute 24 × 15:", options: g === 3 ? ["56", "54", "48", "63"] : g === 4 ? ["252", "212", "242", "262"] : ["360", "320", "340", "280"], correct: 0 },
          { subj: "math", q: g === 3 ? "Which fraction is EQUAL to 1/2?" : "Which fraction is EQUIVALENT to 3/4?", options: g === 3 ? ["2/4", "1/3", "3/4", "2/3"] : ["9/12", "6/10", "4/5", "3/8"], correct: 0 },
          { subj: "math", q: g === 3 ? "A rectangle is 6 feet long and 4 feet wide. What is its AREA?" : g === 4 ? "Compute Long Division: 84 ÷ 6 = ?" : "Compute: 3/4 + 1/2 = ?", options: g === 3 ? ["24 square feet", "10 square feet", "20 square feet", "12 square feet"] : g === 4 ? ["14", "12", "16", "13"] : ["1 1/4 (or 5/4)", "4/6", "1/2", "3/6"], correct: 0 },
          { subj: "math", q: "In the number 54,482, how many times greater is the 4 in the thousands place than the 4 in the hundreds place?", options: ["10 times greater", "2 times greater", "100 times greater", "They are equal"], correct: 0 },
          { subj: "ela", q: "What does the Latin/Greek root 'AQUA-' (aquarium, aquatic, aqueduct) mean?", options: ["Water", "Light", "Earth", "Sound"], correct: 0 },
          { subj: "ela", q: "What is an INFERENCE when reading a chapter or article?", options: ["Combining exact text clues with reasoning to figure out something not stated directly", "Guessing without reading the text", "Copying the first sentence", "Only looking at the title"], correct: 0 },
          { subj: "ela", q: "Which sentence correctly joins two complete thoughts into a compound sentence?", options: ["The storm rolled in quickly, so the hikers sheltered in the cabin.", "The storm rolled in quickly the hikers sheltered.", "The storm rolled in quickly, the hikers sheltered.", "The storm rolled in so."], correct: 0 },
          { subj: "ela", q: "Which sentence uses a METAPHOR (direct comparison without 'like' or 'as')?", options: ["The calm lake was a silver mirror at sunrise.", "The snow sparkled like crushed diamonds.", "She ran as fast as a cheetah.", "We hiked three miles up the ridge."], correct: 0 }
        ]
      };
    }

    // GRADES 6–8 (MIDDLE SCHOOL)
    if (g <= 8) {
      return {
        bandLabel: `Middle School Placement Checkup (${fmtGrade(g)})`,
        questions: [
          { subj: "math", q: "Evaluate using Order of Operations (PEMDAS): 4 + 3 × (8 − 2)", options: ["22", "42", "26", "18"], correct: 0 },
          { subj: "math", q: "Solve for x:  3x + 7 = 28", options: ["x = 7", "x = 9", "x = 11", "x = 6"], correct: 0 },
          { subj: "math", q: "A jacket costs $60 and is 25% OFF. What is the sale price?", options: ["$45", "$35", "$48", "$15"], correct: 0 },
          { subj: "math", q: g === 8 ? "In a right triangle with legs a = 6 and b = 8, what is hypotenuse c? (a² + b² = c²)" : "Compute with integers: −9 + 14 − 3 = ?", options: g === 8 ? ["10", "14", "12", "7"] : ["2", "−2", "8", "−6"], correct: 0 },
          { subj: "ela", q: "What is the primary purpose of a THESIS STATEMENT in an analytical essay?", options: ["To state the essay's central, arguable claim and roadmap for supporting evidence", "To list every quote in the book", "To ask a casual question without an answer", "To summarize only the conclusion"], correct: 0 },
          { subj: "ela", q: "Which sentence is written in ACTIVE voice (clear, direct subject performing the action)?", options: ["The robotics team engineered a solar-powered rover.", "A solar-powered rover was engineered by the robotics team.", "The rover was being tested by them.", "Mistakes were made during the trial."], correct: 0 },
          { subj: "ela", q: "In persuasive writing, which appeal relies on credible data, logical reasoning, and verifiable facts?", options: ["Logos", "Pathos", "Hyperbole", "Alliteration"], correct: 0 },
          { subj: "ela", q: "Choose the sentence with correct punctuation:", options: ["Although the experiment took three weeks, the students verified every measurement.", "Although the experiment took three weeks the students verified.", "Although, the experiment took three weeks, the students verified.", "The students verified every measurement; although it took three weeks."], correct: 0 }
        ]
      };
    }

    // GRADES 9–12 (HIGH SCHOOL)
    return {
      bandLabel: `High School Collegiate Placement Checkup (${fmtGrade(g)})`,
      questions: [
        { subj: "math", q: "What is the slope of the line passing through points (2, 5) and (6, 17)?", options: ["3", "4", "1/3", "12"], correct: 0 },
        { subj: "math", q: "Factor completely:  x² − 5x + 6", options: ["(x − 2)(x − 3)", "(x + 2)(x + 3)", "(x − 1)(x − 6)", "(x − 5)(x + 1)"], correct: 0 },
        { subj: "math", q: "If f(x) = 2x² − 3x + 1, what is f(4)?", options: ["21", "19", "29", "13"], correct: 0 },
        { subj: "math", q: "In a right triangle, sin(θ) equals which ratio?", options: ["Opposite / Hypotenuse", "Adjacent / Hypotenuse", "Opposite / Adjacent", "Hypotenuse / Opposite"], correct: 0 },
        { subj: "ela", q: "When an author anticipates an opposing viewpoint and systematically refutes it with evidence, that paragraph is called a:", options: ["Counterargument & Rebuttal", "Anecdote", "Allegory", "Denouement"], correct: 0 },
        { subj: "ela", q: "Which rhetorical device repeats the same grammatical structure across successive clauses for emphasis (e.g., 'government of the people, by the people, for the people')?", options: ["Parallelism", "Oxymoron", "Onomatopoeia", "Euphemism"], correct: 0 },
        { subj: "ela", q: "Choose the sentence with zero comma-splice or modifier errors:", options: ["Reviewing the lab notebook carefully, the researcher caught a calibration error before publication.", "Reviewing the lab notebook carefully, a calibration error was caught.", "The researcher reviewed the notebook, she caught the error.", "The researcher reviewing the notebook, and caught the error."], correct: 0 },
        { subj: "ela", q: "Why are primary historical sources paired with corroborating secondary scholarship in collegiate essays?", options: ["Primary texts supply direct eyewitness evidence while secondary scholarship contextualizes broader causation", "Secondary sources replace original documents entirely", "Primary sources never require analysis", "To increase page length without adding evidence"], correct: 0 }
      ]
    };
  }

  function shuffleQ(qObj, seed) {
    const correctText = qObj.options[qObj.correct || 0];
    const arr = qObj.options.map((opt, idx) => ({
      opt,
      rank: ((idx + 1) * 37 + seed * 19) % 97
    }));
    arr.sort((a, b) => a.rank - b.rank);
    const newOpts = arr.map((x) => x.opt);
    return { ...qObj, options: newOpts, correct: Math.max(0, newOpts.indexOf(correctText)) };
  }

  let wizardState = {
    step: 1,
    targetStudentId: "__new__",
    newChildName: "",
    selectedGrade: 4,
    questions: [],
    answers: {},
    result: null
  };

  function getCoursesForGrade(gradeNum) {
    const dataRef = typeof window.getAcademyCoursesList === "function"
      ? window.getAcademyCoursesList()
      : (window.INITIAL_ACADEMY_DATA && window.INITIAL_ACADEMY_DATA.courses) || [];
    const g = Number(gradeNum);
    const core = dataRef.filter((c) => Array.isArray(c.gradeLevels) && c.gradeLevels.length === 1 && c.gradeLevels[0] === g);
    const electives = dataRef.filter((c) => Array.isArray(c.gradeLevels) && c.gradeLevels.length > 1 && c.gradeLevels.includes(g));
    return { core, electives };
  }

  function renderWizard() {
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBodyContent");
    const backdrop = document.getElementById("appModalBackdrop");
    if (!modalTitle || !modalBody || !backdrop) return;

    const students = typeof window.getAcademyStudentList === "function" ? window.getAcademyStudentList() : [];

    // STEP 1: SELECT CHILD & ENTERING GRADE
    if (wizardState.step === 1) {
      modalTitle.textContent = "🧭 Interactive Pre-K–12 Placement Diagnostic Advisor";
      modalBody.innerHTML = `
        <div class="quiz-q-card" style="background:linear-gradient(135deg,#07101F,#162E52); color:#FFFFFF; border:2px solid var(--gold-500); margin-bottom:1rem;">
          <span class="badge badge-gold">STEP 1 OF 3 · PERSONALIZED SKILL CHECKUP (PRE-K–12)</span>
          <h3 style="color:#FFFFFF; margin:0.3rem 0 0.2rem;">Find Your Child's Exact Starting Grade &amp; Academic Pace</h3>
          <p style="font-size:0.86rem; color:#E2E8F0; margin:0;">
            Pick your child's current grade below, take a quick <strong>8-question Math &amp; Reading checkup</strong> together (takes ~3–5 minutes), and receive instant placement feedback—then enroll with one click and save the report straight to your Supabase Cloud vault!
          </p>
        </div>

        <form id="placementStep1Form">
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:0.8rem; margin-bottom:0.9rem;">
            <div class="form-group">
              <label for="placeStudentSelect">1. Which Child Is Taking This Checkup?</label>
              <select id="placeStudentSelect" class="select-control">
                ${students
                  .map((s) => `<option value="${s.id}" ${wizardState.targetStudentId === s.id ? "selected" : ""}>${s.name} (Currently ${fmtGrade(s.grade)})</option>`)
                  .join("")}
                <option value="__new__" ${wizardState.targetStudentId === "__new__" || students.length === 0 ? "selected" : ""}>+ Create New Child Profile From Results</option>
              </select>
            </div>
            <div class="form-group" id="placeNewNameWrap" style="${wizardState.targetStudentId !== "__new__" && students.length > 0 ? "display:none;" : ""}">
              <label for="placeNewChildName">Child's Name</label>
              <input type="text" id="placeNewChildName" class="input-control" value="${(wizardState.newChildName || "").replace(/"/g, "&quot;")}" placeholder="e.g., Jordan Miller" />
            </div>
            <div class="form-group">
              <label for="placeGradeSelect">2. Grade Level to Test (Pre-K–12)</label>
              <select id="placeGradeSelect" class="select-control">
                ${[-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                  .map((g) => `<option value="${g}" ${Number(wizardState.selectedGrade) === g ? "selected" : ""}>${fmtGrade(g)}</option>`)
                  .join("")}
              </select>
            </div>
          </div>

          <div class="quiz-q-card" style="background:var(--bg-ivory); margin-bottom:1rem;">
            <strong style="color:var(--navy-900);">What This 8-Question Checkup Evaluates:</strong>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:0.5rem; margin-top:0.4rem; font-size:0.84rem; color:var(--text-secondary);">
              <div>🔢 <strong>4 Mathematics Items:</strong> Number sense, operations, fractions/algebra readiness</div>
              <div>📖 <strong>4 Reading &amp; ELA Items:</strong> Phonics/vocabulary, comprehension, grammar &amp; reasoning</div>
            </div>
          </div>

          <div style="display:flex; justify-content:flex-end; gap:0.6rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('modalCloseBtn')?.click()">Cancel</button>
            <button type="submit" class="btn btn-primary">Start 8-Question Placement Checkup →</button>
          </div>
        </form>
      `;
      backdrop.classList.remove("hidden");
      return;
    }

    // STEP 2: INTERACTIVE 8-QUESTION QUIZ
    if (wizardState.step === 2) {
      const bank = getDiagnosticBank(wizardState.selectedGrade);
      modalTitle.textContent = `🧭 ${bank.bandLabel}`;
      modalBody.innerHTML = `
        <div class="quiz-q-card" style="background:#F4FAF7; border:1.5px solid var(--emerald-600); margin-bottom:0.9rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
          <div>
            <span class="badge badge-emerald">STEP 2 OF 3 · ${fmtGrade(wizardState.selectedGrade).toUpperCase()} CHECKUP</span>
            <div style="font-size:0.86rem; color:var(--text-secondary); margin-top:0.25rem;">
              ${wizardState.selectedGrade <= 0 ? "Read each question aloud together—no rush! Tap the best answer for all 8 items." : "Answer all 8 questions independently (4 Math + 4 Reading/ELA) for the most accurate recommendation."}
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="placeBackToStep1Btn">← Change Grade</button>
        </div>

        <form id="placementQuizForm">
          <div style="display:flex; flex-direction:column; gap:0.75rem; max-height:430px; overflow-y:auto; padding-right:0.25rem; margin-bottom:1rem;">
            ${wizardState.questions
              .map(
                (q, idx) => `
              <div class="quiz-q-card" style="background:#FFFFFF; margin:0; border:1px solid var(--border-subtle);">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; margin-bottom:0.35rem;">
                  <span class="badge ${q.subj === "math" ? "badge-navy" : "badge-gold"}">${q.subj === "math" ? "🔢 MATH" : "📖 READING & ELA"} · Q${idx + 1} OF 8</span>
                </div>
                <div style="font-weight:700; color:var(--navy-900); margin-bottom:0.5rem; font-size:0.94rem;">${idx + 1}. ${q.q}</div>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap:0.4rem;">
                  ${q.options
                    .map(
                      (opt, oIdx) => `
                    <label style="display:flex; align-items:center; gap:0.45rem; padding:0.48rem 0.65rem; border:1px solid var(--border-subtle); border-radius:8px; background:var(--bg-ivory); cursor:pointer; font-size:0.86rem;">
                      <input type="radio" name="pq_${idx}" value="${oIdx}" required />
                      <span>${opt}</span>
                    </label>
                  `
                    )
                    .join("")}
                </div>
              </div>
            `
              )
              .join("")}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.6rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="placeBackToStep1Btn2">← Back</button>
            <button type="submit" class="btn btn-emerald">Score Placement &amp; View Recommendations →</button>
          </div>
        </form>
      `;
      backdrop.classList.remove("hidden");
      return;
    }

    // STEP 3: PERSONALIZED PLACEMENT REPORT & 1-CLICK ENROLLMENT
    if (wizardState.step === 3 && wizardState.result) {
      const r = wizardState.result;
      const recGrade = r.recommendedGrade;
      const { core, electives } = getCoursesForGrade(recGrade);
      const accelMathCourse = r.canAccelerateMath && r.acceleratedMathCourse ? r.acceleratedMathCourse : null;

      modalTitle.textContent = "🎓 Official Christ Infinity Placement Recommendation";
      modalBody.innerHTML = `
        <div class="quiz-q-card" style="background:linear-gradient(135deg,#07101F,#162E52); color:#FFFFFF; border:2px solid var(--gold-500); margin-bottom:0.95rem;">
          <span class="badge badge-gold">STEP 3 OF 3 · PLACEMENT DIAGNOSTIC REPORT</span>
          <h3 style="color:#FFFFFF; margin:0.3rem 0 0.25rem;">${r.headline}</h3>
          <p style="font-size:0.86rem; color:#E2E8F0; margin:0;">${r.summary}</p>
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:0.65rem; margin-bottom:0.95rem;">
          <div class="quiz-q-card" style="text-align:center; background:#F4FAF7; border-color:var(--emerald-600); margin:0;">
            <span class="mono-label">OVERALL SCORE</span>
            <div style="font-size:1.55rem; font-weight:800; color:var(--emerald-700);">${r.totalPct}%</div>
            <div style="font-size:0.78rem; color:var(--text-secondary);">${r.totalCorrect} / 8 Correct</div>
          </div>
          <div class="quiz-q-card" style="text-align:center; background:#EFF6FF; border-color:#3B82F6; margin:0;">
            <span class="mono-label">MATH READINESS</span>
            <div style="font-size:1.55rem; font-weight:800; color:#1D4ED8;">${r.mathPct}%</div>
            <div style="font-size:0.78rem; color:var(--text-secondary);">${r.mathCorrect} / 4 Correct</div>
          </div>
          <div class="quiz-q-card" style="text-align:center; background:#FFFBEB; border-color:var(--gold-500); margin:0;">
            <span class="mono-label">READING &amp; ELA</span>
            <div style="font-size:1.55rem; font-weight:800; color:#B45309;">${r.elaPct}%</div>
            <div style="font-size:0.78rem; color:var(--text-secondary);">${r.elaCorrect} / 4 Correct</div>
          </div>
        </div>

        <form id="placementApplyForm">
          <div class="quiz-q-card" style="background:var(--bg-ivory); margin-bottom:0.9rem;">
            <span class="mono-label" style="color:var(--navy-900); display:block; margin-bottom:0.45rem;">RECOMMENDED ENROLLMENT PLAN (${fmtGrade(recGrade).toUpperCase()})</span>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:0.65rem; margin-bottom:0.65rem;">
              <div class="form-group" style="margin:0;">
                <label for="placeFinalGrade">Final Starting Grade</label>
                <select id="placeFinalGrade" class="select-control">
                  ${[-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                    .map((g) => `<option value="${g}" ${g === recGrade ? "selected" : ""}>${fmtGrade(g)}${g === recGrade ? " ★ Recommended" : ""}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="form-group" style="margin:0;">
                <label for="placeFinalTrack">Recommended Academic Track</label>
                <select id="placeFinalTrack" class="select-control">
                  <option value="Standard / College-Prep (4.0)" ${r.recommendedTrack.includes("Standard") ? "selected" : ""}>Standard / College-Prep (4.0)</option>
                  <option value="Honors Classical & STEM (4.5)" ${r.recommendedTrack.includes("Honors") ? "selected" : ""}>Honors Classical &amp; STEM (4.5)</option>
                  <option value="AP / Dual-Credit & Career Fast-Track (5.0)" ${r.recommendedTrack.includes("AP") ? "selected" : ""}>AP / Dual-Credit &amp; Career Fast-Track (5.0)</option>
                </select>
              </div>
            </div>
            ${
              accelMathCourse
                ? `<label style="display:flex; align-items:center; gap:0.5rem; padding:0.55rem 0.7rem; background:#FFFDF6; border:1px solid var(--gold-500); border-radius:8px; margin-bottom:0.55rem; cursor:pointer; font-size:0.84rem;">
                     <input type="checkbox" id="placeAccelMathToggle" checked />
                     <span><strong>⚡ Accelerate Math +1 Grade:</strong> Scored ${r.mathPct}% in Math! Enroll in <strong>${accelMathCourse.code}: ${accelMathCourse.title}</strong>.</span>
                   </label>`
                : ""
            }
            <div style="font-size:0.83rem; color:var(--text-secondary);">
              <strong>Core Courses Included (${core.length}):</strong> ${core.map((c) => `${c.code}`).join(" · ") || "Grade Core Package"}
              ${electives.length > 0 ? `<br/><strong>Available Electives (${electives.length}):</strong> You can add Coding, Art, Music, ASL, Spanish, or Life Skills anytime in Parent Portal.` : ""}
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.55rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="placeRetakeBtn">↺ Retake / Try Another Grade</button>
            <button type="submit" class="btn btn-emerald">✓ Apply Placement, Save Report &amp; Sync to Cloud</button>
          </div>
        </form>
      `;
      backdrop.classList.remove("hidden");
    }
  }

  window.openAcademyPlacementAdvisor = function () {
    const students = typeof window.getAcademyStudentList === "function" ? window.getAcademyStudentList() : [];
    const active = typeof window.getAcademyActiveStudent === "function" ? window.getAcademyActiveStudent() : null;
    wizardState = {
      step: 1,
      targetStudentId: active ? active.id : (students[0] ? students[0].id : "__new__"),
      newChildName: "",
      selectedGrade: active && active.grade !== undefined ? Number(active.grade) : 4,
      questions: [],
      answers: {},
      result: null
    };
    renderWizard();
  };

  document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "placeStudentSelect") {
      wizardState.targetStudentId = e.target.value;
      const wrap = document.getElementById("placeNewNameWrap");
      if (wrap) wrap.style.display = e.target.value === "__new__" ? "" : "none";
      const students = typeof window.getAcademyStudentList === "function" ? window.getAcademyStudentList() : [];
      const found = students.find((s) => s.id === e.target.value);
      if (found && found.grade !== undefined) {
        wizardState.selectedGrade = Number(found.grade);
        const gSel = document.getElementById("placeGradeSelect");
        if (gSel) gSel.value = String(found.grade);
      }
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("#placeBackToStep1Btn") || e.target.closest("#placeBackToStep1Btn2") || e.target.closest("#placeRetakeBtn")) {
      wizardState.step = 1;
      renderWizard();
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target && e.target.id === "placementStep1Form") {
      e.preventDefault();
      wizardState.targetStudentId = document.getElementById("placeStudentSelect")?.value || "__new__";
      wizardState.newChildName = (document.getElementById("placeNewChildName")?.value || "").trim();
      wizardState.selectedGrade = Number(document.getElementById("placeGradeSelect")?.value ?? 4);
      if (wizardState.targetStudentId === "__new__" && !wizardState.newChildName) {
        wizardState.newChildName = "New Scholar";
      }
      const bank = getDiagnosticBank(wizardState.selectedGrade);
      const seedBase = Math.abs(wizardState.selectedGrade + 5) * 17 + (Date.now() % 53);
      wizardState.questions = bank.questions.map((q, i) => shuffleQ(q, seedBase + i * 11));
      wizardState.step = 2;
      renderWizard();
      return;
    }

    if (e.target && e.target.id === "placementQuizForm") {
      e.preventDefault();
      let mathCorrect = 0;
      let elaCorrect = 0;
      wizardState.questions.forEach((q, idx) => {
        const picked = document.querySelector(`input[name="pq_${idx}"]:checked`);
        const val = picked ? Number(picked.value) : -1;
        if (val === q.correct) {
          if (q.subj === "math") mathCorrect++;
          else elaCorrect++;
        }
      });
      const totalCorrect = mathCorrect + elaCorrect;
      const totalPct = Math.round((totalCorrect / 8) * 100);
      const mathPct = Math.round((mathCorrect / 4) * 100);
      const elaPct = Math.round((elaCorrect / 4) * 100);
      const testedGrade = Number(wizardState.selectedGrade);

      let recommendedGrade = testedGrade;
      let recommendedTrack = "Standard / College-Prep (4.0)";
      let headline = "";
      let summary = "";
      let canAccelerateMath = false;
      let acceleratedMathCourse = null;

      if (totalPct >= 88) {
        recommendedTrack = testedGrade >= 9 ? "AP / Dual-Credit & Career Fast-Track (5.0)" : "Honors Classical & STEM (4.5)";
        headline = `🌟 Strong Mastery! Ready for ${fmtGrade(testedGrade)} Honors`;
        summary = `Excellent work (${totalCorrect}/8 · ${totalPct}%)! Your scholar demonstrated strong readiness for ${fmtGrade(testedGrade)} on the ${recommendedTrack} track${mathPct === 100 && testedGrade < 12 ? "—and scored 100% in Math, qualifying for optional +1 grade Math acceleration!" : "."}`;
        if (mathPct === 100 && testedGrade < 12) {
          const nextGradeCourses = getCoursesForGrade(testedGrade + 1).core;
          acceleratedMathCourse = nextGradeCourses.find((c) => (c.code || "").toUpperCase().startsWith("MATH") || (c.department || "").toLowerCase().includes("math")) || null;
          canAccelerateMath = !!acceleratedMathCourse;
        }
      } else if (totalPct >= 63) {
        recommendedTrack = "Standard / College-Prep (4.0)";
        headline = `✅ Great On-Grade Fit for ${fmtGrade(testedGrade)}`;
        summary = `Solid performance (${totalCorrect}/8 · ${totalPct}%)! ${fmtGrade(testedGrade)} on the Standard / College-Prep track is right in your scholar's sweet spot for confident daily growth.`;
      } else {
        recommendedGrade = testedGrade > -1 ? testedGrade - 1 : -1;
        recommendedTrack = "Standard / College-Prep (4.0)";
        headline = testedGrade > -1
          ? `🧭 Foundations Builder: Consider ${fmtGrade(recommendedGrade)} Review`
          : `🧭 Gentle Pre-K Foundations Start`;
        summary = testedGrade > -1
          ? `Scored ${totalCorrect}/8 (${totalPct}%) on ${fmtGrade(testedGrade)} items. Starting with ${fmtGrade(recommendedGrade)} (or starting ${fmtGrade(testedGrade)} with extra guided review & IXL practice) will build rock-solid confidence without frustration.`
          : `Pre-K is all about joyful play and discovery—start gently at Week 1 together with plenty of read-aloud storytime!`;
      }

      wizardState.result = {
        testedGrade,
        recommendedGrade,
        recommendedTrack,
        mathCorrect,
        elaCorrect,
        totalCorrect,
        mathPct,
        elaPct,
        totalPct,
        headline,
        summary,
        canAccelerateMath,
        acceleratedMathCourse
      };
      wizardState.step = 3;
      renderWizard();
      return;
    }

    if (e.target && e.target.id === "placementApplyForm") {
      e.preventDefault();
      const finalGrade = Number(document.getElementById("placeFinalGrade")?.value ?? wizardState.result.recommendedGrade);
      const finalTrack = document.getElementById("placeFinalTrack")?.value || wizardState.result.recommendedTrack;
      const accelMath = !!document.getElementById("placeAccelMathToggle")?.checked;

      if (typeof window.applyAcademyPlacementResult === "function") {
        window.applyAcademyPlacementResult({
          targetStudentId: wizardState.targetStudentId,
          newChildName: wizardState.newChildName,
          finalGrade,
          finalTrack,
          accelMathCourseId: accelMath && wizardState.result.acceleratedMathCourse ? wizardState.result.acceleratedMathCourse.id : null,
          report: wizardState.result
        });
      }
    }
  });
})();
