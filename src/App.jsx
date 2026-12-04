import { useState } from 'react';

import './App.css';
import './index.css';

import attendImg from './assets/face_attend.png';
import libraryImg from './assets/library.png';
import datingImg from './assets/dating.png';
import energyImg from './assets/energy.png';
import profileImg from './assets/myPhoto.jpg';

import emailjs from '@emailjs/browser';


// Footer
function Footer() {
  return (
    <footer className="footer">
      <h2>Contact</h2>

      <p>
        Phone:{' '}
        <a href="tel:+917249988113">
          +91 7249988113
        </a>
      </p>

      <p>
        Email:{' '}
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

  const [isSending, setIsSending] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSending(true);

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      }
    );

    alert('Message sent successfully! Thank you for contacting me.');

    setFormData({
      name: '',
      email: '',
      message: '',
    });
  } catch (error) {
    console.error('Email sending failed:', error);
    alert('Sorry, your message could not be sent. Please try again.');
  } finally {
    setIsSending(false);
  }
};

  return (
    <>
      <header className="home-header">
        <h1 style={{color:'violet'}}>Hi, I'm Aman Pal</h1>
        <h1 className="welcome-heading" style={{color:'violet'}}>
          Welcome to my Profile
        </h1>
      </header>

      <section className="container">
        <p className="intro-text home-intro">
         
  I'm a 2026 B.Tech Computer Engineering graduate interested in{" "}
  <span style={{ color: "purple", fontSize: "25px", fontWeight: "bold" }}>
    Frontend development
  </span>
  ,{" "}
  <span style={{ color: "purple", fontSize: "25px", fontWeight: "bold" }}>
    Backend development
  </span>
  ,{" "}
  <span style={{ color: "purple", fontSize: "25px", fontWeight: "bold" }}>
    Database Management
  </span>
  ,{" "}
  <span style={{ color: "purple", fontSize: "25px", fontWeight: "bold" }}>
    Python
  </span>
  , and{" "}
  <span style={{ color: "purple", fontSize: "25px", fontWeight: "bold" }}>
    AI/ML
  </span>
  .

  I enjoy learning new technologies and building projects
  that solve practical problems. I am open to opportunities
  where I can contribute my skills and grow as a developer.

        </p>
      </section>

      {/* Technology stack */}
      <section className="skills-section">
        <h2>My Tech Stack</h2>

        <div className="tech-stack">
          <div className="tech-container">
            <h2>Programming Languages</h2>
            <ul>
              <li>C</li>
              <li>C++</li>
              <li>Java</li>
              <li>Python</li>
            </ul>
          </div>

          <div className="tech-container">
            <h2>Frontend</h2>
            <ul>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>React</li>
            </ul>
          </div>

          <div className="tech-container">
            <h2>Backend</h2>
            <ul>
              <li>Node.js</li>
              <li>Express</li>
              <li>FastAPI</li>
            </ul>
          </div>

          <div className="tech-container">
            <h2>Database</h2>
            <ul>
              <li>MySQL</li>
              <li>MongoDB</li>
              <li>PostgreSQL</li>
            </ul>
          </div>

          <div className="tech-container">
            <h2>Cloud</h2>
            <ul>
              <li>Supabase</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="container education">
        <h2>My Education</h2>

        <div className="education-item">
          <p>
            <strong>
              Bachelor of Technology in Computer Engineering
            </strong>
          </p>
          <p>IITRAM, Ahmedabad, Gujarat (2022–2026)</p>
        </div>

        <div className="education-item">
          <p>
            <strong>Senior Secondary Education</strong>
          </p>
          <p>
            Sanfort World School, Moradabad, Uttar Pradesh
            (2020–2021)
          </p>
        </div>

        <div className="education-item">
          <p>
            <strong>Secondary Education</strong>
          </p>
          <p>
            Springfields College, Moradabad, Uttar Pradesh
            (2018–2019)
          </p>
        </div>
      </section>

      {/* Contact form */}
      <section className="textContainer">
        <div className="contact-card">
          <h2>Want to text me?</h2>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email ID</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message"
                rows={5}
                required
              />
            </div>

            
            <button
              type="submit"
              className="submit-button"
              disabled={isSending}
            >
              {isSending ? 'Sending...' : 'Submit'}
            </button>

          </form>
        </div>
      </section>
    </>
  );
}

// Face attendance project description
function FaceDescription() {
  return (
    <div className="project-details">
      <p>
        Developed a face recognition-based attendance system
        using Python and FastAPI.
      </p>

      <ul>
        <li>HTML and CSS with JavaScript for the user interface</li>
        <li>Face images and embeddings for comparing faces</li>
        <li>Deep-learning models for face recognition</li>
        <li>FastAPI backend endpoints</li>
      </ul>
    </div>
  );
}

// Dating app project description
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
          <strong>Swipe:</strong> Like or pass on profiles.
        </li>
        <li>
          <strong>Profile history:</strong> Previously swiped
          profiles are excluded from the feed.
        </li>
        <li>
          <strong>Matching:</strong> Simulates mutual likes using
          mock profile data.
        </li>
        <li>
          <strong>Technologies:</strong> React, Vite, JavaScript,
          Node.js, Express, REST APIs, and JSON file storage.
        </li>
      </ul>
    </div>
  );
}

// Energy forecasting project description
function Energy() {
  return (
    <div className="project-details">
      <p>
        Developed a time-series model to analyze and forecast
        electrical energy consumption.
      </p>

      <ul>
        <li>
          Applied SARIMA to model seasonal variations and trends.
        </li>
        <li>
          Cleaned and preprocessed historical energy consumption data.
        </li>
        <li>
          Used exploratory analysis and visualizations to study
          consumption patterns.
        </li>
      </ul>
    </div>
  );
}

// Reusable project card
function ProjectCard({ title, image, alt, github, children }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className="card">
      <h2>{title}</h2>

      <img
        src={image}
        alt={alt}
        className={`avatar ${isExpanded ? 'expanded' : ''}`}
        onClick={() => setIsExpanded((previous) => !previous)}
        title="Click to zoom in or out"
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setIsExpanded((previous) => !previous);
          }
        }}
      />

      <button
        type="button"
        className="details-button"
        onClick={() => setShowDetails((previous) => !previous)}
        aria-expanded={showDetails}
      >
        {showDetails ? 'Hide Details' : 'Project Details'}
      </button>

      {showDetails && children}

      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="github-link"
      >
        View on GitHub ↗
      </a>
    </article>
  );
}

// Projects page
function About() {
  return (
    <section className="projects-section">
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
          alt="Library management system"
          github="https://github.com/AmanPSingh2004/Library_system"
        >
          <div className="project-details">
            <p>A library management application.</p>
            <ul>
              <li>Displays available books and user details</li>
              <li>Supports book issue functionality</li>
              <li>HTML, CSS, and JavaScript user interface</li>
              <li>Node.js backend and MongoDB storage</li>
            </ul>
          </div>
        </ProjectCard>

        <ProjectCard
          title="Dating App"
          image={datingImg}
          alt="Dating app project interface"
          github="https://github.com/AmanPSingh2004/COY_DatingApp_functionality"
        >
          <DatingApp />
        </ProjectCard>

        <ProjectCard
          title="Energy Consumption Prediction"
          image={energyImg}
          alt="Energy consumption forecasting project"
          github="https://github.com/AmanPSingh2004/Energy_Consumption_Timeseries"
        >
          <Energy />
        </ProjectCard>
      </div>
    </section>
  );
}

// Main application
export default function App() {
  const [activeTab, setActiveTab] = useState('Home');

  return (
    <>
      <nav className="navbar" aria-label="Main navigation">
        <div className="nav-links">
          <button
            type="button"
            className={activeTab === 'Home' ? 'active' : ''}
            aria-current={activeTab === 'Home' ? 'page' : undefined}
            onClick={() => setActiveTab('Home')}
          >
            Home
          </button>

          <button
            type="button"
            className={activeTab === 'About' ? 'active' : ''}
            aria-current={activeTab === 'About' ? 'page' : undefined}
            onClick={() => setActiveTab('About')}
          >
            My Projects
          </button>
        </div>
      </nav>
      
      <div className="profile-section" >
  <img
    src={profileImg}
    alt="Aman Pal"
    className="profile-photo"
  />
   </div>
  
 
      <main className="page-content">
        {activeTab === 'Home' && <Home />}
        {activeTab === 'About' && <About />}
      </main>

      <Footer />
    </>
  );
}
