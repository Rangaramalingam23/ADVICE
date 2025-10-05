import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import axios from "axios";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend, ChartDataLabels);

const Resilience = () => {
  const [year, setYear] = useState("2023");
  const [comparison, setComparison] = useState("Entire Sample");
  const [category, setCategory] = useState("General Resilience Score");
  const [labels, setLabels] = useState([]);
  const [data, setData] = useState([]);

  const comparisons = ["Entire Sample", "Gender Comparisons", "Grade Comparisons", "Race/Ethnicity Comparisons"];
  const categories = ["General Resilience Score", "Citizenship", "Critical Thinking", "Empathy", "Gratitude", "Grit", "Honesty", "Mentorship", "Perseverance", "Problem Solving", "Responsibility", "Responsible Decision Making", "Self-Awareness", "Self-Management"];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:5000/get_resilience_data`, {
          params: {
            comparison,
            category,
            year,
          },
        });
        setLabels(response.data.labels);
        setData(response.data.values);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [comparison, category, year]);

  const sampleData = {
    labels,
    datasets: [{
      label: category,
      data,
      backgroundColor: "#FFD54F",
      borderColor: "#FBC02D",
      borderWidth: 1,
      barThickness: 40,
    }],
  };

  const schoolYear = year === "2023" ? "2022-2023" : "2024-2025";

  return (
    <div style={{ 
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      maxWidth: "1400px",
      margin: "0 auto",
      padding: "20px",
      boxSizing: "border-box"
    }}>
      {/* Header Section */}
      <header style={{ 
        textAlign: "center", 
        marginBottom: "30px",
        padding: "20px",
        backgroundColor: "#f8f9fa",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <h1 style={{ 
          fontSize: "32px", 
          fontWeight: "700",
          color: "#333",
          marginBottom: "12px"
        }}>
          Resilience Section
        </h1>
        <div style={{
          fontSize: "16px",
          lineHeight: "1.6",
          color: "#555",
          maxWidth: "900px",
          margin: "0 auto",
          textAlign: "left"
        }}>
          <p style={{ marginBottom: "10px" }}>
            The <strong>Resilience Section</strong> of the FSYS presents data collected from a representative sample of Florida high school students during the spring of the <strong>{schoolYear}</strong> school year (n = 3,609).
          </p>
          <p>
            It reports both <strong>General Resilience Scores</strong> and <strong>Resiliency Characteristic Scores</strong> across different subgroups. Scores are based on a five-point Likert Scale (1 = Never to 5 = Almost Always).
          </p>
        </div>
      </header>

      {/* Year Selection */}
      <section style={{ 
        marginBottom: "30px",
        backgroundColor: "#f8f9fa",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ 
          fontSize: "18px", 
          fontWeight: "600",
          marginBottom: "15px",
          textAlign: "center",
          color: "#444"
        }}>
          Select Academic Year
        </h2>
        <div style={{ 
          display: "flex", 
          gap: "16px", 
          justifyContent: "center",
          flexWrap: "wrap"
        }}>
          {["2023", "2025"].map((yr) => (
            <button
              key={yr}
              onClick={() => setYear(yr)}
              style={{
                fontSize: "16px",
                padding: "12px 30px",
                border: "2px solid #ddd",
                borderRadius: "8px",
                backgroundColor: year === yr ? "#FFD54F" : "white",
                fontWeight: year === yr ? "600" : "normal",
                boxShadow: year === yr ? "0px 4px 8px rgba(0,0,0,0.15)" : "none",
                cursor: "pointer",
                transition: "all 0.2s ease",
                minWidth: "100px"
              }}
            >
              {yr}
            </button>
          ))}
        </div>
      </section>

      {/* Comparison Type */}
      <section style={{ 
        marginBottom: "30px",
        backgroundColor: "#f8f9fa",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ 
          fontSize: "18px", 
          fontWeight: "600",
          marginBottom: "15px",
          textAlign: "center",
          color: "#444"
        }}>
          Select Comparison Type
        </h2>
        <div style={{ 
          display: "flex", 
          gap: "12px", 
          justifyContent: "center",
          flexWrap: "wrap"
        }}>
          {comparisons.map((item) => (
            <button
              key={item}
              onClick={() => setComparison(item)}
              style={{
                fontSize: "14px",
                padding: "10px 15px",
                borderRadius: "6px",
                border: "2px solid #ddd",
                backgroundColor: comparison === item ? "#FFD54F" : "white",
                fontWeight: comparison === item ? "600" : "normal",
                boxShadow: comparison === item ? "0px 4px 8px rgba(0,0,0,0.1)" : "none",
                cursor: "pointer",
                transition: "all 0.2s ease",
                whiteSpace: "nowrap"
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content Area */}
      <div style={{ 
        display: "flex", 
        gap: "20px",
        alignItems: "flex-start"
      }}>
        {/* Category Sidebar */}
        <aside style={{ 
          width: "280px",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          position: "sticky",
          top: "20px"
        }}>
          <h2 style={{ 
            fontSize: "18px", 
            fontWeight: "600", 
            marginBottom: "15px",
            color: "#444"
          }}>
            Select Resilience Category
          </h2>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "1fr",
            gap: "10px"
          }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  fontSize: "14px",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "2px solid #ddd",
                  backgroundColor: category === cat ? "#FFD54F" : "white",
                  fontWeight: category === cat ? "600" : "normal",
                  boxShadow: category === cat ? "0px 4px 8px rgba(0,0,0,0.1)" : "none",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  textAlign: "left"
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </aside>

        {/* Chart Area */}
        <main style={{ 
          flexWatermark: true,
          flex: 1,
          maxWidth: "100%", // Constrain main container width
          backgroundColor: "#f8f9fa",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          boxSizing: "border-box" // Ensure padding doesn't add to width
        }}>
          {/* Score Ranges Info */}
          <div style={{ 
            marginBottom: "25px",
            padding: "15px",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            width: "100%", // Ensure it respects parent width
            boxSizing: "border-box"
          }}>
            <h3 style={{ 
              fontSize: "16px", 
              fontWeight: "600", 
              marginBottom: "8px",
              color: "#444"
            }}>
              Resilience Score Ranges:
            </h3>
            <ul style={{ 
              listStyleType: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              justifyContent: "space-around",
              flexWrap: "wrap",
              gap: "10px"
            }}>
              <li style={{ display: "flex", alignItems: "center" }}>
                <span style={{
                  display: "inline-block",
                  width: "12px",
                  height: "12px",
                  backgroundColor: "#FFC107",
                  borderRadius: "50%",
                  marginRight: "8px"
                }}></span>
                <strong>High:</strong> 3.50-5.00
              </li>
              <li style={{ display: "flex", alignItems: "center" }}>
                <span style={{
                  display: "inline-block",
                  width: "12px",
                  height: "12px",
                  backgroundColor: "#FFC107",
                  borderRadius: "50%",
                  marginRight: "8px"
                }}></span>
                <strong>Medium:</strong> 2.50-3.49
              </li>
              <li style={{ display: "flex", alignItems: "center" }}>
                <span style={{
                  display: "inline-block",
                  width: "12px",
                  height: "12px",
                  backgroundColor: "#FFC107",
                  borderRadius: "50%",
                  marginRight: "8px"
                }}></span>
                <strong>Low:</strong> 1.00-2.49
              </li>
            </ul>
          </div>

          {/* Chart Container */}
          <div style={{ 
            width: "100%", 
            maxWidth: "100%", // Ensure chart doesn't overflow
            height: "400px", 
            position: "relative",
            marginBottom: "20px",
            backgroundColor: "white",
            padding: "15px",
            borderRadius: "8px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            overflow: "hidden", // Prevent content from spilling out
            boxSizing: "border-box"
          }}>
            {labels.length === 0 || data.length === 0 ? (
              <div style={{
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "18px",
                fontWeight: "600",
                color: "#777",
              }}>
                No data available for the selected parameters
              </div>
            ) : (
              <Bar
                data={sampleData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: { 
                      beginAtZero: true, 
                      max: 5, 
                      ticks: { stepSize: 1 }, 
                      grid: { display: false } 
                    },
                    x: { 
                      grid: { display: false },
                      ticks: {
                        autoSkip: true, // Automatically skip labels to prevent overcrowding
                        maxRotation: 45, // Rotate labels for better fit
                        minRotation: 0,
                        maxTicksLimit: 10 // Limit the number of ticks to avoid overflow
                      }
                    },
                  },
                  plugins: {
                    legend: { display: false },
                    datalabels: {
                      display: true,
                      anchor: "end",
                      align: "top",
                      formatter: (value) => value.toFixed(2),
                      font: { weight: "bold", size: 12 },
                    },
                  },
                  layout: {
                    padding: {
                      left: 10,
                      right: 10 // Add padding to ensure bars don't touch edges
                    }
                  }
                }}
              />
            )}
          </div>

          {/* Footer Note */}
          <div style={{ 
            fontSize: "14px", 
            color: "#666", 
            textAlign: "center",
            padding: "12px",
            fontStyle: "italic",
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            width: "100%", // Ensure it respects parent width
            boxSizing: "border-box"
          }}>
            <p>
              <strong>Note:</strong> Subgroups with fewer than 10 respondents are not displayed to ensure student confidentiality.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Resilience;