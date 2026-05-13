import React from "react";
import { motion } from "motion/react";
import { Logo } from "./Logo";
import { ChevronRight, Globe, Shield, Zap, ArrowRight } from "lucide-react";

interface LandingPageProps {
  onLaunch: () => void;
}

export function LandingPage({ onLaunch }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-swiss-bg text-black font-sans selection:bg-brand-primary/30 overflow-x-hidden">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-8 border-b-2 border-black sticky top-0 bg-swiss-bg z-50">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-black flex items-center justify-center p-2">
            <Logo className="text-white" />
          </div>
          <span className="text-xs font-black uppercase tracking-[0.4em]">ArcVantage</span>
        </div>
        <button 
          onClick={onLaunch}
          className="bg-black text-white px-8 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-brand-primary transition-colors flex items-center gap-3 group"
        >
          Launch Terminal
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-24 lg:py-48 max-w-7xl mx-auto border-x-2 border-black">
        <div className="space-y-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <div className="w-4 h-4 bg-brand-primary" />
            <span className="premium-label tracking-[0.5em]">Global Settlement Rail // v2.0</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-7xl lg:text-[12rem] font-black tracking-tighter leading-[0.8] uppercase"
          >
            The Future <br /> 
            <span className="text-brand-primary italic">is Liquid.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl lg:text-3xl font-bold max-w-2xl border-l-8 border-black pl-8 uppercase"
          >
            Institutional-grade cross-border settlement for the digital age. Powered by Circle and the Shannon Protocol.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="pt-12 flex flex-col sm:flex-row gap-6"
          >
            <button 
              onClick={onLaunch}
              className="bg-black text-white px-12 py-8 text-xl font-black uppercase tracking-widest hover:bg-brand-primary transition-all shadow-[12px_12px_0_rgba(0,0,0,0.1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2"
            >
              Enter The Terminal
            </button>
            <div className="flex items-center gap-8 px-8 border-2 border-black/10">
              <div className="text-center">
                <p className="text-2xl font-black text-black">842ms</p>
                <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest">Finality</p>
              </div>
              <div className="w-px h-12 bg-black/10" />
              <div className="text-center">
                <p className="text-2xl font-black text-black">1.2B+</p>
                <p className="text-[10px] font-bold text-black/40 uppercase tracking-widest">Bridged</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="px-8 py-24 max-w-7xl mx-auto border-x-2 border-black space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-8">
            <span className="premium-label">01 // Deterministic Certainty</span>
            <h2 className="text-6xl font-black uppercase tracking-tighter">No more "Pending" Anxiety.</h2>
            <p className="text-xl font-bold text-black border-l-8 border-black pl-8 uppercase">
              By using the Arc L1 blockchain, we ensure that once a transaction is confirmed, it is final and irreversible. Real-time sub-second finality replaces legacy banking delays.
            </p>
          </div>
          <div className="bg-black p-12 text-white space-y-8 shadow-[24px_24px_0_rgba(217,119,6,0.2)]">
            <Zap className="w-12 h-12 text-brand-primary" />
            <div className="space-y-4">
              <p className="text-sm font-black uppercase tracking-widest opacity-40">System Benchmark</p>
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-4xl font-black uppercase tracking-tighter">ArcVantage</span>
                <span className="text-brand-primary font-mono font-black">842ms</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-4 opacity-30">
                <span className="text-xl font-bold uppercase tracking-tight">SWIFT / Legacy</span>
                <span className="font-mono font-bold text-sm">3 TO 5 DAYS</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start pt-24 border-t-2 border-black/10">
          <div className="order-2 lg:order-1 flex flex-col gap-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-8 bg-slate-100 border-2 border-black">
                <p className="text-sm font-black uppercase mb-4">Economic Efficiency</p>
                <p className="text-4xl font-black text-brand-primary font-mono">0.02%</p>
                <p className="text-[10px] font-bold uppercase mt-2 opacity-40">Avg Global Fee: 6.5%</p>
              </div>
              <div className="p-8 bg-slate-100 border-2 border-black">
                <p className="text-sm font-black uppercase mb-4">Programmable Trust</p>
                <p className="text-4xl font-black text-black font-mono">100%</p>
                <p className="text-[10px] font-bold uppercase mt-2 opacity-40">Smart Intent Execution</p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <span className="premium-label">02 // The Invisible UX</span>
            <h2 className="text-6xl font-black uppercase tracking-tighter">Web3 Core. <br /> Web2 Simplicity.</h2>
            <p className="text-xl font-bold text-black border-l-8 border-black pl-8 uppercase">
              Leveraging Circle Programmable Wallets, we make blockchain invisible. Institutional users onboard with familiar infrastructure while retaining the security of self-custody.
            </p>
          </div>
        </div>
      </section>

      {/* Grid of Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-y-2 border-black bg-white">
        {[
          { icon: Shield, title: "Deterministic Security", desc: "Proof-of-Agent validation ensures every transaction is backed by physical or digital verification." },
          { icon: Zap, title: "Instant Liquidity", desc: "Unified liquidity pools across Arc, Ethereum, and Base with zero-latency rebalancing." },
          { icon: Globe, title: "Global Compliance", desc: "Built-in KYC/AML registries for institutional entities operating in the UAE and beyond." }
        ].map((feat, i) => (
          <div key={feat.title} className={i !== 2 ? "p-12 border-b-2 md:border-b-0 md:border-r-2 border-black" : "p-12"}>
            <feat.icon className="w-12 h-12 mb-8 text-brand-primary" />
            <h3 className="text-3xl font-black uppercase tracking-tight mb-4">{feat.title}</h3>
            <p className="text-lg font-bold text-black/60 leading-tight uppercase font-mono">{feat.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="p-12 bg-black text-white flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-4 opacity-50">
          <div className="w-6 h-6 border-2 border-white p-1">
            <Logo className="text-white" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.5em]">ArcVantage Systems</span>
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30 text-center">
          © 2024 MIMISCO TECHNOLOGIES // SHANNON MAINNET PENDING
        </p>
        <div className="flex gap-8 opacity-50">
          <span className="text-[10px] font-black uppercase tracking-widest">Twitter</span>
          <span className="text-[10px] font-black uppercase tracking-widest">GitHub</span>
          <span className="text-[10px] font-black uppercase tracking-widest">Docs</span>
        </div>
      </footer>
    </div>
  );
}
