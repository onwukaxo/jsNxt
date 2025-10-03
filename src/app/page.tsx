import Image from "next/image";
import Link from "next/link";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Hi, I'm Alex Johnson</h1>
          <p className={styles.subtitle}>
            A passionate Full-Stack Developer specializing in React, Next.js, and Node.js. 
            I create beautiful, responsive websites with modern technologies.
          </p>
          <div className={styles.links}>
            <Link href="/projects" className={styles.primaryBtn}>View Projects</Link>
            <Link href="/contact" className={styles.secondaryBtn}>Contact Me</Link>
          </div>
        </div>
        <div className={styles.heroImage}>
          <Image
            src="/profile.jpg"
            alt="Profile picture"
            width={300}
            height={300}
            className={styles.profileImg}
            priority
          />
        </div>
      </section>

      <section className={styles.featuresSection}>
        <h2 className={styles.featuresTitle}>What I Do</h2>
        <div className={styles.features}>
          <div className={styles.featureCard}>
            <Image src="/window.svg" alt="Web Development" width={50} height={50} className={styles.featureIcon} />
            <h3 className={styles.featureTitle}>Web Development</h3>
            <p className={styles.featureDescription}>
              I build responsive, modern websites using the latest technologies like React, Next.js, and Tailwind CSS.
            </p>
          </div>
          <div className={styles.featureCard}>
            <Image src="/file.svg" alt="UI/UX Design" width={50} height={50} className={styles.featureIcon} />
            <h3 className={styles.featureTitle}>UI/UX Design</h3>
            <p className={styles.featureDescription}>
              I create intuitive and engaging user experiences with a focus on usability and modern design principles.
            </p>
          </div>
          <div className={styles.featureCard}>
            <Image src="/globe.svg" alt="API Development" width={50} height={50} className={styles.featureIcon} />
            <h3 className={styles.featureTitle}>API Development</h3>
            <p className={styles.featureDescription}>
              I develop robust and scalable APIs using Node.js, Express, and MongoDB to power your applications.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
