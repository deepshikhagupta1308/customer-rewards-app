import PropTypes from 'prop-types';
import styled from 'styled-components';

const Wrapper = styled.div`
  align-items: center;
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 14px;
`;

const Button = styled.button`
  background: ${({ disabled }) => (disabled ? '#edf1f6' : '#ffffff')};
  border: 1px solid ${({ disabled }) => (disabled ? '#edf1f6' : '#b9c8d8')};
  border-radius: 6px;
  color: ${({ disabled }) => (disabled ? '#7a8797' : '#194f90')};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  font-weight: 800;
  min-width: 84px;
  padding: 8px 12px;

  &:hover {
    border-color: ${({ disabled }) => (disabled ? '#edf1f6' : '#2f6f9f')};
    transform: ${({ disabled }) => (disabled ? 'none' : 'translateY(-1px)')};
  }
`;

const Status = styled.span`
  background: #f4f7fb;
  border-radius: 999px;
  color: #536174;
  min-width: 92px;
  padding: 7px 10px;
  text-align: center;
`;

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <Wrapper>
      <Button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        type="button"
      >
        Previous
      </Button>
      <Status>
        {currentPage} / {totalPages}
      </Status>
      <Button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        type="button"
      >
        Next
      </Button>
    </Wrapper>
  );
}

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

export default Pagination;
