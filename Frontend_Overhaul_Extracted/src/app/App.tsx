import { motion, useScroll, useTransform } from 'motion/react';
import { Shield, Cpu, Zap, Lock, CheckCircle2, Terminal, Code2, Database } from 'lucide-react';
import GlassButton from './components/GlassButton';
import GlassCard from './components/GlassCard';
import CustomCursor from './components/CustomCursor';
import ParticleField from './components/ParticleField';
import Navbar from './components/Navbar';
import AnimatedOrb from './components/AnimatedOrb';
import FloatingHexagons from './components/FloatingHexagons';

export default function App() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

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

      {/* Hero Section */}
      <motion.section
        style={{ y: y1, opacity }}
        className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      >
        <FloatingHexagons />
        {/* 3D Background Element */}
        <div className="absolute inset-0 z-0">
          <AnimatedOrb />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.21, 1.11, 0.81, 0.99] }}
          >
            <motion.div
              className="inline-block mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="glass px-6 py-2 rounded-full inline-flex items-center gap-2 border-[#ff0080]/30" style={{
                boxShadow: '0 0 20px rgba(255, 0, 128, 0.3)',
              }}>
                <Lock className="w-4 h-4 text-[#ff0080]" />
                <span className="text-sm text-[rgba(255,255,255,0.8)]">AI-Powered Verification</span>
              </div>
            </motion.div>

            <motion.h1
              className="text-7xl md:text-9xl font-bold mb-6 tracking-tighter"
              style={{ fontFamily: 'var(--font-family-accent)' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff0080] via-[#a855f7] to-[#00e5ff]" style={{
                textShadow: '0 0 80px rgba(255, 0, 128, 0.5)',
              }}>
                GHOST
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] via-white to-[#ff0080]">
                PROTOCOL
              </span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-[rgba(255,255,255,0.7)] mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Advanced proof-of-humanity verification powered by Cerberus AI.
              Decoupled architecture. Instant validation.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <GlassButton variant="primary">Launch Demo</GlassButton>
              <GlassButton variant="secondary">
                <span className="flex items-center gap-2">
                  <Terminal className="w-5 h-5" />
                  View Documentation
                </span>
              </GlassButton>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-[#ff0080]/50 rounded-full flex justify-center pt-2 shadow-[0_0_20px_rgba(255,0,128,0.3)]"
          >
            <div className="w-1 h-2 bg-gradient-to-b from-[#ff0080] to-[#a855f7] rounded-full shadow-[0_0_10px_rgba(255,0,128,0.8)]" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        id="features"
        style={{ y: y2 }}
        className="relative py-32 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'var(--font-family-accent)' }}>
              Defense-Grade Security
            </h2>
            <p className="text-xl text-[rgba(255,255,255,0.6)] max-w-2xl mx-auto">
              Built on cutting-edge AI to distinguish human from synthetic responses
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <GlassCard delay={0} glowColor="#ff0080" showCorners>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#ff0080] to-[#a855f7] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,0,128,0.5)]">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#ff0080] to-white">Cerberus AI</h3>
              <p className="text-[rgba(255,255,255,0.7)] leading-relaxed">
                Powered by Llama 3.1 via Groq, analyzing responses with military-grade precision
              </p>
            </GlassCard>

            <GlassCard delay={0.1} glowColor="#00e5ff" showCorners>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00e5ff] to-[#a855f7] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,229,255,0.5)]">
                <Cpu className="w-8 h-8 text-[#0d0d14]" />
              </div>
              <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] to-white">Real-Time Scoring</h3>
              <p className="text-[rgba(255,255,255,0.7)] leading-relaxed">
                Instant evaluation and threat classification across multiple parameters
              </p>
            </GlassCard>

            <GlassCard delay={0.2} glowColor="#a855f7" showCorners>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a855f7] to-[#ff0080] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(168,85,247,0.5)]">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#a855f7] to-white">Decoupled Stack</h3>
              <p className="text-[rgba(255,255,255,0.7)] leading-relaxed">
                Next.js frontend + Django REST backend for maximum flexibility and scale
              </p>
            </GlassCard>
          </div>
        </div>
      </motion.section>

      {/* Architecture Section */}
      <section id="architecture" className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'var(--font-family-accent)' }}>
              Built to Scale
            </h2>
            <p className="text-xl text-[rgba(255,255,255,0.6)]">
              Modern architecture for enterprise demands
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass rounded-3xl p-8">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff0080] to-[#a855f7] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(255,0,128,0.4)]">
                      <Code2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Next.js Frontend</h4>
                      <p className="text-[rgba(255,255,255,0.7)] text-sm">
                        React 18 with server components, running on port 3000
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00e5ff] to-[#a855f7] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(0,229,255,0.4)]">
                      <Database className="w-6 h-6 text-[#0d0d14]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Django REST API</h4>
                      <p className="text-[rgba(255,255,255,0.7)] text-sm">
                        Python 3.10+ backend with Groq integration, port 8000
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#a855f7] to-[#ff0080] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                      <Cpu className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Llama 3.1 Engine</h4>
                      <p className="text-[rgba(255,255,255,0.7)] text-sm">
                        llama-3.1-8b-instant via Groq Cloud API
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="glass rounded-2xl p-6 border-[#ff0080]/20">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#ff0080]" />
                  API Endpoint
                </h4>
                <code className="text-sm text-[rgba(255,255,255,0.8)] block bg-[rgba(0,0,0,0.5)] p-4 rounded-xl border border-[#00e5ff]/20">
                  POST http://localhost:8000/api/evaluate/
                </code>
              </div>

              <div className="glass rounded-2xl p-6 border-[#00e5ff]/20">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#00e5ff]" />
                  Request Format
                </h4>
                <code className="text-sm text-[rgba(255,255,255,0.8)] block bg-[rgba(0,0,0,0.5)] p-4 rounded-xl border border-[#a855f7]/20 whitespace-pre">
{`{
  "scenario": "...",
  "response": "..."
}`}
                </code>
              </div>

              <div className="glass rounded-2xl p-6 border-[#a855f7]/20">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#a855f7]" />
                  Quick Start
                </h4>
                <div className="space-y-2 text-sm text-[rgba(255,255,255,0.8)]">
                  <p className="flex items-center gap-2"><span className="text-[#ff0080]">✓</span> Node.js 20+</p>
                  <p className="flex items-center gap-2"><span className="text-[#00e5ff]">✓</span> Python 3.10+</p>
                  <p className="flex items-center gap-2"><span className="text-[#a855f7]">✓</span> Groq API Key</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-12 relative overflow-hidden"
          >
            <ParticleField count={20} />
            <div className="absolute inset-0 bg-gradient-to-br from-[#ff0080]/10 via-[#a855f7]/10 to-[#00e5ff]/10 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'var(--font-family-accent)' }}>
                Ready to Deploy?
              </h2>
              <p className="text-xl text-[rgba(255,255,255,0.7)] mb-8">
                Clone the repository and launch in minutes
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <GlassButton variant="primary">
                  <span className="flex items-center gap-2">
                    <Terminal className="w-5 h-5" />
                    Get Started
                  </span>
                </GlassButton>
                <GlassButton variant="secondary">View on GitHub</GlassButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-[rgba(255,255,255,0.08)] py-12 px-6">
        <div className="max-w-7xl mx-auto text-center text-[rgba(255,255,255,0.5)]">
          <p className="text-sm">
            Ghost Protocol © 2026 · Powered by Cerberus AI · Built with Next.js & Django
          </p>
        </div>
      </footer>
    </div>
  );
}