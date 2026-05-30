import { describe, expect, it } from 'vitest';
import {
  addRewardPoints,
  calculateRewardPoints,
  getMonthlyRewards,
  isTransactionInFilter,
} from '../utils/rewards.js';
import { LAST_THREE_MONTHS } from '../constants/appConstants.js';

describe('calculateRewardPoints', () => {
  it('returns 90 points for a whole number amount of 120 dollars', () => {
    expect(calculateRewardPoints(120)).toBe(90);
  });

  it('returns 0 points when the amount is 50 dollars or less', () => {
    expect(calculateRewardPoints(50)).toBe(0);
    expect(calculateRewardPoints(49.99)).toBe(0);
  });

  it('uses only complete dollars for fractional values', () => {
    expect(calculateRewardPoints(120.5)).toBe(90);
    expect(calculateRewardPoints(51.99)).toBe(1);
  });

  it('handles invalid and negative values as 0 points', () => {
    expect(calculateRewardPoints(-20)).toBe(0);
    expect(calculateRewardPoints('not-a-number')).toBe(0);
  });
});

describe('transaction filters and monthly totals', () => {
  const transactions = addRewardPoints([
    { customerId: 'C001', transactionId: 't1', amount: 120, date: '2026-03-10T00:00:00Z' },
    { customerId: 'C001', transactionId: 't2', amount: 75, date: '2026-04-10T00:00:00Z' },
    { customerId: 'C001', transactionId: 't3', amount: 200, date: '2026-01-10T00:00:00Z' },
  ]);

  it('keeps only January, February, and March for the default last three months of 2026', () => {
    const filtered = transactions.filter((transaction) =>
      isTransactionInFilter(transaction, 2026, LAST_THREE_MONTHS),
    );

    expect(filtered.map((transaction) => transaction.transactionId)).toEqual(['t1', 't3']);
  });

  it('returns monthly reward totals for selected months', () => {
    const rewards = getMonthlyRewards(transactions, 2026, LAST_THREE_MONTHS);

    expect(rewards).toEqual([
      { monthIndex: 0, monthLabel: 'January', rewardPoints: 250, transactionCount: 1 },
      { monthIndex: 1, monthLabel: 'February', rewardPoints: 0, transactionCount: 0 },
      { monthIndex: 2, monthLabel: 'March', rewardPoints: 90, transactionCount: 1 },
    ]);
  });
});
