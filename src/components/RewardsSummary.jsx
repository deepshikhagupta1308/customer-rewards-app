import PropTypes from 'prop-types';
import styled from 'styled-components';

const Heading = styled.h2`
  font-size: 1.22rem;
  margin: 0 0 6px;
`;

const Subheading = styled.p`
  color: #5a687a;
  margin: 0 0 14px;
`;

const Cards = styled.div`
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  margin-bottom: 20px;
`;

const Card = styled.article`
  background: #ffffff;
  border: 1px solid #dce5ef;
  border-radius: 8px;
  box-shadow: 0 12px 28px rgba(29, 48, 74, 0.06);
  padding: 16px;
`;

const TotalCard = styled(Card)`
  background: linear-gradient(135deg, #17324d 0%, #205a80 100%);
  border-color: #17324d;
  color: #ffffff;
  grid-column: span 2;

  @media (max-width: 760px) {
    grid-column: span 1;
  }
`;

const Label = styled.p`
  color: inherit;
  opacity: 0.72;
  margin: 0 0 8px;
`;

const Value = styled.strong`
  display: block;
  font-size: 1.9rem;
  line-height: 1;
  margin-bottom: 8px;
`;

const MonthValue = styled(Value)`
  color: #1b5579;
`;

const MonthName = styled.p`
  color: #1b2a3a;
  font-weight: 800;
  margin: 0 0 10px;
`;

function RewardsSummary({ customerId, monthlyRewards, totalRewards, selectedPeriodLabel }) {
  return (
    <section>
      <Heading>Reward summary</Heading>
      <Subheading>
        {customerId} earned these points during {selectedPeriodLabel}.
      </Subheading>
      <Cards>
        <TotalCard>
          <Label>Total reward points</Label>
          <Value>{totalRewards}</Value>
          <Label>All selected months combined</Label>
        </TotalCard>
        {monthlyRewards.map((month) => (
          <Card key={month.monthLabel}>
            <MonthName>{month.monthLabel}</MonthName>
            <MonthValue>{month.rewardPoints}</MonthValue>
            <Label>{month.transactionCount} transactions</Label>
          </Card>
        ))}
      </Cards>
    </section>
  );
}

RewardsSummary.propTypes = {
  customerId: PropTypes.string.isRequired,
  monthlyRewards: PropTypes.arrayOf(
    PropTypes.shape({
      monthIndex: PropTypes.number.isRequired,
      monthLabel: PropTypes.string.isRequired,
      rewardPoints: PropTypes.number.isRequired,
      transactionCount: PropTypes.number.isRequired,
    }),
  ).isRequired,
  totalRewards: PropTypes.number.isRequired,
  selectedPeriodLabel: PropTypes.string.isRequired,
};

export default RewardsSummary;
