import { Link } from 'react-router-dom';
import styled from 'styled-components';

const ButtonContainer = styled.div`
  text-align: center;
`;

const ButtonLink = styled(Link)`
  text-decoration: none;
  color: #1a237e;
`;

const ButtonIcon = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background-color: #fbc02d;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.1);
  }
`;

const DashboardButton = ({ to, icon, label }) => {
  return (
    <ButtonContainer>
      <ButtonLink to={to}>
        <ButtonIcon>{icon}</ButtonIcon>
        <span style={{ display: 'block', marginTop: '0.5rem' }}>{label}</span>
      </ButtonLink>
    </ButtonContainer>
  );
};

export default DashboardButton;