/* Hooks & energizers for small classrooms: everyone stays in their seat. No running, jumping, shouting or moving
   furniture. Local and low prep. Each activity: id, t(itle), e(moji), k(ind), m(inutes), n (energy 1 calm · 2 lively),
   p(rep), w(ho), s(teps), l(anguage), v(ariation), tip, fig (the picture on the activity page, drawn by bankFig()). */
window.BANK_KINDS = {
  warmer:   { label: 'Warmers',    one: 'Warmer',    hue: 265 },
  energy:   { label: 'Energizers', one: 'Energizer', hue: 18 },
  speaking: { label: 'Speaking',   one: 'Speaking',  hue: 205 },
  vocab:    { label: 'Vocabulary', one: 'Vocabulary', hue: 150 },
  grammar:  { label: 'Grammar',    one: 'Grammar',   hue: 330 },
  team:     { label: 'Team games', one: 'Team game', hue: 42 },
  calm:     { label: 'Calm-down',  one: 'Calm-down', hue: 185 },
};
window.BANK = [
  // ---- warmers ----
  { id: 'name-chain', t: 'Name chain', e: '🔗', k: 'warmer', m: 5, n: 1, p: 'None', w: 'Whole class, in their seats',
    s: ['The first student says "I\'m Ali."', 'The next one repeats and adds: "You\'re Ali. I\'m Dilnoza."', 'Go along the rows. Each student repeats all the names before them.', 'Last student tries the whole class. Everyone helps with a quiet whisper.'],
    l: ['I\'m …', 'You\'re …', 'Sorry, what\'s your name again?'], v: 'Add a food: "I\'m Ali and I like plov."', tip: 'Perfect for the first two lessons with a new group.',
    fig: { type: 'chain', a: 'I\'m Ali.', b: 'You\'re Ali. I\'m Sara.', c: '…I\'m Timur!' } },
  { id: 'two-truths', t: 'Two truths and a lie', e: '🤥', k: 'warmer', m: 7, n: 1, p: 'None', w: 'Whole class or groups of four',
    s: ['Write three sentences about you on the board: two true, one false.', 'Students ask you one question each about the sentences.', 'They vote with fingers: 1, 2 or 3 for the lie.', 'Now students write their own three and play in fours.'],
    l: ['I think number 2 is a lie.', 'Really? When did you…?', 'No way!'], v: 'Use the lesson\'s grammar: three sentences in the past simple.', tip: 'Make your lie believable: "I have eaten horse meat at a wedding" works better than "I have been to the moon."',
    fig: { type: 'secret', a: '1? 2? 3?', b: 'Number 2!' } },
  { id: 'hands-up-if', t: 'Hands up if…', e: '✋', k: 'warmer', m: 5, n: 1, p: 'None', w: 'Whole class',
    s: ['Say "Hands up if you came by metro today."', 'Count the hands together in English.', 'Next: "Hands up if you had plov this week." "Hands up if you have a sister."', 'Last round: students give the sentences.'],
    l: ['Hands up if you…', 'Five of us…', 'Nobody!'], v: 'Report the result: "Most of us… / Some of us… / None of us…"', tip: 'Works as a quiet survey for every grammar point: "Hands up if you have ever…"',
    fig: { type: 'hands', a: 'Hands up if you came by metro!' } },
  { id: 'odd-one-out', t: 'Odd one out', e: '🧩', k: 'warmer', m: 5, n: 1, p: '4 words on the board', w: 'Pairs',
    s: ['Write four words: plov · lagman · manti · pizza.', 'Pairs choose the odd one out and find a reason.', 'Every reason is OK if it is in English: "Pizza, because it is Italian." "Manti, because you steam it."', 'Do three rounds with the lesson\'s words.'],
    l: ['… is the odd one out because…', 'It\'s different because…', 'I see it differently.'], v: 'Students make their own four for the class.', tip: 'Choose words with more than one good answer. The talk is the point.',
    fig: { type: 'board', a: 'plov · lagman · manti · pizza', b: 'Pizza, because…' } },
  { id: 'higher-lower', t: 'Higher or lower', e: '📈', k: 'warmer', m: 5, n: 2, p: 'A few prices or numbers', w: 'Whole class',
    s: ['Think of a price: "A non in the bazaar costs…"', 'Students guess. You answer only "Higher" or "Lower".', 'The class keeps guessing until they hit it.', 'Next: the age of the Kalta Minor, the metro fare, the population of Samarkand.'],
    l: ['Is it 5,000 sum?', 'Higher!', 'Lower!', 'That\'s it!'], v: 'A student thinks of the number and leads.', tip: 'Great for big numbers, prices and years.',
    fig: { type: 'board', a: '5,000 sum?', b: 'Higher!' } },
  { id: 'zoom-in', t: 'Zoom in', e: '🔍', k: 'warmer', m: 5, n: 1, p: 'A photo on the screen', w: 'Whole class',
    s: ['Show a tiny, very zoomed part of a photo (a tile from Registan, a corner of a bus).', 'Students guess: "It might be a…" "It could be…"', 'Zoom out a little. Guess again.', 'Show the whole photo. Who was closest?'],
    l: ['It might be…', 'It looks like…', 'I think it\'s…'], v: 'Use a photo from the lesson\'s topic so the guess leads straight into it.', tip: 'Free, fast and works with any topic.',
    fig: { type: 'board', a: '🔍 ?', b: 'It might be a door!' } },
  // ---- energizers (seated) ----
  { id: 'teacher-says', t: 'Teacher says, desk version', e: '🙋', k: 'energy', m: 4, n: 2, p: 'None', w: 'Whole class',
    s: ['Give quick desk commands: "Teacher says touch your nose." "Teacher says open your book."', 'Without "Teacher says", nobody moves.', 'Anyone who moves by mistake gives the next command.', 'Speed up for the last round.'],
    l: ['Touch your…', 'Open / close…', 'Point to…', 'Don\'t…'], v: 'Use the lesson\'s verbs: "Teacher says write your name in the air."', tip: 'Only hands, heads and books move. Nobody stands.',
    fig: { type: 'mime', a: 'Teacher says touch your nose!' } },
  { id: 'opinion-fingers', t: 'Opinion fingers', e: '🖐️', k: 'energy', m: 5, n: 1, p: 'A few statements', w: 'Whole class',
    s: ['Read a statement: "Plov is the best food in the world."', 'Everyone shows 1–5 fingers: 1 = totally disagree, 5 = totally agree.', 'Ask a 1 and a 5 to explain.', 'Three or four statements, then students write one.'],
    l: ['I totally agree because…', 'I partly agree.', 'I don\'t agree at all.'], v: 'Use it before a debate to make balanced teams.', tip: 'Everyone answers, nobody stands, and the quiet ones get counted too.',
    fig: { type: 'fingers', a: 'Plov is the best food!' } },
  { id: 'traffic-cards', t: 'Traffic-light cards', e: '🚦', k: 'energy', m: 5, n: 1, p: 'Green, yellow and red paper for each student', w: 'Whole class',
    s: ['Each student has a green, a yellow and a red card.', 'Read a sentence. Green = correct, red = wrong, yellow = not sure.', 'Everyone shows a card at the same time.', 'A red card explains the mistake.'],
    l: ['It\'s wrong because…', 'It should be…', 'I\'m not sure.'], v: 'Use them for opinions too: green = agree, red = disagree.', tip: 'Make the cards once and keep them in a box for the whole term.',
    fig: { type: 'cards', a: 'She go to school.' } },
  { id: 'pass-the-pen', t: 'Pass the pen', e: '🖊️', k: 'energy', m: 5, n: 2, p: 'One pen', w: 'Whole class, along the rows',
    s: ['Only the person holding the pen may speak.', 'Say a category: "Things in a kitchen."', 'The pen goes along the row; each person says a new word in 5 seconds, then passes it.', 'No word in 5 seconds? Start a new category.'],
    l: ['A spoon!', 'Pass!', 'My turn.'], v: 'Make it a sentence chain: each person adds one word.', tip: 'The pen keeps the room quiet: one voice at a time.',
    fig: { type: 'pass', a: '🖊️' } },
  { id: 'stop-the-bus', t: 'Stop the bus', e: '🚌', k: 'energy', m: 7, n: 2, p: 'Paper', w: 'Pairs',
    s: ['Pairs draw a table: country · food · job · animal.', 'Say a letter: "S!"', 'Pairs fill a word for each column. The first pair says "Stop the bus!" (in a normal voice).', 'Check answers: 1 point each, 2 if no other pair has it.'],
    l: ['Stop the bus!', 'Is that a real word?', 'How do you spell it?'], v: 'Use the unit\'s categories: jobs, verbs, adjectives.', tip: 'Fast, quiet and every pair writes.',
    fig: { type: 'write', a: 'S: Spain · samsa · singer' } },
  { id: 'air-spelling', t: 'Air spelling', e: '✍️', k: 'energy', m: 4, n: 2, p: 'None', w: 'Pairs',
    s: ['Student A writes a word in the air with a finger, big and slow.', 'Student B reads it and says it.', 'Swap. Use the words from today.', 'Hard round: write it backwards.'],
    l: ['Is it…?', 'Again, slowly, please.', 'Yes!'], v: 'Write on your partner\'s palm with a finger instead.', tip: 'Wakes a tired class up in two minutes without anyone leaving their seat.',
    fig: { type: 'pair', a: '✍️ …', b: 'Is it "market"?' } },
  { id: 'mirror-mime', t: 'Mirror mime', e: '🪞', k: 'energy', m: 4, n: 2, p: 'None', w: 'Pairs, facing each other',
    s: ['Pairs sit face to face. A is the person, B is the mirror.', 'A slowly mimes a morning routine with hands and face; B copies.', 'B says what A is doing: "You\'re brushing your teeth."', 'Swap.'],
    l: ['You\'re …ing.', 'Now you\'re…', 'Slower, please!'], v: 'Mime jobs or sports and use the present progressive.', tip: 'Only hands and faces move, so it works in any room.',
    fig: { type: 'pair', a: '🪥', b: 'You\'re brushing your teeth!' } },
  // ---- speaking ----
  { id: 'find-someone-fours', t: 'Find someone who… in fours', e: '🔎', k: 'speaking', m: 8, n: 2, p: 'A short list on the board', w: 'Groups of four (turn around to the desk behind)',
    s: ['Write 6 prompts: "…has been to Samarkand", "…can cook manti", "…gets up before 6".', 'Groups of four turn their chairs to the desk behind.', 'They ask each other and write names.', 'Report: "Aziz can cook manti, but none of us gets up before 6."'],
    l: ['Have you ever…?', 'Can you…?', 'Do you…?', 'Me too! / Not me.'], v: 'Then swap one person between groups for a second round.', tip: 'All the speaking of a mingle without anyone walking around.',
    fig: { type: 'four', a: 'Can you cook manti?', b: 'Yes, I can!' } },
  { id: 'would-you-rather', t: 'Would you rather…?', e: '⚖️', k: 'speaking', m: 6, n: 1, p: 'A few questions', w: 'Whole class, then pairs',
    s: ['Ask: "Would you rather eat plov every day or never again?"', 'Students show A or B on their fingers.', 'Pairs explain their choice with one reason.', 'Pairs make one new question for the class.'],
    l: ['I\'d rather… because…', 'I wouldn\'t… because…', 'That\'s a hard one!'], v: 'Use it for second conditional: "If I had to choose, I would…"', tip: 'Funny questions get more English than serious ones.',
    fig: { type: 'cards', a: 'Plov every day or never again?', choice: 1 } },
  { id: 'hot-seat', t: 'Hot seat', e: '🔥', k: 'speaking', m: 8, n: 2, p: 'Name cards (famous people or characters)', w: 'Whole class',
    s: ['One student secretly becomes a famous person (Amir Temur, a footballer, a singer).', 'They stay at their desk; the class asks yes / no questions.', 'They answer in character: "Yes, I am. No, I don\'t."', 'After 10 questions the class guesses.'],
    l: ['Are you…?', 'Do you…?', 'Did you live…?', 'Are you a…?'], v: 'The person answers any question, not only yes / no.', tip: 'No one comes to the front: the "seat" is wherever the student sits.',
    fig: { type: 'secret', a: 'Are you a singer?', b: 'No, I\'m not.' } },
  { id: 'just-a-minute', t: 'Just a minute', e: '⏱️', k: 'speaking', m: 8, n: 2, p: 'A timer, topic cards', w: 'Pairs',
    s: ['Give a topic: "My favourite place in Tashkent."', 'A talks for one minute. B counts every "umm" quietly on paper.', 'Swap with a new topic.', 'Try again: can you get fewer "umms"?'],
    l: ['Well, …', 'Another thing is…', 'For example, …'], v: 'Make the topics from today\'s vocabulary.', tip: 'Fluency practice for the whole class at once, in pairs, without noise from the front.',
    fig: { type: 'pair', a: 'My favourite place is…', b: '⏱ 0:42', timer: 1 } },
  { id: 'spot-the-difference', t: 'Spot the difference', e: '🖼️', k: 'speaking', m: 8, n: 1, p: 'Two similar pictures (A and B)', w: 'Pairs, back to back or with books up',
    s: ['A and B get two pictures with 6 small differences.', 'They don\'t show them. They describe and ask.', '"In my picture there are two cats." "In mine there\'s only one!"', 'They mark each difference.'],
    l: ['In my picture there is / are…', 'Is there a…?', 'Where is the…?'], v: 'Draw two quick versions of the classroom on the board.', tip: 'A book standing up between partners is enough of a wall.',
    fig: { type: 'pair', a: 'There are two cats.', b: 'Only one in mine!', wall: 1 } },
  { id: 'role-interview', t: 'Role-card interview', e: '🎤', k: 'speaking', m: 10, n: 2, p: 'Role cards', w: 'Pairs',
    s: ['A is a journalist; B is a famous person from a card (a chef, an astronaut, a footballer).', 'A asks 6 questions; B answers in character.', 'Swap roles with new cards.', 'Two pairs perform from their seats.'],
    l: ['What\'s a normal day like for you?', 'How long have you…?', 'What\'s next for you?'], v: 'Use the unit\'s question form as the rule: every question in the present perfect.', tip: 'Give the "famous person" one funny secret to reveal.',
    fig: { type: 'pair', a: 'What\'s a normal day like?', b: 'I cook for 500 people!' } },
  { id: 'story-chain', t: 'Story chain', e: '📜', k: 'speaking', m: 6, n: 1, p: 'None', w: 'Rows',
    s: ['Start a story: "Last Saturday, Bobur went to the Chorsu bazaar…"', 'Each student in the row adds one sentence.', 'Use a word from today in every sentence.', 'The last student finishes the story.'],
    l: ['Then…', 'Suddenly…', 'In the end…'], v: 'Each sentence must start with the last word of the sentence before.', tip: 'Write the best story on the board and fix it together.',
    fig: { type: 'chain', a: 'Bobur went to Chorsu…', b: 'Suddenly…', c: 'In the end…' } },
  { id: 'mini-debate', t: 'Mini debate in fours', e: '🗣️', k: 'speaking', m: 10, n: 2, p: 'One statement', w: 'Groups of four',
    s: ['Write: "Students should not have homework."', 'In each four: two for, two against. One minute to plan.', 'Each person speaks for 30 seconds in turn.', 'The group agrees on a final answer and reports one sentence.'],
    l: ['In my opinion…', 'I see your point, but…', 'On the other hand…'], v: 'Swap sides halfway.', tip: 'A clear speaking order keeps the noise low.',
    fig: { type: 'four', a: 'In my opinion…', b: 'I see your point, but…' } },
  { id: 'describe-draw', t: 'Describe and draw', e: '🎨', k: 'speaking', m: 8, n: 1, p: 'Simple pictures', w: 'Pairs',
    s: ['A has a simple picture (a house, a tree, a minaret). B has a blank paper.', 'A describes; B draws without looking.', 'Compare and laugh.', 'Swap.'],
    l: ['In the middle there\'s…', 'On the left / right…', 'It\'s bigger than…'], v: 'Use prepositions or shapes from today\'s lesson.', tip: 'Prepositions practice that feels like a game.',
    fig: { type: 'draw', a: 'On the left there\'s a tall tower…' } },
  // ---- vocabulary ----
  { id: 'taboo', t: 'Taboo', e: '🚫', k: 'vocab', m: 8, n: 2, p: 'Word cards with 3 forbidden words', w: 'Teams at their desks',
    s: ['A student gets a card: "PLOV" (forbidden: rice, meat, food).', 'They explain it to their own team without the forbidden words.', 'One minute per turn; one point for each word.', 'Teams take turns.'],
    l: ['It\'s a kind of…', 'You use it for…', 'It\'s the opposite of…'], v: 'Let teams make the cards from the unit\'s vocabulary.', tip: 'Explaining a word is the best way to remember it.',
    fig: { type: 'secret', a: 'PLOV ✗ rice ✗ meat', b: 'We eat it at weddings!' } },
  { id: 'word-chain', t: 'Word chain', e: '⛓️', k: 'vocab', m: 5, n: 2, p: 'None', w: 'Rows',
    s: ['Say a word: "apple".', 'The next student says a word starting with its last letter: "egg".', 'Go along the row. 5 seconds each.', 'No repeats.'],
    l: ['Apple, egg, garden…', 'Pass!'], v: 'Only words from the unit, or only verbs.', tip: 'Write the chain on the board as it grows; it becomes a spelling check.',
    fig: { type: 'chain', a: 'apple', b: 'egg', c: 'garden' } },
  { id: 'a-to-z', t: 'A to Z race', e: '🔤', k: 'vocab', m: 6, n: 2, p: 'Paper', w: 'Teams at their desks',
    s: ['Topic: "Food."', 'Teams write one word for every letter, A to Z, in 3 minutes.', 'Read them out. Unique words get 2 points.', 'Hard letters (Q, X, Z) get a bonus.'],
    l: ['A for apple…', 'Is there a food with X?', 'How do you spell…?'], v: 'Topics: jobs, places in a city, adjectives.', tip: 'It is a race on paper, so it is quiet.',
    fig: { type: 'teams', a: 'A apple · B bread · C carrot…' } },
  { id: 'spelling-ping-pong', t: 'Spelling ping-pong', e: '🏓', k: 'vocab', m: 5, n: 2, p: 'Word list', w: 'Pairs',
    s: ['A says the first letter of a word, B the second, A the third…', 'They spell a word from today together, letter by letter.', 'A mistake? Start again.', 'Count the words they finish in 2 minutes.'],
    l: ['M… A… R… K…', 'No, it\'s E!', 'Again!'], v: 'Try it with the whole row.', tip: 'Quiet, fast spelling practice; no paper needed.',
    fig: { type: 'pair', a: 'M… R… E…', b: 'A… K… T!' } },
  { id: 'mind-map', t: 'Mind map race', e: '🧠', k: 'vocab', m: 6, n: 1, p: 'Paper', w: 'Teams at their desks',
    s: ['Write a topic in a circle: "City life."', 'Teams make a mind map in 3 minutes: words, phrases, examples.', 'Teams swap papers and add one more idea.', 'Collect the best words on the board.'],
    l: ['What about…?', 'That goes with…', 'Another word for…'], v: 'Start the unit with it; check it again at the end of the unit.', tip: 'Shows you what students already know.',
    fig: { type: 'teams', a: 'CITY LIFE → traffic · metro · noise' } },
  { id: 'memory-board', t: 'Memory board', e: '🧠', k: 'vocab', m: 5, n: 1, p: '12 words on the board', w: 'Pairs',
    s: ['Write 12 words from today on the board.', 'Students look for 30 seconds.', 'Cover or erase the board.', 'Pairs write as many as they remember, with correct spelling.'],
    l: ['I remember…', 'Was there…?', 'How do you spell…?'], v: 'Erase one word at a time; the class says which one is gone.', tip: 'A quiet review at the end of a lesson.',
    fig: { type: 'board', a: 'bazaar · cheap · noisy · crowded…', b: '30 s!' } },
  { id: 'hangman-sentence', t: 'Sentence hangman', e: '➖', k: 'vocab', m: 6, n: 1, p: 'A sentence', w: 'Whole class',
    s: ['Draw dashes for a sentence from today: "_ _ _ _  _ _ _ _ _ _  _ _  _ _ _ _ _".', 'Students guess letters from their seats.', 'Instead of a hanging man, draw a teapot: 8 wrong guesses and it\'s full.', 'Who can guess the sentence first?'],
    l: ['Is there an E?', 'Is it…?', 'I know the sentence!'], v: 'Use a sentence that shows today\'s grammar.', tip: 'The teapot is friendlier than a hanging man.',
    fig: { type: 'board', a: '_ _ _ _   _ _ _ _ _ _', b: 'Is there an E?' } },
  // ---- grammar ----
  { id: 'sentence-auction', t: 'Sentence auction', e: '🔨', k: 'grammar', m: 10, n: 2, p: '10 sentences, some wrong', w: 'Teams at their desks',
    s: ['Each team has 100,000 (pretend) sum.', 'Show a sentence. Teams bid for it if they think it is correct.', 'The highest bid buys it.', 'At the end, reveal: correct sentences keep their value, wrong ones are lost.'],
    l: ['20,000!', 'It\'s correct because…', 'It\'s wrong; it should be…'], v: 'Let teams correct wrong sentences to win half their money back.', tip: 'Students argue about grammar, which is the point.',
    fig: { type: 'teams', a: 'She has lived here since 2019. 💰20,000' } },
  { id: 'jumbled-envelopes', t: 'Jumbled sentences', e: '✉️', k: 'grammar', m: 8, n: 1, p: 'Envelopes with cut-up sentences', w: 'Pairs or fours',
    s: ['Each envelope has a sentence cut into words.', 'Pairs put it in order on the desk.', 'When they finish, they write it and swap envelopes with the next pair.', 'Check all sentences on the board.'],
    l: ['This goes first.', 'Where is the verb?', 'Is it correct now?'], v: 'Add one extra word that doesn\'t belong.', tip: 'Questions with a helping verb are great for this.',
    fig: { type: 'four', a: 'Where / you / do / live ?', b: 'Where do you live?' } },
  { id: 'mistake-hunt', t: 'Mistake hunt', e: '🕵️', k: 'grammar', m: 6, n: 1, p: 'A short text with 5 mistakes', w: 'Pairs',
    s: ['Show a short text (a message from a friend) with 5 grammar mistakes.', 'Pairs find and fix them.', 'Check: each pair fixes one.', 'Collect real mistakes from their writing next time.'],
    l: ['There\'s a mistake in line 2.', 'It should be…', 'Because…'], v: 'Use real, anonymous mistakes from the class.', tip: 'Students love finding the teacher\'s "mistakes".',
    fig: { type: 'board', a: 'Yesterday I go to the bazaar…', b: 'It should be "went"!' } },
  { id: 'questions-only', t: 'Questions only', e: '❓', k: 'grammar', m: 5, n: 2, p: 'None', w: 'Pairs',
    s: ['Pairs have a conversation using only questions.', '"Where are you going?" "Why do you want to know?" "Can\'t I ask?"', 'A sentence that is not a question, or a pause of 3 seconds, loses.', 'Winners play winners.'],
    l: ['Why…?', 'Do you think…?', 'Isn\'t it…?'], v: 'Set a situation: at the bazaar, at the doctor\'s.', tip: 'Great for question forms and quick thinking.',
    fig: { type: 'pair', a: 'Where are you going?', b: 'Why do you ask?' } },
  { id: 'time-hands', t: 'Time hands', e: '👉', k: 'grammar', m: 4, n: 1, p: 'None', w: 'Whole class',
    s: ['Past = thumb over your shoulder, now = point down, future = point forward.', 'Say a sentence: "I\'m going to visit Bukhara."', 'Everyone points at the same time.', 'Then students say sentences for the class to point.'],
    l: ['That\'s the past.', 'That\'s now.', 'That\'s the future.'], v: 'Add "finished" vs "up to now" for the present perfect.', tip: 'A silent, seated check of tense meaning.',
    fig: { type: 'hands', a: 'I\'m going to visit Bukhara.', point: 1 } },
  // ---- team games ----
  { id: 'paper-quiz', t: 'Paper quiz', e: '📝', k: 'team', m: 10, n: 2, p: 'Paper for each team', w: 'Teams at their desks',
    s: ['Ask a question about today\'s lesson.', 'Teams write the answer on paper and hold it up when you count to 3.', 'Correct answers score a point.', 'The last question is worth 3 points.'],
    l: ['Ready? 1, 2, 3, show!', 'We think…', 'Is spelling important?'], v: 'Teams write the last 3 questions for another team.', tip: 'Everyone answers at once, so there is no shouting.',
    fig: { type: 'teams', a: 'Q3: past of "buy"?', b: 'bought' } },
  { id: 'grammar-xo', t: 'Grammar noughts and crosses', e: '⭕', k: 'team', m: 8, n: 2, p: 'A 3×3 grid on the board', w: 'Two teams',
    s: ['Draw a 3×3 grid with a word in each square (yet, since, ago…).', 'A team chooses a square and makes a correct sentence with the word.', 'Correct = their X or O.', 'Three in a row wins.'],
    l: ['Square 5, please.', 'Our sentence is…', 'Is that correct?'], v: 'Put questions in the squares instead of words.', tip: 'The teacher writes on the board, so students stay seated.',
    fig: { type: 'xo' } },
  { id: 'paper-pictionary', t: 'Paper pictionary', e: '✏️', k: 'team', m: 8, n: 2, p: 'Paper, word cards', w: 'Teams at their desks',
    s: ['One student per team gets the same word card.', 'They draw it on paper for their team. No letters, no numbers.', 'The first team to say the word (normal voice!) scores.', 'Change the drawer every round.'],
    l: ['Is it a…?', 'It looks like…', 'Got it!'], v: 'Draw phrases: "take a photo", "miss the bus".', tip: 'Drawing at the desk instead of at the board keeps everyone in their seats.',
    fig: { type: 'draw', a: 'Is it a bus?' } },
  { id: 'twenty-questions', t: '20 questions', e: '🤔', k: 'team', m: 8, n: 1, p: 'None', w: 'Whole class',
    s: ['Think of a thing from today\'s topic.', 'The class has 20 yes / no questions to find it.', 'Count the questions on the board.', 'The student who guesses thinks of the next thing.'],
    l: ['Is it bigger than a…?', 'Can you eat it?', 'Is it in this room?'], v: 'Only questions with "Can…?" or "Is it…?" for lower levels.', tip: 'Calm, full of question forms.',
    fig: { type: 'secret', a: 'Can you eat it?', b: 'Yes!' } },
  { id: 'word-bingo', t: 'Word bingo', e: '🎱', k: 'team', m: 8, n: 1, p: 'Paper', w: 'Whole class',
    s: ['Students draw a 3×3 grid and write 9 words from the unit.', 'You read definitions, not the words: "a place where you buy fruit".', 'They cross the word if they have it.', 'Three in a row: say "Bingo" and read the words back.'],
    l: ['Bingo!', 'Can you repeat that?', 'Is it…?'], v: 'Students read the definitions.', tip: 'A quiet favourite. Good for the last 10 minutes.',
    fig: { type: 'write', a: 'bazaar ✗ · cheap · market ✗' } },
  // ---- calm-down ----
  { id: 'sound-story', t: 'Sound story', e: '🎧', k: 'calm', m: 6, n: 1, p: 'A sound clip', w: 'Whole class',
    s: ['Students close their eyes.', 'Play 30 seconds of sounds (a bazaar, rain, a train).', 'Pairs write where they are and what is happening.', 'Share three ideas.'],
    l: ['I think we are at…', 'Someone is…', 'I can hear…'], v: 'Use it to start a writing task.', tip: 'Calms a class after a lively activity.',
    fig: { type: 'listen' } },
  { id: 'mini-dictogloss', t: 'Mini dictogloss', e: '👂', k: 'calm', m: 8, n: 1, p: 'A short text', w: 'Pairs',
    s: ['Read a short text (3 sentences) twice at normal speed.', 'Students write only key words.', 'Pairs rebuild the text together.', 'Show the original and compare.'],
    l: ['What did she say after…?', 'I think it was…', 'Let\'s check.'], v: 'Use a text that is full of today\'s grammar.', tip: 'Listening, grammar and writing in one quiet task.',
    fig: { type: 'write', a: 'key words: bazaar · Sunday · cheap' } },
  { id: 'one-minute-journal', t: 'One-minute journal', e: '📓', k: 'calm', m: 4, n: 1, p: 'Notebooks', w: 'Everyone alone',
    s: ['Write a prompt: "Today I learned…" or "This week I…"', 'Everyone writes for one minute without stopping.', 'Volunteers read one sentence.', 'Collect them sometimes to see what they understood.'],
    l: ['Today I learned…', 'I\'m still not sure about…'], v: 'Use the lesson\'s grammar as the prompt.', tip: 'A calm end to the lesson and a free check for you.',
    fig: { type: 'write', a: 'Today I learned…', timer: 1 } },
  { id: 'quiet-count', t: 'Quiet countdown', e: '🌙', k: 'calm', m: 3, n: 1, p: 'None', w: 'Whole class',
    s: ['Everyone sits back and closes their eyes.', 'Count down slowly from 10 to 1 in English, breathing in and out.', 'At 1, students open their eyes and say one word about how they feel.', 'Then go straight to the next task.'],
    l: ['I feel calm / tired / ready.'], v: 'Students lead the count in a whisper.', tip: 'Use it after a test or before a listening.',
    fig: { type: 'listen', a: '10… 9… 8…' } },
];

/* ---------- the picture on each activity page: seated stick figures, desks, bubbles, cards (pure SVG, no images) ---------- */
window.bankFig = (fig, hue = 205) => {
  if (!fig) return '';
  const E = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const ink = 'var(--text)', acc = `hsl(${hue} 60% 48%)`, soft = `hsl(${hue} 70% 92%)`;
  const P = [];
  // a seated person: head, body, legs bent on a chair; arm: down | up | hold | write | wide | point | finger
  const person = (x, y, arm = 'down', o = {}) => {
    const hx = x, hy = y - 40, sx = x, sy = y - 31, hip = y - 8;
    let a = '';
    if (arm === 'up') a = `M${sx} ${sy + 4}l13 -8l2 -22M${sx} ${sy + 4}l-9 10`;
    else if (arm === 'hold') a = `M${sx} ${sy + 4}l9 -14M${sx} ${sy + 4}l-9 -14`;
    else if (arm === 'write') a = `M${sx} ${sy + 4}l12 9M${sx} ${sy + 4}l-6 12`;
    else if (arm === 'wide') a = `M${sx} ${sy + 4}l14 -6M${sx} ${sy + 4}l-14 -6`;
    else if (arm === 'point') a = `M${sx} ${sy + 4}l15 2M${sx} ${sy + 4}l-6 12`;
    else if (arm === 'finger') a = `M${sx} ${sy + 4}l7 -16M${sx} ${sy + 4}l-6 12`;
    else a = `M${sx} ${sy + 4}l8 12M${sx} ${sy + 4}l-8 12`;
    const dir = o.left ? -1 : 1;
    P.push(`<g stroke="${o.c || ink}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="M${x - 9 * dir} ${y - 4}v18M${x - 9 * dir} ${y - 4}h20" stroke-width="2" opacity=".45"/>
      <circle cx="${hx}" cy="${hy}" r="7.5" fill="var(--card)"/><path d="M${sx} ${sy}V${hip}M${sx} ${hip}l${11 * dir} 0l0 14"/><path d="${a}"/></g>`);
    if (o.eyes === 'closed') P.push(`<path d="M${hx - 4} ${hy}h3M${hx + 1} ${hy}h3" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`);
  };
  const desk = (x, y, w) => P.push(`<path d="M${x} ${y}h${w}M${x + 4} ${y}v20M${x + w - 4} ${y}v20" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" opacity=".55" fill="none"/>`);
  const bubble = (x, y, t, o = {}) => { if (!t) return; const s = E(t), w = Math.min(176, Math.max(40, s.length * 6.1 + 18)), h = 26, bx = Math.max(4, Math.min(316 - w, x - w / 2));
    P.push(`<g><rect x="${bx}" y="${y - h}" width="${w}" height="${h}" rx="12" fill="${o.fill || 'var(--card)'}" stroke="${o.c || acc}" stroke-width="1.8"/>
      <path d="M${x - 5} ${y - 1}l4 8l5 -8" fill="${o.fill || 'var(--card)'}" stroke="${o.c || acc}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${x - 4} ${y - 1.8}h8" stroke="${o.fill || 'var(--card)'}" stroke-width="2.4"/>
      <text x="${bx + w / 2}" y="${y - 9}" text-anchor="middle" font-size="11" font-weight="650" fill="${ink}">${s.length > 28 ? s.slice(0, 27) + '…' : s}</text></g>`); };
  const card = (x, y, col, t) => P.push(`<g><rect x="${x - 9}" y="${y - 13}" width="18" height="13" rx="2.5" fill="${col}" stroke="${ink}" stroke-width="1.2"/>${t ? `<text x="${x}" y="${y - 3}" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">${E(t)}</text>` : ''}</g>`);
  const board = (x, y, w, h, t) => P.push(`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${soft}" stroke="${acc}" stroke-width="2"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="${ink}">${E(t).slice(0, 34)}</text></g>`);
  const arrow = (x1, y1, x2, y2) => P.push(`<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 18} ${x2} ${y2}" stroke="${acc}" stroke-width="2" fill="none" stroke-dasharray="4 4" marker-end="url(#bfA)"/>`);
  const timer = (x, y) => P.push(`<g stroke="${acc}" stroke-width="2" fill="none"><circle cx="${x}" cy="${y}" r="10"/><path d="M${x} ${y}v-6M${x} ${y}l4 3M${x - 3} ${y - 14}h6"/></g>`);
  const f = fig;
  switch (f.type) {
    case 'pair': desk(118, 130, 84); person(100, 150, 'down'); person(220, 150, f.timer ? 'point' : 'down', { left: 1 });
      if (f.wall) P.push(`<rect x="156" y="98" width="8" height="32" rx="2" fill="${soft}" stroke="${acc}" stroke-width="1.6"/>`);
      bubble(96, 92, f.a); bubble(226, 62, f.b); if (f.timer) timer(160, 118); break;
    case 'four': desk(92, 132, 136); [[78, 150, 0], [134, 150, 0], [186, 150, 1], [242, 150, 1]].forEach(([x, y, l], i) => person(x, y, i === 0 ? 'point' : 'down', { left: l }));
      bubble(80, 90, f.a); bubble(240, 62, f.b); break;
    case 'chain': [60, 130, 200, 270].forEach((x, i) => { person(x, 158, 'down'); }); desk(30, 138, 260);
      bubble(60, 96, f.a); bubble(160, 66, f.b); bubble(270, 96, f.c || '…'); arrow(78, 100, 120, 70); arrow(200, 70, 252, 100); break;
    case 'pass': [60, 130, 200, 270].forEach(x => person(x, 158, 'hold')); desk(30, 138, 260);
      P.push(`<text x="96" y="108" font-size="20" text-anchor="middle">${E(f.a || '🖊️')}</text>`); arrow(70, 110, 118, 110); arrow(140, 110, 188, 110); arrow(210, 110, 258, 110); break;
    case 'cards': bubble(160, 40, f.a); desk(30, 138, 260);
      [[70, 'hsl(140 55% 42%)', f.choice ? 'A' : '✓'], [160, 'hsl(45 90% 50%)', f.choice ? 'B' : '?'], [250, 'hsl(5 70% 50%)', f.choice ? 'A' : '✗']].forEach(([x, c, t]) => { person(x, 158, 'hold'); card(x, 115, c, t); }); break;
    case 'hands': board(30, 14, 260, 36, f.a); desk(30, 138, 260); [60, 130, 200, 270].forEach((x, i) => person(x, 158, f.point ? (i % 2 ? 'point' : 'finger') : (i === 2 ? 'down' : 'up'))); break;
    case 'fingers': bubble(160, 40, f.a); desk(30, 138, 260);
      [[70, 5], [160, 3], [250, 1]].forEach(([x, n]) => { person(x, 158, 'finger'); P.push(`<text x="${x + 10}" y="104" font-size="13" font-weight="800" fill="${acc}">${n}</text>`); }); break;
    case 'board': board(40, 10, 240, 40, f.a); P.push(`<g stroke="${ink}" stroke-width="2.4" stroke-linecap="round" fill="none"><circle cx="300" cy="62" r="7.5" fill="var(--card)"/><path d="M300 70v34M300 104l-8 26M300 104l8 26M300 78l-16 -14M300 78l8 12"/></g>`);
      desk(30, 140, 230); [60, 145, 230].forEach(x => person(x, 160, 'write')); bubble(145, 104, f.b); break;
    case 'teams': [[20, 'A'], [170, 'B']].forEach(([x, t]) => { desk(x, 132, 130); person(x + 30, 152, 'write'); person(x + 100, 152, 'write', { left: 1 });
      P.push(`<rect x="${x + 48}" y="120" width="34" height="11" rx="2" fill="var(--card)" stroke="${acc}" stroke-width="1.4"/><text x="${x + 65}" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="${acc}">Team ${t}</text>`); });
      board(40, 8, 240, 34, f.a); if (f.b) bubble(260, 84, f.b); break;
    case 'secret': desk(30, 138, 260); person(70, 158, 'hold'); card(88, 112, acc, '?'); [160, 250].forEach(x => person(x, 158, 'up'));
      bubble(205, 70, f.a); bubble(70, 96, f.b, { c: 'hsl(140 55% 42%)' }); break;
    case 'mime': board(60, 10, 200, 36, f.a); desk(30, 138, 260); [60, 130, 200, 270].forEach((x, i) => person(x, 158, ['wide', 'finger', 'wide', 'up'][i])); break;
    case 'write': desk(30, 138, 260); [70, 160, 250].forEach(x => { person(x, 158, 'write'); P.push(`<rect x="${x + 4}" y="128" width="20" height="9" rx="1.5" fill="var(--card)" stroke="${ink}" stroke-width="1.2"/>`); });
      bubble(160, 70, f.a); if (f.timer) timer(285, 36); break;
    case 'draw': desk(118, 130, 84); person(100, 150, 'point'); person(220, 150, 'write', { left: 1 });
      P.push(`<g transform="translate(190 96)" stroke="${acc}" stroke-width="1.8" fill="none"><rect x="0" y="0" width="34" height="30" rx="3" fill="var(--card)"/><path d="M8 24V10l9 -6l9 6v14M14 24v-6h6v6"/></g>`);
      bubble(96, 90, f.a); break;
    case 'xo': P.push(`<g stroke="${acc}" stroke-width="2.4" fill="none"><path d="M124 18v96M160 18v96M100 50h96M100 82h96"/><path d="M108 24l10 18M118 24l-10 18" stroke="${ink}"/><circle cx="142" cy="66" r="9" stroke="${ink}"/><path d="M168 88l10 18M178 88l-10 18" stroke="${ink}"/></g>
      <text x="112" y="104" font-size="10" font-weight="700" fill="${ink}">yet</text><text x="176" y="40" font-size="10" font-weight="700" fill="${ink}">since</text>`);
      desk(20, 150, 90); desk(210, 150, 90); person(50, 170, 'up'); person(250, 170, 'down', { left: 1 }); break;
    case 'listen': desk(30, 138, 260); [70, 160, 250].forEach(x => person(x, 158, 'down', { eyes: 'closed' }));
      P.push(`<g fill="${acc}" font-size="16"><text x="110" y="70">♪</text><text x="200" y="56">♫</text><text x="150" y="40">♪</text></g>`); if (f.a) bubble(160, 100, f.a); break;
  }
  return `<svg class="bfig" viewBox="0 0 320 180" role="img" aria-label="How it looks"><defs><marker id="bfA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0l10 5l-10 5z" fill="${acc}"/></marker></defs>${P.join('')}</svg>`;
};
