import styled from 'styled-components';

const AboutContainer = styled.div`
  .content-section {
    margin: 2rem 0;
    padding: 1rem;
    background-color: #f8f9fa;
    border-radius: 8px;
  }
`;

const About = () => {
  return (
    <AboutContainer>
      <h1>Youth Survey</h1>
      <div className="content-section">
        <h2>Resilience Section</h2>
        <p>Detailed content about resilience...</p>
      </div>
      <div className="content-section">
        <h2>Health & Behavior Section</h2>
        <p>Detailed content about health behaviors...</p>
      </div>
    </AboutContainer>
  );
};

export default About;