import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Square, Volume2, Info, Wind } from "lucide-react";

type BreathPhase = "Inhale" | "Hold" | "Vocalize" | "Rest";

export default function SomaticGrounding() {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [phase, setPhase] = useState<BreathPhase>("Rest");
  const [timer, setTimer] = useState<number>(4);
  const [cycles, setCycles] = useState<number>(0);

  useEffect(() => {
    let interval: any = null;

    if (isActive) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            // Transition to next phase
            if (phase === "Rest") {
              setPhase("Inhale");
              return 4; // 4s inhale
            } else if (phase === "Inhale") {
              setPhase("Hold");
              return 4; // 4s hold
            } else if (phase === "Hold") {
              setPhase("Vocalize");
              return 6; // 6s vocalizing exhale
            } else {
              setPhase("Rest");
              setCycles((c) => c + 1);
              return 3; // 3s rest empty
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setPhase("Rest");
      setTimer(4);
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, phase]);

  const startPractice = () => {
    setIsActive(true);
    setPhase("Inhale");
    setTimer(4);
    setCycles(0);
  };

  const stopPractice = () => {
    setIsActive(false);
    setPhase("Rest");
    setTimer(4);
  };

  const getPhaseColor = () => {
    switch (phase) {
      case "Inhale":
        return "bg-toasted-almond border-toasted-almond shadow-[0_0_40px_rgba(208,140,96,0.3)]";
      case "Hold":
        return "bg-golden-pollen border-golden-pollen shadow-[0_0_45px_rgba(255,203,105,0.4)]";
      case "Vocalize":
        return "bg-olive-wood border-olive-wood shadow-[0_0_40px_rgba(130,95,69,0.3)]";
      default:
        return "bg-dusty-olive/20 border-dusty-olive/40 shadow-none";
    }
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case "Inhale":
        return "Inhale deep organic breath, letting your belly expand naturally.";
      case "Hold":
        return "Suspend the breath lightly, feeling the warmth of life inside.";
      case "Vocalize":
        return "Exhale slowly with a sustained vocal 'Ahhhhh' tone. Let your body vibrate.";
      default:
        return "Be completely empty. Rest at your natural biological baseline.";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8 bg-stone-900/40 border border-stone-800/80 rounded-2xl backdrop-blur-md text-center space-y-8" id="somatic-grounding">
      <div className="max-w-xl mx-auto space-y-2">
        <span className="text-xs uppercase tracking-wider text-toasted-almond sans-tech font-semibold">Somatic Sovereignty Portal</span>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-white serif-display">
          The Vocal Breathing Circle
        </h2>
        <p className="text-stone-300 text-sm font-serif">
          "Before you surrender your attention to digital networks, anchor yourself in your physical body and sovereign voice." — Leyla Stuber
        </p>
      </div>

      {/* Main Breathing Stage */}
      <div className="relative h-72 flex items-center justify-center">
        {/* Pulsing decorative background */}
        <div className="absolute w-64 h-64 rounded-full border border-stone-800 soft-pulse-bg pointer-events-none" />

        {/* Breathing Orb */}
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            className={`w-44 h-44 rounded-full border flex flex-col items-center justify-center text-white transition-colors duration-1000 ease-in-out ${getPhaseColor()}`}
            animate={{
              scale: phase === "Inhale" ? 1.3 : phase === "Hold" ? 1.35 : phase === "Vocalize" ? 0.95 : 0.85,
            }}
            transition={{
              duration: timer,
              ease: "easeInOut",
            }}
          >
            <div className="text-center space-y-1 select-none px-4">
              <span className="text-[10px] uppercase font-mono tracking-widest text-white/70 block">
                {isActive ? phase : "Somatic"}
              </span>
              <span className="font-serif text-3xl font-bold tracking-tight block">
                {isActive ? `${timer}s` : "Ready"}
              </span>
              {isActive && (
                <span className="text-[9px] uppercase font-mono text-white/50 block">
                  Cycle {cycles + 1}
                </span>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Floating wave decorations during Exhale/Vocalize */}
        {isActive && phase === "Vocalize" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute w-52 h-52 rounded-full border-2 border-olive-wood/30"
                initial={{ scale: 0.9, opacity: 0.8 }}
                animate={{ scale: 2.0, opacity: 0 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.6,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Instructions & Controls */}
      <div className="space-y-6">
        <div className="h-12 flex items-center justify-center px-4 max-w-lg mx-auto">
          <p className="text-sm font-sans text-stone-300 italic transition-all duration-500">
            {isActive ? getPhaseInstruction() : "Press Begin to start the somatic grounding flow."}
          </p>
        </div>

        {/* Control Buttons */}
        <div className="flex justify-center gap-4">
          {!isActive ? (
            <button
              onClick={startPractice}
              className="px-6 py-2.5 rounded-full bg-toasted-almond hover:bg-toasted-almond/90 text-white font-mono text-sm tracking-widest flex items-center gap-2 transition-all shadow-lg shadow-toasted-almond/20 hover:scale-105 active:scale-95"
              id="btn-start-grounding"
            >
              <Play className="w-4 h-4 fill-white text-white" />
              BEGIN PRACTICE
            </button>
          ) : (
            <button
              onClick={stopPractice}
              className="px-6 py-2.5 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 font-mono text-sm tracking-widest flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
              id="btn-stop-grounding"
            >
              <Square className="w-4 h-4 fill-stone-300 text-stone-300" />
              PAUSE & RESET
            </button>
          )}
        </div>

        {/* Core details footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left border-t border-stone-800/80 pt-6 max-w-3xl mx-auto">
          <div className="flex items-start gap-3 p-3 bg-[#110f0d] rounded-lg border border-stone-800/40">
            <Volume2 className="w-5 h-5 text-golden-pollen shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif text-xs font-semibold text-white tracking-wide">Vocal Co-Resonation</h4>
              <p className="text-[11px] text-stone-500 font-sans leading-relaxed mt-0.5">
                Vocalizing physical sound vibrations (like hums or vowels) triggers the vagus nerve, calming down the amygdala instantly.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-[#110f0d] rounded-lg border border-stone-800/40">
            <Wind className="w-5 h-5 text-dusty-olive shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif text-xs font-semibold text-white tracking-wide">Box-Breath Derivative</h4>
              <p className="text-[11px] text-stone-500 font-sans leading-relaxed mt-0.5">
                A structured 4-4-6-3 cycle slows your heartbeat, bringing your awareness back from abstract code to animal biology.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-[#110f0d] rounded-lg border border-stone-800/40">
            <Info className="w-5 h-5 text-toasted-almond shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif text-xs font-semibold text-white tracking-wide">Leyla's Shamanic Root</h4>
              <p className="text-[11px] text-stone-500 font-sans leading-relaxed mt-0.5">
                Connecting breath, vocal vibration, and silent rest honors the three realms of consciousness before embarking on cyberspace.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
