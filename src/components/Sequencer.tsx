import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Activity, Database, Cpu, Search, ShieldCheck } from "lucide-react";
import { cn } from "../lib/utils";

interface Block {
  id: number;
  hash: string;
  txCount: number;
  timestamp: string;
}

export function Sequencer() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [activeTx, setActiveTx] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newBlock: Block = {
        id: Math.floor(Math.random() * 999999) + 4000000,
        hash: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
        txCount: Math.floor(Math.random() * 40) + 12,
        timestamp: new Date().toLocaleTimeString()
      };
      setBlocks(prev => [newBlock, ...prev].slice(0, 5));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white border-[3px] border-black shadow-[32px_32px_0_rgba(0,0,0,0.05)] overflow-hidden flex flex-col h-[600px]">
      <div className="bg-black text-white p-8 flex items-center justify-between border-b-[3px] border-black">
        <div className="flex items-center gap-4">
          <Activity className="w-6 h-6 text-brand-primary animate-pulse" />
          <span className="text-[11px] font-black uppercase tracking-[0.4em]">Sequencer Live // DUBAI_01</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-brand-primary" />
          <span className="text-[9px] font-black uppercase tracking-widest opacity-60">Status: Nominal</span>
        </div>
      </div>

      <div className="p-10 space-y-10 flex-1 overflow-y-auto">
        <div className="grid grid-cols-2 gap-8">
          <div className="p-6 bg-slate-50 border-2 border-black shadow-[8px_8px_0_rgba(0,0,0,0.05)]">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-black/40 mb-2">Queue Latency</p>
            <p className="text-4xl font-black font-mono tracking-tighter">142ms</p>
          </div>
          <div className="p-6 bg-slate-50 border-2 border-black shadow-[8px_8px_0_rgba(0,0,0,0.05)]">
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-black/40 mb-2">Node Integrity</p>
            <p className="text-4xl font-black font-mono text-brand-primary tracking-tighter">99.9%</p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] border-b-[2px] border-black/10 pb-4 mb-6 flex items-center justify-between gap-4">
            <span className="flex items-center gap-3"><Database className="w-4 h-4 text-brand-accent" /> Block Propagation</span>
            <span className="text-[9px] font-black opacity-30">Epoch_1242</span>
          </p>
          
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {blocks.map((block, idx) => (
                <motion.div
                  key={block.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => setActiveTx(activeTx === block.hash ? null : block.hash)}
                  className={cn(
                    "flex flex-col p-6 border-2 border-black/5 text-[11px] font-mono cursor-pointer transition-all hover:border-black hover:z-10 bg-white",
                    idx === 0 ? "border-[3px] border-brand-primary shadow-[12px_12px_0_rgba(255,59,48,0.1)]" : "opacity-60 hover:opacity-100"
                  )}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-6">
                      <span className="font-black text-black text-sm">#{block.id}</span>
                      <span className="text-black/40 underline decoration-dotted tracking-tighter">{block.hash}</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="font-black text-black">{block.txCount} TXS</span>
                      <span className="text-[9px] opacity-30 font-bold">{block.timestamp}</span>
                    </div>
                  </div>
                  {activeTx === block.hash && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="mt-4 pt-4 border-t-2 border-black/5 flex flex-col gap-2 text-[9px] font-black uppercase overflow-hidden"
                    >
                      <div className="flex justify-between">
                        <span className="opacity-40">Prover Unit:</span> 
                        <span className="text-brand-primary">ZK-ARC-NODE-04</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-40">Compute Units:</span> 
                        <span>420,124</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-40">Deterministic Finality:</span> 
                        <span className="text-green-600">VERIFIED</span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="pt-10 mt-10 border-t-[3px] border-black border-dashed space-y-6">
          <div className="flex items-center gap-6 p-6 bg-black text-white shadow-[12px_12px_0_rgba(0,0,0,0.1)]">
            <Cpu className="w-7 h-7 text-brand-accent scale-110" />
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 mb-0.5">Shannon Engine Core</p>
              <p className="text-sm font-black uppercase tracking-[0.1em]">ZKP_EMULATOR_04</p>
            </div>
          </div>
          
          <div className="p-6 bg-brand-primary/5 border-2 border-brand-primary/10 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-brand-primary rounded-full group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-primary">Trust Oracle</span>
            </div>
            <span className="text-[10px] font-mono font-black text-black/40 animate-pulse">SYNCING_REPUTATION...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
