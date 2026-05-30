export const YEARS = [2026, 2025, 2024, 2023, 2022, 2021];

export const MONTHS = [
  { value: 0, label: 'January' },
  { value: 1, label: 'February' },
  { value: 2, label: 'March' },
  { value: 3, label: 'April' },
  { value: 4, label: 'May' },
  { value: 5, label: 'June' },
  { value: 6, label: 'July' },
  { value: 7, label: 'August' },
  { value: 8, label: 'September' },
  { value: 9, label: 'October' },
  { value: 10, label: 'November' },
  { value: 11, label: 'December' },
];

export const LAST_THREE_MONTHS = 'LAST_THREE_MONTHS';
export const DEFAULT_LAST_THREE_MONTH_INDEXES = [0, 1, 2];
export const DEFAULT_YEAR = 2026;
export const DEFAULT_MONTH_FILTER = LAST_THREE_MONTHS;
export const CUSTOMER_PAGE_SIZE = 5;
export const TRANSACTION_PAGE_SIZE = 6;
export const API_DELAY_MS = 700;

export const REWARD_RULES = [
  {
    label: '$0 - $50',
    points: '0 points',
    note: 'Base spend',
  },
  {
    label: '$51 - $100',
    points: '1 point per dollar',
    note: 'Middle tier',
  },
  {
    label: 'Above $100',
    points: '2 points per dollar',
    note: 'Bonus tier',
  },
];

export const QUICK_GUIDE = {
  title: 'Start with a customer, then choose a month',
  description: 'Search by customer ID, pick a period, and the reward totals update automatically.',
};

export const REWARD_RULE_SUMMARY = [
  {
    label: '$0-$50: 0 points',
    tone: 'blue',
  },
  {
    label: '$51-$100: 1 point per dollar',
    tone: 'green',
  },
  {
    label: 'Above $100: 2 points per dollar',
    tone: 'gold',
  },
];
