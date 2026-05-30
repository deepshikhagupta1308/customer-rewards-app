import { useEffect, useState } from 'react';
import { fetchTransactions } from '../services/rewardsApi.js';
import { addRewardPoints } from '../utils/rewards.js';

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    fetchTransactions()
      .then((records) => {
        if (isMounted) {
          setTransactions(addRewardPoints(records));
          setError('');
        }
      })
      .catch((apiError) => {
        if (isMounted) {
          setError(apiError.message);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { transactions, isLoading, error };
}
