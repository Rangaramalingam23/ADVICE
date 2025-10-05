import React, { useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  max-width: 800px;
  margin: auto;
  text-align: center;
  padding: 50px 20px;
  background: #f5f5f5;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
  position: relative;
  transition: filter 0.3s ease-in-out;

  ${(props) => props.blur && `filter: blur(5px); pointer-events: none;`}
`;

const HeaderTitle = styled.h1`
  font-size: 36px;
  font-weight: bold;
  color: #1a237e;
  margin-bottom: 30px;
`;

const DropdownContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 25px;
  margin-bottom: 40px;
`;

const Label = styled.label`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 8px;
  display: block;
  color: #333;
`;

const Dropdown = styled.select`
  width: 100%;
  padding: 14px;
  font-size: 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  background-color: white;
  box-shadow: 0px 2px 6px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  
  &:hover {
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
  }
`;

const ExportButton = styled.button`
  padding: 14px 28px;
  font-size: 20px;
  font-weight: bold;
  background-color: #fbc02d;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s ease-in-out;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);

  &:hover {
    background-color: #ffa000;
    box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.3);
  }
`;

const PopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000; /* ✅ Ensures pop-up is in front */
`;

const PopupContainer = styled.div`
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.3);
  text-align: center;
  width: 350px;
  z-index: 1100; /* ✅ Ensures pop-up stays above everything */
`;

const PopupTitle = styled.h2`
  font-size: 20px;
  color: #1a237e;
  margin-bottom: 15px;
`;

const PopupInput = styled.input`
  width: 90%;
  padding: 12px;
  font-size: 16px;
  border: 2px solid #ddd;
  border-radius: 8px;
  margin-bottom: 15px;
`;

const PopupSubmit = styled.button`
  padding: 12px 24px;
  font-size: 16px;
  background-color: #1a237e;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: #283593;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 16px;
  color: #888;
  cursor: pointer;
  margin-top: 10px;

  &:hover {
    color: black;
  }
`;

const DataComparisonPage = () => {
  const [emailPopup, setEmailPopup] = useState(false);
  const [selectedSection, setSelectedSection] = useState("Resilience");

  const resilienceOptions = [
    "General Resilience Score", "Citizenship", "Critical Thinking", "Empathy", "Gratitude",
    "Grit", "Honesty", "Mentorship", "Perseverance", "Problem Solving",
    "Responsibility", "Responsible Decision Making", "Self-Awareness", "Self-Management"
  ];

  const healthBehaviorOptions = [
    "Injury Prevention and Safety", "Internet Safety", "Nutrition", "Personal Health",
    "Prevention and Control of Disease", "Teen Dating Violence and Abuse", "Resiliency Education",
    "Sexual Abstinence", "Substance Use and Abuse", "Child Trafficking Prevention Education"
  ];

  const demographicOptions =
    selectedSection === "Resilience" ? resilienceOptions : healthBehaviorOptions;

  const handleExport = () => setEmailPopup(true);

  const handleDownload = () => {
    setEmailPopup(false);
    const blob = new Blob([""], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Data_Comparison.xlsx";
    link.click();
  };

  return (
    <>
      {emailPopup && (
        <PopupOverlay>
          <PopupContainer>
            <PopupTitle>Enter your email to receive the data:</PopupTitle>
            <PopupInput type="email" placeholder="Your Email" />
            <PopupSubmit onClick={handleDownload}>Submit</PopupSubmit>
            <CloseButton onClick={() => setEmailPopup(false)}>Cancel</CloseButton>
          </PopupContainer>
        </PopupOverlay>
      )}

      <Container blur={emailPopup}>
        <HeaderTitle>Data Comparison</HeaderTitle>

        <DropdownContainer>
          <div>
            <Label>Select School District</Label>
            <Dropdown>
              <option>Entire Sample (Default)</option>
              <option>District A</option>
              <option>District B</option>
              <option>District C</option>
            </Dropdown>
          </div>

          <div>
            <Label>Select FSYS Section</Label>
            <Dropdown
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
            >
              <option value="Resilience">Resilience</option>
              <option value="Health Behavior">Health Behavior</option>
            </Dropdown>
          </div>

          <div>
            <Label>Select Demographics</Label>
            <Dropdown>
              {demographicOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </Dropdown>
          </div>

          <div>
            <Label>Select Administration Year</Label>
            <Dropdown>
              <option>2023</option>
              <option>2025</option>
            </Dropdown>
          </div>
        </DropdownContainer>

        <ExportButton onClick={handleExport}>Export Data</ExportButton>
      </Container>
    </>
  );
};


export default DataComparisonPage;
