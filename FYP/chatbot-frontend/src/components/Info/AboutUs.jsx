import React from "react";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-wrapper">
      {/* Animated background */}
      <div className="about-bg" />

      <div className="about-container fade-in">
        <h1 className="about-title">About Us</h1>

        <p className="about-subtitle">
          Developed and engineered by <span>Hanzala Jahangir</span>
        </p>

        <div className="about-divider-glow" />

        <p className="about-text">
          <strong>Hanzala Jahangir</strong> is the sole developer and creator
          behind the{" "}
          <strong>Automated Domain Expert Chatbot</strong>, a modern AI-powered
          platform designed to transform how users interact with their own data.
        </p>

        <p className="about-text">
          This project combines intelligent retrieval systems, modern web
          technologies, document understanding, and retrieval-augmented
          generation to build a chatbot capable of understanding uploaded files,
          scraping websites, and generating grounded, context-aware responses
          with high precision.
        </p>

        <p className="about-text">
          From backend architecture and AI pipeline integration to frontend
          experience and deployment, every component of this platform has been
          independently designed and developed by{" "}
          <strong>Hanzala Jahangir</strong>.
        </p>

        <p className="about-text">
          The vision behind this project is to make knowledge{" "}
          <strong>accessible, interactive, and intelligent</strong> through a
          fast, scalable, and visually immersive AI system that helps students,
          professionals, researchers, and organizations gain instant expert
          assistance from their own content and data sources.
        </p>

        {/* Neon separator */}
        <div className="about-divider-glow about-divider-spacing" />

        {/* Single profile card */}
        <section className="team-section single-member">
          <article className="team-card float-card">
            <div className="avatar-ring">
              <div className="avatar-bubble">
                <span>HJ</span>
              </div>
            </div>

            <h3 className="member-name">Hanzala Jahangir</h3>

            <p className="member-role">
              Full Stack AI Developer & System Architect
            </p>

            <p className="member-blurb">
              Responsible for the complete design and development of the
              Automated Domain Expert Chatbot, including frontend engineering,
              backend systems, AI integration, retrieval pipelines, database
              management, and deployment architecture.
            </p>
          </article>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;