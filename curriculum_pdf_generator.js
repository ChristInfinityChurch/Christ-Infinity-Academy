// Christ Infinity Academy — Official Branded 36-Week (180-Day) Curriculum, Daily Goals & State Standards PDF Generator
// Dynamically builds prestigious, full-color Christ Infinity Griffins PDF & CSV Scope/Standards Tables for EVERY Grade (K–12) & Every Course/Elective!

(function () {
  function gradeLabel(g) {
    const n = Number(g);
    if (n === -1) return "Pre-K (Ages 3–5)";
    return n === 0 ? "Kindergarten (Grade K)" : `Grade ${n}`;
  }

  function divisionLabel(g) {
    const n = Number(g);
    if (n === -1) return "Little Griffins Early Childhood (Pre-K)";
    if (n <= 2) return "Griffin Early Explorers (Grades K–2)";
    if (n <= 5) return "Upper Elementary Mastery (Grades 3–5)";
    if (n <= 8) return "Middle School Logic & STEM (Grades 6–8)";
    return "High School Collegiate Honors & Careers (Grades 9–12)";
  }

  // ==================== AUTHENTIC PRE-K–12 STATE & NATIONAL STANDARDS MAPPER ====================
  function resolveStandardForTopic(course, gradeNum, weekNum, cleanTopic) {
    const g = Number.isFinite(Number(gradeNum)) ? Number(gradeNum) : 4;
    const gCode = g === -1 ? "PK" : g === 0 ? "K" : String(g);
    const dept = (course.department || "").toLowerCase();
    const code = (course.code || "").toUpperCase();
    const t = String(cleanTopic || "").toLowerCase();

    // PRE-K EARLY LEARNING STANDARDS (Head Start ELOF / State Pre-K Foundations)
    if (g === -1) {
      if (dept.includes("math") || code.startsWith("MATH")) return { code: "PK.MATH.ELOF", desc: "Early Childhood Counting (1–10), Sorting, Colors, 2D Shapes & Simple Patterns." };
      if (dept.includes("literature") || code.startsWith("LIT")) return { code: "PK.ELA.ELOF", desc: "Early Literacy: Alphabet Recognition (A–Z), Letter Sounds, Rhyming & Read-Aloud Comprehension." };
      if (dept.includes("science") || code.startsWith("SCI")) return { code: "PK.SCI.ELOF", desc: "Early Scientific Inquiry: Five Senses, Nature Observation, Animals, Seasons & Simple Play Labs." };
      if (dept.includes("theology") || code.startsWith("THEO")) return { code: "CIA.THEO.PK", desc: "Pre-K Biblical Foundations: God as Creator, Jesus's Love, Simple Prayers & Joyful Songs." };
      if (dept.includes("history") || code.startsWith("HIST")) return { code: "PK.SS.ELOF", desc: "Early Social Foundations: Family, Kindness, Manners, Safety & Community Helpers." };
      return { code: "PK.EXPLORE", desc: "Pre-K Creative Arts, Movement, Music, Sign Language & Practical Life Readiness." };
    }

    // MATHEMATICS (CCSS-M / NC Standard Course of Study)
    if (dept.includes("math") || code.startsWith("MATH")) {
      if (g === 0) {
        if (/count|number|100|teen|skip/.test(t)) return { code: "K.CC.A–B", desc: "Know number names, count sequence, and count to tell the number of objects (1–100)." };
        if (/compar|more|fewer|equal/.test(t)) return { code: "K.CC.C.6–7", desc: "Compare groups and written numerals using greater than, less than, or equal." };
        if (/add|subtr|making 5|making 10|bond/.test(t)) return { code: "K.OA.A.1–5", desc: "Understand addition as putting together and subtraction as taking apart within 10." };
        if (/shape|2d|3d|circle|triangle|cube|position/.test(t)) return { code: "K.G.A–B", desc: "Identify, describe, and compare 2D flat and 3D solid geometric shapes." };
        return { code: "K.MD.A–B", desc: "Describe, compare, and classify measurable attributes (length, weight, coins, time)." };
      }
      if (g <= 5) {
        if (/fraction|mixed|equivalent|unit fraction|numerator|denominator/.test(t)) {
          return { code: `${gCode}.NF.A–B`, desc: `Develop deep Grade ${gCode} fraction equivalence, ordering, and operations mastery.` };
        }
        if (/decimal|tenth|hundredth|thousandth/.test(t)) {
          return { code: `${gCode}.NF.C / ${gCode}.NBT.A`, desc: `Connect decimal notation to base-ten fractions and perform decimal operations.` };
        }
        if (/place value|round|multi-digit|regroup|base ten|power of 10|long division/.test(t)) {
          return { code: `${gCode}.NBT.A–B`, desc: `Generalize Grade ${gCode} base-ten place value and execute multi-digit arithmetic fluently.` };
        }
        if (/angle|symmetry|polygon|triangle|quadrilateral|line|parallel|coordinate|shape/.test(t)) {
          return { code: `${gCode}.G.A`, desc: `Classify geometric figures, lines, angles, symmetry, and coordinate patterns.` };
        }
        if (/area|perimeter|volume|time|coin|money|measure|metric|customary|graph|plot/.test(t)) {
          return { code: `${gCode}.MD.A–C`, desc: `Solve real-world measurement, time, money, area/perimeter/volume, and data problems.` };
        }
        return { code: `${gCode}.OA.A–C`, desc: `Represent and solve multi-step operational problems, factors/multiples, and algebraic patterns.` };
      }
      if (g <= 8) {
        if (/ratio|rate|percent|proportion/.test(t)) return { code: `${gCode}.RP.A`, desc: `Analyze proportional relationships, unit rates, and real-world percent problems.` };
        if (/integer|rational|number|gcf|lcm|exponent|scientific/.test(t)) return { code: `${gCode}.NS.A`, desc: `Apply and extend operations with rational numbers, factors, and exponents.` };
        if (/equation|expression|inequal|pemdas|linear|slope|function|system/.test(t)) return { code: `${gCode}.EE / ${gCode}.F`, desc: `Model and solve linear expressions, equations, inequalities, and functions.` };
        if (/stat|mean|median|probab|data/.test(t)) return { code: `${gCode}.SP.A–B`, desc: `Develop statistical variability reasoning, sampling, and probability models.` };
        return { code: `${gCode}.G.A–B`, desc: `Solve geometric problems involving area, volume, angles, and the Pythagorean Theorem.` };
      }
      if (/geometr|triangle|circle|proof|trig/.test(t) || code.includes("GEO")) return { code: "HS.G-CO / SRT", desc: "Prove geometric theorems, similarity, circle equations, and right-triangle trigonometry." };
      if (/calculus|limit|deriv|integral/.test(t)) return { code: "AP Calc / HS.F", desc: "Analyze limits, derivatives, rates of change, and definite integrals." };
      return { code: "HS.A-REI / F-IF", desc: "Analyze linear, quadratic, polynomial, exponential, and logarithmic functions & systems." };
    }

    // READING, PHONICS & ENGLISH LANGUAGE ARTS (CCSS-ELA / NC ELA)
    if (dept.includes("literature") || code.startsWith("ELA") || code.startsWith("LIT") || code.startsWith("RHET")) {
      if (g <= 2 && /letter|sound|phonics|blend|digraph|vowel|rhyme|syllable|sight|silent e/.test(t)) {
        return { code: `RF.${gCode}.2–4`, desc: `Demonstrate Grade ${gCode} phonological awareness, phonics decoding, and fluent reading.` };
      }
      if (/informational|nonfiction|main idea|text feature|text structure|firsthand|article|claim|research/.test(t)) {
        return { code: `RI.${gCode}.1–9`, desc: `Analyze informational texts, main ideas, text structures, and credible evidence.` };
      }
      if (/writ|essay|paragraph|narrative|opinion|persuasive|edit|revise|speech|debate/.test(t)) {
        return { code: `W.${gCode}.1–5`, desc: `Compose structured narrative, informative, and argumentative pieces using the writing process.` };
      }
      if (/grammar|noun|verb|adjective|adverb|punctuation|comma|dialogue|root|prefix|suffix|homophone|pronoun/.test(t)) {
        return { code: `L.${gCode}.1–6`, desc: `Command standard English grammar, conventions, Greek/Latin roots, and academic vocabulary.` };
      }
      return { code: `RL.${gCode}.1–9`, desc: `Cite text evidence to analyze story elements, theme, point of view, and classic literature.` };
    }

    // SCIENCE (NGSS & State Science Standards)
    if (dept.includes("science") || code.startsWith("SCI")) {
      if (/force|motion|newton|speed|gravity|friction|magnet|electric|circuit|energy|wave|light|sound|heat/.test(t)) {
        return { code: g <= 5 ? `${gCode}-PS2 / PS3` : g <= 8 ? `MS-PS2 / PS3` : `HS-PS2 / PS3`, desc: "Investigate physical forces, motion, energy transfer, electricity, magnetism, and waves." };
      }
      if (/matter|solid|liquid|gas|chemical|physical change|mass|atom|periodic|bond/.test(t)) {
        return { code: g <= 5 ? `${gCode}-PS1` : g <= 8 ? `MS-PS1` : `HS-PS1`, desc: "Analyze structure, properties, phase changes, and conservation of matter." };
      }
      if (/earth|weather|season|rock|fossil|erosion|volcano|space|solar|moon|star|water cycle|climate/.test(t)) {
        return { code: g <= 5 ? `${gCode}-ESS1 / ESS2` : g <= 8 ? `MS-ESS2` : `HS-ESS2`, desc: "Model Earth's surface processes, weather systems, geology, and solar-system cycles." };
      }
      if (/engineer|design|prototype|bridge|filter/.test(t)) {
        return { code: g <= 5 ? "3-5-ETS1" : "MS/HS-ETS1", desc: "Apply the engineering design cycle: define criteria, prototype, test, and optimize." };
      }
      return { code: g <= 5 ? `${gCode}-LS1 / LS2` : g <= 8 ? `MS-LS1 / LS2` : `HS-LS1 / LS2`, desc: "Examine living structures, adaptations, cells/genetics, food webs, and ecosystems." };
    }

    // HISTORY, CIVICS & ECONOMICS (NC Social Studies / C3 Framework)
    if (dept.includes("history") || code.startsWith("HIST")) {
      if (/map|globe|continent|region|geograph|equator|compass|landform/.test(t)) {
        return { code: `SS.${gCode}.G.1`, desc: "Use geographic tools, maps, and regional analysis to explain human settlement and trade." };
      }
      if (/govern|constitut|bill of right|branch|citizen|rule|law|civil right|amendment|voting|mayor|governor/.test(t)) {
        return { code: `SS.${gCode}.C&G.1`, desc: "Analyze constitutional governance, separation of powers, rule of law, and civic virtue." };
      }
      if (/econom|need|want|good|service|budget|entrepreneur|supply|demand|tax|scarcity|trade/.test(t)) {
        return { code: `SS.${gCode}.E.1`, desc: "Apply personal financial literacy, free-market supply/demand, and stewardship principles." };
      }
      return { code: `SS.${gCode}.H.1`, desc: "Evaluate historical chronology, primary sources, and cause-and-effect in U.S. & World History." };
    }

    // BIBLE / THEOLOGY
    if (dept.includes("theology") || code.startsWith("THEO")) {
      return { code: `CIA.THEO.${gCode}.Q${Math.ceil(weekNum / 9)}`, desc: "Classical Christian Scripture Literacy, Redemptive Worldview & Biblical Character Formation." };
    }

    // ELECTIVES (Coding, ASL, Spanish, Art, Music, PE, Career/Finance/Trades)
    if (code.startsWith("CS") || dept.includes("computer")) {
      return { code: g <= 2 ? "CSTA 1A-AP" : g <= 5 ? "CSTA 1B-AP" : g <= 8 ? "CSTA 2-AP" : "CSTA 3A-CS/NI", desc: "Computational thinking, algorithms, variables, loops, conditionals, debugging & digital safety." };
    }
    if (code.startsWith("ASL") || code.startsWith("SPAN") || dept.includes("language")) {
      return { code: "ACTFL 1.1–2.1", desc: "Interpersonal communication, interpretive fluency, cultural etiquette & world-language literacy." };
    }
    if (code.startsWith("ART") || dept.includes("art")) {
      return { code: "NCAS VA:Cr1–Pr6", desc: "Visual arts creation, elements of design, perspective, color theory & portfolio critique." };
    }
    if (code.startsWith("MUS") || dept.includes("music")) {
      return { code: "NCAS MU:Cr1–Re8", desc: "Music literacy, rhythm, melody, ear training, worship heritage & expressive performance." };
    }
    if (code.startsWith("PE")) {
      return { code: "SHAPE S1–S5", desc: "Physical fitness, motor skill competence, nutrition, personal health & lifelong wellness." };
    }
    return { code: "CTE / Jump$tart", desc: "Practical life skills, financial stewardship, career readiness & ethical entrepreneurship." };
  }

  // ==================== BUILD 180-DAY (36-WEEK × 5-DAY) SCHEDULE ROWS ====================
  function build180DayRowsForCourse(course, gradeNum) {
    const weeks = Array.isArray(course.syllabus36Weeks) ? course.syllabus36Weeks : [];
    const dayNames = ["Mon · Day 1", "Tue · Day 2", "Wed · Day 3", "Thu · Day 4", "Fri · Day 5"];
    const g = Number(gradeNum);
    const quizDaily = g === -1 ? "5Q Little Griffin Check" : g === 0 ? "5Q Daily Check" : g <= 2 ? "8Q Daily Quiz" : "12Q Daily Quiz";
    const quizFri = g === -1 ? "8Q Friday Star Check" : g === 0 ? "10Q Friday Fun Check" : g <= 2 ? "15Q Weekly Check" : "20Q Weekly Unit Test";

    const rows = [];
    for (let wIdx = 0; wIdx < 36; wIdx++) {
      const wNum = wIdx + 1;
      const qtr = Math.ceil(wNum / 9);
      const wObj = weeks[wIdx] || { weekNum: wNum, quarter: qtr, title: `Week ${wNum}: ${course.title}` };
      const cleanTopic = String(wObj.title || "").replace(/^Week\s+\d+\s*(\([^)]*\))?:\s*/i, "").trim();
      const std = resolveStandardForTopic(course, g, wNum, cleanTopic);
      const isQuarterExamWeek = wNum % 9 === 0;

      const dayGoals = [
        { focus: "Core Concept Introduction & Guided Lesson", goal: `Understand the foundational rule and vocabulary of "${cleanTopic}" through guided instruction and worked examples.`, assess: `Guided Practice + ${quizDaily} (≥85%)` },
        { focus: "Step-by-Step Strategy & Accuracy Drill", goal: `Execute multi-step methods for "${cleanTopic}" cleanly, verify answers, and avoid common errors.`, assess: `Practice Set + ${quizDaily} (≥85%)` },
        { focus: "Real-World Lab / Application & Writing", goal: `Apply "${cleanTopic}" to a real-life scenario, hands-on home activity, or written explanation.`, assess: `Written Response + ${quizDaily} (≥85%)` },
        { focus: "Cumulative Spiral Review & IXL Skill Prep", goal: `Connect "${cleanTopic}" to prior units, strengthen weak spots, and practice fluency on IXL.`, assess: `Spiral Check + ${quizDaily} (≥85%)` },
        { focus: isQuarterExamWeek ? `Quarter ${qtr} Summative Review & Mastery Exam` : "Weekly Mastery Synthesis & Unit Test", goal: isQuarterExamWeek ? `Demonstrate cumulative Quarter ${qtr} mastery across Weeks ${wNum - 8}–${wNum} ("${cleanTopic}").` : `Demonstrate ≥85% independent mastery of "${cleanTopic}" to unlock Week ${Math.min(36, wNum + 1)}.`, assess: isQuarterExamWeek ? `Q${qtr} Proctored Exam + ${quizFri}` : `${quizFri} (≥85% Gate)` }
      ];

      for (let dIdx = 0; dIdx < 5; dIdx++) {
        const dayOfYear = wIdx * 5 + dIdx + 1;
        rows.push({
          dayOfYear,
          quarter: qtr,
          weekNum: wNum,
          dayLabel: dayNames[dIdx],
          courseCode: course.code,
          courseTitle: course.title,
          topic: cleanTopic,
          dailyFocus: dayGoals[dIdx].focus,
          goal: dayGoals[dIdx].goal,
          standardCode: std.code,
          standardDesc: std.desc,
          assessment: dayGoals[dIdx].assess,
          isFriday: dIdx === 4,
          isQuarterExam: isQuarterExamWeek && dIdx === 4
        });
      }
    }
    return rows;
  }

  function getCoursesForGrade(gradeNum) {
    const dataRef = typeof INITIAL_ACADEMY_DATA !== "undefined" ? INITIAL_ACADEMY_DATA : window.INITIAL_ACADEMY_DATA;
    const all = (dataRef && Array.isArray(dataRef.courses)) ? dataRef.courses : [];
    const g = Number(gradeNum);
    const matched = all.filter((c) => Array.isArray(c.gradeLevels) && c.gradeLevels.includes(g));
    // Sort: grade-specific core courses first, multi-grade electives second
    matched.sort((a, b) => {
      const aCore = a.gradeLevels.length === 1 ? 0 : 1;
      const bCore = b.gradeLevels.length === 1 ? 0 : 1;
      if (aCore !== bCore) return aCore - bCore;
      return String(a.code).localeCompare(String(b.code));
    });
    return matched;
  }

  // ==================== GENERATE PRESTIGIOUS BRANDED PRINT / SAVE-AS-PDF WINDOW ====================
  function openBrandedPrintablePdf(gradeNum, courseIdOrAll, studentName) {
    const g = Number(gradeNum);
    const gradeCourses = getCoursesForGrade(g);
    const selectedCourses = courseIdOrAll === "ALL"
      ? gradeCourses
      : gradeCourses.filter((c) => c.id === courseIdOrAll);

    if (selectedCourses.length === 0) return;

    const isMaster = courseIdOrAll === "ALL";
    const docTitle = isMaster
      ? `Christ Infinity Academy — ${gradeLabel(g)} Complete 36-Week Curriculum & Standards Blueprint`
      : `Christ Infinity Academy — ${gradeLabel(g)} · ${selectedCourses[0].code} 180-Day Curriculum Blueprint`;

    // Resolve absolute logo URL so the Griffins Crest renders cleanly inside the popup print window!
    const crestUrl = new URL("griffin_mascot.jpg", window.location.href).href;
    const todayStr = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

    const courseSectionsHtml = selectedCourses
      .map((course, cIdx) => {
        const rows = build180DayRowsForCourse(course, g);
        const isElective = course.gradeLevels.length > 1;
        let lastQtr = 0;

        const tbodyHtml = rows
          .map((r) => {
            let qBanner = "";
            if (r.quarter !== lastQtr) {
              lastQtr = r.quarter;
              const startD = (r.quarter - 1) * 45 + 1;
              const endD = r.quarter * 45;
              const startW = (r.quarter - 1) * 9 + 1;
              const endW = r.quarter * 9;
              qBanner = `
                <tr class="qtr-divider-row">
                  <td colspan="6">
                    ✦ QUARTER ${r.quarter} &nbsp;·&nbsp; WEEKS ${startW}–${endW} &nbsp;·&nbsp; INSTRUCTIONAL DAYS ${startD}–${endD} &nbsp;(${course.code})
                  </td>
                </tr>
              `;
            }
            return `
              ${qBanner}
              <tr class="${r.isQuarterExam ? "row-exam" : r.isFriday ? "row-friday" : ""}">
                <td class="col-day"><strong>Day ${r.dayOfYear}</strong></td>
                <td class="col-wk">W${r.weekNum}<br/><span>${r.dayLabel}</span></td>
                <td class="col-topic"><strong>${r.topic}</strong><div class="sub-focus">${r.dailyFocus}</div></td>
                <td class="col-goal">${r.goal}</td>
                <td class="col-std"><span class="std-pill">${r.standardCode}</span><div class="std-desc">${r.standardDesc}</div></td>
                <td class="col-assess">${r.assessment}</td>
              </tr>
            `;
          })
          .join("");

        return `
          <section class="course-pdf-block ${cIdx > 0 ? "page-break-before" : ""}">
            <div class="course-banner">
              <div>
                <span class="course-chip">${isElective ? "ELECTIVE COURSE" : "CORE COURSE"} · ${course.code} · ${(Number(course.credits) || 1).toFixed(1)} CREDIT</span>
                <h2>${course.title}</h2>
                <p>${course.description}</p>
              </div>
              <div class="course-meta-box">
                <div><strong>Instructor:</strong> ${course.instructor}</div>
                <div><strong>Pacing:</strong> 36 Weeks · 180 Days</div>
                <div><strong>Mastery Gate:</strong> ≥ 85%</div>
              </div>
            </div>

            <table class="cia-pdf-table">
              <thead>
                <tr>
                  <th style="width:7%;">Day #</th>
                  <th style="width:11%;">Week / Day</th>
                  <th style="width:23%;">Daily Lesson &amp; Focus</th>
                  <th style="width:25%;">Daily Learning Goal (Objective)</th>
                  <th style="width:22%;">Aligned State &amp; National Standard</th>
                  <th style="width:12%;">Assessment</th>
                </tr>
              </thead>
              <tbody>
                ${tbodyHtml}
              </tbody>
            </table>
          </section>
        `;
      })
      .join("");

    const popup = window.open("", "_blank");
    if (!popup) {
      alert("Your browser blocked the PDF tab. Click the pop-up icon in your browser address bar to allow pop-ups for christinfinityacademy.com, or click 'Download Excel / CSV Table' right next to it!");
      return;
    }

    popup.document.open();
    popup.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${docTitle}</title>
  <style>
    @page {
      size: letter landscape;
      margin: 0.45in;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
      color: #0F1E36;
      background: #F4F1EA;
      font-size: 11px;
      line-height: 1.45;
    }
    .toolbar-no-print {
      position: sticky;
      top: 0;
      z-index: 99;
      background: #0A192F;
      color: #FFFFFF;
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 3px solid #C59B27;
      box-shadow: 0 4px 16px rgba(0,0,0,0.25);
    }
    .toolbar-btn {
      background: #C59B27;
      color: #0A192F;
      border: none;
      padding: 9px 18px;
      border-radius: 8px;
      font-weight: 800;
      font-size: 13px;
      cursor: pointer;
    }
    .toolbar-btn:hover { background: #E3BD4B; }
    .sheet {
      max-width: 1180px;
      margin: 18px auto 32px;
      background: #FFFFFF;
      border: 2px solid #C59B27;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 34px rgba(10, 25, 47, 0.14);
    }
    .official-header {
      background: linear-gradient(135deg, #0A192F 0%, #162E52 100%);
      color: #FFFFFF;
      padding: 20px 26px;
      border-bottom: 4px solid #C59B27;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 18px;
    }
    .brand-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .crest-frame {
      width: 68px;
      height: 68px;
      border-radius: 12px;
      border: 2.5px solid #C59B27;
      overflow: hidden;
      background: #FAF8F5;
      flex-shrink: 0;
    }
    .crest-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .eyebrow {
      font-size: 9.5px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #F4D57A;
      font-weight: 700;
    }
    .official-header h1 {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 23px;
      margin: 2px 0 3px;
      letter-spacing: 0.01em;
      color: #FFFFFF;
    }
    .header-sub {
      font-size: 11px;
      color: #CBD5E1;
    }
    .seal-right {
      text-align: right;
      border-left: 1.5px solid rgba(197,155,39,0.5);
      padding-left: 16px;
      font-size: 10.5px;
      color: #E2E8F0;
    }
    .seal-tag {
      display: inline-block;
      background: rgba(197,155,39,0.22);
      border: 1px solid #C59B27;
      color: #FDE68A;
      padding: 3px 9px;
      border-radius: 999px;
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      margin-bottom: 5px;
    }
    .meta-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      background: #FAF8F5;
      border-bottom: 1.5px solid #E2D9C5;
    }
    .meta-cell {
      padding: 10px 16px;
      border-right: 1px solid #E2D9C5;
    }
    .meta-cell:last-child { border-right: none; }
    .meta-k {
      font-size: 9px;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: #9A7414;
      font-weight: 700;
    }
    .meta-v {
      font-size: 12px;
      font-weight: 700;
      color: #0A192F;
      margin-top: 2px;
    }
    .body-pad { padding: 18px 22px 26px; }
    .course-pdf-block { margin-bottom: 24px; }
    .course-banner {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 14px;
      background: linear-gradient(90deg, #FFFDF7 0%, #F4F7FC 100%);
      border: 1.5px solid #C59B27;
      border-left: 6px solid #0A192F;
      border-radius: 8px;
      padding: 12px 15px;
      margin-bottom: 10px;
    }
    .course-chip {
      display: inline-block;
      background: #0A192F;
      color: #FDE68A;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.08em;
      padding: 2px 8px;
      border-radius: 4px;
    }
    .course-banner h2 {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 16px;
      margin: 4px 0 3px;
      color: #0A192F;
    }
    .course-banner p {
      margin: 0;
      font-size: 10.5px;
      color: #475569;
      max-width: 720px;
    }
    .course-meta-box {
      background: #FFFFFF;
      border: 1px solid #CBD5E1;
      border-radius: 6px;
      padding: 7px 10px;
      font-size: 10px;
      min-width: 195px;
      line-height: 1.55;
    }
    .cia-pdf-table {
      width: 100%;
      border-collapse: collapse;
      border: 1.5px solid #0A192F;
    }
    .cia-pdf-table thead {
      display: table-header-group;
    }
    .cia-pdf-table th {
      background: #0A192F;
      color: #FDE68A;
      text-align: left;
      padding: 7px 8px;
      font-size: 9.5px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      border: 1px solid #1E3A5F;
    }
    .cia-pdf-table td {
      padding: 6px 8px;
      border: 1px solid #CBD5E1;
      vertical-align: top;
      font-size: 10px;
    }
    .cia-pdf-table tr { break-inside: avoid; }
    .cia-pdf-table tbody tr:nth-child(even) { background: #FAF8F5; }
    .row-friday td { background: #F0FDF4 !important; }
    .row-exam td { background: #FFFBEB !important; border-bottom: 2px solid #C59B27; }
    .qtr-divider-row td {
      background: #162E52 !important;
      color: #FDE68A !important;
      font-weight: 800;
      font-size: 10px;
      letter-spacing: 0.08em;
      padding: 6px 10px;
    }
    .col-day { color: #0A192F; white-space: nowrap; }
    .col-wk { white-space: nowrap; color: #334155; font-weight: 700; }
    .col-wk span { font-weight: 500; font-size: 9.2px; color: #64748B; }
    .sub-focus { font-size: 9.2px; color: #0F766E; font-weight: 600; margin-top: 2px; }
    .std-pill {
      display: inline-block;
      background: #0A192F;
      color: #FDE68A;
      font-weight: 700;
      font-size: 9px;
      padding: 1.5px 6px;
      border-radius: 4px;
      margin-bottom: 2px;
    }
    .std-desc { font-size: 9.2px; color: #334155; }
    .col-assess { font-size: 9.4px; color: #065F46; font-weight: 600; }
    .official-footer {
      margin-top: 18px;
      padding: 14px 20px;
      background: #FAF8F5;
      border-top: 2.5px solid #C59B27;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10px;
      color: #475569;
    }
    .page-break-before { page-break-before: always; break-before: page; }
    @media print {
      body { background: #FFFFFF; }
      .toolbar-no-print { display: none !important; }
      .sheet { max-width: 100%; margin: 0; border: none; border-radius: 0; box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="toolbar-no-print">
    <div>
      <strong>🏛️ Christ Infinity Academy · Official Branded PDF Ready</strong>
      <span style="margin-left:10px; font-size:12px; color:#CBD5E1;">Click "Print / Save as PDF" → choose <strong>Save as PDF</strong> (Landscape recommended, Background graphics ON).</span>
    </div>
    <button class="toolbar-btn" onclick="window.print()">🖨️ Print / Save Official Branded PDF</button>
  </div>

  <div class="sheet">
    <header class="official-header">
      <div class="brand-left">
        <div class="crest-frame">
          <img src="${crestUrl}" alt="Christ Infinity Griffins Emblem" />
        </div>
        <div>
          <div class="eyebrow">CHRIST INFINITY ACADEMY · HOME OF THE CHRIST INFINITY GRIFFINS</div>
          <h1>Official 36-Week Daily Curriculum, Goals &amp; Standards Blueprint</h1>
          <div class="header-sub">${gradeLabel(g)} &nbsp;·&nbsp; ${divisionLabel(g)} &nbsp;·&nbsp; ${isMaster ? `Complete Master Packet (${selectedCourses.length} Core &amp; Elective Courses)` : `${selectedCourses[0].code}: ${selectedCourses[0].title}`}</div>
        </div>
      </div>
      <div class="seal-right">
        <div class="seal-tag">SOLI DEO GLORIA · K–12</div>
        <div><strong>Academic Year:</strong> 2026–2027</div>
        <div><strong>Issued:</strong> ${todayStr}</div>
        <div><strong>Scope:</strong> 36 Weeks · 180 Instructional Days</div>
      </div>
    </header>

    <div class="meta-strip">
      <div class="meta-cell">
        <div class="meta-k">Scholar / Family</div>
        <div class="meta-v">${studentName || "Christ Infinity Homeschool Family"}</div>
      </div>
      <div class="meta-cell">
        <div class="meta-k">Grade Level</div>
        <div class="meta-v">${gradeLabel(g)}</div>
      </div>
      <div class="meta-cell">
        <div class="meta-k">Courses Included</div>
        <div class="meta-v">${selectedCourses.length} Course${selectedCourses.length === 1 ? "" : "s"} (${selectedCourses.length * 180} Daily Plans)</div>
      </div>
      <div class="meta-cell">
        <div class="meta-k">Standards &amp; Benchmarks</div>
        <div class="meta-v">State EOG/EOC · CCSS · NGSS · CSTA</div>
      </div>
    </div>

    <div class="body-pad">
      ${courseSectionsHtml}
    </div>

    <footer class="official-footer">
      <div><strong>Christ Infinity Academy ("Home of the Christ Infinity Griffins")</strong> · Classical Christian, STEM &amp; Career K–12 Homeschool Platform</div>
      <div><strong>Verified 180-Day State Portfolio Documentation</strong> · Soli Deo Gloria · Est. MMXXVI</div>
    </footer>
  </div>
</body>
</html>`);
    popup.document.close();
  }

  // ==================== CSV / EXCEL DOWNLOAD FOR ANY GRADE OR COURSE ====================
  function downloadCurriculumCsv(gradeNum, courseIdOrAll) {
    const g = Number(gradeNum);
    const gradeCourses = getCoursesForGrade(g);
    const selectedCourses = courseIdOrAll === "ALL"
      ? gradeCourses
      : gradeCourses.filter((c) => c.id === courseIdOrAll);
    if (selectedCourses.length === 0) return;

    const esc = (v) => `"${String(v || "").replace(/"/g, '""')}"`;
    const lines = [
      ["Grade", "Course Code", "Course Title", "Quarter", "Week", "Day # (1-180)", "Day of Week", "Lesson Topic", "Daily Instructional Focus", "Daily Learning Goal (Objective)", "Aligned Standard Code", "Standard Description", "Daily Assessment"].map(esc).join(",")
    ];

    selectedCourses.forEach((course) => {
      build180DayRowsForCourse(course, g).forEach((r) => {
        lines.push([
          gradeLabel(g),
          r.courseCode,
          r.courseTitle,
          `Quarter ${r.quarter}`,
          `Week ${r.weekNum}`,
          `Day ${r.dayOfYear}`,
          r.dayLabel,
          r.topic,
          r.dailyFocus,
          r.goal,
          r.standardCode,
          r.standardDesc,
          r.assessment
        ].map(esc).join(","));
      });
    });

    const blob = new Blob([lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const slug = courseIdOrAll === "ALL" ? `grade_${g === -1 ? "PreK" : g === 0 ? "K" : g}_all_courses` : selectedCourses[0].code.toLowerCase();
    a.download = `Christ_Infinity_Academy_${slug}_180_Day_Standards.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  // ==================== INTERACTIVE MODAL UI (BRANDED PREVIEW + 1-CLICK PDF/CSV) ====================
  window.openCurriculumPdfCenter = function (gradeOverride, courseIdOverride) {
    const stu = typeof window.getAcademyActiveStudent === "function" ? window.getAcademyActiveStudent() : null;
    const g = gradeOverride !== undefined && gradeOverride !== null ? Number(gradeOverride) : (stu ? Number(stu.grade) : 4);
    const gradeCourses = getCoursesForGrade(g);
    const selectedCourseId = courseIdOverride || (gradeCourses[0] ? gradeCourses[0].id : "ALL");
    const previewCourse = selectedCourseId === "ALL" ? gradeCourses[0] : (gradeCourses.find((c) => c.id === selectedCourseId) || gradeCourses[0]);
    const previewRows = previewCourse ? build180DayRowsForCourse(previewCourse, g) : [];

    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBodyContent");
    const backdrop = document.getElementById("appModalBackdrop");
    if (!modalTitle || !modalBody || !backdrop) return;

    modalTitle.textContent = "📄 Official Branded 36-Week (180-Day) Curriculum & Standards PDF Center";
    modalBody.innerHTML = `
      <div class="quiz-q-card" style="background:linear-gradient(135deg,#0A192F 0%,#162E52 100%); color:#FFFFFF; border:2px solid var(--gold-500); margin-bottom:0.95rem;">
        <div style="display:flex; align-items:center; gap:0.85rem; flex-wrap:wrap;">
          <img src="griffin_mascot.jpg" alt="Christ Infinity Griffins" style="width:54px; height:54px; border-radius:10px; border:2px solid var(--gold-400); object-fit:cover; flex-shrink:0;" />
          <div style="flex:1; min-width:220px;">
            <span class="badge badge-gold">BRANDED CHRIST INFINITY GRIFFINS PDF · ALL 14 GRADES (PRE-K–12)</span>
            <h3 style="color:#FFFFFF; margin:0.25rem 0 0.2rem; font-size:1.2rem;">Generate Complete 36-Week / 180-Day Daily Goals &amp; Standards Tables</h3>
            <p style="font-size:0.84rem; color:#E2E8F0; margin:0;">
              Pick any grade (Pre-K through Grade 12) and any single course—or the entire grade's core + elective master packet—to generate a full-color, Christ Infinity branded PDF showing <strong>Day 1 through Day 180</strong>, daily learning goals, and aligned state/national standards!
            </p>
          </div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:0.75rem; margin-bottom:0.9rem;">
        <div class="form-group">
          <label class="mono-label" for="pdfCenterGradeSelect">1. SELECT GRADE LEVEL (PRE-K–12)</label>
          <select id="pdfCenterGradeSelect" class="select-control">
            ${[-1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
              .map((num) => `<option value="${num}" ${num === g ? "selected" : ""}>${gradeLabel(num)}</option>`)
              .join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="mono-label" for="pdfCenterCourseSelect">2. SELECT COURSE OR FULL GRADE PACKET</label>
          <select id="pdfCenterCourseSelect" class="select-control">
            <option value="ALL" ${selectedCourseId === "ALL" ? "selected" : ""}>🌟 ALL ${gradeLabel(g)} Courses &amp; Electives (${gradeCourses.length} Courses · Full Master Packet)</option>
            ${gradeCourses
              .map((c) => `<option value="${c.id}" ${c.id === selectedCourseId ? "selected" : ""}>${c.code}: ${c.title.slice(0, 56)}${c.title.length > 56 ? "…" : ""}</option>`)
              .join("")}
          </select>
        </div>
      </div>

      <div style="display:flex; gap:0.55rem; flex-wrap:wrap; margin-bottom:1rem;">
        <button type="button" class="btn btn-primary" id="launchBrandedPdfBtn">🖨️ Generate Branded Christ Infinity PDF (36 Weeks / 180 Days)</button>
        <button type="button" class="btn btn-emerald" id="downloadCurriculumCsvBtn">📥 Download Excel / CSV Table</button>
      </div>

      <div style="background:var(--bg-ivory); border:1px solid var(--border-subtle); border-radius:10px; padding:0.75rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.4rem; margin-bottom:0.55rem;">
          <span class="mono-label" style="color:var(--navy-800);">LIVE PREVIEW · ${previewCourse ? `${previewCourse.code}: ${previewCourse.title}` : ""} (SHOWING FIRST 15 OF 180 DAYS)</span>
          <span class="badge badge-emerald">Full PDF Includes All 180 Days · 36 Weeks</span>
        </div>
        <div class="table-responsive" style="max-height:280px; overflow-y:auto;">
          <table class="data-table" style="font-size:0.8rem;">
            <thead>
              <tr>
                <th>Day</th>
                <th>Week</th>
                <th>Lesson Topic &amp; Daily Focus</th>
                <th>Daily Learning Goal</th>
                <th>Aligned Standard</th>
              </tr>
            </thead>
            <tbody>
              ${previewRows
                .slice(0, 15)
                .map(
                  (r) => `
                <tr>
                  <td><strong>Day ${r.dayOfYear}</strong></td>
                  <td style="white-space:nowrap;">W${r.weekNum} · ${r.dayLabel.split("·")[0].trim()}</td>
                  <td><strong>${r.topic}</strong><br/><span style="font-size:0.74rem; color:var(--emerald-700);">${r.dailyFocus}</span></td>
                  <td>${r.goal}</td>
                  <td><span class="badge badge-navy" style="font-size:0.68rem;">${r.standardCode}</span><br/><span style="font-size:0.72rem; color:var(--text-secondary);">${r.standardDesc}</span></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
    backdrop.classList.remove("hidden");
  };

  document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "pdfCenterGradeSelect") {
      window.openCurriculumPdfCenter(Number(e.target.value), null);
    } else if (e.target && e.target.id === "pdfCenterCourseSelect") {
      const gEl = document.getElementById("pdfCenterGradeSelect");
      window.openCurriculumPdfCenter(gEl ? Number(gEl.value) : 4, e.target.value);
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("#launchBrandedPdfBtn")) {
      const gEl = document.getElementById("pdfCenterGradeSelect");
      const cEl = document.getElementById("pdfCenterCourseSelect");
      const stu = typeof window.getAcademyActiveStudent === "function" ? window.getAcademyActiveStudent() : null;
      openBrandedPrintablePdf(gEl ? Number(gEl.value) : 4, cEl ? cEl.value : "ALL", stu ? stu.name : "");
      return;
    }
    if (e.target.closest("#downloadCurriculumCsvBtn")) {
      const gEl = document.getElementById("pdfCenterGradeSelect");
      const cEl = document.getElementById("pdfCenterCourseSelect");
      downloadCurriculumCsv(gEl ? Number(gEl.value) : 4, cEl ? cEl.value : "ALL");
      return;
    }
  });
})();
