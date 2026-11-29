// Christ Infinity Academy — Dedicated Grade 4 Deep Curriculum Module
// Real-school textbook depth across ALL 5 Grade 4 Core Subjects (Math, ELA, Science, History/Civics, Bible) × All 36 Weeks × Days 1–5!

(function () {
  window.ACADEMY_GRADE_CURRICULA = window.ACADEMY_GRADE_CURRICULA || {};

  function shuffleQ(qObj, seed, helper) {
    return helper && typeof helper.shuffleQuestionOptions === "function"
      ? helper.shuffleQuestionOptions(qObj, seed)
      : qObj;
  }

  function fillQuiz(pool, targetCount, seedBase, helper) {
    const out = [];
    for (let i = 0; i < targetCount; i++) {
      out.push(shuffleQ(pool[i % pool.length], seedBase + i * 17, helper));
    }
    return out;
  }

  function g4DayCard(wNum, dayIdx, cleanTopic, stdCode) {
    const days = [
      { b: `MONDAY · DAY 1 OF 5 · STANDARD ${stdCode}`, h: `Monday Launch: Mastering "${cleanTopic}" (Grade 4)`, t: `Welcome to Week ${wNum}, Day 1! Today we introduce the core concept behind <strong>${cleanTopic}</strong>, learn the exact Grade 4 vocabulary and method, and walk through two complete worked examples together.`, k: `Day 1 Goal: Understand the governing rule for "${cleanTopic}" clearly.` },
      { b: `TUESDAY · DAY 2 OF 5 · STANDARD ${stdCode}`, h: `Tuesday Deep-Dive: Multi-Step Strategy on "${cleanTopic}"`, t: `On Day 2, we build speed and precision on <strong>${cleanTopic}</strong>—tackling multi-step problems, checking intermediate steps, and avoiding the #1 mistake 4th graders make.`, k: "Day 2 Goal: Execute every step cleanly and verify your answer!" },
      { b: `WEDNESDAY · DAY 3 OF 5 · STANDARD ${stdCode}`, h: `Wednesday Real-World Lab: "${cleanTopic}" in Action`, t: `Midweek application day! Today connects <strong>${cleanTopic}</strong> directly to real-world engineering, home experiments, primary sources, or practical budgeting scenarios.`, k: "Day 3 Goal: Apply today's concept to a real-life problem or lab!" },
      { b: `THURSDAY · DAY 4 OF 5 · STANDARD ${stdCode}`, h: `Thursday Spiral Review: Connecting "${cleanTopic}" to Prior Units`, t: `Before tomorrow's 20-question Weekly Unit Test, Day 4 pairs <strong>${cleanTopic}</strong> with earlier Grade 4 foundations to lock concepts into long-term memory!`, k: "Day 4 Goal: Teach today's key principle out loud in your own words." },
      { b: `FRIDAY · DAY 5 OF 5 · STANDARD ${stdCode}`, h: `Friday Mastery Assessment: Week ${wNum} Unit Test ("${cleanTopic}")`, t: `Review the summary cards below, check your strategy tips, and complete today's <strong>20-question Weekly Unit Test</strong> (≥85% unlocks Week ${Math.min(36, wNum + 1)}—and you can click Redo Day anytime for extra mastery!).`, k: "Day 5 Goal: Score ≥85% to demonstrate full Grade 4 standard mastery!" }
    ];
    const x = days[dayIdx % 5];
    return { stepBadge: x.b, heading: x.h, body: x.t, keyTakeaway: x.k };
  }

  // ==================== 1. GRADE 4 MATH (MATH-401) — 4 DEEP QUARTER MODULES ====================
  function buildGrade4Math(w, d, cleanTopic, quizTargetCount, helper) {
    // Q1 (Weeks 1–9): Place Value to 1,000,000, Factors/Primes, Multi-Digit Multiplication (4×1 & 2×2)
    if (w <= 9) {
      const dayCard = g4DayCard(w, d, cleanTopic, "4.NBT.A–B / 4.OA.A–B");
      const m4 = 23 + d * 6, m1 = 4 + (d % 5);
      const a2 = 24 + d * 3, b2 = 13 + (d % 4);
      const pvDigit = 3 + d;
      const quizPool = [
        { q: "In the number 54,482, how many times GREATER is the 4 in the thousands place than the 4 in the hundreds place?", options: ["10 times greater", "2 times greater", "100 times greater", "Equal in value"], correct: 0, explanation: "Every jump one place to the left multiplies a digit's value by 10!" },
        { q: "Round 47,682 to the nearest THOUSAND:", options: ["48,000", "47,000", "47,700", "50,000"], correct: 0, explanation: "Look at the hundreds digit (6 ≥ 5), so round 47 thousand up to 48,000!" },
        { q: "Which of these numbers is a PRIME number (exactly 2 factors: 1 and itself)?", options: ["17", "15", "21", "27"], correct: 0, explanation: "17 only divides evenly by 1 and 17 (15=3×5, 21=3×7, 27=3×9 are composite)!" },
        { q: "Multiply using Area Model / Place Value: 36 × 7 = ?", options: ["252", "212", "242", "262"], correct: 0, explanation: "(30 × 7 = 210) + (6 × 7 = 42) = 252!" },
        { q: "Multiply 2-digit × 2-digit: 24 × 15 = ?", options: ["360", "320", "340", "280"], correct: 0, explanation: "(24 × 10 = 240) + (24 × 5 = 120) = 360!" },
        { q: "A bookstore packs 128 books per crate across 4 crates. How many books total?", options: ["512 books", "482 books", "502 books", "132 books"], correct: 0, explanation: "4×100=400, 4×20=80, 4×8=32 → 400+80+32 = 512!" },
        { q: "Maya read 6 chapters; Noah read 4 TIMES as many chapters as Maya. How many chapters did Noah read?", options: ["24 chapters (6 × 4)", "10 chapters", "2 chapters", "18 chapters"], correct: 0, explanation: "'4 times as many' means multiplicative comparison: 6 × 4 = 24!" },
        { q: "List ALL factor pairs of 24. Which number is NOT a factor of 24?", options: ["7", "6", "8", "12"], correct: 0, explanation: "Factors of 24 are 1, 2, 3, 4, 6, 8, 12, 24 — 7 does not divide 24 evenly!" },
        { q: "Write 305,420 in EXPANDED FORM:", options: ["300,000 + 5,000 + 400 + 20", "30,000 + 5,000 + 420", "300,000 + 50,000 + 400 + 20", "3 + 5 + 4 + 2"], correct: 0, explanation: "Each nonzero digit shows its exact place value!" },
        { q: "Compute: 4,508 − 1,735 = ?", options: ["2,773", "2,873", "3,233", "2,763"], correct: 0, explanation: "Check by adding back: 2,773 + 1,735 = 4,508 ✓!" },
        { q: "Which list shows the first four MULTIPLES of 8?", options: ["8, 16, 24, 32", "1, 2, 4, 8", "8, 18, 28, 38", "8, 12, 16, 20"], correct: 0, explanation: "Multiples skip-count UP: 8×1, 8×2, 8×3, 8×4!" },
        { q: "Multiply: 405 × 6 = ?", options: ["2,430", "2,403", "2,460", "24,030"], correct: 0, explanation: "(400 × 6 = 2,400) + (5 × 6 = 30) = 2,430!" }
      ];
      return {
        _hasOwnDayFocusCard: true,
        objectives: [
          `Master "${cleanTopic}" aligned to Grade 4 Standards (4.NBT.A–B & 4.OA.A–B)`,
          "Understand the 10× place-value rule up to 1,000,000 and distinguish Prime vs. Composite numbers",
          "Multiply 4-digit × 1-digit and 2-digit × 2-digit numbers cleanly using Area Models & Standard Algorithm"
        ],
        anchorVerse: "1 Corinthians 14:40 — Let all things be done decently and in order.",
        bigIdea: "Quarter 1 Grade 4 Math unlocks the base-ten 10× staircase up to 1,000,000, prime/composite building blocks, and the Area Model method that makes 2-digit × 2-digit multiplication rock-solid!",
        sections: [
          dayCard,
          { stepBadge: "PART 1 · THE 10× PLACE VALUE RULE & PRIMES", heading: "Up to 1,000,000 & Factor Detectives", body: `Every step LEFT on the place-value chart makes a digit <strong>10 TIMES greater</strong> (e.g., in <strong>5,500</strong>, the left 5 is worth 5,000 — exactly 10× the right 5's 500!).<br/><br/>• <strong>Prime Number:</strong> Exactly TWO factors (1 and itself — like 2, 3, 5, 7, 11, 13, 17, 19).<br/>• <strong>Composite Number:</strong> MORE than two factors (like 12 = 1×12, 2×6, 3×4). Remember: 1 is neither prime nor composite!`, keyTakeaway: "Factors divide INTO a number (few) · Multiples skip-count UP from it (endless)!" },
          { stepBadge: "PART 2 · AREA MODEL FOR 2-DIGIT × 2-DIGIT", heading: "Breaking Big Multiplication Into 4 Easy Boxes", body: `To multiply <strong>${a2} × ${b2}</strong> without losing track of carries, split both numbers into tens + ones: <code>(${Math.floor(a2 / 10) * 10} + ${a2 % 10}) × (${Math.floor(b2 / 10) * 10} + ${b2 % 10})</code>! Multiply all 4 partial products, then stack and add cleanly → <strong>${a2 * b2}</strong>!`, keyTakeaway: "Area Model shows WHY the Standard Algorithm works—and prevents carry mistakes!" },
          { stepBadge: "PART 3 · REAL-WORLD LAB (HOME CHALLENGE)", heading: "Grocery & Stadium Seat Estimation Lab", body: `Pick a real scenario: a school auditorium has <strong>${a2} rows</strong> with <strong>${b2} seats per row</strong>. First <strong>estimate</strong> by rounding to the nearest ten, then compute the exact product (<strong>${a2 * b2}</strong>) and check if your exact answer is close to your estimate!`, keyTakeaway: "Estimating first catches wild digit-shift errors instantly!" }
        ],
        workedExamples: [
          { badge: "WORKED EXAMPLE 1 · 2-DIGIT × 1-DIGIT", title: `Compute ${m4} × ${m1}`, problem: `Multiply ${m4} × ${m1} using place value.`, step1: `Split ${m4} into ${Math.floor(m4 / 10) * 10} + ${m4 % 10}.`, step2: `Multiply each by ${m1}: ${Math.floor(m4 / 10) * 10 * m1} and ${(m4 % 10) * m1}.`, step3: `Add partial products: ${Math.floor(m4 / 10) * 10 * m1} + ${(m4 % 10) * m1} = ${m4 * m1}!`, pitfall: "Keep ones under ones and tens under tens when adding!" },
          { badge: "WORKED EXAMPLE 2 · AREA MODEL (2×2)", title: `Compute ${a2} × ${b2}`, problem: `Multiply ${a2} × ${b2} with 4 partial products.`, step1: `Tens × Tens: ${Math.floor(a2 / 10) * 10} × ${Math.floor(b2 / 10) * 10} = ${Math.floor(a2 / 10) * Math.floor(b2 / 10) * 100}.`, step2: `Cross terms: (${Math.floor(a2 / 10) * 10}×${b2 % 10}) + (${a2 % 10}×${Math.floor(b2 / 10) * 10}) = ${Math.floor(a2 / 10) * 10 * (b2 % 10) + (a2 % 10) * Math.floor(b2 / 10) * 10}.`, step3: `Ones × Ones (${(a2 % 10) * (b2 % 10)}) → Total sum = ${a2 * b2}!`, pitfall: "Never forget the two zeros when multiplying tens × tens (e.g. 20 × 10 = 200)!" }
        ],
        problems: [
          { prompt: `1. Multiply: ${m4} × ${m1} =`, answer: String(m4 * m1), hint: `Split ${m4} into tens and ones, multiply each by ${m1}, and add.` },
          { prompt: `2. Area Model (2×2): ${a2} × ${b2} =`, answer: String(a2 * b2), hint: `Compute all 4 partial products and add cleanly.` },
          { prompt: `3. Place Value: In ${pvDigit}${pvDigit},000, the left ${pvDigit} is how many times greater than the right ${pvDigit}?`, answer: "10", hint: "Every 1-place shift left multiplies by 10!" },
          { prompt: `4. Multiplicative Comparison: Eli has 9 cards; Sara has 6 times as many. How many does Sara have?`, answer: "54", hint: "9 × 6 = ?" },
          { prompt: `5. Round 6,840 to the nearest thousand:`, answer: "7000", hint: "Hundreds digit is 8 (≥5), so round up!" }
        ],
        writingPrompt: `In 2–4 clear sentences, explain how the Area Model helped you solve ${a2} × ${b2} and explain the difference between a Prime number and a Composite number.`,
        writingExemplar: `The Area Model broke ${a2} × ${b2} into four friendly partial products whose sum is ${a2 * b2}. A prime number has exactly two factors (1 and itself, like 17), while a composite number has three or more factors (like 24).`,
        quiz: fillQuiz(quizPool, quizTargetCount, w * 31 + d * 7, helper)
      };
    }

    // Q2 (Weeks 10–18): Long Division With Remainders (DMSB), Multi-Step Word Problems, Equivalent Fractions
    if (w <= 18) {
      const dayCard = g4DayCard(w, d, cleanTopic, "4.NBT.B.6 / 4.NF.A");
      const div = 4 + (d % 5), quot = 18 + d * 4, num = div * quot;
      const mult = 2 + (d % 4), fn = 1 + (d % 3), fd = 4 + (d % 3);
      const quizPool = [
        { q: `Long Division: Compute ${num} ÷ ${div} = ?`, options: [String(quot), String(quot + 3), String(quot - 2), String(quot + 10)], correct: 0, explanation: `Check by multiplying back: ${div} × ${quot} = ${num} ✓!` },
        { q: "A van seats 6 students. If 27 students are going on a science museum field trip, how many VANS are needed so EVERYONE gets a seat?", options: ["5 vans (4 full vans + 1 more van for the 3 remaining students!)", "4 vans", "3 vans", "6 vans"], correct: 0, explanation: "27 ÷ 6 = 4 R3 — you must round UP to 5 vans so nobody is left behind!" },
        { q: "Compute 43 ÷ 5 with its remainder:", options: ["8 R3", "8 R2", "9 R2", "7 R8"], correct: 0, explanation: "5 × 8 = 40, with 3 left over → 8 R3!" },
        { q: "Which fraction is EQUIVALENT to 3/4?", options: ["9/12", "6/10", "4/5", "3/8"], correct: 0, explanation: "Multiply top and bottom by 3: (3×3)/(4×3) = 9/12!" },
        { q: "Compare 3/8 and 5/8: Which is GREATER?", options: ["5/8", "3/8", "They are equal", "Cannot compare"], correct: 0, explanation: "With the same slice size (eighths), 5 slices > 3 slices!" },
        { q: "Compare 2/5 and 3/4 using the benchmark 1/2:", options: ["3/4 > 2/5 (3/4 is greater than 1/2, while 2/5 is less than 1/2!)", "2/5 > 3/4", "They are equal", "Both equal 1"], correct: 0, explanation: "Benchmarking against 1/2 compares fractions with different denominators super fast!" },
        { q: "What are the 4 steps of Long Division (DMSB)?", options: ["Divide → Multiply → Subtract → Bring down", "Double → Mix → Skip → Break", "Divide → Add → Multiply → Stop", "None of these"], correct: 0, explanation: "Does McDonald's Sell Burgers? Divide, Multiply, Subtract, Bring down!" },
        { q: "Input-Output Rule: 'Multiply by 3, then add 2'. If Input = 7, what is the Output?", options: ["23", "21", "27", "12"], correct: 0, explanation: "(7 × 3) + 2 = 21 + 2 = 23!" },
        { q: "Decompose 5/6 as a sum of fractions:", options: ["2/6 + 3/6", "2/3 + 3/3", "5/2 + 5/4", "1/6 + 2/6"], correct: 0, explanation: "2/6 + 3/6 = 5/6!" },
        { q: "Divide: 428 ÷ 4 = ?", options: ["107", "17", "170", "108"], correct: 0, explanation: "4÷4=1, 2÷4=0 (write 0 in tens place!), 28÷4=7 → 107!" },
        { q: "A baker makes 35 muffins and puts 4 muffins in each gift box. How many FULL boxes can she fill?", options: ["8 full boxes (with 3 leftover muffins)", "9 full boxes", "7 full boxes", "10 full boxes"], correct: 0, explanation: "35 ÷ 4 = 8 R3 → only 8 FULL boxes!" },
        { q: "Which fraction is equivalent to 2/3?", options: ["8/12", "4/9", "6/8", "2/6"], correct: 0, explanation: "(2×4)/(3×4) = 8/12!" }
      ];
      return {
        _hasOwnDayFocusCard: true,
        objectives: [
          `Master "${cleanTopic}" aligned to Grade 4 Standards (4.NBT.B.6 & 4.NF.A.1–2)`,
          "Execute 3- and 4-digit ÷ 1-digit Long Division (DMSB) and interpret remainders in word problems",
          "Build equivalent fractions (multiplying top & bottom by n/n) and compare fractions using benchmark 1/2"
        ],
        anchorVerse: "Proverbs 16:11 — Honest scales and fair division belong to the Lord.",
        bigIdea: "Long division splits big numbers cleanly one place value at a time (DMSB), and multiplying a fraction's top & bottom by the same number creates equivalent fractions without changing total pizza!",
        sections: [
          dayCard,
          { stepBadge: "PART 1 · LONG DIVISION (DMSB) & INTERPRETING REMAINDERS", heading: "Divide · Multiply · Subtract · Bring Down", body: `Divide <strong>${num} ÷ ${div}</strong> step by step using <strong>D-M-S-B</strong>, then ALWAYS check by multiplying <code>${div} × ${quot} = ${num}</code>!<br/><br/>In real-world problems, check what the <strong>Remainder</strong> means:<br/>• <em>Field trip vans?</em> Round UP so nobody is stranded!<br/>• <em>Full gift boxes?</em> Drop the remainder (only full boxes count)!`, keyTakeaway: "Remainder must ALWAYS be smaller than the divisor! Always check by multiplying back!" },
          { stepBadge: "PART 2 · EQUIVALENT FRACTIONS & BENCHMARK 1/2", heading: "Same Value, Smaller Slices!", body: `Multiplying numerator and denominator by the exact same number (like <code>×${mult}/${mult}</code>) is really multiplying by <strong>1</strong>—so the value stays identical: <code>${fn}/${fd} = ${fn * mult}/${fd * mult}</code>! Compare tricky fractions fast by asking: <em>Is it less than 1/2, equal to 1/2, or greater than 1/2?</em>`, keyTakeaway: "Whatever you multiply the bottom by, multiply the top by the EXACT same number!" },
          { stepBadge: "PART 3 · HANDS-ON HOME LAB", heading: "Folding Paper Strips Into Halves, Fourths & Eighths!", body: `Cut two identical paper strips. Fold Strip A in half (1/2) and Strip B into 8 equal parts—shade 4/8 and lay them side by side to PROVE visually that <strong>1/2 = 2/4 = 4/8</strong>!`, keyTakeaway: "Seeing equivalent strips makes fraction comparison intuitive!" }
        ],
        workedExamples: [
          { badge: "WORKED EXAMPLE 1 · LONG DIVISION", title: `Divide ${num} ÷ ${div}`, problem: `Find ${num} ÷ ${div} using DMSB.`, step1: `Divide the tens/hundreds cleanly by ${div}.`, step2: `Multiply, Subtract, Bring down the ones digit, and divide again.`, step3: `Quotient = ${quot}! Check: ${div} × ${quot} = ${num} ✓.`, pitfall: "If a brought-down digit is smaller than the divisor, write a 0 in the quotient!" },
          { badge: "WORKED EXAMPLE 2 · EQUIVALENT FRACTION", title: `Equivalent to ${fn}/${fd}`, problem: `Find an equivalent fraction with denominator ${fd * mult}.`, step1: `Ask: ${fd} × what = ${fd * mult}? Answer: ×${mult}!`, step2: `Multiply the top by the SAME ${mult}: ${fn} × ${mult} = ${fn * mult}.`, step3: `Equivalent fraction = ${fn * mult}/${fd * mult}!`, pitfall: "NEVER add to top and bottom—equivalent fractions ALWAYS use multiplication or division!" }
        ],
        problems: [
          { prompt: `1. Long Division: ${num} ÷ ${div} =`, answer: String(quot), hint: `Use DMSB and check with ${div} × answer = ${num}.` },
          { prompt: `2. Remainder: In 29 ÷ 4 = 7 R___, what is the remainder?`, answer: "1", hint: `4 × 7 = 28; 29 − 28 = ?` },
          { prompt: `3. Equivalent Fraction: ${fn}/${fd} = ___/${fd * mult} (missing numerator):`, answer: String(fn * mult), hint: `Multiply top and bottom by ${mult}!` },
          { prompt: `4. Field Trip Vans: 26 kids, 6 kids per van. How many vans are needed so ALL kids ride?`, answer: "5", hint: `26 ÷ 6 = 4 R2 → round UP so those 2 kids get seats!` },
          { prompt: `5. Input-Output Rule (×4 then +3): If Input = 6, Output =`, answer: "27", hint: `(6 × 4) + 3 = ?` }
        ],
        writingPrompt: `In 2–4 sentences, explain why 26 kids riding in 6-passenger vans need 5 vans (not 4), and explain how you build equivalent fractions.`,
        writingExemplar: `26 ÷ 6 equals 4 with a remainder of 2, so 4 vans would leave 2 students behind—meaning we must round up to 5 vans. To make an equivalent fraction, multiply both the numerator and denominator by the exact same number.`,
        quiz: fillQuiz(quizPool, quizTargetCount, w * 31 + d * 7, helper)
      };
    }

    // Q3 (Weeks 19–27): Adding/Subtracting Mixed Numbers, Fraction × Whole Number, Tenths & Hundredths Decimals
    if (w <= 27) {
      const dayCard = g4DayCard(w, d, cleanTopic, "4.NF.B–C");
      const den = [6, 8, 10, 12][d % 4], f1 = 2 + (d % 3), f2 = 3 + (d % 2);
      const wMult = 3 + (d % 4);
      const quizPool = [
        { q: `Add fractions with like denominators: ${f1}/${den} + ${f2}/${den} = ?`, options: [`${f1 + f2}/${den}`, `${f1 + f2}/${den * 2}`, `${f1 * f2}/${den}`, `${Math.abs(f2 - f1) + 1}/${den}`], correct: 0, explanation: "Add the numerators and keep the denominator the exact same!" },
        { q: "Convert the mixed number 2 3/5 into an improper fraction:", options: ["13/5", "11/5", "7/5", "10/5"], correct: 0, explanation: "(2 × 5) + 3 = 13 fifths → 13/5!" },
        { q: "Multiply a fraction by a whole number: 4 × 2/9 = ?", options: ["8/9", "8/36", "6/9", "2/36"], correct: 0, explanation: "Multiply the whole number ONLY by the numerator: (4×2)/9 = 8/9!" },
        { q: "Write the fraction 3/10 + 25/100 as a single hundredths fraction:", options: ["55/100", "28/110", "28/100", "325/100"], correct: 0, explanation: "Convert 3/10 = 30/100 first, then 30/100 + 25/100 = 55/100!" },
        { q: "Write 7/100 as a DECIMAL:", options: ["0.07", "0.7", "7.0", "0.007"], correct: 0, explanation: "7 hundredths needs a 0 placeholder in the tenths spot: 0.07!" },
        { q: "Compare the decimals 0.4 and 0.38: Which is GREATER?", options: ["0.4 (because 0.40 > 0.38!)", "0.38", "They are equal", "Cannot compare"], correct: 0, explanation: "0.4 = 40 hundredths (0.40), which is greater than 38 hundredths (0.38)!" },
        { q: "Add mixed numbers: 1 3/8 + 2 2/8 = ?", options: ["3 5/8", "3 5/16", "2 5/8", "4 1/8"], correct: 0, explanation: "Add wholes (1+2=3) and fractions (3/8+2/8=5/8) → 3 5/8!" },
        { q: "Subtract: 5/6 − 2/6 = ?", options: ["3/6 (or 1/2)", "3/0", "7/6", "2/6"], correct: 0, explanation: "5 − 2 = 3 sixths = 3/6 = 1/2!" },
        { q: "Convert 11/4 into a mixed number:", options: ["2 3/4", "3 1/4", "2 1/4", "1 3/4"], correct: 0, explanation: "11 ÷ 4 = 2 wholes with 3/4 remaining → 2 3/4!" },
        { q: "Write 0.65 as a fraction:", options: ["65/100", "65/10", "6/5", "65/1000"], correct: 0, explanation: "Two decimal places = hundredths → 65/100!" },
        { q: "A recipe needs 3/4 cup of oats per batch. How many cups for 3 batches?", options: ["9/4 cups (2 1/4 cups)", "9/12 cups", "6/4 cups", "3/12 cups"], correct: 0, explanation: "3 × 3/4 = 9/4 = 2 1/4 cups!" },
        { q: "Which decimal equals 4/10?", options: ["0.4 (or 0.40)", "0.04", "4.0", "0.004"], correct: 0, explanation: "First place after the decimal point is tenths → 0.4!" }
      ];
      return {
        _hasOwnDayFocusCard: true,
        objectives: [
          `Master "${cleanTopic}" aligned to Grade 4 Fraction & Decimal Standards (4.NF.B–C)`,
          "Add/subtract mixed numbers and multiply fractions by whole numbers (n × a/b)",
          "Convert tenths & hundredths between fractions (3/10, 45/100) and decimals (0.3, 0.45)"
        ],
        anchorVerse: "Proverbs 16:11 — Accurate measurement reflects wisdom and care.",
        bigIdea: "Fractions and decimals are two ways of writing the EXACT same parts of a whole! Adding 3/10 + 25/100 is just like adding 3 dimes ($0.30) + 25 pennies ($0.25) = $0.55!",
        sections: [
          dayCard,
          { stepBadge: "PART 1 · MIXED NUMBERS & MULTIPLYING FRACTIONS", heading: "Never Change the Denominator Slice Size!", body: `• <strong>Mixed Numbers:</strong> Add whole numbers + whole numbers, and fractions + fractions! Convert <code>2 3/5</code> to an improper fraction using the wheel trick: <code>(2×5)+3 = 13/5</code>.<br/>• <strong>Whole × Fraction:</strong> <code>${wMult} × 2/9 = ${wMult * 2}/9</code> (multiply ONLY the numerator—repeat the slice ${wMult} times!).`, keyTakeaway: "Whole × Fraction multiplies ONLY the numerator!" },
          { stepBadge: "PART 2 · TENTHS & HUNDREDTHS DECIMALS (MONEY TRICK!)", heading: "Think Dimes (Tenths) & Pennies (Hundredths)!", body: `• <strong>0.4 = 4/10 = 40/100 = 0.40</strong> (4 dimes = 40¢!)<br/>• <strong>0.07 = 7/100</strong> (7 pennies = 7¢ — notice the 0 in the tenths spot!)<br/>• That's why <strong>0.4 > 0.38</strong> — 40¢ beats 38¢ every time!`, keyTakeaway: "Add a trailing zero (0.4 → 0.40) whenever comparing tenths and hundredths!" },
          { stepBadge: "PART 3 · HANDS-ON KITCHEN LAB", heading: "Measuring Cup Fraction Multiplication!", body: `Grab a 1/4-cup measuring scoop and water! Scoop 1/4 cup <strong>5 times</strong> into a clear bowl and observe that <code>5 × 1/4 = 5/4 = 1 whole cup + 1/4 cup</code>!`, keyTakeaway: "Real measuring cups prove improper fractions = mixed numbers!" }
        ],
        workedExamples: [
          { badge: "WORKED EXAMPLE 1 · TENTHS + HUNDREDTHS", title: "Add 4/10 + 18/100", problem: "Find the exact sum as hundredths and as a decimal.", step1: "Convert 4/10 to hundredths: (4×10)/(10×10) = 40/100.", step2: "Add: 40/100 + 18/100 = 58/100.", step3: "Write as decimal: 0.58!", pitfall: "Never add 4 + 18 over 110—make denominators match (100) first!" },
          { badge: "WORKED EXAMPLE 2 · COMPARE DECIMALS", title: "Compare 0.6 and 0.59", problem: "Which decimal is bigger?", step1: "Turn 0.6 into hundredths: 0.60 (60¢).", step2: "Compare 0.60 vs. 0.59 (59¢).", step3: "0.60 > 0.59, so 0.6 is greater!", pitfall: "More digits after the decimal does NOT mean a bigger number!" }
        ],
        problems: [
          { prompt: `1. Add fractions: ${f1}/${den} + ${f2}/${den} (e.g. 5/8):`, answer: `${f1 + f2}/${den}`, hint: `Add tops, keep bottom ${den}!` },
          { prompt: `2. Multiply: ${wMult} × 2/9 (type fraction like 6/9):`, answer: `${wMult * 2}/9`, hint: `Multiply whole number by numerator only!` },
          { prompt: `3. Tenths + Hundredths: 3/10 + 25/100 = ___/100 (numerator only):`, answer: "55", hint: `30/100 + 25/100!` },
          { prompt: `4. Write 7/100 as a decimal (e.g. 0.05):`, answer: "0.07", hint: `Zero tenths, seven hundredths!` },
          { prompt: `5. Convert mixed number 2 3/5 to improper fraction ___/5 (numerator only):`, answer: "13", hint: `(2 × 5) + 3!` }
        ],
        writingPrompt: `In 2–3 sentences, explain why 0.4 is greater than 0.38 using the dimes-and-pennies trick, and explain how to add 3/10 + 25/100.`,
        writingExemplar: `0.4 equals 0.40 (40 cents), which is larger than 0.38 (38 cents). To add 3/10 + 25/100, convert 3/10 to 30/100 so both have hundredths, giving 55/100 (0.55).`,
        quiz: fillQuiz(quizPool, quizTargetCount, w * 31 + d * 7, helper)
      };
    }

    // Q4 (Weeks 28–36): Geometry, Angles (Protractor & Additive Angles), Symmetry, Area/Perimeter & Conversions
    const dayCard = g4DayCard(w, d, cleanTopic, "4.MD.A–C / 4.G.A");
    const a1 = 28 + d * 7, rectL = 9 + d, rectW = 6 + (d % 4);
    const quizPool = [
      { q: "What type of angle measures LESS than 90° (sharp and pointy)?", options: ["Acute angle", "Obtuse angle", "Right angle", "Straight angle"], correct: 0, explanation: "Acute (<90°) · Right (=90°) · Obtuse (91°–179°) · Straight (=180°)!" },
      { q: `Two angles combine to make a 90° right angle. One angle is ${a1}°. What is the missing angle?`, options: [`${90 - a1}°`, `${180 - a1}°`, `${90 + a1}°`, `${90 - a1 + 10}°`], correct: 0, explanation: `90° − ${a1}° = ${90 - a1}°!` },
      { q: "Two angles sit side-by-side on a 180° straight line. One measures 115°. What is the other angle?", options: ["65°", "75°", "55°", "25°"], correct: 0, explanation: "180° − 115° = 65°!" },
      { q: "What do we call two lines in a plane that NEVER intersect (stay the exact same distance apart like railroad tracks)?", options: ["Parallel lines", "Perpendicular lines", "Curved rays", "Acute lines"], correct: 0, explanation: "Parallel lines never cross; Perpendicular lines cross at exact 90° right angles!" },
      { q: "How many lines of symmetry does a SQUARE have?", options: ["4 lines of symmetry (vertical, horizontal, and 2 diagonals)", "1 line", "2 lines", "0 lines"], correct: 0, explanation: "A square folds evenly along 4 different lines!" },
      { q: "Convert 4 KILOMETERS into METERS (1 km = 1,000 m):", options: ["4,000 meters", "400 meters", "40 meters", "40,000 meters"], correct: 0, explanation: "4 × 1,000 = 4,000 meters!" },
      { q: "Convert 3 FEET into INCHES (1 ft = 12 in):", options: ["36 inches", "24 inches", "15 inches", "48 inches"], correct: 0, explanation: "3 × 12 = 36 inches!" },
      { q: `A rectangular courtyard is ${rectL} ft long and ${rectW} ft wide. What is its AREA and PERIMETER?`, options: [`Area = ${rectL * rectW} sq ft; Perimeter = ${2 * (rectL + rectW)} ft`, `Area = ${rectL + rectW}; Perimeter = ${rectL * rectW}`, `Area = ${2 * (rectL + rectW)}; Perimeter = ${rectL * rectW}`, `Both equal ${rectL * rectW}`], correct: 0, explanation: `Area = L × W (${rectL * rectW}) · Perimeter = 2L + 2W (${2 * (rectL + rectW)})!` },
      { q: "How many degrees are in ONE FULL CIRCLE turn?", options: ["360°", "90°", "180°", "100°"], correct: 0, explanation: "A full circle = 360° · half circle = 180° · quarter turn = 90°!" },
      { q: "A rectangle has an AREA of 56 sq ft and a WIDTH of 7 ft. What is its LENGTH?", options: ["8 ft", "7 ft", "49 ft", "63 ft"], correct: 0, explanation: "56 ÷ 7 = 8 ft!" },
      { q: "Convert 2 HOURS into MINUTES:", options: ["120 minutes", "60 minutes", "100 minutes", "180 minutes"], correct: 0, explanation: "2 × 60 = 120 minutes!" },
      { q: "Which lines cross to form exact 90° square corners?", options: ["Perpendicular lines", "Parallel lines", "Skew curves", "Circles"], correct: 0, explanation: "Perpendicular = 90° right-angle intersection!" }
    ];
    return {
      _hasOwnDayFocusCard: true,
      objectives: [
        `Master "${cleanTopic}" aligned to Grade 4 Geometry & Measurement Standards (4.MD & 4.G)`,
        "Classify Acute, Right (90°), Obtuse, and Straight (180°) angles and solve missing-angle equations",
        "Convert Metric & Customary units and solve real-world Area/Perimeter formulas"
      ],
      anchorVerse: "Job 38:5 — Who laid the measurements of the earth?",
      bigIdea: "Geometry gives us exact language for lines, angles (0°–360°), symmetry, and area/perimeter—the exact toolkit architects and builders use every single day!",
      sections: [
        dayCard,
        { stepBadge: "PART 1 · ANGLES, LINES & SYMMETRY", heading: "90° Right, 180° Straight & 360° Full Circle", body: `• <strong>Acute:</strong> less than 90° (cute & small!) · <strong>Right:</strong> exactly 90° · <strong>Obtuse:</strong> between 90° and 180° · <strong>Straight:</strong> 180°.<br/>• <strong>Parallel Lines</strong> never meet (||); <strong>Perpendicular Lines</strong> cross at 90° (⊥).<br/>• <strong>Additive Angles:</strong> If two angles share a 90° corner and one is ${a1}°, subtract: <code>90° − ${a1}° = ${90 - a1}°</code>!`, keyTakeaway: "Right = 90° · Straight = 180° · Full Turn = 360°!" },
        { stepBadge: "PART 2 · MEASUREMENT CONVERSIONS & FORMULAS", heading: "Big Unit → Small Unit = MULTIPLY!", body: `Remember the conversion golden rule: <strong>Horse to Fly, MULTIPLY!</strong> (Bigger unit to smaller unit multiplies: <code>1 km = 1,000 m</code>, <code>1 ft = 12 in</code>, <code>1 hr = 60 min</code>, <code>1 lb = 16 oz</code>).<br/>And <strong>Rectangle Area = L × W</strong> · <strong>Perimeter = 2L + 2W</strong>!`, keyTakeaway: "Always multiply when converting from a BIGGER unit to a SMALLER unit!" },
        { stepBadge: "PART 3 · HANDS-ON HOME ARCHITECTURE LAB", heading: "Room Blueprint & Symmetry Folding!", body: `Measure a tabletop or rug in feet, calculate both its <strong>Area</strong> and <strong>Perimeter</strong>, then spot 2 Parallel edges and 2 Perpendicular 90° corners in your room!`, keyTakeaway: "Architecture is pure Grade 4 Geometry in action!" }
      ],
      workedExamples: [
        { badge: "WORKED EXAMPLE 1 · MISSING ANGLE", title: `Inside a 90° Corner (${a1}° + ? = 90°)`, problem: `Find the missing angle.`, step1: "Total right angle = 90°.", step2: `Subtract the known angle: 90 − ${a1}.`, step3: `Missing angle = ${90 - a1}°! Check: ${a1} + ${90 - a1} = 90° ✓.`, pitfall: "Check whether the total angle is 90° (right) or 180° (straight line)!" },
        { badge: "WORKED EXAMPLE 2 · REVERSE AREA", title: "Area = 54 sq ft, Width = 6 ft → Length?", problem: "Find the unknown length.", step1: "Area formula: L × 6 = 54.", step2: "Divide: 54 ÷ 6 = 9.", step3: "Length = 9 ft!", pitfall: "Use inverse division when Area is already given!" }
      ],
      problems: [
        { prompt: `1. Missing Angle (90° Right Angle): Known = ${a1}°. Missing angle (number only):`, answer: String(90 - a1), hint: `90 − ${a1}!` },
        { prompt: `2. Straight Line (180°): Known = 115°. Missing angle (number only):`, answer: "65", hint: `180 − 115!` },
        { prompt: `3. Rectangle Area (${rectL} ft × ${rectW} ft, number only):`, answer: String(rectL * rectW), hint: `L × W!` },
        { prompt: `4. Convert 4 feet into inches (1 ft = 12 in):`, answer: "48", hint: `4 × 12!` },
        { prompt: `5. Convert 3 kilometers into meters (1 km = 1,000 m):`, answer: "3000", hint: `3 × 1,000!` }
      ],
      writingPrompt: `In 2–3 sentences, explain the difference between Parallel and Perpendicular lines, and how you found the missing angle in a 90° corner.`,
      writingExemplar: `Parallel lines stay the exact same distance apart and never intersect, whereas perpendicular lines intersect at exact 90° right angles. To find the missing angle inside a 90° corner, I subtracted ${a1}° from 90° to get ${90 - a1}°.`,
      quiz: fillQuiz(quizPool, quizTargetCount, w * 31 + d * 7, helper)
    };
  }

  // ==================== 2. GRADE 4 READING & ELA (ELA-401) ====================
  function buildGrade4Ela(w, d, cleanTopic, quizTargetCount, helper) {
    const qtr = Math.ceil(w / 9);
    const std = qtr === 1 ? "4.RL.1–4 / 4.L.1" : qtr === 2 ? "4.RI.1–7 / 4.W.3" : qtr === 3 ? "4.RI.8–9 / 4.W.2" : "4.RL.5–9 / 4.W.1";
    const dayCard = g4DayCard(w, d, cleanTopic, std);
    const quizPool = [
      { q: "What is an INFERENCE in Grade 4 reading comprehension?", options: ["Using exact text clues + your own background knowledge to figure out something the author didn't state directly", "Making up a wild guess unrelated to the story", "Only reading the title", "Copying the last sentence"], correct: 0, explanation: "Inference = Text Evidence + Smart Thinking!" },
      { q: "What is the difference between a First-Person narrator and a Third-Person narrator?", options: ["First-Person uses 'I/me/my' (a character inside the story); Third-Person uses 'he/she/they' (an outside narrator)", "First-Person is always science", "Third-Person uses 'I'", "There is no difference"], correct: 0, explanation: "Pronouns reveal Point of View immediately!" },
      { q: "What does the Greek/Latin root 'AQUA-' (aquarium, aquatic, aqueduct) mean?", options: ["Water", "Earth", "Star", "Sound"], correct: 0, explanation: "Aqua = water · Bio = life · Tele = far · Graph = write · Port = carry!" },
      { q: "Which sentence uses a METAPHOR (direct comparison WITHOUT 'like' or 'as')?", options: ["The calm mountain lake was a silver mirror at dawn.", "The snow sparkled like crushed diamonds.", "The sprinter was as swift as a cheetah.", "We hiked three miles up the trail."], correct: 0, explanation: "Metaphors say one thing IS another; similes use 'like' or 'as'!" },
      { q: "What is the difference between a FIRSTHAND account and a SECONDHAND account of an historical event?", options: ["A firsthand account is written by someone who actually experienced it; a secondhand account is written later by someone researching it", "Firsthand accounts are always fiction", "Secondhand accounts come from eyewitnesses", "There is no difference"], correct: 0, explanation: "Diaries/letters = firsthand; encyclopedias/textbooks = secondhand!" },
      { q: "Choose the sentence with 100% correct quotation mark punctuation for dialogue:", options: ["\"Check the compass,\" whispered Elena, \"before we cross the ridge.\"", "\"Check the compass\" whispered Elena \"before we cross the ridge.\"", "Check the compass, whispered Elena.", "\"Check the compass, whispered Elena.\""], correct: 0, explanation: "Commas and end marks go INSIDE quotation marks!" },
      { q: "Which sentence correctly fixes a comma splice / compound sentence using FANBOYS?", options: ["The storm rolled in quickly, so the hikers sheltered inside the cabin.", "The storm rolled in quickly the hikers sheltered inside the cabin.", "The storm rolled in quickly, the hikers sheltered.", "The storm rolled in quickly so."], correct: 0, explanation: "Join two complete sentences with a comma + coordinating conjunction (for, and, nor, but, or, yet, so)!" },
      { q: "In an informational article explaining why honeybee colonies dropped and how gardeners can plant wildflowers to help, which TEXT STRUCTURE is used?", options: ["Problem and Solution", "Poetry Stanzas", "First-Person Memoir", "Alphabetical Index"], correct: 0, explanation: "Nonfiction structures: Chronology, Compare/Contrast, Cause/Effect, and Problem/Solution!" },
      { q: "Choose the correct homophone: 'We walked past ___ lighthouse on the coast.'", options: ["their (possessive)", "they're (they are)", "there (place)", "thier"], correct: 0, explanation: "Their = belongs to them!" },
      { q: "Which sentence uses a RELATIVE PRONOUN ('who', 'which', 'that') correctly?", options: ["The inventor who designed the solar car won first prize.", "The inventor which designed the car.", "The bicycle who rolled down the hill.", "Who the inventor designed."], correct: 0, explanation: "Use 'who' for people and 'which/that' for things!" },
      { q: "What makes a strong 4th-grade summary of a chapter?", options: ["Briefly stating the main characters, central conflict, and key resolution in your own words without tiny trivia", "Copying every single sentence word-for-word", "Writing only 2 words", "Sharing your personal opinion instead of what happened"], correct: 0, explanation: "Objective summaries capture the heart of the text concisely!" },
      { q: "What does the Latin root 'PORT-' (transport, portable, export) mean?", options: ["To carry", "To freeze", "To sing", "To measure"], correct: 0, explanation: "Port = carry (portable = able to be carried)!" }
    ];
    return {
      _hasOwnDayFocusCard: true,
      objectives: [
        `Master "${cleanTopic}" aligned to Grade 4 ELA Standards (${std})`,
        "Prove every inference, theme, and main idea with direct Text Evidence (RACE method)",
        "Apply Greek/Latin roots, dialogue punctuation, compound sentences, and 4–5 paragraph essays"
      ],
      anchorVerse: "Proverbs 25:11 — A word fitly spoken is like apples of gold in pictures of silver.",
      bigIdea: `Grade 4 ELA trains you to read like a detective (backing every inference with exact text quotes), decode academic vocabulary via Greek/Latin roots, and write crisp 4–5 paragraph essays!`,
      sections: [
        dayCard,
        { stepBadge: `PART 1 · CLOSE READING & TEXT EVIDENCE (${std})`, heading: `Mastering "${cleanTopic}"`, body: `Use the <strong>R-A-C-E Strategy</strong> on every reading response:<br/>• <strong>R</strong>estate the question · <strong>A</strong>nswer clearly · <strong>C</strong>ite exact text evidence (<em>"According to the passage..."</em>) · <strong>E</strong>xplain how that proof supports your answer!<br/>Notice how your assigned <strong>Digital Library Chapter Book</strong> above lets you practice spotting Theme, Point of View, and Character Growth in real literature!`, keyTakeaway: "Strong 4th-grade readers NEVER just guess—they cite exact text evidence!" },
        { stepBadge: "PART 2 · GREEK/LATIN ROOTS & POLISHED GRAMMAR", heading: "Word Roots + Compound Sentences & Dialogue", body: `• <strong>High-Power Roots:</strong> <code>bio</code> (life), <code>aqua</code> (water), <code>tele</code> (far), <code>port</code> (carry), <code>graph</code> (write).<br/>• <strong>Compound Sentences:</strong> Complete sentence + <code>, and/but/so/or</code> + complete sentence!<br/>• <strong>Dialogue Rule:</strong> Wrap exact spoken words in quotation marks with commas INSIDE!`, keyTakeaway: "5 Greek/Latin roots unlock 100+ upper-elementary and science words!" },
        { stepBadge: "PART 3 · WRITING & LITERATURE WORKSHOP", heading: "Connecting Your Assigned Library Book to Writing", body: `Read today's assigned chapter in the <strong>Digital Library</strong> above, jot down <strong>1 vivid metaphor or strong verb</strong> the author used, and try using that same craft technique in your Step 3 written response!`, keyTakeaway: "Reading great chapter books directly sharpens your own writing voice!" }
      ],
      workedExamples: [
        { badge: "WORKED EXAMPLE 1 · R-A-C-E RESPONSE", title: "Proving Character Courage", problem: "How does the text show Maya was brave?", step1: "Restate & Answer: Maya showed bravery by leading her brother across the bridge.", step2: "Cite Evidence: The author writes, 'Taking a slow breath, Maya stepped onto the first sturdy plank and smiled back.'", step3: "Explain: Smiling and moving first proves she stayed calm to reassure him!", pitfall: "Always wrap direct quotes in quotation marks!" },
        { badge: "WORKED EXAMPLE 2 · DIALOGUE PUNCTUATION", title: "Fixing Unpunctuated Dialogue", problem: "Fix: let's check our science data said Noah before lunch", step1: "Put quotes around spoken words and capitalize the start.", step2: "Place the comma INSIDE the closing quote before 'said Noah'.", step3: "Result: \"Let's check our science data,\" said Noah, \"before lunch.\"", pitfall: "Never leave a comma floating outside the quotation marks!" }
      ],
      wordBank: ["Inference", "Evidence", "Firsthand", "Metaphor", "Compound"],
      blanks: [
        { before: "1. Combining text clues with smart reasoning makes an ", answer: "Inference", after: ".", hint: "Starts with I" },
        { before: "2. A diary written by an actual eyewitness is a ", answer: "Firsthand", after: " account.", hint: "Starts with F" },
        { before: "3. Calling a library 'a treasure chest of wisdom' without 'like' or 'as' is a ", answer: "Metaphor", after: ".", hint: "Starts with M" }
      ],
      writingPrompt: `In 3–4 clear sentences (using the RACE method or a compound sentence with ', so' / ', but'), explain "${cleanTopic}" and connect it to today's reading!`,
      writingExemplar: `In Grade 4 ELA, making an inference means combining exact text evidence with careful reasoning, so every claim is proven rather than guessed. Paying attention to Greek and Latin roots also helps unlock unfamiliar vocabulary while reading our assigned library chapter.`,
      quiz: fillQuiz(quizPool, quizTargetCount, w * 23 + d * 5, helper)
    };
  }

  // ==================== 3. GRADE 4 SCIENCE (SCI-401) ====================
  function buildGrade4Science(w, d, cleanTopic, quizTargetCount, helper) {
    const qtr = Math.ceil(w / 9);
    const std = qtr === 1 ? "4-PS3 (Energy & Circuits)" : qtr === 2 ? "4-PS4 / 4-ESS1–2 (Waves & Rocks)" : qtr === 3 ? "4-LS1 (Structures & Adaptations)" : "3-5-ETS1 (Engineering & Review)";
    const dayCard = g4DayCard(w, d, cleanTopic, std);
    const quizPool = [
      { q: "For electricity to flow continuously and light up a bulb in a simple circuit, what MUST be true?", options: ["The circuit must form a complete, unbroken CLOSED loop from battery to bulb and back", "The wire must be cut open", "Use plastic string instead of copper wire", "No power source is needed"], correct: 0, explanation: "Closed circuit = continuous conducting loop; open switch = electricity stops!" },
      { q: "Why is copper wire coated in rubber or plastic insulation?", options: ["Copper is an electrical CONDUCTOR; rubber/plastic is a safe INSULATOR that keeps current inside", "Plastic conducts electricity faster", "Copper blocks electricity", "For decoration only"], correct: 0, explanation: "Conductors (metals) carry current; insulators (rubber, wood, glass) block it safely!" },
      { q: "In a moving collision (like a fast bowling ball hitting pins), what happens to kinetic energy?", options: ["Energy TRANSFERS from the moving ball to the pins, sending them flying and creating sound!", "Energy disappears forever", "Nothing moves", "The pins freeze"], correct: 0, explanation: "Energy cannot vanish—it transfers into motion, sound, and slight heat!" },
      { q: "On a transverse wave diagram, what does AMPLITUDE (wave height) measure?", options: ["How much energy/loudness or brightness the wave carries", "How old the wave is", "Only the color blue", "The temperature of space"], correct: 0, explanation: "Higher amplitude = louder sound or bigger ocean wave; Wavelength = crest-to-crest distance!" },
      { q: "How are SEDIMENTARY rocks (where most fossils are found!) formed?", options: ["Layers of sand, mud, and minerals pressed and cemented together over time", "Melted magma cooling rapidly inside a volcano", "Freezing clouds", "Squeezing air"], correct: 0, explanation: "Igneous = cooled magma · Sedimentary = pressed layers · Metamorphic = intense heat & pressure!" },
      { q: "In undisturbed horizontal rock strata (layers), where are the OLDEST rock layers and fossils usually located?", options: ["At the BOTTOM (deposited first), with younger layers stacked on top", "Floating on top", "Only in the middle", "Randomly scrambled"], correct: 0, explanation: "Law of Superposition: bottom layers are laid down first!" },
      { q: "How do human eyes actually SEE an apple sitting on a desk?", options: ["Light reflects off the apple and enters our eyes, sending signals to our brain", "Our eyes shoot laser beams out", "Apples glow in complete pitch darkness", "Sound waves paint the apple"], correct: 0, explanation: "We see objects when light reflects off them into our eyes!" },
      { q: "What is the difference between a STRUCTURAL adaptation (like polar bear thick fur) and a BEHAVIORAL adaptation (like geese migrating south)?", options: ["Structural = a physical body feature; Behavioral = an action or instinct an animal performs", "Structural = flying south; Behavioral = sharp claws", "There is no difference", "Plants have no adaptations"], correct: 0, explanation: "Body part = Structural · Action/Habit = Behavioral!" },
      { q: "Which energy source is RENEWABLE (naturally replenished quickly)?", options: ["Solar, Wind, and Hydroelectric power", "Coal", "Crude oil", "Natural gas"], correct: 0, explanation: "Sunlight, wind, and flowing rivers replenish continually!" },
      { q: "How do you build a simple ELECTROMAGNET in a 4th-grade lab?", options: ["Wrap insulated copper wire tightly around an iron nail and connect the ends briefly to a battery", "Tie string around a plastic straw", "Put a wooden stick in water", "Freeze a paperclip"], correct: 0, explanation: "Electric current flowing through a coil generates a magnetic field!" },
      { q: "What is the difference between Weathering and Erosion?", options: ["Weathering BREAKS rock into smaller pieces; Erosion MOVES those pieces via wind, water, or ice", "Erosion melts magma", "Weathering builds skyscrapers", "They mean the exact same thing"], correct: 0, explanation: "Weathering = breaks · Erosion = takes · Deposition = drops!" },
      { q: "Why do scientists test ONLY ONE Independent Variable at a time during an experiment?", options: ["So you know for sure which single change caused the measured result", "To skip taking measurements", "To make the lab longer", "Because changing five things at once is easier"], correct: 0, explanation: "Controlled fair tests produce trustworthy scientific evidence!" }
    ];
    return {
      _hasOwnDayFocusCard: true,
      objectives: [
        `Investigate "${cleanTopic}" aligned to Grade 4 NGSS & State Science Standards (${std})`,
        "Explain energy transfer, closed electric circuits, wave amplitude/wavelength, and the Rock Cycle",
        "Classify structural vs. behavioral adaptations and design fair controlled experiments"
      ],
      anchorVerse: "Psalm 104:24 — O LORD, how manifold are thy works! In wisdom hast thou made them all.",
      bigIdea: `Grade 4 Science connects invisible forces (electricity, magnetism, light waves) with Earth's rock layers and the ingenious biological designs of plants and animals!`,
      sections: [
        dayCard,
        { stepBadge: `PART 1 · CORE SCIENCE (${std})`, heading: `How "${cleanTopic}" Works`, body: `• <strong>Energy &amp; Circuits:</strong> Faster objects carry MORE kinetic energy; electric current requires a <strong>Closed Loop</strong> of conductors (copper) wrapped in safe insulators (plastic).<br/>• <strong>Waves &amp; Geology:</strong> Wave <strong>Amplitude</strong> = height/energy; <strong>Wavelength</strong> = crest-to-crest length. The <strong>Rock Cycle</strong> links <em>Igneous</em> (cooled magma), <em>Sedimentary</em> (layered rock holding fossils), and <em>Metamorphic</em> (heat &amp; pressure)!`, keyTakeaway: "Weathering breaks · Erosion moves · Deposition drops · Closed loop = electricity flows!" },
        { stepBadge: "PART 2 · ADAPTATIONS & ENGINEERING DESIGN", heading: "Body Structures + 4-Step Engineering", body: `Living things thrive through <strong>Structural Adaptations</strong> (cactus spines, eagle talons, deep taproots) and <strong>Behavioral Adaptations</strong> (hibernation, migration). Engineers solve real problems by following: <strong>Define → Prototype → Test → Improve</strong>!`, keyTakeaway: "Every body structure in nature serves a clear survival function!" },
        { stepBadge: "PART 3 · HANDS-ON HOME LAB", heading: "Marble Collision Energy Transfer & Rock Detective!", body: `Roll a marble slowly vs. quickly into a line of 3 resting marbles on a grooved ruler—observe how faster speed transfers MORE kinetic energy! Next, examine 2 outdoor stones for grain texture, sparkle (luster), and hardness!`, keyTakeaway: "Real measurements turn science facts into firsthand discovery!" }
      ],
      workedExamples: [
        { badge: "WORKED EXAMPLE 1 · CIRCUIT TROUBLESHOOT", title: "Why Won't the Bulb Light?", problem: "A battery, copper wire, plastic paperclip, and bulb are wired in a loop, but the bulb stays dark. Why?", step1: "Check every material in the loop.", step2: "The plastic paperclip is an INSULATOR—it blocks electric current!", step3: "Replace it with a metal paperclip (conductor) to close the circuit!", pitfall: "One insulator anywhere in a series loop stops the entire circuit!" },
        { badge: "WORKED EXAMPLE 2 · ROCK LAYERS", title: "Reading Fossil Strata", problem: "Layer C is on the bottom, Layer B is middle, Layer A is on top. Which is oldest?", step1: "Sediment settles from the bottom up.", step2: "Layer C was deposited FIRST.", step3: "Layer C is oldest; Layer A is youngest!", pitfall: "Bottom = oldest (unless tectonic forces folded the rock)!" }
      ],
      wordBank: ["Conductor", "Sedimentary", "Amplitude", "Adaptation", "Erosion"],
      blanks: [
        { before: "1. A metal like copper that lets electricity flow smoothly is a ", answer: "Conductor", after: ".", hint: "Starts with C" },
        { before: "2. Layered rock formed from pressed sand and mud (where fossils form) is ", answer: "Sedimentary", after: " rock.", hint: "Starts with S" },
        { before: "3. The height of a wave showing how much energy it carries is its ", answer: "Amplitude", after: ".", hint: "Starts with A" }
      ],
      writingPrompt: `In 2–4 sentences, explain "${cleanTopic}" using Claim → Evidence → Reasoning, and describe one real-life example!`,
      writingExemplar: `Electricity only lights a bulb in a closed loop of conductors like copper, because an open gap or plastic insulator stops current flow. Similarly, in geology, sedimentary layers stack bottom-to-top while weathering breaks and erosion transports rock.`,
      quiz: fillQuiz(quizPool, quizTargetCount, w * 29 + d * 5, helper)
    };
  }

  // ==================== 4. GRADE 4 HISTORY & CIVICS (HIST-401) ====================
  function buildGrade4History(w, d, cleanTopic, quizTargetCount, helper) {
    const qtr = Math.ceil(w / 9);
    const std = qtr === 1 ? "NC.4.G.1 / 4.H.1 (Geography & Colonies)" : qtr === 2 ? "NC.4.C&G.1 (Revolution & Constitution)" : qtr === 3 ? "NC.4.H.1.3 (Expansion & Civil War)" : "NC.4.E.1 (Economics & Civic Virtue)";
    const dayCard = g4DayCard(w, d, cleanTopic, std);
    const quizPool = [
      { q: "What are the THREE major geographic regions of states like North Carolina & the Eastern Seaboard?", options: ["Mountains, Piedmont (rolling hills), and Coastal Plain", "Tundra, Rainforest, and Volcanoes", "Oceans only", "Deserts and Glaciers"], correct: 0, explanation: "Mountains (west), Piedmont (central hills/cities), and Coastal Plain (east beaches/farms)!" },
      { q: "Why did the American colonists protest British taxes like the Stamp Act with the slogan 'No Taxation Without Representation'?", options: ["Parliament taxed the colonies without allowing colonists to elect any representatives to Parliament", "Colonists hated writing letters", "Colonists wanted higher taxes", "Britain stopped selling tea"], correct: 0, explanation: "Consent of the governed is a foundational constitutional principle!" },
      { q: "What timeless truth did the Declaration of Independence (July 4, 1776) proclaim?", options: ["All people are endowed by their Creator with unalienable rights: Life, Liberty, and the pursuit of Happiness", "Kings hold unlimited authority", "Only governors have rights", "Colonies have no self-government"], correct: 0, explanation: "God-given natural rights anchor American liberty!" },
      { q: "How does the U.S. Constitution prevent any single person or branch from seizing unchecked power?", options: ["Separation of Powers (Legislative, Executive, Judicial) and Checks & Balances", "Giving one office all power", "Removing state governments", "Banning written laws"], correct: 0, explanation: "Legislative makes laws, Executive enforces laws, Judicial interprets laws!" },
      { q: "What are the first ten amendments to the U.S. Constitution (protecting freedom of religion, speech, press, and jury trial) called?", options: ["The Bill of Rights", "The Louisiana Treaty", "The Articles of Confederation", "The Mayflower Compact"], correct: 0, explanation: "Ratified in 1791 to safeguard citizens' core freedoms!" },
      { q: "Who leads the Executive Branch of a STATE government (mirroring the U.S. President)?", options: ["The Governor", "The Mayor", "A Supreme Court Justice", "A Senator"], correct: 0, explanation: "Local = Mayor · State = Governor · National = President!" },
      { q: "Which 1803 purchase under President Thomas Jefferson doubled the geographic size of the United States?", options: ["The Louisiana Purchase", "The Treaty of Paris", "The Homestead Act", "The Stamp Act"], correct: 0, explanation: "Bought from France for $15 million (~3 cents an acre!), opening the American West!" },
      { q: "What did the 13th Amendment (1865) permanently accomplish?", options: ["Abolished slavery throughout the entire United States", "Created state parks", "Established the Air Force", "Built the Erie Canal"], correct: 0, explanation: "13th ended slavery, 14th guaranteed equal citizenship, 15th protected voting rights!" },
      { q: "In personal finance and economics, what is a BUDGET?", options: ["A wise written plan telling every dollar where to go (Give, Save, Spend) before you spend it", "Spending every dollar instantly", "Ignoring bills", "Borrowing money for toys"], correct: 0, explanation: "Budgeting prevents debt and builds lifelong financial stewardship!" },
      { q: "What is an ENTREPRENEUR?", options: ["Someone who spots a real community need and takes initiative to start an honest business serving customers", "Someone who never works", "A geographic map", "A federal judge"], correct: 0, explanation: "Entrepreneurs create jobs, solve problems, and grow state economies!" },
      { q: "What are the THREE New England, Middle, and Southern colonial regions known for?", options: ["New England: shipbuilding/timber · Middle: 'breadbasket' grains/trade · Southern: warm-climate agriculture", "All three had identical icy climates", "None farmed or traded", "All three were in California"], correct: 0, explanation: "Geography and climate shaped each colonial region's economy!" },
      { q: "Why is studying PRIMARY SOURCES (letters, speeches, constitutions) so valuable in 4th-grade history?", options: ["They let us hear actual eyewitnesses in their own words without modern distortion", "They replace maps completely", "They are always fictional stories", "They hide historical dates"], correct: 0, explanation: "Primary sources let historians verify truth firsthand!" }
    ];
    return {
      _hasOwnDayFocusCard: true,
      objectives: [
        `Master "${cleanTopic}" aligned to Grade 4 State History, Civics & Economics Standards (${std})`,
        "Trace Colonial America, the American Revolution, the U.S. Constitution, Civil War & Reconstruction",
        "Compare State vs. Federal government branches and practice personal budgeting & entrepreneurship"
      ],
      anchorVerse: "Proverbs 14:34 — Righteousness exalteth a nation.",
      bigIdea: `Grade 4 History & Civics connects your own state's geography and story right into the great American drama—from Colonial villages and the Constitution to freedom, invention, and wise financial stewardship!`,
      sections: [
        dayCard,
        { stepBadge: `PART 1 · HISTORY & CONSTITUTIONAL CIVICS (${std})`, heading: `Understanding "${cleanTopic}"`, body: `• <strong>Three Levels & Three Branches:</strong> Both Federal (President/Congress/Courts) and State (<strong>Governor</strong>/General Assembly/State Courts) divide power through <strong>Separation of Powers</strong> and <strong>Checks &amp; Balances</strong>!<br/>• <strong>Arc of American Liberty:</strong> 13 Colonies → 1776 Declaration of Independence → 1787 Constitution &amp; 1791 Bill of Rights → Louisiana Purchase → Civil War &amp; 13th/14th/15th Amendments → Modern Civil Rights!`, keyTakeaway: "Constitutional freedom depends on limited government, rule of law, and virtuous citizens!" },
        { stepBadge: "PART 2 · STATE GEOGRAPHY & SMART ECONOMICS", heading: "Regions, Entrepreneurship & Budgeting", body: `Geography (Mountains, Piedmont, Coastal Plain) shapes farming, industry, and trade! Pair historical literacy with wise economics: <strong>Entrepreneurs</strong> solve real needs, and smart families budget <strong>Give → Save → Spend</strong> while avoiding unnecessary debt!`, keyTakeaway: "Geography explains WHERE history happens; economics explains HOW families thrive!" },
        { stepBadge: "PART 3 · HANDS-ON HOME RESEARCH LAB", heading: "My State Fact & Constitution Map!", body: `Look up your own state's capital city, current Governor, state bird, and 3 geographic regions—then explain to Mom or Dad why the 1st Amendment protects religious freedom and free speech!`, keyTakeaway: "Connecting national history to your own home state brings civics alive!" }
      ],
      workedExamples: [
        { badge: "CIVICS CHECK 1", title: "How Checks & Balances Work", problem: "Congress passes a bill. How can the Executive Branch check it, and how can Congress respond?", step1: "The President (Executive) can VETO the bill if he believes it is unwise.", step2: "Congress (Legislative) can override a veto with a 2/3 supermajority vote.", step3: "And the Supreme Court (Judicial) can strike down any law that violates the Constitution!", pitfall: "No single branch gets the final unchecked say!" },
        { badge: "ECONOMICS CHECK 2", title: "Kid Budget Plan ($20 Earned)", problem: "You earn $20 mowing/helping. Design a wise Give–Save–Spend budget.", step1: "Give 10% ($2) generously.", step2: "Save 40% ($8) toward a big goal.", step3: "Spend up to $10 thoughtfully—zero debt!", pitfall: "Always decide your Give & Save amounts BEFORE spending!" }
      ],
      wordBank: ["Constitution", "Governor", "Primary", "Entrepreneur", "Budget"],
      blanks: [
        { before: "1. Separation of Powers and the Bill of Rights are part of the U.S. ", answer: "Constitution", after: ".", hint: "Starts with C" },
        { before: "2. The elected head of a state's executive branch is the ", answer: "Governor", after: ".", hint: "Starts with G" },
        { before: "3. A written plan guiding how you Give, Save, and Spend money is a ", answer: "Budget", after: ".", hint: "Starts with B" }
      ],
      writingPrompt: `In 2–4 clear sentences, explain "${cleanTopic}" and tell why Checks & Balances or Primary Sources matter in American history.`,
      writingExemplar: `In "${cleanTopic}", primary sources let us examine historical events firsthand, while the U.S. Constitution protects citizens' God-given liberty through Separation of Powers, Checks and Balances, and the Bill of Rights.`,
      quiz: fillQuiz(quizPool, quizTargetCount, w * 37 + d * 9, helper)
    };
  }

  // ==================== 5. GRADE 4 BIBLE (THEO-401) ====================
  function buildGrade4Bible(w, d, cleanTopic, quizTargetCount, helper) {
    const dayCard = g4DayCard(w, d, cleanTopic, "CIA.THEO.4 (Worldview & Scripture)");
    const quizPool = [
      { q: "What three simple steps unlock accurate Bible study (Inductive Bible Study)?", options: ["Observe (what does it say?) → Interpret (what does it mean in context?) → Apply (how do I live it out?)", "Skip → Guess → Close", "Read 1 word without context", "Memorize page numbers only"], correct: 0, explanation: "Observe → Interpret → Apply keeps us faithful to Scripture's real meaning!" },
      { q: "What does Micah 6:8 call God's people to practice every day?", options: ["Do justly, love mercy, and walk humbly with your God", "Seek fame and pride", "Ignore neighbors", "Win every argument angrily"], correct: 0, explanation: "Justice, mercy, and humility summarize godly character!" },
      { q: "How does the Gospel of Mark portray Jesus throughout its fast-paced chapters?", options: ["As the powerful Servant-King who came not to be served, but to serve and give His life as a ransom for many", "As an ordinary traveler only", "As a Roman emperor", "As a fictional legend"], correct: 0, explanation: "Mark 10:45 is the heartbeat verse of the Gospel of Mark!" },
      { q: "In the Book of Daniel, how did Daniel honor God while serving in Babylon?", options: ["With excellence in his work, fearless prayer, and unwavering honesty even under pressure", "By hiding his faith completely", "By breaking his promises", "By being lazy at work"], correct: 0, explanation: "Daniel combined top-tier excellence with unshakeable devotion to God!" },
      { q: "What does Proverbs teach about wisdom, diligence, and choosing friends?", options: ["Walking with wise friends makes you wiser; diligence and honest speech bring lasting blessing", "Friends have no effect on character", "Shortcuts beat hard work", "Loud boasting equals wisdom"], correct: 0, explanation: "Proverbs 13:20: 'He that walketh with wise men shall be wise.'" },
      { q: "In Philippians 4:6–8, what practical cure does Paul give for worry and anxiety?", options: ["Bring everything to God in prayer with thanksgiving, and focus your mind on what is true, honorable, and lovely", "Worry harder all night", "Never tell anyone", "Give up hope"], correct: 0, explanation: "Prayer + gratitude invites God's peace to guard our hearts and minds!" },
      { q: "In the Book of James, what does 'taming the tongue' teach about our words?", options: ["Just like a tiny rudder steers a huge ship, kind truthful words guide relationships toward peace", "Words don't matter at all", "Only actions count, never words", "Speak before thinking"], correct: 0, explanation: "James 3 reminds us our words carry real power to build up or tear down!" },
      { q: "What did Nehemiah combine when rebuilding Jerusalem's broken walls in just 52 days?", options: ["Earnest prayer + organized teamwork + steadfast courage despite opposition", "Complaining without working", "Working completely alone", "Quitting at the first insult"], correct: 0, explanation: "Nehemiah modeled prayerful leadership and disciplined teamwork!" },
      { q: "What does God's attribute of IMMUTABILITY / FAITHFULNESS mean?", options: ["God's good character and promises never change—He is completely trustworthy forever", "God changes His mind randomly", "God forgets His promises", "Only history matters"], correct: 0, explanation: "Malachi 3:6 & Hebrews 13:8 affirm God's unchanging faithfulness!" },
      { q: "In Romans 12:2, what does 'renewing your mind' mean for a 4th-grade scholar?", options: ["Shaping how you think by God's truth rather than blindly copying every crowd trend", "Memorizing nothing", "Ignoring schoolwork", "Copying whatever is popular"], correct: 0, explanation: "Biblical discernment helps us think clearly and courageously!" },
      { q: "Which missionary pioneers showed sacrificial love by translating Scripture and serving orphans?", options: ["Hudson Taylor and Amy Carmichael", "Julius Caesar", "Napoleon", "Blackbeard"], correct: 0, explanation: "Church history is filled with humble heroes who lived out the Gospel!" },
      { q: "How did the printing press during the Reformation transform everyday Christian families?", options: ["It made affordable Bibles available in everyday languages so families could read Scripture at home", "It banned reading", "It hid the Gospels", "It only printed newspapers"], correct: 0, explanation: "Reading God's Word firsthand in our own language is a priceless gift!" }
    ];
    return {
      _hasOwnDayFocusCard: true,
      objectives: [
        `Study "${cleanTopic}" using the 3-step Bible Study Method (Observe → Interpret → Apply)`,
        "Trace God's attributes, Proverbs wisdom, the Prophets, and the Gospel of Mark",
        "Connect Scripture to everyday courage, honesty, gratitude, and serving others"
      ],
      anchorVerse: "Micah 6:8 — What doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
      bigIdea: `Grade 4 Bible equips you to read Scripture for yourself—discovering God's unchanging character, Jesus's servant leadership in Mark, and practical wisdom from Proverbs and James!`,
      sections: [
        dayCard,
        { stepBadge: `PART 1 · OBSERVE & INTERPRET (${cleanTopic.toUpperCase()})`, heading: "Reading Scripture Like a 4th-Grade Scholar", body: `Open the built-in <strong>Scripture Hub</strong> to read today's passage in Easy-to-Read English alongside Classic KJV! Ask: <strong>1. Observe</strong> (who is speaking, what happened?), <strong>2. Interpret</strong> (what does this show about God's attributes and promises?), and <strong>3. Apply</strong> (how does this guide my choices today?).`, keyTakeaway: "Observe → Interpret in Context → Apply With Humility!" },
        { stepBadge: "PART 2 · CHARACTER IN ACTION", heading: "Justice, Mercy, Humility & Taming the Tongue", body: `From <strong>Daniel's</strong> excellence in Babylon and <strong>Nehemiah's</strong> prayerful teamwork to <strong>Jesus</strong> the Servant-King in Mark 10:45, God calls 4th graders to combine sharp minds with humble, courageous hearts!`, keyTakeaway: "True greatness in God's Kingdom looks like humble, truthful service!" }
      ],
      workedExamples: [
        { badge: "BIBLE STUDY EXAMPLE 1", title: "Applying Philippians 4:6–8", problem: "You feel nervous before a big test or speech. How do you apply Philippians 4?", step1: "Pause and pray honestly—tell God what feels stressful.", step2: "Name 3 specific things you're thankful for right now.", step3: "Replace fearful thoughts with truth: 'I prepared faithfully and God is with me!'", pitfall: "Peace grows when we bring worries to God instead of replaying them alone!" },
        { badge: "PROVERBS CHECK 2", title: "Choosing Wise Friends", problem: "How does Proverbs 13:20 guide friendships?", step1: "Notice how friends' habits rub off on our words and attitude.", step2: "Seek friends who encourage honesty, kindness, and hard work—and BE that friend to others!", step3: "Wise companions sharpen each other for life!", pitfall: "Being kind to everyone doesn't mean copying unwise choices!" }
      ],
      wordBank: ["Observe", "Humility", "Servant", "Wisdom", "Integrity"],
      blanks: [
        { before: "1. The first step of Inductive Bible Study—looking closely at what the text actually says—is ", answer: "Observe", after: ".", hint: "Starts with O" },
        { before: "2. Micah 6:8 calls us to do justice, love mercy, and walk with ", answer: "Humility", after: ".", hint: "Starts with H" },
        { before: "3. In Mark 10:45, Jesus came as a ", answer: "Servant", after: "-King to give His life for many.", hint: "Starts with S" }
      ],
      writingPrompt: `In 2–4 clear sentences, share what "${cleanTopic}" shows about God's character and one real way you can live it out this week.`,
      writingExemplar: `Studying "${cleanTopic}" reminds me that God is unchangingly faithful and calls us to combine wisdom with humility, truthful words, and courageous service toward others.`,
      quiz: fillQuiz(quizPool, quizTargetCount, w * 19 + d * 7, helper)
    };
  }

  window.ACADEMY_GRADE_CURRICULA[4] = function (course, wNum, dayIdx, cleanTopic, quizTargetCount, helper) {
    const dept = (course.department || "").toLowerCase();
    const code = (course.code || "").toUpperCase();
    if (dept.includes("math") || code.startsWith("MATH")) return buildGrade4Math(wNum, dayIdx, cleanTopic, quizTargetCount, helper);
    if (dept.includes("literature") || code.startsWith("ELA") || code.startsWith("LIT")) return buildGrade4Ela(wNum, dayIdx, cleanTopic, quizTargetCount, helper);
    if (dept.includes("science") || code.startsWith("SCI")) return buildGrade4Science(wNum, dayIdx, cleanTopic, quizTargetCount, helper);
    if (dept.includes("history") || code.startsWith("HIST")) return buildGrade4History(wNum, dayIdx, cleanTopic, quizTargetCount, helper);
    if (dept.includes("theology") || code.startsWith("THEO")) return buildGrade4Bible(wNum, dayIdx, cleanTopic, quizTargetCount, helper);
    return null; // Electives (Coding, ASL, Art, Music, Life Skills, Spanish, PE) auto-scale to Grade 4!
  };
})();
