import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import { Layout } from "./components/Layout";
import { LandingPage } from "./components/LandingPage";
import { Toaster } from "sonner";
import { notificationService } from "./services/notificationService";

export default function App() {
  const [activeTab, setActiveTab] = useState("Terminal");
  const [isLaunched, setIsLaunched] = useState(false);

  useEffect(() => {
    if (isLaunched) {
      // Simulate an incoming push event from the TransactionMonitor 10 seconds in
      const timer = setTimeout(() => {
        notificationService.simulatePush();
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [isLaunched]);

  const renderContent = () => {
    switch (activeTab) {
      case "Terminal":
        return <Dashboard />;
      case "Registry":
        return <InstitutionalRegistry />;
      case "Signals":
        return <SignalsMonitor />;
      case "Config":
        return <SystemConfig />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLaunched) {
    return <LandingPage onLaunch={() => setIsLaunched(true)} />;
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <Toaster 
        position="top-right" 
        expand={true} 
        visibleToasts={5}
        toastOptions={{
          style: { background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }
        }}
      />
      {renderContent()}
    </Layout>
  );
}

function InstitutionalRegistry() {
  return (
    <div className="py-12 space-y-12 animate-in duration-500 fade-in slide-in-from-right-4">
      <div className="flex justify-between items-end border-b-4 border-black pb-8">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-4 h-4 bg-brand-primary" />
            <span className="premium-label tracking-[0.5em]">Entity Registry // v4.2</span>
          </div>
          <h1 className="text-8xl font-black uppercase tracking-tighter">REGISTRY</h1>
        </div>
        <div className="text-right hidden md:block">
          <p className="premium-label mb-2">Authenticated Nodes</p>
          <div className="flex -space-x-2">
            {[1,2,3,4,5].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {[
          { name: "Al Maryah Bank", type: "Tier 1 Settlement", status: "Active", risk: "Neutral" },
          { name: "First Abu Dhabi Bank", type: "Regional Liquidity Provider", status: "Active", risk: "Neutral" },
          { name: "Binance UAE", type: "VASP Gateway", status: "Verified", risk: "Neutral" },
          { name: "Kraken MENA", type: "VASP Gateway", status: "Maintenance", risk: "Alert" },
          { name: "Circle Institutional", type: "Primary Issuer", status: "Active", risk: "Safe" },
        ].map(node => (
          <div key={node.name} className="swiss-panel p-8 hover:bg-black hover:text-white transition-all group">
            <div className="flex justify-between items-start mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest opacity-40 group-hover:text-white/40">{node.type}</span>
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <h3 className="text-2xl font-black uppercase mb-2">{node.name}</h3>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 group-hover:text-white/60">Status: {node.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SignalsMonitor() {
  return (
    <div className="py-12 space-y-12 animate-in duration-500 fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between border-b-4 border-black pb-8">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-4 h-4 bg-brand-accent animate-pulse" />
            <span className="premium-label tracking-[0.5em]">Real-time Protocol Monitoring</span>
          </div>
          <h1 className="text-8xl font-black uppercase tracking-tighter">SIGNALS</h1>
        </div>
      </div>

      <div className="swiss-panel p-0 overflow-hidden">
        <div className="bg-black text-white p-6 font-mono text-[10px] font-black uppercase tracking-widest flex justify-between">
          <span>Live Signal Propagation</span>
          <span className="animate-pulse">Monitoring Port 8080...</span>
        </div>
        <div className="divide-y-2 divide-black">
          {[
            { t: "14:24:02", msg: "CCTP_BURN_EVENT recorded on Ethereum L1", src: "Circle_Bridge_Relayer" },
            { t: "14:24:08", msg: "MINT_COMPLETED on Arc L1 (842ms delay)", src: "Arc_Sequencer_02" },
            { t: "14:25:01", msg: "THRESHOLD_SIGNATURE_VERIFIED for settlement NX-8822", src: "MPC_Vault_Cluster" },
            { t: "14:25:22", msg: "LIQUIDITY_REBALANCED: 450K USDC Ethereum -> Arc", src: "Unified_Balance_Controller" },
          ].map((sig, i) => (
            <div key={i} className="p-8 flex gap-12 hover:bg-slate-50 transition-colors">
              <span className="font-mono text-sm font-black text-black/30 shrink-0">{sig.t}</span>
              <div className="flex-1">
                <p className="text-xl font-bold uppercase mb-1">{sig.msg}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-primary">{sig.src}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SystemConfig() {
  return (
    <div className="py-12 space-y-12 animate-in duration-500 fade-in slide-in-from-right-4">
      <div className="border-b-4 border-black pb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-4 h-4 bg-black" />
          <span className="premium-label tracking-[0.5em]">System Architecture & Infrastructure</span>
        </div>
        <h1 className="text-8xl font-black uppercase tracking-tighter">CONFIG</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <h3 className="text-3xl font-black uppercase border-b-2 border-black pb-4">MPC Vault Status</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-8 border-2 border-black">
              <p className="premium-label mb-2">Threshold</p>
              <p className="text-4xl font-black">2 of 3</p>
            </div>
            <div className="p-8 border-2 border-black">
              <p className="premium-label mb-2">Rotation</p>
              <p className="text-4xl font-black">7D</p>
            </div>
          </div>
        </div>
        <div className="space-y-8">
          <h3 className="text-3xl font-black uppercase border-b-2 border-black pb-4">Compliance Hooks</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-6 bg-slate-100 border-2 border-black">
              <span className="font-bold uppercase">VARC_AML_SANCTIONS</span>
              <div className="w-4 h-4 bg-green-500 rounded-full" />
            </div>
            <div className="flex justify-between items-center p-6 bg-slate-100 border-2 border-black">
              <span className="font-bold uppercase">REGION_SPECIFIC_AED_CAPS</span>
              <div className="w-12 h-6 bg-black flex items-center px-1">
                <div className="w-4 h-4 bg-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
