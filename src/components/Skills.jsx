import React from "react";

const skills = [
  { name: "HTML", level: 80 },
  { name: "CSS", level: 65 },
  { name: "JavaScript", level: 40 },
  { name: "WordPress", level: 90 },
  { name: "Canva Editing", level: 70 },
  { name: "Video Editing", level: 80 },
  { name: "Wix Editor", level: 75 },
  { name: "Social Media Manager", level: 80 },
];

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-bar">
            <div className="skill-label">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
