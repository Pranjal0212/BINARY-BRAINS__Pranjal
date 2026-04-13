"use client";

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface Hexagon {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  rotation: number;
  color: string;
}

export default function FloatingHexagons() {
  const colors = ['#ff0080', '#00e5ff', '#a855f7'];

  const [hexagons, setHexagons] = useState<Hexagon[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHexagons(Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 40 + 30,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 5,
      rotation: Math.random() * 360,
      color: colors[Math.floor(Math.random() * colors.length)],
      })));
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
      {hexagons.map((hex) => (
        <motion.div
          key={hex.id}
          className="absolute"
          style={{
            left: `${hex.x}%`,
            top: `${hex.y}%`,
            width: hex.size,
            height: hex.size,
          }}
          animate={{
            y: [0, -100, 0],
            rotate: [hex.rotation, hex.rotation + 180, hex.rotation],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: hex.duration,
            delay: hex.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M50 5 L90 30 L90 70 L50 95 L10 70 L10 30 Z"
              stroke={hex.color}
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M50 20 L75 35 L75 65 L50 80 L25 65 L25 35 Z"
              stroke={hex.color}
              strokeWidth="1"
              fill="none"
              opacity="0.5"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

