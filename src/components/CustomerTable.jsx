import { useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { CUSTOMER_PAGE_SIZE } from '../constants/appConstants.js';
import Pagination from './Pagination.jsx';

const Heading = styled.h2`
  font-size: 1.22rem;
  margin: 0 0 6px;
`;

const Subheading = styled.p`
  color: #5a687a;
  margin: 0 0 14px;
`;

const Search = styled.input`
  background: #f8fbfd;
  border: 1px solid #cbd9e6;
  border-radius: 6px;
  color: #1b2a3a;
  font: inherit;
  margin-bottom: 12px;
  min-height: 42px;
  padding: 10px 12px;
  width: 100%;

  &::placeholder {
    color: #8a98a8;
  }

  &:focus {
    border-color: #2f6f9f;
    box-shadow: 0 0 0 3px rgba(33, 107, 163, 0.16);
    outline: none;
  }
`;

const ResultCount = styled.div`
  color: #657386;
  font-size: 0.86rem;
  margin-bottom: 10px;
`;

const List = styled.div`
  display: grid;
  gap: 10px;
`;

const SelectButton = styled.button`
  align-items: center;
  background: ${({ $isActive }) => ($isActive ? '#17324d' : '#ffffff')};
  border: 1px solid ${({ $isActive }) => ($isActive ? '#17324d' : '#d9e4ee')};
  border-radius: 6px;
  box-shadow: ${({ $isActive }) =>
    $isActive ? '0 14px 30px rgba(23, 50, 77, 0.18)' : '0 8px 20px rgba(29, 48, 74, 0.05)'};
  color: ${({ $isActive }) => ($isActive ? '#ffffff' : '#1b2a3a')};
  cursor: pointer;
  display: grid;
  gap: 12px;
  grid-template-columns: auto minmax(0, 1fr) auto;
  padding: 13px;
  text-align: left;
  width: 100%;

  &:hover {
    border-color: #2f6f9f;
    transform: translateY(-1px);
  }
`;

const Avatar = styled.span`
  align-items: center;
  background: ${({ $isActive }) => ($isActive ? '#e7b95c' : '#eaf2f8')};
  border-radius: 50%;
  color: ${({ $isActive }) => ($isActive ? '#172436' : '#1b5579')};
  display: inline-flex;
  font-weight: 800;
  height: 40px;
  justify-content: center;
  width: 40px;
`;

const CustomerId = styled.span`
  display: block;
  font-weight: 800;
`;

const CustomerMeta = styled.span`
  color: ${({ $isActive }) => ($isActive ? '#d9e8f5' : '#657386')};
  display: block;
  font-size: 0.88rem;
  margin-top: 2px;
`;

const Status = styled.span`
  background: ${({ $isActive }) => ($isActive ? '#e7b95c' : '#eef4fb')};
  border-radius: 999px;
  color: ${({ $isActive }) => ($isActive ? '#172436' : '#205d87')};
  font-size: 0.8rem;
  font-weight: 800;
  padding: 6px 10px;
`;

const Empty = styled.div`
  background: #fbfdff;
  border: 1px dashed #b8c9d9;
  border-radius: 8px;
  color: #657386;
  padding: 18px;
  text-align: center;
`;

function CustomerTable({ customers, selectedCustomerId, onSelectCustomer }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return customers;
    }

    return customers.filter((customer) => customer.customerId.toLowerCase().includes(query));
  }, [customers, searchTerm]);

  const totalPages = Math.ceil(filteredCustomers.length / CUSTOMER_PAGE_SIZE);

  useEffect(() => {
    setCurrentPage(1);
  }, [customers.length, searchTerm]);

  const visibleCustomers = useMemo(() => {
    const startIndex = (currentPage - 1) * CUSTOMER_PAGE_SIZE;
    return filteredCustomers.slice(startIndex, startIndex + CUSTOMER_PAGE_SIZE);
  }, [filteredCustomers, currentPage]);

  return (
    <>
      <Heading>Pick a customer</Heading>
      <Subheading>Search by ID instead of paging through a long customer list.</Subheading>
      <Search
        aria-label="Search customers"
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search customer ID, for example R001"
        type="search"
        value={searchTerm}
      />
      <ResultCount>
        Showing {visibleCustomers.length} of {filteredCustomers.length} matching customers
      </ResultCount>
      {visibleCustomers.length === 0 ? (
        <Empty>No customers found</Empty>
      ) : (
        <List>
          {visibleCustomers.map((customer) => {
            const isActive = selectedCustomerId === customer.customerId;
            return (
              <SelectButton
                key={customer.customerId}
                $isActive={isActive}
                onClick={() => onSelectCustomer(customer.customerId)}
                type="button"
              >
                <Avatar $isActive={isActive}>{customer.customerId.slice(-2)}</Avatar>
                <span>
                  <CustomerId>{customer.customerId}</CustomerId>
                  <CustomerMeta $isActive={isActive}>
                    {customer.transactionCount} recorded transactions
                  </CustomerMeta>
                </span>
                <Status $isActive={isActive}>{isActive ? 'Active' : 'View'}</Status>
              </SelectButton>
            );
          })}
        </List>
      )}
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </>
  );
}

CustomerTable.propTypes = {
  customers: PropTypes.arrayOf(
    PropTypes.shape({
      customerId: PropTypes.string.isRequired,
      transactionCount: PropTypes.number.isRequired,
    }),
  ).isRequired,
  selectedCustomerId: PropTypes.string.isRequired,
  onSelectCustomer: PropTypes.func.isRequired,
};

export default CustomerTable;
