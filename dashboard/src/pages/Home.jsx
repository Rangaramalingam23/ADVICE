import styled from 'styled-components';
import DashboardButton from '../components/DashboardButton';
import { FitnessCenter, HealthAndSafety, Compare } from '@mui/icons-material';

const HomeContainer = styled.div`
  h1 {
    text-align: center;
    margin-top: 0.2rem;
    margin-bottom: 2rem;
    color: #1a237e;
    font-size: 2rem;
  }

  .video-container {
    width: 100%;
    max-width: 800px;
    margin: 1rem auto;
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    background-color: #f0f0f0;
    min-height: 450px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    overflow: hidden;
  }

  iframe {
    width: 100%;
    height: 450px;
    border: none;
  }

  .dashboard-description {
    text-align: center;
    font-size: 1.2rem;
    color: #1a237e;
    margin-top: 1rem;
  }
`;

const ButtonGrid = styled.div`
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-top: 2rem;
`;

const Home = () => {
  return (
    <HomeContainer>
      <h1>Florida-Specific Youth Survey Data Dashboard</h1>
      
      <div className="video-container">
      <iframe
        src="https://www.youtube.com/embed/B-O3uK_D3WY?start=0&autoplay=1&mute=1"
        title="YouTube Video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
      </div>


      <p className="dashboard-description">Youth Specific Dashboard</p>
      
      <ButtonGrid>
        <DashboardButton
          to="/resilience"
          icon={<FitnessCenter fontSize="large" />}
          label="Resilience Section"
        />
        <DashboardButton
          to="/health-behavior"
          icon={<HealthAndSafety fontSize="large" />}
          label="Health Behavior Section"
        />
        <DashboardButton
          to="/data-comparison"
          icon={<Compare fontSize="large" />}
          label="Data Comparison"
        />
      </ButtonGrid>
    </HomeContainer>
  );
};

export default Home;
