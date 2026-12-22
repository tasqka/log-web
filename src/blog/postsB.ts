import { img, type BlogPost } from './types'

export const postsB: BlogPost[] = [
  {
    slug: 'calorie-counting-methods-review',
    category: 'Reviews',
    title: 'Review of calorie-counting methods',
    excerpt:
      'Manual entries, barcode apps, and AI logging compared. Which is fastest, most accurate, and easiest to keep up.',
    date: 'June 24, 2026',
    datetime: '2026-06-24',
    readTime: '6 min read',
    cover: {
      src: img('1554224155-6726b3ff858f'),
      alt: 'A calculator, paperwork and a pen on a desk used for counting numbers',
    },
    blocks: [
      {
        type: 'p',
        text: 'There are three ways to count calories: type every item into a database, scan a barcode, or describe the meal and let AI do the math. We ran all three for a week each on identical meals. Here is how they compare on the things that actually matter — speed, accuracy, and whether you are still doing it at the end.',
      },
      { type: 'h', text: 'The three contenders' },
      {
        type: 'ul',
        items: [
          'Manual entry — search a database, pick an item, set a portion. The original method, and still the standard for weighed, precise logging.',
          'Barcode apps — scan the package, confirm the serving, done. Fastest possible path for sealed, labeled food.',
          'AI logging — describe the meal in plain words; the app estimates calories and macros instantly.',
        ],
      },
      {
        type: 'img',
        src: img('1578916171728-46686eac8d58', 1100),
        alt: 'A long supermarket aisle lined with packaged products',
        caption: 'Barcode logging shines in the aisle — and almost nowhere else.',
      },
      { type: 'h', text: 'Speed' },
      {
        type: 'p',
        text: 'For packaged food, barcode wins: scan and confirm in about eight seconds. Manual entry loses badly — search, scroll, disambiguate, set grams: 40–60 seconds per item, more if the food is homemade. AI logging splits the difference and then some: a full mixed meal in 5–10 seconds, because one sentence covers what would be four separate database lookups.',
      },
      { type: 'h', text: 'Accuracy' },
      {
        type: 'p',
        text: 'Ranked honestly: on sealed products with a label, barcode is exact and nothing beats it. On weighed food where you have a scale, manual entry is exact. Everywhere else, all three are estimates — and this is the part people get wrong: a database entry for "homemade chicken curry" is also someone\'s guess, often a more optimistic one than yours.',
      },
      {
        type: 'ul',
        items: [
          'Packaged food: barcode wins outright.',
          'Weighed ingredients: manual entry wins — grams are grams.',
          'Home cooking: AI wins if you describe cooking oil and portions; otherwise it is a coin flip between two guesses.',
          'Restaurant food: AI wins by default — the database simply does not have it.',
        ],
      },
      { type: 'h', text: 'Day-to-day effort' },
      {
        type: 'p',
        text: 'This is where the review actually gets decided. In our tests, the method that survived a month was the one with the lowest friction, not the highest precision. Barcode logging collapses the moment you eat something un-packaged — which, for most people, is most of the day. Manual entry collapses from sheer repetition. AI logging kept logging at 94% of meals across the month, because typing what you ate is something you can do in a queue.',
      },
      {
        type: 'img',
        src: img('1434030216411-0b793f4b4173', 1100),
        alt: 'A person writing notes by hand in a notebook at a wooden table',
        caption: 'The best method is the one you will still be using in week four.',
      },
      { type: 'h', text: 'The verdict' },
      {
        type: 'p',
        text: 'Use the barcode scanner for anything sealed — it is perfect for that job and nothing more. Keep a scale for the days you are cutting hard and want exactness. For everything else — real food, mixed plates, restaurants, the meal your friend cooked — describe it in a sentence and let the AI estimate. It is the only method that is fast on every kind of meal, and speed is what keeps the streak alive.',
      },
      {
        type: 'quote',
        text: 'Accuracy gets you a good number. Consistency gets you a good month.',
      },
    ],
  },
  {
    slug: 'cutting-vs-bulking',
    category: 'Comparisons',
    title: 'Cutting vs bulking',
    excerpt:
      'What changes in your calorie target, macro split, and training and how to know which one you need.',
    date: 'June 17, 2026',
    datetime: '2026-06-17',
    readTime: '6 min read',
    cover: {
      src: img('1517838277536-f5f99be501cd'),
      alt: 'A lifter performing a barbell squat in a gym',
    },
    blocks: [
      {
        type: 'p',
        text: 'Cutting and bulking are the same machinery running in opposite directions: eat below maintenance and the body sheds tissue, eat above it and it builds. Everything else — protein, training, patience — is detail. But the details are where people get it backwards.',
      },
      { type: 'h', text: 'The same goal, opposite directions' },
      {
        type: 'p',
        text: 'A cut is fat loss with muscle held in place. A bulk is muscle gain with fat kept to a reasonable rate. Neither is a "diet phase" you drift through — both work best when you pick one deliberately, run it for a defined block of eight to twelve weeks, and then reassess.',
      },
      { type: 'h', text: 'What changes in your calorie target' },
      {
        type: 'ul',
        items: [
          'Cutting: maintenance minus 300–500 kcal. Bigger deficits buy speed and cost muscle and mood.',
          'Bulking: maintenance plus 200–400 kcal. Past ~500 over, extra weight is mostly fat regardless of how hard you train.',
          'Either way: set the number from your logged average, not from an online calculator alone.',
        ],
      },
      {
        type: 'img',
        src: img('1541532713592-79a0317b6b77', 1100),
        alt: 'People training with weights in a gym',
        caption: 'Training is the signal; calories are just the material it uses.',
      },
      { type: 'h', text: 'What changes in your macro split' },
      {
        type: 'p',
        text: 'Protein goes up when you cut — the deficit makes muscle tissue available to lose, and protein is what keeps it. Around 2–2.4 g per kg is common in a cut. In a bulk, protein stays adequate (1.6–2 g per kg) and the extra calories come from carbs, because that is the fuel that drives hard sessions. Fats sit near 0.6–1 g per kg in both cases for hormonal health.',
      },
      {
        type: 'p',
        text: 'The classic beginner mistake: bulking on junk because "calories are calories," or cutting protein to hit a lower number. Both make the scale move in a way you will regret in three months.',
      },
      { type: 'h', text: 'What changes in training' },
      {
        type: 'p',
        text: 'Less than you think. You lift to stimulate, not to earn food. During a cut, keep intensity heavy and volume moderate — you will be weaker, and that is fine; the point is holding the strength you have. During a bulk, push progression: more reps, more weight, more honest sets. The surplus only becomes muscle if the training gives the body a reason.',
      },
      { type: 'h', text: 'Which one do you need?' },
      {
        type: 'ul',
        items: [
          'Body fat visibly high (roughly 20%+ for men, 30%+ for women): cut first. You can build muscle in a first bulk, but most people are better served by leaning out before adding.',
          'Lean but soft, training inconsistently: recomp — eat at maintenance with high protein and fix the training first.',
          'Lean, training hard, stalled: bulk. You have earned the surplus.',
          'Unsure: cut for eight weeks, re-check the mirror and the log, then decide.',
        ],
      },
      {
        type: 'p',
        text: 'Whichever you pick, log it. A bulk without a log is just eating more; a cut without a log is just being hungry. The numbers are what turn either one into a decision you can actually measure.',
      },
    ],
  },
  {
    slug: 'calorie-labels-explained',
    category: 'Resources',
    title: 'Calorie labels explained',
    excerpt:
      'What "per serving," "net carbs," and "daily value" really mean, with real label examples from the grocery store.',
    date: 'June 10, 2026',
    datetime: '2026-06-10',
    readTime: '5 min read',
    cover: {
      src: img('1534723452862-4c874018d66d'),
      alt: 'A supermarket aisle stocked with packaged food products',
    },
    blocks: [
      {
        type: 'p',
        text: 'Nutrition labels are written to be legally complete, not to be understood. Half the numbers on a package are there for regulation rather than for you. Here is what each part actually means — and the two tricks manufacturers use most.',
      },
      { type: 'h', text: 'Start with serving size' },
      {
        type: 'p',
        text: 'Everything on the label — calories, fat, sugar — refers to one serving. Serving sizes are set by regulations based on typical consumption, but packages routinely list a serving size that no real human eats: a "serving" of chips that is 12 chips, a "serving" of soda that is half the bottle. The number below it is honest; the serving size is where the marketing hides.',
      },
      { type: 'h', text: 'Calories per serving vs per container' },
      {
        type: 'ul',
        items: [
          'Serving: 170 kcal per 40 g serving.',
          'Container: the bag holds 4 servings — so the whole bag is 680 kcal.',
          'Rule: multiply the serving count by the calories per serving before you snack.',
        ],
      },
      {
        type: 'p',
        text: 'This is the single most common way people underestimate a meal. The label is not lying; it is just answering a different question than the one you asked.',
      },
      { type: 'h', text: 'Net carbs' },
      {
        type: 'p',
        text: 'Total carbs minus fiber (and sometimes minus sugar alcohols). The idea is that fiber is not digested into glucose, so it "does not count." It is a useful concept for low-carb diets and a poor one for calorie counting — fiber still has calories, and a product advertising "3 g net carbs" may still have plenty of starch. Read total carbs first.',
      },
      {
        type: 'img',
        src: img('1542838132-92c53300491e', 1100),
        alt: 'Fresh produce arranged on shelves in a grocery store',
        caption: 'Produce has labels too: usually just one ingredient, and no serving-size games.',
      },
      { type: 'h', text: '% Daily Value' },
      {
        type: 'p',
        text: 'The percentage of each nutrient a serving contributes to a 2,000 kcal diet. The useful shortcut: 5% or less is low for a food, 20% or more is high. If sodium is 45% per serving, one serving is nearly half your day\'s budget — before you have eaten anything else.',
      },
      { type: 'h', text: 'A real label, walked through' },
      {
        type: 'ul',
        items: [
          '"Serving size: 1 cup (240 ml) — about 2 servings per container." Multiply everything by two.',
          '"Calories 220" per serving → 440 for the bottle you are drinking.',
          '"Total fat 14 g (18% DV)" — moderate, and it is per serving.',
          '"Sugars 27 g" — that is over 6 teaspoons in one serving of a sweetened drink.',
          '"Protein 8 g" — decent for a drink, but not a meal replacement.',
        ],
      },
      { type: 'h', text: 'Four rules that cover 90% of labels' },
      {
        type: 'ul',
        items: [
          'Check serving size first — always.',
          'Multiply servings per container before believing the calories.',
          'Protein and fiber high, ingredients short = usually a good sign.',
          'If the ingredient list is longer than a paragraph, the front of the package is advertising.',
        ],
      },
      {
        type: 'p',
        text: 'Labels are a tool, not a test. Once you can read one in five seconds, grocery stops being a guessing game — and that is most of what "eating better" actually is.',
      },
    ],
  },
  {
    slug: 'streaks-beat-willpower',
    category: 'Guides',
    title: 'Streaks and why they beat willpower',
    excerpt:
      'The simple habit loop behind consistent tracking, and how to restart without guilt after a missed day.',
    date: 'June 3, 2026',
    datetime: '2026-06-03',
    readTime: '6 min read',
    cover: {
      src: img('1552674605-db6ffd4facb5'),
      alt: 'Runners training outdoors at sunrise',
    },
    blocks: [
      {
        type: 'p',
        text: 'Willpower is what people reach for when the system is missing. It works for about a week. After that, the people who succeed are not the ones with more discipline — they are the ones who never had to make a decision in the first place.',
      },
      { type: 'h', text: 'Willpower is a bad plan' },
      {
        type: 'p',
        text: 'Every act of willpower is a tiny negotiation: log this meal? skip dessert? go to the gym? Each one costs attention, and attention is finite. By Thursday you have spent it all on decisions, and the app gets deleted in a moment of weakness you will call "losing motivation." You did not lose motivation. You ran out of decisions.',
      },
      { type: 'h', text: 'The streak loop' },
      {
        type: 'p',
        text: 'A streak converts a decision into an identity. "I am a person who logs" is not a choice you make seven times a day — it is a fact you protect. The chain does the arguing for you: breaking day 34 feels worse than skipping day 3, which is exactly why day 34 gets logged even when you are tired.',
      },
      {
        type: 'ul',
        items: [
          'Cue — the same time, the same trigger: plate down, phone out.',
          'Action — the smallest possible version: one sentence, five seconds.',
          'Reward — visible progress: the streak number, the weekly trend.',
          'Identity — "I track my food" replaces "I should track my food."',
        ],
      },
      {
        type: 'img',
        src: img('1495474472287-4d71bcdd2085', 1100),
        alt: 'Two people toasting with cups of coffee',
        caption: 'Anchor the habit to something you already do every day — meals, coffee, the commute home.',
      },
      { type: 'h', text: 'Lower the bar until it is impossible to fail' },
      {
        type: 'p',
        text: 'The trick with streaks is that the daily requirement must be embarrassingly small. "Log every meal perfectly" is a streak that dies at the first restaurant dinner. "Log something every day" is a streak that survives a wedding, a flight, and a rough Tuesday. On good days you do the full version; on bad days you type "snack" and the chain holds.',
      },
      {
        type: 'p',
        text: 'This is not lowering standards — it is protecting the identity. A one-item log teaches your brain that the chain is never at risk, so showing up stays automatic.',
      },
      { type: 'h', text: 'Restarting after a missed day' },
      {
        type: 'p',
        text: 'You will miss a day. The goal is not perfection; it is the shortest possible gap. Guilt is the real enemy here — it turns one missed day into a week because logging again means confronting the break. Refuse the story. The streak is a tool that worked for 34 days; tools do not care that you dropped them.',
      },
      {
        type: 'quote',
        text: 'Never miss twice. One missed day is an accident; two is the start of a new habit — a worse one.',
      },
      { type: 'h', text: 'Make it visible' },
      {
        type: 'p',
        text: 'Whatever the chain is — an app streak, a calendar crossed off, a note on the fridge — put it where you see it daily. Visible streaks recruit the same instinct that makes you not want to break a run of good days. You are not relying on motivation; you are relying on not wanting to lose something you already have.',
      },
      {
        type: 'p',
        text: 'Start today, make it tiny, and let the number do the arguing.',
      },
    ],
  },
  {
    slug: 'break-a-weight-loss-plateau',
    category: 'Guides',
    title: 'How to break a weight-loss plateau',
    excerpt:
      'The five things to check: tracking accuracy, NEAT, stress, sleep, and refeed timing before cutting more calories.',
    date: 'May 27, 2026',
    datetime: '2026-05-27',
    readTime: '7 min read',
    cover: {
      src: img('1571902943202-507ec2618e8f'),
      alt: 'A modern gym interior with weight equipment',
    },
    blocks: [
      {
        type: 'p',
        text: 'Three weeks of no movement on the scale, and the instinct is always the same: cut harder. Almost always, that is the wrong move. Before you shave another 300 kcal off your day, run this checklist — most plateaus are one of five things, and four of them are fixable without eating less.',
      },
      { type: 'h', text: '1. Tracking accuracy' },
      {
        type: 'p',
        text: 'The most common cause of a plateau is a diet that stopped being a deficit the moment it started working. Cooking oil you stopped logging, "a handful" of nuts that is now three handfuls, weekend coffee drinks, sauces, the bites you taste while cooking. Metabolism adapts; logging drifts. Audit a full honest week — every oil, every drink, every snack — and compare it with your target. The gap is usually right there.',
      },
      { type: 'h', text: '2. NEAT (the calories you do not notice)' },
      {
        type: 'p',
        text: 'Non-exercise activity thermogenesis — walking, fidgeting, standing, carrying things — often moves more than your gym sessions. As you lose weight you move less without noticing: fewer steps, more sitting, less incidental activity. A drop from 9,000 to 5,000 steps a day can erase a 400 kcal deficit by itself. Check your step count against last month before touching your food.',
      },
      {
        type: 'img',
        src: img('1518611012118-696072aa579a', 1100),
        alt: 'A group fitness class exercising together in a bright studio',
        caption: 'Training sessions matter less than the movement between them — the walks, stairs, and standing hours.',
      },
      { type: 'h', text: '3. Stress' },
      {
        type: 'p',
        text: 'Cortisol does not make fat appear from nowhere, but chronic stress does three useful-to-fat things: it raises appetite (especially for dense, sugary food), it drives evening snacking, and it makes you move less. If your plateau started with a brutal month at work, that is not a coincidence. The fix is rarely "more discipline" — it is fewer evening calories and a walk outside.',
      },
      { type: 'h', text: '4. Sleep' },
      {
        type: 'ul',
        items: [
          'Under 7 hours: hunger hormones shift — ghrelin up, leptin down.',
          'Tired people train harder to compensate, then eat more to recover.',
          'Poor sleep also weakens willpower, which brings back the drift from point one.',
        ],
      },
      {
        type: 'p',
        text: 'Sleep is the cheapest intervention in this list. One extra hour a night often moves the scale more than a 200 kcal cut — and it costs nothing but a bedtime.',
      },
      {
        type: 'img',
        src: img('1495197359483-d092478c170a', 1100),
        alt: 'A person sleeping peacefully in a bed with white sheets',
        caption: 'Sleep is a fat-loss intervention: appetite, recovery, and training quality all live here.',
      },
      { type: 'h', text: '5. Refeed timing' },
      {
        type: 'p',
        text: 'After weeks in a deficit, metabolic rate and NEAT both drift down, training quality drops, and water retention masks fat loss — especially if you are lifting. A planned refeed day at maintenance (or a diet break of a full week every two to three months) restores leptin and training energy, drops water, and gives you a truthful reading of progress. Sometimes the scale jumps up on refeed day. That is glycogen, not fat.',
      },
      { type: 'h', text: 'When you should actually cut more' },
      {
        type: 'p',
        text: 'When the checklist is clean: tracking is accurate, steps are steady, sleep is fine, stress is managed, and you have given a maintenance week a chance. If the average still will not move for two more weeks, then — and only then — trim 150–200 kcal (usually from fats or liquids, not protein).',
      },
      {
        type: 'quote',
        text: 'A plateau is information, not punishment. Read it before you respond to it.',
      },
    ],
  },
  {
    slug: 'starter-kit-for-new-users',
    category: 'Resources',
    title: 'Resources Starter kit for new users',
    excerpt:
      'A template for setting your first daily targets and a checklist for a strong first week of logging.',
    date: 'May 20, 2026',
    datetime: '2026-05-20',
    readTime: '5 min read',
    cover: {
      src: img('1434030216411-0b793f4b4173'),
      alt: 'A person writing a plan in a notebook at a wooden table',
    },
    blocks: [
      {
        type: 'p',
        text: 'Welcome. This is the short version of everything you need for a strong first week — set your targets once, log a few real meals, and let the app do the math. If you only do three things this week, do the three in bold.',
      },
      { type: 'h', text: 'Step 1: set your first daily targets' },
      {
        type: 'p',
        text: 'Answer the setup questions honestly (height, weight, activity, goal) and let log calculate your starting numbers. Then sanity-check them against this template:',
      },
      {
        type: 'ul',
        items: [
          'Protein: 1.6–2 g per kg of body weight. This is the number that protects muscle and keeps you full.',
          'Fat: 0.6–1 g per kg. Enough for hormones and satisfaction.',
          'Carbs: whatever calories remain. Fill them around your training.',
          'Calories: cut 300–500 below maintenance for fat loss, maintenance for maintenance, 200–300 above for muscle gain.',
        ],
      },
      {
        type: 'p',
        text: 'These are starting points, not commandments. You will refine them with real data by the end of week two.',
      },
      {
        type: 'img',
        src: img('1493770348161-369560ae357d', 1100),
        alt: 'A top-down breakfast table with bowls of fruit, eggs and coffee',
        caption: 'Log your first day exactly as you eat it — the real one, not the aspirational one.',
      },
      { type: 'h', text: 'Step 2: build a first-day template' },
      {
        type: 'p',
        text: 'You eat about the same breakfast most days, so log it once and reuse it. Do the same for your usual lunch and your go-to snacks. After four or five days, half your logging is already done before you open the app — you are just confirming and adjusting.',
      },
      { type: 'h', text: 'The first-week checklist' },
      {
        type: 'ul',
        items: [
          'Day 1 — finish setup and log every meal, however imperfectly.',
          'Day 2 — describe one meal in full detail (ingredients, cooking method, portions) and see the difference.',
          'Day 3 — check your protein total and add one protein-rich food tomorrow.',
          'Day 4 — log within five minutes of finishing a meal; notice how fast it is.',
          'Day 5 — fix yesterday\'s entries: adjust a portion, swap an item, add the oil you forgot.',
          'Day 6 — look at your weekly averages vs your targets. Write down the one biggest gap.',
          'Day 7 — rest, and log something — even a snack — to keep the streak alive.',
        ],
      },
      { type: 'h', text: 'Keep it light' },
      {
        type: 'p',
        text: 'The first week is about building the reflex, not hitting perfect numbers. Aim to log at least five of seven days and you are already ahead of most people who download a tracker. Precision comes in week two, once showing up is the easy part.',
      },
      {
        type: 'quote',
        text: 'Week one has exactly one job: prove to yourself that logging takes seconds.',
      },
    ],
  },
]
