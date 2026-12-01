// Christ Infinity Academy — Dedicated Pre-K (Ages 3–5, Grade -1) Deep Curriculum Module
// Joyful, developmentally calibrated 36-week Pre-K instruction across ALL 5 Core Subjects:
// Bible Stories & God's Love (THEO-PK), Counting/Shapes/Sorting (MATH-PK), ABC Letters & Storytime (LIT-PK),
// Nature/Animals/Five Senses (SCI-PK), and Family/Helpers/Kindness (HIST-PK).

(function () {
  window.ACADEMY_GRADE_CURRICULA = window.ACADEMY_GRADE_CURRICULA || {};

  function shuffleQ(qObj, seed, helper) {
    if (helper && typeof helper.shuffleQuestionOptions === "function") {
      return helper.shuffleQuestionOptions(qObj, seed);
    }
    return qObj;
  }

  function fillQuiz(pool, targetCount, seedBase, helper) {
    const out = [];
    for (let i = 0; i < targetCount; i++) {
      const base = pool[i % pool.length];
      out.push(shuffleQ(base, seedBase + i * 13, helper));
    }
    return out;
  }

  function pkDayBanner(wNum, dayIdx, cleanTopic, subjectWord) {
    const days = [
      { badge: "MONDAY · PRE-K PLAY & DISCOVER (DAY 1)", title: `Welcome to Week ${wNum}: Let's Explore "${cleanTopic}"!`, text: `Sit close together with Mom or Dad! Tap <strong>Listen</strong> to hear today's joyful Pre-K story and point to the pictures for <strong>${cleanTopic}</strong>.`, tip: `Monday Goal: Smile, listen, and meet today's ${subjectWord} idea together!` },
      { badge: "TUESDAY · SING, CLAP & SAY IT OUT LOUD (DAY 2)", title: `Tuesday Rhyme & Play: "${cleanTopic}"`, text: `Pre-K learners remember best through songs, clapping, and big smiles! Say the words for <strong>${cleanTopic}</strong> out loud together and point to each picture.`, tip: `Tuesday Goal: Say, clap, and trace today's idea with happy energy!` },
      { badge: "WEDNESDAY · HANDS-ON HOME PLAY LAB (DAY 3)", title: `Wednesday Little Hands Lab: "${cleanTopic}"`, text: `Time to play and build! Use crayons, blocks, snacks, or a quick walk around the house to touch and spot <strong>${cleanTopic}</strong> in real life.`, tip: `Wednesday Goal: Touch, sort, build, or draw "${cleanTopic}" with real toys!` },
      { badge: "THURSDAY · STORY & REVIEW CIRCLE (DAY 4)", title: `Thursday Cozy Review: You're Doing Great on "${cleanTopic}"!`, text: `Let's look back at <strong>${cleanTopic}</strong> and let your little scholar be the teacher—ask them to point to their favorite picture or sing the rhyme!`, tip: `Thursday Goal: Build joyful confidence before Friday's Little Star Check!` },
      { badge: "FRIDAY · LITTLE GRIFFIN STAR CELEBRATION (DAY 5)", title: `Friday Celebration: Week ${wNum} Little Griffin Stars!`, text: `Happy Friday, Little Griffin! Read the fun picture questions aloud together—no rush, plenty of high-fives, and celebrate finishing Week ${wNum}!`, tip: `Friday Goal: Celebrate a wonderful Pre-K week with big hugs and stars!` }
    ];
    const d = days[dayIdx % 5];
    return { stepBadge: d.badge, heading: d.title, body: d.text, keyTakeaway: d.tip };
  }

  // =========================================================================
  // 1. PRE-K MATH (MATH-PK) — COUNTING 1–10, COLORS, SHAPES, SORTING & PATTERNS
  // =========================================================================
  function buildPreKMath(w, d, cleanTopic, quizTargetCount, helper) {
    const dayCard = pkDayBanner(w, d, cleanTopic, "math");
    const emList = ["🍎", "⭐", "🐥", "🐻", "🌼"];
    const nmList = ["apples", "stars", "chicks", "teddy bears", "flowers"];
    const em = emList[d % emList.length];
    const nm = nmList[d % nmList.length];

    // Weeks 1–10: Counting 1 to 10 with fingers & pictures
    if (w <= 10) {
      const targetNum = Math.min(10, Math.max(1, w));
      const nextNum = Math.min(10, targetNum + 1);
      const prevNum = Math.max(1, targetNum - 1);
      let row = "";
      for (let i = 0; i < targetNum; i++) row += `${em} `;
      const quizPool = [
        { q: `Point and count together: ${row.trim()} — How many ${nm} do you see?`, options: [`${targetNum}`, `${nextNum === targetNum ? targetNum - 1 : nextNum}`, `${prevNum === targetNum ? 2 : prevNum}`, `${targetNum <= 5 ? 9 : 2}`], correct: 0, explanation: `Touch each one slowly: 1 up to ${targetNum}!` },
        { q: `Count the shiny stars: ⭐ ⭐ ⭐ — How many stars?`, options: ["3", "1", "5", "8"], correct: 0, explanation: "1, 2, 3 — three shiny stars!" },
        { q: `Count the red apples: 🍎 🍎 — How many apples?`, options: ["2", "4", "1", "5"], correct: 0, explanation: "1, 2 — two red apples!" },
        { q: `Hold up ONE whole hand! How many fingers are on ONE hand?`, options: ["5 fingers", "2 fingers", "1 finger", "10 fingers"], correct: 0, explanation: "Count them together: 1, 2, 3, 4, 5 fingers!" },
        { q: `Which group shows JUST ONE (1) teddy bear?`, options: ["🐻", "🐻 🐻", "🐻 🐻 🐻", "🐻 🐻 🐻 🐻"], correct: 0, explanation: "🐻 is 1 single teddy bear!" },
        { q: `Count the yellow chicks: 🐥 🐥 🐥 🐥 — How many chicks?`, options: ["4", "2", "1", "6"], correct: 0, explanation: "Point and count: 1, 2, 3, 4 baby chicks!" },
        { q: `What number comes right after 2 when we count? (1, 2, ___)`, options: ["3", "1", "5", "8"], correct: 0, explanation: "1, 2, 3! Three comes right after two!" },
        { q: `How many total fingers are on BOTH of your hands together?`, options: ["10 fingers", "3 fingers", "2 fingers", "1 finger"], correct: 0, explanation: "5 fingers on one hand + 5 on the other hand = 10 fingers!" }
      ];
      return {
        _hasOwnDayFocusCard: true,
        objectives: [
          `Point and count out loud up to ${targetNum} touching ONE object for EACH number`,
          `Show the number ${targetNum} on your fingers or with blocks and toys`,
          `Enjoy number songs and notice numbers around the house`
        ],
        anchorVerse: "Psalm 147:4 — God counts every star in the sky and knows them by name!",
        bigIdea: `Today we celebrate the number <strong>${targetNum}</strong>! Touch each picture slowly with your finger: ${row.trim()} — there are <strong>${targetNum} ${nm}</strong>!`,
        sections: [
          dayCard,
          {
            stepBadge: `PART 1 · MEET NUMBER ${targetNum}`,
            heading: `Touch & Count to ${targetNum}!`,
            body: `Put your finger on each picture and count slowly out loud:<br/><br/>
              <span style="font-size:1.5rem; letter-spacing:4px;">${row.trim()}</span><br/><br/>
              <strong>Total = ${targetNum} ${nm}!</strong> Now clap your hands <strong>${targetNum}</strong> times together: <em>1${targetNum > 1 ? `, 2${targetNum > 2 ? ` ... ${targetNum}!` : "!"}` : "!"}</em>`,
            keyTakeaway: `Touch ONE object for EACH number you say—the last number tells how many!`
          },
          {
            stepBadge: "PART 2 · LITTLE HANDS PLAY LAB",
            heading: "Snack & Toy Counting Game",
            body: `Grab a handful of Cheerios, blueberries, crackers, or blocks. Ask your little scholar to line up <strong>${targetNum}</strong> snacks on a napkin and count them one by one before eating!`,
            keyTakeaway: "Counting real snacks and toys builds rock-solid Pre-K number sense!"
          }
        ],
        examples: [
          { badge: "PRE-K EXAMPLE 1", title: `Counting ${targetNum} ${nm}`, problem: `Count: ${row.trim()}`, step1: "Put your finger on the first picture and say '1'.", step2: `Keep sliding your finger one by one all the way to '${targetNum}'.`, step3: `Say it proudly: "${targetNum} ${nm}!"` },
          { badge: "PRE-K EXAMPLE 2", title: "Show It With Fingers", problem: `Can you show ${Math.min(5, targetNum)} on one hand?`, step1: "Hold up your hand like a high-five.", step2: `Count up ${Math.min(5, targetNum)} fingers slowly.`, step3: "Give Mom or Dad a high-five!" }
        ],
        practiceSet: [
          { prompt: `Count out loud: ${row.trim()}`, hint: "Touch one picture for each number!", answer: `${targetNum}` },
          { prompt: `Clap ${targetNum} times and jump ${Math.min(5, targetNum)} times!`, hint: "Count each clap out loud!", answer: `${targetNum} claps` }
        ],
        writingPrompt: `Trace the number ${targetNum} in the air with your finger, then draw ${targetNum} happy dots or stickers on paper!`,
        quiz: fillQuiz(quizPool, quizTargetCount, w * 31 + d * 7, helper)
      };
    }

    // Weeks 11–18: Colors, Sorting & Matching
    if (w <= 18) {
      const quizPool = [
        { q: "Which group puts ONLY the red apples together?", options: ["🍎 🍎 🍎", "🍎 ⭐ 🍌", "🔵 🟡 🟢", "🚗 🐶 🍌"], correct: 0, explanation: "Sorting by color puts all the red apples in one matching group!" },
        { q: "Which item is the BIGGEST?", options: ["🐘 Elephant", "🐜 Tiny Ant", "🐝 Bee", "🍓 Strawberry"], correct: 0, explanation: "An elephant is much bigger than an ant, bee, or strawberry!" },
        { q: "Which two items BELONG TOGETHER as a matching pair?", options: ["👟 Left shoe & 👟 Right shoe", "🍌 Banana & 🚗 Car", "🐟 Fish & 🧦 Sock", "⭐ Star & 🥄 Spoon"], correct: 0, explanation: "Two shoes make a matching pair!" },
        { q: "What color is a sunny yellow banana 🍌?", options: ["Yellow", "Blue", "Purple", "Black"], correct: 0, explanation: "Bananas and suns are bright yellow!" },
        { q: "What color is a green frog 🐸 and green leaf 🍃?", options: ["Green", "Red", "Orange", "Pink"], correct: 0, explanation: "Frogs and leaves are green!" },
        { q: "If we sort toys by SIZE, where does a big teddy bear go?", options: ["In the BIG toys basket", "In the TINY beads cup", "In the refrigerator", "In the bathtub"], correct: 0, explanation: "Big toys go together in the BIG group!" }
      ];
      return {
        _hasOwnDayFocusCard: true,
        objectives: [
          `Explore "${cleanTopic}" by naming colors and matching objects that go together`,
          "Sort everyday toys and snacks into groups by color, size, or kind",
          "Compare BIG vs. SMALL and SAME vs. DIFFERENT"
        ],
        anchorVerse: "Genesis 1:31 — God saw everything He had made, and it was very good!",
        bigIdea: `Sorting means putting things that match together—like putting all the <strong>red</strong> blocks in one pile and all the <strong>blue</strong> blocks in another pile!`,
        sections: [
          dayCard,
          {
            stepBadge: "PART 1 · SAME, DIFFERENT & SORTING",
            heading: `Sorting Fun: "${cleanTopic}"`,
            body: `Look at these colorful groups:<br/><br/>
              <strong>Red Group:</strong> 🍎 🍓 ❤️ &nbsp;·&nbsp; <strong>Yellow Group:</strong> 🍌 ⭐ 🐥 &nbsp;·&nbsp; <strong>Green Group:</strong> 🐸 🍃 🍏<br/><br/>
              We can sort by <strong>Color</strong> (red vs. blue), by <strong>Size</strong> (big vs. little), or by <strong>Kind</strong> (animals vs. cars)!`,
            keyTakeaway: "When things share a color, shape, or size, they belong in the same sorting group!"
          },
          {
            stepBadge: "PART 2 · LAUNDRY & TOY SORT LAB",
            heading: "Real-Life Pre-K Sorting Helper",
            body: `Give your child 6 socks or 8 colorful blocks and two bowls. Ask: <em>"Can you put all the blue ones in Bowl 1 and the other colors in Bowl 2?"</em> Celebrate every match!`,
            keyTakeaway: "Sorting builds early logic, attention, and math readiness!"
          }
        ],
        examples: [
          { badge: "PRE-K EXAMPLE 1", title: "Sorting by Color", problem: "Where does a red strawberry 🍓 go?", step1: "Look at the color: bright RED!", step2: "Find the red bowl with 🍎.", step3: "Put 🍓 right with 🍎!" },
          { badge: "PRE-K EXAMPLE 2", title: "Big vs. Little", problem: "Which is bigger: a teddy bear 🐻 or a button ⚪?", step1: "Hold them side by side.", step2: "The teddy bear takes up way more space.", step3: "The teddy bear is BIG and the button is LITTLE!" }
        ],
        practiceSet: [
          { prompt: "Find 3 RED things and 3 BLUE things in your room!", hint: "Look at toys, books, or clothes!", answer: "3 red + 3 blue items sorted" },
          { prompt: "Which one does NOT belong: 🍎 🍌 🍇 🚗?", hint: "Three are yummy fruits!", answer: "🚗 Car (the other 3 are fruits)" }
        ],
        writingPrompt: "Draw a big circle with your favorite color crayon and draw 3 things that are that same color!",
        quiz: fillQuiz(quizPool, quizTargetCount, w * 29 + d * 11, helper)
      };
    }

    // Weeks 19–27: Basic 2D Shapes & Simple AB Patterns
    if (w <= 27) {
      const quizPool = [
        { q: "Which shape is ROUND like a ball, pizza, or wheel with ZERO corners? ⚪", options: ["Circle", "Square", "Triangle", "Rectangle"], correct: 0, explanation: "A circle goes round and round with 0 corners!" },
        { q: "Which shape has 3 pointy corners and 3 sides like a slice of pizza? 🔺", options: ["Triangle", "Circle", "Oval", "Star"], correct: 0, explanation: "Tri- means 3! A triangle has 3 sides and 3 corners." },
        { q: "Which shape has 4 EQUAL sides like a cracker or window? 🟦", options: ["Square", "Circle", "Triangle", "Heart"], correct: 0, explanation: "A square has 4 equal sides and 4 corners!" },
        { q: "What comes NEXT in this happy pattern? 🍎 ⭐ 🍎 ⭐ 🍎 ___", options: ["⭐ Star", "🍎 Apple", "🚗 Car", "🐸 Frog"], correct: 0, explanation: "Apple, Star, Apple, Star, Apple... STAR comes next!" },
        { q: "What comes NEXT in this color pattern? 🔴 🔵 🔴 🔵 🔴 ___", options: ["🔵 Blue", "🔴 Red", "🟢 Green", "🟡 Yellow"], correct: 0, explanation: "Red, Blue, Red, Blue, Red... BLUE comes next!" },
        { q: "Which shape looks like a door or a book (2 long sides and 2 short sides)?", options: ["Rectangle", "Circle", "Triangle", "Diamond"], correct: 0, explanation: "A rectangle has 4 corners with 2 long sides and 2 short sides!" }
      ];
      return {
        _hasOwnDayFocusCard: true,
        objectives: [
          "Spot and name Circles, Squares, Triangles, and Rectangles in everyday life",
          "Continue simple repeating AB patterns (Red–Blue–Red–Blue, Clap–Stomp–Clap–Stomp)",
          "Build fun shapes using craft sticks, Play-Doh, or crayons"
        ],
        anchorVerse: "Proverbs 3:19 — By wisdom the Lord laid the earth's foundations with beautiful order!",
        bigIdea: `Shapes and patterns are EVERYWHERE! A <strong>Circle</strong> is round ⚪, a <strong>Triangle</strong> has 3 sides 🔺, a <strong>Square</strong> has 4 equal sides 🟦, and a <strong>Pattern</strong> repeats over and over like 🍎⭐🍎⭐!`,
        sections: [
          dayCard,
          {
            stepBadge: "PART 1 · MEET OUR 4 PRE-K SHAPES",
            heading: `Shapes & Patterns: "${cleanTopic}"`,
            body: `Point to each shape and trace it in the air:<br/><br/>
              ⚪ <strong>Circle:</strong> Round and round, zero corners (clock, plate, wheel)!<br/>
              🔺 <strong>Triangle:</strong> 3 straight sides and 3 corners (pizza slice, roof)!<br/>
              🟦 <strong>Square:</strong> 4 equal sides and 4 corners (cracker, block)!<br/>
              ▬ <strong>Rectangle:</strong> 2 long sides and 2 short sides (door, book)!`,
            keyTakeaway: "Shapes live all around your house—go on a shape treasure hunt!"
          },
          {
            stepBadge: "PART 2 · CLAP-STOMP PATTERN DANCE",
            heading: "Repeat After Me: AB Patterns!",
            body: `Stand up and do this pattern together: <strong>CLAP 👏 → STOMP 🦶 → CLAP 👏 → STOMP 🦶 → CLAP 👏 → What's next? STOMP 🦶!</strong> That's a repeating AB pattern!`,
            keyTakeaway: "A pattern repeats in the exact same order so you can guess what comes next!"
          }
        ],
        examples: [
          { badge: "PRE-K EXAMPLE 1", title: "Shape Detective", problem: "What shape is a round dinner plate?", step1: "Trace around the edge with your finger.", step2: "Does it have any pointy corners? No!", step3: "It's a CIRCLE!" },
          { badge: "PRE-K EXAMPLE 2", title: "Finish the Pattern", problem: "🍎 🍌 🍎 🍌 🍎 ___", step1: "Say it like a song: Apple, Banana, Apple, Banana, Apple...", step2: "What word always follows Apple?", step3: "BANANA 🍌!" }
        ],
        practiceSet: [
          { prompt: "Walk around the room and touch 1 Circle, 1 Square, and 1 Rectangle!", hint: "Check a clock, a book, and a pillow!", answer: "Found 3 real-world shapes!" },
          { prompt: "What comes next: ⭐ 🌙 ⭐ 🌙 ⭐ ___?", hint: "Star, Moon, Star, Moon, Star...", answer: "🌙 Moon!" }
        ],
        writingPrompt: "Draw a silly Shape Robot using a Circle head, a Square tummy, and Triangle hat!",
        quiz: fillQuiz(quizPool, quizTargetCount, w * 37 + d * 5, helper)
      };
    }

    // Weeks 28–36: More/Less, Simple 1-More/1-Less, Kindergarten Readiness
    const quizPool = [
      { q: "Which group has MORE stars? Group A: ⭐⭐⭐⭐⭐  or  Group B: ⭐⭐", options: ["Group A (5 stars)", "Group B (2 stars)", "They are equal", "Zero stars"], correct: 0, explanation: "5 stars is MORE than 2 stars!" },
      { q: "You have 2 apples 🍎🍎 and Mom gives you 1 MORE apple 🍎. How many apples now?", options: ["3 apples", "1 apple", "5 apples", "0 apples"], correct: 0, explanation: "2 and 1 more makes 3!" },
      { q: "Which position word means ON TOP OF the table?", options: ["Above / On", "Under", "Behind", "Inside"], correct: 0, explanation: "Putting a cup ON the table places it on top!" },
      { q: "Count all the way from 1 to 10! What number comes right after 9?", options: ["10", "5", "2", "1"], correct: 0, explanation: "1, 2, 3, 4, 5, 6, 7, 8, 9, 10!" },
      { q: "You have 3 cookies 🍪🍪🍪 and eat 1 cookie. How many cookies are left?", options: ["2 cookies", "5 cookies", "10 cookies", "0 cookies"], correct: 0, explanation: "3 take away 1 leaves 2 yummy cookies!" },
      { q: "Which group has FEWER (less) chicks? 🐥  or  🐥🐥🐥🐥", options: ["🐥 (1 chick)", "🐥🐥🐥🐥 (4 chicks)", "Same amount", "10 chicks"], correct: 0, explanation: "1 is fewer than 4!" }
    ];
    return {
      _hasOwnDayFocusCard: true,
      objectives: [
        "Compare groups using MORE, FEWER, and SAME",
        "Practice joyful '1 More' and '1 Less' stories with snacks and fingers",
        "Count confidently from 1 to 10 (and explore up to 20!) for Kindergarten Readiness"
      ],
      anchorVerse: "Philippians 4:13 — With Jesus helping me, I am growing strong and ready!",
      bigIdea: `Adding <strong>1 more</strong> makes a group bigger, and taking <strong>1 away</strong> makes it smaller! Practicing More, Fewer, and Counting 1–10 gets you 100% ready for Kindergarten!`,
      sections: [
        dayCard,
        {
          stepBadge: "PART 1 · MORE, FEWER & ONE MORE",
          heading: `Kindergarten Math Readiness: "${cleanTopic}"`,
          body: `Look at these two plates:<br/>
            Plate 1: 🍎 🍎 🍎 🍎 (<strong>4 apples</strong>) &nbsp;vs.&nbsp; Plate 2: 🍎 🍎 (<strong>2 apples</strong>)<br/><br/>
            Plate 1 has <strong>MORE</strong>! Plate 2 has <strong>FEWER</strong>! And if you put <strong>1 more</strong> apple on Plate 2, 2 becomes <strong>3</strong>!`,
          keyTakeaway: "One more means the very next counting number up!"
        },
        {
          stepBadge: "PART 2 · TEDDY BEAR STORY PLAY",
          heading: "Act Out Math Stories!",
          body: `Line up 3 stuffed animals for a picnic. Say: <em>"3 friends are at the picnic. 1 more friend walks up! Let's count how many now: 1, 2, 3, 4!"</em>`,
          keyTakeaway: "Acting out math stories with toys makes addition and subtraction super natural!"
        }
      ],
      examples: [
        { badge: "PRE-K EXAMPLE 1", title: "1 More Story", problem: "2 ducks are swimming 🐥🐥. 1 more jumps in 🐥. How many ducks?", step1: "Hold up 2 fingers.", step2: "Pop up 1 more finger.", step3: "Count them: 1, 2, 3 ducks!" },
        { badge: "PRE-K EXAMPLE 2", title: "Who Has More?", problem: "5 stars ⭐⭐⭐⭐⭐ vs. 2 stars ⭐⭐", step1: "Count the first group: 5.", step2: "Count the second group: 2.", step3: "5 is MORE than 2!" }
      ],
      practiceSet: [
        { prompt: "Hold up 3 fingers, then pop up 1 more finger. How many?", hint: "Count all fingers standing up!", answer: "4 fingers" },
        { prompt: "Count out loud all the way from 1 to 10!", hint: "Clap on 10!", answer: "1, 2, 3, 4, 5, 6, 7, 8, 9, 10!" }
      ],
      writingPrompt: "Draw 4 happy stars on one side of your paper and 2 stars on the other side, then circle the group with MORE!",
      quiz: fillQuiz(quizPool, quizTargetCount, w * 43 + d * 9, helper)
    };
  }

  // =========================================================================
  // 2. PRE-K ABC LETTERS, RHYMES & STORYTIME (LIT-PK)
  // =========================================================================
  const ALPHABET = [
    { l: "A", s: "/a/", w1: "Apple 🍎", w2: "Alligator 🐊", rhyme: "A says /a/ like crunchy Apple!" },
    { l: "B", s: "/b/", w1: "Bear 🐻", w2: "Ball ⚽", rhyme: "B says /b/ like bouncing Ball!" },
    { l: "C", s: "/k/", w1: "Cat 🐱", w2: "Cupcake 🧁", rhyme: "C says /k/ like cuddly Cat!" },
    { l: "D", s: "/d/", w1: "Dog 🐶", w2: "Duck 🦆", rhyme: "D says /d/ like dancing Dog!" },
    { l: "E", s: "/e/", w1: "Elephant 🐘", w2: "Egg 🥚", rhyme: "E says /e/ like gentle Elephant!" },
    { l: "F", s: "/f/", w1: "Frog 🐸", w2: "Fish 🐟", rhyme: "F says /f/ like funny Frog!" },
    { l: "G", s: "/g/", w1: "Goat 🐐", w2: "Grapes 🍇", rhyme: "G says /g/ like green Grapes!" },
    { l: "H", s: "/h/", w1: "Hat 🎩", w2: "Horse 🐴", rhyme: "H says /h/ like happy Horse!" },
    { l: "I", s: "/i/", w1: "Igloo 🧊", w2: "Inchworm 🐛", rhyme: "I says /i/ like icy Igloo!" },
    { l: "J", s: "/j/", w1: "Jump 🦘", w2: "Jam 🍓", rhyme: "J says /j/ like joyful Jump!" },
    { l: "K", s: "/k/", w1: "Kite 🪁", w2: "Kangaroo 🦘", rhyme: "K says /k/ like flying Kite!" },
    { l: "L", s: "/l/", w1: "Lion 🦁", w2: "Leaf 🍃", rhyme: "L says /l/ like loud Lion!" },
    { l: "M", s: "/m/", w1: "Moon 🌙", w2: "Monkey 🐒", rhyme: "M says /m/ like glowing Moon!" },
    { l: "N", s: "/n/", w1: "Nest 🪺", w2: "Net 🥅", rhyme: "N says /n/ like cozy Nest!" },
    { l: "O", s: "/o/", w1: "Octopus 🐙", w2: "Otter 🦦", rhyme: "O says /o/ like ocean Octopus!" },
    { l: "P", s: "/p/", w1: "Pig 🐷", w2: "Pizza 🍕", rhyme: "P says /p/ like pink Pig!" },
    { l: "Q", s: "/kw/", w1: "Queen 👑", w2: "Quilt 🛏️", rhyme: "Q says /kw/ like kind Queen!" },
    { l: "R", s: "/r/", w1: "Rainbow 🌈", w2: "Rabbit 🐰", rhyme: "R says /r/ like bright Rainbow!" },
    { l: "S", s: "/s/", w1: "Sun ☀️", w2: "Star ⭐", rhyme: "S says /s/ like shining Sun!" },
    { l: "T", s: "/t/", w1: "Turtle 🐢", w2: "Tiger 🐯", rhyme: "T says /t/ like tiny Turtle!" },
    { l: "U", s: "/u/", w1: "Umbrella ☂️", w2: "Up ⬆️", rhyme: "U says /u/ like Umbrella up!" },
    { l: "V", s: "/v/", w1: "Van 🚐", w2: "Violin 🎻", rhyme: "V says /v/ like Violin!" },
    { l: "W", s: "/w/", w1: "Whale 🐳", w2: "Watermelon 🍉", rhyme: "W says /w/ like happy Whale!" },
    { l: "X", s: "/ks/", w1: "Fox 🦊", w2: "Box 📦", rhyme: "X says /ks/ at the end of Fox and Box!" },
    { l: "Y", s: "/y/", w1: "Yo-Yo 🪀", w2: "Yellow 💛", rhyme: "Y says /y/ like bright Yellow!" },
    { l: "Z", s: "/z/", w1: "Zebra 🦓", w2: "Zipper 🧥", rhyme: "Z says /z/ like zippy Zebra!" }
  ];

  function buildPreKReading(w, d, cleanTopic, quizTargetCount, helper) {
    const dayCard = pkDayBanner(w, d, cleanTopic, "ABC & storytime");
    const letterObj = ALPHABET[(w - 1) % ALPHABET.length];
    const alt1 = ALPHABET[(w + 3) % ALPHABET.length];
    const alt2 = ALPHABET[(w + 9) % ALPHABET.length];
    const alt3 = ALPHABET[(w + 15) % ALPHABET.length];

    const quizPool = [
      { q: `Which picture matches today's focus letter "${letterObj.l}" (${letterObj.s})?`, options: [letterObj.w1, alt1.w1, alt2.w1, alt3.w1], correct: 0, explanation: `${letterObj.l} says ${letterObj.s} as in ${letterObj.w1}!` },
      { q: `What lowercase letter matches BIG "${letterObj.l}"?`, options: [letterObj.l.toLowerCase(), alt1.l.toLowerCase(), alt2.l.toLowerCase(), alt3.l.toLowerCase()], correct: 0, explanation: `Big ${letterObj.l} and little ${letterObj.l.toLowerCase()} are best friends!` },
      { q: `Which word RHYMES with CAT 🐱?`, options: ["HAT 🎩", "DOG 🐶", "BUS 🚌", "FISH 🐟"], correct: 0, explanation: "Cat and Hat both end with -at! They rhyme!" },
      { q: `Which word RHYMES with SUN ☀️?`, options: ["FUN 🎉", "CAR 🚗", "TREE 🌳", "BOOK 📖"], correct: 0, explanation: "Sun and Fun both end with -un!" },
      { q: `When we open a storybook, where do we start reading?`, options: ["At the front cover, from left to right", "Upside down from the back", "Only the last page", "Skipping all the pictures"], correct: 0, explanation: "Great readers hold books right-side up and read from front to back, left to right!" },
      { q: `Say the rhyme together: "${letterObj.rhyme}" — What letter makes the ${letterObj.s} sound?`, options: [`Letter ${letterObj.l}`, `Letter ${alt1.l}`, `Letter ${alt2.l}`, `Letter ${alt3.l}`], correct: 0, explanation: `${letterObj.rhyme}` }
    ];

    return {
      _hasOwnDayFocusCard: true,
      objectives: [
        `Recognize BIG ${letterObj.l} and little ${letterObj.l.toLowerCase()} and say its friendly sound ${letterObj.s}`,
        `Listen to rhyming words (cat/hat, sun/fun) and enjoy cozy storytime`,
        `Practice holding a crayon and tracing big letters in the air or on paper`
      ],
      anchorVerse: "Psalm 119:105 — God's Word is a bright lamp to guide our little feet!",
      bigIdea: `Today's spotlight is <strong>${cleanTopic}</strong>! Meet BIG <strong>${letterObj.l}</strong> and little <strong>${letterObj.l.toLowerCase()}</strong>: <em>${letterObj.rhyme}</em> (${letterObj.w1} &amp; ${letterObj.w2})!`,
      sections: [
        dayCard,
        {
          stepBadge: `PART 1 · LETTER OF THE WEEK: ${letterObj.l} ${letterObj.l.toLowerCase()}`,
          heading: `Say Hello to ${letterObj.l} & ${letterObj.l.toLowerCase()}!`,
          body: `<div style="font-size:2rem; font-weight:800; color:#0A192F; margin-bottom:0.4rem;">${letterObj.l} &nbsp; ${letterObj.l.toLowerCase()} &nbsp; · &nbsp; ${letterObj.w1} &nbsp; · &nbsp; ${letterObj.w2}</div>
            Say the letter sound together three times: <strong>${letterObj.s}, ${letterObj.s}, ${letterObj.s}!</strong><br/>
            <em>Rhyme: "${letterObj.rhyme}"</em>`,
          keyTakeaway: `Big ${letterObj.l} and little ${letterObj.l.toLowerCase()} make the ${letterObj.s} sound!`
        },
        {
          stepBadge: "PART 2 · COZY STORYTIME & RHYME CIRCLE",
          heading: "Open a Digital Library Storybook Together!",
          body: `Click a fun K–2 storybook inside our Digital Library (or grab a favorite picture book on the couch). Point to the pictures, ask <em>"Who is in this story?"</em>, and clap when you hear rhyming words like <strong>cat / hat</strong> or <strong>bug / hug</strong>!`,
          keyTakeaway: "Reading aloud for 10 joyful minutes a day is the #1 Pre-K superpower!"
        }
      ],
      workedExamples: [
        { badge: "PRE-K ABC EXAMPLE", title: `Spotting Letter ${letterObj.l}`, problem: `Which word goes with ${letterObj.l}: ${letterObj.w1} or ${alt1.w1}?`, step1: `Say the ${letterObj.l} sound: ${letterObj.s}.`, step2: `Listen to ${letterObj.w1} — it matches!`, step3: `Yay! ${letterObj.l} is for ${letterObj.w1}!`, pitfall: "Say the sound slowly and smile together!" },
        { badge: "PRE-K RHYME EXAMPLE", title: "Silly Rhyming Game", problem: "Does DOG rhyme with FROG?", step1: "Say DOG slowly: d-OG.", step2: "Say FROG slowly: fr-OG.", step3: "They both end with -OG—YES, they rhyme!", pitfall: "Clap on the rhyming endings!" }
      ],
      wordBank: [letterObj.l, "Rhyme", "Story"],
      blanks: [
        { before: `1. Today's big Letter of the Week is the letter `, answer: letterObj.l, after: `!`, hint: `Letter ${letterObj.l}` },
        { before: `2. Words with the same ending sound (like cat and hat) `, answer: "Rhyme", after: `!`, hint: "Starts with R" }
      ],
      practiceSet: [
        { prompt: `Trace BIG ${letterObj.l} in the air with your finger 3 times!`, hint: "Make it huge like writing in the sky!", answer: `Traced ${letterObj.l}!` },
        { prompt: `Find something in the room or on a cereal box with the letter ${letterObj.l}!`, hint: "Look on book covers too!", answer: `Found letter ${letterObj.l}!` }
      ],
      writingPrompt: `Practice writing BIG ${letterObj.l} and little ${letterObj.l.toLowerCase()} with a chunky crayon, then draw ${letterObj.w1}!`,
      writingExemplar: `Letter ${letterObj.l} says ${letterObj.s} as in ${letterObj.w1}!`,
      quiz: fillQuiz(quizPool, quizTargetCount, w * 53 + d * 7, helper)
    };
  }

  // =========================================================================
  // 3. PRE-K BIBLE, SCIENCE & SOCIAL STUDIES (THEO-PK, SCI-PK, HIST-PK)
  // =========================================================================
  function buildPreKGeneral(course, w, d, cleanTopic, quizTargetCount, helper) {
    const code = (course.code || "").toUpperCase();
    const isBible = code.startsWith("THEO");
    const isSci = code.startsWith("SCI");

    const dayCard = pkDayBanner(w, d, cleanTopic, isBible ? "Bible story" : isSci ? "nature & science" : "family & kindness");

    if (isBible) {
      const quizPool = [
        { q: `In our Pre-K Bible story "${cleanTopic}", who made the whole world and loves YOU?`, options: ["God our loving Creator", "A robot", "Nobody", "A cartoon"], correct: 0, explanation: "Genesis 1 teaches that God made everything and loves every child!" },
        { q: "How can we talk to God anytime during the day?", options: ["Through prayer!", "Only by shouting loudly", "We can't talk to God", "Only on airplanes"], correct: 0, explanation: "God loves hearing our simple prayers anytime and anywhere!" },
        { q: "Who did God send as a tiny baby in Bethlehem because He loves us so much?", options: ["Jesus!", "A giant", "A dinosaur", "A king's horse"], correct: 0, explanation: "Jesus was born in Bethlehem as God's greatest gift to the world!" },
        { q: "How does Jesus want us to treat our family and friends?", options: ["With kindness, sharing, and love", "By grabbing toys", "By being mean", "By hiding"], correct: 0, explanation: "Jesus teaches us to love one another and show kindness!" },
        { q: "What colorful sign did God put in the sky as a promise to Noah?", options: ["A Rainbow 🌈", "A snowflake", "A balloon", "A kite"], correct: 0, explanation: "God put a bright rainbow in the clouds as His promise!" },
        { q: "What is God's special book full of true stories about His love?", options: ["The Holy Bible 📖", "A phone book", "A cookbook", "A comic strip"], correct: 0, explanation: "The Bible is God's Word!" }
      ];
      return {
        _hasOwnDayFocusCard: true,
        objectives: [
          `Hear and retell today's joyful Bible story: "${cleanTopic}"`,
          "Remember that God made me, God loves me, and Jesus is always with me",
          "Say a short 1-sentence thank-you prayer with Mom or Dad"
        ],
        anchorVerse: "1 John 4:19 — We love because God first loved us!",
        bigIdea: `Today in Pre-K Bible we explore <strong>${cleanTopic}</strong>! Every story in the Bible reminds us that God is good, strong, and loves little children very much.`,
        sections: [
          dayCard,
          {
            stepBadge: "PART 1 · PRE-K BIBLE STORY CIRCLE",
            heading: `Storytime: "${cleanTopic}"`,
            body: `Gather together and talk about <strong>${cleanTopic}</strong>! God made the bright sun ☀️, the twinkling stars ⭐, the playful animals 🦁, and YOU! Whenever we feel happy, sleepy, or even a little scared, Jesus is right beside us.`,
            keyTakeaway: "God made you special and loves you every single day!"
          },
          {
            stepBadge: "PART 2 · SONG & SHORT PRAYER",
            heading: "Sing & Say a Little Prayer Together",
            body: `Sing <em>"Jesus Loves Me"</em> or <em>"He's Got the Whole World in His Hands"</em>, then fold hands and pray:<br/><em>"Dear Jesus, thank You for my family and for today's story about ${cleanTopic}. Help me be kind and joyful today. Amen!"</em>`,
            keyTakeaway: "Singing and short prayers help Pre-K hearts love God naturally!"
          }
        ],
        examples: [
          { badge: "HEART LESSON", title: "Living Out Today's Story", problem: `How can we live out "${cleanTopic}" today?`, step1: "Use gentle hands and kind words.", step2: "Share a toy or help pick up.", step3: "Say 'Thank You, God!' before snack time." }
        ],
        practiceSet: [
          { prompt: `Tell Mom or Dad your favorite part of "${cleanTopic}"!`, hint: "Who was in the story?", answer: "Retold the Bible story!" }
        ],
        writingPrompt: `Draw a colorful picture of "${cleanTopic}" and put a big smiley face or heart on it!`,
        quiz: fillQuiz(quizPool, quizTargetCount, w * 61 + d * 13, helper)
      };
    }

    if (isSci) {
      const quizPool = [
        { q: "Which of our FIVE SENSES do we use to see a bright rainbow 🌈?", options: ["Eyes (Sight 👀)", "Ears (Hearing 👂)", "Nose (Smell 👃)", "Feet"], correct: 0, explanation: "We use our eyes to see colors and shapes!" },
        { q: "Which sense do we use to smell fresh cookies or flowers 🌸?", options: ["Nose (Smell 👃)", "Ears (Hearing 👂)", "Elbows", "Knees"], correct: 0, explanation: "Our nose smells flowers, rain, and yummy food!" },
        { q: "What do green plants 🌱 need to grow big and healthy?", options: ["Sunlight and water", "Candy and soda", "Video games", "Dark closets only"], correct: 0, explanation: "God designed plants to drink water and soak up warm sunlight!" },
        { q: "Which season is snowy and cold when we wear mittens and coats ⛄?", options: ["Winter ❄️", "Summer ☀️", "Beach Day", "Hot July"], correct: 0, explanation: "Winter is the coldest season of the year!" },
        { q: "Which of these is a LIVING thing that grows and breathes?", options: ["A puppy 🐶", "A plastic block 🧱", "A rock 🪨", "A metal spoon 🥄"], correct: 0, explanation: "Puppies eat, drink, breathe, and grow—they are living!" },
        { q: "What happens to an ice cube 🧊 if you leave it in the warm sunshine?", options: ["It melts into liquid water 💧", "It turns into a bird", "It grows legs", "It turns into wood"], correct: 0, explanation: "Warm heat melts solid ice into liquid water!" }
      ];
      return {
        _hasOwnDayFocusCard: true,
        objectives: [
          `Explore God's amazing world through "${cleanTopic}" using our 5 senses`,
          "Observe animals, plants, weather, and nature with joyful curiosity",
          "Try a safe 3-minute hands-on Pre-K science discovery at home"
        ],
        anchorVerse: "Psalm 104:24 — How many are Your works, Lord! The earth is full of Your creatures!",
        bigIdea: `Little scientists look, listen, touch, smell, and wonder! Today we explore <strong>${cleanTopic}</strong> right in God's wonderful creation!`,
        sections: [
          dayCard,
          {
            stepBadge: "PART 1 · LITTLE SCIENTIST WONDER",
            heading: `Discovering "${cleanTopic}"`,
            body: `Look out the window or look at nature pictures together as we explore <strong>${cleanTopic}</strong>! God gave us <strong>Five Amazing Senses</strong>: 👀 Sight, 👂 Hearing, 👃 Smell, 👅 Taste, and ✋ Touch so we can discover His world!`,
            keyTakeaway: "Scientists observe carefully and ask 'What do I notice?'"
          },
          {
            stepBadge: "PART 2 · 3-MINUTE BACKYARD OR KITCHEN LAB",
            heading: "Touch, Look & Explore Together",
            body: `Check today's weather outside (sunny ☀️, cloudy ☁️, rainy 🌧️, or windy 💨), touch a smooth leaf or cool ice cube, and describe what you notice using big Pre-K words like <em>soft, bumpy, warm, cold, wet, or dry</em>!`,
            keyTakeaway: "Hands-on sensory play builds real early STEM curiosity!"
          }
        ],
        examples: [
          { badge: "PRE-K SCIENCE LAB", title: "Using Our 5 Senses", problem: "How can we learn about an orange 🍊?", step1: "👀 Eyes see it is round and orange.", step2: "✋ Hands feel its bumpy peel and 👃 nose smells citrus.", step3: "👅 Tongue tastes sweet juice!" }
        ],
        practiceSet: [
          { prompt: "Point to your Eyes, Ears, Nose, Mouth, and Hands!", hint: "Name all 5 senses out loud!", answer: "Sight, Hearing, Smell, Taste, Touch!" }
        ],
        writingPrompt: `Draw something from nature that fits "${cleanTopic}" (a sunny sky, a friendly animal, or a growing flower)!`,
        quiz: fillQuiz(quizPool, quizTargetCount, w * 67 + d * 11, helper)
      };
    }

    // Pre-K Social Studies: Family, Helpers & Kindness (HIST-PK)
    const quizPool = [
      { q: "Which community helper drives a red fire truck and keeps us safe from fires 🚒?", options: ["Firefighter", "Baker", "Librarian", "Astronaut"], correct: 0, explanation: "Firefighters bravely put out fires and help keep families safe!" },
      { q: "Which kind helper checks our heartbeat and helps us feel better when we're sick 🩺?", options: ["Doctor or Nurse", "Mail Carrier", "Bus Driver", "Chef"], correct: 0, explanation: "Doctors and nurses care for our health!" },
      { q: "What are TWO polite magic words we use when asking for something and receiving it?", options: ["Please and Thank You!", "Give me now!", "No way!", "Mine!"], correct: 0, explanation: "Saying 'Please' and 'Thank you' shows respect and kindness!" },
      { q: "Who delivers letters and packages to our mailbox 📬?", options: ["Mail Carrier", "Dentist", "Pilot", "Farmer"], correct: 0, explanation: "Mail carriers bring letters and packages right to our home!" },
      { q: "How can a Pre-K kid be a wonderful helper at home?", options: ["Putting toys away & using kind words", "Drawing on the wall", "Leaving messes everywhere", "Refusing to share"], correct: 0, explanation: "Even little hands can help pick up toys and spread joy!" },
      { q: "What color traffic light means STOP so everyone stays safe 🚦?", options: ["Red 🔴", "Green 🟢", "Blue 🔵", "Purple 🟣"], correct: 0, explanation: "Red means STOP, Yellow means slow down, and Green means GO!" }
    ];
    return {
      _hasOwnDayFocusCard: true,
      objectives: [
        `Celebrate "${cleanTopic}" by learning about families, kindness, and community helpers`,
        "Practice polite words ('Please', 'Thank you', 'Excuse me') and taking turns",
        "Learn simple everyday safety rules (Red = Stop, holding a grown-up's hand)"
      ],
      anchorVerse: "Ephesians 4:32 — Be kind and compassionate to one another!",
      bigIdea: `God places us in loving families and helpful neighborhoods! Today we celebrate <strong>${cleanTopic}</strong> and learn how even little hands can be big helpers!`,
      sections: [
        dayCard,
        {
          stepBadge: "PART 1 · FAMILY, HELPERS & KINDNESS",
          heading: `Exploring "${cleanTopic}"`,
          body: `Talk together about the wonderful people who help us every day—Mom, Dad, grandparents, pastors, firefighters 🚒, doctors 🩺, farmers 🚜, and mail carriers 📬! Every helper uses their gifts to serve others.`,
          keyTakeaway: "Saying 'Please,' 'Thank you,' and helping at home shows God's love!"
        },
        {
          stepBadge: "PART 2 · PRETEND PLAY & KINDNESS MISSION",
          heading: "Little Helper Mission of the Day",
          body: `Act out today's helper or kindness skill together! Pick ONE 2-minute helper job—like putting shoes by the door, setting napkins on the table, or giving someone a big hug!`,
          keyTakeaway: "Little helpers grow into strong, caring leaders!"
        }
      ],
      examples: [
        { badge: "KINDNESS EXAMPLE", title: "Using Polite Words", problem: "You want a turn with your friend's truck. What should you say?", step1: "Wait calmly without grabbing.", step2: "Ask kindly: 'May I have a turn when you're done, please?'", step3: "Say 'Thank you!' when they share!" }
      ],
      practiceSet: [
        { prompt: "Name 2 community helpers who serve your town!", hint: "Think of firefighters, doctors, teachers, or mail carriers!", answer: "Named 2 community helpers!" }
      ],
      writingPrompt: `Draw a picture of your family or your favorite community helper for "${cleanTopic}"!`,
      quiz: fillQuiz(quizPool, quizTargetCount, w * 71 + d * 9, helper)
    };
  }

  // Register Pre-K (-1) in ACADEMY_GRADE_CURRICULA!
  window.ACADEMY_GRADE_CURRICULA[-1] = function (course, wNum, dayIdx, cleanTopic, quizTargetCount, helper) {
    const code = (course && course.code ? course.code : "").toUpperCase();
    const dept = (course && course.department ? course.department : "").toLowerCase();
    if (helper?.isMath || code.startsWith("MATH") || dept.includes("math")) {
      return buildPreKMath(wNum, dayIdx, cleanTopic, quizTargetCount, helper);
    }
    if (code.startsWith("LIT") || code.startsWith("ELA") || dept.includes("literature") || dept.includes("reading")) {
      return buildPreKReading(wNum, dayIdx, cleanTopic, quizTargetCount, helper);
    }
    return buildPreKGeneral(course, wNum, dayIdx, cleanTopic, quizTargetCount, helper);
  };
})();
