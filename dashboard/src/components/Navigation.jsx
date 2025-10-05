import { Link } from 'react-router-dom';
import styled from 'styled-components';
import logo from '../assets/logo.png';

const Navbar = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #1a237e;
  color: white;
  z-index: 1000;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;

  &:hover {
    color: #fbc02d;
  }
`;

const LogoImageContainer = styled.div`
  margin-top: 60px;
  text-align: center;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);

  img {
    max-width: 300px;
    height: auto;
    display: block;
    margin: auto;
  }
`;

const Navigation = () => {
  return (
    <>
      <Navbar>
        <NavLinks>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </NavLinks>
      </Navbar>
      <LogoImageContainer>
        <img src={logo} alt="Dashboard Logo" />
      </LogoImageContainer>
    </>
  );
};

export default Navigation;
