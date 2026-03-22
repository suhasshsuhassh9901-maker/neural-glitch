import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, ShieldAlert, Activity, Zap, Database, Wifi, Lock } from 'lucide-react';

const GLITCH_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?';

const GlitchText = ({ text, className = "" }: { text: string; className?: string }) => {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        setIsGlitching(true);
        let iterations = 0;
        const glitchInterval = setInterval(() => {
          setDisplayText(prev => 
            prev.split('').map((char, index) => {
              if (index < iterations) return text[index];
              return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
            }).join('')
          );
          iterations += 1/3;
          if (iterations >= text.length) {
            clearInterval(glitchInterval);
            setIsGlitching(false);
            setDisplayText(text);
          }
        }, 30);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className={`${className} ${isGlitching ? 'text-magenta-500' : ''}`} style={{ textShadow: isGlitching ? '2px 0 #00ffff, -2px 0 #ff00ff' : 'none' }}>
      {displayText}
    </span>
  );
};

const TerminalLine = ({ text, delay = 0 }: { text: string; delay?: number; key?: any }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className="flex gap-2 text-xs md:text-sm mb-1"
  >
    <span className="text-magenta-500 font-bold">{">"}</span>
    <span className="text-cyan-400">{text}</span>
  </motion.div>
);

export default function App() {
  const [logs, setLogs] = useState<string[]>([]);
  const [systemStatus, setSystemStatus] = useState('STABLE');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initialLogs = [
      "INITIALIZING NEURAL_LINK...",
      "BYPASSING FIREWALL_v4.2...",
      "ENCRYPTING PACKETS...",
      "SYSTEM_INTEGRITY: 88%",
      "WARNING: UNKNOWN_PROCESS DETECTED",
      "ESTABLISHING SECURE_CHANNEL..."
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < initialLogs.length) {
        setLogs(prev => [...prev, initialLogs[i]]);
        i++;
      } else {
        if (Math.random() > 0.7) {
          const randomLogs = [
            "PACKET_LOSS DETECTED AT NODE_7",
            "MEMORY_LEAK IN SECTOR_G",
            "HEARTBEAT_SIGNAL: NOMINAL",
            "CRITICAL_ERROR: NULL_POINTER_EXCEPTION",
            "RE-ROUTING DATA THROUGH PROXY_X"
          ];
          setLogs(prev => [...prev.slice(-15), randomLogs[Math.floor(Math.random() * randomLogs.length)]]);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="min-h-screen bg-black text-cyan-400 flex flex-col p-4 md:p-8 relative overflow-hidden selection:bg-magenta-500 selection:text-white">
      {/* CRT Effects */}
      <div className="crt-overlay" />
      <div className="scanline" />

      {/* Header */}
      <header className="border-b border-cyan-900 pb-4 mb-8 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border-2 border-magenta-500 flex items-center justify-center animate-pulse">
            <Cpu className="text-magenta-500" size={32} />
          </div>
          <div>
            <h1 className="text-2xl md:text-4xl font-pixel tracking-tighter">
              <GlitchText text="NEURAL_GLITCH_v0.1" />
            </h1>
            <p className="text-[10px] text-magenta-500 uppercase tracking-widest">System Status: {systemStatus}</p>
          </div>
        </div>
        <div className="hidden md:flex gap-6 text-[10px] uppercase tracking-tighter">
          <div className="flex flex-col items-end">
            <span className="text-cyan-700">Uptime</span>
            <span>00:14:55:02</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-cyan-700">Location</span>
            <span>SECTOR_7G</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10">
        
        {/* Left Panel: Terminal */}
        <section className="md:col-span-8 border border-cyan-900 bg-black/50 backdrop-blur-sm p-4 flex flex-col h-[400px] md:h-auto overflow-hidden">
          <div className="flex items-center gap-2 mb-4 border-b border-cyan-900/50 pb-2">
            <Terminal size={16} className="text-magenta-500" />
            <span className="text-xs uppercase tracking-widest font-bold">System_Logs</span>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto font-mono custom-scrollbar">
            {logs.map((log, idx) => (
              <TerminalLine key={idx} text={log} />
            ))}
            <motion.div 
              animate={{ opacity: [0, 1] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-2 h-4 bg-cyan-400 inline-block ml-2"
            />
          </div>
        </section>

        {/* Right Panel: Stats & Controls */}
        <section className="md:col-span-4 flex flex-col gap-6">
          
          {/* Status Card */}
          <div className="border border-magenta-900 bg-magenta-950/10 p-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-1">
              <ShieldAlert size={12} className="text-magenta-500 animate-bounce" />
            </div>
            <h3 className="text-xs uppercase mb-4 text-magenta-500 font-bold tracking-widest flex items-center gap-2">
              <Activity size={14} /> Vital_Signs
            </h3>
            <div className="space-y-4">
              {[
                { label: 'CPU_LOAD', value: 74, color: 'bg-cyan-500' },
                { label: 'MEM_SYNC', value: 42, color: 'bg-magenta-500' },
                { label: 'NET_FLUX', value: 91, color: 'bg-cyan-500' }
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span>{stat.label}</span>
                    <span>{stat.value}%</span>
                  </div>
                  <div className="h-1 bg-cyan-900/30 w-full">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stat.value}%` }}
                      className={`h-full ${stat.color} shadow-[0_0_10px_rgba(0,255,255,0.5)]`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Zap, label: 'OVERLOAD' },
              { icon: Database, label: 'PURGE' },
              { icon: Wifi, label: 'BROADCAST' },
              { icon: Lock, label: 'ENCRYPT' }
            ].map((action) => (
              <button 
                key={action.label}
                className="border border-cyan-900 p-4 flex flex-col items-center justify-center gap-2 hover:bg-cyan-500 hover:text-black transition-all duration-75 active:scale-95 group"
              >
                <action.icon size={20} className="group-hover:animate-spin" />
                <span className="text-[10px] font-bold tracking-widest">{action.label}</span>
              </button>
            ))}
          </div>

          {/* Visualizer */}
          <div className="flex-1 border border-cyan-900 p-4 flex items-end gap-1 h-32">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: [`${Math.random() * 100}%`, `${Math.random() * 100}%`, `${Math.random() * 100}%`] }}
                transition={{ repeat: Infinity, duration: 1, delay: i * 0.05 }}
                className="flex-1 bg-cyan-400/20 border-t-2 border-cyan-400"
              />
            ))}
          </div>

        </section>
      </main>

      {/* Footer */}
      <footer className="mt-8 pt-4 border-t border-cyan-900 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
        <div className="text-[10px] text-cyan-700 uppercase tracking-widest">
          © 2026 NEURAL_CORP // ALL_RIGHTS_RESERVED
        </div>
        <div className="flex gap-4">
          <div className="h-2 w-2 bg-cyan-400 rounded-full animate-ping" />
          <div className="h-2 w-2 bg-magenta-500 rounded-full animate-ping delay-100" />
          <div className="h-2 w-2 bg-cyan-400 rounded-full animate-ping delay-200" />
        </div>
        <div className="text-[10px] font-mono">
          CONNECTION: <span className="text-magenta-500">UNSTABLE</span>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 255, 0.2);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 0, 255, 0.5);
        }
      `}} />
    </div>
  );
}
