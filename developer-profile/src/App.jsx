import React, { useState } from "react";
import "./components/style.css";
import logo from "./assets/logo.png";
const App = () => {
  const [hover, setHover] = useState(false);
  const name = "Awais khan";
  const profession = "Frontend Developer";
  const experience = 2;
  const skills = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <div>
      <div className="main-container">
        <div className="sidebar ">
          <div className="logo">
            <div className="image">
              <img src={logo} alt="" />
            </div>
          </div>
          <div className="sections">
            <ul className="setionlist">
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">About me</a>
              </li>
              <li>
                <a href="">Resume</a>
              </li>
              <li>
                <a href="">Portfolio</a>
              </li>
              <li>
                <a href="">Contact</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mainpage">
          <h1
            style={{
              backgroundColor: "yellow",
              padding: "13px",
              borderRadius: "8px",
            }}
          >
            {name}
          </h1>
          <p className="profession">My Profession: {profession}</p>
          <p className="experience">Experience: {experience}</p>
          <p>
            I am a passionate MERN Stack developer with strong skills in React,
            HTML, CSS Bootstrap, and Tailwind CSS. I build responsive and
            user-friendly web applications and have experience deploying
            projects using Vercel. I am always eager to learn new technologies
            always eager to learn new technologies and improbe myu development
            skils.
          </p>
          <div>
            <ul>
              {skills.map((skills, index) => (
                <li key={index}>{skills}</li>
              ))}
            </ul>
          </div>
          <button
            style={{
              backgroundColor: hover ? "yellow" : "lightgray",
              fontSize: "22px",
              padding: "5px 15px 5px 15px",
              borderRadius: "8px",
              cursor: "pointer",
              border: "1px solid",
              width: "fit-content",
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
