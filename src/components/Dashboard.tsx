import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRightLeft, 
  Wallet, 
  Globe, 
  Zap, 
  ShieldCheck, 
  TrendingUp,
  Activity,
  ChevronRight,
  Plus,
  RefreshCw,
  Layers,
  Fingerprint
} from "lucide-react";
import { Logo } from "./Logo";
import { formatCurrency, cn } from "../lib/utils";
import { agentService } from "../services/agentService";
import { notificationService, SettlementEvent } from "../services/notificationService";
import { Sequencer } from "./Sequencer";
import { agentOrchestrator } from "../services/AgentOrchestrator";
import { gatewayUnifiedBalance } from "../services/GatewayUnifiedBalance";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalSettled: 1245000,
    activeEscrows: 12,
    todayVolume: 45200,
    liquidityIndex: "Optimal",
    vantedgePoints: 28400,
    reputationTier: "Vanguard",
    creditScore: 782,
    availableCredit: 85000,
    yieldBearing: 420500.25,
    lastYield: "+124.50"
  });

  const feeDiscount = stats.vantedgePoints > 25000 ? 0.05 : 0;
  const fixedFee = 0.025 - feeDiscount;

  return (
    <div className="space-y-16 pb-24 max-w-7xl mx-auto px-6">
      {/* Header Section */}
      <section className="flex flex-col lg:flex-row justify-between items-start gap-12 pt-16">
        <div className="space-y-8 flex-1">
          <div className="flex items-center gap-6">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="w-14 h-14 bg-black flex items-center justify-center p-3 shadow-[8px_8px_0_rgba(0,0,0,0.1)]"
            >
              <Logo className="text-white" />
            </motion.div>
            <div className="h-px w-24 bg-black/10" />
            <span className="premium-label tracking-[0.6em] text-[12px]">ArcVantage // Shannon Rail</span>
          </div>
          <h1 className="text-9xl font-black tracking-tighter leading-[0.75] text-black drop-shadow-sm select-none">
            ARC<br /><span className="text-black/20">VANTAGE</span>
          </h1>
          <div className="flex flex-wrap gap-12 items-center mt-12">
            <p className="text-2xl font-bold text-black max-w-sm leading-tight border-l-[12px] border-black pl-10">
              INSTITUTIONAL LIQUIDITY BRIDGE FOR THE UAE GLOBAL CORRIDOR.
            </p>
            {/* Reputation & Credit Badge */}
            <motion.div 
              whileHover={{ y: -4, shadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              className="p-8 bg-white border-2 border-black flex gap-10 items-center shadow-[16px_16px_0_rgba(0,0,0,0.05)]"
            >
              <div className="text-center border-r border-black/10 pr-10">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary mb-1 block">Credit Score</span>
                <p className="text-5xl font-black text-black tracking-tighter">{stats.creditScore}</p>
                <div className="flex items-center gap-1 justify-center mt-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[8px] font-black text-black/40 uppercase">ZK-Verified</span>
                </div>
              </div>
              <div className="space-y-3 min-w-[140px]">
                <div className="flex justify-between items-end">
                  <span className="text-[11px] font-black uppercase tracking-widest text-black">Vanguard</span>
                  <span className="text-[9px] font-bold text-black/40">Tier 04</span>
                </div>
                <div className="h-2 w-full bg-black/5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "68%" }}
                    className="h-full bg-brand-primary" 
                  />
                </div>
                <div className="flex justify-between text-[8px] font-black uppercase tracking-widest">
                  <span>{stats.vantedgePoints.toLocaleString()} XP</span>
                  <span className="opacity-40">Next: Elite</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="flex flex-col gap-12 items-end lg:w-1/3">
          <div className="text-right space-y-2">
            <p className="premium-label opacity-40">Available Credit Capacity</p>
            <p className="text-7xl font-black font-mono tracking-tighter text-black leading-none">{formatCurrency(stats.availableCredit)}</p>
            <div className="flex items-center gap-2 justify-end">
              <ShieldCheck className="w-4 h-4 text-brand-primary" />
              <p className="text-[11px] font-black text-brand-primary uppercase tracking-widest">Under-collateralized enabled</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 w-full border-t-[3px] border-black pt-10">
            <div className="text-right space-y-1">
              <p className="premium-label text-black/40">Yield Asset (Y-USDC)</p>
              <p className="text-3xl font-black text-black font-mono tracking-tight">{formatCurrency(stats.yieldBearing)}</p>
              <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand-primary/5 border border-brand-primary/10">
                <TrendingUp className="w-3 h-3 text-brand-primary" />
                <p className="text-[10px] font-black text-brand-primary tracking-tighter">{stats.lastYield} USDC</p>
              </div>
            </div>
            <div className="text-right space-y-1">
              <p className="premium-label text-black/40">Network Latency</p>
              <p className="text-3xl font-black text-black font-mono tracking-tight">452ms</p>
              <p className="text-[10px] font-medium text-black/30 uppercase tracking-[0.2em]">Deterministic</p>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Balance Section */}
      <section className="bg-white border-[3px] border-black shadow-[48px_48px_0_rgba(0,122,255,0.05)] overflow-hidden">
        <div className="p-10 border-b-[3px] border-black flex justify-between items-center bg-black text-white relative">
          <div className="flex items-center gap-6 relative z-10">
            <div className="p-2 bg-brand-primary/20 rounded">
              <Layers className="text-brand-primary w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black tracking-tighter uppercase whitespace-nowrap">Unified Liquidity Abstraction</h2>
          </div>
          <div className="flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.4em] opacity-60 relative z-10">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Circle Gateway Active
            </span>
            <button className="hover:text-brand-primary transition-colors p-2 hover:bg-white/10 rounded-full">
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute inset-0 pattern-grid opacity-10" />
        </div>
        
        {/* Aggregated Header */}
        <div className="bg-white p-16 border-b-[3px] border-black flex flex-col md:flex-row justify-between items-center gap-16 relative">
          <div className="space-y-6 flex-1">
            <span className="premium-label text-black/40 tracking-[0.5em]">CIRCLE CONSOLIDATED CLEARING HOUSE</span>
            <div className="flex items-baseline gap-6">
              <span className="text-9xl font-black font-mono tracking-tighter text-black leading-none drop-shadow-sm">1,245,000.42</span>
              <span className="text-3xl font-black text-black/20 italic tracking-tighter">USDC</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-5">
                {[Globe, Zap, Activity].map((Icon, idx) => (
                  <div key={idx} className="w-12 h-12 rounded-full border-[3px] border-white bg-black flex items-center justify-center p-2.5 shadow-lg">
                    <Icon className="text-white w-full h-full" />
                  </div>
                ))}
              </div>
              <div className="h-4 w-px bg-black/10 mx-2" />
              <span className="text-[11px] font-black uppercase tracking-widest text-black opacity-40">Cross-Network Aggregation v2.48 Active</span>
            </div>
          </div>
          <div className="w-full md:w-auto flex flex-col gap-6">
            <div className="flex justify-between md:justify-end gap-16">
              <div className="text-right space-y-1">
                <p className="premium-label text-black/40 mb-1">Treasury Elasticity</p>
                <div className="flex items-center gap-3 justify-end">
                  <TrendingUp className="w-5 h-5 text-brand-primary" />
                  <p className="text-3xl font-black font-mono leading-none">100%</p>
                </div>
              </div>
              <div className="text-right space-y-1">
                <p className="premium-label text-black/40 mb-1">Risk Buffer</p>
                <p className="text-3xl font-black font-mono text-brand-primary leading-none">OPTIMAL</p>
              </div>
            </div>
            <button className="w-full bg-black text-white px-10 py-6 text-[11px] font-black uppercase tracking-[0.3em] hover:bg-brand-primary transition-all shadow-[8px_8px_0_rgba(0,0,0,0.1)] active:translate-y-1 active:shadow-none">
              Optimize Yield Allocation
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x-[3px] md:divide-black">
          {[
            { network: "Arc L1", balance: 1000000.00, status: "Connected", icon: ShieldCheck, color: "text-brand-primary" },
            { network: "Ethereum", balance: 154200.42, status: "Active", icon: Globe, color: "text-black" },
            { network: "Base", balance: 90800.00, status: "Active", icon: Zap, color: "text-brand-accent" }
          ].map((item) => (
            <motion.div 
              key={item.network} 
              whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
              className="p-12 transition-all group flex flex-col justify-between h-full"
            >
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="premium-label tracking-widest group-hover:text-brand-primary transition-colors">{item.network}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-1.5 h-1.5 bg-black/20 rounded-full" />
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-black/40">{item.status}</p>
                  </div>
                </div>
                <div className="p-3 bg-slate-50 border border-black/5 rounded-none group-hover:border-black/20 transition-all">
                  <item.icon className={cn("w-6 h-6", item.color)} />
                </div>
              </div>
              <div className="flex items-baseline gap-3">
                <p className="text-5xl font-black font-mono tracking-tighter text-black">
                  {item.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
                <span className="text-[12px] font-black text-black/20 italic">USDC</span>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="bg-slate-50 p-10 flex justify-center border-t-[3px] border-black">
          <button className="text-[11px] font-black uppercase tracking-[0.5em] text-black/40 hover:text-black transition-colors flex items-center gap-8 group">
            <span className="w-12 h-px bg-black/10 group-hover:w-24 transition-all" />
            Launch Liquidity Visualizer 
            <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 h-full space-y-12">
          <StableFXRFQ fee={fixedFee} />
          <AICommandCenter />
        </div>
        <div className="lg:col-span-5 h-full space-y-12">
          <Sequencer />
          <AgentActivity />
        </div>
      </div>
    </div>
  );
}

function StableFXRFQ({ fee }: { fee: number }) {
  const [aedAmount, setAedAmount] = useState<string>("50000");
  const [usdcQuote, setUsdcQuote] = useState<number>(13624.00);
  const [isQuoting, setIsQuoting] = useState(false);

  useEffect(() => {
    const amount = parseFloat(aedAmount) || 0;
    setUsdcQuote(amount * 0.27248);
  }, [aedAmount]);

  return (
    <div className="space-y-12">
      <div className="swiss-panel p-0 overflow-hidden bg-white group/auth border-[3px] border-black shadow-[32px_32px_0_rgba(255,59,48,0.05)]">
        <div className="relative p-16 bg-[#FF3B30] text-white flex flex-col items-center justify-center gap-10 cursor-pointer hover:bg-black transition-all duration-700 overflow-hidden">
          {/* Scanning Effect */}
          <motion.div 
            animate={{ top: ["100%", "-20%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-1 bg-white/40 blur-sm z-20"
          />
          <Fingerprint className="w-32 h-32 stroke-[1.2] relative z-10 group-hover/auth:scale-110 transition-transform duration-500" />
          <div className="text-center relative z-10">
            <h2 className="text-8xl font-black uppercase tracking-[0.2em] leading-none mb-4">Authorize</h2>
            <p className="text-[12px] font-black uppercase tracking-[0.8em] opacity-40">Biometric Passkey Required</p>
          </div>
          
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-24 h-24 border-t-8 border-r-8 border-white group-hover/auth:scale-110 transition-transform" />
          <div className="absolute bottom-0 left-0 w-24 h-24 border-b-8 border-l-8 border-white group-hover/auth:scale-110 transition-transform" />
        </div>
        <div className="px-16 py-10 flex justify-between items-center border-t-[3px] border-black">
          <div className="flex items-center gap-4">
            <ShieldCheck className="w-7 h-7 text-black/10" />
            <div className="space-y-0.5">
              <span className="text-[11px] font-black uppercase tracking-widest text-black">MPC Vault V2</span>
              <p className="text-[9px] font-bold text-black/30 uppercase">Multi-Party Computation Active</p>
            </div>
          </div>
          <div className="h-10 w-[2px] bg-black/5" />
          <div className="flex items-center gap-4">
            <Globe className="w-7 h-7 text-black/10" />
            <div className="space-y-0.5">
              <span className="text-[11px] font-black uppercase tracking-widest text-black">Global Settlement</span>
              <p className="text-[9px] font-bold text-black/30 uppercase">Arc-Authenticated Node</p>
            </div>
          </div>
        </div>
      </div>

      <div className="swiss-panel p-20 h-full flex flex-col relative overflow-hidden group bg-white border-[3px] border-black shadow-[32px_32px_0_rgba(0,0,0,0.05)]">
      <div className="relative z-10 flex-1">
        <div className="flex items-center justify-between mb-24">
          <div className="flex items-center gap-10">
            <div className="w-24 h-24 bg-black flex items-center justify-center shadow-[12px_12px_0_rgba(0,0,0,0.1)]">
              <ArrowRightLeft className="w-12 h-12 text-white" />
            </div>
            <div>
              <h2 className="text-5xl font-black tracking-tighter uppercase leading-none mb-2">Settlement Vault</h2>
              <p className="text-[11px] font-black text-black/40 uppercase tracking-[0.5em]">AED-to-USDC Instant Index</p>
            </div>
          </div>
          <div className="text-right h-12 flex flex-col justify-center">
            <div className="flex items-center gap-2 justify-end">
              <div className="w-2 h-2 bg-brand-primary rounded-full animate-ping" />
              <span className="text-[10px] font-black uppercase tracking-widest">Pricing: StableFX_Main</span>
            </div>
          </div>
        </div>

        <div className="space-y-16">
          {/* Market Ticker */}
          <div className="flex gap-4 overflow-hidden border-y border-black/5 py-4">
            <div className="flex gap-12 animate-scroll whitespace-nowrap">
              {[
                { pair: "AED/USDC", rate: "0.27248", change: "+0.02%" },
                { pair: "SAR/USDC", rate: "0.26662", change: "0.00%" },
                { pair: "KWD/USDC", rate: "3.24512", change: "-0.12%" },
                { pair: "EGP/USDC", rate: "0.02104", change: "+1.24%" },
              ].map(ticker => (
                <div key={ticker.pair} className="flex gap-4 items-center">
                  <span className="text-[10px] font-black">{ticker.pair}</span>
                  <span className="font-mono text-sm font-bold">{ticker.rate}</span>
                  <span className={cn("text-[8px] font-black", ticker.change.startsWith("+") ? "text-brand-primary" : "text-black/40")}>{ticker.change}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-end px-2">
              <label className="premium-label">Funding Asset (AED)</label>
              <span className="mono-value text-black">Available: 4.2M</span>
            </div>
            <div className="relative">
              <input 
                type="number"
                value={aedAmount}
                onChange={(e) => setAedAmount(e.target.value)}
                className="w-full bg-slate-100 border-4 border-black rounded-none px-10 py-12 text-7xl font-black font-mono focus:bg-white transition-all placeholder:text-black/10 text-black outline-none"
              />
              <div className="absolute right-10 top-1/2 -translate-y-1/2">
                <span className="text-4xl font-black text-black/10">AED</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-0">
            <div className="h-1 flex-1 bg-black" />
            <div className="p-6 bg-black text-white">
              <RefreshCw className="w-8 h-8" />
            </div>
            <div className="h-1 flex-1 bg-black" />
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-end px-2">
              <label className="premium-label">CCTP Settlement (USDC)</label>
              <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-brand-primary">
                PROVABLY GUARANTEED
              </div>
            </div>
            <div className="relative">
              <div className="w-full bg-black text-white border-4 border-black rounded-none px-10 py-12 text-7xl font-black font-mono tracking-tighter">
                {usdcQuote.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <div className="absolute right-10 top-1/2 -translate-y-1/2">
                <span className="text-4xl font-black text-white/10 italic">USDC</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 divide-x-2 divide-black border-t-2 border-black pt-12">
          <div>
            <p className="premium-label mb-2">StableFX Rate</p>
            <p className="font-mono text-xl font-black text-black">1.00 AED = 0.27248 USDC</p>
          </div>
          <div className="text-right">
            <p className="premium-label mb-2">Protocol Fee</p>
            <p className="font-mono text-xl font-black text-brand-primary">
              {fee.toFixed(3)}% {fee < 0.025 ? "(DISCOUNTED)" : "FIXED"}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => {
          setIsQuoting(true);
          setTimeout(() => {
            setIsQuoting(false);
            notificationService.notify(SettlementEvent.ESCROWED, {
              id: "NX-8824",
              amount: `${usdcQuote.toFixed(2)} USDC`,
              txHash: "0x77d...b12",
              timestamp: new Date().toISOString()
            });
            notificationService.notify(SettlementEvent.FINALIZED, {
              id: "NX-8824",
              amount: `${usdcQuote.toFixed(2)} USDC`,
              txHash: "0x77d...b12",
              timestamp: new Date().toISOString()
            });
          }, 1500);
        }}
        disabled={isQuoting}
        className="w-full mt-20 bg-brand-primary text-white py-10 font-black text-3xl uppercase tracking-[0.4em] hover:bg-black transition-all disabled:opacity-50 flex items-center justify-center gap-8 shadow-none active:translate-y-1"
      >
        {isQuoting ? (
          <div className="w-12 h-12 border-8 border-white/20 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Fingerprint className="w-10 h-10 text-white" />
            AUTHORIZE
          </>
        )}
      </button>

      <div className="mt-12 flex items-center justify-center gap-12 opacity-40">
        {/* Footnotes removed as they are now in the header */}
      </div>
    </div>
  </div>
);
}

function AICommandCenter() {
  const [intent, setIntent] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleExecute = async () => {
    if (!intent) return;
    setIsProcessing(true);
    try {
      await agentOrchestrator.executeAutonomousSettlement(intent);
      setIntent("");
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-12">
      <div className="bg-black text-white p-4 flex items-center justify-center border-x-4 border-black">
        <span className="text-[10px] font-black uppercase tracking-[0.8em]">ArcVantage // Circular Settlement Infrastructure</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-[4px] border-black bg-white shadow-[32px_32px_0_rgba(0,0,0,0.05)]">
        <div className="lg:col-span-8 p-16 space-y-16">
          <div className="flex items-start justify-between">
            <div className="w-20 h-20 bg-black flex items-center justify-center p-4 shadow-[12px_12px_0_rgba(0,122,255,0.1)]">
              <Logo className="text-white" />
            </div>
            <div className="flex gap-10">
              <div className="bg-brand-primary/5 p-4 border-2 border-brand-primary/10">
                <ShieldCheck className="w-8 h-8 text-brand-primary" />
              </div>
              <div className="bg-brand-accent/5 p-4 border-2 border-brand-accent/10">
                <Globe className="w-8 h-8 text-brand-accent" />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="relative">
              <textarea 
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                placeholder="E.G.: REPATRIATE 250K FROM DUBAI TREASURY TO EURC VIA BASE..."
                className="w-full bg-slate-50 border-[3px] border-black p-12 font-black text-2xl uppercase placeholder:text-black/10 outline-none focus:bg-white transition-all min-h-[260px] leading-tight"
              />
              {isProcessing && (
                <div className="absolute inset-0 bg-white/90 backdrop-blur-md flex items-center justify-center">
                  <div className="flex flex-col items-center gap-6">
                    <div className="w-16 h-16 border-[6px] border-brand-primary border-t-transparent rounded-full animate-spin" />
                    <span className="text-[12px] font-black uppercase tracking-[0.3em]">Orchestrating Intent...</span>
                  </div>
                </div>
              )}
            </div>
            
            <button 
              onClick={handleExecute}
              disabled={isProcessing || !intent}
              className="w-full bg-brand-primary text-white py-12 font-black uppercase tracking-[0.6em] text-xl hover:bg-black transition-all flex items-center justify-center gap-8 disabled:opacity-30 group"
            >
              <Zap className="w-10 h-10 group-hover:fill-current" />
              Deploy Autonomous Intent
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 bg-black p-16 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle noise/pattern overlay */}
          <div className="absolute inset-0 pattern-grid opacity-5 pointer-events-none" />
          
          <div className="space-y-12 relative z-10">
            <div className="space-y-6">
              <div className="flex items-center gap-5 text-brand-primary">
                <div className="p-3 bg-brand-primary/10 rounded-full">
                  <ShieldCheck className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter leading-none">Integrity<br />Shield</h3>
              </div>
              <p className="text-[11px] font-bold text-white/50 leading-relaxed uppercase tracking-wide">
                Assets are cryptographically locked in Arc L1 Escrow. Release requires multi-factor agentic verification of real-world fulfillment signatures.
              </p>
            </div>

            <div className="space-y-6 border-t border-white/10 pt-12">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Compliance Ready</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-1.5 bg-brand-accent rounded-full" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">KYB-ZKP Active</span>
              </div>
            </div>
          </div>
          
          <div className="pt-24 relative z-10">
            <Logo className="text-white w-full h-auto opacity-5" />
            <p className="text-[9px] font-black text-white/20 text-center mt-4 tracking-[0.5em] uppercase">Vantedge_Arc_v2_core</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const MOCK_SETTLEMENTS = [
  { id: "NX-8821", type: "Trade Finance", amount: "128,500 USDC", status: "In Escrow", agent: "Verifying BOL", context: "Bill of Lading #99281 uploaded. Port of Jebel Ali confirmation pending for electronics shipment.", txHash: "0x82f5...a92b" },
  { id: "NX-8822", type: "Bulk Remit", amount: "450,000 USDC", status: "Released", agent: "Verified", context: "Regional payroll settlement for 1,200 entities via Circle Gateway Unified Liquidity.", txHash: "0xb12c...093d" },
  { id: "NX-8823", type: "Freelance Payroll", amount: "12,400 USDC", status: "In Escrow", agent: "Awaiting Milestone", context: "Autonomous payroll for 'Design Sprint' milestone. Verification required via GitHub commit proof and Figma delivery checksum.", txHash: "0x55ef...d821" },
];

function AgentActivity() {
  const [activeItems, setActiveItems] = useState(MOCK_SETTLEMENTS);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const simulateVerification = async (id: string, context: string) => {
    setVerifyingId(id);
    const result = await agentService.verifySettlement(context);
    
    setTimeout(() => {
      setActiveItems(prev => prev.map(item => {
        if (item.id === id) {
          if (result.verified) {
            notificationService.notify(SettlementEvent.RELEASED, {
              id,
              amount: item.amount,
              txHash: item.txHash,
              timestamp: new Date().toISOString()
            });
          }
          return {
            ...item,
            status: result.verified ? "Released" : "Flagged",
            agent: result.verified ? "Verified" : "Flagged",
            color: result.verified ? "text-black" : "text-brand-primary"
          };
        }
        return item;
      }));
      setVerifyingId(null);
    }, 1000);
  };

  return (
    <div className="bg-white border-[3px] border-black shadow-[24px_24px_0_rgba(0,0,0,0.05)] h-full flex flex-col">
      <div className="p-12 border-b-[3px] border-black flex items-center justify-between bg-white overflow-hidden relative">
        <div className="flex items-center gap-8 relative z-10">
          <div className="w-20 h-20 bg-black flex items-center justify-center shadow-[8px_8px_0_rgba(0,0,0,0.1)]">
            <Fingerprint className="w-10 h-10 text-white" />
          </div>
          <div>
            <h2 className="text-4xl font-black tracking-tighter uppercase leading-none">Agent Monitor</h2>
            <p className="text-[11px] font-black text-black/40 uppercase tracking-[0.5em] mt-2">Autonomous Integrity Engine</p>
          </div>
        </div>
        <div className="w-5 h-5 bg-brand-primary animate-ping relative z-10" />
        <div className="absolute inset-0 pattern-grid opacity-5" />
      </div>

      <div className="flex-1 p-10 space-y-6">
        {activeItems.map((s, i) => (
          <motion.div 
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.01, x: 4 }}
            whileTap={{ scale: 0.99 }}
            tabIndex={0}
            onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
            className={cn(
              "p-8 border-[3px] border-black/5 hover:border-black transition-all group cursor-pointer relative overflow-hidden bg-white",
              "focus:outline-none focus:ring-4 focus:ring-brand-primary focus:border-black",
              "hover:shadow-[20px_20px_0_rgba(0,0,0,0.05)] hover:z-10",
              verifyingId === s.id && "border-brand-primary bg-slate-50",
              expandedId === s.id && "border-black shadow-xl"
            )}
          >
            {verifyingId === s.id && (
              <motion.div 
                className="absolute inset-x-0 bottom-0 h-2 bg-brand-primary"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5 }}
              />
            )}
            
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-[10px] font-mono text-black/30 font-black mb-1 uppercase tracking-widest">{s.id}</p>
                <h3 className="text-2xl font-black text-black uppercase tracking-tighter">{s.type}</h3>
              </div>
              <div className="text-right">
                <p className="font-black font-mono text-3xl tracking-tighter text-black">{s.amount}</p>
                <div className={cn("px-4 py-1 text-[10px] font-black uppercase mt-2 inline-block border-2 border-black", 
                  s.status === "Released" ? "bg-black text-white" : 
                  s.status === "Flagged" ? "bg-brand-primary text-white" : "text-black")}>
                  {s.status}
                </div>
              </div>
            </div>

            <AnimatePresence>
              {expandedId === s.id ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "circOut" }}
                  className="overflow-hidden"
                >
                  <p className="text-lg text-black leading-tight mb-8 border-l-8 border-brand-primary pl-8 font-black italic uppercase">
                    : "{s.context}"
                  </p>

                  {s.type === "Freelance Payroll" && (
                    <div className="mb-8 space-y-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-black/40">Milestone Verification Progress</p>
                      <div className="grid grid-cols-4 gap-2">
                        <div className="h-2 bg-black" />
                        <div className="h-2 bg-black" />
                        <div className="h-2 bg-black" />
                        <div className="h-2 bg-black/10 animate-pulse" />
                      </div>
                      <div className="flex justify-between text-[8px] font-black uppercase tracking-widest text-black/60">
                        <span>Commit Proof</span>
                        <span>Design QA</span>
                        <span>Client Sig</span>
                        <span>Settlement</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex flex-col sm:flex-row gap-6 mb-8 pt-6 border-t border-black/10">
                    <a 
                      href={`https://explorer.circle.com/tx/${s.txHash}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary hover:text-black transition-colors"
                    >
                      <Globe className="w-4 h-4" />
                      Transaction Details
                    </a>
                    
                    {s.status === "In Escrow" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!verifyingId) simulateVerification(s.id, s.context);
                        }}
                        className="bg-black text-white px-6 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-brand-primary transition-colors"
                      >
                        {verifyingId === s.id ? "Analyzing..." : "Trigger Verification"}
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                <p className="text-sm text-black/60 leading-tight mb-8 line-clamp-2 border-l-4 border-black/10 pl-6 font-bold italic">
                  : "{s.context}"
                </p>
              )}
            </AnimatePresence>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={cn("w-3 h-3 border-2 border-black", s.status === "Released" ? "bg-black" : "bg-brand-primary animate-pulse")} />
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-black">
                  {verifyingId === s.id ? "Analyzing..." : s.agent}
                </span>
              </div>
              <ChevronRight className="w-6 h-6 text-black/10 group-hover:text-black transition-all group-hover:translate-x-2" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-12 mt-auto border-t-2 border-black bg-black text-white">
        <div className="flex items-center gap-6 mb-6">
          <ShieldCheck className="w-8 h-8 text-brand-primary" />
          <h3 className="text-xs font-black uppercase tracking-[0.4em]">Integrity Shield // Active</h3>
        </div>
        <p className="text-[10px] text-white/40 leading-relaxed font-black uppercase tracking-tighter">
          Assets are cryptographically locked in Arc L1 Escrow. Release requires multi-factor agentic verification of real-world fulfillment signatures.
        </p>
      </div>
    </div>
  );
}
