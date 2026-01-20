
import React from "react";
import "./about.css";
import profile from "./assets/profile.jpg";

function About() {
  const skills = [
    { category: 'Frontend', items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Vite'] },
    { category: 'Backend', items: ['Node.js', 'Express', 'Databases', 'REST APIs'] },
    { category: 'Tools', items: ['Git', 'VS Code', 'Webpack', 'npm', 'Figma'] }
  ];

  return (
    <section className="about-container">
      <h1 className="about-title">About Me</h1>

      <div className="about-card">
        <div className="img-container">
          <img src={profile} alt="Profile" className="about-image" />
        </div>

        <div className="about-text">
          <h2>Hello 👋</h2>

          <p>
            My name is <span className="highlight">Berthelot Hervé Akuzwe Strong</span>.
          </p>

          <p>
            I am a <strong>software developer</strong> studying at
            <strong> ESTG (École Secondaire Technique de Gisenyi)</strong>.
          </p>

          <p>
            I am <strong>16 years old</strong>, Rwandan 🇷🇼, and passionate about
            technology and software development.
          </p>

          <p>
            I specialize in <strong>React</strong> for frontend development and
            also work with <strong>backend technologies</strong>.
          </p>

          <p className="about-highlight">
            <strong>My goal:</strong> Become a professional full-stack developer
          </p>
        </div>
      </div>

      <div className="skills-section">
        <h2>Skills & Technologies</h2>
        <div className="skills-grid">
          {skills.map((skillGroup, index) => (
            <div key={index} className="skill-category">
              <h3>{skillGroup.category}</h3>
              <ul>
                {skillGroup.items.map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
