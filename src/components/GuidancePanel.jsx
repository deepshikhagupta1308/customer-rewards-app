import styled from 'styled-components';
import { QUICK_GUIDE, REWARD_RULE_SUMMARY } from '../constants/appConstants.js';

const Panel = styled.section`
  align-items: center;
  background: #ffffff;
  border: 1px solid rgba(197, 211, 226, 0.78);
  border-radius: 8px;
  box-shadow: 0 14px 38px rgba(29, 48, 74, 0.06);
  display: grid;
  gap: 18px;
  grid-template-columns: minmax(260px, 1fr) minmax(300px, 1.4fr);
  margin-bottom: 20px;
  padding: 18px 20px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Title = styled.h2`
  font-size: 1.15rem;
  margin: 0 0 6px;
`;

const Copy = styled.p`
  color: #657386;
  margin: 0;
`;

const Pills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;

  @media (max-width: 820px) {
    justify-content: flex-start;
  }
`;

const Pill = styled.span`
  background: ${({ $tone }) => ($tone === 'gold' ? '#fff4dc' : $tone === 'green' ? '#eaf7ef' : '#eef4fb')};
  border: 1px solid
    ${({ $tone }) => ($tone === 'gold' ? '#ebd39d' : $tone === 'green' ? '#c8e8d5' : '#d5e3ef')};
  border-radius: 999px;
  color: #213247;
  font-size: 0.88rem;
  font-weight: 700;
  padding: 8px 11px;
`;

function GuidancePanel() {
  return (
    <Panel>
      <div>
        <Title>{QUICK_GUIDE.title}</Title>
        <Copy>{QUICK_GUIDE.description}</Copy>
      </div>
      <Pills aria-label="Reward point rule">
        {REWARD_RULE_SUMMARY.map((rule) => (
          <Pill key={rule.label} $tone={rule.tone}>
            {rule.label}
          </Pill>
        ))}
      </Pills>
    </Panel>
  );
}

export default GuidancePanel;
