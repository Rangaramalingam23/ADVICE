import styled from 'styled-components';

const EmailButton = styled.a`
  display: inline-block;
  padding: 12px 24px;
  background-color: #0d47a1;
  color: white;
  border-radius: 5px;
  text-decoration: none;
  margin-top: 1rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: #1a237e;
  }
`;

export default EmailButton;