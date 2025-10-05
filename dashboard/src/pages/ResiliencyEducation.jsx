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

const ResiliencyEducation = () => {
  const navigate = useNavigate();
  const tiles = [
    { id: 1, title: "Anxiety Stress and Depression" },
    { id: 2, title: "Feeling sad" },
    { id: 3, title: "Feeling lonely" },
    { id: 4, title: "Feeling nervous" },
    { id: 5, title: "Feeling worried" },
    { id: 6, title: "Feeling afraid" },
    { id: 7, title: "Impeding of Usual Activities" },
    { id: 8, title: "Grades" },
    { id: 9, title: "Recognizing stress" },
    { id: 10, title: "Recognizing anxiety" },
    { id: 11, title: "Recognizing depression" },
    { id: 12, title: "Awareness of Supports" },
    { id: 13 ,title: "Seeking Support"},
    { id: 14 ,title: "Trusted Adult"},
    { id: 15 ,title: "Engagement in Self harm"},
    { id: 16 ,title: "Considering Suicide"},
    { id: 17 ,title: "Attempting Suicide"},
    { id: 18 ,title: "Making a Plan for Suicide"},
  ];


  const handleClick = (title) => {
    navigate("/data", { state: { selectedTitle: title, section: "Resiliency Education" } });
  };


  return (
    <Container>
      <HeaderTitle>Resiliency Education</HeaderTitle>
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

export default ResiliencyEducation;