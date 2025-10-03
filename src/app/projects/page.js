import Image from 'next/image';
import Link from 'next/link';
import styles from './Projects.module.css';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform built with Next.js, React, and Stripe for payments. Includes product management, cart functionality, and user authentication.',
      image: '/project1.png',
      tags: ['Next.js', 'React', 'Stripe', 'MongoDB'],
      liveLink: 'https://example.com/project1',
      codeLink: 'https://github.com/alexjohnson/ecommerce-platform'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A productivity application that helps users organize tasks, set deadlines, and track progress. Features drag-and-drop functionality and data visualization.',
      image: '/project2.png',
      tags: ['React', 'Redux', 'Firebase', 'Material UI'],
      liveLink: 'https://example.com/project2',
      codeLink: 'https://github.com/alexjohnson/task-manager'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'An interactive weather application that provides real-time weather data and forecasts for locations worldwide. Includes interactive maps and charts.',
      image: '/project1.png',
      tags: ['JavaScript', 'Weather API', 'Chart.js', 'CSS Grid'],
      liveLink: 'https://example.com/project3',
      codeLink: 'https://github.com/alexjohnson/weather-dashboard'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'A modern portfolio website built with Next.js and React. Features responsive design, smooth animations, and optimized performance.',
      image: '/project2.png',
      tags: ['Next.js', 'React', 'CSS Modules', 'Framer Motion'],
      liveLink: 'https://example.com/project4',
      codeLink: 'https://github.com/alexjohnson/portfolio'
    }
  ];

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>My Projects</h1>
        <p className={styles.subtitle}>
          Here are some of my recent projects. Each one was carefully crafted to solve specific problems and showcase different skills.
        </p>
      </div>

      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <div key={project.id} className={styles.projectCard}>
            <Image 
              src={project.image} 
              alt={project.title} 
              width={400} 
              height={200} 
              className={styles.projectImage}
            />
            <div className={styles.projectContent}>
              <h2 className={styles.projectTitle}>{project.title}</h2>
              <p className={styles.projectDescription}>{project.description}</p>
              
              <div className={styles.projectTags}>
                {project.tags.map((tag, index) => (
                  <span key={index} className={styles.tag}>{tag}</span>
                ))}
              </div>
              
              <div className={styles.projectLinks}>
                <Link href={project.liveLink} className={`${styles.projectLink} ${styles.liveLink}`} target="_blank">
                  Live Demo
                </Link>
                <Link href={project.codeLink} className={`${styles.projectLink} ${styles.codeLink}`} target="_blank">
                  View Code
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
