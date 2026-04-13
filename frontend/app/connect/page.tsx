"use client";

import { motion } from "framer-motion";
import { Lock, ShieldAlert, Cpu, CheckCircle, Activity } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BrowserProvider } from "ethers";

import GlassButton from "../../components/GlassButton";
import GlassCard from "../../components/GlassCard";
import CustomCursor from "../../components/CustomCursor";
import AnimatedOrb from "../../components/AnimatedOrb";
import FloatingHexagons from "../../components/FloatingHexagons";
import Navbar from "../../components/Navbar";

export default function ConnectWallet() {
  const [hasProvider, setHasProvider] = useState<boolean | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Check if ethereum is injected in window
    if (typeof window !== "undefined") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setTimeout(() => setHasProvider(!!(window as any).ethereum), 0);
    }
  }, []);

  const connectWallet = async () => {
    setIsConnecting(true);
    setError(null);
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((window as any).ethereum) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const provider = new BrowserProvider((window as any).ethereum);
        await provider.send("eth_requestAccounts", []);
        // Connection success
        router.push("/arena");
      } else {
        setError("MetaMask Provider not detected.");
      }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.warn("Connection error", err);
      setError("User rejected connection or connection failed.");
      setIsConnecting(false);
    }
  };

  const getMetaMask = () => {
    window.open("https://metamask.io/download/", "_blank");
  };

  return (
    <div className="min-h-screen bg-[#0d0d14] text-white relative overflow-hidden cursor-none">
      <CustomCursor />
      <Navbar />

      {/* Animated Background Grid */}
      <div className="fixed inset-0 opacity-15 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 0, 128, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 229, 255, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-[#ff0080] rounded-full blur-[150px] opacity-25 pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-[#00e5ff] rounded-full blur-[150px] opacity-25 pointer-events-none" />

      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
        <FloatingHexagons />
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
          <AnimatedOrb />
        </div>

        <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center">
          <motion.div
            className="inline-block mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="glass px-6 py-2 rounded-full inline-flex items-center gap-2 border-[#a855f7]/30 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
              <Lock className="w-4 h-4 text-[#a855f7]" />
              <span className="text-sm font-medium tracking-[0.25em] text-[#a855f7] uppercase">Secure Connection</span>
            </div>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-6 tracking-tighter text-center"
            style={{ fontFamily: 'var(--font-family-accent)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-[#ff0080]">
              TETHER YOUR ID
            </span>
          </motion.h1>

          <motion.p
            className="text-[rgba(255,255,255,0.7)] mb-8 text-center text-lg leading-relaxed max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Ghost Protocol relies on a Web3 adversarial staking gateway. 
            Connect your MetaMask wallet to establish your tether.
          </motion.p>

          <motion.div 
            className="w-full"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard glowColor="#00e5ff" showCorners={true}>
              <div className="p-4 flex flex-col items-center gap-6 text-center">
                <Cpu className="w-16 h-16 text-[#00e5ff] animate-pulse opacity-80" />
                
                {hasProvider === null ? (
                  <p className="text-[rgba(255,255,255,0.5)]">Detecting providers...</p>
                ) : hasProvider ? (
                  <div className="w-full flex justify-center">
                    <GlassButton 
                      variant="primary" 
                      onClick={connectWallet} 
                      disabled={isConnecting}
                    >
                      {isConnecting ? (
                         <span className="flex items-center gap-2">
                           <Activity className="w-5 h-5 animate-spin" />
                           Handshaking...
                         </span>
                      ) : (
                         <span className="flex items-center gap-2 font-bold px-4">
                           <CheckCircle className="w-5 h-5" />
                           CONNECT METAMASK
                         </span>
                      )}
                    </GlassButton>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4 items-center">
                    <p className="text-[#ff1744] font-medium text-sm border border-[#ff1744]/20 bg-[#ff1744]/10 rounded-lg p-3">
                      ⚠️ Web3 Provider Not Detected
                    </p>
                    <GlassButton variant="primary" onClick={getMetaMask}>
                      INSTALL METAMASK
                    </GlassButton>
                  </div>
                )}

                {error && (
                  <div className="flex items-center gap-2 text-[#ff1744] text-sm mt-2 font-mono">
                    <ShieldAlert className="w-4 h-4" />
                    <span>{error}</span>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
