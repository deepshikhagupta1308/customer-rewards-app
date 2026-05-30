import {
  DEFAULT_LAST_THREE_MONTH_INDEXES,
  LAST_THREE_MONTHS,
  MONTHS,
} from '../constants/appConstants.js';

export function calculateRewardPoints(amount) {
  const dollars = Math.floor(Number(amount));

  if (!Number.isFinite(dollars) || dollars <= 50) {
    return 0;
  }

  const pointsBetween50And100 = Math.max(Math.min(dollars, 100) - 50, 0);
  const pointsOver100 = Math.max(dollars - 100, 0) * 2;

  return pointsBetween50And100 + pointsOver100;
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function getMonthLabel(monthIndex) {
  return MONTHS.find((month) => month.value === monthIndex)?.label ?? '';
}

export function getSelectedPeriodLabel(selectedYear, selectedMonth) {
  if (selectedMonth === LAST_THREE_MONTHS) {
    return getLastThreeMonths(Number(selectedYear))
      .map((period) => getMonthLabel(period.monthIndex))
      .join(', ');
  }

  return getMonthLabel(Number(selectedMonth));
}

export function getLastThreeMonths(year) {
  return DEFAULT_LAST_THREE_MONTH_INDEXES.map((monthIndex) => ({ year, monthIndex }));
}

export function isTransactionInFilter(transaction, selectedYear, selectedMonth) {
  const transactionDate = new Date(transaction.date);
  const transactionYear = transactionDate.getUTCFullYear();
  const transactionMonth = transactionDate.getUTCMonth();

  if (transactionYear !== Number(selectedYear)) {
    return false;
  }

  if (selectedMonth === LAST_THREE_MONTHS) {
    return getLastThreeMonths(Number(selectedYear)).some(
      (period) => period.year === transactionYear && period.monthIndex === transactionMonth,
    );
  }

  return transactionMonth === Number(selectedMonth);
}

export function addRewardPoints(transactions) {
  return transactions.map((transaction) => ({
    ...transaction,
    rewardPoints: calculateRewardPoints(transaction.amount),
  }));
}

export function getCustomers(transactions) {
  const customerIds = [...new Set(transactions.map((transaction) => transaction.customerId))];
  return customerIds.sort().map((customerId) => ({
    customerId,
    transactionCount: transactions.filter((transaction) => transaction.customerId === customerId).length,
  }));
}

export function getMonthlyRewards(transactions, selectedYear, selectedMonth) {
  const periods =
    selectedMonth === LAST_THREE_MONTHS
      ? getLastThreeMonths(Number(selectedYear))
      : [{ year: Number(selectedYear), monthIndex: Number(selectedMonth) }];

  return periods.map(({ monthIndex }) => {
    const monthTransactions = transactions.filter((transaction) => {
      const date = new Date(transaction.date);
      return date.getUTCFullYear() === Number(selectedYear) && date.getUTCMonth() === monthIndex;
    });

    return {
      monthIndex,
      monthLabel: getMonthLabel(monthIndex),
      rewardPoints: monthTransactions.reduce((sum, transaction) => sum + transaction.rewardPoints, 0),
      transactionCount: monthTransactions.length,
    };
  });
}
