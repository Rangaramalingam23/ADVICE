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

const SubstanceAbuse = () => {
  const navigate = useNavigate();
  const tiles = [
    { id: 1, title: "Aware of support and resources available" },
    { id: 2, title: "Alcohol Consumption" },
    { id: 3, title: "Age of First Alcohol Consumption" },
    { id: 4, title: "Alcohol Consumption in the past 30 Days" },
    { id: 5, title: "Cigarette Usage" },
    { id: 6, title: "Age of First Cigarette smoked" },
    { id: 7, title: "Cigarettes Smoked in the past 30 Days" },
    { id: 8, title: "Vape Usage" },
    { id: 9, title: "Age of First Vape usage" },
    { id: 10, title: "Vaped in the past 30 Days" },
    { id: 11, title: "Marijuana Usage" },
    { id: 12, title: "Age of First Marijuana usage" },
    { id: 13, title: "Marijuana consumption in the past 30 Days" },
    { id: 14, title: "Unprescribed Medication Usage" },
    { id: 15, title: "Age of First Unprescribed Medication usage" },
    { id: 16, title: "Unprescribed Medication consumption in the past 30 Days" },
  ];

  const handleClick = (title) => {
    navigate("/data", { state: { selectedTitle: title, section: "Substance Use and Abuse" } });
  };


  return (
    <Container>
      <HeaderTitle>Substance Use and Abuse</HeaderTitle>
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

export default SubstanceAbuse;