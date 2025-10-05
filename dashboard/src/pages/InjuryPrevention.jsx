import React from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
  padding: 40px 20px;
  text-align: center;
  min-height: 100vh;
  background: #f5f5f5;
`;

const HeaderTitle = styled.h1`
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 30px;
  color: #1a237e;
`;

const TilesContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  justify-content: center;
  align-items: center;
`;

const Tile = styled.div`
  cursor: pointer;
  text-align: center;
`;

const TileInner = styled.div`
  width: 250px;
  height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s, box-shadow 0.3s, border 0.3s, transform 0.3s;
  border: 3px solid transparent;

  ${Tile}:hover & {
    background-color: #f9a825;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
    border: 3px solid #f9a825;
    transform: scale(1.05);
  }
`;

const InjuryPrevention = () => {
  const navigate = useNavigate();
  const tiles = [
    { id: 1, title: "Texting and Driving" },
    { id: 2, title: "Drinking and Driving" },
    { id: 3, title: "Wearing a Seatbelt While Riding" },
    { id: 4, title: "Bullying" },
    { id: 5, title: "Cyber Bullying" },
    { id: 6, title: "Reporting and Recognizing Bullying" },
    { id: 7, title: "Reporting and Recognizing Cyber Bullying" },
  ];

  const handleClick = (title) => {
    navigate("/data", { state: { selectedTitle: title, section: "Injury Prevention" } });
  };

  return (
    <Container>
      <HeaderTitle>Injury Prevention and Safety</HeaderTitle>
      <TilesContainer>
        {tiles.map((tile) => (
          <Tile key={tile.id} onClick={() => handleClick(tile.title)}>
            <TileInner>
              <h3>{tile.title}</h3>
              <p>Click for data</p>
            </TileInner>
          </Tile>
        ))}
      </TilesContainer>
    </Container>
  );
};

export default InjuryPrevention;