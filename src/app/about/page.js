import Image from 'next/image';
import styles from './About.module.css';

export default function About() {
  const skills = [
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Next.js', level: 80 },
    { name: 'Node.js', level: 75 },
    { name: 'CSS/SCSS', level: 85 },
    { name: 'TypeScript', level: 70 },
    { name: 'Git & GitHub', level: 80 },
    { name: 'UI/UX Design', level: 75 }
  ];

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>About Me</h1>
        <p className={styles.subtitle}>
          I'm a passionate developer focused on creating beautiful, functional, and user-centered digital experiences.
        </p>
      </div>

      <div className={styles.content}>
        <div className={styles.bioSection}>
          <Image 
            src="/profile.jpg" 
            alt="Alex Johnson" 
            width={500} 
            height={350} 
            className={styles.bioImage}
          />
          <p className={styles.bioText}>
            Hello! I'm Alex Johnson, a full-stack developer based in San Francisco with over 5 years of experience in web development. 
            I specialize in building exceptional websites, applications, and everything in between.
          </p>
          <p className={styles.bioText}>
            My passion is creating elegant solutions that balance technical constraints with user needs. 
            I enjoy working on projects that require both creative and analytical thinking, and I'm always eager to learn new technologies and methodologies.
          </p>
          <p className={styles.bioText}>
            When I'm not coding, you can find me hiking in the mountains, experimenting with new recipes, or contributing to open-source projects.
          </p>
        </div>

        <div>
          <div className={styles.skillsSection}>
            <h2 className={styles.sectionTitle}>Skills & Expertise</h2>
            <div className={styles.skillsGrid}>
              {skills.map((skill, index) => (
                <div key={index} className={styles.skillItem}>
                  <div>
                    <p className={styles.skillName}>{skill.name}</p>
                    <div className={styles.progressBar}>
                      <div 
                        className={styles.progressFill} 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.experienceSection}>
            <h2 className={styles.sectionTitle}>Work Experience</h2>
            
            <div className={styles.timelineItem}>
              <p className={styles.timelinePeriod}>2021 - Present</p>
              <h3 className={styles.timelineTitle}>Senior Frontend Developer</h3>
              <p className={styles.timelineCompany}>TechCorp Inc.</p>
              <p className={styles.timelineDescription}>
                Lead development of modern web applications using React and Next.js. Implemented responsive designs and improved performance by 40%.
              </p>
            </div>
            
            <div className={styles.timelineItem}>
              <p className={styles.timelinePeriod}>2019 - 2021</p>
              <h3 className={styles.timelineTitle}>Full Stack Developer</h3>
              <p className={styles.timelineCompany}>WebSolutions LLC</p>
              <p className={styles.timelineDescription}>
                Developed and maintained multiple client websites. Created RESTful APIs and integrated third-party services.
              </p>
            </div>
            
            <div className={styles.timelineItem}>
              <p className={styles.timelinePeriod}>2018 - 2019</p>
              <h3 className={styles.timelineTitle}>Junior Web Developer</h3>
              <p className={styles.timelineCompany}>Digital Creatives</p>
              <p className={styles.timelineDescription}>
                Assisted in building responsive websites and e-commerce platforms. Collaborated with designers to implement pixel-perfect UIs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
