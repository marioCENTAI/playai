// what lies on the stones, what Rico says, and how the light changes from level to level
export const ITEMS = {
  coin: { value: 10, weight: 50, size: 1.12, y: .52, spin: 1 }, gem: { value: 50, weight: 18, size: 1.08, y: .50, spin: 1 }, star: { value: 100, weight: 6, size: 1.0, y: .56, spin: 0 }, shield: { shield: 1, weight: 6, size: 1.0, y: .52 },
  bomb: { bad: 1, weight: 30, size: 1.12, y: .42 }, tax: { bad: 1, weight: 20, size: 1.05, y: .46 },
};
export const TIPS = [
  'Saving €5 a day adds up to €1,825 in a year.', '€100 that earns 7% a year grows to about €200 in ten years.', 'Spend less than you earn, every month. That is the whole secret of saving.', 'The earlier you start saving, the more time your money has to grow.',
  'Pay off the most expensive debt first. It saves you the most.', 'Don’t put all your savings in one place. Spreading them out lowers the risk.', 'Taxes and bills are easier when you set money aside for them on payday.', 'Insurance is for the surprises you could not pay for yourself.', 'Wait a day before you buy something you did not plan. Often you won’t want it any more.', 'Keep a little money for emergencies, so a surprise does not become a debt.',
];
export const CHALLENGES = ['Save €5 this week and put it somewhere you won’t touch it.', 'Write down everything you spend tomorrow.', 'Find one thing you pay for every month and no longer use.', 'Skip one snack or drink this week and save the money.', 'Choose one thing to save for, and work out how many weeks it will take.'];
export const SAY = {
  gem: ['A gem is worth €50. Good things take a bit of patience.', 'A gem! That is five coins in one bite.'], star: ['A star is worth €100. Chances like that are rare.', '€100 in one bite!'], shield: ['Insurance: for 8 seconds, debt and tax can’t hurt you.', 'You’re insured for 8 seconds.'],
  bomb: ['Debt shrinks what you own. Steer around it.', 'That debt cost you €30 and part of your tail.'], tax: ['A tax bill! Set money aside and it won’t hurt so much.', 'Tax time. That cost you €30.'], die: ['Good run! Every saver has a bad day.', 'So close. Try once more.'],
};
const day = { sunC: [3.1, 2.62, 1.92], skyC: [.50, .66, .95], fireC: [6, 2.6, .8], zen: [.13, .42, 1.15], hor: [.80, .98, 1.12], night: 0, expo: .62, tone: [1.03, 1, .96] };
const late = { sunC: [3.0, 2.25, 1.35], skyC: [.50, .55, .80], fireC: [10, 4.4, 1.3], zen: [.16, .36, .95], hor: [1.05, .82, .62], night: .06, expo: .62, tone: [1.05, .99, .93] };
const sunset = { sunC: [2.9, 1.28, .50], skyC: [.44, .36, .58], fireC: [22, 9.5, 2.8], zen: [.15, .16, .42], hor: [1.15, .52, .30], night: .25, expo: .74, tone: [1.05, .98, .98] };
const dusk = { sunC: [.95, .42, .40], skyC: [.26, .27, .55], fireC: [55, 23, 6.4], zen: [.055, .07, .24], hor: [.48, .25, .36], night: .65, expo: 1.05, tone: [1.02, .98, 1.05] };
const night = { sunC: [.23, .34, .66], skyC: [.055, .09, .22], fireC: [95, 39, 10.5], zen: [.010, .018, .060], hor: [.045, .075, .17], night: 1, expo: 1.35, tone: [1, 1, 1.05] };
const dawn = { sunC: [2.1, 1.25, .85], skyC: [.42, .46, .72], fireC: [18, 8, 2.4], zen: [.14, .22, .55], hor: [1.0, .66, .58], night: .2, expo: .88, tone: [1.04, .99, 1] };
export const TIMES = [day, late, sunset, dusk, night, night, night, dawn];
