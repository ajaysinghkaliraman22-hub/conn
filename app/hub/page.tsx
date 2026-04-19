"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type Match = {
  id: string;
  nickname: string;
  location: string;
  status: "Available" | "Seeking Support";
  distanceMeters: number;
};

const MOCK_MATCHES: Match[] = [
  { id: "1", nickname: "Ghost", location: "Library - 2nd Floor", status: "Available", distanceMeters: 50 },
  { id: "2", nickname: "Shadow", location: "Block C - Lab 302", status: "Available", distanceMeters: 120 },
  { id: "3", nickname: "Neon", location: "Student Center", status: "Seeking Support", distanceMeters: 300 },
];

export default function Hub() {
  const router = useRouter();
  const [status, setStatus] = useState<"Offline" | "Available" | "Seeking Support">("Offline");
  const [location, setLocation] = useState("");
  const [matches, setMatches] = useState<Match[]>([]);

  const handlePanic = () => {
    // Immediate redirect to facade
    router.replace("/");
  };

  const findMatches = () => {
    if (!location.trim()) {
      alert("Please enter your current location first.");
      return;
    }
    // Return mock users who have the opposite status of the current user
    const validMatches = MOCK_MATCHES.filter(m => 
      status === "Seeking Support" ? m.status === "Available" : m.status === "Seeking Support"
    );
    setMatches(validMatches);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-emerald-50 relative pb-20">
      {/* Navbar */}
      <header className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">Campus<span className="text-emerald-500">Connect</span></h1>
          <p className="text-xs text-zinc-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Secure Connection
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs px-2 py-1 bg-zinc-800 rounded font-medium text-emerald-400 border border-emerald-900/30">0 Credits</div>
          <div className="w-8 h-8 rounded-full bg-emerald-900/50 flex items-center justify-center font-bold text-sm border border-emerald-500/20 text-emerald-300">Mo</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 max-w-md mx-auto space-y-8 mt-4">
        {/* Status Toggle Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-xl">
          <h2 className="text-xs font-semibold text-zinc-500 mb-4 uppercase tracking-wider">My Status</h2>
          
          <div className="grid grid-cols-2 gap-3 mb-6">
            <StatusBtn 
              active={status === "Available"} 
              onClick={() => { setStatus("Available"); setMatches([]); }}
              className="active:bg-emerald-600/20 active:border-emerald-500/50"
            >
              I am Available
            </StatusBtn>
            <StatusBtn 
              active={status === "Seeking Support"} 
              onClick={() => { setStatus("Seeking Support"); setMatches([]); }}
              className="active:bg-amber-600/20 active:border-amber-500/50"
            >
              Need a Buddy
            </StatusBtn>
          </div>

          {status !== "Offline" && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <div>
                <label className="text-xs text-zinc-500 mb-1.5 block font-medium">Current Location</label>
                <input 
                  type="text"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder="e.g., Library 2nd Floor, Block A..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3.5 px-4 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors"
                />
              </div>
              
              <button 
                onClick={findMatches}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center justify-center gap-2 py-3.5 rounded-xl shadow-[0_0_20px_rgba(52,211,153,0.15)] transition-all active:scale-[0.98]"
              >
                Scan for Matches
              </button>
            </div>
          )}
        </div>

        {/* Matches View */}
        {matches.length > 0 && (
          <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3">Potential Buddies Nearby</h2>
            {matches.map(m => (
              <div key={m.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-zinc-950 flex items-center justify-center border border-zinc-800 font-bold text-lg text-emerald-400">
                    {m.nickname[0]}
                  </div>
                  <div>
                    <div className="font-medium text-sm flex items-center gap-2 text-zinc-200">
                      {m.nickname}
                      <span className="text-[9px] uppercase tracking-wider font-bold bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded-sm">{m.status}</span>
                    </div>
                    <div className="text-xs text-zinc-500 mt-1.5 flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-amber-500"></span>
                      {m.location} • <span className="text-zinc-600">{m.distanceMeters}m away</span>
                    </div>
                  </div>
                </div>
                <button className="bg-zinc-800 hover:bg-zinc-700 text-emerald-400 text-xs px-3 py-2 rounded-lg font-semibold transition-colors border border-zinc-700 active:bg-zinc-600">
                  Connect
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Panic Button */}
      <button
        onClick={handlePanic}
        className="fixed bottom-6 right-6 w-14 h-14 bg-red-600/90 hover:bg-red-500 text-white rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(220,38,38,0.4)] backdrop-blur-sm transition-transform active:scale-90 z-50 font-bold text-xs tracking-widest border-2 border-red-500/50"
        title="Panic - Quick Exit"
      >
        EXIT
      </button>
    </div>
  );
}

function StatusBtn({ children, active, onClick, className }: { children: React.ReactNode, active: boolean, onClick: () => void, className?: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "py-3.5 px-2 text-sm font-medium rounded-xl border transition-all duration-300 text-center flex flex-col items-center justify-center gap-1.5",
        active 
          ? "bg-zinc-800 border-emerald-500/40 text-emerald-400 shadow-[inset_0_0_20px_rgba(52,211,153,0.05)]" 
          : "bg-zinc-950 border-zinc-800/80 text-zinc-500 hover:text-zinc-400 hover:bg-zinc-900 hover:border-zinc-700",
        className
      )}
    >
      <div className={cn("w-2 h-2 rounded-full", active ? "bg-emerald-500 shadow-[0_0_10px_rgba(52,211,153,0.5)]" : "bg-zinc-700")} />
      {children}
    </button>
  );
}
