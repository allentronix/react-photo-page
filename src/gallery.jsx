import { useState, useEffect, useRef } from 'react';

const photos = [
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744471909/img14_nzwwss.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744471923/img9_ijzasc.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744472000/img55_lulgbw.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744471929/img29_xzxqc3.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744472009/img56_abipe8.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744472016/img43_j3xglx.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744471893/img11_xsjyiy.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744472036/img50_hjc4tw.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744472041/img45_ehjf0v.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744472033/img47_e2t2gh.jpg",
  "https://res.cloudinary.com/do4ap2vys/image/upload/v1744472045/img49_foixqy.jpg"
];

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const startX = useRef(0);
  const endX = useRef(0);

  const openLightbox = (index) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    if (selectedIndex < photos.length - 1) {
      setSelectedIndex(selectedIndex + 1);
    }
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    if (selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;

      if (e.key === 'ArrowRight') {
        handleNext(e);
      } else if (e.key === 'ArrowLeft') {
        handlePrev(e);
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  // Swipe gesture (mobile)
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    endX.current = e.changedTouches[0].clientX;
    const distance = endX.current - startX.current;

    if (distance > 50) {
      handlePrev(e);
    } else if (distance < -50) {
      handleNext(e);
    }
  };

  return (
    <div>
      <div className="gallery">
        {photos.map((url, index) => (
          <img
            key={index}
            src={url}
            alt={`Photo ${index + 1}`}
            onClick={() => openLightbox(index)}
          />
        ))}
      </div>

      {selectedIndex !== null && (
        <div
          className="lightbox"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="nav-button nav-left"
              onClick={handlePrev}
              disabled={selectedIndex === 0}
            >
              ←
            </button>
            <img
              key={selectedIndex}
              src={photos[selectedIndex]}
              alt={`Photo ${selectedIndex + 1}`}
              onClick={closeLightbox}
              className="lightbox-image"
            />
            <button
              className="nav-button nav-right"
              onClick={handleNext}
              disabled={selectedIndex === photos.length - 1}
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;