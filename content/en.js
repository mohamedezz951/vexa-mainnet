window.VEXA = window.VEXA || {};
window.VEXA.en = {
  name: "English",
  levels: {
    A1: {
      reading: [
        { t: "Reading your first sentences",
          intro: "English sentences usually follow one order: subject, then verb, then the rest.",
          pts: ["Every sentence needs a subject: I, you, he, she, it, we, they.",
                "A complete sentence can be very short: I work. She sleeps."],
          ex: [["I drink water.", "Subject I, verb drink, object water."],
               ["She lives in Cairo.", "Subject she, verb lives, place Cairo."]],
          quiz: [
            { q: "Which word is the verb in: We study English?", o: ["We", "study", "English"], a: 1 },
            { q: "Which one is a complete sentence?", o: ["Water every day.", "He sleeps.", "Very tired."], a: 1 },
            { q: "Type the missing verb: I ___ a teacher. (the verb to be)", ans: ["am"] }
          ] },
        { t: "Finding the main idea",
          intro: "A short text has one main idea. The other sentences give details about it.",
          pts: ["Read the first sentence, it often states the main idea.",
                "Ask yourself: what is this text mostly about?"],
          ex: [["My family is small. I have one brother. He is ten.", "Main idea: a small family. Details: one brother, his age."],
               ["This shop sells fruit. It opens at eight.", "Main idea: what the shop sells."]],
          quiz: [
            { q: "Text: I study English every evening. I listen and I read. What is the main idea?", o: ["The evening", "Studying English", "Reading books"], a: 1 },
            { q: "Where does the main idea usually appear?", o: ["In the first sentence", "In the last word", "Nowhere"], a: 0 },
            { q: "Type the word that means the most important idea of a text.", ans: ["main idea", "main"] }
          ] }
      ],
      writing: [
        { t: "Writing simple sentences",
          intro: "English writing starts with a capital letter and ends with a full stop.",
          pts: ["Capitalise the first word and names: Ahmed lives in Cairo.",
                "Questions end with a question mark: Where do you live?"],
          ex: [["My name is Sara.", "Capital M, capital S, full stop at the end."],
               ["Do you speak English?", "A question ends with a question mark."]],
          quiz: [
            { q: "Which sentence is written correctly?", o: ["my name is omar", "My name is Omar.", "My Name Is Omar"], a: 1 },
            { q: "What does a question end with?", o: ["A full stop", "A question mark", "A comma"], a: 1 },
            { q: "Type the pronoun that is always written with a capital letter.", ans: ["i"] }
          ] },
        { t: "Joining ideas with and, but, because",
          intro: "Three small words join two ideas: and adds, but contrasts, because explains.",
          pts: ["I am tired and hungry. (two things are true)",
                "I am tired but happy. (contrast)  I am happy because I passed. (reason)"],
          ex: [["I called you because I needed help.", "because gives the reason."],
               ["She is young but very skilled.", "but shows contrast."]],
          quiz: [
            { q: "Choose the best word: I stayed home ___ it was raining.", o: ["but", "because", "and"], a: 1 },
            { q: "Choose the best word: He is small ___ strong.", o: ["but", "because", "or"], a: 0 },
            { q: "Type the word that adds two ideas together.", ans: ["and"] }
          ] }
      ],
      listening: [
        { t: "Listening for the stressed word",
          intro: "English speakers say the important word louder and longer. Listening for it gives you the meaning even when you miss small words.",
          pts: ["Stress changes the message: I did not say THAT is different from I did not SAY that.",
                "Catch the stressed word first, then fill in the small words."],
          ex: [["I want COFFEE, not tea.", "The stress is on coffee."],
               ["She works in a HOTEL.", "The stress is on hotel."]],
          quiz: [
            { q: "In I need a TICKET, which word is stressed?", o: ["need", "ticket", "a"], a: 1 },
            { q: "Stressed words are usually...", o: ["louder and longer", "quieter", "removed"], a: 0 },
            { q: "Type the word that carries the main information in: She bought a RED car.", ans: ["red"] }
          ] },
        { t: "Numbers and prices by ear",
          intro: "Numbers are the hardest part of listening. Train the pairs that sound alike.",
          pts: ["teen numbers stress the second part: thirTEEN. Tens stress the first: THIRty.",
                "Prices: five ninety-nine means 5.99."],
          ex: [["It costs fourteen dollars.", "fourTEEN, not forty."],
               ["That will be seven fifty.", "7.50."]],
          quiz: [
            { q: "Which number has the stress at the end?", o: ["fifteen", "fifty", "five"], a: 0 },
            { q: "Seven fifty means...", o: ["7.15", "7.50", "70.50"], a: 1 },
            { q: "Type the number you hear: THIRty.", ans: ["30", "thirty"] }
          ] }
      ],
      speaking: [
        { t: "Saying hello and introducing yourself",
          intro: "The first exchange in English is short and fixed. Learn it as one block.",
          pts: ["Hello, my name is Ahmed. Nice to meet you.",
                "Answer with the same shape: Nice to meet you too."],
          ex: [["Hello, I am Sara. Nice to meet you.", "Press play and repeat out loud."],
               ["How are you? I am fine, thank you.", "The standard reply."]],
          quiz: [
            { q: "Someone says Nice to meet you. What do you answer?", o: ["Nice to meet you too.", "Yes, please.", "I am fine."], a: 0 },
            { q: "Which is a greeting?", o: ["Goodbye", "Hello", "Sorry"], a: 1 },
            { q: "Type the reply to How are you? (two words, starting with I)", ans: ["i am fine", "i'm fine", "i am good"] }
          ] },
        { t: "Asking simple questions out loud",
          intro: "Questions rise at the end in English. Practise the melody, not just the words.",
          pts: ["Yes or no questions go up: Do you speak English?",
                "Wh questions usually go down: Where are you from?"],
          ex: [["Do you speak English?", "Voice rises on English."],
               ["Where are you from?", "Voice falls at the end."]],
          quiz: [
            { q: "Which question is correct?", o: ["You speak English?", "Do you speak English?", "Speak you English?"], a: 1 },
            { q: "Yes or no questions usually...", o: ["rise at the end", "fall at the end", "stay flat"], a: 0 },
            { q: "Type the question word for a place.", ans: ["where"] }
          ] }
      ],
      grammar: [
        { t: "The verb to be: am, is, are",
          intro: "To be is the most common English verb. It changes with the subject.",
          pts: ["I am. You are. He, she, it is. We, you, they are.",
                "Use it for names, jobs, feelings and places: I am a student. She is tired."],
          ex: [["I am from Egypt.", "I + am."],
               ["They are at home.", "They + are."]],
          quiz: [
            { q: "She ___ a doctor.", o: ["am", "is", "are"], a: 1 },
            { q: "We ___ ready.", o: ["is", "am", "are"], a: 2 },
            { q: "Type the correct form: I ___ hungry.", ans: ["am"] }
          ] },
        { t: "A and the",
          intro: "Use a for one thing you have not named yet. Use the for a thing both people already know.",
          pts: ["I saw a dog. The dog was black.",
                "Use an before a vowel sound: an apple, an hour."],
          ex: [["There is a shop near my house. The shop is open.", "First mention a, second mention the."],
               ["She ate an orange.", "an before a vowel sound."]],
          quiz: [
            { q: "I bought ___ book yesterday.", o: ["a", "the", "an"], a: 0 },
            { q: "Which is correct?", o: ["a apple", "an apple", "the apple a"], a: 1 },
            { q: "Type the article for a thing both people already know.", ans: ["the"] }
          ] }
      ],
      vocabulary: [
        { t: "Family and people",
          intro: "Ten words that cover the people around you.",
          pts: ["mother, father, brother, sister, son, daughter, friend, neighbour, teacher, doctor",
                "my mother, his sister, their teacher"],
          ex: [["This is my sister, Mariam.", "sister = a female sibling."],
               ["My neighbour is a doctor.", "neighbour = the person living next door."]],
          quiz: [
            { q: "Your father's mother is your...", o: ["sister", "grandmother", "daughter"], a: 1 },
            { q: "Which word means a person living next door?", o: ["teacher", "neighbour", "doctor"], a: 1 },
            { q: "Type the word for a male sibling.", ans: ["brother"] }
          ] },
        { t: "Numbers, days and time",
          intro: "The building blocks you use every day.",
          pts: ["one to ten, then eleven, twelve, thirteen... twenty, thirty, forty, fifty",
                "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday"],
          ex: [["The class starts at nine o'clock.", "o'clock for a full hour."],
               ["I work on Sunday and Monday.", "on with days."]],
          quiz: [
            { q: "Which day comes after Tuesday?", o: ["Monday", "Wednesday", "Friday"], a: 1 },
            { q: "Half past six means...", o: ["6:00", "6:30", "7:30"], a: 1 },
            { q: "Type the number after nineteen.", ans: ["twenty", "20"] }
          ] }
      ]
    },
    A2: {
      reading: [
        { t: "Reading a short message",
          intro: "Messages leave words out. Learn to rebuild the full sentence.",
          pts: ["See you at 8 = I will see you at 8.", "Running late = I am running late."],
          ex: [["On my way, 10 min.", "I am on my way and I need ten minutes."],
               ["Can't make it tonight, sorry.", "I cannot come tonight."]],
          quiz: [
            { q: "On my way means...", o: ["I am travelling now", "I forgot", "I am at home"], a: 0 },
            { q: "Can't make it means...", o: ["I will come", "I cannot come", "I am late"], a: 1 },
            { q: "Type the missing word: See you ___ eight.", ans: ["at"] }
          ] }
      ],
      writing: [
        { t: "Writing a short email",
          intro: "Three lines are enough: greeting, reason, closing.",
          pts: ["Hi Sara, I need the file today. Thanks, Ahmed.", "Keep one idea per line."],
          ex: [["Hi Omar, Can we meet tomorrow at 10? Thanks, Sara.", "Greeting, request, thanks."],
               ["Dear Sir, I would like to apply for the job.", "Formal opening."]],
          quiz: [
            { q: "Which opening is formal?", o: ["Hey!", "Dear Sir,", "Yo"], a: 1 },
            { q: "A short email should have...", o: ["one clear reason", "five paragraphs", "no greeting"], a: 0 },
            { q: "Type the word that usually closes a friendly email.", ans: ["thanks", "regards"] }
          ] }
      ],
      listening: [
        { t: "Understanding fast speech",
          intro: "Native speakers join words. What you hear is not what is written.",
          pts: ["What do you want becomes whaddya want.", "I am going to becomes I'm gonna."],
          ex: [["Whaddya want?", "What do you want?"],
               ["I'm gonna call you.", "I am going to call you."]],
          quiz: [
            { q: "I'm gonna means...", o: ["I am going to", "I cannot", "I want to"], a: 0 },
            { q: "Whaddya want is the fast form of...", o: ["Where do you work", "What do you want", "Who are you"], a: 1 },
            { q: "Type the full form of I'd: I ___ .", ans: ["would", "i would"] }
          ] }
      ],
      speaking: [
        { t: "Shopping and asking the price",
          intro: "A short script you can reuse in any shop.",
          pts: ["How much is this?  Do you have it in a larger size?", "I will take it."],
          ex: [["How much is this shirt?", "Ask the price."],
               ["Do you have it in blue?", "Ask for a colour."]],
          quiz: [
            { q: "To ask a price you say...", o: ["How much is this?", "How many is this?", "What is this?"], a: 0 },
            { q: "I will take it means...", o: ["I will buy it", "I will leave it", "I will return it"], a: 0 },
            { q: "Type the word for asking about size: Do you have a larger ___?", ans: ["size"] }
          ] }
      ],
      grammar: [
        { t: "Past simple: regular verbs",
          intro: "Add ed to most verbs for the past. The form is the same for every subject.",
          pts: ["work becomes worked, live becomes lived, study becomes studied.",
                "Questions use did: Did you work yesterday?"],
          ex: [["I worked until eight.", "worked for all subjects."],
               ["She studied all night.", "study becomes studied."]],
          quiz: [
            { q: "The past of play is...", o: ["played", "plaied", "plays"], a: 0 },
            { q: "___ you call him?", o: ["Did", "Do", "Are"], a: 0 },
            { q: "Type the past of watch.", ans: ["watched"] }
          ] }
      ],
      vocabulary: [
        { t: "Work and study words",
          intro: "Words you meet in an office or a classroom.",
          pts: ["meeting, deadline, salary, colleague, application, interview, exam, notes, revision, degree"],
          ex: [["The deadline is Friday.", "deadline = the last day to finish."],
               ["My colleague helped me.", "colleague = the person you work with."]],
          quiz: [
            { q: "A deadline is...", o: ["the last day to finish", "a meeting room", "a salary"], a: 0 },
            { q: "A person you work with is a...", o: ["client", "colleague", "cousin"], a: 1 },
            { q: "Type the word for a talk with an employer about a job.", ans: ["interview"] }
          ] }
      ]
    },
    B1: {
      reading: [
        { t: "Reading for detail",
          intro: "At B1 you read to find specific facts inside longer text.",
          pts: ["Scan for names, numbers and dates first.", "Then read the sentence around them."],
          ex: [["The train leaves at 7:40 from platform 3.", "Fact: time and platform."],
               ["Although it rained, the match continued.", "although signals a contrast."]],
          quiz: [
            { q: "Scanning means...", o: ["reading every word slowly", "looking for specific facts", "reading aloud"], a: 1 },
            { q: "Although introduces...", o: ["a result", "a contrast", "an example"], a: 1 },
            { q: "Type the word that introduces a reason.", ans: ["because", "since"] }
          ] }
      ],
      writing: [
        { t: "Linking ideas in a paragraph",
          intro: "A paragraph needs a topic sentence and support.",
          pts: ["First, second, finally order your points.", "However and therefore connect contrast and result."],
          ex: [["First I checked the price. However, the delivery was slow.", "Two connected ideas."],
               ["It rained, therefore we stayed in.", "therefore shows result."]],
          quiz: [
            { q: "Which word shows a result?", o: ["However", "Therefore", "Although"], a: 1 },
            { q: "A topic sentence...", o: ["states the paragraph idea", "ends the text", "gives an example"], a: 0 },
            { q: "Type the linker that shows contrast.", ans: ["however", "but"] }
          ] }
      ],
      listening: [
        { t: "Following a conversation",
          intro: "Two speakers interrupt and repeat. Track the topic, not every word.",
          pts: ["Listen for the question, the answer comes right after.", "Speakers repeat key words, use that as a signal."],
          ex: [["So you are saying the price went up?", "Checking understanding."],
               ["Sorry, could you repeat that?", "A repair phrase."]],
          quiz: [
            { q: "Could you repeat that? is used to...", o: ["end a call", "ask for repetition", "agree"], a: 1 },
            { q: "In a conversation, the answer usually follows...", o: ["the question", "the goodbye", "the name"], a: 0 },
            { q: "Type the phrase for checking you understood: So you are ___.", ans: ["saying"] }
          ] }
      ],
      speaking: [
        { t: "Giving an opinion",
          intro: "Signpost your opinion so the listener can follow.",
          pts: ["In my opinion...  I would say...  The way I see it...", "Support it with one reason."],
          ex: [["In my opinion, the second option is better.", "Clear signpost plus claim."],
               ["I see your point, but I disagree.", "Polite disagreement."]],
          quiz: [
            { q: "Which phrase introduces an opinion?", o: ["In my opinion", "On Tuesday", "At nine"], a: 0 },
            { q: "Polite disagreement starts with...", o: ["You are wrong", "I see your point, but", "No"], a: 1 },
            { q: "Type the phrase: The way I ___ it.", ans: ["see"] }
          ] }
      ],
      grammar: [
        { t: "Present perfect",
          intro: "Have or has plus the past participle connects past to now.",
          pts: ["I have lived here for three years. (still true)", "She has finished. (result now)"],
          ex: [["I have lost my keys.", "The keys are still lost."],
               ["Have you ever been to Berlin?", "ever asks about life experience."]],
          quiz: [
            { q: "I ___ here since 2020.", o: ["live", "have lived", "lived"], a: 1 },
            { q: "Which word goes with the present perfect?", o: ["yesterday", "already", "last week"], a: 1 },
            { q: "Type the past participle of eat.", ans: ["eaten"] }
          ] }
      ],
      vocabulary: [
        { t: "Opinion and argument words",
          intro: "Words that make an argument precise.",
          pts: ["evidence, argue, agree, disagree, advantage, drawback, however, therefore"],
          ex: [["The main advantage is speed.", "advantage = a good point."],
               ["The drawback is the cost.", "drawback = a bad point."]],
          quiz: [
            { q: "A drawback is...", o: ["a benefit", "a disadvantage", "a decision"], a: 1 },
            { q: "Evidence means...", o: ["proof", "opinion", "excuse"], a: 0 },
            { q: "Type the opposite of agree.", ans: ["disagree"] }
          ] }
      ]
    },
    B2: {
      reading: [
        { t: "Reading an argument",
          intro: "At B2, separate the claim from the support and spot the weak step.",
          pts: ["Find the claim, then the reasons.", "Ask what evidence would change the writer's mind."],
          ex: [["Remote work raises productivity, since workers lose less time commuting.", "Claim plus reason."],
               ["The data is limited, so the conclusion is cautious.", "A hedge, not a fact."]],
          quiz: [
            { q: "A claim supported by a reason is called...", o: ["an argument", "a summary", "a title"], a: 0 },
            { q: "The phrase since introduces...", o: ["a reason", "a contrast", "a time only"], a: 0 },
            { q: "Type the word for a careful statement that avoids certainty.", ans: ["hedge"] }
          ] }
      ],
      writing: [
        { t: "Writing a balanced paragraph",
          intro: "Strong writing gives the other side and answers it.",
          pts: ["Concede with although or while, then answer with however.", "Keep one claim per paragraph."],
          ex: [["While the plan is expensive, it saves money within three years.", "Concession then answer."],
               ["Critics argue it is slow; however, the results are reliable.", "Two sides in one line."]],
          quiz: [
            { q: "Conceding means...", o: ["admitting a valid point", "refusing to answer", "repeating"], a: 0 },
            { q: "Which word answers a concession?", o: ["however", "because", "first"], a: 0 },
            { q: "Type the word for the opposite side of an argument.", ans: ["counterargument", "counter"] }
          ] }
      ],
      listening: [
        { t: "Listening for attitude",
          intro: "Tone carries meaning: a flat really can mean doubt.",
          pts: ["Rising intonation can signal uncertainty.", "Listen for hedges: sort of, I suppose, maybe."],
          ex: [["That is interesting, I suppose.", "Politely unimpressed."],
               ["It is fine, really.", "The stress on fine suggests it is not."]],
          quiz: [
            { q: "I suppose often signals...", o: ["certainty", "mild doubt", "anger"], a: 1 },
            { q: "A hedge is used to...", o: ["soften a claim", "shout", "repeat"], a: 0 },
            { q: "Type the hedge word in: It is sort of working.", ans: ["sort of"] }
          ] }
      ],
      speaking: [
        { t: "Negotiating and hedging",
          intro: "Soften a request so it can be refused without friction.",
          pts: ["Would you be able to...?  I was wondering if...", "Give a reason and offer an alternative."],
          ex: [["Would you be able to send it by Thursday?", "Soft request."],
               ["If that is not possible, Friday works too.", "Offering an alternative."]],
          quiz: [
            { q: "Which is the softest request?", o: ["Send it now.", "I was wondering if you could send it.", "You must send it."], a: 1 },
            { q: "Offering an alternative makes a request...", o: ["easier to accept", "rude", "longer only"], a: 0 },
            { q: "Type the polite opener: Would you ___ able to help?", ans: ["be"] }
          ] }
      ],
      grammar: [
        { t: "Conditionals: if and unless",
          intro: "The first conditional is real and possible. The second is imagined.",
          pts: ["If it rains, we will stay. (real)", "If I had time, I would learn German. (imagined)"],
          ex: [["If you finish early, call me.", "Real possibility."],
               ["Unless we leave now, we will be late.", "unless means if not."]],
          quiz: [
            { q: "If I ___ rich, I would travel.", o: ["am", "were", "will be"], a: 1 },
            { q: "Unless means...", o: ["if not", "because", "always"], a: 0 },
            { q: "Type the missing word: If it rains, we ___ stay.", ans: ["will"] }
          ] }
      ],
      vocabulary: [
        { t: "Workplace and money",
          intro: "Precise words for professional situations.",
          pts: ["negotiate, budget, revenue, expense, deadline, stakeholder, forecast, invoice"],
          ex: [["We need to negotiate the budget.", "negotiate = discuss to reach agreement."],
               ["The invoice is due next week.", "invoice = a bill for work."]],
          quiz: [
            { q: "An invoice is...", o: ["a bill", "a meeting", "a salary"], a: 0 },
            { q: "Revenue means...", o: ["money coming in", "money spent", "tax only"], a: 0 },
            { q: "Type the word for a plan of money.", ans: ["budget"] }
          ] }
      ]
    },
    C1: {
      reading: [
        { t: "Reading between the lines",
          intro: "Advanced reading means noticing what the writer does not say.",
          pts: ["Track the writer's stance through adjectives and hedges.", "Separate reported claims from the writer's own view."],
          ex: [["The proposal, which critics call ambitious, has yet to be tested.", "Critics call it ambitious, the writer does not endorse it."],
               ["Few would deny the need for reform.", "Rhetorical framing, not evidence."]],
          quiz: [
            { q: "Has yet to be tested implies...", o: ["it was tested", "it is unproven", "it failed"], a: 1 },
            { q: "Few would deny is...", o: ["a rhetorical claim", "a statistic", "a quotation"], a: 0 },
            { q: "Type the word for the writer's attitude toward a topic.", ans: ["stance", "tone"] }
          ] }
      ],
      writing: [
        { t: "Register and precision",
          intro: "At C1 the same idea has a formal and an informal version. Choose deliberately.",
          pts: ["Informal: get in touch. Formal: contact us regarding.", "Cut empty phrases: in order to becomes to."],
          ex: [["We regret to inform you that the position has been filled.", "Formal register."],
               ["Sorry, the job is gone.", "Same meaning, informal."]],
          quiz: [
            { q: "Which is more formal?", o: ["get in touch", "contact us regarding", "drop a line"], a: 1 },
            { q: "Cutting in order to down to to makes writing...", o: ["clearer", "ruder", "less accurate"], a: 0 },
            { q: "Type the formal word for ask.", ans: ["request", "inquire", "enquire"] }
          ] }
      ],
      listening: [
        { t: "Following a lecture",
          intro: "Lectures are structured by signposts. Catch them and you can reconstruct the argument.",
          pts: ["Signposts: firstly, having said that, to sum up.", "Speakers slow down before the key point."],
          ex: [["Having said that, the evidence is thin.", "Signals a qualification."],
               ["To sum up, three factors matter.", "Signals the conclusion."]],
          quiz: [
            { q: "Having said that signals...", o: ["a qualification", "a new topic", "the end"], a: 0 },
            { q: "To sum up introduces...", o: ["an example", "a conclusion", "a question"], a: 1 },
            { q: "Type the signpost word for the first point.", ans: ["firstly", "first"] }
          ] }
      ],
      speaking: [
        { t: "Presenting with structure",
          intro: "A short talk needs three moves: signpost, develop, close.",
          pts: ["Tell them what you will say, say it, say what you said.", "Pause after each key claim."],
          ex: [["I will cover two points, cost and timing.", "Signposting the structure."],
               ["That brings me to my second point.", "Transition."]],
          quiz: [
            { q: "A good transition is...", o: ["That brings me to my second point", "Anyway", "So yeah"], a: 0 },
            { q: "Pausing after a claim...", o: ["lets it land", "wastes time", "confuses"], a: 0 },
            { q: "Type the word for telling the audience the plan.", ans: ["signposting", "signpost"] }
          ] }
      ],
      grammar: [
        { t: "Passives and reported speech",
          intro: "The passive hides the doer; reported speech shifts the tense back.",
          pts: ["They cancelled the flight becomes The flight was cancelled.", "She said she was tired."],
          ex: [["The report was published last week.", "Passive, the doer is unimportant."],
               ["He said he had finished.", "Reported, tense shifts back."]],
          quiz: [
            { q: "The flight was cancelled is...", o: ["passive", "active", "imperative"], a: 0 },
            { q: "She said she ___ tired.", o: ["is", "was", "be"], a: 1 },
            { q: "Type the past participle of write.", ans: ["written"] }
          ] }
      ],
      vocabulary: [
        { t: "Nuance and precision",
          intro: "Words that let you be exact about degree and certainty.",
          pts: ["arguably, ostensibly, marginally, substantially, inevitably, conversely"],
          ex: [["Ostensibly a test, it was really a launch.", "ostensibly = as it appears."],
               ["Conversely, costs fell.", "conversely = the opposite case."]],
          quiz: [
            { q: "Ostensibly means...", o: ["as it appears", "certainly", "rarely"], a: 0 },
            { q: "Conversely introduces...", o: ["the opposite case", "an example", "a cause"], a: 0 },
            { q: "Type the word meaning slightly.", ans: ["marginally", "slightly"] }
          ] }
      ]
    },
    C2: {
      reading: [
        { t: "Reading irony and allusion",
          intro: "At C2 meaning can invert. Irony says the opposite of what it means.",
          pts: ["Look for mismatch between words and facts.", "Allusion expects shared cultural knowledge."],
          ex: [["A fine mess you have made.", "fine is ironic here."],
               ["He met his Waterloo.", "Allusion to Napoleon's defeat."]],
          quiz: [
            { q: "A fine mess is...", o: ["ironic", "literal", "formal"], a: 0 },
            { q: "An allusion relies on...", o: ["shared knowledge", "grammar", "numbers"], a: 0 },
            { q: "Type the word for saying the opposite of what you mean.", ans: ["irony", "sarcasm"] }
          ] }
      ],
      writing: [
        { t: "Editing for economy",
          intro: "Mature writing removes every word that does no work.",
          pts: ["Replace nominalisations with verbs: make a decision becomes decide.", "One idea, one sentence."],
          ex: [["We decided to delay the launch.", "Instead of: a decision was made to effect a delay."],
               ["The results surprised us.", "Instead of: the results were surprising to us."]],
          quiz: [
            { q: "Make a decision is best rewritten as...", o: ["decide", "make decision", "decisioning"], a: 0 },
            { q: "Economy in writing means...", o: ["fewer unnecessary words", "longer sentences", "more adjectives"], a: 0 },
            { q: "Type the verb form of the noun analysis.", ans: ["analyse", "analyze"] }
          ] }
      ],
      listening: [
        { t: "Listening for implicature",
          intro: "Speakers imply what they do not state. The implication is the message.",
          pts: ["Some people liked it implies most did not.", "Why are you telling me this now implies suspicion."],
          ex: [["It is certainly one option.", "Implies it is not the best one."],
               ["I would have helped, had I known.", "Implies you did not tell me."]],
          quiz: [
            { q: "Some people liked it implies...", o: ["most did not", "everyone did", "nobody did"], a: 0 },
            { q: "Implicature is meaning that is...", o: ["implied, not stated", "written", "loud"], a: 0 },
            { q: "Type the word for a meaning that is suggested but not said.", ans: ["implication", "implicature"] }
          ] }
      ],
      speaking: [
        { t: "Persuading a hostile room",
          intro: "Concede early, reframe the question, close with a concrete ask.",
          pts: ["Name the strongest objection before your audience does.", "End with one specific action."],
          ex: [["You are right that cost matters. That is precisely why the delay is expensive.", "Concede then reframe."],
               ["So here is the one thing I am asking for today.", "A clear ask."]],
          quiz: [
            { q: "Naming the strongest objection early...", o: ["defuses it", "weakens you", "is rude"], a: 0 },
            { q: "A persuasive close ends with...", o: ["a specific ask", "a joke", "an apology"], a: 0 },
            { q: "Type the word for restating an issue in a new frame.", ans: ["reframe", "reframing"] }
          ] }
      ],
      grammar: [
        { t: "Inversion and emphasis",
          intro: "Fronting a negative adverbial inverts the subject and verb.",
          pts: ["Never have I seen such a thing.", "Not only did she win, she broke the record."],
          ex: [["Rarely does he miss a deadline.", "Rarely plus inverted verb."],
               ["Little did they know what followed.", "Literary inversion."]],
          quiz: [
            { q: "Never ___ I seen such a thing.", o: ["have", "has", "did"], a: 0 },
            { q: "Inversion usually follows...", o: ["a fronted negative adverbial", "a question", "a noun"], a: 0 },
            { q: "Type the auxiliary in: Not only ___ she win, she broke the record.", ans: ["did"] }
          ] }
      ],
      vocabulary: [
        { t: "Idiom and collocation",
          intro: "Natural English uses fixed pairs. Change one word and it sounds wrong.",
          pts: ["make a decision, take a risk, draw a conclusion, raise a concern, meet a deadline"],
          ex: [["We had to draw a conclusion from limited data.", "draw a conclusion, not make a conclusion."],
               ["She raised a concern about the timing.", "raise a concern."]],
          quiz: [
            { q: "Which is correct?", o: ["do a decision", "make a decision", "take a decision"], a: 1 },
            { q: "You ___ a deadline.", o: ["meet", "do", "catch"], a: 0 },
            { q: "Type the verb that goes with conclusion.", ans: ["draw", "reach"] }
          ] }
      ]
    }
  }
};
