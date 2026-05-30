import { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { TRANSACTION_PAGE_SIZE } from '../constants/appConstants.js';
import { formatCurrency, getMonthLabel } from '../utils/rewards.js';
import Pagination from './Pagination.jsx';

const Heading = styled.h2`
  font-size: 1.22rem;
  margin: 0 0 6px;
`;

const Subheading = styled.p`
  color: #5a687a;
  margin: 0 0 14px;
`;

const Table = styled.table`
  border-collapse: collapse;
  width: 100%;
`;

const TableWrap = styled.div`
  border: 1px solid #dce7f0;
  border-radius: 8px;
  overflow-x: auto;
`;

const HeaderCell = styled.th`
  background: #f3f7fb;
  border-bottom: 1px solid #dce7f0;
  color: #5b6a7d;
  font-size: 0.82rem;
  padding: 12px;
  text-align: left;
  text-transform: uppercase;
`;

const Cell = styled.td`
  border-bottom: 1px solid #e3e8f0;
  color: #263548;
  padding: 13px 12px;
`;

const Row = styled.tr`
  &:nth-child(even) {
    background: #fbfdff;
  }

  &:hover {
    background: #f4f9fd;
  }

  &:last-child ${Cell} {
    border-bottom: 0;
  }
`;

const Empty = styled.div`
  background: #fbfdff;
  border: 1px dashed #b8c9d9;
  border-radius: 8px;
  color: #536174;
  padding: 28px 18px;
  text-align: center;
`;

const Points = styled.strong`
  background: #eaf5ee;
  border-radius: 999px;
  color: #1f6f49;
  display: inline-block;
  min-width: 48px;
  padding: 5px 10px;
  text-align: center;
`;

const TransactionId = styled.span`
  color: #1b5579;
  font-weight: 800;
`;

function TransactionsTable({ transactions }) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(transactions.length / TRANSACTION_PAGE_SIZE);

  useEffect(() => {
    setCurrentPage(1);
  }, [transactions.length]);

  const visibleTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * TRANSACTION_PAGE_SIZE;
    return transactions.slice(startIndex, startIndex + TRANSACTION_PAGE_SIZE);
  }, [transactions, currentPage]);

  if (transactions.length === 0) {
    return (
      <section>
        <Heading>Transaction details</Heading>
        <Subheading>Each row shows the purchase amount and the points earned from that purchase.</Subheading>
        <Empty>No transactions for this customer and period</Empty>
      </section>
    );
  }

  return (
    <section>
      <Heading>Transaction details</Heading>
      <Subheading>Each row shows the purchase amount and the points earned from that purchase.</Subheading>
      <TableWrap>
        <Table>
          <thead>
            <tr>
              <HeaderCell>Transaction</HeaderCell>
              <HeaderCell>Date</HeaderCell>
              <HeaderCell>Month</HeaderCell>
              <HeaderCell>Amount</HeaderCell>
              <HeaderCell>Points</HeaderCell>
            </tr>
          </thead>
          <tbody>
            {visibleTransactions.map((transaction) => {
              const date = new Date(transaction.date);
              return (
                <Row key={transaction.transactionId}>
                  <Cell>
                    <TransactionId>{transaction.transactionId}</TransactionId>
                  </Cell>
                  <Cell>{date.toISOString().slice(0, 10)}</Cell>
                  <Cell>{getMonthLabel(date.getUTCMonth())}</Cell>
                  <Cell>{formatCurrency(transaction.amount)}</Cell>
                  <Cell>
                    <Points>{transaction.rewardPoints}</Points>
                  </Cell>
                </Row>
              );
            })}
          </tbody>
        </Table>
      </TableWrap>
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </section>
  );
}

TransactionsTable.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      customerId: PropTypes.string.isRequired,
      transactionId: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
      date: PropTypes.string.isRequired,
      rewardPoints: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

export default TransactionsTable;
