import { useEffect, useMemo, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import CustomerTable from './components/CustomerTable.jsx';
import FilterBar from './components/FilterBar.jsx';
import GuidancePanel from './components/GuidancePanel.jsx';
import RewardsSummary from './components/RewardsSummary.jsx';
import TransactionsTable from './components/TransactionsTable.jsx';
import { DEFAULT_MONTH_FILTER, DEFAULT_YEAR } from './constants/appConstants.js';
import { useTransactions } from './hooks/useTransactions.js';
import { logger, logTransactionView } from './utils/logger.js';
import {
  getCustomers,
  getMonthlyRewards,
  getSelectedPeriodLabel,
  isTransactionInFilter,
} from './utils/rewards.js';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background:
      radial-gradient(circle at top left, rgba(235, 193, 94, 0.18), transparent 32rem),
      linear-gradient(180deg, #f8fafc 0%, #eef3f8 46%, #f6f8fb 100%);
    color: #1b2635;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  button, input, select {
    font: inherit;
  }

  button, input, select {
    transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease, background 160ms ease;
  }

  button:focus-visible, input:focus-visible, select:focus-visible {
    box-shadow: 0 0 0 3px rgba(33, 107, 163, 0.22);
    outline: none;
  }
`;

const Page = styled.main`
  margin: 0 auto;
  max-width: 1220px;
  padding: 24px 20px 44px;
`;

const Header = styled.header`
  background: linear-gradient(135deg, #10263d 0%, #1b4d71 62%, #2f6f7c 100%);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 8px;
  box-shadow: 0 24px 70px rgba(30, 50, 72, 0.18);
  color: #ffffff;
  margin-bottom: 18px;
  overflow: hidden;
  padding: 22px 24px;
  position: relative;
`;

const Title = styled.h1`
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  margin: 0 0 8px;
`;

const Subtitle = styled.p`
  color: #d9e8f5;
  margin: 0;
  max-width: 650px;
`;

const HeaderContent = styled.div`
  display: grid;
  gap: 18px;
  grid-template-columns: minmax(0, 1fr) auto;
  position: relative;
  z-index: 1;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const HeaderStats = styled.div`
  align-items: stretch;
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(2, minmax(120px, 1fr));
`;

const HeaderStat = styled.div`
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 8px;
  min-width: 130px;
  padding: 12px 14px;
`;

const HeaderStatLabel = styled.span`
  color: #cfe0ee;
  display: block;
  font-size: 0.78rem;
  margin-bottom: 4px;
`;

const HeaderStatValue = styled.strong`
  display: block;
  font-size: 1.35rem;
`;

const Grid = styled.section`
  display: grid;
  gap: 22px;
  grid-template-columns: minmax(310px, 0.78fr) minmax(360px, 1.45fr);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.section`
  background: #ffffff;
  border: 1px solid rgba(197, 211, 226, 0.78);
  border-radius: 8px;
  box-shadow: 0 18px 50px rgba(29, 48, 74, 0.08);
  padding: 20px;
`;

const ResultsPanel = styled(Panel)`
  display: grid;
  gap: 18px;
`;

const ContextBar = styled.div`
  align-items: center;
  background: linear-gradient(135deg, #ffffff 0%, #f4f8fb 100%);
  border: 1px solid #dce7f0;
  border-radius: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: space-between;
  padding: 16px;
`;

const ContextItem = styled.div`
  min-width: 150px;
`;

const ContextLabel = styled.span`
  color: #657386;
  display: block;
  font-size: 0.82rem;
  margin-bottom: 3px;
`;

const ContextValue = styled.strong`
  color: #142335;
  display: block;
  font-size: 1.08rem;
`;

const Message = styled.div`
  background: #ffffff;
  border: 1px solid #d9e1ec;
  border-radius: 8px;
  padding: 18px;
`;

function App() {
  const initialFilters = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const year = Number(params.get('year')) || DEFAULT_YEAR;

    return {
      customerId: params.get('customerId') || '',
      year,
      month: params.get('month') || DEFAULT_MONTH_FILTER,
    };
  }, []);

  const { transactions, isLoading, error } = useTransactions();
  const [selectedCustomerId, setSelectedCustomerId] = useState(initialFilters.customerId);
  const [selectedYear, setSelectedYear] = useState(initialFilters.year);
  const [selectedMonth, setSelectedMonth] = useState(initialFilters.month);

  const customers = useMemo(() => getCustomers(transactions), [transactions]);
  const activeCustomerId = selectedCustomerId || customers[0]?.customerId || '';

  const customerTransactions = useMemo(
    () => transactions.filter((transaction) => transaction.customerId === activeCustomerId),
    [transactions, activeCustomerId],
  );

  const filteredTransactions = useMemo(
    () =>
      customerTransactions.filter((transaction) =>
        isTransactionInFilter(transaction, selectedYear, selectedMonth),
      ),
    [customerTransactions, selectedYear, selectedMonth],
  );

  const monthlyRewards = useMemo(
    () => getMonthlyRewards(customerTransactions, selectedYear, selectedMonth),
    [customerTransactions, selectedYear, selectedMonth],
  );

  const totalRewards = monthlyRewards.reduce((sum, month) => sum + month.rewardPoints, 0);
  const selectedPeriodLabel = getSelectedPeriodLabel(selectedYear, selectedMonth);
  const totalTransactions = transactions.length;

  const handleCustomerSelect = (customerId) => {
    setSelectedCustomerId(customerId);
    logger.info('Customer selected', { customerId });
  };

  const handleFilterChange = (field, value) => {
    if (field === 'year') {
      setSelectedYear(Number(value));
    } else {
      setSelectedMonth(value);
    }
    logger.info('Filter changed', { field, value });
  };

  useEffect(() => {
    if (activeCustomerId) {
      logTransactionView(activeCustomerId, selectedYear, selectedMonth, filteredTransactions.length);
    }
  }, [activeCustomerId, filteredTransactions.length, selectedMonth, selectedYear]);

  return (
    <>
      <GlobalStyle />
      <Page>
        <Header>
          <HeaderContent>
            <div>
              <Title>Customer Rewards</Title>
              <Subtitle>
                Review customer reward points by period, with transaction-level earning details.
              </Subtitle>
            </div>
            {!isLoading && !error && (
              <HeaderStats aria-label="Rewards data overview">
                <HeaderStat>
                  <HeaderStatLabel>Customers</HeaderStatLabel>
                  <HeaderStatValue>{customers.length}</HeaderStatValue>
                </HeaderStat>
                <HeaderStat>
                  <HeaderStatLabel>Transactions</HeaderStatLabel>
                  <HeaderStatValue>{totalTransactions}</HeaderStatValue>
                </HeaderStat>
              </HeaderStats>
            )}
          </HeaderContent>
        </Header>

        {isLoading && <Message>Loading transactions...</Message>}
        {error && <Message role="alert">{error}</Message>}

        {!isLoading && !error && (
          <>
            <GuidancePanel />
            <Grid>
              <Panel>
                <CustomerTable
                  customers={customers}
                  selectedCustomerId={activeCustomerId}
                  onSelectCustomer={handleCustomerSelect}
                />
              </Panel>

              <ResultsPanel>
                <FilterBar
                  selectedYear={selectedYear}
                  selectedMonth={selectedMonth}
                  onFilterChange={handleFilterChange}
                />
                <ContextBar>
                  <ContextItem>
                    <ContextLabel>Selected customer</ContextLabel>
                    <ContextValue>{activeCustomerId}</ContextValue>
                  </ContextItem>
                  <ContextItem>
                    <ContextLabel>Selected period</ContextLabel>
                    <ContextValue>
                      {selectedPeriodLabel} {selectedYear}
                    </ContextValue>
                  </ContextItem>
                  <ContextItem>
                    <ContextLabel>Matching transactions</ContextLabel>
                    <ContextValue>{filteredTransactions.length}</ContextValue>
                  </ContextItem>
                </ContextBar>
                <RewardsSummary
                  customerId={activeCustomerId}
                  monthlyRewards={monthlyRewards}
                  totalRewards={totalRewards}
                  selectedPeriodLabel={`${selectedPeriodLabel} ${selectedYear}`}
                />
                <TransactionsTable transactions={filteredTransactions} />
              </ResultsPanel>
            </Grid>
          </>
        )}
      </Page>
    </>
  );
}

export default App;
