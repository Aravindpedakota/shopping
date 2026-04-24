import { useState, useEffect } from "react";
import { motion as _motion } from "framer-motion";
import "./Carousel.css";

const Carousel = ({ images }) => {
  const displayImages = [...images, ...images];
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 600) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(4);
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1 >= images.length ? 0 : prev + 1));
    }, 2000);

    return () => clearInterval(timer);
  }, [startIndex, isPaused, images.length]);

  return (
    <div
      className="carousel-container"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="carousel-window">
        <_motion.div
          className="carousel-track"
          animate={{ x: `-${startIndex * (100 / visibleCount)}%` }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {displayImages.map((img, i) => (
            <div key={i} className="carousel-item">
              <div className="image-wrapper">
                <img src={img} alt={`Slide ${i}`} />
              </div>
            </div>
          ))}
        </_motion.div>
      </div>
    </div>
  );
};

export default Carousel;
