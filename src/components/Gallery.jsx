
// const Gallery = () => {
//     return (
//         <div>
//             <Navbar />
//             <h1>Gallery Page</h1>
//             <p>welcome to Gallery of school.</p>
//             <Footer />
//         </div>
//     )
// }
// export default Gallery

import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Gallery = () => {
  const images = [
    'https://source.unsplash.com/800x600/?nature',
    'https://source.unsplash.com/800x600/?city',
    'https://source.unsplash.com/800x600/?forest',
    'https://source.unsplash.com/800x600/?mountain',
    'https://source.unsplash.com/800x600/?beach',
    'https://source.unsplash.com/800x600/?space',
  ];

  const styles = {
    pageWrapper: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '40px 20px',
      flex: '1',
    },
    title: {
      textAlign: 'center',
      fontSize: '2.5rem',
      marginBottom: '30px',
      color: '#333',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
    },
    imageWrapper: {
      overflow: 'hidden',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.3s ease',
    },
    image: {
      width: '100%',
      height: 'auto',
      display: 'block',
    }
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'scale(1.03)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
  };

  return (
    <div style={styles.pageWrapper}>
      <Navbar />

      <div style={styles.container}>
        <h1 style={styles.title}>Photo Gallery</h1>
        <div style={styles.grid}>
          {images.map((src, index) => (
            <div
              key={index}
              style={styles.imageWrapper}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <img src={src} alt={`Gallery ${index}`} style={styles.image} />
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Gallery;

