
import { useState } from 'react';

import './App.css';
import './index.css';

import attendImg from './assets/face_attend.png';
import libraryImg from './assets/library.png';
import datingImg from './assets/dating.png';
import energyImg from './assets/energy.png';


function Footer() {
  return (
    <footer className="footer">
      <h2>Contact</h2>

      <p>
        Phone: <a href="tel:+917249988113">+91 7249988113</a>
      </p>

      <p>
        Email:{" "}
        <a href="mailto:amanpal6048@gmail.com">
          amanpal6048@gmail.com
        </a>
      </p>

      <div className="footer-links">
        <a
          href="https://github.com/AmanPSingh2004"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </div>

      <p className="copyright">
        © 2026 Aman Pal. All rights reserved.
      </p>
    </footer>
  );
}

// Home page
function Home() {
  return (
    <>
      <header>
        <h1>Hi, I'm Aman Pal</h1>
        <h1 style={{ color: 'purple', fontSize: '40px' }}>
          Welcome to my Profile
        </h1>
      </header>

      <div className="container">
        <p className="intro-text" style={{ fontSize: '20px', color: 'violet' }}>
          I'm a 2026 B.Tech Computer Engineering graduate interested
          in backend development, Python, and AI/ML. I enjoy learning
          new technologies and building projects that solve practical
          problems. I am open to opportunities where I can contribute
          my skills and grow as a developer.
        </p>
      </div>
      <h2>My Tech Stack</h2>

<div className="tech-stack">
  <div className="tech-container">
    <h2>Programming Languages</h2>
    <ul style={{ color: 'violet' }}>
      <li>C++ and C</li>
      <li>Java</li>
      <li>Python</li>
    </ul>
  </div>

  <div className="tech-container">
    <h2>Frontend</h2>
    <ul style={{ color: 'violet' }}>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
      <li>React</li>
    </ul>
  </div>

  <div className="tech-container">
    <h2>Backend</h2>
    <ul style={{ color: 'violet' }}>
      <li>Node.js</li>
      <li>Express</li>
      <li>FastAPI</li>
    </ul>
  </div>

  <div className="tech-container">
    <h2>Database</h2>
    <ul style={{ color: 'violet' }}>
      <li>MySQL</li>
      <li>MongoDB</li>
      <li>PostgreSQL</li>
    </ul>
  </div>

  <div className="tech-container">
    <h2>Cloud</h2>
    <ul style={{ color: 'violet' }}>
      <li>Supabase</li>
    </ul>
  </div>
</div>

      <div className="container" style={{ marginTop: '20px', padding: '20px', borderRadius: '8px', width:'4000px' }}>
        <h2 style={{color: 'violet'}}>My Education</h2>
        <br/>
        <p className="intro-text">
          <span className="bold-underline">
            Bachelor of Technology in Computer Engineering
          </span>
          : IITRAM, Ahmedabad, Gujarat (2022–2026)
        </p>
        <br/>
        <p className="intro-text">
          <span className="bold-underline">
            Senior Secondary Education
          </span>
          : Sanfort World School, Moradabad, Uttar Pradesh
          (2020–2021)
        </p>
        <br/>
        <p className="intro-text">
          <span className="bold-underline">
            Secondary Education
          </span>
          : Springfields College, Moradabad, Uttar Pradesh
          (2018–2019)
        </p>
        <br/>
      </div>
     
    <div className= "textContainer" style={{marginTop: '20px',  padding: '20px', borderRadius: '8px'}}>
      <div className="container">
         <h2 style={{color: 'purple'}}> Want to text me</h2>

        <form onSubmit={(e) => e.preventDefault()} method="post" style={{backgroundColor: 'lightblue', padding: '20px', borderRadius: '8px'}}>
          <label for="name">Name: </label>
          <input type="text" id="name" name="name"/><br/><br/>
          <label for="email">Email id: </label>
          <input type="text" id="mail" name="message"/><br/><br/>
          <label for="message">Text me: </label> <br/>

          <textarea id="message" name="message" ></textarea><br/><br/>
          <button type="submit">Submit</button>
        </form>
      </div>
      </div>
    </>
  );
}

function FaceDescription() {
  return (
    <div className="project-details">
      <p>
        Developed a face recognition-based attendance system
        using Python and FastAPI.
      </p>
      <ul>
        <li>HTML/CSS with javascript for Userinterface</li>
        <li>Raw faces and Face embeddings for comparing faces</li>
        <li>Modern libraries and deep learning models are used.</li>
      </ul>
    </div>
  );
}


function DatingApp() {
  return (
    <div className="project-details">
      <p>
        Implemented profile discovery and user matching
        functionality for a dating app.
      </p>

      <ul>
        <li>
          <strong>Discover:</strong> Browse one profile at a time.
        </li>
        <li>
          <strong>Swipe:</strong> Like or pass on profiles using
          buttons or drag gestures.
        </li>
        <li>
          <strong>Profile History:</strong> Previously swiped
          profiles are excluded from the feed.
        </li>
        <li>
          <strong>Matching:</strong> Simulates mutual likes using
          mock profile data.
        </li>
        <li>
          <strong>Tech Stack:</strong> React, Vite, JavaScript,
          Node.js, Express, REST APIs, and JSON file storage.
        </li>
      </ul>
    </div>
  );
}

function Energy() {
  return (
    <div className="project-details">
      <p>
        Predicted energy consumption using time series analysis and machine learning techniques.
      </p>

      <ul>
        <li>
          Applied Seasonal Autoregressive Integrated Moving Average (SARIMA) to model seasonal variations, trends, and temporal patterns in historical energy consumption.
        </li>
        <li>
           Analyzed historical consumption data to identify trends, seasonal patterns, and changes in energy usage.
        </li>
        <li>
          Created time-series visualizations to explore historical consumption patterns and support forecasting analysis.
        </li>
      </ul>
    </div>
  );
}


function ProjectCard({ title, image, alt, github, children }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="card">
      <h2>{title}</h2>

      <img
        src={image}
        alt={alt}
        className={`avatar ${isExpanded ? 'expanded' : ''}`}
        onClick={() => setIsExpanded(prev => !prev)}
        title="Click to zoom in or out"
      />

      <button
        className="details-button"
        onClick={() => setShowDetails(prev => !prev)}
      >
        {showDetails ? 'Hide Details' : 'Project Details'}
      </button>

      {showDetails && (
        <div>
          {children}
        </div>
      )}

      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="github-link"
      >
        View on GitHub ↗
      </a>
    </div>
  );
}

function About() {
  return (
    <section>
      <h1>My Academic Projects</h1>

      <div className="card-container">
        <ProjectCard
          title="Face Recognition Based Attendance System"
          image={attendImg}
          alt="Face recognition attendance system"
          github="https://github.com/AmanPSingh2004/Face-Attendance"
        >
          <FaceDescription />
        </ProjectCard>

        <ProjectCard
          title="Library System"
          image={libraryImg}
          alt="Library system"
          github="https://github.com/AmanPSingh2004/Library_system"
        >
          <p className="project-details">
            A simple library management application. 
            <li>
              <ul>Books available, book issue, user details</ul>
              <ul>HTML/CSS and javascript for user interface</ul>
              <ul> Nodejs for backend</ul>
              <ul> Mongodb for storage</ul>
            </li>
          </p>
        </ProjectCard>

        <ProjectCard
          title="Dating App"
          image={datingImg}
          alt="Dating app"
          github="https://github.com/AmanPSingh2004/COY_DatingApp_functionality"
        >
          <DatingApp />
        </ProjectCard>

        <ProjectCard
          title="Energy Consumption Prediction"
          image={energyImg}
          alt="Energy comsumption"
          github="https://github.com/AmanPSingh2004/Energy_Consumption_Timeseries"
        >
          <Energy />
        </ProjectCard>

      </div>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <>
      <nav className="navbar">
        <div className="nav-links">
          <button
            className={activeTab === 'Home' ? 'active' : ''}
            onClick={() => setActiveTab('Home')}
          >
            Home
          </button>

          <button
            className={activeTab === 'About' ? 'active' : ''}
            onClick={() => setActiveTab('About')}
          >
            My Projects
          </button>
        </div>
      </nav>

      <main>
        {activeTab === 'Home' && <Home />}
        {activeTab === 'About' && <About />}
      </main>
      <Footer />

    </>
  );
}
