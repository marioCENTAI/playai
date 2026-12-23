// Text and numbers for the classroom version, shared by the game and the teacher guide.
// Money: `now` is paid or earned once, `month` changes how much is saved each month,
// `luck` picks one of two results, because nobody can know how an investment will do.
const START = 600;
const LAST_YEAR = 12;
const STEPS = [
  { id: 'pay', short: true, months: 0, choices: [{ month: 100 }, { month: 30 }, { month: 0 }] },
  { id: 'phone', short: true, months: 6, choices: [{ now: -300 }, { now: -360 }, { now: -90 }] },
  { id: 'job', short: false, months: 6, choices: [{ month: 80 }, { month: 120 }, { month: 0 }] },
  { id: 'scam', short: true, months: 12, choices: [{ now: -200 }, { now: 0 }, { now: 0 }] },
  { id: 'subs', short: false, months: 6, choices: [{ month: -35 }, { month: -10 }, { month: 0 }] },
  { id: 'laptop', short: true, months: 6, choices: [{ now: -600 }, { now: -720 }, { now: -300 }] },
  { id: 'grow', short: false, months: 12, choices: [{ now: 0 }, { now: 20 }, { luck: [70, -60] }] },
  { id: 'home', short: true, months: 24, choices: [{ now: -1600 }, { now: -300 }, { now: 0 }] }
];

const TEXT = {
  en: {
    title: 'Life Simulator for the classroom',
    intro: 'You are 18 and starting your first job. Make the money decisions that come up over the next few years, and see what each one costs and gives you.',
    how: 'Play in pairs. Agree on each answer before you choose. There is no timer, and the result is not a grade.',
    short: '15 minutes', shortNote: '5 decisions', long: '30 minutes', longNote: '8 decisions',
    pick: 'How long do you have?', guide: 'Teacher guide', other: 'Ελληνικά',
    madeUp: 'The people and amounts are made up for this lesson. This is not financial advice.',
    decision: (n, total) => `Decision ${n} of ${total}`, age: 'Age',
    savings: 'Savings', owe: 'You owe', monthly: 'Saved each month',
    passed: (months, sum) => `${months} months passed. You added ${sum} to your savings.`,
    passedNone: (months, sum) => sum ? `${months} months passed. Your costs took ${sum} from your savings.` : `${months} months passed. Your savings did not grow.`,
    maths: 'The maths', gain: 'What you gain', lose: 'What you give up', discuss: 'Talk about it',
    next: 'Next decision', finish: 'See your result', again: 'Start again',
    resultTitle: 'Where you are now', resultHave: sum => `You have ${sum} in savings.`, resultOwe: sum => `You owe ${sum}.`,
    resultNote: 'Compare with another pair. A bigger number does not mean a better life: some choices bought time, comfort or a chance to learn.',
    lastYear: 'This includes one last year of saving.',
    yourChoices: 'Your choices', oneOff: 'once', aMonth: 'a month', noChange: 'no change',
    endTalk: 'Before you finish', endQuestions: ['Which decision changed your result the most?', 'Which one would you change, and why?', 'What is one thing you could use in your own life this month?'],
    steps: {
      pay: {
        title: 'Your first pay', story: 'Your take-home pay is €1,100 a month. Rent, food and transport cost €900. That leaves €200.', ask: 'What do you do with the €200?',
        choices: [
          { text: 'Move €100 to savings on payday and spend the other €100.', maths: '€100 × 12 months = €1,200 a year.', gain: 'Saving happens before you can spend the money.', lose: 'Half of your spending money each month.' },
          { text: 'Spend during the month and save what is left.', maths: 'About €30 is left most months. €30 × 12 = €360 a year.', gain: 'Freedom to decide as you go.', lose: 'Most of the saving. Small purchases are easy to miss.' },
          { text: 'Spend it all. You worked for it.', maths: '€0 × 12 = €0 a year.', gain: 'More fun now.', lose: 'A cushion for the day something breaks.' }],
        talk: 'Why is it easier to save on payday than at the end of the month?', key: 'Paying yourself first: saving on payday, before spending.'
      },
      phone: {
        title: 'Your phone breaks', story: 'Your phone stops working. You need one for your job. A new phone costs €300.', ask: 'What do you do?',
        choices: [
          { text: 'Buy a new one with your savings.', maths: '€300 once.', gain: 'A new phone and no debt.', lose: 'A big part of your cushion.' },
          { text: 'Buy it in instalments: €30 a month for 12 months.', maths: '€30 × 12 = €360. That is €60 more than the price.', gain: 'You keep your cash today.', lose: '€60, and a payment you must make every month.' },
          { text: 'Repair the old one for €90.', maths: '€90 once. You keep €210.', gain: 'The lowest cost.', lose: 'A newer phone. The old one may break again.' }],
        talk: 'How much should a person keep for surprises? How would you work it out?', key: 'An emergency fund pays for surprises without borrowing.'
      },
      job: {
        title: 'Two job offers', story: 'You can change jobs. Job A pays €200 more a month, but travel costs you €120 more. Job B pays €120 more and is close to home.', ask: 'Which one do you choose?',
        choices: [
          { text: 'Job A, with the higher pay.', maths: '€200 − €120 = €80 more a month.', gain: 'A higher salary, which may help you ask for more later.', lose: 'Two hours of travel a day, and most of the extra pay.' },
          { text: 'Job B, close to home.', maths: '€120 − €0 = €120 more a month.', gain: 'More money left, and more free time.', lose: 'The bigger number on your contract.' },
          { text: 'Stay where you are.', maths: 'No change in pay.', gain: 'People and work you already know.', lose: 'Up to €120 a month.' }],
        talk: 'Apart from pay, what would you ask about before you accept a job?', key: 'Compare what is left after costs, and count your time too.'
      },
      scam: {
        title: 'A message from a stranger', story: 'A message says: “Send €200 today and get €400 next week. Guaranteed. Only 3 places left.” It has photos of happy people.', ask: 'What do you do?',
        choices: [
          { text: 'Send €200. It is only one week.', maths: '€200 sent, €0 back.', gain: 'Nothing. The account disappears after you pay.', lose: '€200, and it is very hard to get back.' },
          { text: 'Check it first with someone you trust and the financial regulator’s website.', maths: '€0 lost.', gain: 'You find a warning about it, and you know how to check next time.', lose: 'A few minutes.' },
          { text: 'Block the sender and report the message.', maths: '€0 lost.', gain: 'You are safe, and reporting can help protect others.', lose: 'Nothing.' }],
        talk: 'Find three warning signs in the message. Why do they work on people?', key: 'Guaranteed, fast and urgent are signs of a scam.'
      },
      subs: {
        title: 'Small payments', story: 'You check your account and find three subscriptions: video €15, music €10 and an app at €10. That is €35 a month, and you have not been counting it.', ask: 'What do you do?',
        choices: [
          { text: 'Keep all three.', maths: '€35 × 12 = €420 a year.', gain: 'Everything stays as it is.', lose: '€35 less saved each month.' },
          { text: 'Keep the one you use most, for €10.', maths: '€10 × 12 = €120 a year. You keep €300.', gain: 'You pay only for what you use.', lose: 'Two services you use less.' },
          { text: 'Cancel all three and use free options.', maths: '€0 a year. You keep €420.', gain: 'The most money saved.', lose: 'Some comfort and entertainment.' }],
        talk: 'Which small payments do people your age forget about?', key: 'Small monthly payments add up. Multiply by 12.'
      },
      laptop: {
        title: 'A laptop for a course', story: 'You want to take an evening course that could help you get better work. You need a laptop. A new one costs €600.', ask: 'How do you get it?',
        choices: [
          { text: 'Save €50 a month and start the course next year.', maths: '€50 × 12 = €600.', gain: 'A new laptop with no interest.', lose: 'One year of waiting.' },
          { text: 'Borrow now and pay back €30 a month for 24 months.', maths: '€30 × 24 = €720. Borrowing costs €120.', gain: 'You start the course now.', lose: '€120, and two years of payments.' },
          { text: 'Buy a used one for €300.', maths: '€300 once. Half the price of a new one.', gain: 'You start now without a loan.', lose: 'Speed, and maybe a shorter guarantee.' }],
        talk: 'When can borrowing be a sensible choice? What would you check before you sign?', key: 'Look at the total you pay back, not only the monthly payment.'
      },
      grow: {
        title: 'Money for later', story: 'You decide to set aside €500 that you will not need for two years. Prices rise by about 3% a year.', ask: 'Where do you keep it?',
        choices: [
          { text: 'In cash at home.', maths: 'Still €500, but in two years it buys what about €471 buys today.', gain: 'You can see it and use it at any time.', lose: 'Buying power, and it can be lost or stolen.' },
          { text: 'In a savings account that pays 2% a year.', maths: '€500 × 1.02 × 1.02 = about €520.', gain: 'It is safer than cash, and it grows a little.', lose: 'Some buying power, because prices rise faster than 2%.' },
          { text: 'In a mix of investments that can go up or down.', maths: ['This time it went up: €500 became €570. It could also have gone down.', 'This time it went down: €500 became €440. It could also have gone up.'], gain: 'A chance to grow faster over many years.', lose: 'Certainty. Two years is a short time, and you can lose money.' }],
        talk: 'Two pairs can choose the same investment and get different results. What does that tell you about risk?', key: 'Inflation lowers what money can buy. A higher possible return comes with higher risk.'
      },
      home: {
        title: 'A place of your own', story: 'You now pay €300 a month for your room, and you want to move. A deposit is money the landlord holds and gives back if there is no damage.', ask: 'What do you do?',
        choices: [
          { text: 'Rent a small flat alone for €400 a month.', maths: '€100 more × 12 = €1,200, plus a €400 deposit = €1,600 in the first year.', gain: 'Your own space and your own rules.', lose: '€1,600 in the first year, and all the bills are yours.' },
          { text: 'Share a flat with a friend for €300 each.', maths: 'The same rent, plus a €300 deposit.', gain: 'A new place at the same monthly cost.', lose: 'Some privacy. You need to agree on bills and cleaning.' },
          { text: 'Stay another year and keep saving.', maths: '€0 extra this year.', gain: 'More savings for when you do move.', lose: 'Independence for one more year.' }],
        talk: 'What other costs come with moving that are not in the advert?', key: 'Moving has a cost at the start as well as every month.'
      }
    },
    g: {
      title: 'Teacher guide: Life Simulator for the classroom', back: 'Open the game', print: 'Print or save as PDF',
      lead: 'Students play a young person in a first job and make money decisions together. Each choice shows its maths, what it gives and what it takes away. Best for ages 15 to 18.',
      needT: 'What you need', need: ['One phone, tablet or computer for each pair, or one screen for the whole class.', 'An internet connection to open the page.', 'Paper, if you want pairs to note their reasons.'],
      privT: 'Privacy', priv: 'There are no accounts, names, adverts or payments. The page does not save or send students’ answers, and it does not use AI. As on any website, the hosting company can see that a page was opened.',
      aimT: 'After the lesson, students can', aims: ['explain why saving on payday works better for many people', 'compare the total cost of paying now, in instalments or with a loan', 'name warning signs of a money scam', 'describe what they give up with each choice'],
      planT: 'Lesson plans', plan15: '15 minutes, 5 decisions', plan30: '30 minutes, 8 decisions',
      p15: [['2 min', 'Ask: “If you had €200 left each month, what would you do with it?” Take three answers.'], ['9 min', 'Pairs play the 15 minute version. Ask them to agree before each choice.'], ['4 min', 'Pairs compare results. Discuss the scam message and the total cost of borrowing.']],
      p30: [['3 min', 'Ask the opening question and explain: savings, instalments, deposit.'], ['17 min', 'Pairs play the 30 minute version and write one reason for each choice.'], ['7 min', 'Two pairs join up. They find the decision that made the biggest difference between their results.'], ['3 min', 'Each student writes one thing to use this month.']],
      oneT: 'With one screen', one: 'Show the game on the board. Read each situation aloud, give pairs 30 seconds to talk, then vote with a show of hands. Choose the most popular answer.',
      careT: 'Good to know', care: ['Money can be a sensitive subject at home. Keep the talk about the character, and don’t ask students to share family finances.', 'The final number is not a score. A pair can end with less money and still give good reasons.', 'Only the scam has a clearly wrong answer. In the investment question the result is chosen at random, to show risk.', 'The amounts are simplified. Taxes, benefits and rules differ by country and change over time.'],
      decT: 'The decisions', key: 'Key idea', in15: 'In both versions', in30: 'Only in the 30 minute version', effect: 'Effect',
      wordsT: 'Words to explain', words: [['Take-home pay', 'What reaches your account after tax and contributions.'], ['Instalments', 'Paying a price in smaller parts over time, sometimes with extra cost.'], ['Interest', 'What you pay to borrow money, or earn when you save it.'], ['Inflation', 'When prices rise, so the same money buys less.'], ['Deposit', 'Money a landlord holds and returns if there is no damage.']],
      foot: 'Made by PlayAI. Free to use and print for lessons. Educational content, not financial advice.'
    }
  },
  el: {
    title: 'Προσομοιωτής Ζωής για την τάξη',
    intro: 'Είσαι 18 χρονών και ξεκινάς την πρώτη σου δουλειά. Πάρε τις αποφάσεις για τα χρήματα που θα εμφανιστούν τα επόμενα χρόνια και δες τι κοστίζει και τι προσφέρει η καθεμία.',
    how: 'Παίξτε σε ζευγάρια. Συμφωνήστε πριν διαλέξετε κάθε απάντηση. Δεν υπάρχει χρονόμετρο και το αποτέλεσμα δεν είναι βαθμός.',
    short: '15 λεπτά', shortNote: '5 αποφάσεις', long: '30 λεπτά', longNote: '8 αποφάσεις',
    pick: 'Πόσο χρόνο έχετε;', guide: 'Οδηγός εκπαιδευτικού', other: 'English',
    madeUp: 'Τα πρόσωπα και τα ποσά είναι φανταστικά, για τις ανάγκες του μαθήματος. Δεν αποτελούν οικονομική συμβουλή.',
    decision: (n, total) => `Απόφαση ${n} από ${total}`, age: 'Ηλικία',
    savings: 'Αποταμιεύσεις', owe: 'Χρωστάς', monthly: 'Αποταμίευση τον μήνα',
    passed: (months, sum) => `Πέρασαν ${months} μήνες. Πρόσθεσες ${sum} στις αποταμιεύσεις σου.`,
    passedNone: (months, sum) => sum ? `Πέρασαν ${months} μήνες. Τα έξοδά σου πήραν ${sum} από τις αποταμιεύσεις σου.` : `Πέρασαν ${months} μήνες. Οι αποταμιεύσεις σου δεν αυξήθηκαν.`,
    maths: 'Οι πράξεις', gain: 'Τι κερδίζεις', lose: 'Τι στερείσαι', discuss: 'Συζητήστε',
    next: 'Επόμενη απόφαση', finish: 'Δες το αποτέλεσμα', again: 'Από την αρχή',
    resultTitle: 'Πού βρίσκεσαι τώρα', resultHave: sum => `Έχεις ${sum} στην άκρη.`, resultOwe: sum => `Χρωστάς ${sum}.`,
    resultNote: 'Συγκρίνετε με ένα άλλο ζευγάρι. Μεγαλύτερο ποσό δεν σημαίνει καλύτερη ζωή: κάποιες επιλογές σου έδωσαν χρόνο, άνεση ή μια ευκαιρία να μάθεις.',
    lastYear: 'Περιλαμβάνεται και ένας τελευταίος χρόνος αποταμίευσης.',
    yourChoices: 'Οι επιλογές σου', oneOff: 'μία φορά', aMonth: 'τον μήνα', noChange: 'καμία αλλαγή',
    endTalk: 'Πριν τελειώσετε', endQuestions: ['Ποια απόφαση άλλαξε περισσότερο το αποτέλεσμά σας;', 'Ποια θα αλλάζατε και γιατί;', 'Τι θα μπορούσατε να εφαρμόσετε στη δική σας ζωή αυτόν τον μήνα;'],
    steps: {
      pay: {
        title: 'Ο πρώτος σου μισθός', story: 'Παίρνεις στο χέρι €1.100 τον μήνα. Το ενοίκιο, το φαγητό και οι μετακινήσεις κοστίζουν €900. Σου μένουν €200.', ask: 'Τι κάνεις με τα €200;',
        choices: [
          { text: 'Βάζω €100 στην άκρη τη μέρα που πληρώνομαι και ξοδεύω τα άλλα €100.', maths: '€100 × 12 μήνες = €1.200 τον χρόνο.', gain: 'Αποταμιεύεις πριν προλάβεις να ξοδέψεις τα χρήματα.', lose: 'Τα μισά από τα χρήματα που είχες για έξοδα.' },
          { text: 'Ξοδεύω μέσα στον μήνα και αποταμιεύω ό,τι μείνει.', maths: 'Τους περισσότερους μήνες μένουν περίπου €30. €30 × 12 = €360 τον χρόνο.', gain: 'Ελευθερία να αποφασίζεις στην πορεία.', lose: 'Το μεγαλύτερο μέρος της αποταμίευσης. Οι μικρές αγορές περνούν εύκολα απαρατήρητες.' },
          { text: 'Τα ξοδεύω όλα. Δούλεψα γι’ αυτά.', maths: '€0 × 12 = €0 τον χρόνο.', gain: 'Περισσότερη διασκέδαση τώρα.', lose: 'Ένα απόθεμα για τη μέρα που κάτι θα χαλάσει.' }],
        talk: 'Γιατί είναι πιο εύκολο να αποταμιεύεις τη μέρα της πληρωμής παρά στο τέλος του μήνα;', key: 'Πρώτα η αποταμίευση: βάζουμε χρήματα στην άκρη τη μέρα της πληρωμής, πριν ξοδέψουμε.'
      },
      phone: {
        title: 'Χαλάει το κινητό σου', story: 'Το κινητό σου σταματά να λειτουργεί και το χρειάζεσαι για τη δουλειά. Ένα καινούργιο κοστίζει €300.', ask: 'Τι κάνεις;',
        choices: [
          { text: 'Αγοράζω καινούργιο με τις αποταμιεύσεις μου.', maths: '€300 μία φορά.', gain: 'Καινούργιο κινητό και κανένα χρέος.', lose: 'Μεγάλο μέρος από το απόθεμά σου.' },
          { text: 'Το αγοράζω με δόσεις: €30 τον μήνα για 12 μήνες.', maths: '€30 × 12 = €360. Είναι €60 πάνω από την τιμή.', gain: 'Κρατάς τα μετρητά σου σήμερα.', lose: '€60 και μια υποχρέωση κάθε μήνα.' },
          { text: 'Επισκευάζω το παλιό με €90.', maths: '€90 μία φορά. Σου μένουν €210.', gain: 'Το χαμηλότερο κόστος.', lose: 'Ένα πιο καινούργιο κινητό. Το παλιό μπορεί να ξαναχαλάσει.' }],
        talk: 'Πόσα χρήματα πρέπει να έχει κάποιος στην άκρη για τα απρόοπτα; Πώς θα το υπολογίζατε;', key: 'Το απόθεμα έκτακτης ανάγκης καλύπτει τα απρόοπτα χωρίς δανεισμό.'
      },
      job: {
        title: 'Δύο προτάσεις για δουλειά', story: 'Μπορείς να αλλάξεις δουλειά. Η δουλειά Α δίνει €200 παραπάνω τον μήνα, αλλά οι μετακινήσεις σού κοστίζουν €120 παραπάνω. Η δουλειά Β δίνει €120 παραπάνω και είναι κοντά στο σπίτι.', ask: 'Ποια διαλέγεις;',
        choices: [
          { text: 'Τη δουλειά Α, με τον μεγαλύτερο μισθό.', maths: '€200 − €120 = €80 παραπάνω τον μήνα.', gain: 'Μεγαλύτερο μισθό, που ίσως σε βοηθήσει να ζητήσεις περισσότερα αργότερα.', lose: 'Δύο ώρες μετακίνησης τη μέρα και το μεγαλύτερο μέρος της αύξησης.' },
          { text: 'Τη δουλειά Β, κοντά στο σπίτι.', maths: '€120 − €0 = €120 παραπάνω τον μήνα.', gain: 'Σου μένουν περισσότερα χρήματα και ελεύθερος χρόνος.', lose: 'Το μεγαλύτερο ποσό στο συμβόλαιο.' },
          { text: 'Μένω εκεί που είμαι.', maths: 'Ο μισθός δεν αλλάζει.', gain: 'Ανθρώπους και δουλειά που ήδη γνωρίζεις.', lose: 'Έως €120 τον μήνα.' }],
        talk: 'Εκτός από τον μισθό, τι θα ρωτούσατε πριν δεχτείτε μια δουλειά;', key: 'Συγκρίνουμε όσα μένουν μετά τα έξοδα και υπολογίζουμε και τον χρόνο μας.'
      },
      scam: {
        title: 'Μήνυμα από έναν άγνωστο', story: 'Ένα μήνυμα γράφει: «Στείλε €200 σήμερα και πάρε €400 την επόμενη εβδομάδα. Εγγυημένα. Μόνο 3 θέσεις.» Έχει φωτογραφίες με χαρούμενους ανθρώπους.', ask: 'Τι κάνεις;',
        choices: [
          { text: 'Στέλνω €200. Μία εβδομάδα είναι μόνο.', maths: 'Έστειλες €200, πήρες πίσω €0.', gain: 'Τίποτα. Ο λογαριασμός εξαφανίζεται μόλις πληρώσεις.', lose: '€200, που πολύ δύσκολα θα πάρεις πίσω.' },
          { text: 'Το ελέγχω πρώτα με κάποιον που εμπιστεύομαι και στην ιστοσελίδα της εποπτικής αρχής.', maths: 'Απώλεια €0.', gain: 'Βρίσκεις μια προειδοποίηση και ξέρεις πώς να ελέγξεις την επόμενη φορά.', lose: 'Λίγα λεπτά.' },
          { text: 'Μπλοκάρω τον αποστολέα και αναφέρω το μήνυμα.', maths: 'Απώλεια €0.', gain: 'Προστατεύεσαι, και η αναφορά μπορεί να προστατέψει κι άλλους.', lose: 'Τίποτα.' }],
        talk: 'Βρείτε τρία προειδοποιητικά σημάδια στο μήνυμα. Γιατί πείθουν τους ανθρώπους;', key: 'Το «εγγυημένα», το «γρήγορα» και το «τώρα» είναι σημάδια απάτης.'
      },
      subs: {
        title: 'Μικρές πληρωμές', story: 'Κοιτάς τον λογαριασμό σου και βρίσκεις τρεις συνδρομές: βίντεο €15, μουσική €10 και μια εφαρμογή €10. Είναι €35 τον μήνα που δεν υπολόγιζες.', ask: 'Τι κάνεις;',
        choices: [
          { text: 'Κρατάω και τις τρεις.', maths: '€35 × 12 = €420 τον χρόνο.', gain: 'Όλα μένουν όπως είναι.', lose: '€35 λιγότερα στην άκρη κάθε μήνα.' },
          { text: 'Κρατάω αυτή που χρησιμοποιώ περισσότερο, με €10.', maths: '€10 × 12 = €120 τον χρόνο. Γλιτώνεις €300.', gain: 'Πληρώνεις μόνο για ό,τι χρησιμοποιείς.', lose: 'Δύο υπηρεσίες που χρησιμοποιείς λιγότερο.' },
          { text: 'Τις ακυρώνω όλες και χρησιμοποιώ δωρεάν επιλογές.', maths: '€0 τον χρόνο. Γλιτώνεις €420.', gain: 'Τη μεγαλύτερη εξοικονόμηση.', lose: 'Λίγη άνεση και ψυχαγωγία.' }],
        talk: 'Ποιες μικρές πληρωμές ξεχνούν συχνά οι νέοι της ηλικίας σας;', key: 'Οι μικρές μηνιαίες πληρωμές μαζεύονται. Πολλαπλασιάζουμε επί 12.'
      },
      laptop: {
        title: 'Υπολογιστής για ένα μάθημα', story: 'Θέλεις να παρακολουθήσεις ένα απογευματινό πρόγραμμα που ίσως σε βοηθήσει να βρεις καλύτερη δουλειά. Χρειάζεσαι φορητό υπολογιστή. Ένας καινούργιος κοστίζει €600.', ask: 'Πώς τον αποκτάς;',
        choices: [
          { text: 'Μαζεύω €50 τον μήνα και ξεκινάω το πρόγραμμα του χρόνου.', maths: '€50 × 12 = €600.', gain: 'Καινούργιο υπολογιστή χωρίς τόκο.', lose: 'Έναν χρόνο αναμονής.' },
          { text: 'Δανείζομαι τώρα και πληρώνω €30 τον μήνα για 24 μήνες.', maths: '€30 × 24 = €720. Ο δανεισμός κοστίζει €120.', gain: 'Ξεκινάς το πρόγραμμα τώρα.', lose: '€120 και δύο χρόνια δόσεων.' },
          { text: 'Αγοράζω μεταχειρισμένο με €300.', maths: '€300 μία φορά. Η μισή τιμή του καινούργιου.', gain: 'Ξεκινάς τώρα χωρίς δάνειο.', lose: 'Ταχύτητα και ίσως μεγαλύτερη εγγύηση.' }],
        talk: 'Πότε μπορεί να είναι λογικό να δανειστεί κάποιος; Τι θα ελέγχατε πριν υπογράψετε;', key: 'Κοιτάμε το συνολικό ποσό που θα πληρώσουμε, όχι μόνο τη μηνιαία δόση.'
      },
      grow: {
        title: 'Χρήματα για αργότερα', story: 'Αποφασίζεις να ξεχωρίσεις €500 που δεν θα χρειαστείς για δύο χρόνια. Οι τιμές ανεβαίνουν περίπου 3% τον χρόνο.', ask: 'Πού τα κρατάς;',
        choices: [
          { text: 'Σε μετρητά στο σπίτι.', maths: 'Παραμένουν €500, αλλά σε δύο χρόνια αγοράζουν όσα αγοράζουν σήμερα περίπου €471.', gain: 'Τα βλέπεις και τα χρησιμοποιείς όποτε θέλεις.', lose: 'Αγοραστική δύναμη. Μπορεί επίσης να χαθούν ή να κλαπούν.' },
          { text: 'Σε λογαριασμό ταμιευτηρίου με τόκο 2% τον χρόνο.', maths: '€500 × 1,02 × 1,02 = περίπου €520.', gain: 'Είναι πιο ασφαλές από τα μετρητά και αυξάνεται λίγο.', lose: 'Λίγη αγοραστική δύναμη, γιατί οι τιμές ανεβαίνουν περισσότερο από 2%.' },
          { text: 'Σε διάφορες επενδύσεις που μπορεί να ανέβουν ή να πέσουν.', maths: ['Αυτή τη φορά ανέβηκαν: τα €500 έγιναν €570. Θα μπορούσαν και να είχαν πέσει.', 'Αυτή τη φορά έπεσαν: τα €500 έγιναν €440. Θα μπορούσαν και να είχαν ανέβει.'], gain: 'Μια πιθανότητα να αυξηθούν πιο γρήγορα μέσα σε πολλά χρόνια.', lose: 'Τη σιγουριά. Τα δύο χρόνια είναι λίγα και μπορεί να χάσεις χρήματα.' }],
        talk: 'Δύο ζευγάρια μπορεί να διαλέξουν την ίδια επένδυση και να έχουν διαφορετικό αποτέλεσμα. Τι μας δείχνει αυτό για τον κίνδυνο;', key: 'Ο πληθωρισμός μειώνει όσα αγοράζουν τα χρήματα. Η πιθανότητα για μεγαλύτερη απόδοση έχει και μεγαλύτερο κίνδυνο.'
      },
      home: {
        title: 'Ένα δικό σου σπίτι', story: 'Τώρα πληρώνεις €300 τον μήνα για το δωμάτιό σου και θέλεις να μετακομίσεις. Η εγγύηση είναι χρήματα που κρατά ο ιδιοκτήτης και τα επιστρέφει αν δεν υπάρχουν ζημιές.', ask: 'Τι κάνεις;',
        choices: [
          { text: 'Νοικιάζω μόνος ή μόνη ένα μικρό διαμέρισμα με €400 τον μήνα.', maths: '€100 παραπάνω × 12 = €1.200, συν €400 εγγύηση = €1.600 τον πρώτο χρόνο.', gain: 'Τον δικό σου χώρο και τους δικούς σου κανόνες.', lose: '€1.600 τον πρώτο χρόνο, και όλοι οι λογαριασμοί είναι δικοί σου.' },
          { text: 'Μοιράζομαι ένα διαμέρισμα με φίλο ή φίλη, €300 ο καθένας.', maths: 'Το ίδιο ενοίκιο, συν €300 εγγύηση.', gain: 'Καινούργιο σπίτι με το ίδιο μηνιαίο κόστος.', lose: 'Λίγη ιδιωτικότητα. Πρέπει να συμφωνήσετε για λογαριασμούς και καθαριότητα.' },
          { text: 'Μένω έναν χρόνο ακόμη και συνεχίζω να αποταμιεύω.', maths: '€0 παραπάνω φέτος.', gain: 'Περισσότερες αποταμιεύσεις για όταν μετακομίσεις.', lose: 'Την ανεξαρτησία σου για έναν χρόνο ακόμη.' }],
        talk: 'Ποια άλλα έξοδα έχει μια μετακόμιση που δεν γράφει η αγγελία;', key: 'Η μετακόμιση κοστίζει και στην αρχή, όχι μόνο κάθε μήνα.'
      }
    },
    g: {
      title: 'Οδηγός εκπαιδευτικού: Προσομοιωτής Ζωής για την τάξη', back: 'Άνοιγμα του παιχνιδιού', print: 'Εκτύπωση ή αποθήκευση σε PDF',
      lead: 'Οι μαθητές και οι μαθήτριες μπαίνουν στη θέση ενός νέου ανθρώπου στην πρώτη του δουλειά και παίρνουν μαζί αποφάσεις για τα χρήματα. Κάθε επιλογή δείχνει τις πράξεις, τι προσφέρει και τι στερεί. Προτείνεται για ηλικίες 15 έως 18.',
      needT: 'Τι χρειάζεστε', need: ['Ένα κινητό, τάμπλετ ή υπολογιστή ανά ζευγάρι, ή μία οθόνη για όλη την τάξη.', 'Σύνδεση στο διαδίκτυο για να ανοίξει η σελίδα.', 'Χαρτί, αν θέλετε τα ζευγάρια να σημειώνουν τους λόγους τους.'],
      privT: 'Ιδιωτικότητα', priv: 'Δεν υπάρχουν λογαριασμοί, ονόματα, διαφημίσεις ή πληρωμές. Η σελίδα δεν αποθηκεύει ούτε στέλνει τις απαντήσεις των μαθητών και δεν χρησιμοποιεί τεχνητή νοημοσύνη. Όπως σε κάθε ιστοσελίδα, η εταιρεία φιλοξενίας μπορεί να δει ότι άνοιξε μια σελίδα.',
      aimT: 'Μετά το μάθημα, οι μαθητές και οι μαθήτριες μπορούν', aims: ['να εξηγούν γιατί η αποταμίευση τη μέρα της πληρωμής βοηθά πολλούς ανθρώπους', 'να συγκρίνουν το συνολικό κόστος όταν πληρώνουν αμέσως, με δόσεις ή με δάνειο', 'να αναγνωρίζουν προειδοποιητικά σημάδια απάτης', 'να περιγράφουν τι στερούνται με κάθε επιλογή'],
      planT: 'Σχέδια μαθήματος', plan15: '15 λεπτά, 5 αποφάσεις', plan30: '30 λεπτά, 8 αποφάσεις',
      p15: [['2 λεπτά', 'Ρωτήστε: «Αν σας έμεναν €200 κάθε μήνα, τι θα τα κάνατε;» Ακούστε τρεις απαντήσεις.'], ['9 λεπτά', 'Τα ζευγάρια παίζουν την έκδοση των 15 λεπτών. Ζητήστε τους να συμφωνούν πριν από κάθε επιλογή.'], ['4 λεπτά', 'Τα ζευγάρια συγκρίνουν αποτελέσματα. Συζητήστε το μήνυμα της απάτης και το συνολικό κόστος του δανεισμού.']],
      p30: [['3 λεπτά', 'Κάντε την αρχική ερώτηση και εξηγήστε τις λέξεις: αποταμίευση, δόσεις, εγγύηση.'], ['17 λεπτά', 'Τα ζευγάρια παίζουν την έκδοση των 30 λεπτών και γράφουν έναν λόγο για κάθε επιλογή.'], ['7 λεπτά', 'Δύο ζευγάρια ενώνονται και βρίσκουν την απόφαση που έκανε τη μεγαλύτερη διαφορά στα αποτελέσματά τους.'], ['3 λεπτά', 'Κάθε μαθητής και μαθήτρια γράφει ένα πράγμα που θα εφαρμόσει αυτόν τον μήνα.']],
      oneT: 'Με μία οθόνη', one: 'Δείξτε το παιχνίδι στον πίνακα. Διαβάστε δυνατά κάθε κατάσταση, δώστε στα ζευγάρια 30 δευτερόλεπτα να συζητήσουν και ψηφίστε με ανάταση του χεριού. Διαλέξτε την απάντηση με τις περισσότερες ψήφους.',
      careT: 'Καλό είναι να γνωρίζετε', care: ['Τα χρήματα μπορεί να είναι ευαίσθητο θέμα στο σπίτι. Κρατήστε τη συζήτηση στον χαρακτήρα του παιχνιδιού και μη ζητάτε οικονομικά στοιχεία της οικογένειας.', 'Το τελικό ποσό δεν είναι βαθμολογία. Ένα ζευγάρι μπορεί να έχει λιγότερα χρήματα και πολύ καλούς λόγους.', 'Μόνο η απάτη έχει μια ξεκάθαρα λάθος απάντηση. Στην ερώτηση για τις επενδύσεις το αποτέλεσμα είναι τυχαίο, για να φανεί ο κίνδυνος.', 'Τα ποσά είναι απλοποιημένα. Οι φόροι, τα επιδόματα και οι κανόνες διαφέρουν από χώρα σε χώρα και αλλάζουν.'],
      decT: 'Οι αποφάσεις', key: 'Βασική ιδέα', in15: 'Και στις δύο εκδόσεις', in30: 'Μόνο στην έκδοση των 30 λεπτών', effect: 'Αποτέλεσμα',
      wordsT: 'Λέξεις που χρειάζονται εξήγηση', words: [['Καθαρός μισθός', 'Όσα φτάνουν στον λογαριασμό σου μετά τους φόρους και τις εισφορές.'], ['Δόσεις', 'Πληρωμή μιας τιμής σε μικρότερα μέρη, μερικές φορές με επιπλέον κόστος.'], ['Τόκος', 'Όσα πληρώνεις για να δανειστείς ή κερδίζεις όταν αποταμιεύεις.'], ['Πληθωρισμός', 'Όταν οι τιμές ανεβαίνουν και τα ίδια χρήματα αγοράζουν λιγότερα.'], ['Εγγύηση', 'Χρήματα που κρατά ο ιδιοκτήτης και επιστρέφει αν δεν υπάρχουν ζημιές.']],
      foot: 'Δημιουργήθηκε από το PlayAI. Δωρεάν για χρήση και εκτύπωση στο μάθημα. Εκπαιδευτικό υλικό, όχι οικονομική συμβουλή.'
    }
  }
};

const params = new URLSearchParams(location.search);
let lang = params.get('lang') === 'el' || (!params.get('lang') && /^el/.test(navigator.language || '')) ? 'el' : 'en';
const euro = n => (n < 0 ? '−' : '') + '€' + Math.abs(n).toString().replace(/\B(?=(\d{3})+$)/g, lang === 'el' ? '.' : ',');
const signed = n => (n > 0 ? '+' : '') + euro(n);

function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

function setLang(next) {
  lang = next;
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  document.documentElement.lang = lang;
}
