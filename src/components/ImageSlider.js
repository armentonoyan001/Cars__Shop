import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import './ImageSlider.css';

const ImageSlider = ({ images, onMainImageSelect, selectedMainImage, editable = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!images || images.length === 0) {
    return <div className="no-images">No images available</div>;
  }

  return (
    <div className="image-slider-container">
      <div className="main-slider">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[currentIndex]}
            src={images[currentIndex]}
            alt={`Car ${currentIndex + 1}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="slider-image"
          />
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button className="slider-nav prev" onClick={prevSlide}>
              <ChevronLeft size={30} />
            </button>
            <button className="slider-nav next" onClick={nextSlide}>
              <ChevronRight size={30} />
            </button>
          </>
        )}

        {editable && (
          <button
            className={`main-image-indicator ${selectedMainImage === images[currentIndex] ? 'is-main' : ''}`}
            onClick={() => onMainImageSelect(images[currentIndex])}
            title="Set as main image"
          >
            <Check size={20} />
            {selectedMainImage === images[currentIndex] ? ' Main' : ' Set Main'}
          </button>
        )}
      </div>

      <div className="thumbnail-container">
        {images.map((img, index) => (
          <div
            key={index}
            className={`thumbnail ${index === currentIndex ? 'active' : ''} ${selectedMainImage === img ? 'main-thumbnail' : ''}`}
            onClick={() => setCurrentIndex(index)}
          >
            <img src={img} alt={`Thumb ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
