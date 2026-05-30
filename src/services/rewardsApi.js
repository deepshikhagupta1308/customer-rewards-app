import { API_DELAY_MS } from '../constants/appConstants.js';
import { logger } from '../utils/logger.js';

export async function fetchTransactions() {
  logger.info('Fetching transactions from mock JSON file');

  return new Promise((resolve, reject) => {
    window.setTimeout(async () => {
      try {
        const response = await fetch('/data/transactions.json');

        if (!response.ok) {
          throw new Error('Unable to load transaction data');
        }

        const data = await response.json();
        logger.info('Transactions loaded', { transactionCount: data.transactions.length });
        resolve(data.transactions);
      } catch (error) {
        logger.error('Transaction fetch failed', { message: error.message });
        reject(error);
      }
    }, API_DELAY_MS);
  });
}
