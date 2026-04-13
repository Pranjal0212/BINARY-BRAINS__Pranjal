"use client";

import { motion, useScroll, useTransform, animate } from "framer-motion";
import { Activity, Cpu, Ghost, Radar, Send, ShieldAlert, Sparkles, Lock, Terminal, Database, Webhook, BookOpen, Code, Zap, Layers } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import GlassButton from "../components/GlassButton";
import GlassCard from "../components/GlassCard";
import CustomCursor from "../components/CustomCursor";
import AnimatedOrb from "../components/AnimatedOrb";
import FloatingHexagons from "../components/FloatingHexagons";
import Navbar from "../components/Navbar";
import SectionDivider from "../components/SectionDivider";


export default function Home() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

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

      {/* Dynamic Glow Orbs - Cyberpunk Colors */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-[#ff0080] rounded-full blur-[150px] opacity-25 pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-[#00e5ff] rounded-full blur-[150px] opacity-25 pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 w-[400px] h-[400px] bg-[#a855f7] rounded-full blur-[150px] opacity-20 pointer-events-none" />

      <motion.section
        style={{ y: y1 }}
        className="relative min-h-screen flex flex-col pt-32 px-6 overflow-hidden"
      >
        <FloatingHexagons />
        <div className="absolute inset-0 z-0 pointer-events-none">
          <AnimatedOrb />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            className="inline-block mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass px-6 py-2 rounded-full inline-flex items-center gap-2 border-[#ff0080]/30 shadow-[0_0_20px_rgba(255,0,128,0.3)]">
              <Lock className="w-4 h-4 text-[#ff0080]" />
              <span className="text-sm font-medium tracking-[0.25em] text-[#ff0080] uppercase">Adversarial gate</span>
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter text-center"
            style={{ fontFamily: 'var(--font-family-accent)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff0080] via-[#a855f7] to-[#00e5ff]" style={{ textShadow: '0 0 80px rgba(255, 0, 128, 0.5)' }}>
              GHOST
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] via-white to-[#ff0080]">
              PROTOCOL
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-[rgba(255,255,255,0.7)] mb-12 max-w-3xl mx-auto leading-relaxed text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            You are not picking traffic lights. You are feeding nuance to Cerberus—an
            LLM trained to hunt bots. Write like a human: uneven, specific, a little
            wrong in the right ways.
          </motion.p>
          

        </div>
      </motion.section>

      {/* Sections: Features, Architecture, Docs */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pb-24">
        
        <SectionDivider />
        
        <section id="features" className="py-20 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#ff0080] to-[#00e5ff] tracking-tighter" style={{ fontFamily: 'var(--font-family-accent)' }}>
              CORE FEATURES
            </h2>
            <p className="mt-4 text-[rgba(255,255,255,0.6)] max-w-2xl mx-auto">
              Advanced biometric telemetry and multi-layered AI analysis to definitively separate organic consciousness from synthetic emulation.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard glowColor="#ff0080" delay={0.1}>
              <div className="w-12 h-12 rounded-xl bg-[#ff0080]/10 flex items-center justify-center border border-[#ff0080]/30 shadow-[0_0_15px_rgba(255,0,128,0.2)] mb-6">
                <Terminal className="text-[#ff0080] w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 tracking-wide">Live Telemetry Tracking</h3>
              <p className="text-[rgba(255,255,255,0.6)] leading-relaxed">
                Captures keypress velocity, editing patterns, pacing, and interaction anomalies in real-time. Superhuman speed or distinct copy-paste signatures trigger synthetic risk flags instantly.
              </p>
            </GlassCard>
            
            <GlassCard glowColor="#a855f7" delay={0.2}>
              <div className="w-12 h-12 rounded-xl bg-[#a855f7]/10 flex items-center justify-center border border-[#a855f7]/30 shadow-[0_0_15px_rgba(168,85,247,0.2)] mb-6">
                <Radar className="text-[#a855f7] w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 tracking-wide">Adversarial Evaluation</h3>
              <p className="text-[rgba(255,255,255,0.6)] leading-relaxed">
                Cerberus AI uses deep multi-layer context analysis, looking for cultural nuance, specific structural inconsistencies, and emotional subtext rather than simply syntactical correctness.
              </p>
            </GlassCard>
            
            <GlassCard glowColor="#00e5ff" delay={0.3}>
              <div className="w-12 h-12 rounded-xl bg-[#00e5ff]/10 flex items-center justify-center border border-[#00e5ff]/30 shadow-[0_0_15px_rgba(0,229,255,0.2)] mb-6">
                <Zap className="text-[#00e5ff] w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 tracking-wide">Web3 Stake Arena</h3>
              <p className="text-[rgba(255,255,255,0.6)] leading-relaxed">
                Put your crypto on the line to prove your humanity. A decentralized smart contract handles stakes natively via MetaMask, rewarding confirmed humans while slashing synthetic agents.
              </p>
            </GlassCard>
          </div>
        </section>

        <SectionDivider />

        <section id="architecture" className="py-20 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#a855f7] to-[#00e5ff] tracking-tighter" style={{ fontFamily: 'var(--font-family-accent)' }}>
              SYSTEM ARCHITECTURE
            </h2>
            <p className="mt-4 text-[rgba(255,255,255,0.6)] max-w-2xl mx-auto">
              A high-performance pipeline spanning Next.js, Django Channels, Web3 Ethers.js, and an advanced LLM scoring model.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <GlassCard glowColor="#00e5ff" delay={0.1} showCorners={true}>
               <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                 <Layers className="text-[#00e5ff] w-6 h-6" /> Full Stack Overview
               </h3>
               <ul className="space-y-4">
                 <li className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-black/20">
                   <Code className="w-5 h-5 text-[#ff0080] mt-1 shrink-0" />
                   <div>
                     <strong className="text-white block mb-1">Frontend Layer (Next.js & React)</strong>
                     <span className="text-[rgba(255,255,255,0.6)] text-sm">Provides the cyberpunk immersive UI, live biometrics tracking, and real-time state sync. Hosted seamlessly on Vercel with Framer Motion animations.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-black/20">
                   <Webhook className="w-5 h-5 text-[#a855f7] mt-1 shrink-0" />
                   <div>
                     <strong className="text-white block mb-1">Pipeline & Gateway (Django Channels)</strong>
                     <span className="text-[rgba(255,255,255,0.6)] text-sm">Manages asynchronous WebSocket connections to bridge the frontend telemetry synchronously into Cerberus.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-black/20">
                   <Database className="w-5 h-5 text-[#00e5ff] mt-1 shrink-0" />
                   <div>
                     <strong className="text-white block mb-1">Cerberus Core (LLM + Rule Engine)</strong>
                     <span className="text-[rgba(255,255,255,0.6)] text-sm">Parses inputs using Langchain and specific prompt boundaries to distinguish between hallucinated empathy and organic emotion.</span>
                   </div>
                 </li>
               </ul>
            </GlassCard>

            <div className="flex flex-col gap-6">
               <div className="glass p-6 rounded-2xl border border-white/10 flex-1 flex flex-col justify-center relative overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-br from-[#ff0080]/5 to-[#a855f7]/5" />
                 <h4 className="text-lg font-semibold text-white mb-2 relative z-10">Web3 Integration Flow</h4>
                 <p className="text-sm text-[rgba(255,255,255,0.6)] mb-4 relative z-10">
                   GhostProtocol.sol manages the staking pool. <br/>
                   1. User pledges 0.01 ETH to initiate challenge. <br/>
                   2. Smart Contract locks funds. <br/>
                   3. Cerberus passes/fails user. <br/>
                   4. Funds are released based on Verifier oracle.
                 </p>
                 <div className="w-full h-1 bg-white/10 rounded-full mt-auto relative z-10 overflow-hidden">
                   <motion.div 
                     className="h-full bg-gradient-to-r from-[#ff0080] to-[#00e5ff]"
                     initial={{ width: "0%" }}
                     whileInView={{ width: "100%" }}
                     transition={{ duration: 1.5, ease: "easeOut" }}
                   />
                 </div>
               </div>
               
               <div className="glass p-6 rounded-2xl border border-white/10 flex-1 flex items-center justify-center relative overflow-hidden group">
                 <div className="text-center relative z-10">
                    <Radar className="w-10 h-10 text-[#00e5ff] mx-auto mb-3 animate-pulse" />
                    <span className="block text-sm font-mono text-[#00e5ff]">CERBERUS_ACTIVE_NODES: OK</span>
                 </div>
               </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        <section id="docs" className="py-20 scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-[#ff0080] tracking-tighter" style={{ fontFamily: 'var(--font-family-accent)' }}>
              CORE DOCUMENTATION
            </h2>
            <p className="mt-4 text-[rgba(255,255,255,0.6)] max-w-2xl mx-auto">
              Integrate with Ghost Protocol&apos;s adversarial engine inside your own architecture using our API protocols.
            </p>
          </motion.div>

          <GlassCard glowColor="#a855f7">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                   <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                     <BookOpen className="text-[#a855f7] w-5 h-5" /> WebSocket API
                   </h3>
                   <div className="bg-black/50 rounded-xl p-4 border border-white/10 font-mono text-sm mb-4 flex items-center gap-2">
                     <span className="text-[#ff0080] font-bold">WSS</span> <span className="text-white">wss://ghost-protocol/ws</span>
                   </div>
                   <p className="text-[rgba(255,255,255,0.6)] text-sm mb-4">
                     Requires real-time streaming to assess live keystroke timing anomalies and paste occurrences. Best suited for deep integrations.
                   </p>
                   <div className="bg-black/50 rounded-xl p-4 border border-white/10 overflow-x-auto text-xs text-[#00e5ff] font-mono leading-relaxed">
<pre>{`{
  "scenario": "string",
  "response": "string",
  "typing_time_ms": 14500,
  "backspaces": 4,
  "pasted": false
}`}</pre>
                   </div>
                </div>

                <div>
                   <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                     <Code className="text-[#00e5ff] w-5 h-5" /> Smart Contract (ABI)
                   </h3>
                   <div className="bg-black/50 rounded-xl p-4 border border-white/10 font-mono text-sm mb-4">
                     <div className="mb-1"><span className="text-[#00e5ff] font-bold opacity-70">Network:</span> <span className="text-white">Ethereum Sepolia</span></div>
                     <div><span className="text-[#a855f7] font-bold opacity-70">Address:</span> <span className="text-white text-xs truncate max-w-full">0xGhost...4f98</span></div>
                   </div>
                   <p className="text-[rgba(255,255,255,0.6)] text-sm mb-4">
                     The unified Oracle contract for stake enforcement. Calling <code>stakeAndChallenge</code> triggers a locked transaction that only Cerberus can resolve.
                   </p>

                   <div className="bg-black/50 rounded-xl p-4 border border-white/10 overflow-x-auto text-xs text-[#ff0080] font-mono leading-relaxed">
<pre>{`function stakeAndChallenge(
  bytes32 _responseHash
) external payable {
  require(msg.value == 0.01 ether);
  stakes[msg.sender] = Stake(...)
}`}</pre>
                   </div>
                </div>
             </div>
          </GlassCard>
        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[rgba(255,255,255,0.08)] py-12 px-6 mt-32">
        <div className="max-w-7xl mx-auto text-center text-[rgba(255,255,255,0.5)]">
          <p className="text-sm">
            Ghost Protocol © 2026 · Powered by Cerberus AI · Built with Next.js & Django
          </p>
        </div>
      </footer>
    </div>
  );
}
