import styled from 'styled-components';
import EmailButton from '../components/EmailButton';

const ContactContainer = styled.div`
  text-align: center;
  
  .contact-info {
    margin: 2rem 0;
  }
`;

const Contact = () => {
  return (
    <ContactContainer>
      <h1>Contact Us</h1>
      <div className="contact-info">
        <p>Email: example@youthdashboard.com</p>
        <p>Phone: +1 234 567 890</p>
      </div>
      <EmailButton href="mailto:example@youthdashboard.com">
        Questions?
      </EmailButton>
    </ContactContainer>
  );
};

export default Contact;