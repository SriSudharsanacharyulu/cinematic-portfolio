import React from "react";
import styles from "../styles/Hero.module.css";
import { Camera, Aperture, Film } from "lucide-react";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}>
        <h1 className={styles.title}>Cinematic Portfolio</h1>
        <p className={styles.subtitle}>Frames That Speak Beyond Words</p>
        <p className={styles.signature}>Clicks by The Darshan</p>
        

         <p className={styles.note}>Open in desktop for better experience</p>
      </div>
    </section>
  );
};

export default Hero;
