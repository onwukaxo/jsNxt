import styles from './Contact.module.css';
import Image from 'next/image';

export default function Contact() {
  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Get In Touch</h1>
        <p className={styles.subtitle}>
          Have a project in mind or want to collaborate? Feel free to reach out using the form below or through my contact information.
        </p>
      </div>

      <div className={styles.content}>
        <div className={styles.contactInfo}>
          <h2 className={styles.infoTitle}>Contact Information</h2>
          
          <div className={styles.infoItem}>
            <div className={styles.infoIcon}>📧</div>
            <div className={styles.infoText}>
              <a href="mailto:alex.johnson@example.com" className={styles.infoLink}>alex.johnson@example.com</a>
            </div>
          </div>
          
          <div className={styles.infoItem}>
            <div className={styles.infoIcon}>📱</div>
            <div className={styles.infoText}>+1 (555) 123-4567</div>
          </div>
          
          <div className={styles.infoItem}>
            <div className={styles.infoIcon}>📍</div>
            <div className={styles.infoText}>San Francisco, CA</div>
          </div>
          
          <div className={styles.infoItem}>
            <div className={styles.infoIcon}>💼</div>
            <div className={styles.infoText}>
              <a href="https://linkedin.com/in/alexjohnson" target="_blank" rel="noopener noreferrer" className={styles.infoLink}>linkedin.com/in/alexjohnson</a>
            </div>
          </div>
          
          <div className={styles.infoItem}>
            <div className={styles.infoIcon}>💻</div>
            <div className={styles.infoText}>
              <a href="https://github.com/alexjohnson" target="_blank" rel="noopener noreferrer" className={styles.infoLink}>github.com/alexjohnson</a>
            </div>
          </div>
          
          <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: '#333' }}>Follow Me</h3>
          <div className={styles.socialLinks}>
            <a href="#" className={styles.socialIcon}>𝕏</a>
            <a href="#" className={styles.socialIcon}>in</a>
            <a href="#" className={styles.socialIcon}>f</a>
            <a href="#" className={styles.socialIcon}>ig</a>
          </div>
        </div>
        
        <div className={styles.formContainer}>
          <h2 className={styles.infoTitle}>Send Me a Message</h2>
          <form className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>Name</label>
              <input type="text" id="name" className={styles.input} placeholder="Your name" />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>Email</label>
              <input type="email" id="email" className={styles.input} placeholder="Your email" />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="subject" className={styles.label}>Subject</label>
              <input type="text" id="subject" className={styles.input} placeholder="Subject" />
            </div>
            
            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>Message</label>
              <textarea id="message" className={styles.textarea} placeholder="Your message"></textarea>
            </div>
            
            <button type="submit" className={styles.submitButton}>Send Message</button>
          </form>
        </div>
      </div>
    </main>
  );
}
