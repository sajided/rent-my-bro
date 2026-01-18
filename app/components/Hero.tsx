'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const IMAGES = [
  '/IMG_8352.JPG',
  '/IMG_9250.JPG',
  '/IMG_9566.jpg',
  '/IMG_9673.JPG',
  '/IMG_9758.JPG',
  '/IMG_9769.JPG',
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (IMAGES.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const scrollToBooking = () => {
    const bookingSection = document.getElementById('booking');
    bookingSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-neutral-900 text-white">
      {/* Background Gradient/Image Slideshow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-neutral-900 z-10" />
      
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url("${IMAGES[currentImageIndex]}")` }}
        />
      </AnimatePresence>

      <div className="relative z-20 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 font-serif">
            rent my bro as a boyfriend
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 mb-8 max-w-2xl mx-auto font-light">
            99% Boyfriend material. 1% gay.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <button
            onClick={scrollToBooking}
            className="group relative px-8 py-4 bg-white text-black font-semibold tracking-wide uppercase text-sm hover:bg-neutral-200 transition-all duration-300"
          >
            Check Availability
            <span className="absolute inset-0 border border-white translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 z-20 animate-bounce"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <ArrowDown className="text-neutral-400 w-6 h-6" />
      </motion.div>
    </section>
  );
}
