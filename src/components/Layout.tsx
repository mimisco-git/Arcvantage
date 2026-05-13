import React from "react";
import { motion } from "motion/react";
import { Logo } from "./Logo";
import { LayoutGrid, Users, Settings, Bell, Search, LogOut } from "lucide-react";

export function Layout({ 
  children, 
  activeTab, 
  onTabChange 
}: { 
  children: React.ReactNode, 
  activeTab: string, 
  onTabChange: (tab: string) => void 
}) {
  return (
    <div className="min-h-screen bg-swiss-bg flex font-sans selection:bg-brand-primary/30">
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 border-r-2 border-black flex flex-col items-center lg:items-stretch h-screen sticky top-0 bg-white z-50">
        <div className="p-8 border-b-2 border-black">
          <div className="w-12 h-12 bg-black flex items-center justify-center p-2">
            <Logo className="text-white" />
          </div>
          <p className="hidden lg:block mt-6 text-[10px] font-black uppercase tracking-[0.3em] text-black">
            ArcVantage
          </p>
        </div>

        <nav className="flex-1 space-y-0">
          {[
            { icon: LayoutGrid, label: "Terminal" },
            { icon: Users, label: "Registry" },
            { icon: Bell, label: "Signals" },
            { icon: Settings, label: "Config" },
          ].map((item) => (
            <button 
              key={item.label}
              onClick={() => onTabChange(item.label)}
              className={`w-full flex items-center gap-4 p-8 border-b border-black/10 transition-all group ${
                activeTab === item.label 
                  ? "bg-black text-white" 
                  : "text-black hover:bg-black hover:text-white"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="hidden lg:block font-black text-xs uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t-2 border-black mt-auto">
          <button className="w-full flex items-center justify-center lg:justify-start gap-3 p-4 bg-brand-primary text-white font-black uppercase text-[10px] tracking-widest hover:brightness-110 transition-all">
            <LogOut className="w-4 h-4" />
            <span className="hidden lg:block">Disconnect</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto overflow-x-hidden">
        {/* Top Header */}
        <header className="h-20 border-b-2 border-black flex items-center justify-between px-8 sticky top-0 bg-white z-40">
          <div className="flex items-center gap-4 bg-slate-100 border-2 border-black px-4 py-2 w-full max-w-md group focus-within:bg-white transition-colors">
            <Search className="w-4 h-4 text-black" />
            <input 
              type="text" 
              placeholder="SEARCH PROTOCOL..." 
              className="bg-transparent border-none outline-none text-xs font-black uppercase tracking-widest w-full text-black placeholder:text-black/30"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs font-black uppercase tracking-widest">ArcVantage Corp</p>
                <p className="text-[10px] font-mono font-bold text-brand-primary uppercase">Institutional</p>
              </div>
              <div className="w-10 h-10 border-2 border-black bg-black overflow-hidden">
                <img src="https://api.dicebear.com/7.x/shapes/svg?seed=ArcVantage" alt="Avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* Viewport content */}
        <div className="p-12 max-w-7xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-auto p-12 border-t-2 border-black bg-black text-white text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.4em]">
            ArcVantage // Circular Settlement Infrastructure
          </p>
        </footer>
      </main>
    </div>
  );
}
