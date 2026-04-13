"use client";

import { motion } from 'motion/react';
import { useState, useRef } from 'react';

interface GlassButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export default function GlassButton({ children, variant = 'primary', href, onClick, disabled = false }: GlassButtonProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setMousePosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  const isPrimary = variant === 'primary';

  const content = (
    <motion.button
      ref={buttonRef}
      className={`
        relative px-8 py-4 rounded-2xl font-medium overflow-hidden
        transition-all duration-300 group
        ${isPrimary
          ? 'bg-gradient-to-r from-[#ff0080] via-[#a855f7] to-[#00e5ff] text-white hover:shadow-[0_0_40px_rgba(255,0,128,0.8)]'
          : 'glass text-white hover:bg-[rgba(255,255,255,0.08)] hover:border-[#ff0080]/30'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
      style={isPrimary ? {
        boxShadow: '0 0 20px rgba(255, 0, 128, 0.4), 0 0 40px rgba(168, 85, 247, 0.2)',
      } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      animate={{
        x: mousePosition.x,
        y: mousePosition.y,
      }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 15,
        mass: 0.1,
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {isPrimary && (
        <>
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
          <div className="absolute inset-0 opacity-50" style={{
            background: 'linear-gradient(135deg, rgba(255,0,128,0.3), rgba(168,85,247,0.3), rgba(0,229,255,0.3))',
          }} />
        </>
      )}
      <span className="relative z-10 tracking-wide">{children}</span>
    </motion.button>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }

  return content;
}

