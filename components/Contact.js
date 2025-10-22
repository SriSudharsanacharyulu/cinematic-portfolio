import React from "react";
import styles from "../styles/Contact.module.css";
import { Mail, Instagram, Youtube } from "lucide-react";

const Contact = () => {
  return (
    <section className={styles.contact}>
      <h2 className={styles.heading}>Get in Touch</h2>
      <p className={styles.subtext}>
        Let’s connect — whether it’s for collaboration, photography, or just sharing ideas.
      </p>

      <div className={styles.icons}>
        <a href="mailto:yourmail@example.com" target="_blank" rel="noopener noreferrer">
          <Mail className={styles.icon} />
        </a>
        <a href="https://www.instagram.com/_itxme_sudharsan_/" target="_blank" rel="noopener noreferrer">
          <Instagram className={styles.icon} />
        </a>
        <a href="https://www.youtube.com/@yourchannel" target="_blank" rel="noopener noreferrer">
          <Youtube className={styles.icon} />
        </a>
        
      </div>
    
    </section>
  );
};

export default Contact;
