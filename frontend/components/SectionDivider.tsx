"use client";

import { motion } from 'motion/react';

export default function SectionDivider() {
  return (
    <div className="relative h-px w-full my-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent" />
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff0080] to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ width: '30%' }}
      />
    </div>
  );
}

