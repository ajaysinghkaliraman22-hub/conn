"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Home() {
  const [display, setDisplay] = useState("0");
  const [showPinPad, setShowPinPad] = useState(false);
  const [pin, setPin] = useState("");
  const [errorShake, setErrorShake] = useState(false);
  
  const pressTimer = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  const handlePointerDown = () => {
    pressTimer.current = setTimeout(() => {
      setShowPinPad(true);
    }, 5000); // 5 seconds
  };

  const handlePointerUp = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  const handleCalcClick = (val: string) => {
    if (display === "0" && val !== ".") {
      setDisplay(val);
    } else {
      setDisplay(display + val);
    }
  };

  const handleCalculate = () => {
    try {
      // Simple safe evaluation
      // eslint-disable-next-line no-new-func
      const res = new Function("return " + display.replace(/X/g, '*'))();
      setDisplay(String(res));
    } catch {
      setDisplay("Error");
    }
  };

  const handleClear = () => {
    setDisplay("0");
  };

  // PIN pad logic
  const handlePinClick = (num: string) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) {
        if (newPin === "1234") {
          // Success
          router.push("/hub");
        } else {
          // Failure
          setErrorShake(true);
          setTimeout(() => {
            setErrorShake(false);
            setPin("");
          }, 400);
        }
      }
    }
  };

  return (
    <main className="flex flex-col items-center justify-end bg-black text-white p-4 pb-8 max-w-md mx-auto relative h-full w-full">
      {/* Secret Trigger Area */}
      <div 
        className="absolute top-10 left-0 right-0 flex justify-center text-zinc-800 hover:text-zinc-700 text-sm font-bold tracking-[0.4em] uppercase select-none cursor-pointer p-6"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        title="Scientia"
      >
        <span>Scientia</span>
      </div>

      <div className="w-full text-right mb-6 px-4">
        <div className="text-6xl font-light tracking-tight truncate overflow-hidden">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-3 w-full">
        {/* Buttons */}
        <CalcBtn onClick={handleClear} className="bg-gray-400 text-black">AC</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('-')} className="bg-gray-400 text-black">+/-</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('/100')} className="bg-gray-400 text-black">%</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('/')} className="bg-amber-500 text-white">/</CalcBtn>

        <CalcBtn onClick={() => handleCalcClick('7')} className="bg-zinc-800">7</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('8')} className="bg-zinc-800">8</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('9')} className="bg-zinc-800">9</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('*')} className="bg-amber-500 text-white">X</CalcBtn>

        <CalcBtn onClick={() => handleCalcClick('4')} className="bg-zinc-800">4</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('5')} className="bg-zinc-800">5</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('6')} className="bg-zinc-800">6</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('-')} className="bg-amber-500 text-white">-</CalcBtn>

        <CalcBtn onClick={() => handleCalcClick('1')} className="bg-zinc-800">1</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('2')} className="bg-zinc-800">2</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('3')} className="bg-zinc-800">3</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('+')} className="bg-amber-500 text-white">+</CalcBtn>

        <CalcBtn onClick={() => handleCalcClick('0')} className="bg-zinc-800 col-span-2 aspect-auto h-full rounded-full flex justify-start items-center pl-8">0</CalcBtn>
        <CalcBtn onClick={() => handleCalcClick('.')} className="bg-zinc-800">.</CalcBtn>
        <CalcBtn onClick={handleCalculate} className="bg-amber-500 text-white">=</CalcBtn>
      </div>

      {showPinPad && (
        <div className="absolute inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-6 backdrop-blur-xl transition-all duration-300">
          <div className="text-xl mb-12 flex flex-col items-center">
            <span className="text-gray-400 mb-8 text-sm uppercase tracking-widest font-medium">Enter Passcode</span>
            <div className={cn("flex gap-6", errorShake && "animate-[shake_0.4s_ease-in-out]")}>
              {[0, 1, 2, 3].map((i) => (
                <div 
                  key={i} 
                  className={cn("w-3.5 h-3.5 rounded-full border border-white transition-all duration-200", 
                    pin.length > i ? "bg-white scale-110" : "bg-transparent scale-100"
                  )}
                />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-x-8 gap-y-6 w-full max-w-[280px]">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(n => (
              <PinBtn key={n} onClick={() => handlePinClick(n)}>{n}</PinBtn>
            ))}
            <div />
            <PinBtn onClick={() => handlePinClick('0')}>0</PinBtn>
            <div className="flex items-center justify-center cursor-pointer active:opacity-50" onClick={() => setPin(p => p.slice(0, -1))}>
              <span className="text-white font-medium text-lg tracking-wide">Delete</span>
            </div>
          </div>
          <button 
            onClick={() => { setShowPinPad(false); setPin(""); }}
            className="absolute bottom-12 text-gray-500 font-medium hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      )}
    </main>
  );
}

function CalcBtn({ children, className, onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "aspect-square rounded-full flex items-center justify-center text-3xl font-normal transition-opacity active:opacity-60 touch-manipulation user-select-none",
        className
      )}
    >
      {children}
    </button>
  );
}

function PinBtn({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="aspect-square w-20 h-20 mx-auto rounded-full bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-600 flex items-center justify-center text-3xl font-light text-white transition-colors"
    >
      {children}
    </button>
  );
}
