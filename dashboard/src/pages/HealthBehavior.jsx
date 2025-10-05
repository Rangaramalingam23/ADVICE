import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  FaUserShield, FaGlobeAmericas, FaAppleAlt, FaHeartbeat,
  FaVirusSlash, FaHandsHelping, FaMedal, FaHeart, FaPills,
  FaChild
} from 'react-icons/fa';

const Container = styled.div`
  padding: 40px 20px;
  text-align: center;
  margin-top: -20px;
  min-height: 100vh;
  background: #f5f5f5;
`;

const HeaderTitle = styled.h1`
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #1a237e;
  position: relative;
  z-index: 10;
`;

const TilesContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 50px;
  justify-content: center;
  margin-top: 20px;
  padding: 40px;
`;

const Tile = styled(Link)`
  text-decoration: none;
  color: black;
`;

const TileInner = styled.div`
  width: 100%;
  height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s, box-shadow 0.3s, border 0.3s, transform 0.3s;
  border: 2px solid transparent;

  ${Tile}:hover & {
    background-color: #f9a825;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
    border: 3px solid #f9a825;
    transform: scale(1);
  }

  svg {
    font-size: 32px;
    margin-bottom: 8px;
    color: #1a237e;
  }
`;

const HealthBehaviorSection = () => {
  const tiles = [
    { title: "Injury Prevention and Safety", link: "/injury-prevention", icon: <FaUserShield /> },
    { title: "Internet Safety", link: "/internet-safety", icon: <FaGlobeAmericas /> },
    { title: "Nutrition", link: "/nutrition", icon: <FaAppleAlt /> },
    { title: "Personal Health", link: "/personal-health", icon: <FaHeartbeat /> },
    { title: "Prevention and Control of Disease", link: "/disease-prevention", icon: <FaVirusSlash /> },
    { title: "Teen Dating Violence and Abuse", link: "/teen-dating-violence", icon: <FaHandsHelping /> },
    { title: "Resiliency Education", link: "/resiliency-education", icon: <FaMedal /> },
    { title: "Sexual Abstinence", link: "/sexual-abstinence", icon: <FaHeart /> },
    { title: "Substance Use and Abuse", link: "/substance-abuse", icon: <FaPills /> },
    { title: "Child Trafficking Prevention Education", link: "/child-trafficking", icon: <FaChild /> },
  ];

  return (
    <Container>
      <HeaderTitle>Health Behavior Section</HeaderTitle>
      <TilesContainer>
        {tiles.map((tile, index) => (
          <Tile key={index} to={tile.link}>
            <TileInner>
              {tile.icon}
              <h2>{tile.title}</h2>
              <p>Click for domain dashboard</p>
            </TileInner>
          </Tile>
        ))}
      </TilesContainer>
    </Container>
  );
};

export default HealthBehaviorSection;
