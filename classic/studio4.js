// Grammar Studio pages for Pre-TOEFL 2 (American Language Hub 4). Engine and markup: studio.js.
// Each 4-page book lesson (x.1a + x.1b, x.2a + x.2b) is one Studio page.
studioAdd('4', [
/* ================= UNIT 1 ================= */
{ unit: 1, codes: ['1.1a', '1.1b'],
  t: 'Could you tell me who you are?', sub: 'Question forms review (1.1a) + indirect and negative questions (1.1b)',
  brief: ['All direct question types, accurately: auxiliary + subject, subject questions, prepositions at the end.', 'Indirect questions are polite and use **statement order**: Could you tell me where **the station is**? (not where is the station). Yes / no → if / whether.', 'Negative questions show surprise or ask for agreement: **Don’t you** like it? **Isn’t it** amazing?'],
  goal: 'Students can ask polite, natural questions in interviews and conversations about personality.',
  idea: 'Wrap a question in a polite opener, and the inside goes back to statement order.',
  map: [
    { c: '1.1a', g: 'direct questions', k: 'Direct', t: 'helper before subject', ex: '{w:What} {h:do} {s:you} {v:value} most?' },
    { c: '1.1b', g: 'indirect + negative', k: 'Polite / surprised', t: 'statement order inside', ex: 'Could you tell me {w:what} {s:you} {v:value} most?' } ],
  glue: '{h:Don’t} {s:you} {v:think} introverts are underrated? · I wonder {w:why} {s:people} {v:assume} they’re shy.',
  blocks: [
    { type: 'machine', t: 'Wrap it politely', nav: 'Indirect', lead: 'Direct → polite → the order inside goes back to normal.',
      btn: ['Make it indirect', 'Yes/no version'],
      cases: [
        { l: 'where', st: ['{w:Where} {h:is} {s:the station}?', 'Could you tell me {w:where} {s:the station} {h:is}?', 'Do you know {w:if} {s:there} {h:is} a station near here?'], say: ['Direct: is before the subject.', 'Indirect: statement order.', 'Yes/no → if / whether.'] },
        { l: 'did', st: ['{w:Why} {h:did} {s:you} {v:choose} this job?', 'I wonder {w:why} {s:you} {v:chose} this job.', 'Can I ask {w:whether} {s:you} {v:enjoy} it?'], say: ['did + base verb.', 'No did: chose.', 'whether = if.'] },
        { l: 'negative', st: ['{h:Do} {s:you} {v:like} parties?', '{h:Don’t} {s:you} {v:like} parties?', '{h:Isn’t} {s:it} a great party?'], say: ['Neutral.', 'Surprise: I thought you did!', 'Asking for agreement.'] } ],
      rules: [{ k: 'No do / did inside', ex: 'Do you know what {s:she} {v:does}?', no: 'Do you know what does she do?' }, { k: 'Answering negative questions', ex: '“Don’t you like it?” — “Yes, I do.” (= I like it)' }],
      mnemo: 'Polite opener → statement order.' },
    { type: 'pick', t: 'Choose the question', nav: 'Game', items: [
      ['Could you tell me where ___ ?', ['the bank is', 'is the bank'], 0, 'Statement order.'], ['Do you know ___ she’s coming?', ['if', 'does'], 0, 'Yes/no → if.'],
      ['I wonder what ___ .', ['he wants', 'does he want'], 0, 'No auxiliary.'], ['___ you tired? You worked all night!', ['Aren’t', 'Are not'], 0, 'Negative question: surprise.'],
      ['Who ___ the meeting?', ['organized', 'did organize'], 0, 'Subject question.'] ] } ],
  pairs: [['Do you mind if I ask {w:what} {s:you} {v:do}?', 'Not at all. I’m an architect.'], ['{h:Isn’t} {s:it} hard to work with friends?', 'Actually, no!']],
  build: ['Could you tell me {w:where} {s:the station} {h:is}?', 'I wonder {w:why} {s:you} {v:chose} it.', '{h:Don’t} {s:you} {v:like} parties?', 'Do you know {w:if} {s:she} {v:is} coming?'],
  review: [{ c: 'PT1 1.2', t: 'subject / object questions', ex: '{w:Who} {v:taught} you?', q: 'Who influenced you most?' }],
  life: [{ t: 'Job interview', l: ['Could you tell me what the salary is?'] }, { t: 'Small talk', l: ['Isn’t this weather crazy?'] }],
  magic: [
    { t: 'Politeness upgrade', m: 5, d: 'Give rude direct questions (“How old are you?”). Teams upgrade them into polite indirect ones.' },
    { t: 'Personality interview', m: 8, d: 'Pairs interview each other with 3 indirect and 2 negative questions, then introduce their partner.' } ],
  exit: 'Ask your partner one indirect question and one negative question.' },

{ unit: 1, codes: ['1.2a', '1.2b'], heavy: true,
  t: 'Who we are', sub: 'Tense review (1.2a) + past and perfect forms in a biography (1.2b)',
  brief: ['Choose the tense by time and meaning: simple / progressive / perfect × present / past.', 'In biographies: simple past for events, past progressive for background, past perfect for earlier events, present perfect for effects until now.', 'Most common slip at this level: present perfect with a finished time (“I have met her in 2019”).'],
  goal: 'Students can tell the story of someone who influenced them, with accurate tenses.',
  idea: 'A life story uses every tense: each one answers a different “when?”.',
  map: [
    { k: 'Then', t: 'past simple / progressive / perfect', ex: 'She {h:was} {v:teaching} in Fergana when I {v:met} her.' },
    { k: 'Until now', t: 'present perfect', ex: 'She {h:has} {v:influenced} me ever since.' } ],
  glue: 'My grandfather {h:had} {v:worked} in Moscow before he {v:moved} back, and he {h:has} {v:told} that story a hundred times.',
  blocks: [
    { type: 'machine', t: 'Layers of a life', nav: 'Tenses', lead: 'Add the layers one by one.',
      btn: ['Add background', 'Add the effect now'],
      cases: [
        { l: 'teacher', st: ['I {v:met} Ms Karimova {t:in 2015}.', 'She {h:was} {v:teaching} English at my school and she {h:had} just {v:returned} from the US.', 'She {h:has} {v:inspired} me ever since.'], say: ['Event.', 'Background + earlier event.', 'Effect until now.'] },
        { l: 'grandma', st: ['My grandma {v:grew up} in Khiva.', 'While she {h:was} {v:studying}, she {h:had} already {v:started} sewing.', 'She {h:has} {v:made} hundreds of suzanis.'], say: ['Event.', 'Background + earlier.', 'Result until now.'] } ],
      rules: [{ k: 'Finished time → past', ex: 'I {v:met} her {t:in 2019}.', no: 'I have met her in 2019.' }, { k: 'Stative verbs avoid progressive', ex: 'I’ve {v:known} her for years.' }],
      mnemo: 'Ask “when?” first, then choose the tense.' },
    { type: 'pick', t: 'Choose the tense', nav: 'Game', items: [
      ['I ___ him in 2019.', ['met', 'have met'], 0, 'Finished time.'], ['She ___ in a bank when she decided to quit.', ['was working', 'has worked'], 0, 'Background.'],
      ['By then, he ___ three novels.', ['had written', 'has written'], 0, 'Earlier than a past time.'], ['I ___ her for ten years.', ['’ve known', '’m knowing'], 0, 'Until now, stative.'],
      ['Since that day, I ___ every morning.', ['’ve run', 'ran'], 0, 'Since → present perfect.'] ] } ],
  pairs: [['{w:Who} {h:has} {v:influenced} you most?', 'My uncle. He {h:had} {v:travelled} all over the world before I {h:was} {v:born}.']],
  build: ['I {v:met} her {t:in 2015}.', 'She {h:was} {v:teaching} English.', 'She {h:had} just {v:returned} from the US.', 'She {h:has} {v:inspired} me ever since.'],
  review: [{ c: 'PT1 3.1', t: 'narrative tenses', ex: 'The plane {h:had} {v:left}.', q: 'Tell me about a trip that went wrong.' }],
  life: [{ t: 'Speech for a teacher', l: ['When I first met you, I had never spoken English aloud.'] }, { t: 'Biography', l: ['She has won three awards since she moved to Tashkent.'] }],
  magic: [
    { t: 'Biography in 60 seconds', m: 8, d: 'Students tell a 60-second biography of a person who influenced them, using 4 tenses. The class counts them.' },
    { t: 'Tense detective', m: 5, d: 'Give a short bio with 5 wrong tenses. Teams find and fix them.' } ],
  exit: 'Tell your partner about someone who influenced you in 3 sentences with 3 different tenses.' },

/* ================= UNIT 2 ================= */
{ unit: 2, codes: ['2.1a', '2.1b'],
  t: 'I’ve been living, I’ve lived', sub: 'Present perfect simple vs progressive (2.1a) + for, since, how long (2.1b)',
  brief: ['Simple: results and completed amounts (I’ve **written** 3 chapters). Progressive: the activity and its duration (I’ve **been writing** all morning).', 'for + a period, since + a point, How long…? asks about duration.', 'Both forms are possible with for / since; the progressive stresses the activity.'],
  goal: 'Students can talk about a full life: achievements and ongoing activities.',
  idea: 'Count the trophies (simple) or film the training (progressive).',
  map: [
    { k: 'Activity', g: 'have been + -ing', t: 'how long', ex: 'She’s {h:been} {v:volunteering} {p:since 2018}.' },
    { k: 'Result', g: 'have + pp', t: 'how many / done', ex: 'She’s {v:helped} {n:over 200 families}.' } ],
  glue: '{w:How long} {h:have} {s:you} {h:been} {v:running} marathons, and {w:how many} {h:have} {s:you} {v:finished}?',
  legend: { p: 'how long', n: 'how many' },
  blocks: [
    { type: 'machine', t: 'Film or count', nav: 'Simple vs progressive', lead: 'Activity → result → question.',
      btn: ['Count the result', 'Ask how long'],
      cases: [
        { l: 'volunteer', st: ['She’s {h:been} {v:volunteering} {p:since 2018}.', 'She’s {v:helped} {n:over 200 families}.', '{w:How long} {h:has} she {h:been} {v:volunteering}?'], say: ['Activity + since.', 'Result + number.', 'How long + progressive.'] },
        { l: 'write', st: ['I’ve {h:been} {v:writing} {p:all morning}.', 'I’ve {v:written} {n:three emails}.', 'I’ve {v:finished}!'], say: ['Activity.', 'Count.', 'Completed.'] } ],
      rules: [{ k: 'Number → simple', ex: 'I’ve {v:visited} {n:12 countries}.', no: 'I’ve been visiting 12 countries.' }, { k: 'since + point · for + period', ex: '{p:since Monday} · {p:for three days}' }] },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['I’ve ___ this book for weeks and I’m still on page 50.', ['been reading', 'read'], 0, 'Unfinished activity.'], ['She’s ___ five marathons.', ['run', 'been running'], 0, 'A number.'],
      ['We’ve lived here ___ 2015.', ['since', 'for'], 0, 'A point.'], ['How long ___ you been waiting?', ['have', 'did'], 0, 'Present perfect progressive.'] ] } ],
  pairs: [['{w:How long} {h:have} {s:you} {h:been} {v:learning} English?', '{p:For about eight years}, and I’ve {v:read} {n:maybe 30 books} in English.']],
  build: ['She has {h:been} {v:volunteering} {p:since 2018}.', 'She has {v:helped} {n:over 200 families}.', 'I have {h:been} {v:writing} {p:all morning}.', '{w:How long} {h:have} {s:you} {h:been} {v:waiting}?'],
  review: [{ c: 'PT1 6.2', t: 'present perfect progressive', ex: 'I’ve {h:been} {v:painting}.', q: 'What have you been doing lately?' }],
  life: [{ t: 'CV / interview', l: ['I’ve been working in marketing for six years and I’ve led four campaigns.'] }],
  magic: [
    { t: 'Life stats', m: 6, d: 'Students share 3 “how long” and 3 “how many” facts about themselves. The class picks the most impressive.' },
    { t: 'Evidence', m: 4, d: 'Describe a person’s state (paint on clothes, tired). Students explain with the progressive.' } ],
  exit: 'One sentence about an activity (how long) and one about a result (how many).' },

{ unit: 2, codes: ['2.2a', '2.2b'], heavy: true,
  t: 'I’m used to it now', sub: 'used to, would, get used to, be used to (2.2a) + practice about technology (2.2b)',
  brief: ['used to / would + verb = past habits no longer true.', '**be used to** + -ing / noun = it’s normal for me now. **get used to** + -ing / noun = it’s becoming normal (the process).', 'The trap: “I’m used to wake up early” → I’m used to **waking** up early.'],
  goal: 'Students can talk about adapting to change: a new city, job or technology.',
  idea: 'Three stages: how it used to be → getting used to it → being used to it.',
  map: [
    { k: 'Past habit', t: 'used to + verb', ex: 'I {h:used to} {v:write} letters.' },
    { k: 'Process', t: 'get used to + -ing', ex: 'I’m {h:getting used to} {f:working} from home.' },
    { k: 'Normal now', t: 'be used to + -ing', ex: 'Now I’m {h:used to} {f:texting} all day.' } ],
  glue: 'I {h:used to} {v:hate} video calls, but I {h:got used to} {f:having} them, and now I’m {h:used to} {f:it}.',
  legend: { f: '-ing / noun' },
  blocks: [
    { type: 'machine', t: 'Three stages of change', nav: 'Stages', lead: 'Before, getting there, normal now.',
      btn: ['The process', 'Normal now'],
      cases: [
        { l: 'city', st: ['I {h:used to} {v:live} in a village.', 'It took months to {h:get used to} {f:the noise}.', 'Now I’m {h:used to} {f:living} in a big city.'], say: ['Past state.', 'get used to + noun.', 'be used to + -ing.'] },
        { l: 'phone', st: ['We {h:would} {v:call} friends on the landline.', 'We’ve {h:got used to} {f:sending} voice notes.', 'Kids today {h:are used to} {f:being} online.'], say: ['Repeated past action.', 'The process (present perfect).', 'Normal now.'] } ],
      rules: [{ k: 'be / get used to + -ing', ex: 'I’m used to {f:getting} up early.', no: 'I’m used to get up early.' }, { k: 'used to (past) has no be', ex: 'I {h:used to} {v:smoke}.', no: 'I was used to smoke.' }],
      mnemo: 'used to + verb = the past. be / get used to + -ing = now.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['I’m used to ___ at night.', ['working', 'work'], 0, 'be used to + -ing.'], ['When I was a kid, I ___ play outside all day.', ['used to', 'was used to'], 0, 'Past habit.'],
      ['It’s hard to get used to ___ on the left.', ['driving', 'drive'], 0, 'get used to + -ing.'], ['She’s finally ___ the new system.', ['got used to', 'used to'], 0, 'The process completed.'] ] } ],
  pairs: [['{w:What}’s something you {h:had to} {v:get used to}?', '{f:Waking} up at 6 for work. Now I’m totally {h:used to} {f:it}.']],
  build: ['I {h:used to} {v:write} letters.', 'I am {h:getting used to} {f:working} from home.', 'Now I am {h:used to} {f:texting}.', 'Kids {h:are used to} {f:being} online.'],
  review: [{ c: 'PT1 5.1', t: 'used to and would', ex: 'We {h:would} {v:have} lunch together.', q: 'What did you use to do on Sundays?' }],
  life: [{ t: 'Moving abroad', l: ['I’m still getting used to the food.'] }, { t: 'New job', l: ['I’m not used to working in an open office.'] }],
  magic: [
    { t: 'Then–process–now', m: 6, d: 'Students pick a change in their life and tell it in three stages.' },
    { t: 'Culture shock', m: 6, d: 'Groups list what a foreigner in Uzbekistan must get used to (greetings, tea, traffic) and present.' } ],
  exit: 'Tell your partner one thing you used to do and one thing you’re used to now.' },

/* ================= UNIT 3 ================= */
{ unit: 3, codes: ['3.1a', '3.1b'], heavy: true,
  t: 'They had been walking for days', sub: 'Narrative tenses (3.1a) + past perfect progressive (3.1b)',
  brief: ['Full range for dramatic stories: simple past (events), past progressive (background), past perfect (earlier), past perfect progressive (an earlier activity with duration).', 'had been + -ing often explains a past result: They were exhausted because they **had been walking** for days.', 'Stative verbs stay simple: had known, not had been knowing.'],
  goal: 'Students can tell a dramatic survival story with all narrative tenses.',
  idea: 'The past perfect progressive is the long road behind a past moment.',
  map: [
    { k: 'The moment', t: 'simple past', ex: 'A helicopter {v:found} them.' },
    { k: 'The long road before', t: 'had been + -ing', ex: 'They {h:had been} {v:walking} {p:for three days}.' } ],
  glue: 'When rescuers {v:arrived}, she {h:had been} {v:waiting} {p:for 40 hours} and {h:had} {v:run} out of water.',
  legend: { p: 'duration' },
  blocks: [
    { type: 'machine', t: 'The road behind the moment', nav: 'Layers', lead: 'Event → earlier activity → result.',
      btn: ['What had been happening?', 'Add the result'],
      cases: [
        { l: 'rescue', st: ['A helicopter {v:found} them.', 'They {h:had been} {v:walking} {p:for three days}.', 'They {v:were} exhausted because they {h:had been} {v:walking} so long.'], say: ['The moment.', 'Earlier activity with duration.', 'It explains the result.'] },
        { l: 'storm', st: ['The storm {v:hit} at midnight.', 'We {h:had been} {v:sailing} {p:since dawn}.', 'We {h:hadn’t} {v:seen} land for hours.'], say: ['Event.', 'had been -ing.', 'Past perfect simple for completed / none.'] } ],
      rules: [{ k: 'Activity → progressive · completed → simple', ex: 'She {h:had been} {v:climbing} for hours. She {h:had} {v:climbed} 3 peaks.' }, { k: 'Stative stays simple', ex: 'They {h:had} {v:known} the risk.', no: 'had been knowing' }],
      mnemo: 'How long before? → had been -ing.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['His eyes were red because he ___ .', ['had been crying', 'cried'], 0, 'Earlier activity explains the result.'], ['By the time help came, they ___ all the food.', ['had eaten', 'had been eating'], 0, 'Completed: simple.'],
      ['We ___ for two hours when the bus finally arrived.', ['had been waiting', 'were waiting'], 0, 'Duration before a moment.'], ['She ___ him for years.', ['had known', 'had been knowing'], 0, 'Stative.'] ] } ],
  pairs: [['{w:Why} {h:were} you so tired?', 'I {h:had been} {v:driving} {p:all night}.']],
  build: ['They {h:had been} {v:walking} {p:for three days}.', 'A helicopter {v:found} them.', 'We {h:had been} {v:sailing} {p:since dawn}.', 'She {h:had} {v:run} out of water.'],
  review: [{ c: 'PT1 3.1', t: 'past perfect', ex: 'The plane {h:had} {v:left}.', q: 'Had you ever been abroad before you were 18?' }],
  life: [{ t: 'News report', l: ['The climbers had been missing for two days.'] }, { t: 'Excuses', l: ['Sorry, I’d been working all night.'] }],
  magic: [
    { t: 'Survival story', m: 8, d: 'Groups tell a survival story from 4 picture prompts using all narrative tenses; the class scores tense variety.' },
    { t: 'Explain the scene', m: 4, d: 'Show a result picture (wet, muddy hikers). Students explain with had been -ing.' } ],
  exit: 'Explain a past result with had been -ing.' },

{ unit: 3, codes: ['3.2a', '3.2b'],
  t: 'Unless, as long as, in case', sub: 'Alternatives to if (3.2a) + advice about fears (3.2b)',
  brief: ['unless = if not. as long as / provided (that) = only if. in case = because it might happen. otherwise = if not, then…', 'Present tense after all of them for the future: Take a torch **in case** it **gets** dark.', '“in case” ≠ “if”: in case = do it now as a precaution.'],
  goal: 'Students can give precise safety advice and talk about fears.',
  idea: 'If is a plain key. These are special keys, each opening one kind of door.',
  map: [{ k: 'Special keys', t: 'unless · as long as · in case · otherwise', ex: 'You’ll be fine {f:as long as} you {v:stay} calm.' }],
  glue: 'Take water {f:in case} you {v:get} lost, and don’t go {f:unless} someone {v:knows} your route.',
  legend: { f: 'linker' },
  blocks: [
    { type: 'machine', t: 'Change the key', nav: 'Keys', lead: 'Same situation, different keys.',
      btn: ['Use unless', 'Use in case'],
      cases: [
        { l: 'hike', st: ['{f:If} you {h:don’t} {v:take} a map, you’ll get lost.', '{f:Unless} you {v:take} a map, you’ll get lost.', 'Take a map {f:in case} the signal {v:dies}.'], say: ['if not.', 'unless = if not (positive verb).', 'in case = a precaution.'] },
        { l: 'swim', st: ['You can swim {f:if} the guard {h:is} there.', 'You can swim {f:as long as} the guard {h:is} there.', 'Stay close, {f:otherwise} the guard {h:can’t} {v:see} you.'], say: ['if.', 'as long as = only if.', 'otherwise = if not.'] } ],
      rules: [{ k: 'unless + positive verb', ex: '{f:Unless} you {v:hurry}…', no: 'Unless you don’t hurry' }, { k: 'Present after in case for the future', ex: '{f:in case} it {v:rains}', no: 'in case it will rain' }],
      mnemo: 'unless = if not · as long as = only if · in case = just in case it happens.' },
    { type: 'pick', t: 'Choose the key', nav: 'Game', items: [
      ['Take an umbrella ___ it rains.', ['in case', 'unless'], 0, 'A precaution.'], ['You won’t pass ___ you study.', ['unless', 'in case'], 0, 'If not.'],
      ['You can borrow my car ___ you bring it back tonight.', ['as long as', 'unless'], 0, 'Only if.'], ['Hurry, ___ we’ll miss the start.', ['otherwise', 'in case'], 0, 'If not, then….'],
      ['Don’t call me unless it ___ urgent.', ['is', 'isn’t'], 0, 'unless + positive.'] ] } ],
  pairs: [['{w:What} {h:should} I {v:take} to the mountains?', 'Warm clothes {f:in case} it {v:gets} cold, and don’t go {f:unless} the weather {h:is} good.']],
  build: ['Take water {f:in case} you {v:get} lost.', '{f:Unless} you {v:hurry}, you will be late.', 'You will be fine {f:as long as} you {v:stay} calm.', 'Hurry, {f:otherwise} we will miss it.'],
  review: [{ c: 'PT1 8.2', t: 'zero and first conditionals', ex: 'If it freezes, restart it.', q: 'What do you do if you can’t sleep?' }],
  life: [{ t: 'Safety briefing', l: ['Don’t leave the trail unless your guide tells you to.'] }, { t: 'Fear of flying', l: ['You’ll be OK as long as you breathe slowly.'] }],
  magic: [
    { t: 'Fear coach', m: 6, d: 'Students share a fear (spiders, flying). Partners coach them with the four keys.' },
    { t: 'Rules for a trip', m: 6, d: 'Groups write 5 rules for a school trip using unless / as long as / in case.' } ],
  exit: 'One piece of advice with in case and one with unless.' },

/* ================= UNIT 4 ================= */
{ unit: 4, codes: ['4.1a', '4.1b'],
  t: 'I’m about to start', sub: 'Future forms review (4.1a) + be about to, be due to, be likely to (4.1b)',
  brief: ['Review: will, going to, present progressive, simple present for timetables.', 'be about to + verb = very soon. be due to = expected / scheduled (formal). be likely / unlikely to = probability.', 'Great for work: The report **is due to** be published on Monday.'],
  goal: 'Students can talk precisely about their future at work and in life.',
  idea: 'More precise futures: how soon, how official, how likely.',
  map: [
    { k: 'How soon?', t: 'be about to', ex: 'I’m {h:about to} {v:start} a new job.' },
    { k: 'How official?', t: 'be due to', ex: 'The new metro line {h:is due to} {v:open} in May.' },
    { k: 'How likely?', t: 'be (un)likely to', ex: 'Prices {h:are likely to} {v:rise}.' } ],
  glue: 'The flight {h:is due to} {v:leave} at 9, but it’s {h:likely to} {v:be} late, and we’re {h:about to} {v:board}.',
  blocks: [
    { type: 'machine', t: 'Sharpen the future', nav: 'Precise', lead: 'A plain future, then a precise one.',
      btn: ['More precise'],
      cases: [
        { l: 'soon', st: ['The film {h:will} {v:start} soon.', 'The film {h:is about to} {v:start}.'], say: ['Vague.', 'In a moment.'] },
        { l: 'official', st: ['The president {h:is going to} {v:visit} Andijan.', 'The president {h:is due to} {v:visit} Andijan on Friday.'], say: ['Plan.', 'Scheduled / official.'] },
        { l: 'likely', st: ['I think it {h:will} {v:rain}.', 'It {h:is likely to} {v:rain} this afternoon.'], say: ['Opinion.', 'Probability.'] } ],
      rules: [{ k: 'about to + base verb', ex: 'I’m {h:about to} {v:leave}.', no: 'I’m about leaving.' }, { k: 'likely: adjective', ex: 'He’s {h:unlikely to} {v:win}.', no: 'He unlikely wins.' }],
      mnemo: 'Soon → about to. Official → due to. Probable → likely to.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['Quick! The train is ___ leave.', ['about to', 'due'], 0, 'Very soon.'], ['The report is ___ be published next week.', ['due to', 'about'], 0, 'Scheduled.'],
      ['It’s ___ to snow. The sky is clear.', ['unlikely', 'about'], 0, 'Probability.'], ['The class ___ at 6 every Tuesday.', ['starts', 'is about to start'], 0, 'Timetable.'] ] } ],
  pairs: [['{w:What} {h:are} you {h:about to} {v:do} in your career?', 'I’m {h:about to} {v:apply} for a master’s. Results {h:are due to} {v:come} out in June.']],
  build: ['I am {h:about to} {v:start} a new job.', 'The metro {h:is due to} {v:open} in May.', 'Prices {h:are likely to} {v:rise}.', 'He is {h:unlikely to} {v:win}.'],
  review: [{ c: 'PT1 4.1', t: 'future forms', ex: 'I’m {v:meeting} him at 7.', q: 'What are you doing this weekend?' }],
  life: [{ t: 'Announcements', l: ['Flight HY 101 is due to depart at 9:40.'] }, { t: 'Work update', l: ['We’re about to launch the new website.'] }],
  magic: [
    { t: 'News anchor', m: 6, d: 'Students read invented headlines using due to / likely to / about to.' },
    { t: 'My next 5 years', m: 6, d: 'Pairs share 5 future facts with 5 different forms.' } ],
  exit: 'Say one thing you’re about to do, one scheduled event, and one likely change.' },

{ unit: 4, codes: ['4.2a', '4.2b'], heavy: true,
  t: 'By 2050, we will have…', sub: 'Future progressive, future perfect and future perfect progressive (4.2a) + debating the future (4.2b)',
  brief: ['will be + -ing = in progress at a future time: This time next year I’**ll be studying** in Seoul.', 'will have + pp = completed before a future time: By 2030 we’**ll have built** the new line.', 'will have been + -ing = duration up to a future time: By June I’**ll have been working** here for 5 years.'],
  goal: 'Students can describe and debate what life will be like in the future.',
  idea: 'Stand at a point in the future and look around: in progress, already done, or how long.',
  map: [
    { k: 'In progress then', t: 'will be + -ing', ex: 'In 2040 we {h:’ll be} {v:using} flying taxis.' },
    { k: 'Done by then', t: 'will have + pp', ex: 'By 2040 cities {h:will have} {v:banned} petrol cars.' },
    { k: 'How long by then', t: 'will have been + -ing', ex: 'By June I {h:’ll have been} {v:working} here {p:for 5 years}.' } ],
  glue: 'By the time my kids {v:grow} up, cars {h:will have} {v:become} electric and people {h:will be} {v:working} from anywhere.',
  blocks: [
    { type: 'machine', t: 'Stand in the future', nav: 'Future time', lead: 'Pick a moment in the future and look around.',
      btn: ['Done by then', 'How long by then'],
      cases: [
        { l: 'career', st: ['This time next year I {h:’ll be} {v:studying} in Seoul.', 'By then I {h:’ll have} {v:passed} TOPIK.', 'By June I {h:’ll have been} {v:learning} Korean {p:for three years}.'], say: ['In progress.', 'Completed before.', 'Duration until then.'] },
        { l: 'city', st: ['In 2040 people {h:will be} {v:riding} electric buses.', 'By 2040 the city {h:will have} {v:planted} a million trees.', 'By 2040 the metro {h:will have been} {v:running} {p:for 63 years}.'], say: ['In progress then.', 'Done by then.', 'How long by then.'] } ],
      rules: [{ k: 'by + future time → future perfect', ex: '{t:By Friday} I {h:’ll have} {v:finished}.', no: 'By Friday I will finish (less precise).' }, { k: 'Present after when / by the time', ex: 'By the time you {v:arrive}…', no: 'By the time you will arrive' }],
      mnemo: 'At then → will be -ing. Before then → will have done.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['Don’t call at 8 — I ___ dinner.', ['’ll be having', '’ll have had'], 0, 'In progress then.'], ['By 2030 we ___ the project.', ['will have finished', 'will be finishing'], 0, 'Completed before.'],
      ['By May she ___ here for ten years.', ['will have been working', 'will work'], 0, 'Duration.'], ['By the time you ___ , we’ll have left.', ['arrive', 'will arrive'], 0, 'Present after by the time.'] ] } ],
  pairs: [['{w:What} {h:will} you {h:be} {v:doing} in ten years?', 'I {h:’ll be} {v:running} my own company, and I {h:’ll have} {v:paid} off my loan.']],
  build: ['I {h:will be} {v:studying} in Seoul.', 'By then I {h:will have} {v:passed} the exam.', 'Cities {h:will have} {v:banned} petrol cars.', 'I {h:will have been} {v:working} here {p:for 5 years}.'],
  review: [{ c: 'PT2 4.1', t: 'future forms', ex: 'It’s {h:likely to} {v:rise}.', q: 'What’s likely to change in your city?' }],
  life: [{ t: 'Transport debate', l: ['By 2035 the city will have built two new metro lines.'] }, { t: 'Career talk', l: ['This time next year I’ll be working in Dubai.'] }],
  magic: [
    { t: 'Time capsule', m: 8, d: 'Students write a letter to themselves to open in 10 years with all three forms, then read one line aloud.' },
    { t: 'Future debate', m: 10, d: 'Teams debate a proposal (car-free city centre) predicting what will have happened by 2035.' } ],
  exit: 'One sentence each: will be -ing, will have done, will have been -ing.' },

/* ================= UNIT 5 ================= */
{ unit: 5, codes: ['5.1a', '5.1b'], heavy: true,
  t: 'It’s being done, I had it done', sub: 'The passive in all tenses (5.1a) + causative have and get (5.1b)',
  brief: ['Passive in every tense: is being built, has been destroyed, will be replaced, had been warned.', 'Causative: have / get + object + pp = someone else does it for you: I **had my car repaired**. get is more informal.', 'Don’t confuse: I repaired my car (myself) / I had my car repaired (a mechanic did).'],
  goal: 'Students can summarise environmental changes and talk about services.',
  idea: 'Passive: the thing is the star. Causative: you are the boss, someone else does the work.',
  map: [
    { c: '5.1a', g: 'passive', k: 'Things change', t: 'be (any tense) + pp', ex: 'The forest {h:is being} {v:cut} down.' },
    { c: '5.1b', g: 'causative', k: 'Someone does it for me', t: 'have / get + object + pp', ex: 'We {h:had} {n:solar panels} {v:installed}.' } ],
  glue: 'Old buildings {h:are being} {v:replaced}, so we {h:had} {n:our flat} {v:insulated} last year.',
  legend: { n: 'object' },
  blocks: [
    { type: 'machine', t: 'Passive through time', nav: 'Passive', lead: 'One process, many tenses.',
      btn: ['Now', 'Up to now'],
      cases: [
        { l: 'lake', st: ['The lake {h:was} {v:polluted} by factories.', 'It {h:is being} {v:cleaned} right now.', 'Thousands of fish {h:have been} {v:returned} to it.'], say: ['Past passive.', 'Progressive passive: is being + pp.', 'Perfect passive.'] },
        { l: 'trees', st: ['Trees {h:are} {v:planted} every spring.', 'New parks {h:will be} {v:opened} next year.', 'The area {h:had been} {v:destroyed} before the project.'], say: ['Present.', 'Future.', 'Past perfect.'] } ] },
    { type: 'machine', t: 'Be the boss', nav: 'Causative', lead: 'I did it → someone did it for me.',
      btn: ['Someone else did it', 'Informal'],
      cases: [
        { l: 'car', st: ['I {v:repaired} {n:my car}.', 'I {h:had} {n:my car} {v:repaired}.', 'I {h:got} {n:my car} {v:repaired}.'], say: ['I did it.', 'A mechanic did it.', 'get = informal.'] },
        { l: 'hair', st: ['She {v:cut} {n:her hair}.', 'She {h:had} {n:her hair} {v:cut}.', 'She’s {h:getting} {n:her hair} {v:done} tomorrow.'], say: ['Herself.', 'At the salon.', 'Future arrangement.'] } ],
      rules: [{ k: 'have + object + pp', ex: 'I {h:had} {n:it} {v:fixed}.', no: 'I had fixed it (= I did it).' }, { k: 'being for passive progressive', ex: 'It {h:is being} {v:built}.', no: 'It is building.' }],
      mnemo: 'Passive = thing first. Causative = I + have + thing + pp.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['The bridge ___ at the moment.', ['is being repaired', 'is repairing'], 0, 'Progressive passive.'], ['I ___ my phone screen replaced yesterday.', ['had', 'have'], 0, 'Causative past.'],
      ['Many species ___ since 1900.', ['have been lost', 'have lost'], 0, 'Perfect passive.'], ['We’re getting the house ___ .', ['painted', 'paint'], 0, 'get + object + pp.'] ] } ],
  pairs: [['{w:When} did you last {h:have} {n:your eyes} {v:tested}?', 'Last year. I {h:had} {n:new glasses} {v:made}, too.']],
  build: ['The forest {h:is being} {v:cut} down.', 'We {h:had} {n:solar panels} {v:installed}.', 'The lake {h:has been} {v:cleaned}.', 'I {h:got} {n:my car} {v:repaired}.'],
  review: [{ c: 'PT1 5.2', t: 'passive with modals and perfect', ex: 'It {h:has been} {v:sent}.', q: 'What has been built in your city recently?' }],
  life: [{ t: 'Environmental report', l: ['Over 300 trees have been planted this year.'] }, { t: 'Services', l: ['I need to get my passport renewed.'] }],
  magic: [
    { t: 'Before and after', m: 6, prep: 'two photos', d: 'Show a place before and after. Students describe all the changes with passives.' },
    { t: 'Service city', m: 5, d: 'Students list 5 things they have done for them (hair, nails, car, suit, phone) and where.' } ],
  exit: 'One passive about your city (any tense) and one causative about a service.' },

{ unit: 5, codes: ['5.2a', '5.2b'],
  t: 'Remember to, remember doing', sub: '-ing and infinitive forms (5.2a) + verbs that change meaning (5.2b)',
  brief: ['-ing after enjoy, avoid, consider, mind and all prepositions; to + verb after want, decide, hope, plan, afford.', 'remember / forget / stop / try / regret change meaning: -ing = earlier action, to = later action or purpose.', 'I stopped **smoking** (quit) / I stopped **to smoke** (paused in order to smoke).'],
  goal: 'Students can talk about moving and changing places with precise verb patterns.',
  idea: 'Some verbs are two-faced: -ing looks back, to looks forward.',
  map: [
    { k: '-ing looks back', t: 'the action happened first', ex: 'I {v:remember} {f:visiting} Samarkand as a child.' },
    { k: 'to looks forward', t: 'the action comes next', ex: '{v:Remember} {f:to book} the tickets!' } ],
  glue: 'I {v:regret} {f:selling} my old flat, and I {v:regret} {f:to say} the new one is smaller.',
  legend: { f: '-ing / to' },
  blocks: [
    { type: 'machine', t: 'Two faces', nav: 'Meaning', lead: 'Same verb, different meaning.',
      btn: ['The other face'],
      cases: [
        { l: 'remember', st: ['I {v:remember} {f:locking} the door.', '{v:Remember} {f:to lock} the door!'], say: ['I did it; I have the memory.', 'Don’t forget to do it (later).'] },
        { l: 'stop', st: ['He {v:stopped} {f:smoking}.', 'He {v:stopped} {f:to smoke}.'], say: ['He quit.', 'He paused in order to smoke.'] },
        { l: 'try', st: ['{v:Try} {f:restarting} it.', 'I {v:tried} {f:to open} it, but I couldn’t.'], say: ['An experiment: see if it works.', 'An effort: it was difficult.'] },
        { l: 'forget', st: ['I’ll never {v:forget} {f:meeting} you.', 'I {v:forgot} {f:to call} her.'], say: ['A memory.', 'I didn’t do it.'] } ],
      rules: [{ k: 'Preposition + -ing', ex: 'interested {f:in moving} · before {f:leaving}', no: 'interested in move' }, { k: 'can’t afford to', ex: 'We can’t {v:afford} {f:to rent} downtown.' }],
      mnemo: '-ing = looking back. to = looking forward.' },
    { type: 'pick', t: 'Which meaning?', nav: 'Game', items: [
      ['Did you remember ___ the gas? I don’t want a fire.', ['to turn off', 'turning off'], 0, 'A task for later.'], ['I remember ___ in that village. Great memories.', ['living', 'to live'], 0, 'A memory.'],
      ['We stopped ___ a coffee on the way.', ['to have', 'having'], 0, 'Purpose.'], ['She’s considering ___ to Tashkent.', ['moving', 'to move'], 0, 'consider + -ing.'],
      ['If the app freezes, try ___ it.', ['closing', 'to close'], 0, 'An experiment.'] ] } ],
  pairs: [['{w:What} do you {v:remember} {f:doing} in your old neighbourhood?', 'I {v:remember} {f:playing} football in the yard every evening.']],
  build: ['I {v:remember} {f:locking} the door.', '{v:Remember} {f:to lock} the door.', 'He {v:stopped} {f:smoking}.', 'We cannot {v:afford} {f:to rent} downtown.'],
  review: [{ c: 'F2 3.3', t: 'verb + -ing / to', ex: 'I {v:enjoy} {f:travelling}.', q: 'What do you avoid doing at weekends?' }],
  life: [{ t: 'Moving house', l: ['Don’t forget to change your address.'] }, { t: 'Memories', l: ['I’ll never forget seeing the sea for the first time.'] }],
  magic: [
    { t: 'Mime the meaning', m: 5, d: 'Students mime stop smoking vs stop to smoke; the class says which one.' },
    { t: 'Memory lane', m: 5, d: 'Pairs share 3 “I remember…ing” memories from their childhood home.' } ],
  exit: 'One sentence with remember + -ing and one with remember + to.' },

/* ================= UNIT 6 ================= */
{ unit: 6, codes: ['6.1a', '6.1b'],
  t: 'Allowed, required, forbidden', sub: 'Obligation, prohibition and permission (6.1a) + in the past (6.1b)',
  brief: ['Obligation: must, have to, need to, be required to. Prohibition: mustn’t, can’t, be not allowed to. Permission: can, be allowed to, be permitted to.', 'Past: had to, needed to, was / were allowed to, could, wasn’t allowed to, couldn’t, didn’t have to. (No past of must!)', 'Formal forms (be required to, be permitted to) appear in rules and TOEFL texts.'],
  goal: 'Students can compare rules at school and in families now and in the past.',
  idea: 'A traffic light for rules: green (allowed), amber (not necessary), red (forbidden).',
  map: [
    { c: '6.1a', g: 'present rules', k: 'Now', t: 'must, be allowed to, be required to', ex: 'Students {h:are required to} {v:wear} uniforms.' },
    { c: '6.1b', g: 'past rules', k: 'Then', t: 'had to, was allowed to, couldn’t', ex: 'We {h:weren’t allowed to} {v:use} phones.' } ],
  glue: 'My parents {h:had to} {v:wear} uniforms, but my kids {h:are allowed to} {v:choose} their clothes.',
  blocks: [
    { type: 'scale', t: 'Rule lights', nav: 'Rules', lead: 'From required to forbidden.', unit: '',
      items: [['must / have to / be required to', 100, ['Visitors {h:are required to} {v:sign in}.', 'necessary']], ['should', 70, ['You {h:should} {v:arrive} early.', 'advice']], ['can / be allowed to', 50, ['You {h:are allowed to} {v:bring} a laptop.', 'permitted']], ['don’t have to / don’t need to', 30, ['You {h:don’t need to} {v:print} it.', 'not necessary']], ['mustn’t / not allowed to', 0, ['You {h:aren’t allowed to} {v:smoke}.', 'forbidden']]], start: 2 },
    { type: 'machine', t: 'Now → then', nav: 'Past rules', lead: 'There is no past of must: use had to.',
      btn: ['In the past'],
      cases: [
        { l: 'must', st: ['Students {h:must} {v:wear} uniforms.', 'Students {h:had to} {v:wear} uniforms.'], say: ['Now.', 'Past: had to.'] },
        { l: 'allowed', st: ['We {h:are allowed to} {v:use} phones.', 'We {h:weren’t allowed to} {v:use} phones.'], say: ['Now.', 'Past prohibition.'] },
        { l: 'need', st: ['You {h:don’t need to} {v:book}.', 'We {h:didn’t need to} {v:book}.'], say: ['Now.', 'Past: not necessary.'] } ],
      rules: [{ k: 'No “musted”', ex: 'We {h:had to} {v:stand} up.', no: 'We must stood up.' }, { k: 'be allowed to + verb', ex: 'I {h:was allowed to} {v:stay} out late.', no: 'I was allowed stay.' }],
      mnemo: 'Past of must → had to. Past of can → could / was allowed to.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['When I was a kid, I ___ stay up late.', ['wasn’t allowed to', 'mustn’t'], 0, 'Past prohibition.'], ['Passengers ___ show ID.', ['are required to', 'are required'], 0, 'be required to.'],
      ['We ___ wear ties at school in the 90s.', ['had to', 'must'], 0, 'Past obligation.'], ['You ___ pay; it’s free.', ['don’t have to', 'mustn’t'], 0, 'Not necessary.'] ] } ],
  pairs: [['{w:What} {h:were} you {h:allowed to} {v:do} as a teenager?', 'I {h:could} {v:go} out, but I {h:had to} {v:be} home by 9.']],
  build: ['Visitors {h:are required to} {v:sign in}.', 'We {h:were not allowed to} {v:use} phones.', 'We {h:had to} {v:wear} uniforms.', 'You {h:do not need to} {v:print} it.'],
  review: [{ c: 'PT1 6.1', t: 'modals of obligation', ex: 'You {h:don’t have to} {v:be} tall.', q: 'What do you have to do at work?' }],
  life: [{ t: 'Generations', l: ['My grandmother wasn’t allowed to choose her husband.'] }, { t: 'Official rules', l: ['Candidates are not permitted to use calculators.'] }],
  magic: [
    { t: 'Then vs now', m: 8, d: 'Groups compare school rules in their parents’ time and now, then present 5 differences.' },
    { t: 'Rule lights', m: 4, d: 'Read rules; students hold up green, amber or red cards.' } ],
  exit: 'One rule you had to follow as a child and one you were allowed to break.' },

{ unit: 6, codes: ['6.2a', '6.2b'],
  t: 'The tradition, traditions', sub: 'Articles (6.2a) + general vs specific nouns in debate (6.2b)',
  brief: ['a / an: one of many, first mention, jobs. the: specific, unique, superlatives, rivers / oceans / some countries (the USA). No article: general plural / uncountable, most countries, cities, languages.', 'General statements: **Traditions** matter. Specific: **The traditions** of my village are unique.', 'Debates switch constantly between general and specific: watch the articles.'],
  goal: 'Students can debate traditions using general and specific nouns accurately.',
  idea: 'Zoom out (no article: all of them) or zoom in (the: these ones).',
  map: [
    { k: 'Zoom out', t: 'general: no article', ex: '{n:Weddings} are expensive in Uzbekistan.' },
    { k: 'Zoom in', t: 'specific: the', ex: '{f:The} {n:wedding} we went to had 800 guests.' } ],
  glue: '{n:Young people} respect {n:traditions}, but {f:the} {n:young people} I know find {f:the} {n:old rules} strict.',
  legend: { f: 'article', n: 'noun' },
  blocks: [
    { type: 'machine', t: 'Zoom in, zoom out', nav: 'General / specific', lead: 'Same noun, three sizes.',
      btn: ['One of them', 'That one'],
      cases: [
        { l: 'tradition', st: ['{n:Traditions} connect generations.', 'Navruz is {f:a} {n:tradition} I love.', '{f:The} {n:tradition} of sumalak is very old.'], say: ['General.', 'One of many.', 'Specific.'] },
        { l: 'music', st: ['{n:Music} is important at weddings.', 'They played {f:a} {n:song} from the 70s.', '{f:The} {n:music} at the party was too loud.'], say: ['General, uncountable.', 'One.', 'Specific.'] } ],
      rules: [{ k: 'Superlatives and unique → the', ex: '{f:the} oldest tradition · {f:the} Amu Darya · {f:the} UK' }, { k: 'General → no article', ex: '{n:Life} is short. {n:People} change.', no: 'The life is short.' }],
      mnemo: 'All of them → nothing. These ones → the.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['___ young people today marry later.', ['–', 'The'], 0, 'General.'], ['___ Amu Darya flows into the Aral Sea.', ['The', '–'], 0, 'Rivers take the.'],
      ['She’s ___ architect.', ['an', 'the'], 0, 'Jobs: a / an.'], ['This is ___ oldest mosque in the city.', ['the', 'an'], 0, 'Superlative.'],
      ['I love ___ Uzbek food.', ['–', 'the'], 0, 'General.'] ] } ],
  pairs: [['Are {n:traditions} disappearing?', 'Some are, but {f:the} {n:traditions} around food are stronger than ever.']],
  build: ['{n:Traditions} connect generations.', 'Navruz is {f:a} {n:tradition} I love.', '{f:The} {n:music} was too loud.', '{n:Weddings} are expensive.'],
  review: [{ c: 'PT1 3.2', t: 'articles and quantifiers', ex: '{f:a} few · {f:the} key', q: 'What’s the best tradition in your family?' }],
  life: [{ t: 'Debate', l: ['Big weddings are a waste of money. The wedding I went to cost more than a car!'] }],
  magic: [
    { t: 'Mini debate', m: 10, d: '“Big weddings should be banned.” Teams debate; the judge gives a bonus point for every perfect article.' },
    { t: 'Article hunt', m: 4, d: 'Read a short text without articles. Teams restore them.' } ],
  exit: 'One general statement about traditions and one specific example with the.' },

/* ================= UNIT 7 ================= */
{ unit: 7, codes: ['7.1a', '7.1b'], heavy: true,
  t: 'If they had built a park…', sub: 'First conditional with different future forms (7.1a) + unreal and mixed conditionals (7.1b)',
  brief: ['First conditional results can be will, going to, may / might, could, should, imperatives or future progressive. The if-clause can be present simple, progressive or perfect.', 'Second (unreal now), third (unreal past), and mixed: past condition → present result (If they **had built** a park, kids **would have** somewhere to play now).', 'Mixed conditionals are TOEFL favourites: watch the time of each half.'],
  goal: 'Students can discuss community spaces: real plans, imaginary changes and past decisions.',
  idea: 'Each half of a conditional has its own time. Mix them when the past changed the present.',
  map: [
    { k: 'Real', t: 'if + present, many futures', ex: '{t:If} the council {v:approves} it, we’re {h:going to} {v:start} in May.' },
    { k: 'Unreal', t: '2nd / 3rd', ex: '{t:If} we {v:had} a park, I’d {v:walk} more.' },
    { k: 'Mixed', t: 'past → now', ex: '{t:If} they {h:had} {v:built} a park, kids {h:would} {v:have} somewhere to play now.' } ],
  glue: '{t:If} the city {h:hadn’t} {v:sold} the land, we {h:would} {v:have} a garden now, and {t:if} we {v:get} funding, we {h:might} still {v:build} one.',
  legend: { t: 'if' },
  blocks: [
    { type: 'machine', t: 'Mix the times', nav: 'Conditionals', lead: 'Real → unreal → mixed.',
      btn: ['Unreal past', 'Mixed: past → now'],
      cases: [
        { l: 'park', st: ['{t:If} they {v:build} a park, I {h:’ll be} {v:running} there every day.', '{t:If} they {h:had} {v:built} a park, I {h:would have} {v:run} there.', '{t:If} they {h:had} {v:built} a park, I {h:would} {v:be} fitter now.'], say: ['First with future progressive.', 'Third: past → past.', 'Mixed: past → present.'] },
        { l: 'study', st: ['{t:If} you{’ve} {v:finished}, you {h:can} {v:go}.', '{t:If} I {v:spoke} English, I {h:would} {v:apply}.', '{t:If} I {v:were} braver, I {h:would have} {v:spoken} at the meeting.'], say: ['If + present perfect, modal.', 'Second.', 'Mixed: present trait → past result.'] } ],
      rules: [{ k: 'Mixed 1: past → now', ex: 'If I {h:had} {v:studied} law, I {h:would} {v:be} a lawyer now.' }, { k: 'Mixed 2: now → past', ex: 'If I {v:weren’t} so shy, I {h:would have} {v:asked} her.' }],
      mnemo: 'Check the time of each half, then choose the form.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['If I had taken that job, I ___ in London now.', ['would be living', 'would have lived'], 0, 'Past → now: mixed.'], ['If it stops raining, we ___ go to the park.', ['might', 'would'], 0, 'Real: might.'],
      ['If she weren’t afraid of flying, she ___ to the wedding last year.', ['would have come', 'would come'], 0, 'Now → past.'], ['If you’ve finished, ___ the room.', ['leave', 'you leave'], 0, 'Imperative result.'],
      ['If I ___ more money, I’d donate to the park.', ['had', 'would have'], 0, 'Second conditional.'] ] } ],
  pairs: [['{w:What} {h:would} our area {v:be} like {t:if} they {h:hadn’t} {v:built} the motorway?', 'It {h:would} {v:be} much quieter now.']],
  build: ['{t:If} they {h:had} {v:built} a park, kids {h:would} {v:have} a place now.', '{t:If} we {v:get} funding, we {h:might} {v:build} one.', '{t:If} I {v:spoke} English, I {h:would} {v:apply}.'],
  review: [{ c: 'PT1 10.1', t: 'third conditional', ex: 'If I had known…', q: 'What would you have done differently at school?' }],
  life: [{ t: 'Community meeting', l: ['If we don’t act now, we’ll be losing green space every year.'] }, { t: 'Reflection', l: ['If I hadn’t moved here, I wouldn’t know my best friend.'] }],
  magic: [
    { t: 'Sliding doors', m: 8, d: 'Students identify one past decision and its present result, then express it as a mixed conditional.' },
    { t: 'Community pitch', m: 10, d: 'Groups propose a new public space using real conditionals with various futures.' } ],
  exit: 'One mixed conditional about your own life.' },

{ unit: 7, codes: ['7.2a', '7.2b'],
  t: 'If only they would…', sub: 'wish and if only (7.2a) + wish + would / could for community change (7.2b)',
  brief: ['wish / if only + past = unreal present. + past perfect = regret. + **would** = annoying habits or changes we want others to make.', 'You can’t wish + would about yourself: I wish I **could** (not I wish I would).', 'if only is stronger and more emotional.'],
  goal: 'Students can express wishes about their community and turn them into proposals.',
  idea: 'Wishes about now, regrets about then, and complaints about others.',
  map: [
    { k: 'Now', t: 'wish + past', ex: 'I {v:wish} we {h:had} more parks.' },
    { k: 'Then', t: 'wish + past perfect', ex: 'If only they {h:hadn’t} {v:cut} the trees.' },
    { k: 'Others', t: 'wish + would', ex: 'I {v:wish} drivers {h:would} {v:stop} honking.' } ],
  glue: '{f:If only} the council {h:would} {v:listen}! I {v:wish} I {h:could} {v:do} more myself.',
  legend: { f: 'if only' },
  blocks: [
    { type: 'machine', t: 'Three wishes', nav: 'Wish', lead: 'Now, then, and others.',
      btn: ['A regret', 'Others should change'],
      cases: [
        { l: 'park', st: ['I {v:wish} there {h:were} more parks.', 'I {v:wish} they {h:hadn’t} {v:built} on the old park.', 'I {v:wish} the city {h:would} {v:plant} more trees.'], say: ['Unreal now.', 'Regret.', 'We want them to change.'] },
        { l: 'neighbours', st: ['I {v:wish} I {h:knew} my neighbours.', '{f:If only} I {h:had} {v:introduced} myself earlier.', 'I {v:wish} they {h:would} {v:turn} the music down!'], say: ['Now.', 'Regret: if only.', 'Annoying habit.'] } ],
      rules: [{ k: 'Not wish + would about yourself', ex: 'I {v:wish} I {h:could} {v:drive}.', no: 'I wish I would drive.' }, { k: 'were for all persons', ex: 'I wish it {h:were} summer.' }],
      mnemo: 'Now → past. Then → had done. Them → would.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['I wish my brother ___ borrowing my clothes!', ['would stop', 'stopped'], 0, 'An annoying habit.'], ['If only I ___ that email.', ['hadn’t sent', 'didn’t send'], 0, 'Regret.'],
      ['I wish I ___ play the piano.', ['could', 'would'], 0, 'About yourself: could.'], ['I wish it ___ warmer.', ['were', 'is'], 0, 'Unreal present.'] ] } ],
  pairs: [['{w:What} {h:do} you {v:wish} {h:would} {v:change} in your neighbourhood?', 'I {v:wish} people {h:would} {v:recycle}. And {f:if only} we {h:had} a library!']],
  build: ['I {v:wish} there {h:were} more parks.', 'I {v:wish} drivers {h:would} {v:stop} honking.', '{f:If only} I {h:had} {v:started} earlier.', 'I {v:wish} I {h:could} {v:drive}.'],
  review: [{ c: 'PT1 10.2', t: 'hopes and wishes', ex: 'I {v:wish} I {h:had} time.', q: 'What do you wish you could change about your job?' }],
  life: [{ t: 'Community proposal', l: ['We wish the council would open the school yard at weekends.'] }],
  magic: [
    { t: 'Complaint wall', m: 5, d: 'Students write wish + would complaints on sticky notes. The class groups them into themes.' },
    { t: 'Wish → proposal', m: 8, d: 'Groups pick one wish and write a 3-step proposal to make it real.' } ],
  exit: 'One wish about now, one regret, and one wish + would about your community.' },

/* ================= UNIT 8 ================= */
{ unit: 8, codes: ['8.1a', '8.1b'], heavy: true,
  t: 'They must have been giants', sub: 'Past modals of deduction (8.1a) + speculating about myths (8.1b)',
  brief: ['must have + pp = I’m sure it happened. can’t / couldn’t have + pp = I’m sure it didn’t. might / may / could have + pp = possibly.', 'Progressive: must have been + -ing.', 'Use it to speculate about myths, legends and mysteries: Who could have built it?'],
  goal: 'Students can speculate about myths, legends and past mysteries.',
  idea: 'Present deduction goes one step back: must be → must have been.',
  map: [
    { k: 'Sure yes', t: 'must have + pp', ex: 'They {h:must have} {v:used} ramps.' },
    { k: 'Maybe', t: 'might / could have + pp', ex: 'Aliens {h:might have} {v:helped}… or not!' },
    { k: 'Sure no', t: 'can’t have + pp', ex: 'One person {h:can’t have} {v:built} it.' } ],
  glue: 'The stones are huge, so it {h:can’t have} {v:been} easy; they {h:must have} {v:worked} for decades.',
  blocks: [
    { type: 'scale', t: 'Mystery meter', nav: 'How sure?', lead: 'Tap and speculate.', unit: '%',
      items: [['must have', 100], ['probably', 75], ['might / may / could have', 45], ['can’t / couldn’t have', 0]], frames: ['The builders {h:$} {v:used} elephants.', 'The legend {h:$} {v:been} true.'], start: 2,
      rules: [{ k: 'modal + have + pp', ex: 'He {h:must have} {v:forgotten}.', no: 'He must forgot. He must had forgotten.' }, { k: 'can’t have (not mustn’t have)', ex: 'She {h:can’t have} {v:seen} it.' }] },
    { type: 'pick', t: 'Solve the mystery', nav: 'Game', items: [
      ['The door was locked from inside. The thief ___ come through it.', ['can’t have', 'must have'], 0, 'Sure it didn’t.'], ['Her car is gone. She ___ left already.', ['must have', 'can’t have'], 0, 'Sure it did.'],
      ['I’m not sure why he’s late. He ___ missed the bus.', ['might have', 'must'], 0, 'Possible.'], ['The ground is wet. It ___ raining.', ['must have been', 'must be'], 0, 'Past progressive deduction.'] ] } ],
  pairs: [['{w:How} {h:could} they {h:have} {v:built} the pyramids?', 'They {h:must have} {v:had} thousands of workers. Aliens {h:can’t have} {v:done} it!']],
  build: ['They {h:must have} {v:used} ramps.', 'One person {h:can’t have} {v:built} it.', 'It {h:might have} {v:been} a temple.', 'She {h:must have} {v:left} already.'],
  review: [{ c: 'PT1 7.1', t: 'present deduction', ex: 'It {h:must} {v:be} good.', q: 'Look at me: what must I be thinking?' }],
  life: [{ t: 'Legends of Uzbekistan', l: ['The legend of the Kalon Minaret might have started as a true story.'] }, { t: 'Everyday', l: ['I can’t find my keys. I must have left them at work.'] }],
  magic: [
    { t: 'Legend lab', m: 8, d: 'Groups get a short legend and speculate: what must / might / can’t have really happened?' },
    { t: 'What happened here?', m: 5, prep: 'a strange photo', d: 'Show a strange scene. Students explain it with past modals.' } ],
  exit: 'Speculate about one mystery with must have, might have and can’t have.' },

{ unit: 8, codes: ['8.2a', '8.2b'],
  t: 'A tall, old, wooden door', sub: 'Order of adjectives (8.2a) + past deduction to solve a crime (8.2b)',
  brief: ['Order: opinion – size – age – shape – colour – origin – material – purpose + noun. A lovely small old round red Uzbek ceramic tea pot.', 'In real English, 2–3 adjectives is natural; commas between opinion adjectives.', 'The b class is a crime game: precise descriptions + must have / can’t have.'],
  goal: 'Students can describe objects and suspects precisely and solve a mystery.',
  idea: 'Adjectives line up like a queue: opinion first, purpose last, next to the noun.',
  map: [{ k: 'The adjective queue', t: 'opinion · size · age · shape · colour · origin · material · purpose', ex: 'a {a:beautiful} {a:old} {a:Uzbek} {a:silk} carpet' }],
  glue: 'The thief took a {a:valuable} {a:small} {a:golden} box, so he {h:must have} {v:known} where it was.',
  legend: { a: 'adjective' },
  blocks: [
    { type: 'machine', t: 'Build the queue', nav: 'Order', lead: 'Add adjectives one at a time, in the right place.',
      btn: ['Add more', 'Full description'],
      cases: [
        { l: 'carpet', st: ['a {a:silk} carpet', 'an {a:old} {a:silk} carpet', 'a {a:beautiful} {a:old} {a:Uzbek} {a:silk} carpet'], say: ['material.', 'age before material.', 'opinion – age – origin – material.'] },
        { l: 'bag', st: ['a {a:leather} bag', 'a {a:big} {a:black} {a:leather} bag', 'a {a:stylish} {a:big} {a:black} {a:Italian} {a:leather} {a:travel} bag'], say: ['material.', 'size – colour – material.', 'Full queue.'] } ],
      rules: [{ k: 'Purpose closest to the noun', ex: 'a {a:sleeping} bag · {a:running} shoes' }, { k: 'Opinion first', ex: 'a {a:nice} {a:new} car', no: 'a new nice car' }],
      mnemo: 'OSASCOMP: Opinion Size Age Shape Colour Origin Material Purpose.' },
    { type: 'pick', t: 'Choose the order', nav: 'Game', items: [
      ['a ___ car', ['fast red Italian', 'red Italian fast'], 0, 'opinion – colour – origin.'], ['an ___ vase', ['old Chinese', 'Chinese old'], 0, 'age – origin.'],
      ['a ___ table', ['small round wooden', 'wooden round small'], 0, 'size – shape – material.'], ['___ boots', ['new hiking', 'hiking new'], 0, 'Purpose last.'] ] } ],
  pairs: [['{w:What} did the suspect look like?', 'A {a:tall} {a:young} man in a {a:long} {a:grey} {a:wool} coat.']],
  build: ['a {a:beautiful} {a:old} {a:Uzbek} {a:silk} carpet', 'a {a:big} {a:black} {a:leather} bag', 'a {a:small} {a:round} {a:wooden} table', 'He {h:must have} {v:known} the code.'],
  review: [{ c: 'PT2 8.1', t: 'past modals', ex: 'He {h:must have} {v:left}.', q: 'Where might you have left your keys?' }],
  life: [{ t: 'Lost property', l: ['I lost a small black leather wallet.'] }, { t: 'Online shop', l: ['A stylish lightweight cotton summer dress.'] }],
  magic: [
    { t: 'Whodunit', m: 10, prep: 'suspect cards', d: 'Each group gets suspect descriptions and clues. They deduce the culprit with must / can’t have.' },
    { t: 'Auction', m: 6, d: 'Students “sell” an object with 3 adjectives in perfect order.' } ],
  exit: 'Describe an object in the room with three adjectives in the right order.' },

/* ================= UNIT 9 ================= */
{ unit: 9, codes: ['9.1a', '9.1b'], heavy: true,
  t: 'Customers, who are always right', sub: 'Adjective clauses (9.1a) + essential vs non-essential (9.1b)',
  brief: ['who, which, that, whose, where, when, and preposition + whom / which (formal): the manager **to whom** I wrote.', 'Essential (defining): identifies the noun, no commas, that OK. Non-essential: extra information, **commas, no that**.', 'Commas change meaning: My sister who lives in Seoul (I have several) / My sister, who lives in Seoul, … (only one).'],
  goal: 'Students can write precise customer-service messages and descriptions.',
  idea: 'Essential clauses are the ID card. Non-essential ones are a bonus fact between commas.',
  map: [
    { k: 'Essential', t: 'which one? no commas', ex: 'Customers {f:who} {v:complain} often stay loyal.' },
    { k: 'Non-essential', t: 'extra info, commas', ex: 'Our manager, {f:who} {v:joined} in May, is great.' } ],
  glue: 'The product {f:that} {v:sold} best was the kettle, {f:which} surprised everyone.',
  legend: { f: 'pronoun' },
  blocks: [
    { type: 'machine', t: 'ID card or bonus fact?', nav: 'Essential?', lead: 'Same clause, different job.',
      btn: ['Make it extra information', 'Formal version'],
      cases: [
        { l: 'customers', st: ['Customers {f:who} {v:shop} online spend more.', 'Our customers, {f:who} {v:are} mostly students, love discounts.', 'The customer {f:to whom} I {v:wrote} replied quickly.'], say: ['Essential: which customers? No commas.', 'Non-essential: commas, extra fact.', 'Formal: preposition + whom.'] },
        { l: 'product', st: ['The app {f:that} I {v:use} is free.', 'Telegram, {f:which} I {v:use} every day, is free.', 'The company {f:whose} app I use is based in Dubai.'], say: ['Essential: that OK.', 'Non-essential: which, never that.', 'whose = possession.'] } ],
      rules: [{ k: 'No that in non-essential clauses', ex: 'Tashkent, {f:which} is the capital, …', no: 'Tashkent, that is the capital, …' }, { k: 'which can refer to a whole clause', ex: 'He was late, {f:which} annoyed everyone.' }],
      mnemo: 'Needed to identify → no commas. Just a bonus → commas, no that.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['My brother, ___ lives in Seoul, is a chef.', ['who', 'that'], 0, 'Non-essential: no that.'], ['The shop ___ I bought it closed.', ['where', 'which'], 0, 'A place.'],
      ['She was promoted, ___ made her very happy.', ['which', 'that'], 0, 'Refers to the whole clause.'], ['The client ___ order was lost called again.', ['whose', 'who’s'], 0, 'Possession.'],
      ['The person to ___ you should speak is Ms Ali.', ['whom', 'who'], 0, 'Formal: preposition + whom.'] ] } ],
  pairs: [['{w:Who} {h:is} your best customer?', 'A woman {f:whose} {n:family} has shopped here for 30 years.']],
  build: ['Customers {f:who} {v:complain} often stay loyal.', 'Telegram, {f:which} I {v:use} daily, is free.', 'The company {f:whose} {n:app} I use is in Dubai.', 'He was late, {f:which} {v:annoyed} everyone.'],
  review: [{ c: 'PT1 8.1', t: 'adjective clauses', ex: 'the lab {f:where} she works', q: 'Describe a place where you feel relaxed.' }],
  life: [{ t: 'Customer email', l: ['The parcel, which was due on Monday, has not arrived.'] }, { t: 'Product page', l: ['A kettle that boils in 60 seconds.'] }],
  magic: [
    { t: 'Comma surgery', m: 5, d: 'Show sentence pairs with and without commas. Students explain the difference in meaning.' },
    { t: 'Customer profiles', m: 8, d: 'Groups create 3 customer profiles with both clause types and present them.' } ],
  exit: 'One essential and one non-essential clause about people you know.' },

{ unit: 9, codes: ['9.2a', '9.2b'],
  t: 'A few, few, neither', sub: 'Determiners and quantifiers (9.2a) + few / a few, little / a little, both / either / neither (9.2b)',
  brief: ['Choose by countable / uncountable and meaning: several, a number of (countable); a great deal of (uncountable); plenty of (both).', '**a few / a little** = some (positive). **few / little** = not many / much (negative).', '**both** = two together, **either** = one or the other, **neither** = not one and not the other (singular verb in formal English).'],
  goal: 'Students can compare products and describe sales precisely.',
  idea: 'One tiny “a” flips the mood: a few (good news) vs few (bad news).',
  map: [
    { k: 'Positive', t: 'a few / a little', ex: 'We still have {f:a few} {n:units} left.' },
    { k: 'Negative', t: 'few / little', ex: '{f:Few} {n:customers} noticed the change.' },
    { k: 'Two things', t: 'both / either / neither', ex: '{f:Neither} {n:model} is cheap.' } ],
  glue: '{f:Both} phones are good, but {f:few} people can afford {f:either} of them.',
  legend: { f: 'quantifier', n: 'noun' },
  blocks: [
    { type: 'scale', t: 'The mood meter', nav: 'Quantity', lead: 'Tap: is it good news or bad news?', unit: '',
      items: [['plenty of', 100, ['There’s {f:plenty of} {n:stock}.', 'more than enough']], ['several / a number of', 75, ['{f:Several} {n:clients} called.', 'countable']], ['a few / a little', 45, ['We have {f:a few} {n:units} / {f:a little} {n:time} left.', 'some: positive']], ['few / little', 15, ['{f:Few} {n:people} came. There’s {f:little} {n:interest}.', 'not many: negative']], ['none of', 0, ['{f:None of} {n:the samples} arrived.', 'zero']]], start: 2 },
    { type: 'machine', t: 'Two things', nav: 'both / either', lead: 'Compare two products.',
      btn: ['One or the other', 'Not one, not the other'],
      cases: [
        { l: 'phones', st: ['{f:Both} phones {v:are} fast.', 'You can buy {f:either} phone.', '{f:Neither} phone {v:is} cheap.'], say: ['Two together: plural.', 'One or the other.', 'Not one and not the other: singular.'] },
        { l: 'options', st: ['{f:Both of} the options {v:work}.', '{f:Either of} them {v:is} fine.', '{f:Neither of} them {v:is} perfect.'], say: ['both of + plural.', 'either of + them.', 'neither of.'] } ],
      rules: [{ k: 'a few = some, few = not many', ex: 'I have {f:a few} friends here (good). I have {f:few} friends here (sad).' }, { k: 'neither + positive verb', ex: '{f:Neither} of them {v:works}.', no: 'Neither of them doesn’t work.' }],
      mnemo: 'With “a” → glass half full. Without → half empty.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['Hurry, there are only ___ tickets left — but we can still get some!', ['a few', 'few'], 0, 'Positive: a few.'], ['Sadly, ___ people understood the ad.', ['few', 'a few'], 0, 'Negative: few.'],
      ['___ of the two candidates was qualified. We hired nobody.', ['Neither', 'Either'], 0, 'Not one and not the other.'], ['We have ___ money left for marketing. Let’s be careful.', ['little', 'few'], 0, 'Uncountable, negative.'],
      ['There’s ___ of time. Relax.', ['plenty', 'several'], 0, 'plenty of + uncountable.'] ] } ],
  pairs: [['{w:Which} model {h:should} we {v:order}?', '{f:Either} is fine. {f:Both} {v:have} good reviews, but {f:few} shops stock them.']],
  build: ['We have {f:a few} {n:units} left.', '{f:Few} {n:customers} noticed.', '{f:Neither} {n:model} is cheap.', 'There is {f:plenty of} {n:stock}.'],
  review: [{ c: 'PT1 3.2', t: 'quantifiers', ex: '{f:too many} {n:shoes}', q: 'How much free time do you have this week?' }],
  life: [{ t: 'Sales meeting', l: ['A number of clients asked about delivery; few complained about price.'] }, { t: 'Shopping', l: ['Neither of these jackets fits.'] }],
  magic: [
    { t: 'Good news / bad news', m: 5, d: 'Read sentences with a few / few. Students cheer or groan.' },
    { t: 'Product face-off', m: 8, d: 'Pairs compare two products with both / either / neither and present a recommendation.' } ],
  exit: 'One sentence with a few, one with few, one with neither.' },

/* ================= UNIT 10 ================= */
{ unit: 10, codes: ['10.1a', '10.1b'], heavy: true,
  t: 'She asked whether it was true', sub: 'Reported speech (10.1a) + reported questions and commands (10.1b)',
  brief: ['Backshift when the information is no longer true or the reporting verb is past; no backshift if it’s still true (He said the Earth **is** round).', 'Reported questions: if / whether or the question word + **statement order**: She asked **where I lived**.', 'Commands / requests: told / asked + object + (not) to + verb.'],
  goal: 'Students can report interviews and news accurately.',
  idea: 'Reported questions stop being questions: no auxiliary, no question mark.',
  map: [
    { k: 'Statements', t: 'backshift (unless still true)', ex: 'He said the factory {h:had} {v:closed}.' },
    { k: 'Questions', t: 'if / wh- + statement order', ex: 'She asked {f:where} I {v:lived}.' },
    { k: 'Commands', t: 'told + object + to', ex: 'They told us {f:not to} {v:share} it.' } ],
  glue: 'The reporter asked {f:whether} the news {h:was} fake, and the minister told her {f:to} {v:check} the facts.',
  legend: { f: 'if / wh- / to' },
  blocks: [
    { type: 'machine', t: 'Report it', nav: 'Report', lead: 'Direct → reported.',
      btn: ['Report it'],
      cases: [
        { l: 'question', st: ['“Where {h:do} you {v:live}?”', 'She asked {f:where} I {v:lived}.'], say: ['Direct question.', 'Statement order, no do.'] },
        { l: 'yes/no', st: ['“{h:Is} the story true?”', 'He asked {f:whether} the story {h:was} true.'], say: ['Yes / no.', 'whether / if + statement order.'] },
        { l: 'command', st: ['“Don’t share fake news!”', 'She told us {f:not to} {v:share} fake news.'], say: ['Command.', 'told + object + not to.'] },
        { l: 'still true', st: ['“Water boils at 100°C.”', 'The teacher said water {v:boils} at 100°C.'], say: ['A fact.', 'Still true: no backshift needed.'] } ],
      rules: [{ k: 'No question order', ex: 'He asked {f:what} time it {h:was}.', no: 'He asked what time was it.' }, { k: 'ask / tell + object + to', ex: 'She asked {n:me} {f:to} {v:wait}.', no: 'She said me to wait.' }],
      mnemo: 'Reported question = statement order, full stop.' },
    { type: 'pick', t: 'Choose one', nav: 'Game', items: [
      ['He asked me where ___ .', ['I worked', 'did I work'], 0, 'Statement order.'], ['She asked ___ I had seen the video.', ['if', 'that'], 0, 'Yes/no → if.'],
      ['The editor told us ___ the source.', ['to check', 'check'], 0, 'told + object + to.'], ['They asked us ___ the photos.', ['not to post', 'to not posting'], 0, 'not to + verb.'],
      ['He said the Earth ___ round.', ['is', 'was'], 0, 'Still true: no backshift.'] ] } ],
  pairs: [['{w:What} {h:did} the interviewer {v:ask} you?', 'She asked {f:why} I {v:wanted} the job and {f:whether} I {h:could} {v:start} in May.']],
  build: ['She asked {f:where} I {v:lived}.', 'He asked {f:whether} the story {h:was} true.', 'She told us {f:not to} {v:share} it.', 'They asked me {f:to} {v:wait}.'],
  review: [{ c: 'PT1 9.2', t: 'reported speech + reporting verbs', ex: 'She {v:warned} me {f:not to} go.', q: 'What did someone promise you recently?' }],
  life: [{ t: 'After an interview', l: ['They asked how many languages I spoke.'] }, { t: 'News', l: ['Police told residents to stay indoors.'] }],
  magic: [
    { t: 'Press conference', m: 10, d: 'One student is a celebrity; the class asks questions. Then reporters report the questions and answers.' },
    { t: 'Fake news detector', m: 5, d: 'Read 3 headlines. Students report what each source claimed and ask whether it was true.' } ],
  exit: 'Report one question and one request someone made to you this week.' },

{ unit: 10, codes: ['10.2a', '10.2b'],
  t: 'He denied leaking it', sub: 'Reporting verbs (10.2a) + patterns with -ing and infinitive (10.2b)',
  brief: ['Each verb has its pattern: claim / refuse / threaten **to**; deny / admit / suggest **-ing**; urge / warn / encourage **sb to**; accuse sb **of -ing**; blame sb **for -ing**; apologize **for -ing**; insist **on -ing**.', 'Reporting verbs carry the attitude: he **claimed** (I doubt it), she **admitted** (it’s true and bad).', 'Learn them in pattern families, not one by one.'],
  goal: 'Students can report digital media stories with precise reporting verbs.',
  idea: 'Every reporting verb drags a pattern behind it. Learn the families.',
  map: [
    { k: '+ to', t: 'claim, refuse, threaten, agree', ex: 'The company {v:refused} {f:to comment}.' },
    { k: '+ -ing', t: 'deny, admit, suggest', ex: 'He {v:denied} {f:leaking} the data.' },
    { k: '+ sb + preposition + -ing', t: 'accuse of, blame for', ex: 'They {v:accused} him {f:of lying}.' } ],
  glue: 'The influencer {v:apologized} {f:for posting} the ad, but {v:denied} {f:taking} money.',
  legend: { f: 'pattern' },
  blocks: [
    { type: 'machine', t: 'Pick the pattern', nav: 'Patterns', lead: 'What was said → the reporting verb with its pattern.',
      btn: ['Report it'],
      cases: [
        { l: 'deny', st: ['“I didn’t leak anything.”', 'He {v:denied} {f:leaking} anything.'], say: ['Direct.', 'deny + -ing.'] },
        { l: 'claim', st: ['“Our product is the best.”', 'They {v:claimed} {f:to have} the best product.'], say: ['Direct.', 'claim + to.'] },
        { l: 'accuse', st: ['“You lied to the public!”', 'She {v:accused} him {f:of lying} to the public.'], say: ['Direct.', 'accuse + sb + of + -ing.'] },
        { l: 'urge', st: ['“Please, please update your password.”', 'Experts {v:urged} users {f:to update} their passwords.'], say: ['Direct.', 'urge + sb + to.'] },
        { l: 'apologize', st: ['“Sorry I posted the wrong photo.”', 'He {v:apologized} {f:for posting} the wrong photo.'], say: ['Direct.', 'apologize for + -ing.'] } ],
      rules: [{ k: 'suggest + -ing (or that)', ex: 'She {v:suggested} {f:checking} the source.', no: 'She suggested me to check.' }, { k: 'insist on -ing', ex: 'He {v:insisted} {f:on paying}.', no: 'He insisted to pay.' }],
      mnemo: 'Learn the verb with its tail: deny + -ing, claim + to, accuse + of.' },
    { type: 'pick', t: 'Choose the pattern', nav: 'Game', items: [
      ['The minister refused ___ the question.', ['to answer', 'answering'], 0, 'refuse + to.'], ['She admitted ___ the photo.', ['editing', 'to edit'], 0, 'admit + -ing.'],
      ['They blamed the app ___ the leak.', ['for', 'of'], 0, 'blame sb for.'], ['He threatened ___ the company.', ['to sue', 'suing'], 0, 'threaten + to.'],
      ['The teacher encouraged us ___ more.', ['to read', 'reading'], 0, 'encourage + sb + to.'], ['He insisted ___ the bill.', ['on paying', 'to pay'], 0, 'insist on + -ing.'] ] } ],
  pairs: [['{w:What} did the company {v:say} about the leak?', 'They {v:denied} {f:knowing} about it, but later {v:admitted} {f:making} mistakes.']],
  build: ['He {v:denied} {f:leaking} the data.', 'The company {v:refused} {f:to comment}.', 'They {v:accused} him {f:of lying}.', 'Experts {v:urged} users {f:to update} it.'],
  review: [{ c: 'PT2 10.1', t: 'reported questions and commands', ex: 'She asked {f:where} I lived.', q: 'What did your boss ask you to do this week?' }],
  life: [{ t: 'Marketing campaign report', l: ['The agency suggested targeting students and promised to double sales.'] }, { t: 'Online drama', l: ['The blogger apologized for misleading followers.'] }],
  magic: [
    { t: 'Scandal retell', m: 8, d: 'Groups get a short dialogue scandal and retell it with 6 different reporting verbs.' },
    { t: 'Verb families', m: 4, prep: 'cards', d: 'Teams sort reporting verb cards into to / -ing / sb + to / preposition families.' } ],
  exit: 'Report something from the news using two different reporting verbs.' },
]);
