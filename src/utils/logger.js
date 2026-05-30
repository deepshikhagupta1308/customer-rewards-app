const createLogEntry = (level, message, details = {}) => ({
  level,
  message,
  details,
  timestamp: new Date().toISOString(),
});

export const logger = {
  info(message, details) {
    console.info('[RewardsApp]', createLogEntry('info', message, details));
  },
  warn(message, details) {
    console.warn('[RewardsApp]', createLogEntry('warn', message, details));
  },
  error(message, details) {
    console.error('[RewardsApp]', createLogEntry('error', message, details));
  },
};

export function logTransactionView(customerId, selectedYear, selectedMonth, transactionCount) {
  logger.info('Transaction list viewed', {
    customerId,
    selectedYear,
    selectedMonth,
    transactionCount,
  });
}
