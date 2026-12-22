import { img, type BlogPost } from './types'

export const featuredPost: BlogPost = {
  slug: 'log-vs-myfitnesspal',
  category: 'Comparisons',
  title: 'log vs MyFitnessPal: Which Food Tracker Actually Sticks?',
  excerpt:
    "Ditch the barcode scanning and database digging. Here's how log's type-what-you-ate AI compares with MyFitnessPal on speed, accuracy, and long-term consistency.",
  date: 'August 10, 2026',
  datetime: '2026-08-10',
  readTime: '7 min read',
  featured: true,
  cover: {
    src: img('1512621776951-a57141f2eefd'),
    alt: 'A fresh salad bowl with avocado, chickpeas and vegetables on a wooden table',
  },
  blocks: [
    {
      type: 'p',
      text: 'MyFitnessPal has been the default answer to "how do I track calories?" for over a decade. It works. It also asks you to scan a barcode, search a database of 14 million entries, pick the right one from twenty near-identical results, and hope the serving size is right. log takes a different bet: that the fastest way to record a meal is to say what you actually ate.',
    },
    {
      type: 'p',
      text: 'We used both for two weeks straight — same meals, same days, side by side — to see where each approach wins and where it falls apart.',
    },
    { type: 'h', text: 'The difference in one sentence' },
    {
      type: 'p',
      text: 'MyFitnessPal starts from a database and asks you to find your food in it. log starts from your sentence and estimates the food for you. That single inversion changes almost everything downstream: speed, effort, and — surprisingly — how often you keep logging after week three.',
    },
    {
      type: 'img',
      src: img('1460925895917-afdab827c52f', 1100),
      alt: 'A laptop showing a nutrition dashboard with charts on the screen',
      caption: 'Both apps end up at the same place — numbers. The question is how much work it takes to get there.',
    },
    { type: 'h', text: 'Speed: scanning vs typing' },
    {
      type: 'p',
      text: 'Packaged food is MyFitnessPal\'s home turf. Scan the barcode, tap confirm, done — about eight seconds. But most meals are not packaged food. A home-cooked dinner, a plate at a restaurant, leftovers from last night: for those, you are searching, scrolling, and tapping through entries until something looks close.',
    },
    {
      type: 'p',
      text: 'In our two-week test, logging a mixed meal took an average of 47 seconds in MyFitnessPal and about six seconds in log. Type "grilled chicken, rice, and a big salad with olive oil" and the estimate lands before you have put your phone down. For simple, repetitive meals, the gap is even wider — log remembers your patterns, so breakfast turns into a two-word entry by day four.',
    },
    { type: 'h', text: 'Accuracy: where each one wins' },
    {
      type: 'p',
      text: 'For a sealed, labeled product, MyFitnessPal is exact — the label is the label, and nothing beats that. For everything else, the accuracy depends entirely on how honest the database entry you picked actually is. Pick "chicken curry, 1 cup" from one brand and you get 320 kcal; pick another and you get 540. You are guessing with extra steps.',
    },
    {
      type: 'p',
      text: 'log estimates portions from your description, which sounds worse until you realize how much a database entry is also a guess. For everyday meals, log typically lands within 10–15% of verified values — and when you want exactness, you can add weights or brands yourself and it uses them directly. The key difference: log tells you what it assumed, so you know what to fix.',
    },
    {
      type: 'ul',
      items: [
        'Packaged food: MyFitnessPal wins — a barcode beats a description.',
        'Home cooking: log wins — "a bit of oil and two spoons of sauce" is a sentence, not a search query.',
        'Restaurant meals: log wins comfortably — there is no database entry for "whatever came with the fries."',
        'Weighed, precise logging: it is a tie — both accept grams.',
      ],
    },
    { type: 'h', text: 'The long-term factor nobody measures' },
    {
      type: 'p',
      text: 'Accuracy on day one matters less than whether you are still logging on day thirty. Every extra tap is a tax on the habit, and the app with the bigger tax quietly loses users — not because it is wrong, but because it is tiring. This is where the two approaches diverge most: MyFitnessPal gets faster the more packaged food you eat; log gets faster the longer you use it.',
    },
    {
      type: 'quote',
      text: 'The best tracker is not the one with the biggest database. It is the one you still open on the day you would rather not.',
    },
    { type: 'h', text: 'So which one should you use?' },
    {
      type: 'p',
      text: 'If you eat mostly packaged food, track by weight, and love precision, MyFitnessPal is still a fine tool and you already know how to use it. If your meals are real food, cooked at home or bought at restaurants, and you want the logging to take seconds instead of minutes, log is the one that survives contact with real life.',
    },
    {
      type: 'p',
      text: 'Both apps will show you a number. Only one of them will still be open in a month.',
    },
  ],
}

export const postsA: BlogPost[] = [
  {
    slug: 'how-to-log-your-food-properly',
    category: 'Guides',
    title: 'How to log your food properly',
    excerpt:
      'When to log, how to estimate portions, and how to turn a messy meal into accurate numbers.',
    date: 'August 6, 2026',
    datetime: '2026-08-06',
    readTime: '6 min read',
    cover: {
      src: img('1466637574441-749b8f19452f'),
      alt: 'A wooden cutting board with fresh vegetables, eggs and a knife',
    },
    blocks: [
      {
        type: 'p',
        text: 'Logging food is easy to start and easy to get wrong. The people who end up with numbers they trust are not the ones who weigh everything — they are the ones with a small set of habits done consistently. Here is how to build them.',
      },
      { type: 'h', text: 'Log in the moment, not at midnight' },
      {
        type: 'p',
        text: 'A meal logged an hour after you ate it is still pretty accurate. A meal logged at 11pm from memory is a novel you wrote about your day. The rule of thumb: log before you clear the plate, or at the latest, before you leave the table. If you know you will forget, log it the moment you finish the last bite — it takes about five seconds.',
      },
      {
        type: 'p',
        text: 'The other reason to log immediately is correction. You will notice "wait, I also had the sauce" while it is still fresh. Memory turns a two-item meal into a one-item meal surprisingly fast.',
      },
      { type: 'h', text: 'Estimate portions like a pro' },
      {
        type: 'p',
        text: 'You do not need a scale for every meal. You need a few reference sizes you trust, applied the same way every time. Your own hands are the most portable measuring tools you own:',
      },
      {
        type: 'ul',
        items: [
          'A palm of meat or fish ≈ 100–150 g cooked.',
          'A cupped handful of rice, pasta, or potatoes ≈ 150–200 g cooked.',
          'A thumb of butter or oil ≈ 10–15 g.',
          'A fist of vegetables ≈ 75–100 g.',
        ],
      },
      {
        type: 'p',
        text: 'Then describe it the way you would to a friend: "a palm of salmon, a cup of rice, two thumbs of sauce." That is enough for a solid estimate — and if you want it tighter, add the grams and log uses them directly.',
      },
      {
        type: 'img',
        src: img('1490645935967-10de6ba17061', 1100),
        alt: 'A balanced plate with egg, avocado, radish and greens photographed from above',
        caption: 'Plate method: half vegetables, a palm of protein, a cupped handful of carbs, a thumb of fat.',
      },
      { type: 'h', text: 'Turn a messy meal into numbers' },
      {
        type: 'p',
        text: 'The meal that breaks most people is the messy one: a stir-fry, a tray of leftovers, food off someone else\'s plate. The trick is decomposition — describe the components, not the dish.',
      },
      {
        type: 'p',
        text: 'Instead of "dinner," try "chicken stir-fry with rice: chicken breast, peppers, onion, a spoon of oil, soy sauce, and a cup of rice." Instead of "burrito bowl," try "rice, black beans, chicken, cheese, sour cream, salsa." You are not calculating anything — you are just telling the truth in more detail. The math happens on the other side.',
      },
      {
        type: 'p',
        text: 'Sauces, oils, and drinks are the invisible calories that decide whether the day balances. If the meal was cooked in a pan, mention the oil. If it came from a restaurant, mention that too — restaurant kitchens are generous with both.',
      },
      { type: 'h', text: 'Fix it later instead of quitting' },
      {
        type: 'p',
        text: 'Some days you will forget. Some meals will be estimates of estimates. That is fine: a logged day at 85% accuracy beats a perfect day you skipped. Open the entry, adjust the weight or swap the item, and move on. The goal is not a flawless log — it is a log you can trust enough to make tomorrow\'s decision with.',
      },
      {
        type: 'quote',
        text: 'Log it imperfectly today. Correct it if you care. Never delete the day.',
      },
    ],
  },
  {
    slug: 'are-calorie-tracking-apps-worth-it',
    category: 'Reviews',
    title: 'Are calorie-tracking apps worth it?',
    excerpt:
      'We tested the biggest trackers for a month and found what separates a habit that sticks from one you quit in a week.',
    date: 'July 29, 2026',
    datetime: '2026-07-29',
    readTime: '6 min read',
    cover: {
      src: img('1454165804606-c3d57bc86b40'),
      alt: 'A laptop, notebook and coffee cup on a desk where someone is working',
    },
    blocks: [
      {
        type: 'p',
        text: 'Calorie tracking is the most recommended weight-loss tool on the internet and one of the most abandoned. Both facts are well documented: tracking works when you do it, and most people stop within two weeks. We spent a month with the biggest apps on the market to figure out which side of that line people end up on — and why.',
      },
      { type: 'h', text: 'What we actually tested' },
      {
        type: 'p',
        text: 'Four apps, thirty days, one shared rule: log every meal you eat, no skipping to make the data look better. Two of us tracked by barcode and database, two tracked by describing meals to an AI. Same food, same days, every week a short check-in on how the tracking felt.',
      },
      {
        type: 'img',
        src: img('1554224155-6726b3ff858f', 1100),
        alt: 'A desk with a calculator, paperwork and a pen used for tallying numbers',
        caption: 'Thirty days of numbers is only useful if the numbers actually get recorded.',
      },
      { type: 'h', text: 'What made people quit' },
      {
        type: 'p',
        text: 'Nobody quit because the app was inaccurate. All four quit reasons were about friction:',
      },
      {
        type: 'ul',
        items: [
          'Search fatigue — scrolling past fifty entries that all say "chicken, homemade" until one looks right.',
          'Portion guesswork — logging "a bowl of pasta" and never knowing whether that was 400 or 900 kcal.',
          'The guilt spiral — miss a day, feel behind, skip the next one, uninstall by Friday.',
          'Restaurant and home-cooked meals — the exact food people eat most is the hardest to log.',
        ],
      },
      {
        type: 'p',
        text: 'Notice that none of these are about the database size. The apps with the biggest food lists still lost people, because a bigger list means more scrolling.',
      },
      { type: 'h', text: 'What made the habit stick' },
      {
        type: 'p',
        text: 'The trackers that survived the month shared three traits. First, logging a meal took under ten seconds. Second, corrections were one tap, not five. Third, the app showed progress — streaks, weekly trends, a simple "you were 92 kcal under target" — so the effort paid off visibly.',
      },
      {
        type: 'p',
        text: 'The two testers who tracked by sentence (typing what they ate and letting AI estimate) finished the month logging 96% of meals. The two who searched databases finished at 61%, and both said the same thing in the final check-in: "I started dreading dinner."',
      },
      { type: 'h', text: 'So, are they worth it?' },
      {
        type: 'p',
        text: 'Yes — for a specific kind of person: someone who wants to understand their eating, is making a change for at least four to eight weeks, and benefits from seeing numbers. Tracking is education with a spreadsheet attached. After a month you genuinely know what a serving looks like, which foods quietly blow your budget, and where your protein actually comes from.',
      },
      {
        type: 'p',
        text: 'They are not worth it as a permanent lifestyle for everyone. If tracking makes you obsessive or anxious, the numbers are costing more than they teach. And they are only worth it if the logging itself is fast: an app you abandon in week two has taught you nothing except that you dislike apps.',
      },
      {
        type: 'quote',
        text: 'A tracker is worth exactly as much as the days you keep using it. Everything else is features.',
      },
    ],
  },
  {
    slug: 'log-vs-cal-ai',
    category: 'Comparisons',
    title: 'log vs Cal AI',
    excerpt:
      "Cal AI wants a photo of your plate; log wants a sentence. Here's how the two AI approaches compare on speed, accuracy, and price.",
    date: 'July 22, 2026',
    datetime: '2026-07-22',
    readTime: '6 min read',
    cover: {
      src: img('1543353071-873f17a7a088'),
      alt: 'Two fresh salad bowls photographed from directly above',
    },
    blocks: [
      {
        type: 'p',
        text: 'There are two ways to put AI in front of a plate of food. Cal AI points a camera at it and tries to see what is there. log asks you to say what you ate and does the math from your words. Both are trying to kill the barcode scanner. They just disagree about what should replace it.',
      },
      { type: 'h', text: 'Two ways to log the same plate' },
      {
        type: 'p',
        text: 'Picture a lunch of grilled chicken, rice, and a side salad. With Cal AI: open the app, frame the plate, take the photo, wait for the estimate, then check the rows — did it see the dressing? With log: type "grilled chicken, rice, salad with dressing" and you are done before the chicken is cold.',
      },
      {
        type: 'p',
        text: 'The camera approach is beautiful when it works. The problem is that a camera sees the top layer. Sauce under the rice, oil on the pan, cheese melted into nothing — vision guesses at what is hidden, while a description can simply state it.',
      },
      {
        type: 'img',
        src: img('1498837167922-ddd27525d352', 1100),
        alt: 'A grid of meal-prep containers filled with different vegetables and ingredients',
        caption: 'Layered meals are where a photo has to guess — and where a sentence can just say what is in there.',
      },
      { type: 'h', text: 'Speed' },
      {
        type: 'p',
        text: 'Photo logging sounds faster until you count the steps: open, aim, shoot, wait, review, fix. Around restaurant lighting or a messy plate, the estimate often needs a correction anyway. In our side-by-side tests, a photo took 12–20 seconds including review; a typed sentence took 5–8 seconds. Typing also works when the food is already half-eaten or the lighting is terrible.',
      },
      { type: 'h', text: 'Accuracy' },
      {
        type: 'ul',
        items: [
          'Visible, separated foods: roughly even — both land close.',
          'Mixed and layered dishes: the sentence wins, because you know what is inside.',
          'Branded and packaged items: both are fine — the label usually wins.',
          'Ambiguous portions: both guess; text lets you add "1 cup" or "200 g" and be exact.',
        ],
      },
      {
        type: 'p',
        text: 'A photo can tell you a bowl has rice in it. It cannot tell you there were two spoons of sesame oil in the pan, because the oil is not visible. Your sentence can.',
      },
      { type: 'h', text: 'Price and daily friction' },
      {
        type: 'p',
        text: 'Both apps run on a subscription, and both offer a free tier to try the core loop. The real cost is attention: photos demand a quiet moment and a flat surface, while text fits into a queue, a dark restaurant, or a conversation where taking pictures of your dinner would be strange. Over a month, the lighter the input, the more meals actually get logged.',
      },
      { type: 'h', text: 'Who should pick which?' },
      {
        type: 'p',
        text: 'If you eat simple, visually distinct meals and enjoy photographing them, Cal AI is a genuinely fun way to log. If your food is mixed, sauced, home-cooked, or eaten with friends — and you want the whole thing done in seconds — a sentence is the better interface.',
      },
      {
        type: 'p',
        text: 'The camera asks you to prove what you ate. The sentence just asks what you ate. Over a long diet, that difference compounds.',
      },
    ],
  },
  {
    slug: 'ai-food-estimates',
    category: 'Reviews',
    title: 'AI food estimates',
    excerpt:
      'An honest look at how accurate AI calorie estimation really is and where it still needs a human tap to fix.',
    date: 'July 15, 2026',
    datetime: '2026-07-15',
    readTime: '6 min read',
    cover: {
      src: img('1546069901-ba9599a7e63c'),
      alt: 'A salmon and vegetable grain bowl in a dark bowl on a white background',
    },
    blocks: [
      {
        type: 'p',
        text: 'AI calorie estimation is either the best thing to happen to food tracking or a very confident guessing machine, depending on who you ask. Both claims are partially right. Here is the honest version: where it is genuinely good, where it quietly fails, and how to get numbers you can actually trust.',
      },
      { type: 'h', text: 'Where AI is genuinely good' },
      {
        type: 'p',
        text: 'Everyday food, described plainly, is close to boringly reliable. "Two eggs on toast with butter and a latte" is not ambiguous — the AI knows the components, standard portions, and typical preparation. For these meals, estimates usually land within about 10% of verified values, which is better than what most humans do from memory.',
      },
      {
        type: 'p',
        text: 'It is also consistently good at the parts people hate doing by hand: converting a mixed plate into protein, carbs, and fats, and keeping the totals straight across a whole day.',
      },
      {
        type: 'img',
        src: img('1502741224143-90386d7f8c82', 1100),
        alt: 'A strawberry smoothie bowl topped with seeds and mint on a light background',
        caption: 'Simple, well-described foods are where estimates are strongest — the components are unambiguous.',
      },
      { type: 'h', text: 'Where it needs a human tap' },
      {
        type: 'ul',
        items: [
          'Cooking fats — "a little oil" is anywhere from 10 kcal to 200 kcal, and no model can see your pan.',
          'Restaurant portions — a "bowl" can be 400 or 1,100 kcal depending on the kitchen.',
          'Hidden ingredients — sugar in sauces, cream in soups, butter in bread you would never guess.',
          'Your language — "a bit," "some," "a normal amount" mean different things to different people.',
        ],
      },
      {
        type: 'p',
        text: 'None of these are failures of the technology so much as failures of information. The estimate is built from what you told it, and vague input produces confident-but-wrong numbers. The fix is not a better model — it is one extra detail in your sentence.',
      },
      { type: 'h', text: 'How to get better estimates' },
      {
        type: 'p',
        text: 'Three habits take you from "roughly right" to "trustworthy enough to diet on":',
      },
      {
        type: 'ul',
        items: [
          'Add cooking method — "fried," "roasted," "grilled" changes fat and calories more than the ingredient itself.',
          'Quantify the vague parts — say "two spoons of olive oil" instead of "some oil."',
          'Anchor with one known item — "a cup of rice" plus the rest gets the whole plate into the right range.',
        ],
      },
      {
        type: 'p',
        text: 'And when something looks off, tap it and fix it. A good AI logging experience treats every correction as normal, not as a failure.',
      },
      { type: 'h', text: 'The bottom line' },
      {
        type: 'p',
        text: 'AI will not give you lab-grade numbers from a vague sentence, and no app can. What it does is remove the part that made tracking die: the searching, the tapping, the arithmetic. You trade a little precision for a lot of consistency — and for almost everyone, consistency is what moves the scale.',
      },
      {
        type: 'quote',
        text: 'Good enough, logged every day, beats perfect, logged twice a week.',
      },
    ],
  },
  {
    slug: 'free-macro-cheat-sheet',
    category: 'Resources',
    title: 'Free macro cheat sheet',
    excerpt:
      'A one-page guide to protein, carbs, and fats. How much you need and what 100 kcal of each looks like.',
    date: 'July 8, 2026',
    datetime: '2026-07-08',
    readTime: '5 min read',
    cover: {
      src: img('1543286386-713bdd548da4'),
      alt: 'A notebook with a hand-drawn chart, a ruler and a pencil on a wooden desk',
    },
    blocks: [
      {
        type: 'p',
        text: 'Macronutrients get complicated fast. They do not need to be. Here is the one-page version: what each macro does, roughly how much you need, and what 100 kcal of each actually looks like on a plate. Save it, screenshot it, stick it on the fridge.',
      },
      { type: 'h', text: 'The three numbers' },
      {
        type: 'ul',
        items: [
          'Protein — 4 kcal per gram. Builds and repairs tissue, keeps you full, protects muscle while you lose fat. The macro people under-eat.',
          'Carbohydrates — 4 kcal per gram. Your body\'s preferred fuel for hard training and sharp thinking. The macro most people fear for no reason.',
          'Fats — 9 kcal per gram. Hormones, absorption of vitamins, satiety. Calorie-dense by nature — a little goes a long way.',
        ],
      },
      {
        type: 'p',
        text: 'A workable starting point for most active adults: protein around 1.6–2 g per kg of body weight, fat at roughly 0.6–1 g per kg, and carbs filling whatever calories are left.',
      },
      {
        type: 'img',
        src: img('1504674900247-0877df9cc836', 1100),
        alt: 'Plates of grilled meat with fresh greens and vegetables set on a table',
        caption: 'Protein is the anchor: a palm-sized portion at every meal covers most of your daily need.',
      },
      { type: 'h', text: 'What 100 kcal looks like' },
      {
        type: 'p',
        text: 'Calories are abstract. Portions are not. Here is 100 kcal of each macro, roughly:',
      },
      {
        type: 'ul',
        items: [
          '100 kcal protein ≈ 125 g chicken breast, or 2 eggs, or 30 g of cheddar.',
          '100 kcal carbs ≈ 60 g rice (cooked), or a small banana, or a slice of bread.',
          '100 kcal fat ≈ 11 g butter, or 1.5 tbsp olive oil, or 18 g almonds.',
        ],
      },
      {
        type: 'p',
        text: 'Notice the pattern: 100 kcal of fat is a couple of bites, while 100 kcal of protein is a real portion. That is why "a handful of nuts" is so easy to overdo and why vegetables are so hard to overeat.',
      },
      {
        type: 'img',
        src: img('1494390248081-4e521a5940db', 1100),
        alt: 'A top-down breakfast spread with fruit bowls, yogurt and oatmeal',
        caption: 'Carbs at 100 kcal each: a banana, a small bowl of oats, or a slice of toast.',
      },
      { type: 'h', text: 'How to use this in a day' },
      {
        type: 'ul',
        items: [
          'Set protein first — fill ~30% of your calories with protein and the rest follows more easily.',
          'Add a palm of protein to every meal — it is the simplest rule that works.',
          'Let carbs match your training — bigger around workouts, lighter on rest days if you want.',
          'Measure fats loosely — thumbs, not scales, unless you are cutting hard.',
        ],
      },
      {
        type: 'p',
        text: 'You do not need to hit these numbers exactly. You need to know which direction you are off. Log a few normal days, compare them with this sheet, and the adjustment usually becomes obvious.',
      },
    ],
  },
  {
    slug: 'hit-your-macros-in-1-month',
    category: 'Guides',
    title: 'How to hit your macros in 1 month',
    excerpt:
      'A realistic week-by-week plan for beginners who want results without weighing every bite.',
    date: 'July 1, 2026',
    datetime: '2026-07-01',
    readTime: '7 min read',
    cover: {
      src: img('1506784983877-45594efa4cbe'),
      alt: 'An open planner notebook next to a cup of coffee on a white desk',
    },
    blocks: [
      {
        type: 'p',
        text: 'Most macro plans fail in week one because they ask for perfection from day one. This one does not. Over four weeks you go from "just log it" to hitting your targets most days — without weighing every bite or eating the same chicken-and-rice plate six times a week.',
      },
      { type: 'h', text: 'Week 1: just log' },
      {
        type: 'p',
        text: 'Do not change anything. Eat how you normally eat and log every meal, as accurately as you reasonably can. The goal this week is data, not discipline. By Sunday you will have an honest average — and an average is the only fair starting point for setting targets.',
      },
      {
        type: 'ul',
        items: [
          'Log within a few minutes of eating, not at midnight.',
          'Describe meals in detail — ingredients, cooking method, rough amounts.',
          'Never skip a day, even if the day was a disaster. Especially then.',
        ],
      },
      {
        type: 'img',
        src: img('1571019613454-1cb2f99b2d8b', 1100),
        alt: 'A woman doing sit-ups on a mat in a bright studio',
        caption: 'Week 1 is about observation. The training already works — the tracking just has to catch up.',
      },
      { type: 'h', text: 'Week 2: set real targets' },
      {
        type: 'p',
        text: 'Take your week-one average and move it slightly toward your goal — 300–500 kcal below maintenance for fat loss, 200–300 above for muscle gain. Then split it: protein first (roughly 1.6–2 g per kg), fat second (0.6–1 g per kg), carbs last. From today, you are no longer guessing your targets; you are testing them.',
      },
      { type: 'h', text: 'Week 3: protein first' },
      {
        type: 'p',
        text: 'Do not try to fix everything at once. This week, one rule: put a palm of protein at every meal. Protein is the macro that keeps you full, protects muscle, and quietly fixes the rest of the day — when protein is right, cravings and overeating usually drop on their own. Everything else stays as it was.',
      },
      { type: 'h', text: 'Week 4: close the gaps' },
      {
        type: 'p',
        text: 'Now look at your last two weeks of data and find the pattern. Carbs 60 g short every day? Add a snack. Fat double your target on weekends? That is your answer. Adjust one variable, keep the rest, and watch the daily totals land where you want them.',
      },
      {
        type: 'ul',
        items: [
          'Consistently short on protein? Add yogurt, eggs, or a shake — not a bigger dinner.',
          'Over on fat? Check oils, nuts, cheese, and sauces first.',
          'Over on carbs late at night? It is usually snacking, not dinner.',
          'Under calories overall? You are probably not hungry enough — add carbs around training.',
        ],
      },
      { type: 'h', text: 'What you will have at the end of the month' },
      {
        type: 'p',
        text: 'Four things: targets that came from your real life instead of a calculator, a protein habit that runs on autopilot, a log you actually trust, and a clear picture of exactly where your food goes off track. That last one is the real prize — after a month of logging, macro problems stop being mysterious.',
      },
      {
        type: 'quote',
        text: 'Month one is not about hitting the numbers. It is about knowing which numbers to hit.',
      },
    ],
  },
]
