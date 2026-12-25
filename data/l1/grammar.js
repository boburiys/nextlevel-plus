// Teacher's grammar guide for American Language Hub 1 (F1), one entry per lesson code.
// Markup inside strings: **word** = highlight. Traps are [wrong, right, why].
// Written for teens whose first languages are Uzbek / Russian (no articles, no present "be", SOV word order in Uzbek,
// no he/she split in Uzbek "u", no plural after numbers in Uzbek "uchta kitob").
window.GRAMMAR = {
/* ================= UNIT 1 ================= */
'1.1': {
  t: 'be: positive and negative',
  gist: '**am / is / are** link a person to a name, country, job or feeling. English sentences need a verb, so be has to be there even when Uzbek and Russian leave it out.',
  form: { head: ['', 'Positive', 'Negative'], rows: [
    ['I', "I **am** (I'm) from Tashkent.", "I'**m not** a student."],
    ['he / she / it', "She **is** (she's) Brazilian.", "He **isn't** (is not) here."],
    ['you / we / they', "They **are** (they're) friends.", "We **aren't** (are not) late."] ] },
  use: ['Names, ages, nationalities, jobs: *I\'m 14. She\'s Turkish.*', 'Where people and things are: *He\'s in class.*', 'Feelings and states: *We\'re tired. It\'s cold.*'],
  ex: ["I'**m** Aziz. I'**m** from Uzbekistan.", "She'**s** a teacher. She **isn't** a student.", "They'**re** from Spain. They **aren't** from Mexico.", "It'**s** cold today."],
  traps: [
    ['He teacher.', 'He **is** a teacher.', 'Uzbek / Russian have no present "be", so it disappears. The #1 error at this level.'],
    ['I is / you is', 'I **am** / you **are**', 'Learners pick one form for everything.'],
    ['She is 14 years.', "She's 14 / 14 **years old**.", 'Either the bare number or "years old"'],
    ['I amn\'t', "I'**m not**", 'There is no "amn\'t". Note: "aren\'t I?" exists, but not at F1.'],
    ['He is from Uzbek.', 'He is from **Uzbekistan**. He is **Uzbek**.', 'Country vs nationality'] ],
  teach: ['Start with yourself: "I\'m (name). I\'m from… I\'m not from…". Then point at students: "You\'re… He\'s…"', 'Board the table with the contractions in a different colour. Say the contracted forms, because that is what students will hear.', 'Practice: famous-people cards. "Is she American? No, she isn\'t… she\'s British."', 'Drill the short forms in chorus, then pairs: true / false sentences about classmates.'],
  ccq: ['"She\'s a doctor." Is this about now or the past? (now)', 'Which word is missing in "He from Turkey"? (is)'],
  scope: ['Do: am / is / are, positive and negative, full and short forms, nationalities.', 'Leave: questions (that is 1.2), "there is", past was/were (Unit 6).'],
  tip: 'Never let "He teacher" go uncorrected. A quick finger-gap correction (hold up fingers, point at the missing word) is enough.' },

'1.2': {
  t: 'be: questions and short answers',
  gist: 'To make a question with be, **swap** the subject and the verb: *You are → Are you…?* Answer with a short answer, not just yes or no.',
  form: { head: ['', 'Question', 'Short answers'], rows: [
    ['yes/no', '**Are** you from Bukhara?', 'Yes, I **am**. / No, I\'**m not**.'],
    ['', '**Is** it far?', 'Yes, it **is**. / No, it **isn\'t**.'],
    ['wh-', 'Where **are** you from?', 'I\'m from Samarkand.'],
    ['', 'How old **is** he? What **is** it?', 'He\'s 15. It\'s a museum.'] ] },
  use: ['Asking for personal information: *What\'s your name? Where are you from? How old are you?*', 'Asking about places: *Is it big? How far is it?*'],
  ex: ['**Are** you a student? Yes, I **am**.', '**Is** Tashkent big? Yes, it **is**.', 'Where **is** the museum? It\'s in the center.', 'How far **is** it? It\'s 300 kilometers.'],
  traps: [
    ['You are from Tashkent?', '**Are you** from Tashkent?', 'Rising intonation alone is fine in speech but is not the target form.'],
    ['Yes, I\'m.', 'Yes, I **am**.', 'Positive short answers are never contracted.'],
    ['Where you are from?', 'Where **are you** from?', 'Word order: wh- + be + subject'],
    ['Do you are…?', '**Are** you…?', 'No do with be'] ],
  teach: ['Model a "chain interview": ask one student, they ask the next.', 'Board the word order as moving boxes: [You][are] → [Are][you]?', 'Big numbers (vocab): practise *How far is it? / What is the population?*', 'Find someone who… (Are you 14? Is your birthday in May?)'],
  ccq: ['What comes first in a question, the verb or the person? (the verb)', 'Can we say "Yes, I\'m"? (no)'],
  scope: ['Do: yes/no questions, short answers, where/what/how old/how far + be.', 'Leave: do/does questions (Unit 4), question tags.'],
  tip: 'Insist on full short answers ("Yes, I am") in drills, but in free speaking let "Yes!" go. It is natural.' },

'1.3': {
  t: 'a/an, plural nouns; this, that, these, those',
  gist: 'Use **a/an** with one countable thing. Use **-s** for more than one. **this/these** = near me; **that/those** = far from me.',
  form: { head: ['', 'One (singular)', 'More (plural)'], rows: [
    ['near', '**this** pen', '**these** pens'],
    ['far', '**that** bag', '**those** bags'],
    ['a / an', '**a** book, **a** university (sound /j/)', '**an** apple, **an** hour (sound /a/)'],
    ['spelling', 'box, watch, bus, glass', 'box**es**, watch**es** · city→cit**ies** · key→key**s**'],
    ['irregular', 'man, woman, child, person', '**men, women, children, people**'] ] },
  use: ['a/an = one, not specific: *It\'s a phone.*', 'this/that point at things: *Is this your bag?*', 'The choice of **an** depends on the SOUND, not the letter: *an hour*, *a uniform*.'],
  ex: ['It\'s **an** umbrella.', '**These** are my keys.', 'What\'s **that**? It\'s **a** passport.', 'Are **those** your glasses?'],
  traps: [
    ['three book', 'three book**s**', 'Uzbek does not pluralize after numbers (uchta kitob).'],
    ['It is phone.', 'It\'s **a** phone.', 'No articles in L1, so a/an is easy to forget.'],
    ['This is my keys.', '**These are** my keys.', 'this/these must match the noun'],
    ['a apple / an university', '**an** apple / **a** university', 'Sound rule, not letter rule'],
    ['childs, peoples', '**children, people**', 'Irregular plurals'] ],
  teach: ['Real objects! Empty your own bag on the desk. Pick things up (this/these) and point across the room (that/those).', 'Pronunciation of -s: /s/ books, /z/ bags, /ɪz/ boxes. Clap the extra syllable in "box-es".', 'Game: "What\'s in my bag?" Students guess with "Is it a…?"', 'Hand-luggage text (SB): students list items with a/an.'],
  ccq: ['I\'m holding the pen. this or that? (this)', 'Why "an hour" and not "a hour"? (the sound starts with a vowel)'],
  scope: ['Do: a/an, regular + common irregular plurals, the four demonstratives with be.', 'Leave: the, uncountables (Unit 8), "this one / that one".'],
  tip: 'Distance is shown with your body: arm close = this, arm extended = that. Students copy the gesture while they speak.' },

'1.4': {
  cafe: true, t: 'Greet people and make introductions',
  gist: 'Fixed phrases for saying hello and introducing people. Teach them as chunks; don\'t analyze them.',
  phrases: ['Hi / Hello. Good morning / afternoon / evening.', 'How are you? I\'m fine, thanks. And you?', 'This is my friend, Dilnoza.', 'Nice to meet you. / Nice to meet you, too.', 'See you later. / Have a nice day. / Bye.'],
  traps: [['Good night (as hello)', 'Good **evening**', '"Good night" is only for leaving or going to bed.'], ['I\'m fine, thanks. (and stop)', '…thanks. **And you?**', 'Always return the question.']],
  teach: ['Watch the video, then students note who meets whom.', 'Mingle: students hold a "name card" and introduce their partner to a third student.'],
  tip: 'Teach the intonation: a rise on "Nice to meet you", with the stress on "too" in the reply.' },

/* ================= UNIT 2 ================= */
'2.1': {
  t: 'Possessive adjectives and \'s',
  gist: '**my, your, his, her, its, our, their** come before a noun to show who has something. **\'s** joins a person and the thing: *Ali\'s brother*.',
  form: { head: ['Subject', 'Possessive', 'Example'], rows: [
    ['I', '**my**', 'my mother'], ['you', '**your**', 'your book'], ['he', '**his**', 'his sister'], ['she', '**her**', 'her father'],
    ['it', '**its**', 'its name'], ['we', '**our**', 'our teacher'], ['they', '**their**', 'their house'],
    ['name + \'s', '**Ali\'s** bag', 'plural: my **parents\'** car'] ] },
  use: ['Family and belongings: *This is my brother. His name is Javlon.*', '\'s with people\'s names and family words: *my sister\'s friend*.'],
  ex: ['**My** mother is a doctor. **Her** name is Malika.', 'This is **Sardor\'s** phone.', '**Their** children are 5 and 8.', 'What\'s **your** brother\'s name?'],
  traps: [
    ['She is my sister. His name is Laylo.', '… **Her** name is Laylo.', 'Uzbek "u / uning" has no gender, so his/her get mixed. Very common!'],
    ['the book of Ali', '**Ali\'s** book', 'Translated from L1 structure'],
    ['it\'s name', '**its** name', 'it\'s = it is'],
    ['they / there / their', '**their** house', 'Same sound, three spellings'] ],
  teach: ['Draw your own family tree on the board (or a famous family). Ask: "Who is Dilshod?" "He\'s my brother. His wife is…"', 'Collect objects from students and give them back: "Is this Madina\'s pen?" "Yes, it\'s her pen."', 'Students draw their own family tree and describe it to a partner, who draws it.'],
  ccq: ['"Kamola and her brother": is the brother Kamola\'s? (yes)', 'Talking about a girl\'s book: his or her? (her)'],
  scope: ['Do: all possessive adjectives, \'s with one person, s\' with plural nouns (just recognition).', 'Leave: possessive pronouns (mine, yours), "whose".'],
  tip: 'his/her mistakes will continue for months. Correct them gently every time with a gesture (point at a boy or a girl).' },

'2.2': {
  t: 'have / has',
  gist: 'Use **have** for possession, family and appearance. Use **has** for he / she / it. Negatives and questions use **do / does**.',
  form: { head: ['', 'Positive', 'Negative / Question'], rows: [
    ['I / you / we / they', 'I **have** brown eyes.', 'I **don\'t have** a sister. / **Do** you **have**…?'],
    ['he / she / it', 'She **has** long hair.', 'He **doesn\'t have** a beard. / **Does** she **have**…?'] ] },
  use: ['Appearance: *He has short black hair and green eyes.*', 'Family and possessions: *I have two brothers.*', 'American English uses **have** (not "have got") in everyday speech.'],
  ex: ['My brother **has** curly hair.', 'I **have** blue eyes.', 'She **doesn\'t have** glasses.', '**Does** your dad **have** a beard? Yes, he **does**.'],
  traps: [
    ['She have long hair.', 'She **has** long hair.', '3rd person form'],
    ['He doesn\'t has…', 'He **doesn\'t have**…', 'After does/doesn\'t, always use the base form "have".'],
    ['I am have a brother.', 'I **have** a brother.', 'be + have mixed together'],
    ['He has 15 years.', 'He **is** 15.', 'Russian/Uzbek age structure. Ages use be!'] ],
  teach: ['Photo cards of people: "She has long hair. She doesn\'t have glasses."', 'Guess who: one student describes a classmate ("She has…"), others guess.', 'Pronunciation: has /hæz/ in positives, but the weak form /həz/ appears later.'],
  ccq: ['Is "have" or "has" used with my sister? (has)', 'After "doesn\'t", have or has? (have)'],
  scope: ['Do: have/has for appearance and family, negatives and questions with do/does (just as chunks).', 'Leave: "have got" (British), have as an action verb (have breakfast, Unit 3).'],
  tip: 'This lesson sneaks in do/does before Unit 4. Don\'t explain the full rule yet. Treat "doesn\'t have" as a chunk.' },

'2.3': {
  t: 'Using adjectives',
  gist: 'Adjectives come **before** a noun or **after be**. They **never** take -s.',
  form: { head: ['Position', 'Example'], rows: [
    ['be + adjective', 'My friend is **funny**.'],
    ['adjective + noun', 'She\'s a **friendly** person.'],
    ['very / really + adj', 'He\'s **very** shy. They\'re **really** nice.'],
    ['plural: no -s', '**kind** people (not kinds people)'] ] },
  use: ['Describing personality and appearance: *a quiet, hard-working student*.', 'very / really make adjectives stronger.'],
  ex: ['My roommate is **messy**.', 'She\'s a **creative** person.', 'They\'re **very** **friendly**.', 'He has a **big** family.'],
  traps: [
    ['She is a person friendly.', 'She\'s a **friendly person**.', 'Adjective goes before the noun'],
    ['They are friendlies.', 'They\'re **friendly**.', 'Adjectives never take -s'],
    ['He is very much shy.', 'He\'s **very** shy.', 'very + adjective, not "very much"'],
    ['She is beauty.', 'She\'s **beautiful**.', 'Noun vs adjective form'] ],
  teach: ['Personality adjectives: mime them (shy, lazy, funny) and let students guess.', 'Sentence-building race: word cards (a / is / friendly / she / person) to put in order.', 'Speaking Hub: choose a roommate. Students describe themselves using 3 adjectives.'],
  ccq: ['Where does the adjective go: "a ___ person ___"? (before person)', '"They are kinds" — right or wrong? (wrong)'],
  scope: ['Do: position, no plural -s, very / really.', 'Leave: adjective order (big old red…), -ed / -ing adjectives, comparatives (Unit 10).'],
  tip: 'Opposite pairs (shy ↔ confident, lazy ↔ hard-working) are easier to remember than single words.' },

'2.4': {
  cafe: true, t: 'Make and respond to requests',
  gist: 'Polite requests use **Can I…? / Could I…? / I\'d like…** and replies like *Sure / Here you go*.',
  phrases: ['Can I have a coffee, please?', 'Could I have the menu, please?', 'I\'d like a sandwich, please.', 'Sure. / Of course. / Here you go.', 'Sorry, we don\'t have any…'],
  traps: [['Give me a coffee.', '**Can I have** a coffee, **please**?', 'Imperatives sound rude in English service situations.'], ['I want a tea.', '**I\'d like** a tea.', '"I want" is too direct in a café.']],
  teach: ['Watch the café video and write down every request you hear.', 'Role-play a café with a menu on the board. Swap roles. Add a problem ("Sorry, no milk").'],
  tip: '"Could" is a little more polite than "can". At this level, both are fine.' },

/* ================= UNIT 3 ================= */
'3.1': {
  t: 'Simple present: positive',
  gist: 'Use it for **routines, habits and facts**. Add **-s** after he / she / it. That is the only change.',
  form: { head: ['', 'Form', 'Spelling of -s'], rows: [
    ['I / you / we / they', 'I **work** at a bank.', '—'],
    ['he / she / it', 'She **works** at a bank.', 'work**s** · watch**es**, go**es** · stud**ies** · **has**'] ] },
  use: ['Daily routines: *I get up at 7.*', 'Habits: *He plays soccer on Saturdays.*', 'Facts: *Water boils at 100°C.*'],
  ex: ['I **get up** at 6:30 every day.', 'My mom **works** in a hospital.', 'He **watches** TV after dinner.', 'She **studies** English on Mondays.'],
  traps: [
    ['He work in a bank.', 'He **works**…', 'The -s is the #1 error at every level. Expect it for years.'],
    ['I works', 'I **work**', 'Over-applying the -s'],
    ['He is work every day.', 'He **works** every day.', 'Mixing be + verb (Russian "он есть работает" thinking)'],
    ['She gos / studys', 'She **goes** / **studies**', 'Spelling'] ],
  teach: ['Tell your real day: "I get up at… I have breakfast…". Mime each step with a clock.', 'Then a celebrity routine in the 3rd person. Highlight -s in a colour.', '-s pronunciation: /s/ works, /z/ plays, /ɪz/ watches.', 'Pairs: interview, then report to the class ("Aziz gets up at 7").'],
  ccq: ['Is this about today only or every day? (every day)', 'Which person needs -s? (he / she / it)'],
  scope: ['Do: positive forms, -s rules, routines vocabulary, time phrases.', 'Leave: negatives (3.3) and questions (Unit 4).'],
  tip: 'Reporting a partner\'s answers ("She gets up…") is the best way to practise -s. The 3rd person is where the -s lives.' },

'3.2': {
  t: 'Adverbs of frequency',
  gist: '**always, usually, often, sometimes, hardly ever, never** say how often. They go **before the main verb** but **after be**.',
  form: { head: ['Rule', 'Example'], rows: [
    ['before main verb', 'I **usually** walk to school.'],
    ['after be', 'She is **never** late.'],
    ['scale', 'always 100% · usually · often · sometimes · hardly ever · never 0%'],
    ['sometimes can move', '**Sometimes** I cook. / I cook **sometimes**.'] ] },
  use: ['Talking about habits: *How often do you…?*', 'Time prepositions (vocab): **at** 7:00, **on** Monday, **in** the morning / in July.'],
  ex: ['I **always** have breakfast.', 'He **hardly ever** plays video games.', 'We are **often** tired on Fridays.', 'They **never** eat meat.'],
  traps: [
    ['I go always to the gym.', 'I **always go** to the gym.', 'Russian/Uzbek have flexible order'],
    ['She never is late.', 'She **is never** late.', 'After be'],
    ['I don\'t never…', 'I **never**… / I don\'t **ever**…', 'Double negative'],
    ['on the morning / in Monday', '**in** the morning / **on** Monday', 'Prepositions of time'] ],
  teach: ['Draw a 0–100% line on the board and place the adverbs on it.', 'Survey: "How often do you…?" Students answer with an adverb and then a number.', 'Screen-free week text: students rate their own screen habits.'],
  ccq: ['Which is more: often or sometimes? (often)', '"He is always" or "He always is"? (is always)'],
  scope: ['Do: six adverbs, position with be / other verbs, How often…?', 'Leave: "every day / once a week" in depth, and adverbs at the end of a sentence.'],
  tip: 'The "be is different" rule is the hard part. Use a contrast pair on the board: *I always walk. / I am always tired.*' },

'3.3': {
  t: 'Simple present: negative',
  gist: 'Add **don\'t / doesn\'t** + the base verb. The **-s moves** to "does", so the main verb loses it.',
  form: { head: ['', 'Negative'], rows: [
    ['I / you / we / they', 'I **don\'t** like parties.'],
    ['he / she / it', 'She **doesn\'t** like parties. (not likes)'],
    ['full forms', 'do not / does not (formal, or for emphasis)'] ] },
  use: ['Saying what isn\'t true or isn\'t a habit: *We don\'t celebrate Halloween.*'],
  ex: ['I **don\'t** eat fish.', 'He **doesn\'t** work on Sundays.', 'We **don\'t** have school on Navruz.', 'My sister **doesn\'t** like loud music.'],
  traps: [
    ['He doesn\'t likes', 'He **doesn\'t like**', 'Double -s. Show that the -s "jumps" to does.'],
    ['I not like it.', 'I **don\'t** like it.', 'Direct translation of "не / -ma-"'],
    ['She don\'t…', 'She **doesn\'t**…', 'Very common, even in native slang, but wrong at this level'],
    ['I am not like…', 'I **don\'t** like…', 'be / do confusion'] ],
  teach: ['"-s jumps" visual: write "She likes", draw an arrow taking the s to "does" → "She does + n\'t like".', 'True/false about you: "I don\'t drink coffee." Students guess true or false.', 'Festival blog (SB): students compare it with Uzbek holidays ("We don\'t… but we…").'],
  ccq: ['In "He doesn\'t play", where is the -s? (in does)', 'Is "I don\'t" or "I doesn\'t" correct? (don\'t)'],
  scope: ['Do: don\'t / doesn\'t + base verb; contrast with positives.', 'Leave: questions (4.1).'],
  tip: 'Say "the -s can only be in one place" and repeat it. Students like a simple rule they can check themselves.' },

'3.4': {
  cafe: true, t: 'Make and respond to suggestions',
  gist: 'Suggest with **Let\'s… / Why don\'t we…? / How about + -ing?** Reply with agreement or a polite no.',
  phrases: ['Let\'s go to the park.', 'Why don\'t we watch a movie?', 'How about going to the café?', 'Good idea! / Sounds great!', 'I\'m not sure. / I\'d rather… / Maybe another time.'],
  traps: [['How about go…?', 'How about **going**…?', '-ing after "how about"'], ['Let\'s to go.', 'Let\'s **go**.', 'Base verb after let\'s']],
  teach: ['Plan a class party or trip: groups suggest and agree on 3 things.', 'Sentence starter cards: each student must use all three structures.'],
  tip: 'Practise saying "no" politely. Teens often say only "No."' },

/* ================= UNIT 4 ================= */
'4.1': {
  t: 'Simple present: yes/no questions and short answers',
  gist: 'Put **Do / Does** at the front, then use the base verb. Answer with **Yes, I do / No, she doesn\'t**.',
  form: { head: ['', 'Question', 'Short answers'], rows: [
    ['I / you / we / they', '**Do** you **work** at night?', 'Yes, I **do**. / No, I **don\'t**.'],
    ['he / she / it', '**Does** she **wear** a uniform?', 'Yes, she **does**. / No, she **doesn\'t**.'] ] },
  use: ['Asking about jobs and habits: *Does he travel a lot?*'],
  ex: ['**Do** you **like** your job? Yes, I **do**.', '**Does** your dad **work** outside? No, he **doesn\'t**.', '**Do** they **speak** English? Yes, they **do**.'],
  traps: [
    ['Does she works?', 'Does she **work**?', 'The -s jumps to does again'],
    ['You like pizza?', '**Do** you like pizza?', 'Intonation-only questions from L1'],
    ['Yes, I like.', 'Yes, I **do**.', 'Short answer with do'],
    ['Are you work…?', '**Do** you work…?', 'be / do mix. Rule: verb → do, adjective/noun → be'] ],
  teach: ['20 questions / What\'s my job? A student thinks of a job; the class asks only yes/no questions: "Do you work outside?"', 'Linking sounds (pron.): "Does_she" /dʌʃi/, "Do_you" /dəjə/.', 'Contrast board: *Are you tired?* (adj) vs *Do you work?* (verb).'],
  ccq: ['"___ you like tea?" Do or Are? (Do)', 'After "Does she", work or works? (work)'],
  scope: ['Do: yes/no questions + short answers, be vs do.', 'Leave: wh- questions (4.3), question tags.'],
  tip: 'The "be or do?" decision is the real problem. Spend 5 minutes on mixed drills: tired / live / happy / play…' },

'4.2': {
  t: 'have to / don\'t have to',
  gist: '**have to** = it\'s necessary (a rule or obligation). **don\'t have to** = it\'s **not necessary**, but you can if you want. It does NOT mean "you mustn\'t".',
  form: { head: ['', 'Positive', 'Negative / Question'], rows: [
    ['I / you / we / they', 'I **have to** wear a uniform.', 'We **don\'t have to** work on Sundays. / **Do** you **have to**…?'],
    ['he / she / it', 'She **has to** start at 8.', 'He **doesn\'t have to** travel. / **Does** he **have to**…?'] ] },
  use: ['Job rules: *Doctors have to work at night.*', 'Freedom from obligation: *Students don\'t have to wear a tie.*'],
  ex: ['Nurses **have to** work weekends.', 'I **don\'t have to** get up early on Saturday.', 'She **has to** wear a helmet.', '**Do** you **have to** do homework every day?'],
  traps: [
    ['You don\'t have to smoke here. (= forbidden)', 'You **can\'t** smoke here.', 'Biggest meaning trap: don\'t have to = not necessary'],
    ['She have to…', 'She **has to**…', '3rd person'],
    ['I have to went', 'I have to **go**', 'Base verb after "to"'],
    ['I must to…', 'I **have to**… / I **must**…', '"must" is not taught here; don\'t mix it in'] ],
  teach: ['Jobs quiz: "This person has to wear a uniform, doesn\'t have to work at night…" Who is it?', 'Draw a ✓ / ✗ / ? table: necessary / not necessary / (later: forbidden).', 'Pron.: have to = /hæftə/, has to = /hæstə/. Drill it with backchaining.'],
  ccq: ['"You don\'t have to come": can I come if I want? (yes)', 'Is it a rule or a choice? (have to = rule)'],
  scope: ['Do: have to / has to / don\'t have to, questions.', 'Leave: must / mustn\'t, had to (past).'],
  tip: 'Always check meaning with the CCQ "Can I if I want?" for don\'t have to. Without it, students translate it as "нельзя".' },

'4.3': {
  t: 'Question words',
  gist: '**Wh- word + do/does + subject + verb?** (or wh- + be). The question word asks for the specific information you need.',
  form: { head: ['Word', 'Asks about', 'Example'], rows: [
    ['what', 'thing', '**What** do you study?'], ['where', 'place', '**Where** does she live?'], ['when / what time', 'time', '**When** does class start?'],
    ['who', 'person', '**Who** is your teacher?'], ['why', 'reason', '**Why** do you like it?'], ['how / how much / how long', 'way, price, length', '**How long** is the course?'],
    ['which', 'choice from a few', '**Which** course do you want?'] ] },
  use: ['Getting information: course FAQ, interviews, career fair.'],
  ex: ['**Where** do you study?', '**What time** does the class start?', '**How much** is the course?', '**Why** do you want to learn Spanish?'],
  traps: [
    ['Where you live?', 'Where **do you** live?', 'Missing do (L1 has no auxiliary)'],
    ['Where does she lives?', 'Where does she **live**?', '-s jump again'],
    ['What is your name is?', 'What **is** your name?', 'Doubling the verb'],
    ['How many is it?', 'How **much** is it?', 'Price = how much'] ],
  teach: ['Give the answers, students make the questions (Jeopardy style): "In Tashkent." → "Where do you live?"', 'Word-order formula on the board: QW + do/does + S + V. Students check their questions with it.', 'Speaking Hub: plan an adult course. Partners interview each other with 6 different question words.'],
  ccq: ['"___ is the course? It\'s $200." (How much)', 'Which word asks for a reason? (why)'],
  scope: ['Do: what, where, when, what time, who, why, how, how much, how long, which.', 'Leave: subject questions (Who lives here?), whose, indirect questions.'],
  tip: 'Make "QASI" (Question word, Auxiliary, Subject, Infinitive) a class password. Students love acronyms.' },

'4.4': {
  cafe: true, t: 'Ask for someone and leave a message',
  gist: 'Phone and reception English: ask for someone, explain they\'re not there, take a message.',
  phrases: ['Hello, can I speak to Ms. Karimova, please?', 'Sorry, she isn\'t here right now.', 'Can I take a message? / Can I leave a message?', 'Can you ask her to call me back?', 'What\'s your number? / Can you spell that, please?'],
  traps: [['I am Aziz. (on the phone)', '**This is** Aziz.', 'On the phone we say "This is…"'], ['Call me back to me.', 'Call **me** back.', '']],
  teach: ['Back-to-back phone calls: students sit back to back, so they can\'t see each other\'s faces.', 'The receiver must write the message correctly: name, number, reason.'],
  tip: 'Revise the alphabet and numbers here. Spelling names is the real challenge.' },

/* ================= UNIT 5 ================= */
'5.1': {
  t: 'there is / there are',
  gist: 'Use it to say something **exists** in a place. **there is** + one thing, **there are** + more than one. The place often comes at the end.',
  form: { head: ['', 'Singular', 'Plural'], rows: [
    ['+', '**There\'s** a sofa in the living room.', '**There are** two chairs.'],
    ['−', '**There isn\'t** a TV.', '**There aren\'t** any pictures.'],
    ['?', '**Is there** a balcony? Yes, there **is**.', '**Are there** any windows? No, there **aren\'t**.'] ] },
  use: ['Describing rooms and places: *There\'s a bed next to the window.*', 'Prepositions of place (vocab): in, on, under, next to, between, behind, in front of.'],
  ex: ['**There\'s** a lamp on the desk.', '**There are** three bedrooms.', '**Is there** a kitchen? Yes, **there is**.', '**There aren\'t any** plants.'],
  traps: [
    ['In my room is a bed.', '**There\'s** a bed in my room.', 'L1 word order (В комнате есть…)'],
    ['There is two chairs.', 'There **are** two chairs.', 'Agreement'],
    ['It is a bed in my room.', '**There is** a bed…', 'it vs there'],
    ['Have a bed in my room.', '**There\'s** a bed…', 'Uzbek "bor" / Russian "есть" translated as have'] ],
  teach: ['Picture dictation: you describe your room; students draw it, then compare.', 'Spot the difference with two room pictures in pairs.', 'Prepositions: put a pen in / on / under a box; students say where it is.'],
  ccq: ['One sofa: there is or there are? (is)', 'Does "there\'s a TV" tell us where or that something exists? (that it exists)'],
  scope: ['Do: +/−/? with a / any / numbers, prepositions of place.', 'Leave: there was / were (past), "a lot of" with there.'],
  tip: '"any" in negatives and questions is introduced here as a chunk. Unit 8 explains it properly.' },

'5.2': {
  t: 'can (ability and possibility)',
  gist: '**can + base verb** = it\'s possible or you are able. The form is the **same for everyone**: no -s, no do.',
  form: { head: ['', 'Form'], rows: [
    ['+', 'You **can** buy stamps here. She **can** swim.'],
    ['−', 'You **can\'t** park here.'],
    ['?', '**Can** I get a bus to the airport? Yes, you **can**. / No, you **can\'t**.'] ] },
  use: ['What is possible in a place: *You can see old buildings in Khiva.*', 'Ability: *I can speak three languages.*'],
  ex: ['You **can** buy food at the market.', 'You **can\'t** swim in this river.', '**Can** I pay by card?', 'My brother **can** play the guitar.'],
  traps: [
    ['He cans swim.', 'He **can** swim.', 'No -s with can'],
    ['I can to speak', 'I can **speak**', 'No "to"'],
    ['Do you can…?', '**Can** you…?', 'No do'],
    ['can /kæn/ in every sentence', 'I c\'n /kən/ swim · I **can\'t** /kænt/', 'Weak form in positives, strong in negatives. Listening trap!'] ],
  teach: ['City guide: students write "In my city you can… you can\'t…" for a tourist.', 'Pron. listening: you say "can" or "can\'t" (weak vs strong), students hold up a ✓ or ✗ card.', 'Find someone who can… (dance, cook plov, ride a horse).'],
  ccq: ['"She can swim": does it need -s? (no)', 'Which word is louder: can or can\'t? (can\'t)'],
  scope: ['Do: can / can\'t for possibility and ability, questions.', 'Leave: could (Unit 7), can for permission in detail, be able to.'],
  tip: 'The can / can\'t sound difference matters more than the grammar. Native speakers hear the stress, not the "t".' },

'5.3': {
  t: 'Imperatives',
  gist: 'Use the **base verb** at the start to give instructions, advice or warnings. Negative: **Don\'t** + verb. There\'s no subject.',
  form: { head: ['', 'Example'], rows: [
    ['+', '**Visit** the old town. **Take** a taxi.'],
    ['−', '**Don\'t** **miss** the market. **Don\'t** **be** late.'],
    ['softer', '**Please** sit down. / Sit down, **please**.'] ] },
  use: ['Tips for visitors, instructions, signs, recipes: *Try the plov! Don\'t drink tap water.*'],
  ex: ['**Go** straight on.', '**Don\'t** forget your passport!', '**Visit** Registan Square at night.', '**Be** careful!'],
  traps: [
    ['You go straight. (as instruction)', '**Go** straight.', 'Extra "you"'],
    ['Not be late.', '**Don\'t** be late.', 'L1 negative'],
    ['Don\'t to forget.', 'Don\'t **forget**.', 'No "to"'],
    ['Give me pen! (to a teacher)', '**Can you give** me a pen, **please**?', 'Imperatives can sound rude, so teach politeness.'] ],
  teach: ['Classroom instructions game: "Simon says" with imperatives (Stand up! Don\'t sit down!).', 'Write a "Top tips for visitors to Tashkent" poster.', 'Adjectives (vocab) go into the tips: "Visit the beautiful…"'],
  ccq: ['Is there a "you" in "Sit down"? (no, but we mean you)', 'How do we make it negative? (Don\'t + verb)'],
  scope: ['Do: positive and negative imperatives, please, Let\'s (recycle 3.4).', 'Leave: "Do sit down" (emphatic), imperatives with "you" for emphasis.'],
  tip: 'Teach the "please + softening" rule now. Teens often use imperatives to the teacher.' },

'5.4': {
  cafe: true, t: 'Ask for and give directions',
  gist: 'Fixed phrases for asking the way and giving step-by-step directions.',
  phrases: ['Excuse me, where\'s the bank? / How do I get to the station?', 'Go straight ahead. / Turn left / right. / Take the second left.', 'It\'s on the corner / opposite the park / next to the café.', 'It\'s about five minutes from here.', 'Thanks a lot! / You\'re welcome.'],
  traps: [['Go to left.', 'Turn left. / Go left.', 'No "to"'], ['Where is bank?', 'Where\'s **the** bank?', 'Article']],
  teach: ['Map on the board. One student gives directions with their eyes closed and the class follows.', 'Real school map: students guide a "visitor" to the canteen or library.'],
  tip: 'Recycle imperatives from 5.3. Directions are just imperatives in real life.' },

/* ================= UNIT 6 ================= */
'6.1': {
  t: 'Likes and dislikes (+ -ing / noun)',
  gist: '**like, love, enjoy, hate, don\'t mind, can\'t stand** + **noun** or **verb-ing**.',
  form: { head: ['Scale', 'Example'], rows: [
    ['❤️❤️ love', 'I **love** watching movies.'], ['❤️ like / enjoy', 'She **enjoys** reading.'], ['😐 don\'t mind', 'I **don\'t mind** documentaries.'],
    ['👎 don\'t like', 'He **doesn\'t like** dancing.'], ['👎👎 hate / can\'t stand', 'I **can\'t stand** horror movies.'] ] },
  use: ['Talking about entertainment: *Do you like concerts? I love going to concerts!*'],
  ex: ['I **love** **playing** video games.', 'She **doesn\'t like** reality shows.', 'Do you **enjoy** **watching** sports?', 'I **can\'t stand** **waiting**.'],
  traps: [
    ['I enjoy to watch', 'I enjoy **watching**', 'enjoy / don\'t mind / can\'t stand + -ing ONLY'],
    ['I very like it.', 'I **really** like it. / I like it **very much**.', 'L1 word order'],
    ['I like swim.', 'I like **swimming**.', 'Missing -ing'],
    ['I don\'t like nothing', 'I don\'t like **anything**', 'Double negative'] ],
  teach: ['Emoji scale on the board. Students place activities and say a sentence.', 'Class survey + bar chart: "What do you love / can\'t stand?"', 'Find your "taste twin": the classmate with the most matching likes.'],
  ccq: ['"I don\'t mind" — happy, angry or OK? (OK)', 'enjoy to read or enjoy reading? (reading)'],
  scope: ['Do: six verbs + -ing / noun, "really" / "very much".', 'Leave: like to vs like -ing differences, would like (different meaning).'],
  tip: '"like to + verb" is also correct in American English. Accept it, but teach -ing as the default.' },

'6.2': {
  t: 'was / were',
  gist: 'Past of be. **was** for I / he / she / it, **were** for you / we / they. Questions and negatives work just like am / is / are.',
  form: { head: ['', 'Positive', 'Negative', 'Question'], rows: [
    ['I / he / she / it', 'I **was** at home.', 'It **wasn\'t** good.', '**Was** she there? Yes, she **was**.'],
    ['you / we / they', 'They **were** late.', 'We **weren\'t** tired.', '**Were** you happy? No, I **wasn\'t**.'] ] },
  use: ['Finished past states and locations: *I was at a concert last night.*', 'Past time expressions (vocab): yesterday, last week, two days ago, in 2020.'],
  ex: ['The concert **was** amazing.', 'We **were** at the cinema yesterday.', 'The movie **wasn\'t** very good.', 'Where **were** you last night?'],
  traps: [
    ['I were', 'I **was**', 'Agreement'],
    ['Yesterday I was go to…', 'Yesterday I **went** to…', 'was + verb = mixing be and past simple'],
    ['before two days', 'two days **ago**', 'L1 calque (два дня назад)'],
    ['in last week', '**last** week', 'No preposition with last / yesterday'] ],
  teach: ['"Where were you?" timeline: yesterday 8 am, 3 pm, 9 pm. Students guess your answers.', 'Alibi game (light version): pairs agree on where they were, then the class questions them separately.', 'Pron.: was /wəz/ (weak) vs /wʌz/ in short answers.'],
  ccq: ['Now or past: "I was tired"? (past)', 'they was or they were? (were)'],
  scope: ['Do: was / were +/−/?, ago / last / yesterday.', 'Leave: past simple of other verbs (6.3), there was / were (just mention).'],
  tip: 'Keep "was/were + adjective or place" separate from action verbs, otherwise "I was go" appears. Use two board columns: BE | DO.' },

'6.3': {
  t: 'Simple past: regular and irregular verbs (positive)',
  gist: 'For finished actions in the past. Regular verbs add **-ed**. Irregular verbs have their own form and must be **learned by heart**. The form is the same for every person.',
  form: { head: ['Type', 'Example', 'Note'], rows: [
    ['regular', 'work → work**ed** · live → live**d** · study → stud**ied** · stop → stop**ped**', 'spelling rules'],
    ['irregular', 'go → **went** · have → **had** · see → **saw** · get → **got** · make → **made**', 'learn a list'],
    ['-ed sounds', '/t/ watched · /d/ played · /ɪd/ wanted, needed', '/ɪd/ only after t or d'] ] },
  use: ['Life events: *She was born in 2010. She started school in 2016.*', 'Stories: *Then he moved to New York.*'],
  ex: ['I **started** school in 2017.', 'We **went** to Samarkand last summer.', 'He **got** a job in 2020.', 'She **studied** in London.'],
  traps: [
    ['I goed', 'I **went**', 'Over-regularizing. It\'s normal and shows learning!'],
    ['work-ED /wɜːrkɪd/', '/wɜːrkt/', 'Pronouncing every -ed as an extra syllable'],
    ['He wents', 'He **went**', 'No -s in the past'],
    ['I born in 2010.', 'I **was born** in 2010.', 'Always "was born"'] ],
  teach: ['A teacher timeline: born → school → university → job. Students retell it.', 'Irregular verb "pairs" game (memory cards: go / went).', '-ed sound sorting: 3 columns /t/ /d/ /ɪd/, students clap the syllables.', 'Life-events interview → write a short biography of a partner.'],
  ccq: ['Is this action finished? (yes)', 'Does "she" need an -s in the past? (no)'],
  scope: ['Do: positive only, ~25 common irregulars, -ed pronunciation, was born.', 'Leave: negatives and questions (Unit 7), past progressive.'],
  tip: 'Give students a fixed list of 20 irregular verbs for the month and test 5 a lesson. A small, steady load works better than a full list.' },

'6.4': {
  cafe: true, t: 'Ask for and give opinions',
  gist: 'Phrases for asking what someone thinks and saying what you think.',
  phrases: ['What do you think of…? / How was the movie?', 'I think it\'s great. / In my opinion, …', 'I really liked it. / It was OK. / It wasn\'t my thing.', 'I agree. / Me too. / I\'m not sure about that.'],
  traps: [['I am agree.', 'I agree.', 'agree is a verb, not an adjective'], ['What do you think about? (end)', 'What do you think **of it**?', 'Object needed']],
  teach: ['Watch movie trailers (1 min each) and have a mini debate.', 'Opinion line: students stand on a line from "love it" to "hate it" and explain.'],
  tip: '"I am agree" is the classic error. Write it in a big red ✗ box on the wall.' },

/* ================= UNIT 7 ================= */
'7.1': {
  t: 'could (past ability / possibility)',
  gist: '**could** = the past of **can**. Same rules: the same form for everyone, then the base verb.',
  form: { head: ['', 'Example'], rows: [
    ['+', 'In 1900 you **could** travel by train.'],
    ['−', 'People **couldn\'t** fly across the ocean.'],
    ['?', '**Could** you swim when you were five? Yes, I **could**.'] ] },
  use: ['Past ability: *I could read when I was four.*', 'Past possibility: *You couldn\'t buy tickets online in 1990.*'],
  ex: ['My grandpa **could** ride a horse.', 'In the past people **couldn\'t** use cell phones.', '**Could** you speak English at 10?', 'We **couldn\'t** get a taxi.'],
  traps: [
    ['I could to swim', 'I could **swim**', 'No "to"'],
    ['He coulded / couldn\'t went', 'He **couldn\'t go**', 'Base verb after could'],
    ['Did you could…?', '**Could** you…?', 'No did'] ],
  teach: ['"Then and now" transportation pictures: 1900 vs today. "You could… but you couldn\'t…"', 'Interview older family members as homework: "What could you do as a child?"', 'Pron.: the "l" is silent → /kʊd/.'],
  ccq: ['"I could swim when I was 6": is it past or now? (past)', 'Can we say "could to"? (no)'],
  scope: ['Do: could / couldn\'t for past ability and possibility.', 'Leave: could for requests (recognise from 2.4), could for possibility in the future.'],
  tip: 'Contrast it on the board: *Now I can… / When I was 5 I could…* Students love writing about their younger selves.' },

'7.2': {
  t: 'Simple past: negative',
  gist: '**didn\'t + base verb** for all persons. The past form jumps to "did", just like the -s jumps to does.',
  form: { head: ['', 'Example'], rows: [
    ['all persons', 'I / she / they **didn\'t** go to the beach.'],
    ['regular', 'We **didn\'t** visit the museum. (not visited)'],
    ['irregular', 'He **didn\'t** take a taxi. (not took)'],
    ['be is different', 'It **wasn\'t** expensive. (not didn\'t be)'] ] },
  use: ['Travel stories: what didn\'t happen or go wrong. *We didn\'t have a map.*'],
  ex: ['I **didn\'t** sleep on the plane.', 'She **didn\'t** like the hotel.', 'They **didn\'t** miss the train.', 'The trip **wasn\'t** cheap.'],
  traps: [
    ['I didn\'t went', 'I didn\'t **go**', 'Double past. The most common error!'],
    ['I not went', 'I **didn\'t go**', 'L1 negative'],
    ['It didn\'t be good.', 'It **wasn\'t** good.', 'be has its own negative'] ],
  teach: ['"Holiday from hell" story: students tell about a trip where everything went wrong.', 'Correct the false sentences: "Columbus went to Australia." → "He didn\'t go to Australia. He went to…"', 'Travel phrases (vocab): miss a flight, check in, pack, book a hotel.'],
  ccq: ['After didn\'t, base verb or past? (base)', 'He didn\'t ___ (see / saw) it. (see)'],
  scope: ['Do: didn\'t + base verb, contrast with wasn\'t / weren\'t.', 'Leave: questions (7.3).'],
  tip: 'Use the same arrow drawing as in 3.3 (-s jumps to does). Now "-ed jumps to did". Students see the pattern.' },

'7.3': {
  t: 'Simple past: questions',
  gist: '**(Wh-) + Did + subject + base verb?** Short answers: *Yes, I did / No, I didn\'t.*',
  form: { head: ['', 'Question', 'Answer'], rows: [
    ['yes/no', '**Did** you **enjoy** the trip?', 'Yes, I **did**. / No, I **didn\'t**.'],
    ['wh-', 'Where **did** you **go**?', 'We went to Khiva.'],
    ['be', '**Was** it hot? Where **were** you?', 'Yes, it was.'] ] },
  use: ['Asking about trips, weekends and past events.'],
  ex: ['**Did** you **take** photos? Yes, I **did**.', 'When **did** you **arrive**?', 'Who **did** you **travel** with?', 'How **was** the flight?'],
  traps: [
    ['Did you went?', 'Did you **go**?', 'Double past'],
    ['Where you went?', 'Where **did you go**?', 'Missing did'],
    ['Did it was nice?', '**Was** it nice?', 'be questions don\'t use did'] ],
  teach: ['"Weekend" interviews with a mix of did / was questions. Check with the board rule: verb → did, adjective/place → was.', 'Guess the trip: a partner asks 10 yes/no questions to guess where you went.', 'Write the questions for a famous traveler interview.'],
  ccq: ['"___ you see the castle?" Did or Were? (Did)', '"___ it cold?" (Was)'],
  scope: ['Do: yes/no + wh- questions with did, was / were questions.', 'Leave: subject questions (Who went?), past progressive.'],
  tip: 'Now students know all three auxiliaries (do / does / did). A one-page summary table here helps them a lot.' },

'7.4': {
  cafe: true, t: 'Check in and out of a hotel',
  gist: 'Fixed hotel phrases: reservations, check-in, problems, check-out.',
  phrases: ['I have a reservation. My name is…', 'Can I see your passport, please?', 'What time is breakfast? / What time is check-out?', 'Is Wi-Fi included?', 'I\'d like to check out, please. / Can I pay by card?'],
  traps: [['I have a reserve.', 'I have a **reservation**.', 'Noun form'], ['I want check out.', 'I\'d like **to** check out.', '']],
  teach: ['Hotel role-play with a key card, a form and a problem card (no hot water, noisy room).'],
  tip: 'Recycle "Can I…?" requests from 2.4. Show students how much they can already say.' },

/* ================= UNIT 8 ================= */
'8.1': {
  t: 'Countable / uncountable nouns; some and any',
  gist: 'Countable nouns can be counted (an apple, two apples). Uncountable nouns can\'t (rice, water), so they have no a/an and no -s. **some** goes in positives, **any** in negatives and questions.',
  form: { head: ['', 'Countable', 'Uncountable'], rows: [
    ['+', 'There are **some** eggs.', 'There\'s **some** milk.'],
    ['−', 'There aren\'t **any** eggs.', 'There isn\'t **any** milk.'],
    ['?', 'Are there **any** eggs?', 'Is there **any** milk?'],
    ['offers', '**Would you like some** cookies?', '**Can I have some** water?'] ] },
  use: ['Food, shopping lists, what\'s in the fridge.', 'Offers and requests use **some** even in questions.'],
  ex: ['We need **some** tomatoes.', 'There isn\'t **any** bread.', 'Do you have **any** rice?', 'Would you like **some** tea?'],
  traps: [
    ['breads, rices, informations', 'bread, rice, information', 'Uncountable: no -s'],
    ['a water', '**some** water / **a bottle of** water', 'No a/an'],
    ['I don\'t have some…', 'I don\'t have **any**…', 'Negative = any'],
    ['The fruit are…', 'The fruit **is**…', 'Uncountable takes is'] ],
  teach: ['Fridge picture: "There\'s some… there aren\'t any…"', 'Sorting race: food cards into Countable / Uncountable boxes.', 'Shopping-list role-play for plov: "Do we have any carrots?"'],
  ccq: ['Can we count rice? one rice, two rices? (no → uncountable)', '"Is there ___ juice?" some or any? (any)'],
  scope: ['Do: basic food nouns, some / any, is / are agreement.', 'Leave: "any" meaning "it doesn\'t matter which", nouns that are both (a coffee / coffee).'],
  tip: 'Some words are uncountable in English but countable in Russian / Uzbek (e.g. advice, news, furniture). Keep a "tricky nouns" poster.' },

'8.2': {
  t: 'much, many, a lot of',
  gist: '**many** + countable, **much** + uncountable, both mainly in **negatives and questions**. **a lot of** works with both and in positive sentences.',
  form: { head: ['', 'Countable', 'Uncountable'], rows: [
    ['+', 'I eat **a lot of** apples.', 'I drink **a lot of** water.'],
    ['−', 'There aren\'t **many** eggs.', 'I don\'t drink **much** coffee.'],
    ['?', 'How **many** bottles?', 'How **much** sugar?'] ] },
  use: ['Quantities: *How much water do you drink a day?*', 'Containers (vocab): a bottle of, a can of, a bag of, a carton of, a jar of, a box of.'],
  ex: ['How **many** cans do we need?', 'I don\'t eat **much** sugar.', 'She drinks **a lot of** juice.', 'There aren\'t **many** cookies left.'],
  traps: [
    ['How much apples?', 'How **many** apples?', 'Countable → many'],
    ['I drink much water.', 'I drink **a lot of** water.', '"much" in positives sounds unnatural'],
    ['a lot apples', 'a lot **of** apples', 'Missing "of"'],
    ['a bottle water', 'a bottle **of** water', ''] ],
  teach: ['Healthy-diet quiz: "How much water / how many vegetables do you…?"', 'Container match-up: picture of jam → a jar of jam.', 'Pairs plan a party shopping list with quantities.'],
  ccq: ['"How ___ milk?" much or many? (much)', 'Positive sentence: "I eat much bread"? (no → a lot of)'],
  scope: ['Do: much / many / a lot of, How much / How many, containers.', 'Leave: few / little, too much, enough.'],
  tip: 'Simple rule for students: "If in doubt in a positive sentence, use a lot of." It is always correct.' },

'8.3': {
  t: 'a/an, the, no article',
  gist: '**a/an** = one, first mention, not specific. **the** = we both know which one (mentioned before, or the only one). **No article** = general things (plural or uncountable).',
  form: { head: ['Use', 'Example'], rows: [
    ['a/an: first mention, one of many', 'I bought **a** cake.'],
    ['the: second mention / we know which', '**The** cake was delicious.'],
    ['the: unique things', '**the** sun, **the** internet, **the** kitchen (in my house)'],
    ['no article: in general', 'I love **cake**. **Vegetables** are healthy.'] ] },
  use: ['Recipes and food descriptions: *Cut the onions. Add salt.*'],
  ex: ['I have **a** recipe. **The** recipe is from my grandmother.', '**Rice** is popular in Uzbekistan.', 'Put **the** pan on **the** stove.', 'She\'s **a** chef.'],
  traps: [
    ['The life is hard. / I like the music (in general)', '**Life** is hard. / I like **music**.', 'No "the" for general meaning'],
    ['She is doctor.', 'She\'s **a** doctor.', 'Jobs need a/an'],
    ['I play the soccer.', 'I play **soccer**.', 'Sports: no article'],
    ['Sun is hot.', '**The** sun is hot.', 'Unique → the'] ],
  teach: ['Story chain: "I have a dog and a cat. The dog is… the cat is…"', 'Recipe text (SB): highlight every article and ask "Why this one?"', 'Article ✓✗ gap-fill: a / an / the / Ø.'],
  ccq: ['"I saw a film. ___ film was long." (The)', '"___ apples are healthy" (in general): the or nothing? (nothing)'],
  scope: ['Do: the four core rules above.', 'Leave: articles with places / countries (the USA), "the" with superlatives (10.2 will show it), abstract nouns.'],
  tip: 'Articles are the hardest point for Uzbek / Russian speakers and won\'t be fixed in one lesson. Focus on noticing, not perfection.' },

'8.4': {
  cafe: true, t: 'Order food in a restaurant',
  gist: 'Restaurant phrases from greeting to paying the bill.',
  phrases: ['A table for two, please.', 'Are you ready to order? / I\'ll have the chicken, please.', 'Could I have some water, please?', 'Can we have the check, please?', 'Does it come with fries? / Is it spicy?'],
  traps: [['Give me the bill.', 'Can we have **the check**, please?', 'American: check (UK: bill)'], ['I will take…', 'I\'ll **have**…', '"have" is more natural']],
  teach: ['Make a class menu with prices; students order and calculate the bill.', 'Add a problem: "This isn\'t what I ordered."'],
  tip: 'Recycle some / any and much / many. "Would you like some…?" fits naturally here.' },

/* ================= UNIT 9 ================= */
'9.1': {
  t: 'Present progressive',
  gist: '**am / is / are + verb-ing** = an action happening **now** or around now.',
  form: { head: ['', 'Example'], rows: [
    ['+', 'She **is wearing** a red dress.'],
    ['−', 'I**\'m not buying** anything.'],
    ['?', '**Are** you **looking** for jeans? Yes, I **am**.'],
    ['spelling', 'wear → wear**ing** · make → mak**ing** · shop → shop**ping** · lie → l**ying**'] ] },
  use: ['Describing pictures and people right now: *He\'s trying on a jacket.*', 'Clothes (vocab): wear, try on, a T-shirt, sneakers, a jacket…'],
  ex: ['They**\'re shopping** at the mall.', 'He**\'s wearing** sneakers.', 'What **are** you **doing**? I**\'m reading**.', 'She **isn\'t listening**.'],
  traps: [
    ['She wearing a hat.', 'She**\'s** wearing a hat.', 'Missing be'],
    ['I am wear', 'I am wear**ing**', 'Missing -ing'],
    ['makeing / shoping', 'making / shopping', 'Spelling'],
    ['I am liking it.', 'I like it.', 'State verbs (like, know, want) aren\'t normally used in -ing (preview of 9.2)'] ],
  teach: ['Mime game: a student mimes and the class guesses "You\'re swimming!"', 'Describe the classroom right now: "Ali is writing. Madina is looking out the window."', 'Fashion show: students describe what a classmate is wearing.'],
  ccq: ['Is this happening now? (yes)', 'Which two parts make the verb? (be + -ing)'],
  scope: ['Do: form, spelling, use for now, clothes.', 'Leave: future use (I\'m meeting him tomorrow), state verbs in depth.'],
  tip: 'Pictures are perfect for this tense. Use any busy photo (a market, a park) for 5 minutes of description.' },

'9.2': {
  t: 'Simple present vs present progressive',
  gist: '**Simple present** = always, usually, habits, facts. **Present progressive** = now, today, this week (temporary).',
  form: { head: ['', 'Simple present', 'Present progressive'], rows: [
    ['meaning', 'habit / always true', 'now / temporary'],
    ['example', 'I usually **wear** jeans.', 'Today I**\'m wearing** a suit.'],
    ['time words', 'always, usually, every day, on Mondays', 'now, right now, today, this week, at the moment'],
    ['state verbs', 'like, love, know, want, need → **simple only**', '✗ I\'m knowing'] ] },
  use: ['Contrasting a routine with what\'s happening now: *He works in a bank, but today he\'s working from home.*'],
  ex: ['She usually **walks** to school, but today she**\'s taking** the bus.', 'I **don\'t** often **buy** clothes online.', 'What **are** you **doing** right now?', 'I **want** a new phone. (not I\'m wanting)'],
  traps: [
    ['I am go to school every day.', 'I **go** to school every day.', 'Mixing the forms'],
    ['Look! It rains.', 'Look! It**\'s raining**.', 'Now → progressive'],
    ['I\'m knowing the answer.', 'I **know** the answer.', 'State verb'],
    ['Usually I\'m playing…', 'Usually I **play**…', ''] ],
  teach: ['Two-column timeline on the board: a long arrow (always) vs a dot (now).', 'Celebrity "normal day vs today": "She usually trains, but today she\'s shopping."', 'Time-expression sort: students put expression cards into the two columns.'],
  ccq: ['"every Monday": which tense? (simple)', '"Shh! The baby ___ (sleep)." (is sleeping)'],
  scope: ['Do: the contrast, time expressions, 5–6 key state verbs.', 'Leave: full state-verb list, think / have with two meanings.'],
  tip: 'This is a meaning lesson, not a form lesson. Spend most of the time on "why this tense?" rather than on drilling forms.' },

'9.3': {
  t: 'Object pronouns',
  gist: 'Use **me, you, him, her, it, us, them** **after a verb or a preposition** instead of repeating a noun.',
  form: { head: ['Subject', 'Object', 'Example'], rows: [
    ['I', '**me**', 'Can you help **me**?'], ['you', '**you**', 'I\'ll call **you**.'], ['he', '**him**', 'Give it to **him**.'],
    ['she', '**her**', 'I like **her**.'], ['it', '**it**', 'I\'ll take **it**.'], ['we', '**us**', 'Come with **us**.'], ['they', '**them**', 'Look at **them**!'] ] },
  use: ['Shopping and services: *Can I try it on? I\'ll take them.*'],
  ex: ['I like this shirt. Can I try **it** on?', 'These shoes are great. I\'ll take **them**.', 'My brother needs a haircut. I\'m taking **him** to the barber.', 'Please call **us** tomorrow.'],
  traps: [
    ['Help I!', 'Help **me**!', 'Subject form after a verb'],
    ['I like she.', 'I like **her**.', ''],
    ['I gave him it the book.', 'I gave **him** the book.', 'Double object'],
    ['Me and my friend went…', '**My friend and I** went…', 'Subject position (accept "me and…" in speech, teach the correct form)'] ],
  teach: ['"Sentence replace": students rewrite a short text, replacing repeated nouns with pronouns.', 'Shop role-play: "Can I try them on? I\'ll take it."', 'Pointing game: "Give it to him / her / them."'],
  ccq: ['"I see ___ (she)." (her)', 'Is "me" before or after the verb? (after)'],
  scope: ['Do: all seven object pronouns after verbs and prepositions.', 'Leave: possessive pronouns, reflexives (myself).'],
  tip: 'Uzbek / Russian change the word ending for objects too (uni / её), so the concept is familiar. The forms are what students need to learn.' },

'9.4': {
  cafe: true, t: 'Shop for clothes',
  gist: 'Shop phrases: asking for sizes and colors, trying on, paying.',
  phrases: ['Can I help you? / I\'m just looking, thanks.', 'Do you have this in a medium / in blue?', 'Can I try it on? Where are the fitting rooms?', 'It\'s too big / small. Do you have a smaller one?', 'How much is it? I\'ll take it.'],
  traps: [['Can I try on it?', 'Can I try **it on**?', 'Pronoun goes in the middle'], ['How much it costs?', 'How much **is it**? / How much **does it** cost?', '']],
  teach: ['Pop-up "store" with clothes pictures and price tags. Shoppers and assistants swap roles.'],
  tip: '"try it on" is a great first example of how phrasal verbs work with pronouns (10.3 has more).' },

/* ================= UNIT 10 ================= */
'10.1': {
  t: 'Comparatives',
  gist: 'Compare **two** things with **adjective-er + than** or **more + adjective + than**.',
  form: { head: ['Adjective', 'Rule', 'Example'], rows: [
    ['1 syllable', '+ **-er**', 'tall → tall**er** · big → big**ger**'],
    ['ends in -y', 'y → **-ier**', 'easy → eas**ier** · happy → happ**ier**'],
    ['2+ syllables', '**more** + adj', '**more** beautiful, **more** dangerous'],
    ['irregular', '', 'good → **better** · bad → **worse** · far → **farther**'] ] },
  use: ['Comparing places and landscapes: *The mountains are colder than the desert.*'],
  ex: ['The Amu Darya is **longer than** the Zarafshan.', 'Mountains are **more dangerous than** hills.', 'Today is **hotter than** yesterday.', 'My English is **better** now.'],
  traps: [
    ['more bigger', '**bigger**', 'Double comparative'],
    ['more good / gooder', '**better**', 'Irregular'],
    ['bigger that / bigger then', 'bigger **than**', 'than vs that / then'],
    ['beautifuller', '**more** beautiful', 'Long adjectives'] ],
  teach: ['Real objects: compare two students\' pens, bags or heights ("Bobur is taller than…").', 'Landscape photos: "Which is more beautiful, the lake or the desert?"', 'Uzbekistan vs another country quiz (bigger, hotter, older).'],
  ccq: ['How many things do we compare? (two)', '"beautiful" — -er or more? (more)'],
  scope: ['Do: the four rules, than, good / bad irregulars.', 'Leave: as…as, much bigger, less.'],
  tip: 'Spelling (big → bigger: double the consonant) is a nice extra. Give the rule "1 vowel + 1 consonant → double" as a pattern.' },

'10.2': {
  t: 'Superlatives',
  gist: 'Compare **one thing with the whole group**: **the + adjective-est** or **the most + adjective**.',
  form: { head: ['Adjective', 'Comparative', 'Superlative'], rows: [
    ['short', 'cold**er**', '**the** cold**est**'], ['-y', 'sunn**ier**', '**the** sunn**iest**'], ['long', 'more famous', '**the most** famous'],
    ['irregular', 'better / worse', '**the best / the worst**'] ] },
  use: ['Records and extremes: *the highest mountain, the coldest month*.', 'Weather and seasons (vocab): *July is the hottest month in Tashkent.*'],
  ex: ['Everest is **the highest** mountain in the world.', 'January is **the coldest** month.', 'That was **the best** day of my life.', 'What\'s **the most beautiful** place in Uzbekistan?'],
  traps: [
    ['Everest is highest mountain.', 'Everest is **the** highest mountain.', 'Missing the'],
    ['the most hottest', '**the hottest**', 'Double superlative'],
    ['the best of the world', 'the best **in** the world', 'in + place/group'] ],
  teach: ['World-records quiz in teams (the longest river, the biggest country…).', 'Class superlatives (kind ones only!): "Who has the longest hair?"', 'Seasons: students vote for "the best season" and explain.'],
  ccq: ['How many things are we comparing? (more than two / a group)', 'Which word always comes before -est? (the)'],
  scope: ['Do: -est / most, the, irregular best / worst, in + place.', 'Leave: "one of the…", least, ever with present perfect (11.2 links).'],
  tip: 'Do a comparative → superlative chain on the board: big, bigger, the biggest. Students do the same with five adjectives.' },

'10.3': {
  t: 'Verb + infinitive (to + verb)',
  gist: 'Some verbs are followed by **to + verb**: **want, need, would like, decide, hope, plan, learn, try**.',
  form: { head: ['Verb', 'Example'], rows: [
    ['want / need', 'I **want to go** camping.'], ['would like', 'I**\'d like to climb** a mountain.'], ['decide / plan', 'We **decided to stay** at home.'],
    ['hope / learn / try', 'She\'s **learning to swim**.'],
    ['compare (6.1)', 'enjoy / love + **-ing**: I enjoy hiking.'] ] },
  use: ['Plans and wishes for outdoor activities: *I\'d like to try kayaking.*', 'Phrasal verbs (vocab): set off, get back, look forward to…'],
  ex: ['I **want to see** the sea.', 'We **need to take** warm clothes.', 'They **decided to go** home early.', 'I**\'d like to visit** Chimgan.'],
  traps: [
    ['I want go.', 'I want **to** go.', 'Missing to'],
    ['I want that you come.', 'I want **you to** come.', 'L1 structure (хочу, чтобы…) — just show this one'],
    ['I enjoy to hike.', 'I enjoy **hiking**.', 'Contrast with the -ing verbs from 6.1'] ],
  teach: ['"Bucket list": students write five things they\'d like to / want to / hope to do.', 'Two-column sort: verbs + to / verbs + -ing (recycle 6.1).', 'Phrasal verbs in a short camping story; students act it out.'],
  ccq: ['want ___ go (to)', 'enjoy ___ (swimming / to swim) (swimming)'],
  scope: ['Do: 8 common verbs + to, contrast with like / enjoy + -ing.', 'Leave: verbs with both forms and different meanings (stop / remember).'],
  tip: 'Keep a growing wall chart of "+ to" and "+ -ing" verbs. It will be useful for years.' },

'10.4': {
  cafe: true, t: 'Make and respond to invitations',
  gist: 'Invite with **Would you like to…? / Do you want to…?** Accept, or decline politely with a reason.',
  phrases: ['Would you like to come to my party?', 'Do you want to go hiking on Saturday?', 'I\'d love to! / Sounds great!', 'I\'m sorry, I can\'t. I have to… / Maybe next time.', 'What time? / Where should we meet?'],
  traps: [['Would you like come?', 'Would you like **to** come?', 'Recycles 10.3'], ['No. (alone)', 'I\'m sorry, I can\'t. I have to…', 'Always give a reason']],
  teach: ['Diary game: each student has a week with 3 free slots; they invite each other until they find a match.'],
  tip: 'Great place to recycle "have to" (4.2) for reasons: "Sorry, I have to study."' },

/* ================= UNIT 11 ================= */
'11.1': {
  t: 'should / shouldn\'t',
  gist: '**should + base verb** = advice, a good idea. **shouldn\'t** = a bad idea. The same form for everyone.',
  form: { head: ['', 'Example'], rows: [
    ['+', 'You **should** drink more water.'], ['−', 'You **shouldn\'t** stay up late.'],
    ['?', '**Should** I see a doctor? Yes, you **should**.'], ['asking for advice', 'What **should** I do?'] ] },
  use: ['Health advice: *You should rest. You shouldn\'t carry heavy bags.*', 'Body parts (vocab): head, back, stomach, knee… → "My back hurts."'],
  ex: ['You **should** go to bed early.', 'He **shouldn\'t** eat so much sugar.', '**Should** I take this medicine?', 'What **should** we do?'],
  traps: [
    ['You should to rest.', 'You should **rest**.', 'No to'],
    ['She shoulds…', 'She **should**…', 'No -s'],
    ['Do I should…?', '**Should** I…?', 'No do'],
    ['You must… (for advice)', 'You **should**…', 'must is too strong for friendly advice'] ],
  teach: ['Problem cards ("I have a headache", "I can\'t sleep"). The class gives advice and the "patient" chooses the best.', 'Agony aunt letters: students write short problems; others reply with should / shouldn\'t.', 'Body vocab: Simon says "Touch your knee".'],
  ccq: ['Is "should" an order or advice? (advice)', '"He shoulds" — right? (no)'],
  scope: ['Do: should / shouldn\'t for advice, questions with should.', 'Leave: ought to, should have, had better.'],
  tip: 'Modal verbs (can, could, should) all share the same "rules of three": no -s, no to, no do. Point out the pattern.' },

'11.2': {
  t: 'Present perfect (experience)',
  gist: '**have / has + past participle** for life experiences, when **WHEN doesn\'t matter**. *I\'ve been to Moscow.* (sometime in my life)',
  form: { head: ['', 'Example'], rows: [
    ['+', 'I**\'ve broken** my arm. She**\'s visited** Turkey.'],
    ['−', 'I **haven\'t tried** sushi. He **hasn\'t been** to the hospital.'],
    ['?', '**Have** you **ever** **broken** a bone? Yes, I **have**. / No, I **haven\'t**.'],
    ['participles', 'regular = -ed · irregular: be → **been**, see → **seen**, eat → **eaten**, break → **broken**, do → **done**'] ] },
  use: ['Life experiences with **ever / never**: *Have you ever been to a hospital? I\'ve never…*', 'been = gone and come back: *I\'ve been to Samarkand.*'],
  ex: ['I**\'ve been** to Kazakhstan.', '**Have** you **ever** **eaten** horse meat?', 'She**\'s never** **broken** a bone.', 'We **haven\'t seen** that movie.'],
  traps: [
    ['I have been in Paris last year.', 'I **went** to Paris last year.', 'Finished time → simple past (more in 11.3)'],
    ['Have you ever went…?', 'Have you ever **gone / been**…?', 'Past simple vs participle'],
    ['I have saw', 'I have **seen**', 'Participle forms'],
    ['She have been', 'She **has** been', 'has for 3rd person'] ],
  teach: ['"Never have I ever" with fingers (keep it school-safe!): "I\'ve never ridden a camel."', 'Find someone who has… (been on a plane, broken a bone, met a famous person).', 'Irregular participles (vocab): third column of the verb table, 15 verbs.'],
  ccq: ['"I\'ve been to Bukhara": do we know when? (no) Does it matter? (no)', 'Is this about my life experience? (yes)'],
  scope: ['Do: present perfect for experience with ever / never, been to, 15 participles.', 'Leave: for / since, just / already / yet, present perfect progressive.'],
  tip: 'Uzbek / Russian have no present perfect. Don\'t translate it. Define it with a timeline: "my life → now, no exact time".' },

'11.3': {
  t: 'Present perfect vs simple past',
  gist: 'Present perfect asks or tells **IF** something happened (at some time in life). Simple past gives **WHEN / details**. Conversations start with the perfect and **switch to the past**.',
  form: { head: ['', 'Present perfect', 'Simple past'], rows: [
    ['meaning', 'experience, no time given', 'finished time / details'],
    ['words', 'ever, never, before', 'yesterday, last year, in 2019, when…, ago'],
    ['dialog', '**Have** you **ever played** tennis?', 'Yes! I **played** in a tournament last year.'] ] },
  use: ['Sports experiences: *I\'ve run a marathon. I ran it in 2023.*'],
  ex: ['**Have** you ever **won** a medal? Yes, I **won** one in 2022.', 'I**\'ve played** basketball, but I **didn\'t like** it.', 'She**\'s been** to a World Cup match. She **went** in 2018.', 'When **did** you **start** boxing?'],
  traps: [
    ['I\'ve played tennis yesterday.', 'I **played** tennis yesterday.', 'Time word → past'],
    ['When have you started?', 'When **did** you start?', '"When" questions → past'],
    ['Did you ever…? (as standard)', '**Have** you ever…?', 'Did you ever is American informal; teach Have you ever'] ],
  teach: ['Model the switch: "Have you ever… → When? Where? Who with?" Students interview each other with this mini dialog.', 'Time-word sort: ever / last week / never / in 2020 / yesterday / before.', 'Sports survey and report: "Five people have played…, one won a medal in…"'],
  ccq: ['"yesterday": perfect or past? (past)', 'Does "Have you ever…?" ask WHEN or IF? (if)'],
  scope: ['Do: the switch pattern, time words for each tense.', 'Leave: unfinished time (this week), for / since.'],
  tip: 'One rule to remember: "Has it got a time? → past." It covers 90% of F1 errors.' },

'11.4': {
  cafe: true, t: 'Ask for information',
  gist: 'Polite ways to get information at a reception, gym or desk.',
  phrases: ['Excuse me, could you tell me…? / Can you tell me what time it opens?', 'I\'d like some information about…', 'How much does it cost to join?', 'Do I need to book? / Is there a student discount?', 'Thanks, that\'s really helpful.'],
  traps: [['Can you tell me what time does it open?', 'Can you tell me what time **it opens**?', 'Embedded question word order. Teach it as a chunk only.']],
  teach: ['Gym or sports-center role-play with an information sheet (A has info, B asks).'],
  tip: 'Don\'t explain indirect questions in detail. Give 2–3 fixed chunks.' },

/* ================= UNIT 12 ================= */
'12.1': {
  t: 'going to (plans)',
  gist: '**am / is / are + going to + base verb** = a **plan or intention** you have already decided.',
  form: { head: ['', 'Example'], rows: [
    ['+', 'I**\'m going to study** IT.'], ['−', 'She **isn\'t going to buy** a car.'],
    ['?', '**Are** you **going to** **travel** this summer? Yes, I **am**.'], ['wh-', 'What **are** you **going to do** after school?'] ] },
  use: ['Plans for the future: *Next year I\'m going to learn to drive.*', 'Future time expressions (vocab): tomorrow, next week, in two years, soon, one day.'],
  ex: ['I**\'m going to visit** my grandma on Sunday.', 'We**\'re going to have** a test next week.', 'He **isn\'t going to play** tomorrow.', 'What **are** you **going to be**?'],
  traps: [
    ['I going to study.', 'I**\'m** going to study.', 'Missing be'],
    ['I\'m going to studied / studying', 'I\'m going to **study**', 'Base verb'],
    ['after two years', '**in** two years', 'L1 calque (через два года)'],
    ['gonna (in writing)', 'going to', '"gonna" only in informal speech'] ],
  teach: ['"Future me" posters: next week / next year / in 10 years.', 'Guess the plan: a student mimes what they\'re going to do this weekend.', 'Pron.: listen for "gonna" in natural speech (recognition only).'],
  ccq: ['Is this decided already or just an idea now? (decided)', '"I\'m going to ___ (play / played)." (play)'],
  scope: ['Do: going to for plans, time expressions.', 'Leave: predictions with evidence (Look at those clouds!), present progressive for arrangements.'],
  tip: 'Students already know "be + going" from 9.1, so the form is easy. Focus on the meaning: "a plan in my head".' },

'12.2': {
  t: 'will for predictions',
  gist: '**will + base verb** = what you **think or believe** will happen in the future. Often used with *I think / I don\'t think / probably / maybe*.',
  form: { head: ['', 'Example'], rows: [
    ['+', 'Robots **will** **do** most jobs.'], ['−', 'People **won\'t** (will not) **use** cash.'],
    ['?', '**Will** we **live** on Mars? Yes, we **will**. / No, we **won\'t**.'], ['with I think', 'I think it**\'ll** rain. / I **don\'t think** it**\'ll** rain.'] ] },
  use: ['Predictions about the future, technology and life: *In 2050 cars will fly.*', 'Collocations with get (vocab): get a job, get married, get older…'],
  ex: ['I think phones **will** be smaller.', 'You**\'ll** **get** a good job.', 'It **won\'t** be easy.', '**Will** people **travel** to Mars?'],
  traps: [
    ['It will to rain.', 'It will **rain**.', 'No to'],
    ['I think it won\'t…', 'I **don\'t think** it will…', 'Natural English puts the negative on think'],
    ['will / going to (plans)', 'I\'m **going to** visit Grandma. (plan)', 'Plan = going to; opinion about the future = will'],
    ['She wills', 'She **will**', 'Modal: no -s'] ],
  teach: ['"The world in 2050" predictions: groups make 5 predictions; the class votes "likely / unlikely".', 'Fortune teller (fun): students predict a partner\'s future using get collocations.', 'Contrast board: *I\'m going to…* (my plan) vs *I think I\'ll…* (my guess).'],
  ccq: ['Is "Robots will clean our houses" a plan or an opinion? (opinion)', '"I don\'t think it will" or "I think it won\'t"? (first is more natural)'],
  scope: ['Do: will / won\'t predictions, I think / I don\'t think, probably.', 'Leave: will for instant decisions / offers (I\'ll help you!), future continuous.'],
  tip: 'The going to vs will difference at F1: plan vs prediction. Don\'t add more rules yet.' },

'12.3': {
  t: 'might (possibility)',
  gist: '**might + base verb** = maybe; it\'s **possible but not sure**. The same form for everyone.',
  form: { head: ['Certainty', 'Example'], rows: [
    ['100%', 'I **will** call you.'], ['~50%', 'I **might** call you. (maybe)'], ['~50% −', 'I **might not** come. (maybe not)'], ['0%', 'I **won\'t** come.'] ] },
  use: ['Possible plans and uncertain futures: *I might join a coding club.*', 'Internet communication (vocab): post, share, comment, video call…'],
  ex: ['I **might** post a video tonight.', 'She **might not** come to the party.', 'It **might** rain this afternoon.', 'We **might** get a new teacher.'],
  traps: [
    ['I might to go.', 'I might **go**.', 'No to'],
    ['He mights', 'He **might**', 'No -s'],
    ['Might you come?', '**Are you going to** come? / **Will** you come?', 'Questions with might are rare and formal'],
    ['I mightn\'t', 'I **might not**', 'Contraction is rare in American English'] ],
  teach: ['Certainty line on the floor: will / might / might not / won\'t. Students stand at a point and make a sentence.', 'Weekend plans with uncertainty: "I\'m going to… and I might…"', 'Weather forecast role-play.'],
  ccq: ['"I might go": am I sure? (no)', 'Which is more sure, will or might? (will)'],
  scope: ['Do: might / might not for possibility, contrast with will / going to.', 'Leave: may, could for possibility, might have.'],
  tip: 'End-of-book review idea: one board with all the modals (can, could, should, will, might) and their shared rules.' },

'12.4': {
  cafe: true, t: 'Show interest in something',
  gist: 'Active-listening phrases that keep a conversation going.',
  phrases: ['Really? / Wow! / That\'s amazing!', 'Oh, I see. / That sounds interesting.', 'Tell me more! / What happened next?', 'Oh no! / That\'s too bad.', 'Echo questions: "I went to Japan." → "Did you?"'],
  traps: [['Yes. Yes. Yes. (only)', 'Really? That\'s cool!', 'Short reactions keep the speaker talking']],
  teach: ['Pairs: one tells a story; the listener must react at least five times with different phrases.', 'Score the listeners, not the speakers.'],
  tip: 'Echo questions ("Do you? / Did she? / Is it?") recycle every auxiliary from the course. A perfect final lesson.' },
};

// Writing key skills, one per unit (used on the unit header)
window.GRAMMAR_NOTE = 'Teacher reference for American Language Hub 1 · Foundation 1. Written for Uzbek / Russian-speaking teens.';

// Rules for students' notebooks: complete, simple sentences (A1) with one example each.
window.GRAMMAR_RULES = {
'1.1': ['We use **am** with I, **is** with he, she and it, and **are** with you, we and they. (I am Aziz. She is 14.)', 'Every English sentence needs a verb, so we never leave out **be**. (He **is** a teacher.)', 'To make a negative sentence, we put **not** after be. (I\'m **not** tired. He **isn\'t** here.)', 'In speaking, we usually use short forms like I\'m, he\'s, she\'s, we\'re and they\'re.'],
'1.2': ['To make a question, we put **am, is** or **are** before the person. (You are… → **Are you**…?)', 'In a wh- question, the question word comes first, then be, then the person. (**Where are you** from?)', 'We answer with a short answer, for example: Yes, I **am**. / No, she **isn\'t**.', 'We never use a short form in a positive short answer, so we say "Yes, I **am**", not "Yes, I\'m".'],
'1.3': ['We use **a** or **an** when we talk about one thing. (**a** pen, **an** apple)', 'We use **an** before a vowel sound, and **a** before a consonant sound. (**an** hour, **a** university)', 'When there is more than one thing, we add **-s** to the noun. (two book**s**)', 'Some nouns are irregular, so we must learn them: man → **men**, child → **children**, person → **people**.', 'We use **this** and **these** for things near us, and **that** and **those** for things far from us.', 'We use **this** and **that** with one thing, and **these** and **those** with many things. (**These are** my keys.)'],
'1.4': ['We say "Hi", "Hello" or "Good morning" when we meet someone.', 'When we introduce a person, we say "**This is** my friend, Ali."', 'When we meet someone new, we say "**Nice to meet you**," and they answer "Nice to meet you, **too**."', 'We only say "Good night" when we leave or go to bed.'],
'2.1': ['We put **my, your, his, her, its, our** or **their** before a noun to show who it belongs to. (**her** name, **his** bag)', 'We use **his** for a boy or a man, and **her** for a girl or a woman. (Laylo is my sister. **Her** name is…)', 'We add **\'s** to a person\'s name to show that something belongs to them. (**Ali\'s** book)', '**its** means "belongs to it", but **it\'s** means "it is".'],
'2.2': ['We use **have** with I, you, we and they, and **has** with he, she and it.', 'To make a negative sentence, we use **don\'t have** or **doesn\'t have**. (She **doesn\'t have** glasses.)', 'To ask a question, we use **Do** or **Does** before the person. (**Does** he **have** a brother?)', 'After does and doesn\'t, we always use **have**, not has.', 'We use **be** for age, not have. (He **is** 15.)'],
'2.3': ['An adjective comes **before** a noun. (She is a **friendly** person.)', 'An adjective can also come **after** be. (My friend is **funny**.)', 'Adjectives never take **-s**, even with plural nouns. (They are **kind** people.)', 'We use **very** or **really** to make an adjective stronger. (He is **very** shy.)'],
'2.4': ['We ask politely with "**Can I have** …, **please**?" (Can I have a coffee, please?)', 'We can be more polite with "**Could I have** …?" or "**I\'d like** …".', 'The waiter answers with "Sure", "Of course" or "Here you go".', 'We don\'t say "Give me …" in a café, because it sounds rude.'],
'3.1': ['We use the present simple for habits, routines and facts. (I get up at 7.)', 'With he, she and it, we add **-s** to the verb. (She work**s** in a bank.)', 'We add **-es** after o, s, ch, sh and x, and we change consonant + y to **-ies**. (go**es**, watch**es**, stud**ies**)', 'The verb have changes to **has** with he, she and it.', 'We don\'t put am or is before the verb. (He **works**, not "He is work".)'],
'3.2': ['Adverbs of frequency tell us how often: always, usually, often, sometimes, hardly ever and never.', 'The adverb comes **before** the main verb. (I **always** walk to school.)', 'The adverb comes **after** be. (She is **never** late.)', 'We use **at** with times, **on** with days, and **in** with parts of the day and months. (at 7:00, on Monday, in the morning)'],
'3.3': ['To make a negative sentence, we put **don\'t** before the verb. (I **don\'t** like fish.)', 'With he, she and it, we use **doesn\'t**, and the verb has no -s. (She **doesn\'t like** fish.)', 'We never say "I not like it"; we say "I **don\'t** like it".'],
'3.4': ['We make a suggestion with **Let\'s** + verb. (Let\'s **go** to the park.)', 'We can also say **Why don\'t we** + verb? (Why don\'t we **watch** a movie?)', 'After **How about**, we use the -ing form of the verb. (How about **going** out?)', 'We answer with "Good idea!", "Sounds great!" or "Sorry, I can\'t."'],
'4.1': ['To make a question, we put **Do** or **Does** before the person. (**Do** you **work** here?)', 'We use **Does** with he, she and it, and the verb has no -s. (**Does** she **play** tennis?)', 'We answer with a short answer: Yes, I **do**. / No, she **doesn\'t**.', 'We use **do** with verbs, but we use **be** with adjectives and nouns. (**Are** you tired? **Do** you work?)'],
'4.2': ['We use **have to** + verb when something is necessary. (I **have to** wear a uniform.)', 'With he, she and it, we say **has to**. (She **has to** start at 8.)', '**Don\'t have to** means it is not necessary, so you can choose. (We **don\'t have to** work on Sunday.)', 'To ask a question, we say "**Do** you **have to** …?" or "**Does** she **have to** …?"'],
'4.3': ['A wh- question starts with the question word, then do or does, then the person and the verb. (Where **do** you live?)', 'We use what for things, where for places, when for time, who for people and why for reasons.', 'We use how much for prices, how long for time, and which when there are only a few choices.', 'With be, the question word comes first and then be. (Where **is** he?)'],
'4.4': ['On the phone, we say "**This is** Aziz," not "I am Aziz."', 'We ask for someone with "**Can I speak to** …, please?"', 'If the person is not there, we say "**Can I take a message?**"', 'If we don\'t know how to write a name, we ask "**Can you spell that, please?**"'],
'5.1': ['We use **There is** for one thing and **There are** for more than one thing. (There\'s a bed. There are two chairs.)', 'In a negative sentence, we say "There **isn\'t a** …" or "There **aren\'t any** …".', 'To ask a question, we say "**Is there** a …?" or "**Are there any** …?"', 'We use words like in, on, under, next to, between, behind and in front of to say where things are.'],
'5.2': ['We use **can** + verb to say that something is possible or that we are able to do it. (I **can** swim.)', '**Can** is the same for every person, and it never has -s or "to" after it. (She **can** speak French.)', 'The negative is **can\'t**, and in a question **can** comes first. (**Can** you cook?)', 'We answer with "Yes, I **can**" or "No, I **can\'t**".'],
'5.3': ['We give instructions by starting the sentence with the verb. (**Open** your book.)', 'To make a negative instruction, we put **Don\'t** before the verb. (**Don\'t** be late.)', 'We don\'t use "you" or "to" in an instruction. (**Sit** down.)', 'We add **please** to make an instruction polite. (Please sit down.)'],
'5.4': ['We ask for directions with "**Excuse me, where\'s** …?" or "**How do I get to** …?"', 'We give directions with phrases like "Go straight ahead", "Turn left" and "Take the second right".', 'We say where a place is with next to, opposite or on the corner.', 'We say "Turn left", not "Go to left".'],
'6.1': ['We use love, like, enjoy, don\'t mind, don\'t like and hate with a noun or a verb + **-ing**. (I love **music**. I like **swimming**.)', 'After enjoy, don\'t mind and can\'t stand, we always use the **-ing** form. (I enjoy **reading**.)', 'We say "I **really** like it" or "I like it **very much**", not "I very like it".'],
'6.2': ['**Was** and **were** are the past forms of be.', 'We use **was** with I, he, she and it, and **were** with you, we and they.', 'The negative forms are **wasn\'t** and **weren\'t**. (It **wasn\'t** good.)', 'To ask a question, we put **was** or **were** before the person. (**Were** you at home?)', 'We use past time words like yesterday, last week, two days **ago** and in 2020.'],
'6.3': ['We use the past simple for actions that finished in the past.', 'For regular verbs, we add **-ed**. (work → work**ed**, study → stud**ied**)', 'Irregular verbs have their own past form, so we must learn them. (go → **went**, see → **saw**)', 'The past simple is the same for every person, so there is no -s. (She **went** home.)', 'We say "I **was born** in 2010", not "I born".'],
'6.4': ['We ask for someone\'s opinion with "**What do you think of** …?"', 'We give our opinion with "**I think** …" or "**In my opinion**, …".', 'We say "**I agree**", not "I am agree", because agree is a verb.'],
'7.1': ['**Could** is the past form of can. (When I was five, I **could** swim.)', 'After could, we use the verb without "to", and it is the same for every person.', 'The negative is **couldn\'t**, and in a question **could** comes first. (**Could** you read at four?)'],
'7.2': ['To make a negative sentence in the past, we use **didn\'t** + verb. (I **didn\'t go** to school.)', 'After didn\'t, we use the normal verb, not the past form. (We say didn\'t **go**, not didn\'t went.)', 'With be, we use **wasn\'t** or **weren\'t** instead. (It **wasn\'t** expensive.)'],
'7.3': ['To ask a question in the past, we put **Did** before the person and use the normal verb. (**Did** you **go** out?)', 'In a wh- question, the question word comes first, then **did**. (Where **did** you **go**?)', 'We answer with "Yes, I **did**" or "No, I **didn\'t**".', 'With be, we don\'t use did; we say "**Was** it …?" or "**Were** you …?"'],
'7.4': ['At a hotel, we say "**I have a reservation.** My name is …"', 'We ask "**What time is** breakfast?" or "What time is check-out?"', 'When we leave, we say "**I\'d like to check out, please.**"'],
'8.1': ['Countable nouns are things we can count, so they can be plural. (an apple, two apples)', 'Uncountable nouns are things we can\'t count, so they have no a/an and no -s. (water, rice, bread)', 'We use **some** in positive sentences and **any** in negative sentences and questions. (There\'s **some** milk. Is there **any** juice?)', 'We use **some** in offers and requests. (Would you like **some** tea?)'],
'8.2': ['We use **many** with countable nouns and **much** with uncountable nouns. (How **many** eggs? How **much** milk?)', 'We usually use much and many in negative sentences and questions.', 'In positive sentences, we use **a lot of** with both kinds of nouns. (I drink **a lot of** water.)', 'We use **of** after containers. (a bottle **of** water, a bag **of** rice)'],
'8.3': ['We use **a** or **an** when we talk about one thing for the first time. (I have **a** dog.)', 'We use **the** when we both know which thing we mean. (**The** dog is very big.)', 'We use **the** when there is only one of something. (**the** sun, **the** internet)', 'We use no article when we talk about things in general. (I like **music**. **Apples** are healthy.)', 'We always use a or an with jobs. (She\'s **a** doctor.)'],
'8.4': ['When we arrive, we say "**A table for two, please.**"', 'We order with "**I\'ll have** the chicken, please."', 'At the end, we say "**Can we have the check, please?**"'],
'9.1': ['We use the present progressive for actions that are happening **now**.', 'We make it with **am, is** or **are** + verb + **-ing**. (She **is wearing** a hat.)', 'We never forget am, is or are. (He**\'s** reading, not "He reading".)', 'Some verbs change their spelling: make → mak**ing**, shop → shop**ping**.'],
'9.2': ['We use the present simple for things that happen always, usually or every day. (I usually **walk** to school.)', 'We use the present progressive for things that are happening now or this week. (Today I**\'m taking** the bus.)', 'We don\'t use like, love, want, know and need in the -ing form. (I **want** a phone, not "I\'m wanting".)'],
'9.3': ['After a verb, we use the object pronouns **me, you, him, her, it, us** and **them**. (Help **me**!)', 'I changes to **me**, he to **him**, she to **her**, we to **us** and they to **them**. (I like **her**.)', 'We also use object pronouns after prepositions. (Come with **us**. This is for **him**.)'],
'9.4': ['We ask "**Can I try it on?**" and put "it" between try and on.', 'We ask for another size or color with "**Do you have this in** a medium?" or "in blue?"', 'We ask the price with "**How much is it?**" and buy it with "**I\'ll take it.**"'],
'10.1': ['To compare two things, we add **-er** to short adjectives and use **than**. (Ali is tall**er than** me.)', 'With long adjectives, we use **more** + adjective + **than**. (It is **more** beautiful **than** the city.)', 'When an adjective ends in -y, we change it to **-ier**. (easy → eas**ier**)', 'Good changes to **better**, and bad changes to **worse**.', 'We never use more and -er together, so we don\'t say "more bigger".'],
'10.2': ['To compare one thing with a group, we use **the** + adjective + **-est**. (the tall**est** boy)', 'With long adjectives, we use **the most** + adjective. (**the most** famous city)', 'Good changes to **the best**, and bad changes to **the worst**.', 'We always use **the** before a superlative, and we use **in** with places. (the best **in** the world)'],
'10.3': ['After want, need, would like, decide, hope, plan, learn and try, we use **to** + verb. (I want **to go** home.)', 'We never leave out "to" after these verbs. (We decided **to stay**.)', 'After enjoy, love and like, we usually use the **-ing** form instead. (I enjoy **hiking**.)'],
'10.4': ['We invite someone with "**Would you like to** …?" or "**Do you want to** …?"', 'When we say yes, we say "**I\'d love to!**"', 'When we say no, we say "**Sorry, I can\'t. I have to** …" and give a reason.'],
'11.1': ['We use **should** + verb to give advice or say something is a good idea. (You **should** rest.)', 'We use **shouldn\'t** when something is a bad idea. (You **shouldn\'t** eat so much sugar.)', '**Should** is the same for every person, with no -s, no "to" and no "do".', 'We ask for advice with "**What should I do?**"'],
'11.2': ['We make the present perfect with **have** or **has** + the past participle. (I**\'ve been** to Samarkand.)', 'We use it to talk about life experiences when the time is not important.', 'We ask "**Have** you **ever** …?" to mean "at any time in your life", and we say "I\'ve **never** …" for "not in my life".', 'Many past participles are irregular, so we must learn them. (be → **been**, see → **seen**, eat → **eaten**)'],
'11.3': ['We use the present perfect to say **if** something happened, without a time. (I**\'ve played** tennis.)', 'We use the past simple to say **when** something happened. (I **played** tennis yesterday.)', 'When there is a time word like yesterday, last year or ago, we use the past simple.', 'Questions with "When …?" always use the past simple. (When **did** you start?)'],
'11.4': ['We ask politely with "**Could you tell me** …?"', 'We can also say "**I\'d like some information about** …".', 'Before we go, we can ask "**Do I need to book?**"'],
'12.1': ['We use **going to** + verb to talk about plans for the future. (I**\'m going to** study IT.)', 'We make it with **am, is** or **are** + going to + verb.', 'In a negative sentence we say "I**\'m not** going to …", and in a question we say "**Are** you going to …?"', 'We use future time words like tomorrow, next week and **in** two years.'],
'12.2': ['We use **will** + verb to say what we think will happen in the future. (Robots **will** do many jobs.)', 'The negative form of will is **won\'t**. (It **won\'t** rain.)', 'We usually say "I **don\'t think** it will …", not "I think it won\'t …".', 'We use going to for plans, but we use will for our opinions about the future.'],
'12.3': ['We use **might** + verb when something is possible but not sure. (I **might** go to the party.)', 'We use **might not** when maybe something will not happen. (She **might not** come.)', '**Might** is the same for every person, with no -s and no "to".', 'When we are sure, we use will; when we are not sure, we use might.'],
'12.4': ['We show interest with words like "Really?", "Wow!" and "That\'s amazing!"', 'We ask for more with "Tell me more!" or "What happened next?"', 'We can repeat the verb in a short question to show interest. ("I went to Japan." → "**Did you?**")'],
};
