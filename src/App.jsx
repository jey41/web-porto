import { useState, useEffect } from "react";
import "./index.css";

// Komponen utama
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portofolio";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Animasi scroll
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      {/* Tombol Toggle Dark Mode */}
      <button className="toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Navigasi Header */}
      <Header />

      {/* Kontainer Scroll Snap */}
      <div className="app-container">
        <Hero />
        <About />
        <Portfolio />
        <Skills />
        <Resume />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
