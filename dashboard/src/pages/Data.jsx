//Data.jsx
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import axios from "axios"; // For API calls

Chart.register(...registerables, ChartDataLabels);

const titleDisplayMap = {
  "Recognizing Signs":
    " I can recognize the signs of human trafficking.",
  "Reporting Signs": "I can report human trafficking.",
  "Texting and Driving":"During the past 30 days, on how many days did you text while driving?",
  "Drinking and Driving":"During the past 30 days, how many times did you drive a car or other vehicle when you had been drinking alcohol?",
  "Wearing a Seatbelt While Riding":"How often do you wear a seat belt when riding in a car driven by someone else? ",
  "Bullying":"During the current school year, have you been bullied?",
  "Cyber Bullying":"During the current school year, have you been cyber-bullied?",
  "Reporting and Recognizing Bullying" :"I can report bullying.",
  "Reporting and Recognizing Cyber Bullying" :"I can recognize the signs of cyber-bullying (Count being bullied through texting or social media.)",
  "Social Media":"How often are you on social media?",
  "Shared Internet Passwords":"During the current school year, have you shared your internet account passwords with someone other than your parent/guardian?",
  "Meet Someone Met Online":"During the current school year, have you agreed to meet with someone that you met online?",
  "Awareness of Online Meeting Risks":"I am aware of the risks of agreeing to meet with someone in person that I have met online.",
  "Awareness of Sharing Explicit Images Online" :"I am aware of the risks of uploading or sharing explicit pictures myself to anyone online, through social media, or text messaging",
  "Reporting Unwanted Messages" :"I can report unwanted messages or photos received from unknown senders.",
  "Communicate With People Online":"Do you chat, talk, message, or communicate with people online or through apps on your phone (i.e., social media) who you have never met in person?",
  "Awareness of Online Communication Risks":"I am aware of the risk in chatting, talking, messaging, or communicating with people online or though apps on my phone (i.e., social media) whom I have never met in person.",
  "Parental Monitoring of Online Activity":"Does your parent/guardian monitor your online activity?",
  "Skipped Meals for Screen Time in School":"During the current school year, have you ever skipped meals to engage in screen time?",
  "Message Response Frequency to Unknown Senders":" How often do you respond to messages from unknown senders?",
  "Average Screen Time on School Days":"On an average school day, how many hours do you spend in front of a TV, computer, smart phone, or other electronic device watching shows or videos, playing games, accessing the Internet, or using social media (also called screen time)? (Do not count time spent doing schoolwork.)",
  "Skipped Meals for Screen Time" :"How often do you skip meals to engage in screen time? ",
  "Consumption of Healthy Foods":"During the last 7 days, how often did you consume healthy foods such as fruits, vegetables, or a salad? ",
  "Consumption of Unhealthy Drinks":"During the last 7 days, how often did you consume unhealthy drinks such as soda, pop, sugary drinks, or energy drinks?",
  "Consumption of Unhealthy Foods":"During the last 7 days, how often did you consume unhealthy foods such as potato chips, candy, or fast food?",
  "Consumption of Breakfast":"During the past 7 days, on how many days did you eat breakfast?",
  "Physical Activity":"During the past 7 days, on how many days were you physically active for a total of at least 60 minutes per day?",
  "Participation in Clubs":"During the current school year, have you participated in any clubs or organizations (run by either your school or community groups)?",
  "Participation in Sports":"During the current school year, have you participated in any sports or athletics teams (run by either  your school or community groups)?",
  "Sleep":"On an average school night, how many hours of sleep do you get?",
  "Dentist":"When was the last time you saw a dentist for a check-up, exam, teeth cleaning, or other dental work?",
  "Obesity":"I am aware of the signs and symptoms of obesity. ",
  "Heart Disease":" I am aware of the signs and symptoms of heart disease",
  "Lung Disease":"I am aware of the signs and symptoms of lung disease. ",
  "Sexually Transmitted Infections":"I am aware of the signs and symptoms of sexually transmitted infections (STIs). ",
  "Victim of Teen Dating Violence or Abuse":"Have you ever been the victim of teen dating violence and/or abuse?",
  "Recognizing Signs":"I can recognize the signs of teen dating violence and abuse.",
  "Reporting Signs" :"I can report teen dating violence and abuse",
  "Anxiety Stress and Depression":"During the current school year, how often have you felt the symptoms of stress, anxiety, or depression? ",
  "Grades":"During the past 12 months, how would you describe your grades in school?",
  "Recognizing stress":" I can recognize the signs of stress.",
  "Recognizing anxiety":" I can recognize the signs of anxiety.",
  "Recognizing depression":"I can recognize the signs of depression.",
  "Awareness of Supports":" I am aware of the supports or resources available to me if I have a mental health challenge or concern.",
  "Seeking Support":"During the current school year, have you sought out supports or resources when you had a mental health challenge or concern?",
  "Trusted Adult":"Do you have a trusted adult in your life to turn to for advice or support?",
  "Engagement in Self harm":"During the current school year, did you seriously consider harming yourself?",
   "Considering Suicide":"During the current school year, did you seriously consider attempting suicide?",
   "Attempting Suicide":"During the current school year, how many times did you seriously consider attempting suicide?",
   "Making a Plan for Suicide":"During the current school year, did you make a plan about how you would attempt suicide?",
   "Engaging in Sexual Intercourse":" Have you ever had sexual intercourse?",
   "Awareness of Abstinence Benefits":"I am aware of the benefits of abstinence from sexual activity.",
   "Awareness of Consequences":"I am aware of the consequences of teen pregnancy.",
   "Aware of support and resources available" :"I am aware of the supports and resources available to me if I have a problem with substance use or abuse.",
   "Cigarette Usage":"Have you ever smoked a cigarette?",
   "Age of First Cigarette smoked":"How old were you when you smoked a cigarette for the first time? ",
   "Cigarettes Smoked in the past 30 Days" :"During the past 30 days, on how many days did you smoke a cigarette?",
   "Vape Usage":"Have you ever vaped?",
   "Age of First Vape usage":"How old were you when you vaped for the first time? ",
   "Vaped in the past 30 Days":"During the past 30 days, on how many days did you vape?",
   "Marijuana Usage":"Have you ever used marijuana?",
   "Age of First Marijuana usage":"How old were you when you tried marijuana and for the first time?",
   "Marijuana consumption in the past 30 Days":"During the past 30 days, on how many days did you use marijuana?",
   "Unprescribed Medication Usage":"Have you ever taken prescription medicine without a doctor's prescription or differently than how a doctor told you to use it?",
   "Age of First Unprescribed Medication usage":" How old were you when you took prescription medicine without a doctor's prescription or differently than how a doctor told you to use it for the first time?",
   "Unprescribed Medication consumption in the past 30 Days":"During the past 30 days, on how many days did you take prescription medicine without a doctor's prescription or differently than how a doctor told you to use it? ",
};

const Data = () => {
  const location = useLocation();
  const { selectedTitle, section } = location.state || {
    selectedTitle: "Recognizing Signs",
    section: "Child Trafficking Prevention Education",
  };

  // this picks our friendly text if we have it, or falls back to the raw name
  const displayTitle = titleDisplayMap[selectedTitle] || selectedTitle;


  const [year, setYear] = useState("2023");
  const [comparison, setComparison] = useState("Entire Sample");
  const [serverData, setServerData] = useState([]); 
  const [loading, setLoading] = useState(true);

  const comparisons = [
    "Entire Sample",
    "Gender Comparisons",
    "Grade Comparisons",
    "Race/Ethnicity Comparisons",
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const tableName = `${section.replace(/\s/g, "")}_${selectedTitle.replace(/\s/g, "")}_${year}`;
        const response = await axios.get(`http://127.0.0.1:5000/api/data/${tableName}`);
        setServerData(response.data); // assuming response.data is an array like you showed
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedTitle, section, year]);

  const getLabelsAndData = () => {
    if (!serverData.length) return { labels: [], datasets: [] };
  
    // Dynamically extract all keys except 'category'
    const responseOptions = Object.keys(serverData[0]).filter((key) => key !== "category");
  
    const colors = [
      "#1F1E51", // Dark Navy (core from logo)
      "#2B559D", // Royal Blue (mid-tone blue)
      "#004C97", // Deep Sky Blue
      "#0A2E63", // Midnight Indigo
    
      "#CD9D38", // Mustard Gold (core from logo)
      "#EFBA58", // Soft Amber (sun highlight)
      "#A67C00", // Dark Gold
    
      "#F2C849", // Bright Goldenrod
      "#1C3F95", // Rich Blue
      "#FFC107", // Vivid Amber
    
      "#172040", // Slate Navy
      "#283593"  // Blue Sapphire
    ];
    
    
  
    let labels = [];
    let dataArrays = responseOptions.map(() => []);
  
    if (comparison === "Entire Sample") {
      labels = ["Entire Sample"];
      const entireSample = serverData.find((row) => row.category === "Entire Sample");
  
      if (entireSample) {
        responseOptions.forEach((resp, idx) => {
          dataArrays[idx] = [entireSample[resp] || 0];
        });
      }
    } else {
      if (comparison === "Gender Comparisons") {
        labels = ["Male", "Female"];
      } else if (comparison === "Grade Comparisons") {
        labels = ["9th Grade", "10th Grade", "11th Grade", "12th Grade"];
      } else if (comparison === "Race/Ethnicity Comparisons") {
        labels = [
          "Hispanic or Latino", "White", "Black/African American", "Asian",
          "American Indian or Alaskan Native", "Native Hawaiian or Other Pacific Islander", "Multiracial"
        ];
      }
  
      labels.forEach((label, i) => {
        const dataRow = serverData.find((row) => row.category === label || row.category === label.replace("Hispanic or Latino", "Hispanic"));
        responseOptions.forEach((resp, idx) => {
          dataArrays[idx][i] = dataRow ? dataRow[resp] || 0 : 0;
        });
      });
    }
  
    const datasets = responseOptions.map((option, idx) => ({
      label: option, // raw key name; optionally format if needed
      backgroundColor: colors[idx % colors.length],
      borderColor: colors[idx % colors.length],
      borderWidth: 1,
      data: dataArrays[idx],
      barThickness: 50,
    }));
  
    return { labels, datasets };
  };
  
  const { labels, datasets } = getLabelsAndData();

  const isStacked = comparison !== "Entire Sample";


  const options = {
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      x: { 
        stacked: isStacked,
        grid: { display: false },
        title: {
          display: true,
          font: { size: 14 },
        },
      },
      y: {
        stacked: isStacked,
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 10, callback: (value) => `${value}%` },
        grid: { display: false },
        title: {
          display: true,
          text: "Percentage of Responses",
          font: { size: 14 },
        },
      },
    },
    plugins: {
      legend: { display: true, position: "top" },
      datalabels: {
        display: false,
        anchor: "center",
        align: "center",
        formatter: (value) => (value === 0 ? "N/A" : `${value.toFixed(1)}%`),
        font: { weight: "bold", size: 12 },
        color: "#fff",
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.dataset.label || "";
            let value = context.parsed.y !== undefined ? context.parsed.y : context.parsed;
            return `${label}: ${value}%`;
          },
        },
      },
    },
  };
  
  

  return (
    <div style={{ textAlign: "center"}}>
      <h1>{section} </h1>
      <h2>{displayTitle}</h2>
      <div style={{ marginBottom: "24px" }}>
        <p>Select Year:</p>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
          {["2023"].map((yr) => (
            <button
              key={yr}
              onClick={() => setYear(yr)}
              style={{
                padding: "12px 40px",
                borderRadius: "12px",
                border: "2px solid #ddd",
                backgroundColor: year === yr ? "#fbc02d" : "white",
                fontWeight: year === yr ? "bold" : "normal",
              }}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginBottom: "24px" }}>
        {comparisons.map((comp) => (
          <button
            key={comp}
            onClick={() => setComparison(comp)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "2px solid #ddd",
              backgroundColor: comparison === comp ? "#fbc02d" : "white",
              fontWeight: comparison === comp ? "bold" : "normal",
            }}
          >
            {comp}
          </button>
        ))}
      </div>
      <div style={{ maxWidth: "700px", height: "600px", margin: "auto" }}>
        {loading ? (
          <p>Loading...</p>
        ) : labels.length === 0 ? (
          <p>No data available for {year}</p>
        ) : (
          <Bar data={{ labels, datasets }} options={options} />
        )}
      </div>
    </div>
  );
};

export default Data;
