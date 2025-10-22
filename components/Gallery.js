import React, { useState } from "react";
import styles from "../styles/Gallery.module.css";

const Gallery = () => {
  const galleryData = {
    nature: [
      
      "https://res.cloudinary.com/djj9d8fcu/image/upload/a_-90/v1761112299/Picsart_25-09-06_07-40-50-985_dbd45f.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112268/Picsart_25-05-06_02-22-14-212_kefcrm.jpg",
     "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112390/Picsart_25-10-14_13-07-55-982_uug5gg.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112264/Picsart_25-05-06_02-31-05-240_broatn.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112408/Picsart_25-10-19_17-42-09-117_xgq7tn.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761123074/IMG_20251022_140724_jxinwm.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761142435/Picsart_25-10-22_16-58-55-324_blj62w.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761142423/IMG_20251022_190346_eyiru2.png"
    ],
    temples: [
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112370/Picsart_25-10-02_20-22-33-684_n0fnve.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761105651/20250420_133759_qxef3l.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761110799/Picsart_25-04-20_14-41-24-622_qgqs5u.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761111139/Picsart_25-07-22_01-02-48-131_lawx55.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761111240/Picsart_25-04-20_02-55-42-769_grsdqe.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761111406/Picsart_25-09-06_11-27-55-649_pkx3n4.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112378/Picsart_25-09-07_19-25-58-665_id19lj.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112374/Picsart_25-09-07_19-10-41-491_lrm6vi.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112268/Picsart_25-07-23_22-21-00-660_fpwm07.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761114914/Picsart_25-08-28_01-36-02-161_jj0hor.png",
     
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112254/Picsart_25-04-20_14-23-57-695_godsww.jpg",
    
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112263/Picsart_25-04-20_14-20-31-211_kvq46f.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112250/Picsart_25-04-20_15-32-19-466_z6xbux.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112232/Picsart_25-04-20_14-16-28-558_siblr2.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112389/Picsart_25-09-13_20-25-22-285_tdcnbd.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/a_-90/v1761112369/Picsart_25-09-13_00-06-05-540_kfif8u.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/a_-90/v1761112338/Picsart_25-09-07_18-36-38-214_mzjrd4.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112375/Picsart_25-09-29_11-00-39-502_exdgfa.png",
     ,"https://res.cloudinary.com/djj9d8fcu/image/upload/v1761142460/IMG-20250723-WA0029_ymnxq7.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112277/Picsart_25-07-23_22-28-33-362_nqmdgj.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761142441/Picsart_25-04-20_15-25-54-838_kk9ssk.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761142430/IMG_20251022_181625_o2eehv.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112258/Picsart_25-04-20_15-34-42-988_zen2rj.jpg",
    
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761142434/IMG_20251022_142304_jupwcx.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761142460/IMG-20250723-WA0029_ymnxq7.jpg",
      
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761142288/IMG_20251022_181720_lhqfso.png"
      
    ],
    roads: [
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761110974/Picsart_25-10-21_17-41-29-392_yed3ab.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112227/TheRetroCar_hk6a01.jpg",
    ],
    diwali: [
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112388/Picsart_25-10-20_22-40-51-779_iyubej.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112383/Picsart_25-10-20_23-02-01-720_rad0il.png",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761112376/Picsart_25-10-20_22-17-44-415_seutmw.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761123072/Picsart_25-10-20_23-10-41-457_o5zgxm.jpg",
      "https://res.cloudinary.com/djj9d8fcu/image/upload/v1761123073/Picsart_25-10-20_22-58-43-588_jlbbkr.png"
    ],
  };

  const allImages = Object.values(galleryData).flat();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState(null);

  const displayedImages =
    selectedCategory === "all"
      ? allImages
      : galleryData[selectedCategory] || [];

  return (
    <section className={styles.gallerySection}>
      <h2 className={styles.heading}>My Cinematic Shots</h2>

      <div className={styles.filterBar}>
        <button
          onClick={() => setSelectedCategory("all")}
          className={`${styles.filterButton} ${
            selectedCategory === "all" ? styles.active : ""
          }`}
        >
          All
        </button>

        {Object.keys(galleryData).map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`${styles.filterButton} ${
              selectedCategory === category ? styles.active : ""
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className={styles.galleryGrid}>
        {displayedImages.map((src, index) => (
          <div
            className={styles.imageContainer}
            key={index}
            onClick={() => setSelectedImage(src)}
          >
            <img src={src} alt={`${selectedCategory} ${index + 1}`} />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className={styles.lightbox} onClick={() => setSelectedImage(null)}>
          <div className={styles.lightboxContent}>
            <img src={selectedImage} alt="Enlarged view" />
            <span className={styles.closeBtn}>&times;</span>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
