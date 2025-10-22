import React from "react";
import styles from "../styles/About.module.css";

const About = () => {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.heading}>About Me</h2>
        <p className={styles.text}>
          I’m Sudharsan — a passionate visual storyteller who captures cinematic
          moments hidden in everyday life. Each frame I create is a blend of
          light, emotion, and time — crafted to tell stories that words often cannot.
        </p>
        <p className={styles.text}>
          This portfolio is a reflection of how I see the world — through
          stillness, movement, and the magic between the two.
        </p>
      </div>
    </section>
  );
};

export default About;
