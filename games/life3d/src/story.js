// the story and its numbers, word for word from the first Life Simulator
const A = [
  {
    age:18,
    badge:'🎓 Life Choice',badgeType:'milestone',
    setting:'September. Your bedroom. 11pm.',
    narrative:"You just got your final school results. Not bad. Your €500 savings sit in a bank account your mum opened when you were 10. Three paths are in front of you. Your friends are splitting up — some going to uni, some going straight to work, one already trying to build something online. This is the first real decision of your adult life.",
    question:"What do you do?",
    choices:[
      {text:"Go travelling for a year — you need to find yourself first.",good:false,feedback:"You return broke, behind, and slightly embarrassed. Your peers have a year's head start on you.",wealthChange:-500,incomeChange:0},
      {text:"Start a business degree. Take a student loan.",good:true,feedback:"Hard 3 years but your earning power doubles. The loan stings — but it's an investment.",wealthChange:-200,incomeChange:500},
      {text:"Skip uni. Get a job, any job. Start earning and saving NOW.",good:true,feedback:"You're behind on paper but ahead in savings and real-world experience. It compounds.",wealthChange:200,incomeChange:1200},
      {text:"Build an online business from your bedroom. Go all in.",good:true,feedback:"Risky but smart. You fail twice and succeed once. That success pays for everything.",wealthChange:100,incomeChange:800},
    ]
  },
  {
    age:22,
    badge:'💀 Temptation',badgeType:'drama',
    setting:'Friday night. Your flat. After your first real paycheck.',
    narrative:"You've been working for 6 months. Earning €1,500 a month. You finally feel like an adult. Your bank sends you a letter — you've been pre-approved for a credit card with a €5,000 limit. Your friends are going on a weekend in Ibiza. Your rent is covered. You have €2,000 saved. The card is sitting there, shiny, waiting.",
    question:"What do you do with the credit card?",
    choices:[
      {text:"Activate it. Book Ibiza. You've earned this.",good:false,feedback:"The hangover lasts longer than the holiday. €2,000 of credit card debt at 20% APR follows you for 3 years.",wealthChange:-1500,incomeChange:-200},
      {text:"Activate it. Keep it for genuine emergencies. Pay it off monthly.",good:true,feedback:"Perfect discipline. You're building a credit score that will save you thousands on your mortgage later.",wealthChange:0,incomeChange:0},
      {text:"Shred the letter. You don't trust yourself.",good:false,feedback:"Honest but costly. No credit history makes banks nervous. Getting a mortgage later is much harder.",wealthChange:0,incomeChange:-100},
      {text:"Activate it. Use 10% of the limit. Pay it off every single month.",good:true,feedback:"Textbook smart. A growing credit score with zero interest paid. Future you sends thanks.",wealthChange:200,incomeChange:0},
    ]
  },
  {
    age:25,
    badge:'💰 The Bonus',badgeType:'opportunity',
    setting:'Monday morning. Your manager\'s office.',
    narrative:"You did well. Really well. Your manager slides an envelope across the desk — a €3,000 performance bonus. Your first ever. Outside, your phone is buzzing with WhatsApp messages. Your group is planning a week in Tulum, Mexico. €1,800 for the whole trip. Your rent is fine. You have €4,000 already saved. This bonus feels like freedom.",
    question:"What do you do with the €3,000?",
    choices:[
      {text:"Book Tulum. Life is short. You'll save next month.",good:false,feedback:"Great photos. But €3,000 invested at 25 at 7% annual return would be worth €32,000 by retirement. That's the real cost of the trip.",wealthChange:-3000,incomeChange:0},
      {text:"Put it all in a savings account. Safe is safe.",good:false,feedback:"Inflation runs at 3%. Your savings account pays 1.5%. You're technically losing purchasing power every month.",wealthChange:3000,incomeChange:20},
      {text:"Invest €2,500 in a global index fund. Keep €500 for fun.",good:true,feedback:"This is how wealth is built. Not one big move — a hundred small smart ones. This €2,500 will likely be worth €18,000+ in 20 years.",wealthChange:2500,incomeChange:150},
      {text:"Put it toward a rental property deposit.",good:true,feedback:"Bold at 25. Property is one of the most proven wealth-building tools — especially if you can generate rental income.",wealthChange:3000,incomeChange:400},
    ]
  },
  {
    age:28,
    badge:'😰 The Phone Call',badgeType:'drama',
    setting:'Tuesday. 11:47pm. You\'re already in bed.',
    narrative:"Your phone rings. It's Marco — your best friend since school. His voice sounds strange. He's been building a restaurant for two years. It opens in 3 weeks. But the last supplier just pulled out and he's €5,000 short. Without it, the whole thing collapses. He's not asking for a favour — he's begging. You have €8,000 saved. This is your emergency fund. Your rent buffer. Your security. And Marco is crying.",
    question:"What do you do?",
    choices:[
      {text:"Transfer the €5,000 tonight. He's your best friend.",good:false,feedback:"The restaurant fails 4 months after opening. The €5,000 is gone. So is some of the friendship.",wealthChange:-5000,incomeChange:0},
      {text:"Send €500 — enough to show you care but protect your future.",good:true,feedback:"You support him without destroying yourself. He's grateful. You kept your security intact.",wealthChange:-500,incomeChange:0},
      {text:"Tell him no. Your savings are your safety net.",good:true,feedback:"Hard but right. A financial advisor would tell you never to touch your emergency fund. Marco understands eventually.",wealthChange:0,incomeChange:0},
      {text:"Offer the money as a loan with a written agreement.",good:false,feedback:"Loans to friends rarely survive. The agreement sits unsigned. The friendship becomes awkward. The money disappears.",wealthChange:-5000,incomeChange:0},
    ]
  },
  {
    age:30,
    badge:'🚀 The Offer',badgeType:'twist',
    setting:'Thursday afternoon. A coffee shop near your office.',
    narrative:"Sofia slides a contract across the table. She's founding a tech startup and wants you as employee number 3. The catch: your salary drops from €2,500 to €1,800 a month. But you'd get 2% equity. The company has a real shot — she's raised seed funding, there are 3 paying customers already. But you have a mortgage application in progress, a partner, and a comfortable life. Risk or security?",
    question:"What do you do?",
    choices:[
      {text:"Stay at your job. Stability is everything right now.",good:false,feedback:"2 years later, Sofia's startup is acquired for €9 million. Your 2% would have been worth €180,000. You get a 3% pay rise instead.",wealthChange:0,incomeChange:0},
      {text:"Take the leap. Join Sofia.",good:true,feedback:"18 months of stress. Then the acquisition offer. Your €180,000 in equity changes everything. You calculated the risk correctly.",wealthChange:180000,incomeChange:-700},
      {text:"Negotiate. Ask your employer for a raise before deciding.",good:true,feedback:"Smart. You get €2,800/month, a promotion, and avoid the startup risk. Solid, steady, smart.",wealthChange:0,incomeChange:300},
      {text:"Counter-offer Sofia — you'll join for 4% equity or nothing.",good:false,feedback:"She says no. Another candidate takes your spot for 2%. You watch from the outside as they all get rich.",wealthChange:0,incomeChange:0},
    ]
  },
  {
    age:33,
    badge:'🏠 The House',badgeType:'milestone',
    setting:'Sunday morning. Kitchen table. Laptop open. Coffee cold.',
    narrative:"You've been renting for 15 years between you and your partner. You have €25,000 saved. The property market has been weird — up 8% last year, analysts are divided on what comes next. Your landlord just said he might be selling the flat. You either buy now, wait, or pivot your strategy entirely. This is the biggest financial decision of your life so far.",
    question:"What do you decide?",
    choices:[
      {text:"Buy now. Stop throwing money away on rent.",good:true,feedback:"Property ownership is wealth accumulation. Your home rises 40% in the next decade. Every mortgage payment builds equity — rent payments build nothing.",wealthChange:25000,incomeChange:-800},
      {text:"Wait 2 more years. Save a bigger deposit for a better property.",good:true,feedback:"Patience pays. You save an extra €18,000, qualify for a better rate, and buy exactly what you want.",wealthChange:20000,incomeChange:0},
      {text:"Don't buy. Invest the €25,000 in global stocks and keep renting.",good:true,feedback:"Contrarian but valid. Your €25,000 in an index fund at 7% becomes €67,000 in 10 years. The flexibility of renting has real value.",wealthChange:25000,incomeChange:300},
      {text:"Buy the biggest house you can afford. Max the mortgage.",good:false,feedback:"When rates rise 2% two years later, your monthly payments jump €600. You have no buffer. Everything feels tight all the time.",wealthChange:25000,incomeChange:-1500},
    ]
  },
];

const B = [
  {age:18,badge:'🎓 Life Choice',badgeType:'milestone',
   setting:'August. Kitchen table. Morning.',
   narrative:"Your cousin just got back from working abroad and tells you about the money he made. Your €300 savings feel tiny. Three paths call you.",
   choices:[
     {text:"Work abroad for a year, save hard, come back with €8,000.",good:true,feedback:"You return with €8,000 and a new perspective. You understand the value of money in a way your friends don't yet.",wealthChange:8000,incomeChange:0},
     {text:"Start working locally right away. Steady income from day one.",good:true,feedback:"Slow and steady. By 19 you have €4,000 saved and real work experience.",wealthChange:4000,incomeChange:800},
     {text:"Spend your €300 on a course that promises to make you rich online.",good:false,feedback:"The course was mostly hype. €300 gone, nothing gained. A hard lesson about too-good-to-be-true promises.",wealthChange:-300,incomeChange:0},
   ]},
  {age:20,badge:'💳 Money Moment',badgeType:'financial',
   setting:'Friday night. Your phone buzzes.',
   narrative:"Your friend is selling his old car for €2,000. You have €2,500 saved. Having a car would make your life much easier — but it would wipe most of your savings.",
   choices:[
     {text:"Buy the car. Your time and convenience are worth it.",good:true,feedback:"Smart thinking. The car helps you get a better-paying job further away. Worth every cent.",wealthChange:-2000,incomeChange:400},
     {text:"Keep saving. Use public transport for now.",good:true,feedback:"Disciplined choice. Your savings grow to €5,000 by 21, giving you real options.",wealthChange:0,incomeChange:0},
     {text:"Buy the car AND put new rims on it using your credit card.",good:false,feedback:"The car depreciates. The credit card charges 20% interest. You're paying for something losing value.",wealthChange:-2500,incomeChange:-200},
   ]},
  {age:22,badge:'🚀 Career Jump',badgeType:'career',
   setting:'Monday. Job offer in your inbox.',
   narrative:"Two job offers arrived the same day. One pays more now. The other pays less but is in a growing field with real potential.",
   choices:[
     {text:"Take the higher salary now — €32,000 vs €26,000.",good:false,feedback:"The higher salary felt great — until the industry shrank. The other company is now worth billions.",wealthChange:15000,incomeChange:500},
     {text:"Take the lower salary in the growing company.",good:true,feedback:"Three years later your salary doubled and you have stock options worth €40,000. Best career decision you ever made.",wealthChange:5000,incomeChange:800},
     {text:"Negotiate — ask the lower-paying company to match the salary.",good:true,feedback:"They said yes! You got the best of both worlds — growing industry AND better starting salary.",wealthChange:8000,incomeChange:1000},
   ]},
  {age:25,badge:'💰 Investment Time',badgeType:'financial',
   setting:'Sunday morning. Coffee. Laptop open.',
   narrative:"You have €10,000 saved. Your colleague made €5,000 last month trading crypto. Your parents say put it in the bank. A financial advisor says invest in index funds.",
   choices:[
     {text:"Put it all in crypto like your colleague.",good:false,feedback:"Crypto dropped 70% that year. Your €10,000 became €3,000. Your colleague had already taken his profits.",wealthChange:-7000,incomeChange:0},
     {text:"Invest in a low-cost index fund and forget about it.",good:true,feedback:"Ten years later, your €10,000 is worth €22,000. Boring but brilliant. Compound interest is magic.",wealthChange:12000,incomeChange:200},
     {text:"Keep it in the bank 'for safety'.",good:false,feedback:"Inflation at 4% per year quietly ate your savings. After 5 years your €10,000 has the buying power of €8,000.",wealthChange:-2000,incomeChange:0},
   ]},
  {age:28,badge:'❤️ Life Decision',badgeType:'lifestyle',
   setting:'Saturday. Walking in the park together.',
   narrative:"Your partner wants to move to a bigger city for their dream job. It means you leave your job, your friends, everything you've built. But love is love.",
   choices:[
     {text:"Go. Love and new adventures are worth the risk.",good:true,feedback:"You find an even better job in the new city within 3 months. The leap of faith paid off.",wealthChange:5000,incomeChange:600},
     {text:"Stay. Ask them to consider staying too.",good:true,feedback:"A hard conversation — but they stayed. You both committed to building your future where you are.",wealthChange:10000,incomeChange:400},
     {text:"Go, but resent giving up your career for theirs.",good:false,feedback:"Resentment builds slowly. By 30 you're unhappy in the new city and the relationship is strained.",wealthChange:-5000,incomeChange:-300},
   ]},
  {age:30,badge:'🏠 Property Decision',badgeType:'financial',
   setting:'Estate agent office. Papers on the table.',
   narrative:"You can finally afford a deposit. A small apartment in a good location, or a bigger house further out — both the same price.",
   choices:[
     {text:"Small apartment, great location. Pay the premium.",good:true,feedback:"Location won. Five years later your apartment is worth 40% more. Great location always holds value.",wealthChange:40000,incomeChange:0},
     {text:"Bigger house, further out. More space for your money.",good:true,feedback:"More space, good schools nearby. A solid family decision even if the commute adds stress.",wealthChange:25000,incomeChange:0},
     {text:"Wait another year — prices will drop.",good:false,feedback:"Prices rose 15% that year. Waiting cost you €30,000 in additional purchase price.",wealthChange:-10000,incomeChange:0},
   ]},
];

const C = [
  {age:18,badge:'🎓 First Step',badgeType:'milestone',
   setting:'Late summer. Your room. Options everywhere.',
   narrative:"School is over. Your older brother says 'learn to code' and offers to teach you. Your best friend is starting a business and wants you involved. Or you could just find any job and start earning.",
   choices:[
     {text:"Learn to code with your brother for 6 months.",good:true,feedback:"Six months of learning opened doors you never imagined. Tech pays well and you can work from anywhere.",wealthChange:3000,incomeChange:1200},
     {text:"Join your friend's business idea.",good:false,feedback:"The business idea never quite got off the ground. 18 months later you're back to square one — but with valuable experience.",wealthChange:-1000,incomeChange:0},
     {text:"Get any job. Start earning immediately.",good:true,feedback:"Immediate income gave you confidence and savings. Sometimes the simple path is the right one.",wealthChange:5000,incomeChange:700},
   ]},
  {age:21,badge:'📱 Side Hustle',badgeType:'career',
   setting:'Thursday evening. Laptop. Energy drink.',
   narrative:"You've been freelancing evenings and weekends. Last month you earned €800 on top of your salary. Your boss offers you a promotion — but it means more hours and no time for freelancing.",
   choices:[
     {text:"Take the promotion. Stable career progression matters.",good:true,feedback:"Smart move. The promotion opened senior doors faster than freelancing would have.",wealthChange:10000,incomeChange:800},
     {text:"Decline and grow the freelancing instead.",good:true,feedback:"Bold choice. Within two years your freelance income exceeded your old salary and you work for yourself.",wealthChange:5000,incomeChange:1500},
     {text:"Accept promotion AND try to keep freelancing. Do both.",good:false,feedback:"Burnout hit at 23. You had to drop both for 3 months to recover. Health before hustle.",wealthChange:8000,incomeChange:200},
   ]},
  {age:23,badge:'💳 Debt Decision',badgeType:'financial',
   setting:'Bank. Meeting room. Loan offer.',
   narrative:"The bank offers you a €15,000 personal loan at 8% interest. You could use it to invest in further education, buy a car, or invest in the stock market.",
   choices:[
     {text:"Use the loan for a professional certification.",good:true,feedback:"The certification doubled your salary within 18 months. ROI of over 400%. Best investment ever.",wealthChange:5000,incomeChange:1500},
     {text:"Decline the loan. Never borrow unless necessary.",good:true,feedback:"Disciplined thinking. You saved instead and avoided 8% interest eating into your wealth.",wealthChange:0,incomeChange:0},
     {text:"Borrow and invest in stocks. Leverage your returns.",good:false,feedback:"Stocks dropped 30% that year. You owed €15,000 plus interest on investments worth €10,500.",wealthChange:-8000,incomeChange:-300},
   ]},
  {age:26,badge:'🌍 Big Move',badgeType:'lifestyle',
   setting:'Airport. One-way ticket in hand.',
   narrative:"A company in another country offered you a job paying twice your current salary. Tax is lower there too. But you'd leave your family, friends and comfort zone.",
   choices:[
     {text:"Go. The money and experience are worth it.",good:true,feedback:"Two years abroad changed your life. You saved €40,000, gained global experience and came back with confidence.",wealthChange:40000,incomeChange:1000},
     {text:"Negotiate remote work instead.",good:true,feedback:"They agreed! You got the salary increase without leaving. Best of both worlds.",wealthChange:20000,incomeChange:1200},
     {text:"Stay. Family and roots matter more than money.",good:true,feedback:"You stayed and built deep roots. Wealth isn't only financial — stability and belonging have real value.",wealthChange:10000,incomeChange:300},
   ]},
  {age:29,badge:'💼 Entrepreneurship',badgeType:'career',
   setting:'Coffee shop. Business plan open.',
   narrative:"You have a real business idea, €20,000 saved, and a potential first customer. But you have a stable job with good benefits. This is the moment.",
   choices:[
     {text:"Quit the job. Go all in on the business.",good:true,feedback:"Year one was brutal. Year two you turned profitable. Year three you hired your first employee. You built something real.",wealthChange:30000,incomeChange:2000},
     {text:"Start the business on the side first. Quit when it works.",good:true,feedback:"Smart risk management. 18 months of evenings and weekends — then you quit with a proven business.",wealthChange:15000,incomeChange:800},
     {text:"Keep the job. Too risky with your mortgage.",good:false,feedback:"The safe choice — but five years later you still wonder what if. The idea was acquired by someone else for €2M.",wealthChange:10000,incomeChange:300},
   ]},
  {age:32,badge:'🏠 Property Play',badgeType:'financial',
   setting:'Evening. Kitchen table. Spreadsheets.',
   narrative:"You can afford a buy-to-let property. Rental income would cover the mortgage plus €300 profit per month. But it ties up your savings and adds complexity.",
   choices:[
     {text:"Buy the rental property.",good:true,feedback:"Ten years later the property doubled in value and you earned €36,000 in rental profit. Property built your wealth.",wealthChange:50000,incomeChange:300},
     {text:"Invest the same money in index funds instead.",good:true,feedback:"Index funds returned 9% annually. Less hassle than tenants, similar long-term returns.",wealthChange:35000,incomeChange:200},
     {text:"Buy the property but let a bad tenant stay too long.",good:false,feedback:"The tenant stopped paying and caused €8,000 of damage. Property investment requires tough decisions.",wealthChange:20000,incomeChange:-100},
   ]},
];

export const EVENTS = [
  {hdr:'💔 Relationship breakdown',body:"You and your partner split after 2 years. Legal costs and moving expenses hit hard.",impact:-2200,type:'crisis'},
  {hdr:'🎁 Inheritance',body:"Your grandmother passes away. She leaves you something unexpected.",impact:4000,type:'lucky'},
  {hdr:'🏥 Medical emergency',body:"An injury means 6 weeks off work. Your sick pay doesn't fully cover it.",impact:-1800,type:'crisis'},
  {hdr:'📈 Investment windfall',body:"One of your small investments just returned 40%. Not life-changing — but not bad.",impact:0,isBonus:true,type:'lucky'},
  {hdr:'🔥 Redundancy',body:"Your company downsizes. You're given a package but lose 3 months of income.",impact:-3500,type:'crisis'},
  {hdr:'🎉 Surprise bonus',body:"Your company has its best year ever. Everyone gets an extra bonus.",impact:1500,type:'lucky'},
  {hdr:'🚗 Car crash',body:"Not your fault — but your insurance excess and a rental car cost more than expected.",impact:-900,type:'crisis'},
  {hdr:'💻 Freelance windfall',body:"A side project you almost forgot about just paid out. Unexpected €800.",impact:800,type:'lucky'},
];

export const LIVES = [A, B, C];
