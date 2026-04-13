"use client";

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function AnimatedOrb() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 100;
      const y = (e.clientY / window.innerHeight - 0.5) * 100;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full opacity-60 flex items-center justify-center overflow-hidden">
      {/* Main Orb */}
      <motion.div
        className="relative w-[400px] h-[400px]"
        animate={{
          x: mousePosition.x * 0.5,
          y: mousePosition.y * 0.5,
        }}
        transition={{
          type: 'spring',
          stiffness: 50,
          damping: 20,
        }}
      >
        {/* Core - Pink to Purple gradient */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,0,128,0.9) 0%, rgba(168,85,247,0.6) 40%, rgba(0,229,255,0.3) 60%, transparent 80%)',
            filter: 'blur(40px)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            scale: {
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            rotate: {
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            },
          }}
        />

        {/* Ring 1 - Pink */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-[#ff0080]/40"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Ring 2 - Cyan */}
        <motion.div
          className="absolute inset-0 rounded-full border border-[#00e5ff]/30"
          animate={{
            scale: [1.2, 1.8, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
        />

        {/* Ring 3 - Purple */}
        <motion.div
          className="absolute inset-0 rounded-full border border-[#a855f7]/20"
          animate={{
            scale: [1.4, 2.0, 1.4],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />

        {/* Floating particles - Multi-color */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              top: '50%',
              left: '50%',
              backgroundColor: i % 3 === 0 ? '#ff0080' : i % 3 === 1 ? '#00e5ff' : '#a855f7',
              boxShadow: `0 0 10px ${i % 3 === 0 ? '#ff0080' : i % 3 === 1 ? '#00e5ff' : '#a855f7'}`,
            }}
            animate={{
              x: [0, Math.cos((i / 8) * Math.PI * 2) * 150, 0],
              y: [0, Math.sin((i / 8) * Math.PI * 2) * 150, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}

