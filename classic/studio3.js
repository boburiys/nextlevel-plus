// Grammar Studio pages for Pre-TOEFL 1 (American Language Hub 3). Engine and markup: studio.js.
// Each 4-page book lesson (x.1a + x.1b, x.2a + x.2b) is one Studio page: the b half practises the a half.
studioAdd('3', [
/* ================= UNIT 1 ================= */
{ unit: 1, codes: ['1.1a', '1.1b'],
  t: 'What you do vs what you’re doing', sub: 'Simple present vs present progressive (1.1a) + stative and dynamic verbs (1.1b)',
  brief: ['Simple present: habits, facts, permanent situations. Present progressive: in progress now, temporary, changing trends.', 'Stative verbs (know, believe, own, love, seem, need) describe states and normally stay simple: I **know**, not I’m knowing.', 'Some verbs are both, with a change of meaning: I **think** it’s good (opinion) / I’**m thinking** about it (process).'],
  goal: 'Students can describe their online habits and current trends, choosing the tense by meaning.',
  idea: 'Actions can be filmed; states can’t. Ask “Can I film it?” before you add -ing.',
  map: [
    { c: '1.1a', g: 'present simple vs progressive', k: 'Habit or now?', t: 'permanent vs temporary', ex: '{s:I} {v:post} every day, but {t:this week} {s:I}’m {v:taking} a break.' },
    { c: '1.1b', g: 'stative / dynamic', k: 'Action or state?', t: 'states don’t take -ing', ex: '{s:I} {v:know} what you mean.' } ],
  glue: '{s:More people} {h:are} {v:using} voice messages these days, but {s:I} {v:prefer} texting.',
  legend: { t: 'time' },
  blocks: [
    { type: 'machine', t: 'Habit → now → trend', nav: 'Tenses', lead: 'Same verb, three pictures.',
      btn: ['Right now', 'A trend'],
      cases: [
        { l: 'use', st: ['{s:I} {v:use} Telegram for work.', '{s:I}’m {v:using} my sister’s phone {t:today}.', '{s:More people} {h:are} {v:using} voice notes {t:these days}.'], say: ['Habit: simple.', 'Temporary: progressive.', 'Changing trend: progressive.'] },
        { l: 'think', st: ['{s:I} {v:think} social media is useful.', '{s:I}’m {v:thinking} about deleting it.', '{w:What} {h:are} {s:you} {v:thinking} about?'], say: ['think = opinion → stative.', 'think about = a process → dynamic.', 'Dynamic question.'] },
        { l: 'have', st: ['{s:She} {v:has} three phones.', '{s:She}’s {v:having} a video call.', '{s:They}’re {v:having} lunch.'], say: ['have = own → stative.', 'have a call = an action.', 'have lunch = an action.'] },
        { l: 'see', st: ['{s:I} {v:see} the problem.', '{s:I}’m {v:seeing} a friend tonight.', '{s:I} {v:see} her every Monday.'], say: ['see = understand.', 'see = meet (arrangement).', 'A habit.'] } ],
      rules: [{ k: 'Stative verbs stay simple', ex: 'know · believe · own · belong · need · seem · prefer · understand', no: 'I’m knowing the answer.' }, { k: 'Two meanings', ex: 'think · have · see · taste · look · be (being silly)' }],
      mnemo: 'Can you film it? Then -ing is possible.' },
    { type: 'pick', t: 'State or action?', nav: 'Game', items: [
      ['I ___ what you mean.', ['know', 'am knowing'], 0, 'know = state.'], ['She ___ a video right now.', ['is watching', 'watches'], 0, 'In progress now.'],
      ['This phone ___ to my brother.', ['belongs', 'is belonging'], 0, 'belong = state.'], ['We ___ about moving to Seoul.', ['are thinking', 'think'], 0, 'think about = process.'],
      ['More people ___ online these days.', ['are shopping', 'shop'], 0, 'A changing trend.'], ['The soup ___ great.', ['tastes', 'is tasting'], 0, 'taste (= has a flavour) = state.'],
      ['I ___ a shower. Can I call you back?', ['’m having', 'have'], 0, 'have a shower = action.'] ] } ],
  pairs: [['{w:How} {h:do} {s:you} usually {v:keep} in touch with friends?', 'Mostly Telegram. But {t:this month} {s:I}’m {v:trying} a social-media detox.'], ['{h:Do} {s:you} {v:believe} everything online?', 'No! {s:I} {v:check} the source first.']],
  build: ['{s:I} {v:post} every day.', '{s:I} {h:am} {v:taking} a break {t:this week}.', '{s:I} {v:know} what you mean.', '{s:She} {h:is} {v:having} a video call.', '{s:More people} {h:are} {v:using} voice notes.'],
  review: [{ c: 'F2 2.2', t: 'simple present vs progressive', ex: '{s:I}’m {v:living} with my parents {t:this year}.', q: 'What are you doing differently this month?' }],
  life: [{ t: 'A status update', l: ['Currently reading a great book and loving it!'] }, { t: 'Work email', l: ['I’m working from home this week, so I’m checking messages less.'] }, { t: 'Opinions', l: ['I think podcasts are replacing radio.'] }],
  magic: [
    { t: 'Status updates', m: 5, d: 'Students write a fake status update (“At the airport, waiting for…”). Others ask follow-up questions in the right tense.' },
    { t: 'Can you film it?', m: 3, d: 'Say verbs (own, run, believe, cook). Students mime filming if it’s an action, cross arms if it’s a state.' },
    { t: 'Trend spotters', m: 6, d: 'Groups list 3 trends in Uzbekistan (“More people are…”) and one thing that never changes (“People still…”).' } ],
  exit: 'One habit, one temporary situation, and one opinion with a stative verb.' },

{ unit: 1, codes: ['1.2a', '1.2b'], heavy: true,
  t: 'Who owns English?', sub: 'Subject and object questions (1.2a) + questions with prepositions and rhetorical questions (1.2b)',
  brief: ['Subject question: the question word is the doer, no auxiliary: **Who speaks** English here?', 'Object question: auxiliary needed: **Who do you speak** English with? The preposition goes at the end.', 'Rhetorical questions make a point, not a request: Who doesn’t want to travel?'],
  goal: 'Students can ask accurate questions about language learning and use rhetorical questions in a short talk.',
  idea: 'Find the missing piece. If it’s the doer, nothing moves. If it’s anything else, bring in do / does / did.',
  map: [
    { c: '1.2a', g: 'subject / object questions', k: 'Doer or not?', t: 'auxiliary or no auxiliary', ex: '{w:Who} {v:taught} {n:you}? · {w:Who} {h:did} {s:you} {v:teach}?' },
    { c: '1.2b', g: 'prepositions + rhetorical', k: 'End with a preposition', t: 'and questions that make a point', ex: '{w:Who} {h:do} {s:you} {v:practise} with?' } ],
  glue: '{w:Who} {v:decides} what is correct English? And {w:who} {h:do} {s:we} {v:listen} to?',
  legend: { n: 'object' },
  blocks: [
    { type: 'machine', t: 'Subject or object?', nav: 'Two questions', lead: 'Start from the answer. Ask about the doer, then the object.',
      btn: ['Ask about the doer', 'Ask about the object'],
      cases: [
        { l: 'teach', st: ['{s:Ms Lee} {v:taught} {n:me} English.', '{w:Who} {v:taught} {n:you} English?', '{w:Who} {h:did} {s:Ms Lee} {v:teach}?'], say: ['Ms Lee = subject.', 'Subject question: no did.', 'Object question: did + base verb.'] },
        { l: 'happen', st: ['{s:Something} {v:happened} in class.', '{w:What} {v:happened} in class?', '{w:What} {h:did} {s:the teacher} {v:say}?'], say: ['happen has no object.', 'Always a subject question.', 'Object question.'] },
        { l: 'preposition', st: ['{s:You} {v:talk} to {n:someone} in English.', '{w:Who} {h:do} {s:you} {v:talk} to in English?', '{w:What} {h:are} {s:you} {v:worried} about?'], say: ['A verb with a preposition.', 'The preposition stays at the end.', 'Adjective + preposition, same rule.'] } ],
      rules: [{ k: 'Subject question: statement order', ex: '{w:Which} language {v:has} the most speakers?', no: 'Which language does have…?' }, { k: 'Preposition at the end', ex: '{w:Where} {h:are} {s:you} {v:from}?', no: 'From where are you? (very formal)' }, { k: 'Rhetorical questions', ex: 'Who doesn’t want to speak five languages? (= everyone does)' }],
      mnemo: 'Doer? No helper. Everything else: helper + preposition at the end.' },
    { type: 'pick', t: 'Choose the question', nav: 'Game', items: [
      ['___ English with you at work?', ['Who speaks', 'Who does speak'], 0, 'Who = the speaker (subject).'], ['___ to at the party?', ['Who did you talk', 'Who talked you'], 0, 'Object of to.'],
      ['What ___ ?', ['happened', 'did happen'], 0, 'happen: subject question.'], ['What are you interested ___ ?', ['in', '–'], 0, 'interested in → in at the end.'],
      ['Which app ___ the most?', ['do you use', 'you use'], 0, 'Object question.'], ['How many people ___ Mandarin?', ['speak', 'do speak'], 0, 'Subject question.'] ] } ],
  pairs: [['{w:Who} {v:helped} {n:you} the most with English?', 'My cousin. {s:She} {v:lived} in London.'], ['{w:What} {h:are} {s:you} {v:good} at?', 'Listening. Speaking is harder.'], ['{w:Who} {v:says} you need a perfect accent?', 'Exactly. Nobody!']],
  build: ['{w:Who} {v:taught} {n:you} English?', '{w:Who} {h:did} {s:you} {v:call}?', '{w:What} {v:happened} in class?', '{w:Who} {h:do} {s:you} {v:talk} to?', '{w:What} {h:are} {s:you} {v:worried} about?'],
  review: [{ c: 'F2 4.3', t: 'subject and object questions', ex: '{w:Who} {v:called} you?', q: 'Who called you yesterday?' }],
  life: [{ t: 'A language exchange', l: ['Who do you usually practise with?', 'What are you most interested in?'] }, { t: 'A presentation', l: ['Who doesn’t want to understand films without subtitles?'] }],
  magic: [
    { t: 'Answer first', m: 5, d: 'Give an answer (“My grandmother.”). Teams write both a subject and an object question for it.' },
    { t: 'Preposition tag', m: 4, d: 'Say a verb + preposition (listen to, think about). The next student must ask a question that ends with it.' },
    { t: 'Rhetorical opener', m: 5, d: 'Students open a 30-second talk about English with a rhetorical question.' } ],
  exit: 'Ask your partner one subject question, one object question, and one question ending with a preposition.' },

/* ================= UNIT 2 ================= */
{ unit: 2, codes: ['2.1a', '2.1b'], heavy: true,
  t: 'Have you ever decided…?', sub: 'Present perfect vs simple past (2.1a) + ever, never, already, yet, just (2.1b)',
  brief: ['Present perfect: experience up to now or a past action with a result now, no finished time. Simple past: we say or know **when**.', 'Typical pattern: open with the present perfect, continue with past details: I’ve changed jobs twice. The first time **was** in 2019.', 'ever / never (experience), already (sooner than expected), yet (until now, – and ?), just (very recently).'],
  goal: 'Students can talk about important decisions in their lives and give details.',
  idea: 'Two lenses: a wide one (your life up to now) and a zoom (one finished moment).',
  map: [
    { c: '2.1a', g: 'present perfect vs past', k: 'Wide or zoom?', t: 'no time vs finished time', ex: '{s:I}’ve {v:moved} house three times. {s:I} {v:moved} here {t:in 2021}.' },
    { c: '2.1b', g: 'ever, already, yet, just', k: 'The little words', t: 'exact about time', ex: '{s:I} {h:haven’t} {v:decided} {f:yet}.' } ],
  glue: '{h:Have} {s:you} {f:ever} {v:made} a big decision fast? · Yes, {s:I} {v:quit} my job {t:in one day}.',
  legend: { f: 'ever / yet / just', t: 'finished time' },
  blocks: [
    { type: 'machine', t: 'Wide lens → zoom', nav: 'Lenses', lead: 'Start with the experience, then zoom in.',
      btn: ['Zoom in', 'Add a detail'],
      cases: [
        { l: 'job', st: ['{s:I}’ve {v:changed} jobs twice.', 'The first time, {s:I} {v:left} {t:in 2019}.', '{s:I} {v:didn’t} {v:have} a plan.'], say: ['Experience: present perfect.', 'When: simple past.', 'More past details.'] },
        { l: 'ever', st: ['{h:Have} {s:you} {f:ever} {v:lived} abroad?', 'Yes, {s:I} {v:lived} in Seoul {t:for a year}.', '{w:Why} {h:did} {s:you} {v:come} back?'], say: ['ever = in your life.', 'The details: past.', 'Past question.'] },
        { l: 'result', st: ['{s:I}’ve {v:lost} my keys.', '{s:I} {v:lost} them {t:yesterday}.', '{s:I}’ve {f:just} {v:found} them!'], say: ['Result now: no keys.', 'When: past.', 'just = a moment ago.'] } ],
      rules: [{ k: 'Finished time → past', ex: 'I {v:saw} it {t:last week}.', no: 'I have seen it last week.' }, { k: 'yet at the end; already / just in the middle', ex: 'I’ve {f:already} {v:applied}. · I haven’t heard {f:yet}.' }],
      mnemo: 'No “when” → have done. “When” → did.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['I ___ to Japan in 2018.', ['went', 'have been'], 0, 'In 2018: finished time.'], ['___ you ever made a decision you regret?', ['Have', 'Did'], 0, 'ever = experience.'],
      ['She’s ___ resigned. She told me five minutes ago.', ['just', 'yet'], 0, 'Very recently.'], ['Have you applied ___ ?', ['yet', 'already'], 0, 'Question: yet.'],
      ['I ___ my keys. I can’t get in!', ['’ve lost', 'lost'], 0, 'Result now.'], ['When ___ you decide to study English?', ['did', 'have'], 0, 'When → past.'] ] } ],
  pairs: [['{w:What}’s the biggest decision {s:you}’ve {f:ever} {v:made}?', '{s:I} {v:chose} my university. {s:I} {v:changed} it {t:after a year}.'], ['{h:Have} {s:you} {v:booked} your holiday {f:yet}?', 'Yes, {s:I}’ve {f:already} {v:paid}.']],
  build: ['{s:I} {h:have} {v:changed} jobs twice.', '{s:I} {v:left} {t:in 2019}.', '{h:Have} {s:you} {f:ever} {v:lived} abroad?', '{s:I} {h:haven’t} {v:decided} {f:yet}.', '{s:She} {h:has} {f:just} {v:resigned}.'],
  review: [{ c: 'F2 6.3', t: 'just, already, yet', ex: '{s:I}’ve {f:just} {v:eaten}.', q: 'What have you already done today?' }, { c: 'F2 5.3', t: 'for and since', ex: '{s:I}’ve {v:lived} here {p:since 2019}.', q: 'How long have you studied English?' }],
  life: [{ t: 'Job interview', l: ['I’ve worked in two companies. I joined my first one in 2020.'] }, { t: 'Friends catching up', l: ['Have you found a flat yet?'] }],
  magic: [
    { t: 'Decision timeline', m: 6, d: 'Students draw 3 big decisions on a line. Partners ask: “Have you ever regretted…? When did you…?”' },
    { t: 'Lens switch', m: 3, d: 'Say a time phrase (in 2010, ever, yesterday, so far). Students hold hands wide (perfect) or make a zoom circle (past).' },
    { t: 'To-do check', m: 4, d: 'Pairs share real to-do lists: “I’ve already…, I haven’t … yet.”' } ],
  exit: 'Tell your partner about one life experience (present perfect) and give two past details.' },

{ unit: 2, codes: ['2.2a', '2.2b'],
  t: 'You can do it!', sub: 'Present and past ability (2.2a) + managed to, was able to, succeeded in (2.2b)',
  brief: ['can / could for present and general past ability; be able to in other tenses (will be able to, have been able to).', 'For **one specific success** in the past: managed to / was able to / succeeded in + -ing, **not could**.', 'couldn’t is fine for a specific failure: I couldn’t find the hotel.'],
  goal: 'Students can talk about challenges they overcame.',
  idea: 'General ability = a skill. One success = a story with a happy ending.',
  map: [
    { c: '2.2a', g: 'can / could / be able to', k: 'The skill', t: 'now, then, in other tenses', ex: '{s:I}’ve never {h:been able to} {v:swim} well.' },
    { c: '2.2b', g: 'managed to, succeeded in', k: 'One success', t: 'a specific moment', ex: '{s:We} {h:managed to} {v:catch} the last bus.' } ],
  glue: '{s:I} {h:couldn’t} {v:speak} any English at 15, but last year {s:I} {h:managed to} {v:pass} IELTS.',
  blocks: [
    { type: 'machine', t: 'Skill → success', nav: 'Ability', lead: 'Move from a general skill to one success.',
      btn: ['One moment', 'Another way'],
      cases: [
        { l: 'swim', st: ['{s:She} {h:could} {v:swim} at five.', 'The sea was rough, but {s:she} {h:managed to} {v:swim} to the shore.', '{s:She} {h:succeeded in} {v:reaching} the shore.'], say: ['General past ability: could.', 'One success: managed to.', 'succeeded in + -ing.'] },
        { l: 'exam', st: ['{s:I} {h:can} {v:speak} English.', '{s:I} {h:was able to} {v:pass} the exam.', '{s:I}’ll {h:be able to} {v:study} abroad.'], say: ['Present.', 'One success: was able to (not could).', 'Future: will be able to.'] },
        { l: 'fail', st: ['{s:We} {v:looked} for the hotel.', '{s:We} {h:couldn’t} {v:find} it.', 'In the end {s:we} {h:managed to} {v:find} it.'], say: ['A story.', 'couldn’t = OK for one failure.', 'Then a success.'] } ],
      rules: [{ k: 'One success: not could', ex: 'I {h:managed to} get tickets.', no: 'I could get tickets (for one time).' }, { k: 'succeed in + -ing', ex: 'He {h:succeeded in} {v:getting} the job.', no: 'succeeded to get' }],
      mnemo: 'Skill → could. Story with a happy ending → managed to.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['The traffic was terrible, but we ___ catch the plane.', ['managed to', 'could'], 0, 'One success.'], ['When I was a child, I ___ climb trees.', ['could', 'managed to'], 0, 'General ability.'],
      ['He succeeded in ___ the record.', ['breaking', 'to break'], 0, 'succeed in + -ing.'], ['Next year I’ll ___ drive.', ['be able to', 'can'], 0, 'No “will can”.'],
      ['I ___ find my keys anywhere.', ['couldn’t', 'didn’t manage'], 0, 'One failure: couldn’t is fine.'] ] } ],
  pairs: [['{w:What}’s something {s:you} {h:managed to} {v:do} that was really hard?', '{s:I} {h:managed to} {v:run} 10 km last spring.'], ['{h:Will} {s:you} {h:be able to} {v:come} on Friday?', 'I hope so!']],
  build: ['{s:We} {h:managed to} {v:catch} the last bus.', '{s:She} {h:could} {v:swim} at five.', '{s:I} {h:was able to} {v:pass} the exam.', '{s:He} {h:succeeded in} {v:getting} the job.', '{s:I} {h:couldn’t} {v:find} the hotel.'],
  review: [{ c: 'F2 5.1', t: 'can, could, be able to', ex: '{s:I}’ll {h:be able to} help.', q: 'What will you be able to do after this course?' }],
  life: [{ t: 'Motivation talk', l: ['I couldn’t run 1 km. Now I’m able to run 10.'] }, { t: 'Travel story', l: ['We managed to get the last two seats.'] }],
  magic: [
    { t: 'Proud moment', m: 6, d: 'Students tell a 1-minute story of a challenge with couldn’t → managed to. Listeners ask one question.' },
    { t: 'Skill swap', m: 4, d: 'Find someone who could do something as a child that they can’t now.' } ],
  exit: 'One general ability from your childhood (could) and one specific success (managed to).' },

/* ================= UNIT 3 ================= */
{ unit: 3, codes: ['3.1a', '3.1b'], heavy: true,
  t: 'It had been a long day', sub: 'Narrative tenses (3.1a) + past perfect (3.1b)',
  brief: ['Main events: simple past. Background / in progress: past progressive. Earlier events: past perfect (had + pp).', 'Past perfect only when the order matters: When we got to the gate, the plane **had** already **left**.', 'A good travel story uses all three: scene → events → flashback.'],
  goal: 'Students can tell a vivid travel story with the right past tenses.',
  idea: 'A story has three layers: the scene (was -ing), the action (did), and the flashback (had done).',
  map: [
    { k: 'Scene', g: 'past progressive', t: 'what was going on', ex: 'It {h:was} {v:raining}.' },
    { k: 'Events', g: 'simple past', t: 'what happened next', ex: 'We {v:ran} to the gate.' },
    { k: 'Flashback', g: 'past perfect', t: 'what happened before', ex: 'The plane {h:had} {v:left}.' } ],
  glue: 'It {h:was} {v:raining} when we {v:arrived}, and our hotel {h:had} {v:given} our room to someone else.',
  blocks: [
    { type: 'machine', t: 'Build the story', nav: 'Layers', lead: 'Scene, event, flashback.',
      btn: ['Add the event', 'Add the flashback'],
      cases: [
        { l: 'airport', st: ['{s:We} {h:were} {v:waiting} at the airport.', '{s:We} {h:were} {v:waiting} at the airport when {s:they} {v:called} our names.', 'They {v:called} our names because {s:we} {h:had} {v:missed} the first call.'], say: ['Scene.', 'Event interrupts.', 'Flashback: had missed.'] },
        { l: 'hotel', st: ['{s:It} {h:was} {v:getting} dark.', '{s:We} {v:arrived} at the hotel.', 'The receptionist {h:had} already {v:gone} home.'], say: ['Background.', 'Main event.', 'Earlier event.'] },
        { l: 'passport', st: ['{s:I} {v:looked} for my passport.', '{s:I} {v:realised} {s:I} {h:had} {v:left} it at home.', '{s:I} {h:hadn’t} {v:checked} my bag.'], say: ['Event.', 'Earlier action: had left.', 'Negative past perfect.'] } ],
      rules: [{ k: 'when + simple past, while + progressive', ex: '{s:I} {h:was} {v:sleeping} when the phone {v:rang}.' }, { k: 'Past perfect = earlier', ex: 'By the time we arrived, the show {h:had} {v:started}.' }, { k: 'Not when order is clear', ex: 'I woke up, had breakfast and left. (no had)' }],
      mnemo: 'Scene (was -ing) → event (did) → flashback (had done).' },
    { type: 'pick', t: 'Which tense?', nav: 'Game', items: [
      ['It ___ when we left the hotel.', ['was snowing', 'snowed'], 0, 'Background.'], ['When we got to the station, the train ___ .', ['had left', 'left'], 0, 'It left before we got there.'],
      ['While I ___ , someone took my bag.', ['was sleeping', 'slept'], 0, 'In progress.'], ['I ___ my wallet, so I couldn’t pay.', ['had forgotten', 'was forgetting'], 0, 'Earlier action.'],
      ['We ___ the taxi and drove to the hotel.', ['took', 'had taken'], 0, 'A sequence: simple past.'] ] } ],
  pairs: [['{w:What} {h:were} {s:you} {v:doing} when your flight {v:was} cancelled?', '{s:I} {h:was} {v:having} coffee. {s:I} {h:hadn’t} {v:checked} my email.']],
  build: ['{s:We} {h:were} {v:waiting} at the airport.', 'The plane {h:had} already {v:left}.', '{s:I} {h:was} {v:sleeping} when the phone {v:rang}.', '{s:I} {v:realised} {s:I} {h:had} {v:left} it at home.'],
  review: [{ c: 'F2 3.2', t: 'past progressive + simple past', ex: '{s:They} {h:were} {v:sailing} when…', q: 'What were you doing at 8 last night?' }, { c: 'F2 12.2', t: 'past perfect', ex: 'The show {h:had} {v:started}.', q: 'Had you studied English before this course?' }],
  life: [{ t: 'Travel disaster story', l: ['We were driving to Chimgan when the car broke down. We hadn’t filled the tank.'] }, { t: 'Explaining lateness', l: ['When I got to the stop, the bus had left.'] }],
  magic: [
    { t: 'Three-layer story', m: 8, d: 'Groups get a picture. They tell its story with one scene sentence, three events and one flashback.' },
    { t: 'Story cubes', m: 6, prep: 'dice or picture cards', d: 'Roll and build a travel story in turns, using all three tenses.' },
    { t: 'Unlucky trip', m: 5, d: 'Students add disasters: “…and then we realised we had…”.' } ],
  exit: 'Tell a 4-sentence travel story with all three tenses.' },

{ unit: 3, codes: ['3.2a', '3.2b'],
  t: 'Travel smart', sub: 'Articles and quantifiers (3.2a) + too, too much / many, (not) enough (3.2b)',
  brief: ['a / an = first mention or one of many; the = specific / known; no article = general plural or uncountable.', 'Quantifiers: some / any, much (uncountable) / many (countable), a few / a little = some; a lot of = both.', 'too + adjective, too much / many + noun = more than we want. adjective + enough, enough + noun.'],
  goal: 'Students can give smart travel advice: what to pack and how much.',
  idea: 'Packing a bag: how many, how much, too much, enough.',
  map: [
    { c: '3.2a', g: 'articles + quantifiers', k: 'How much? Which one?', t: 'a, the, some, a few, a little', ex: 'Take {f:a few} {n:snacks} and {f:a little} {n:cash}.' },
    { c: '3.2b', g: 'too / enough', k: 'Too much?', t: 'more than you need or not enough', ex: 'My bag is {f:too} {a:heavy}. I packed {f:too many} {n:shoes}.' } ],
  glue: 'Don’t take {f:too much} {n:luggage}. {f:A small} {n:backpack} is {a:big} {f:enough}.',
  legend: { f: 'how much', n: 'noun' },
  blocks: [
    { type: 'scale', t: 'The packing meter', nav: 'Quantity', lead: 'From too much to not enough.', unit: '',
      items: [['too much / too many', 100, ['I took {f:too many} {n:clothes}.', 'more than you need']], ['a lot of', 80, ['Take {f:a lot of} {n:water}.', 'countable + uncountable']], ['some', 55, ['Bring {f:some} {n:snacks}.', 'positive']], ['a few / a little', 40, ['{f:a few} {n:coins}, {f:a little} {n:cash}', 'small, but enough']], ['enough', 50, ['Do we have {f:enough} {n:time}?', 'the right amount']], ['not enough', 10, ['We {h:didn’t} have {f:enough} {n:money}.', 'less than you need']]], start: 3,
      rules: [{ k: 'many / a few + countable · much / a little + uncountable', ex: '{f:many} {n:bags} · {f:much} {n:luggage}', no: 'many luggages' }, { k: 'adjective + enough, enough + noun', ex: '{a:warm} {f:enough} · {f:enough} {n:blankets}', no: 'enough warm' }, { k: 'the = we know which', ex: 'I lost {f:the} {n:key} you gave me.' }],
      mnemo: 'Count it → many / a few. Can’t → much / a little. too = a problem.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['We don’t have ___ time. Hurry!', ['much', 'many'], 0, 'time: uncountable.'], ['I packed ___ shoes. My bag is too heavy.', ['too many', 'too much'], 0, 'shoes: countable.'],
      ['Is the room big ___ for four people?', ['enough', 'too'], 0, 'adjective + enough.'], ['Can you lend me ___ money?', ['a little', 'a few'], 0, 'money: uncountable.'],
      ['I bought ___ ticket online. ___ ticket was cheap.', ['a / The', 'the / A'], 0, 'First mention, then known.'], ['___ hotels in Tashkent are expensive.', ['–', 'The'], 0, 'Hotels in general.'] ] } ],
  pairs: [['{w:How much} {n:luggage} {h:do} {s:you} usually {v:take}?', 'Just {f:a} {n:backpack}. {f:Too much} luggage is stressful.'], ['{h:Is} the bus {a:fast} {f:enough}?', 'No, take {f:the} {n:metro}.']],
  build: ['Take {f:a few} {n:snacks}.', 'My bag is {f:too} {a:heavy}.', 'I packed {f:too many} {n:shoes}.', 'The room is {a:big} {f:enough}.', 'We do not have {f:enough} {n:money}.'],
  review: [{ c: 'F2 6.1', t: 'too, enough', ex: 'It’s {a:warm} {f:enough}.', q: 'Do you get enough sleep?' }, { c: 'F2 7.1', t: 'articles', ex: '{f:the} internet · {f:a} job', q: 'What’s the best app for travel?' }],
  life: [{ t: 'Packing advice', l: ['Take a few warm clothes. It gets cold enough to snow.'] }, { t: 'At the hostel', l: ['There aren’t enough beds for everyone.'] }],
  magic: [
    { t: 'Pack my bag', m: 6, d: 'Pairs plan a 3-day trip to Chimgan with a small bag. Agree: “We need a few…, not too many…”.' },
    { t: 'Complaint card', m: 4, d: 'Students complain about a bad hotel with too / not enough: “The room was too small. There weren’t enough towels.”' } ],
  exit: 'Give your partner two packing tips with a few / a little and one warning with too.' },

/* ================= UNIT 4 ================= */
{ unit: 4, codes: ['4.1a', '4.1b'],
  t: 'Plans, arrangements, decisions', sub: 'Future forms (4.1a) + choosing them in a real conversation (4.1b)',
  brief: ['be going to = a plan or intention. Present progressive = a fixed arrangement (time, place, people). will = a decision now, a promise or an offer.', 'Simple present for timetables: The train **leaves** at 7.', 'Ask: is it already decided, in the diary, on a timetable, or decided right now?'],
  goal: 'Students can talk about personal changes and make arrangements naturally.',
  idea: 'Four futures: the diary, the plan, the timetable, the decision now.',
  map: [
    { k: 'Plan', t: 'going to', ex: '{s:I}’m {h:going to} {v:start} running.' },
    { k: 'Arrangement', t: 'present progressive', ex: '{s:I}’m {v:meeting} my coach {t:at 7}.' },
    { k: 'Decision now', t: 'will', ex: 'OK, {s:I}’ll {v:join} you!' } ],
  glue: '{s:I}’m {h:going to} {v:get} fit, so {s:I}’m {v:meeting} a trainer {t:on Monday}. — Great, {s:I}’ll {v:come} too!',
  blocks: [
    { type: 'machine', t: 'Which future?', nav: 'Futures', lead: 'One situation, the right future form for each moment.',
      btn: ['Make it an arrangement', 'Decide now'],
      cases: [
        { l: 'gym', st: ['{s:I}’m {h:going to} {v:join} a gym.', '{s:I}’m {v:starting} {t:on Monday at 6}.', 'You’re going too? {s:I}’ll {v:give} you a lift!'], say: ['A plan.', 'An arrangement.', 'A decision / offer now.'] },
        { l: 'course', st: ['{s:She}’s {h:going to} {v:learn} Korean.', '{s:Her course} {v:starts} {t:on 3 March}.', '{s:I}’ll {v:help} you with the homework.'], say: ['Intention.', 'Timetable: simple present.', 'A promise.'] },
        { l: 'phone', st: ['The phone’s ringing.', '{s:I}’ll {v:get} it!', '{s:I}’m {v:seeing} the doctor {t:at 3}, so I can’t talk long.'], say: ['A situation now.', 'Instant decision: will.', 'An arrangement.'] } ],
      rules: [{ k: 'Instant decision → will', ex: 'It’s cold. {s:I}’ll {v:close} the window.', no: 'I’m going to close it (only if planned).' }, { k: 'Timetable → simple present', ex: 'The film {v:starts} at 8.' }],
      mnemo: 'Diary → -ing. Plan → going to. Right now → will.' },
    { type: 'pick', t: 'Choose the future', nav: 'Game', items: [
      ['I’m thirsty. — I ___ get you some water.', ['’ll', '’m going to'], 0, 'Decision now.'], ['We ___ dinner with Ali at 8. It’s booked.', ['’re having', '’ll have'], 0, 'Arrangement.'],
      ['The train ___ at 6:45 tomorrow.', ['leaves', 'will leave'], 0, 'Timetable.'], ['I’ve decided. I ___ apply for the job.', ['’m going to', '’ll'], 0, 'Plan made before.'],
      ['Don’t worry, I ___ tell anyone.', ['won’t', '’m not telling'], 0, 'A promise.'] ] } ],
  pairs: [['{w:What} {h:are} {s:you} {v:doing} {t:this weekend}?', '{s:I}’m {v:visiting} my parents. {s:I}’m {h:going to} {v:help} with the garden.'], ['This box is heavy.', '{s:I}’ll {v:carry} it for you.']],
  build: ['{s:I} {h:am} {h:going to} {v:join} a gym.', '{s:I} {h:am} {v:meeting} my coach {t:at 7}.', '{s:I} {h:will} {v:give} you a lift.', 'The train {v:leaves} {t:at 6}.'],
  review: [{ c: 'F2 4.1', t: 'going to + present progressive', ex: '{s:We}’re {v:meeting} at 7.', q: 'What are you doing tonight?' }],
  life: [{ t: 'New Year resolutions', l: ['I’m going to save money this year.'] }, { t: 'Booking', l: ['Our flight leaves at 9 and we’re staying with friends.'] }, { t: 'Offers', l: ['I’ll send you the link.'] }],
  magic: [
    { t: 'Diary clash', m: 6, prep: 'mini diaries', d: 'Students fill a busy week with arrangements and try to find a time to meet: “What are you doing on…?”' },
    { t: 'Instant offers', m: 3, d: 'Say a problem (“I’m cold”). Students offer with will: “I’ll close the window!”' },
    { t: 'Personal change', m: 5, d: 'Each student shares one change they’re going to make and one arrangement that helps it.' } ],
  exit: 'Tell your partner one plan, one arrangement, and make one offer with will.' },

{ unit: 4, codes: ['4.2a', '4.2b'],
  t: 'What will society look like?', sub: 'Making predictions (4.2a) + predictions with reasons and consequences (4.2b)',
  brief: ['will = opinion-based prediction. be going to = prediction from evidence now (Look at the clouds, it’s going to rain).', 'may / might / could = less sure. Add likely / unlikely / definitely / probably.', 'Discuss consequences: because (of), due to, so, as a result, which means that.'],
  goal: 'Students can predict social changes and explain causes and results.',
  idea: 'A prediction gets stronger with evidence, and more useful with a consequence.',
  map: [
    { c: '4.2a', g: 'will / going to / might', k: 'How sure, and why?', t: 'opinion vs evidence', ex: 'Prices {h:are going to} {v:rise}: look at the news.' },
    { c: '4.2b', g: 'reasons and consequences', k: 'So what?', t: 'because of, as a result', ex: '…{f:which means that} rent {h:will} {v:go} up.' } ],
  glue: 'More people {h:will} {f:probably} {v:work} from home, {f:which means that} cities {h:might} {v:become} quieter.',
  legend: { f: 'how sure / linker' },
  blocks: [
    { type: 'scale', t: 'Certainty meter', nav: 'Sure?', lead: 'Tap and say the prediction.', unit: '%',
      items: [['will definitely', 100], ['is likely to', 80], ['will probably', 75], ['may / might / could', 45], ['probably won’t', 20], ['is unlikely to', 15], ['definitely won’t', 0]], frames: ['Cash {f:$} {v:disappear} by 2040.', 'Most people {f:$} {v:own} an electric car.'], start: 3,
      rules: [{ k: 'probably after will, before won’t', ex: 'It {h:will} {f:probably} happen. It {f:probably} {h:won’t} happen.' }, { k: 'Evidence → going to', ex: 'Look at those clouds. It’s {h:going to} {v:rain}.' }, { k: 'be likely to + verb', ex: 'Prices {f:are likely to} {v:rise}.' }] },
    { type: 'machine', t: 'Prediction → consequence', nav: 'So what?', lead: 'Add the reason, then the result.',
      btn: ['Why?', 'So what?'],
      cases: [
        { l: 'AI', st: ['AI {h:will} {v:change} many jobs.', '{f:Due to} AI, many jobs {h:will} {v:change}.', 'Many jobs will change, {f:so} people {h:will} {v:need} new skills.'], say: ['A prediction.', 'due to + noun.', 'so + result.'] },
        { l: 'cities', st: ['Cities {h:are going to} {v:grow}.', 'Cities are growing {f:because} people {h:are} {v:moving} from villages.', '{f:As a result}, traffic {h:will} {v:get} worse.'], say: ['Evidence prediction.', 'because + clause.', 'As a result + consequence.'] } ],
      rules: [{ k: 'because + clause · because of / due to + noun', ex: '{f:because} prices rose · {f:because of} high prices', no: 'because of prices rose' }],
      mnemo: 'Predict → give a reason → show the result.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['Look at that sky! It ___ rain.', ['’s going to', '’ll probably'], 0, 'Evidence now.'], ['Prices ___ rise next year, but I’m not sure.', ['might', 'are going to'], 0, 'Not sure.'],
      ['Traffic is bad ___ the new roads.', ['because of', 'because'], 0, 'because of + noun.'], ['It ___ won’t happen.', ['probably', 'will probably'], 0, 'probably before won’t.'],
      ['People are working from home, ___ offices are empty.', ['so', 'due to'], 0, 'so + result.'] ] } ],
  pairs: [['{w:What} {h:will} {s:cities} {v:look} like in 2050?', 'They {h:will} {f:probably} {v:be} greener {f:because} {s:people} {h:will} {v:demand} it.']],
  build: ['Cash {h:will} {f:probably} {v:disappear}.', 'It {h:is} {h:going to} {v:rain}.', 'Prices {f:are likely to} {v:rise}.', '{f:As a result}, traffic {h:will} {v:get} worse.'],
  review: [{ c: 'F2 4.2', t: 'will, may, might', ex: 'We {h:might} {v:live} on Mars.', q: 'Will robots teach English one day?' }],
  life: [{ t: 'Debate', l: ['Online learning is likely to grow, which means that schools will change.'] }, { t: 'Work meeting', l: ['Sales will probably fall due to the new competitor.'] }],
  magic: [
    { t: 'Consequence chain', m: 6, d: 'Start: “Petrol will become very expensive.” Each student adds a consequence with so / as a result.' },
    { t: 'Certainty line', m: 4, d: 'Read predictions; students stand on a line in the room from 0% to 100% and justify.' },
    { t: 'Future panel', m: 8, d: 'Groups are experts (transport, education, health) and present 3 predictions with reasons.' } ],
  exit: 'One prediction, its reason and its consequence.' },

/* ================= UNIT 5 ================= */
{ unit: 5, codes: ['5.1a', '5.1b'],
  t: 'Offices used to…', sub: 'Past habits and states: used to and would (5.1a) + practice (5.1b)',
  brief: ['used to + verb: past habits and states that are no longer true. would + verb: repeated past actions only, **not states**.', '✓ I used to have a desk job. ✗ I would have a desk job (state).', 'Questions / negatives: did … use to (no d).'],
  goal: 'Students can compare workplaces in the past and now.',
  idea: 'used to works for everything in the past. would only for repeated actions, like a film playing again and again.',
  map: [
    { k: 'used to', t: 'habits and states', ex: 'People {h:used to} {v:work} 9 to 5.' },
    { k: 'would', t: 'repeated actions only', ex: 'Every Friday we {h:would} {v:have} a team lunch.' } ],
  glue: 'My dad {h:used to} {v:have} a typewriter, and he {h:would} {v:write} reports on it every evening.',
  blocks: [
    { type: 'machine', t: 'Then → now', nav: 'used to', lead: 'Past habit, past state, now.',
      btn: ['would?', 'Now'],
      cases: [
        { l: 'office', st: ['People {h:used to} {v:fax} documents.', 'Every morning, secretaries {h:would} {v:send} dozens of faxes.', 'Now we {v:email} them.'], say: ['Past habit: used to.', 'Repeated action: would works.', 'Present.'] },
        { l: 'state', st: ['I {h:used to} {v:have} a desk job.', 'I {h:used to} {v:love} it.', 'Now I {v:work} from home.'], say: ['A state: only used to.', 'love = state: not would.', 'Present.'] },
        { l: 'question', st: ['{h:Did} {s:you} {h:use to} {v:work} weekends?', 'No, {s:I} {h:didn’t use to}.', 'But {s:I} {h:would} often {v:stay} late.'], say: ['did + use to.', 'Short answer.', 'would + often.'] } ],
      rules: [{ k: 'would: not with states', ex: 'I {h:used to} {v:own} a car.', no: 'I would own a car.' }, { k: 'did + use to', ex: '{h:Did} you {h:use to}…?', no: 'Did you used to…?' }],
      mnemo: 'States → used to only. Repeated actions → used to or would.' },
    { type: 'pick', t: 'used to or would?', nav: 'Game', items: [
      ['I ___ have long hair.', ['used to', 'would'], 0, 'A state.'], ['Every summer we ___ visit our grandparents.', ['would', 'used'], 0, 'Repeated action.'],
      ['Did you ___ work there?', ['use to', 'used to'], 0, 'did + use to.'], ['She ___ be very shy.', ['used to', 'would'], 0, 'A state.'], ['He ___ smoke, but he stopped.', ['used to', 'uses to'], 0, 'Past habit.'] ] } ],
  pairs: [['{w:What} {h:did} {s:people} {h:use to} {v:do} before smartphones?', '{s:They} {h:used to} {v:carry} paper maps.'], ['{w:What} {h:did} {s:you} {h:use to} {v:love} as a child?', 'Cartoons! I {h:would} {v:watch} them every morning.']],
  build: ['People {h:used to} {v:fax} documents.', 'Every Friday we {h:would} {v:have} lunch together.', '{h:Did} {s:you} {h:use to} {v:work} weekends?', '{s:I} {h:used to} {v:have} a desk job.'],
  review: [{ c: 'F2 7.2', t: 'used to', ex: 'I {h:used to} {v:play} outside.', q: 'What did you use to do after school?' }],
  life: [{ t: 'Work then and now', l: ['We used to print everything. Now it’s all online.'] }, { t: 'Grandparents', l: ['My grandmother would bake bread every Friday.'] }],
  magic: [
    { t: 'Office museum', m: 6, d: 'Show old office objects (fax, floppy disk). Groups explain how people used to work with them.' },
    { t: 'Childhood film', m: 5, d: 'Students describe a childhood routine with would and a state with used to.' } ],
  exit: 'One past state with used to and one repeated action with would.' },

{ unit: 5, codes: ['5.2a', '5.2b'], heavy: true,
  t: 'It’s made, it can be done', sub: 'The passive voice (5.2a) + passive with modals and the present perfect (5.2b)',
  brief: ['Passive = be + past participle, when the action matters more than who did it. by + agent only if useful.', 'Modal passive: can / must / should / will **be** + pp: It **must be signed** today.', 'Present perfect passive: has / have **been** + pp: The order **has been sent**.'],
  goal: 'Students can describe business processes and report what has been done.',
  idea: 'In business, the product is the star, not the worker. Turn the camera to the thing.',
  map: [
    { c: '5.2a', g: 'passive', k: 'Is / was done', t: 'present and past', ex: 'The phones {h:are} {v:made} in Korea.' },
    { c: '5.2b', g: 'modal + perfect passive', k: 'Can be / has been done', t: 'rules and updates', ex: 'The order {h:has been} {v:sent}.' } ],
  glue: 'The contract {h:was} {v:signed} last week, and the first payment {h:has} already {h:been} {v:made}.',
  legend: { n: 'the thing', h: 'be' },
  blocks: [
    { type: 'machine', t: 'Turn the camera', nav: 'Passive', lead: 'Active → passive → modal or perfect.',
      btn: ['Make it passive', 'Add a modal / perfect'],
      cases: [
        { l: 'make', st: ['{s:Workers} {v:make} {n:the phones} in Korea.', '{n:The phones} {h:are} {v:made} in Korea.', '{n:The phones} {h:will be} {v:made} in Uzbekistan next year.'], say: ['Active.', 'Present passive.', 'Future passive: will be + pp.'] },
        { l: 'sign', st: ['{s:You} {h:must} {v:sign} {n:the contract}.', '{n:The contract} {h:must be} {v:signed}.', '{n:The contract} {h:has been} {v:signed}.'], say: ['Active modal.', 'Modal passive.', 'Present perfect passive: done!'] },
        { l: 'send', st: ['{s:We} {v:sent} {n:the order} yesterday.', '{n:The order} {h:was} {v:sent} yesterday.', '{n:The order} {h:has} already {h:been} {v:delivered}.'], say: ['Active past.', 'Past passive.', 'Update with has been.'] } ],
      rules: [{ k: 'modal + be + pp', ex: 'It {h:should be} {v:checked}.', no: 'It should checked.' }, { k: 'has / have been + pp', ex: '{n:Prices} {h:have been} {v:reduced}.', no: 'Prices have reduced (= prices did it?).' }],
      mnemo: 'Thing first + be (in the right tense) + 3rd form.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['The report ___ by Friday.', ['must be finished', 'must finish'], 0, 'The report can’t finish itself: passive.'], ['Your order ___ . It will arrive tomorrow.', ['has been sent', 'has sent'], 0, 'Perfect passive.'],
      ['These cars ___ in Asaka.', ['are made', 'make'], 0, 'Present passive.'], ['The meeting ___ until Monday.', ['has been postponed', 'has postponed'], 0, 'Passive.'],
      ['The company ___ in 1995.', ['was founded', 'founded'], 0, 'Past passive.'] ] } ],
  pairs: [['{h:Has} {n:the invoice} {h:been} {v:paid}?', 'Yes, {n:it} {h:was} {v:paid} this morning.'], ['{w:Where} {h:are} {n:your products} {v:made}?', '{n:They}’re {v:made} in Tashkent and {v:sold} online.']],
  build: ['{n:The phones} {h:are} {v:made} in Korea.', '{n:The contract} {h:must be} {v:signed}.', '{n:The order} {h:has been} {v:sent}.', '{n:The company} {h:was} {v:founded} in 1995.'],
  review: [{ c: 'F2 11.1', t: 'passive: present and past', ex: '{n:It} {h:was} {v:discovered} in 1880.', q: 'When was your school built?' }],
  life: [{ t: 'Customer service', l: ['Your refund has been processed.'] }, { t: 'Work rules', l: ['All emails must be answered within 24 hours.'] }],
  magic: [
    { t: 'Process chain', m: 8, d: 'Groups describe how a product is made (cotton → T-shirt) with 5 passive steps, then present.' },
    { t: 'Status update', m: 5, d: 'Give a project checklist. Students report: “The venue has been booked. The tickets haven’t been printed yet.”' },
    { t: 'Rule makers', m: 4, d: 'Teams write office rules with modal passives: “Phones must be switched off.”' } ],
  exit: 'Describe your workplace or school with one present, one modal and one present perfect passive.' },

/* ================= UNIT 6 ================= */
{ unit: 6, codes: ['6.1a', '6.1b'],
  t: 'Rules of the game', sub: 'Modals of obligation (6.1a) + persuasive practice (6.1b)',
  brief: ['must / have to = necessary. don’t have to = not necessary. can’t / mustn’t = not allowed. should = advice.', 'must = often the speaker’s rule; have to = an outside rule. In questions use have to: Do players have to…?', 'The b class: a persuasive 1-minute talk about a sport using these forms.'],
  goal: 'Students can explain the rules of a sport and persuade others to try it.',
  idea: 'Every game has a rulebook: what you must, mustn’t, don’t have to, and should do.',
  map: [{ k: 'The rulebook', t: 'must · have to · don’t have to · mustn’t · should', ex: 'Players {h:have to} {v:wear} helmets, but they {h:don’t have to} {v:be} tall.' }],
  glue: 'You {h:don’t have to} {v:be} fast, but you {h:must} {v:pass} the ball. You {h:should} really {v:try} it!',
  blocks: [
    { type: 'scale', t: 'The rules meter', nav: 'Rules', lead: 'From necessary to forbidden.', unit: '',
      items: [['must / have to', 100, ['You {h:have to} {v:wear} a helmet.', 'necessary']], ['should', 70, ['You {h:should} {v:warm up} first.', 'good advice']], ['can', 50, ['You {h:can} {v:use} your hands.', 'allowed']], ['don’t have to', 30, ['You {h:don’t have to} {v:be} tall.', 'not necessary']], ['mustn’t / can’t', 0, ['You {h:mustn’t} {v:touch} the ball with your hands.', 'not allowed']]], start: 3,
      rules: [{ k: 'don’t have to ≠ mustn’t', ex: 'You {h:don’t have to} run (optional). You {h:mustn’t} run (forbidden).' }, { k: 'Questions: have to', ex: '{h:Do} players {h:have to}…?', no: 'Must players to…?' }],
      mnemo: 'Green light: can, don’t have to. Red light: mustn’t.' },
    { type: 'pick', t: 'Choose the rule', nav: 'Game', items: [
      ['In football, you ___ touch the ball with your hands.', ['can’t', 'don’t have to'], 0, 'Not allowed.'], ['In chess, you ___ be fit.', ['don’t have to', 'mustn’t'], 0, 'Not necessary.'],
      ['Boxers ___ wear gloves.', ['have to', 'should'], 0, 'A rule.'], ['You ___ drink water during the match. It’s a good idea.', ['should', 'must'], 0, 'Advice.'],
      ['___ players have to be over 18?', ['Do', 'Must'], 0, 'Do + have to.'] ] } ],
  pairs: [['{w:What} {h:do} {s:you} {h:have to} {v:do} in kurash?', 'You {h:have to} {v:throw} your opponent, but you {h:can’t} {v:grab} the legs.']],
  build: ['Players {h:have to} {v:wear} helmets.', 'You {h:don’t have to} {v:be} tall.', 'You {h:mustn’t} {v:touch} the ball.', 'You {h:should} {v:warm up} first.'],
  review: [{ c: 'F2 5.2', t: 'must, have to, can', ex: 'You {h:mustn’t} {v:use} your phone.', q: 'What do you have to do at work?' }],
  life: [{ t: 'Explaining a sport', l: ['In buzkashi, riders have to grab a goat and score.'] }, { t: 'Gym rules', l: ['You must wipe the machines. You don’t have to book.'] }],
  magic: [
    { t: 'Guess the sport', m: 6, d: 'Teams describe a sport only with rules (“You have to… You can’t…”). Others guess.' },
    { t: '1-minute pitch', m: 8, d: 'Each student persuades the class to try their sport with have to / don’t have to / should.' },
    { t: 'Invent a game', m: 8, d: 'Groups invent a new sport and write its 5 rules.' } ],
  exit: 'Explain two rules of your favourite sport and one piece of advice.' },

{ unit: 6, codes: ['6.2a', '6.2b'], heavy: true,
  t: 'I’ve been painting all day', sub: 'Present perfect progressive (6.2a) + had to / needed to and simple vs progressive (6.2b)',
  brief: ['have / has been + -ing: an activity from the past until now, or a recent activity with results you can see: Your hands are blue — I’**ve been painting**.', 'Simple = result / how many (I’ve painted 3 rooms). Progressive = activity / how long (I’ve been painting for 3 hours).', 'had to / needed to = past obligation; didn’t have to / didn’t need to = not necessary.'],
  goal: 'Students can talk about their hobbies: how long and how much.',
  idea: 'Simple counts the results. Progressive films the activity.',
  map: [
    { k: 'Activity', g: 'have been + -ing', t: 'how long', ex: '{s:I}’ve {h:been} {v:learning} guitar {p:for two years}.' },
    { k: 'Result', g: 'have + pp', t: 'how many', ex: '{s:I}’ve {v:learned} {n:twenty songs}.' } ],
  glue: '{s:I}’ve {h:been} {v:knitting} {p:since October} and {s:I}’ve {v:made} {n:three scarves}.',
  legend: { p: 'how long', n: 'how many' },
  blocks: [
    { type: 'machine', t: 'Film it or count it?', nav: 'Simple vs progressive', lead: 'The activity, then the result.',
      btn: ['Count the result', 'Past obligation'],
      cases: [
        { l: 'guitar', st: ['{s:I}’ve {h:been} {v:learning} guitar {p:for two years}.', '{s:I}’ve {v:learned} {n:twenty songs}.', '{s:I} {h:had to} {v:practise} every day at first.'], say: ['Activity + how long.', 'Result + how many.', 'had to = past obligation.'] },
        { l: 'paint', st: ['{s:She}’s {h:been} {v:painting} {p:all day}.', '{s:She}’s {v:painted} {n:two walls}.', '{s:She} {h:didn’t need to} {v:buy} more paint.'], say: ['Activity.', 'Result.', 'Not necessary in the past.'] },
        { l: 'evidence', st: ['Why are you out of breath?', '{s:I}’ve {h:been} {v:running}.', '{s:I}’ve {v:run} {n:10 km}!'], say: ['Evidence now.', 'Recent activity → result you see.', 'The total.'] } ],
      rules: [{ k: 'Stative verbs stay simple', ex: 'I’ve {v:known} her for years.', no: 'I’ve been knowing her.' }, { k: 'How many → simple', ex: 'I’ve {v:read} {n:five books} this month.', no: 'I’ve been reading five books.' }],
      mnemo: 'How long → been -ing. How many → have done.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['I’ve ___ this book for a week.', ['been reading', 'read'], 0, 'How long: activity.'], ['I’ve ___ three books this month.', ['read', 'been reading'], 0, 'How many: result.'],
      ['Your eyes are red. Have you ___ ?', ['been crying', 'cried'], 0, 'Evidence of a recent activity.'], ['I’ve ___ him since school.', ['known', 'been knowing'], 0, 'know = stative.'],
      ['We ___ wear a uniform at school. It was the rule.', ['had to', 'must'], 0, 'Past obligation.'] ] } ],
  pairs: [['{w:How long} {h:have} {s:you} {h:been} {v:doing} your hobby?', '{s:I}’ve {h:been} {v:doing} pottery {p:for six months}. {s:I}’ve {v:made} {n:about 15 cups}!']],
  build: ['{s:I} {h:have} {h:been} {v:learning} guitar {p:for two years}.', '{s:I} {h:have} {v:learned} {n:twenty songs}.', '{s:She} {h:has} {h:been} {v:painting} {p:all day}.', '{s:We} {h:had to} {v:practise} every day.'],
  review: [{ c: 'F2 5.3', t: 'present perfect + for / since', ex: 'I’ve {v:worked} here {p:for 3 years}.', q: 'How long have you known your best friend?' }],
  life: [{ t: 'Hobby chat', l: ['I’ve been running for a year. I’ve done two half marathons.'] }, { t: 'Explaining', l: ['Sorry I’m late — I’ve been looking for parking.'] }],
  magic: [
    { t: 'Detective', m: 5, d: 'Show a picture of a person (muddy, tired, paint on hands). Students guess: “He’s been…”.' },
    { t: 'Hobby stats', m: 6, d: 'Interview: “How long have you been…? How many… have you…?”. Report the most impressive stats.' } ],
  exit: 'Tell your partner how long you’ve been doing a hobby and one result.' },

/* ================= UNIT 7 ================= */
{ unit: 7, codes: ['7.1a', '7.1b'],
  t: 'It must be delicious', sub: 'Modals of speculation and deduction (7.1a) + practice at a dinner party (7.1b)',
  brief: ['must = I’m sure it’s true. can’t = I’m sure it’s not true. might / may / could = possible.', 'Structure: modal + be + adjective / noun, or modal + be + -ing for now: They **must be enjoying** it.', 'Use evidence: The restaurant is always full — it **must be** good.'],
  goal: 'Students can make deductions about food, restaurants and people from evidence.',
  idea: 'Be a food detective: from clues to conclusions, with the right level of certainty.',
  map: [{ k: 'Clue → conclusion', t: 'must · might · can’t', ex: 'It’s always full. It {h:must} {v:be} good.' }],
  glue: 'She’s not eating. She {h:can’t} {v:be} hungry — she {h:might} {v:be} on a diet.',
  blocks: [
    { type: 'scale', t: 'Detective meter', nav: 'How sure?', lead: 'Tap and read the conclusion.', unit: '%',
      items: [['must', 100], ['might / may / could', 50], ['can’t', 0]], frames: ['The queue is huge. It {h:$} {v:be} a good restaurant.', 'He {h:$} {v:be} {v:cooking}: I can smell plov.'], start: 1,
      rules: [{ k: 'must / can’t (not mustn’t)', ex: 'It {h:can’t} {v:be} true.', no: 'It mustn’t be true (= it’s not allowed).' }, { k: 'modal + be + -ing for now', ex: 'They {h:must} {v:be having} a party.' }],
      mnemo: 'Sure yes → must. Sure no → can’t. Maybe → might.' },
    { type: 'pick', t: 'Solve the clue', nav: 'Game', items: [
      ['He’s eaten three plates. He ___ be hungry.', ['must', 'can’t'], 0, 'Sure it’s true.'], ['This restaurant is empty on a Saturday. It ___ be very good.', ['can’t', 'must'], 0, 'Sure it’s not.'],
      ['I’m not sure where she is. She ___ be in the kitchen.', ['might', 'must'], 0, 'Possible.'], ['There’s a lot of noise next door. They ___ having a party.', ['must be', 'must'], 0, 'must be + -ing.'],
      ['That ___ be Ali’s car — he sold it!', ['can’t', 'mustn’t'], 0, 'Deduction: can’t.'] ] } ],
  pairs: [['Why is that café always full?', 'The coffee {h:must} {v:be} amazing. Or it {h:might} {v:be} cheap.'], ['{w:Who}’s that chef?', 'He {h:can’t} {v:be} the owner — he’s too young.']],
  build: ['It {h:must} {v:be} good.', 'She {h:might} {v:be} on a diet.', 'He {h:can’t} {v:be} hungry.', 'They {h:must} {v:be having} a party.'],
  review: [{ c: 'F2 4.2', t: 'may / might', ex: 'It {h:might} {v:rain}.', q: 'Where might you go this weekend?' }],
  life: [{ t: 'At a restaurant', l: ['This must be the famous lagman.'] }, { t: 'Dinner party', l: ['They’re late. They might be stuck in traffic.'] }],
  magic: [
    { t: 'Mystery fridge', m: 5, prep: 'a picture of a fridge', d: 'Show what is in someone’s fridge. Students deduce who they are: “He must live alone. He can’t cook!”' },
    { t: 'Taste test', m: 5, prep: 'snacks', d: 'Students taste with eyes closed and deduce: “It might be dried apricot.”' },
    { t: 'Whose bag?', m: 4, d: 'Describe items in a bag. Students deduce the owner.' } ],
  exit: 'Look around the room. Make one must, one might and one can’t deduction.' },

{ unit: 7, codes: ['7.2a', '7.2b'],
  t: 'The more, the better', sub: 'Comparatives and superlatives (7.2a) + the …, the … (7.2b)',
  brief: ['-er / more … than; the -est / the most. Modify with much, a lot, far, a bit, slightly.', '**The** + comparative …, **the** + comparative: two things change together. The more you eat, the hungrier you get.', 'Food fads topic: Which diet is the healthiest? The fresher, the better.'],
  goal: 'Students can compare food trends and explain cause and effect with the … the.',
  idea: 'Compare, then connect: when one thing grows, the other grows too.',
  map: [
    { c: '7.2a', g: 'comparatives + superlatives', k: 'Compare', t: 'with much / far / slightly', ex: 'It’s {f:far} {a:healthier} {f:than} fast food.' },
    { c: '7.2b', g: 'the …, the …', k: 'Connect', t: 'two changes together', ex: '{f:The} {a:fresher} the bread, {f:the} {a:better} it tastes.' } ],
  glue: 'Organic food is {f:much} {a:more expensive}, but {f:the} {a:healthier} you eat, {f:the} {a:better} you feel.',
  legend: { a: 'comparative', f: 'modifier / the' },
  blocks: [
    { type: 'machine', t: 'Compare → connect', nav: 'Ladder', lead: 'Compare two things, then link two changes.',
      btn: ['Make it stronger', 'Connect'],
      cases: [
        { l: 'healthy', st: ['Salad is {a:healthier} {f:than} burgers.', 'Salad is {f:far} {a:healthier} {f:than} burgers.', '{f:The} {a:healthier} you eat, {f:the} {a:better} you feel.'], say: ['Comparative.', 'far = much more.', 'the …, the ….'] },
        { l: 'spicy', st: ['This dish is {a:spicier}.', 'It’s {f:the} {a:spiciest} dish on the menu.', '{f:The} {a:spicier} {f:the} {a:better}!'], say: ['Comparative.', 'Superlative.', 'Short form: the spicier, the better.'] },
        { l: 'more', st: ['I eat {a:more} sugar now.', 'I eat {f:slightly} {a:less} sugar.', '{f:The} {a:more} sugar you eat, {f:the} {a:more} you want.'], say: ['more + noun.', 'slightly = a little.', 'the more…, the more….'] } ],
      rules: [{ k: 'the + comparative, the + comparative', ex: '{f:The} {a:sooner}, {f:the} {a:better}.', no: 'More you eat, more you want.' }, { k: 'very ≠ much', ex: '{f:much} {a:cheaper}', no: 'very cheaper' }],
      mnemo: 'When one goes up, the other goes up: the -er, the -er.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['___ more you practise, the better you get.', ['The', '–'], 0, 'the …, the ….'], ['It’s ___ cheaper than the café.', ['much', 'very'], 0, 'much + comparative.'],
      ['This is the ___ restaurant in town.', ['best', 'better'], 0, 'Superlative.'], ['The fresher the fruit, ___ it tastes.', ['the sweeter', 'sweeter'], 0, 'the + comparative.'] ] } ],
  pairs: [['{w:Which} diet {h:is} {f:the} {a:healthiest}?', 'I don’t know, but {f:the} {a:simpler} {f:the} {a:better}.']],
  build: ['Salad is {f:far} {a:healthier} {f:than} burgers.', '{f:The} {a:fresher} the bread, {f:the} {a:better}.', 'It is {f:the} {a:spiciest} dish.', '{f:The} {a:more} you eat, {f:the} {a:more} you want.'],
  review: [{ c: 'F2 10.1', t: 'comparatives + superlatives', ex: '{a:faster} than · {f:the} {a:fastest}', q: 'What’s the best restaurant in your city?' }],
  life: [{ t: 'Food trends', l: ['Plant-based food is far more popular now.'] }, { t: 'Cooking tips', l: ['The longer you cook the meat, the softer it gets.'] }],
  magic: [
    { t: 'Food fight', m: 6, d: 'Pairs defend two foods (plov vs pizza) using comparatives with much / far / slightly.' },
    { t: 'The more…', m: 4, d: 'Start “The more I sleep…”; the next student finishes and starts a new one.' } ],
  exit: 'One comparison with much / far, one sentence with the …, the ….' },

/* ================= UNIT 8 ================= */
{ unit: 8, codes: ['8.1a', '8.1b'], heavy: true,
  t: 'People who make a difference', sub: 'Adjective clauses: who, which, that, where, whose (8.1a) + combining sentences (8.1b)',
  brief: ['who (people), which (things), that (both), where (places), whose (possession).', 'If the pronoun is the object of the clause, it can be omitted: The app (that) **I use** is free.', 'Don’t repeat the pronoun: the man who **he** lives here ✗.'],
  goal: 'Students can describe innovators and their inventions clearly in one sentence.',
  idea: 'Five keys open five doors: who, which, that, where, whose.',
  map: [
    { k: 'who / which / that', t: 'people and things', ex: 'a {n:scientist} {f:who} {v:invented}…' },
    { k: 'where', t: 'places', ex: 'the {n:lab} {f:where} {s:she} {v:works}' },
    { k: 'whose', t: 'possession', ex: 'the {n:woman} {f:whose} {n:app} won' } ],
  glue: 'She’s the {n:engineer} {f:whose} {n:invention} cleans water in villages {f:where} there are no pipes.',
  legend: { n: 'noun', f: 'pronoun' },
  blocks: [
    { type: 'machine', t: 'Combine two sentences', nav: 'Combine', lead: 'Find the shared noun, choose the key, join.',
      btn: ['Choose the key', 'Join'],
      cases: [
        { l: 'whose', st: ['She’s an {n:engineer}. {n:Her} app saves water.', 'She’s an {n:engineer}. {f:whose} app saves water.', 'She’s the {n:engineer} {f:whose} app {v:saves} water.'], say: ['Her = possession.', 'whose replaces her.', 'Joined.'] },
        { l: 'where', st: ['This is the {n:lab}. She works {n:there}.', 'This is the {n:lab}. {f:where} she works.', 'This is the {n:lab} {f:where} {s:she} {v:works}.'], say: ['A place.', 'where replaces there.', 'Joined.'] },
        { l: 'omit', st: ['The {n:app} is free. {s:I} use {n:it}.', 'The {n:app} {f:that} {s:I} {v:use} is free.', 'The {n:app} {s:I} {v:use} is free.'], say: ['it = object.', 'that + I use.', 'Omit that: “I” is there.'] } ],
      rules: [{ k: 'No double pronoun', ex: 'the {n:man} {f:who} lives here', no: 'the man who he lives here' }, { k: 'Omit only object pronouns', ex: 'the book (that) I read ✓ · the man who called ✗ omit' }],
      mnemo: 'Person → who. Thing → which. Place → where. Owner → whose.' },
    { type: 'pick', t: 'Choose the key', nav: 'Game', items: [
      ['That’s the café ___ we met.', ['where', 'which'], 0, 'A place.'], ['He’s the inventor ___ product sold a million.', ['whose', 'who'], 0, 'Possession.'],
      ['It’s a robot ___ cleans floors.', ['which', 'who'], 0, 'A thing.'], ['She’s the scientist ___ discovered it.', ['who', 'which'], 0, 'A person.'],
      ['The idea ___ he had was brilliant.', ['(that)', 'what'], 0, 'Object: can be omitted.'] ] } ],
  pairs: [['{w:Who}’s an innovator {f:who} {v:inspires} you?', 'Someone {f:whose} {n:ideas} help poor people.']],
  build: ['She is the {n:engineer} {f:whose} {n:app} {v:saves} water.', 'This is the {n:lab} {f:where} {s:she} {v:works}.', 'The {n:app} {s:I} {v:use} is free.', 'It is a {n:robot} {f:which} {v:cleans} floors.'],
  review: [{ c: 'F2 9.2', t: 'adjective clauses', ex: 'someone {f:who} gives', q: 'Define “volunteer”.' }],
  life: [{ t: 'Pitching an idea', l: ['It’s an app that helps farmers sell directly.'] }, { t: 'Introducing people', l: ['This is Dilshod, whose company makes solar panels.'] }],
  magic: [
    { t: 'Innovator cards', m: 6, d: 'Teams describe a famous inventor in one long sentence with two adjective clauses; others guess.' },
    { t: 'Sentence surgery', m: 5, d: 'Give pairs of short sentences; teams combine them fastest with the right key.' } ],
  exit: 'Define one invention and one person with two different relative pronouns.' },

{ unit: 8, codes: ['8.2a', '8.2b'],
  t: 'If you press this, it works', sub: 'Zero and first conditionals (8.2a) + conditionals with modals and imperatives (8.2b)',
  brief: ['Zero: if + present, present for things always true: If you **press** this, the light **comes** on.', 'First: if + present, will for real future possibilities.', 'Result clause can be a modal or imperative: If it **freezes**, **restart** it. If you **need** help, you **can** call me.'],
  goal: 'Students can explain how gadgets work and give tech advice.',
  idea: 'Gadget manuals are full of conditionals: always true, possible, and instructions.',
  map: [
    { c: '8.2a', g: 'zero + first', k: 'Always vs possible', t: 'present + present / present + will', ex: '{t:If} you {v:heat} water, it {v:boils}.' },
    { c: '8.2b', g: 'modals + imperatives', k: 'Advice', t: 'if + present, imperative / modal', ex: '{t:If} it {v:freezes}, {v:restart} it.' } ],
  glue: '{t:If} the battery {v:dies}, the phone {v:turns off}, so {t:if} you {v:go} hiking, {v:take} a power bank.',
  legend: { t: 'if' },
  blocks: [
    { type: 'machine', t: 'Three kinds of if', nav: 'If', lead: 'Always true, possible, advice.',
      btn: ['Possible future', 'Give advice'],
      cases: [
        { l: 'battery', st: ['{t:If} the battery {v:dies}, the phone {v:switches} off.', '{t:If} the battery {v:dies}, {s:you}’ll {v:lose} your photos.', '{t:If} the battery {v:dies}, {v:plug} it in.'], say: ['Zero: always true.', 'First: possible result.', 'Imperative result.'] },
        { l: 'help', st: ['{t:If} you {v:press} this, the screen {v:locks}.', '{t:If} you {v:press} this, you {h:will} {v:delete} it.', '{t:If} you {v:need} help, you {h:can} {v:call} me.'], say: ['Zero.', 'First.', 'Modal result: can.'] } ],
      rules: [{ k: 'No will after if', ex: '{t:If} it {v:rains}…', no: 'If it will rain' }, { k: 'unless = if not', ex: '{t:Unless} you charge it, it won’t work.' }],
      mnemo: 'Always → present + present. Maybe → present + will. Advice → present + do it!' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['If you heat ice, it ___ .', ['melts', 'will melt'], 0, 'Always true: zero.'], ['If it ___ , restart it.', ['freezes', 'will freeze'], 0, 'No will after if.'],
      ['If you need help, you ___ ask me.', ['can', 'will can'], 0, 'Modal result.'], ['If you drop it, it ___ break.', ['might', 'mights'], 0, 'Possible result.'] ] } ],
  pairs: [['{w:What} {v:happens} {t:if} you {v:leave} your phone in the sun?', 'It {v:overheats}. {t:If} that {v:happens}, {v:turn} it off.']],
  build: ['{t:If} you {v:heat} water, it {v:boils}.', '{t:If} it {v:freezes}, {v:restart} it.', '{t:If} you {v:need} help, you {h:can} {v:call} me.', '{t:If} the battery {v:dies}, you {h:will} {v:lose} the data.'],
  review: [{ c: 'F2 8.3', t: 'first conditional', ex: '{t:If} you {v:like} it, you’ll {v:love} this.', q: 'What will you do if you finish early today?' }],
  life: [{ t: 'Tech support', l: ['If the Wi-Fi stops, unplug the router for 10 seconds.'] }, { t: 'Gadget review', l: ['If you travel a lot, you should buy this charger.'] }],
  magic: [
    { t: 'User manual', m: 6, d: 'Groups write 4 instructions for an imaginary gadget with if + imperative / modal.' },
    { t: 'Science facts', m: 4, d: 'Students say zero conditional facts (If you mix red and blue…). Others check.' } ],
  exit: 'One zero conditional fact and one piece of tech advice with if.' },

/* ================= UNIT 9 ================= */
{ unit: 9, codes: ['9.1a', '9.1b'], heavy: true,
  t: 'If I were an artist…', sub: 'Second conditional (9.1a) + first vs second conditional (9.1b)',
  brief: ['If + past simple, would + verb for unreal or unlikely present / future situations.', 'First vs second shows how likely the speaker thinks it is: If I **get** the job (likely) / If I **got** the job (unlikely).', 'If I were you, I’d… = advice.'],
  goal: 'Students can discuss art and imagine alternatives, showing how likely things are.',
  idea: 'The same dream, two distances: close (first) or far (second).',
  map: [
    { k: 'Real', t: 'if + present, will', ex: '{t:If} I {v:have} time, I’ll {v:visit} the gallery.' },
    { k: 'Unreal', t: 'if + past, would', ex: '{t:If} I {v:had} talent, I’d {v:paint} murals.' } ],
  glue: '{t:If} the city {v:gave} artists more walls, there {h:would} {v:be} more murals — and {t:if} they {v:do}, I’ll {v:help}!',
  legend: { t: 'if' },
  blocks: [
    { type: 'machine', t: 'Close or far?', nav: 'Distance', lead: 'Same idea: likely, then unlikely.',
      btn: ['Make it unlikely', 'Advice'],
      cases: [
        { l: 'gallery', st: ['{t:If} I {v:have} time, I {h:will} {v:visit} the gallery.', '{t:If} I {v:had} time, I {h:would} {v:visit} more galleries.', '{t:If} I {v:were} you, I {h:would} {v:visit} the new one.'], say: ['Likely: first.', 'Unlikely: second.', 'Advice.'] },
        { l: 'art', st: ['{t:If} she {v:wins}, she {h:will} {v:sell} her paintings.', '{t:If} she {v:won}, she {h:would} {v:open} a studio.', 'She {h:might} {v:teach} {t:if} she {v:had} more time.'], say: ['Real chance.', 'Imaginary.', 'might / could also possible.'] } ],
      rules: [{ k: 'were for all persons', ex: 'If I / he / she {v:were}…' }, { k: 'No would in the if-clause', ex: '{t:If} I {v:had}…', no: 'If I would have…' }],
      mnemo: 'Close → present + will. Far → past + would.' },
    { type: 'pick', t: 'How likely?', nav: 'Game', items: [
      ['If I ___ a billionaire, I’d buy a museum.', ['were', 'am'], 0, 'Unreal.'], ['If it rains tomorrow, we ___ stay inside.', ['will', 'would'], 0, 'Real.'],
      ['What would you do if you ___ famous?', ['were', 'will be'], 0, 'Unreal.'], ['If I ___ you, I’d apply.', ['were', 'was being'], 0, 'If I were you.'] ] } ],
  pairs: [['{w:What} {h:would} {s:you} {v:paint} {t:if} {s:you} {v:were} an artist?', 'I’d {v:paint} the old city of Bukhara.']],
  build: ['{t:If} I {v:had} talent, I {h:would} {v:paint} murals.', '{t:If} I {v:have} time, I {h:will} {v:visit} the gallery.', '{t:If} I {v:were} you, I {h:would} {v:apply}.'],
  review: [{ c: 'F2 9.1', t: 'second conditional', ex: '{t:If} I {v:won}, I’d…', q: 'What would you do with a free year?' }],
  life: [{ t: 'Art debate', l: ['If museums were free, more young people would go.'] }, { t: 'Advice', l: ['If I were you, I’d take that art class.'] }],
  magic: [
    { t: 'Dream museum', m: 8, d: 'Groups design a museum: “If we had a museum, it would have…”. Present it.' },
    { t: 'Likely or not?', m: 4, d: 'Students say if-sentences about their own week; the class judges if they should be first or second.' } ],
  exit: 'One real plan (first) and one dream (second).' },

{ unit: 9, codes: ['9.2a', '9.2b'], heavy: true,
  t: 'She warned me not to go', sub: 'Reported speech (9.2a) + reporting verbs (9.2b)',
  brief: ['Backshift: present → past, will → would, can → could, past → past perfect. Pronouns and time words change.', 'Reporting verbs show purpose, each with its pattern: promise **to**, refuse **to**, warn sb **(not) to**, advise sb **to**, suggest **-ing**, admit **-ing**, explain **that**.', 'Choose the verb that tells the story, not just say.'],
  goal: 'Students can retell a story and what people said with precise reporting verbs.',
  idea: 'Say and tell report words. Reporting verbs report intentions.',
  map: [
    { c: '9.2a', g: 'reported speech', k: 'What she said', t: 'one step back', ex: 'She said she {h:would} {v:help}.' },
    { c: '9.2b', g: 'reporting verbs', k: 'What she meant', t: 'promise, warn, admit…', ex: 'She {v:promised} {f:to help}.' } ],
  glue: '“Don’t go in!” → She {v:warned} me {f:not to go} in, but I {v:refused} {f:to listen}.',
  legend: { f: 'pattern' },
  blocks: [
    { type: 'machine', t: 'Said → meant', nav: 'Reporting', lead: 'Direct speech, reported speech, then the precise verb.',
      btn: ['Report it', 'Use a better verb'],
      cases: [
        { l: 'promise', st: ['“I’ll call you tomorrow.”', 'He said he {h:would} {v:call} me the next day.', 'He {v:promised} {f:to call} me.'], say: ['Direct.', 'Backshift.', 'promise + to.'] },
        { l: 'warn', st: ['“Don’t touch the paint!”', 'She told us not to touch the paint.', 'She {v:warned} us {f:not to touch} the paint.'], say: ['Command.', 'tell + not to.', 'warn + object + not to.'] },
        { l: 'admit', st: ['“OK, I broke it.”', 'He said he {h:had} {v:broken} it.', 'He {v:admitted} {f:breaking} it.'], say: ['Direct.', 'Past → past perfect.', 'admit + -ing.'] },
        { l: 'suggest', st: ['“Let’s go to the museum.”', 'She said we should go to the museum.', 'She {v:suggested} {f:going} to the museum.'], say: ['Suggestion.', 'Reported.', 'suggest + -ing.'] } ],
      rules: [{ k: 'Patterns', ex: 'promise / refuse / offer + {f:to} · warn / advise / tell + sb + {f:(not) to} · suggest / admit / deny + {f:-ing}' }, { k: 'suggest: not + object + to', ex: 'She suggested {f:going}.', no: 'She suggested me to go.' }],
      mnemo: 'Report the words, or report the intention.' },
    { type: 'pick', t: 'Choose the pattern', nav: 'Game', items: [
      ['She promised ___ me.', ['to help', 'helping'], 0, 'promise + to.'], ['He admitted ___ the money.', ['taking', 'to take'], 0, 'admit + -ing.'],
      ['They warned us ___ swim there.', ['not to', 'to not'], 0, 'warn + not to.'], ['I suggested ___ a taxi.', ['taking', 'to take'], 0, 'suggest + -ing.'],
      ['“I am tired.” → She said she ___ tired.', ['was', 'is'], 0, 'Backshift.'] ] } ],
  pairs: [['{w:What} {h:did} your teacher {v:advise} you {f:to do}?', 'She {v:advised} me {f:to read} more in English.']],
  build: ['He {v:promised} {f:to call} me.', 'She {v:warned} us {f:not to touch} it.', 'He {v:admitted} {f:breaking} it.', 'She {v:suggested} {f:going} to the museum.'],
  review: [{ c: 'F2 12.1', t: 'reported speech', ex: 'She said she {h:was} tired.', q: 'What did your friend tell you yesterday?' }],
  life: [{ t: 'Retelling a film', l: ['The hero promised to come back.'] }, { t: 'At work', l: ['My manager suggested sending the report today.'] }],
  magic: [
    { t: 'Story retell', m: 8, d: 'Read a short dialogue story. Pairs retell it with 5 different reporting verbs.' },
    { t: 'Verb charades', m: 4, d: 'A student acts a line (“Please, please!” = beg). The class reports it with the verb.' } ],
  exit: 'Report something someone said to you this week with a precise reporting verb.' },

/* ================= UNIT 10 ================= */
{ unit: 10, codes: ['10.1a', '10.1b'], heavy: true,
  t: 'If I had known…', sub: 'Third conditional (10.1a) + would have / should have + past participle (10.1b)',
  brief: ['If + past perfect, would have + pp to imagine a different past: If I **had left** earlier, I **wouldn’t have missed** the bus.', 'should have + pp = regret or criticism: I **should have studied** more.', 'Contractions in speech: I’d have, wouldn’t have, should’ve.'],
  goal: 'Students can talk about past decisions, regrets and alternative outcomes.',
  idea: 'Rewind the film: change one past event and watch the ending change.',
  map: [
    { k: 'Different past', t: 'if + had done', ex: '{t:If} I {h:had} {v:left} earlier,' },
    { k: 'Different result', t: 'would have done', ex: 'I {h:wouldn’t have} {v:missed} the bus.' } ],
  glue: 'I {h:should have} {v:checked} the date. {t:If} I {h:had}, I {h:would have} {v:been} on time.',
  legend: { t: 'if' },
  blocks: [
    { type: 'machine', t: 'Rewind the film', nav: 'Rewind', lead: 'What happened → the regret → the different ending.',
      btn: ['Regret', 'Imagine'],
      cases: [
        { l: 'bus', st: ['I {v:left} late and {v:missed} the bus.', 'I {h:should have} {v:left} earlier.', '{t:If} I {h:had} {v:left} earlier, I {h:wouldn’t have} {v:missed} it.'], say: ['Real past.', 'should have + pp: regret.', 'Third conditional.'] },
        { l: 'exam', st: ['She {v:didn’t study} and {v:failed}.', 'She {h:should have} {v:studied}.', '{t:If} she {h:had} {v:studied}, she {h:would have} {v:passed}.'], say: ['Real past.', 'Criticism.', 'Imagined result.'] },
        { l: 'meet', st: ['I {v:went} to the party and {v:met} my wife.', 'I’m glad I {v:went}!', '{t:If} I {h:hadn’t} {v:gone}, I {h:would never have} {v:met} her.'], say: ['A lucky past.', 'No regret.', 'Negative condition.'] } ],
      rules: [{ k: 'No would have in the if-clause', ex: '{t:If} I {h:had} {v:known}…', no: 'If I would have known…' }, { k: 'should have + pp', ex: 'You {h:should have} {v:told} me!', no: 'You should told me.' }],
      mnemo: 'If + had done → would have done.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['If I ___ the truth, I would have helped.', ['had known', 'would know'], 0, 'if + past perfect.'], ['If you had asked, I ___ you.', ['would have helped', 'would help'], 0, 'would have + pp.'],
      ['I ___ that phone. It broke in a week.', ['shouldn’t have bought', 'shouldn’t buy'], 0, 'Regret.'], ['We would have won if Ali ___ .', ['had played', 'played'], 0, 'Past perfect.'] ] } ],
  pairs: [['{w:What}’s a decision you {h:should have} {v:made} differently?', 'I {h:should have} {v:started} English earlier. {t:If} I {h:had}, I’d {h:have} {v:passed} IELTS by now… well, almost!']],
  build: ['{t:If} I {h:had} {v:left} earlier, I {h:would have} {v:caught} the bus.', 'I {h:should have} {v:studied} more.', 'She {h:would have} {v:passed} {t:if} she {h:had} {v:studied}.'],
  review: [{ c: 'PT1 9.1', t: 'second conditional', ex: '{t:If} I {v:had} time, I’d…', q: 'What would you change about your city?' }],
  life: [{ t: 'Regrets', l: ['I should have saved more money.'] }, { t: 'Sliding doors', l: ['If I hadn’t missed that train, I wouldn’t have met my best friend.'] }],
  magic: [
    { t: 'Chain of consequences', m: 6, d: '“If I hadn’t woken up late…” Each student adds a link backwards or forwards.' },
    { t: 'Famous what-ifs', m: 6, d: 'Groups discuss history what-ifs: “If the internet hadn’t been invented…”.' } ],
  exit: 'One regret with should have and one third conditional about your life.' },

{ unit: 10, codes: ['10.2a', '10.2b'],
  t: 'I wish, I hope', sub: 'Hopes and wishes (10.2a) + from wishes to plans (10.2b)',
  brief: ['hope + present / will for things that are possible: I **hope** you **pass**.', 'wish + past simple = unreal present: I wish I **had** more time. wish + past perfect = past regret: I wish I **had studied**.', 'Then turn a wish into a to-do: I wish I were fitter → I’m going to walk to work.'],
  goal: 'Students can express hopes, wishes and regrets and turn them into plans.',
  idea: 'hope looks at a real future. wish looks at an unreal present or a past you can’t change.',
  map: [
    { k: 'hope', t: 'possible', ex: 'I {v:hope} it {v:snows} tomorrow.' },
    { k: 'wish + past', t: 'unreal now', ex: 'I {v:wish} I {h:had} more free time.' },
    { k: 'wish + past perfect', t: 'regret', ex: 'I {v:wish} I {h:had} {v:started} earlier.' } ],
  glue: 'I {v:wish} I {h:were} more organized, so I {v:hope} this new app {h:will} {v:help}.',
  blocks: [
    { type: 'machine', t: 'Hope → wish → regret', nav: 'Wish', lead: 'One topic, three positions.',
      btn: ['Unreal now', 'Regret'],
      cases: [
        { l: 'time', st: ['I {v:hope} I {h:’ll have} more time next month.', 'I {v:wish} I {h:had} more time now.', 'I {v:wish} I {h:hadn’t} {v:wasted} so much time.'], say: ['Possible: hope + will.', 'Unreal: wish + past.', 'Regret: wish + past perfect.'] },
        { l: 'organized', st: ['I {v:hope} I {v:get} organized.', 'I {v:wish} I {h:were} more organized.', 'I {v:wish} I {h:had} {v:made} a list.'], say: ['Possible.', 'wish + were.', 'Regret.'] } ],
      rules: [{ k: 'wish + were', ex: 'I wish I {h:were} taller.' }, { k: 'hope, not wish, for possible things', ex: 'I {v:hope} you {v:feel} better.', no: 'I wish you feel better.' }],
      mnemo: 'Possible → hope. Unreal → wish + one step back.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['I ___ you have a great trip!', ['hope', 'wish'], 0, 'Possible.'], ['I wish I ___ speak Japanese.', ['could', 'can'], 0, 'Unreal present: past form.'],
      ['I wish I ___ that message. It was a mistake.', ['hadn’t sent', 'didn’t send'], 0, 'Past regret.'], ['I wish I ___ rich.', ['were', 'am'], 0, 'wish + were.'] ] } ],
  pairs: [['{w:What} {h:do} {s:you} {v:wish} you {h:could} {v:change}?', 'I {v:wish} I {h:had} more confidence when I speak.']],
  build: ['I {v:wish} I {h:had} more time.', 'I {v:hope} it {v:snows} tomorrow.', 'I {v:wish} I {h:had} {v:started} earlier.', 'I {v:wish} I {h:were} more organized.'],
  review: [{ c: 'PT1 10.1', t: 'third conditional', ex: 'If I had known…', q: 'What would you have done differently last year?' }],
  life: [{ t: 'Birthday wishes', l: ['I hope all your wishes come true.'] }, { t: 'Regrets', l: ['I wish I had listened to my parents.'] }],
  magic: [
    { t: 'Wish list → plan', m: 8, d: 'Students write 3 wishes, then turn each into one concrete action for this month.' },
    { t: 'Genie', m: 5, d: 'A genie grants 3 wishes. Students make wishes; the genie (teacher) finds a funny problem with each.' } ],
  exit: 'One hope, one wish about now, and one regret.' },
]);
