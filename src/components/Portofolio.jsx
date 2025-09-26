import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import bookshelf from "../assets/project1.png";
import notes from "../assets/project2.png";
import profile from "../assets/project3.png";

function Portofolio() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const projects = [
    {
      title: "Bookshelf App",
      image: bookshelf,
      description:
        "A modern bookshelf app with responsive UI, dark mode, and clean vertical layout.",
      link: "https://bookshelfiniate.netlify.app/",
    },
    {
      title: "Personal Notes App",
      image: notes,
      description:
        "Modular React app for managing personal notes with advanced features and top-rated UX.",
      link: "https://personalnotesiniat.netlify.app/",
    },
    {
      title: "Web Profile",
      image: profile,
      description:
        "Professional portfolio website with scroll animations, dark mode, and elegant design.",
      link: "https://webprofileiniat.netlify.app/",
    },
  ];

  return (
    <section id="portfolio" className="portfolio-section">
      <h2 data-aos="fade-up">My Portfolio</h2>
      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <div key={index} className="portfolio-item" data-aos="zoom-in">
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              <button>View Project</button>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Portofolio;
