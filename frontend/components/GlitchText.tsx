"use client";

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface GlitchTextProps {
  children: string;
  className?: string;
}

export default function GlitchText({ children, className = '' }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <motion.span
        className="relative z-10"
        animate={isGlitching ? {
          x: [0, -2, 2, -2, 0],
          textShadow: [
            '0 0 0 transparent',
            '-2px 0 #ff0080, 2px 0 #00e5ff',
            '2px 0 #ff0080, -2px 0 #00e5ff',
            '-2px 0 #ff0080, 2px 0 #00e5ff',
            '0 0 0 transparent',
          ],
        } : {}}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>

      {isGlitching && (
        <>
          <span
            className="absolute inset-0 text-[#ff0080] opacity-70"
            style={{ transform: 'translate(-2px, 0)' }}
          >
            {children}
          </span>
          <span
            className="absolute inset-0 text-[#00e5ff] opacity-70"
            style={{ transform: 'translate(2px, 0)' }}
          >
            {children}
          </span>
        </>
      )}
    </div>
  );
}

