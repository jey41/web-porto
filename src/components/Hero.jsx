import React from "react";
import profile from "../assets/profile.png"; // Ganti dengan foto kamu


export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <h2>I'm Muhammad,<br />Frontend Developer</h2>
          <div className="hero-underline"></div>
          <p>
            Passionate front-end developer focused on building responsive, modern web apps with React, Vite, and clean UI/UX.
          </p>
          <div className="hero-buttons">
            <a href="#contact"><button className="btn-primary">Hire me →</button></a>
            <a href="#about"><button className="btn-outline">How I work</button></a>
          </div>
        </div>

        <div className="hero-image">
          <img src={profile} alt="Muhammad" />
        </div>
      </div>
    </section>
  );
}