"use client";

import { motion, useScroll, useTransform } from 'motion/react';
import { Shield, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { BrowserProvider } from 'ethers';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const router = useRouter();

  const handleGetStarted = () => {
    router.push("/connect");
  };

  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.03)']
  );
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 0.08]);

  return (
    <motion.nav
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl rounded-2xl overflow-hidden"
      style={{
        backgroundColor,
        borderWidth: 1,
        borderColor: useTransform(borderOpacity, (o) => `rgba(255, 255, 255, ${o})`),
        backdropFilter: 'blur(20px) saturate(180%)',
      }}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="px-6 py-4 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff0080] to-[#a855f7] flex items-center justify-center shadow-[0_0_20px_rgba(255,0,128,0.4)]">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-[#ff0080] to-[#00e5ff]" style={{ fontFamily: 'var(--font-family-accent)' }}>
            GHOST PROTOCOL
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink href="/#features">Features</NavLink>
          <NavLink href="/#architecture">Architecture</NavLink>
          <NavLink href="/#docs">Documentation</NavLink>
          <motion.button
            onClick={handleGetStarted}
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-[#ff0080] to-[#a855f7] text-white font-medium shadow-[0_0_20px_rgba(255,0,128,0.4)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isConnecting ? "Connecting..." : "Get Started"}
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden border-t border-[rgba(255,255,255,0.08)] px-6 py-4 space-y-4"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
        >
          <NavLink href="/#features" mobile>Features</NavLink>
          <NavLink href="/#architecture" mobile>Architecture</NavLink>
          <NavLink href="/#docs" mobile>Documentation</NavLink>
          <button 
            onClick={handleGetStarted}
            className="w-full px-6 py-2 rounded-xl bg-gradient-to-r from-[#ff0080] to-[#a855f7] text-white font-medium shadow-[0_0_20px_rgba(255,0,128,0.4)]"
          >
            {isConnecting ? "Connecting..." : "Get Started"}
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
}

function NavLink({ href, children, mobile = false }: { href: string; children: React.ReactNode; mobile?: boolean }) {
  return (
    <motion.a
      href={href}
      className={`text-[rgba(255,255,255,0.7)] hover:text-white transition-colors ${mobile ? 'block py-2' : ''}`}
      whileHover={{ x: 5 }}
    >
      {children}
    </motion.a>
  );
}

