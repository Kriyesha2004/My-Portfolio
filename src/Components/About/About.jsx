import React from "react";
import { motion } from "framer-motion";
import "./About.css";
import resumePDF from "../../assets/Chathumi Kriyesha_CV_2026.pdf";

const About = () => {
  return (
    <section className="about" id="about">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <motion.p
        className="about-text"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
      >
        Hi, I'm Chathumi Kriyesha, a Software Engineering graduate with a BSc (Hons) in Software Engineering from Cardiff Metropolitan University, awarded with Second Class Honours (Lower Division).

        I am a motivated and detail-oriented developer with hands-on experience in frontend and full-stack web development, working with modern technologies such as React, Angular, TypeScript, JavaScript, NestJS, and .NET Core. Through my professional experience and projects, I have developed practical skills in building responsive user interfaces, developing RESTful APIs, managing databases, and creating user-focused software solutions.

        I have also worked with SQL Server, MongoDB, and various development tools, gaining experience in debugging, problem-solving, version control, and collaborative software development.

        My academic journey includes developing an AI-Powered Dengue Outbreak Prediction and Decision Support System, a project focused on applying machine learning to public health challenges in Sri Lanka.

        Currently, I work as a Part-Time Software Engineer at Widget Pixels and a Full-Time Marketing Executive at RCIC Master, allowing me to combine my technical knowledge with creativity, communication, and digital marketing experience.

        I am passionate about continuous learning, exploring emerging technologies, and transforming ideas into practical digital solutions. I am always looking for opportunities to grow as a developer, contribute to meaningful projects, and create technology that makes a difference.
      </motion.p>

      {/* <div className="about-stats" aria-label="Profile highlights">
        <div><strong>1+</strong><span>Years experience</span></div>
        <div><strong>8+</strong><span>Projects</span></div>
        <div><strong>14</strong><span>Core skills</span></div>
        <div><strong>2</strong><span>Internships</span></div>
      </div> */}

      <motion.h3
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h3>

      <motion.ul
        className="skills"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        viewport={{ once: true }}
      >
        <li>Java</li>
        <li>JavaScript</li>
        <li>HTML & CSS</li>
        <li>TypeScript</li>
        <li>.NET Core</li>
        <li>C#</li>
        <li>Angular</li>
        <li>MySQL</li>
        <li>PHP</li>
        <li>React.js</li>
        <li>Node.js</li>
        <li>Nest.js</li>
        <li>MongoDB </li>
        <li>Swagger</li>
      </motion.ul>

      <motion.div
        className="resume-download"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        viewport={{ once: true }}
      >
        <a
          href={resumePDF}
          download
          className="resume-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download Resume (PDF)
        </a>
      </motion.div>
    </section>
  );
};

export default About;