import PropTypes from 'prop-types';
import styled from 'styled-components';
import { LAST_THREE_MONTHS, MONTHS, YEARS } from '../constants/appConstants.js';

const Bar = styled.div`
  align-items: end;
  background: #f7fafc;
  border: 1px solid #dce7f0;
  border-radius: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  justify-content: space-between;
  padding: 16px;
`;

const Intro = styled.div`
  flex: 1 1 220px;
`;

const Title = styled.h2`
  font-size: 1.16rem;
  margin: 0 0 4px;
`;

const Copy = styled.p`
  color: #657386;
  margin: 0;
`;

const Field = styled.label`
  color: #425166;
  display: grid;
  flex: 1 1 180px;
  font-size: 0.9rem;
  gap: 6px;
`;

const Select = styled.select`
  background: #ffffff;
  border: 1px solid #b9c8d8;
  border-radius: 6px;
  min-height: 40px;
  padding: 8px 10px;

  &:hover {
    border-color: #2f6f9f;
  }
`;

function FilterBar({ selectedYear, selectedMonth, onFilterChange }) {
  return (
    <Bar>
      <Intro>
        <Title>Choose the reward period</Title>
        <Copy>The totals below update when the year or month changes.</Copy>
      </Intro>
      <Field>
        Year
        <Select value={selectedYear} onChange={(event) => onFilterChange('year', event.target.value)}>
          {YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </Select>
      </Field>

      <Field>
        Month
        <Select
          value={selectedMonth}
          onChange={(event) => onFilterChange('month', event.target.value)}
        >
          <option value={LAST_THREE_MONTHS}>Last 3 months</option>
          {MONTHS.map((month) => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </Select>
      </Field>
    </Bar>
  );
}

FilterBar.propTypes = {
  selectedYear: PropTypes.number.isRequired,
  selectedMonth: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

export default FilterBar;
