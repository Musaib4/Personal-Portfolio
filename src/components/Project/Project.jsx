import React from 'react';
import './Project.css';
import { FaEye, FaGithub } from 'react-icons/fa';

const Project = ({ projectItem }) => {
  return (
    <div className="project-card">
      <div className="project-title-container">
        <h3>{projectItem.title}</h3>
      </div>

      <div className="banner-container">
        <img src={projectItem.imgSrc} alt={projectItem.title} />
      </div>

      <div className="info-container">
        <p>{projectItem.about}</p>
      </div>

      <div className="redirects">
        {/* GitHub Link */}
        <a
          href={projectItem?.githubLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>

        {/* Conditional Demo Link */}
        {projectItem?.demoLink ? (
          <a
            href={projectItem.demoLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaEye />
          </a>
        ) : (
          <a
            href={'#'}
            title="Live link unavailable"
            style={{ opacity: 0.5, cursor: 'not-allowed' }}
          >
            <FaEye />
          </a>
        )}
      </div>
    </div>
  );
};

export default Project;
