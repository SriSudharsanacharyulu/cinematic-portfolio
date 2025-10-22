import React from "react";
import styles from "../styles/Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>
        © {new Date().getFullYear()} Sudharsan. All rights reserved.
      </p>


      
      <p className={styles.disclaimer}>
        All photographs displayed on this website are original works captured by Sudharsan.
        Unauthorized use, reproduction, or distribution is strictly prohibited.
      </p>
    </footer>
  );
};

export default Footer;
