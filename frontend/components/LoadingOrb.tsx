"use client";

import { motion } from 'motion/react';

export default function LoadingOrb() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <motion.div
        className="w-32 h-32 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0,255,136,0.4) 0%, rgba(0,255,136,0) 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}

