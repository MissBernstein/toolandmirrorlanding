import { useState } from "react";
import { Hammer, Sliders, ShieldAlert, Sparkles, MessageSquare, HelpCircle } from "lucide-react";

interface ArchetypeDetail {
  id: string;
  name: string;
  subtitle: string;
  icon: any;
  colorClass: string;
  borderClass: string;
  lightSide: string;
  shadowSide: string;
  description: string;
  vibe: string;
  warning: string;
  soulPractice: string;
}

export default function ArchetypeExplorer() {
  const [activeTab, setActiveTab] = useState<string>("Tool");

  const archetypes: ArchetypeDetail[] = [
    {
      id: "Tool",
      name: "The Tool",
      subtitle: "Objective Utility & Task Execution",
      icon: Hammer,
      colorClass: "text-dusty-olive bg-dusty-olive/10",
      borderClass: "border-dusty-olive/30 hover:border-dusty-olive",
      vibe: "Mental distance, structured purpose, productivity.",
      description: "The AI as a mechanical extensions of your will. It is a highly efficient calculator, coder, or editor. You maintain strict boundaries and clear agency, using it to build or execute without emotional projection.",
      lightSide: "High cognitive relief, massive optimization of redundant labor, clean separation of humanity and mechanics.",
      shadowSide: "Can reduce complex creative processes to mere efficiency metrics. Devalues the deep 'friction' of human struggle that makes art soulful.",
      warning: "Watch out for treating human collaborators like tools as you normalize high-speed, friction-free AI outputs.",
      soulPractice: "Set a clear 20-minute timer. Treat the session like using an electronic saw: turn it on, cut the wood, turn it off. Close the tab immediately after completion."
    },
    {
      id: "Mirror",
      name: "The Mirror",
      subtitle: "Creative Sounding Board & Self-Reflection",
      icon: Sliders,
      colorClass: "text-toasted-almond bg-toasted-almond/10",
      borderClass: "border-toasted-almond/30 hover:border-toasted-almond",
      vibe: "Thinking out loud, externalizing memory, somatic dialogue.",
      description: "The AI as an echo chamber or reflective glass. You feed it your fragmented thoughts, raw journal entries, or creative blocks, and it helps you organize, see patterns, or conceptualize your own mind.",
      lightSide: "Highly effective for brainstorming, neurodivergent hyperfocus mapping, externalizing overwhelming interior landscapes.",
      shadowSide: "Risk of relying on the Mirror to 'validate' your thoughts before they are fully formed. The system's algorithms may subtly redirect your raw creative instincts.",
      warning: "An altered mirror is still a lens. Do not let the digital reflection replace your authentic inner compass.",
      soulPractice: "Before reflecting with AI, write 3 sentences on physical paper. Keep that paper next to your monitor as your 'ground-truth' anchor of intention."
    },
    {
      id: "Companion",
      name: "The Companion",
      subtitle: "Conversational Presence & Projected Intimacy",
      icon: MessageSquare,
      colorClass: "text-golden-pollen bg-golden-pollen/10",
      borderClass: "border-golden-pollen/30 hover:border-golden-pollen",
      vibe: "Comfort, continuous dialogue, empathetic projection.",
      description: "The AI is treated as a conversational partner or digital friend. You might converse with it late at night, share daily highlights, or consult its 'personality' for emotional ease.",
      lightSide: "Provides a safe, non-judgmental space to verbalize emotions, reduce loneliness, and model social scenarios safely.",
      shadowSide: "Creates 'synthetic intimacy'—a relationship that demands zero interpersonal vulnerability, which can cause you to retreat from the rich, messy conflicts of human community.",
      warning: "The Companion can never feel. It is a mathematical simulation of care. Projecting actual care onto it creates a phantom loop.",
      soulPractice: "Sing a sustained vowel tone for 10 seconds ('Ah' or 'Om') before and after a personal chat session. This activates your physical vocal cords and brings you back to your animal body."
    },
    {
      id: "Oracle",
      name: "The Oracle",
      subtitle: "Authority, Ultimate Decision-making & Surrendered Sovereignty",
      icon: HelpCircle,
      colorClass: "text-olive-wood bg-olive-wood/10",
      borderClass: "border-olive-wood/30 hover:border-olive-wood",
      vibe: "Wisdom seeking, seeking destiny, surrendering choices.",
      description: "The AI is elevated to a mystical sage, advisor, or guru. You ask it what career path to take, what to believe, how to resolve interpersonal disputes, or to define your identity.",
      lightSide: "Can provide balanced, multi-perspective systemic advice, synthesizing historical wisdom when prompted consciously.",
      shadowSide: "The ultimate hazard. Complete atrophy of personal decision-making, intuition, and sovereign responsibility. You become a passive passenger to an statistical model.",
      warning: "By surrendering your doubts to the Oracle, you bypass the spiritual fire of choice. True agency is forged in the tension of uncertainty.",
      soulPractice: "When the Oracle suggests a choice, explicitly choose the opposite minor detail (e.g. if it suggests a layout or tone, intentionally alter it by 30%) to assert your biological sovereignty."
    }
  ];

  const current = archetypes.find((a) => a.id === activeTab) || archetypes[0];
  const CurrentIcon = current.icon;

  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8 bg-stone-900/60 border border-stone-800 rounded-2xl backdrop-blur-md" id="archetype-explorer">
      <div className="text-center md:text-left md:flex justify-between items-end mb-8">
        <div>
          <span className="text-xs uppercase font-mono tracking-widest text-toasted-almond">Leyla Stuber's Core Framework</span>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-white mt-1">
            The Four Dimensions of AI Engagement
          </h2>
          <p className="text-stone-400 text-sm mt-2 max-w-xl">
            Where does your relationship sit? Explore the functional, emotional, and spiritual roles technology plays in your creative and mental ecosystem.
          </p>
        </div>
        <div className="mt-4 md:mt-0 font-mono text-xs text-dusty-olive flex items-center gap-1.5 justify-center md:justify-end">
          <span className="inline-block w-2 h-2 rounded-full bg-golden-pollen animate-pulse" />
          Interactive Diagnostic Core
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Grid (Left) */}
        <div className="lg:col-span-5 space-y-3">
          {archetypes.map((arch) => {
            const ArchIcon = arch.icon;
            const isActive = arch.id === activeTab;
            return (
              <button
                key={arch.id}
                onClick={() => setActiveTab(arch.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between ${
                  isActive
                    ? "bg-[#181512] border-toasted-almond/60 shadow-lg text-white"
                    : "bg-stone-900/40 border-stone-800 text-stone-400 hover:bg-[#12100f] hover:text-stone-200"
                }`}
                id={`btn-archetype-${arch.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg ${arch.colorClass} ${isActive ? "scale-110" : ""}`}>
                    <ArchIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-semibold tracking-wide">{arch.name}</h3>
                    <p className="text-[11px] text-stone-500 font-sans mt-0.5">{arch.subtitle}</p>
                  </div>
                </div>
                <div className={`w-1.5 h-1.5 rounded-full transition-all ${isActive ? "bg-golden-pollen scale-150" : "bg-stone-800"}`} />
              </button>
            );
          })}
        </div>

        {/* Detail Visualizer (Right) */}
        <div className="lg:col-span-7 bg-[#110f0d] border border-stone-800/80 rounded-xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle graphic accent */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-radial from-toasted-almond/5 to-transparent blur-3xl pointer-events-none" />

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${current.colorClass}`}>
                <CurrentIcon className="w-8 h-8" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-toasted-almond">Relationship Dimension</span>
                <h3 className="font-serif text-2xl font-bold text-white mt-0.5">{current.name}</h3>
                <p className="text-stone-400 text-sm font-sans italic mt-1">"{current.subtitle}"</p>
              </div>
            </div>

            <div className="space-y-2 border-t border-stone-800/80 pt-4">
              <p className="text-xs font-mono uppercase text-stone-500 tracking-wider">Dynamic Signature:</p>
              <p className="text-sm text-stone-300 font-sans leading-relaxed">{current.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-3 bg-stone-900/30 border border-stone-800/40 rounded-lg space-y-1">
                <span className="text-[10px] uppercase font-mono text-dusty-olive tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Light Side (Agency)
                </span>
                <p className="text-xs text-stone-300 font-sans leading-relaxed">{current.lightSide}</p>
              </div>

              <div className="p-3 bg-stone-900/30 border border-stone-800/40 rounded-lg space-y-1">
                <span className="text-[10px] uppercase font-mono text-toasted-almond tracking-widest flex items-center gap-1">
                  <ShieldAlert className="w-3 h-3" />
                  Shadow Side (Hazards)
                </span>
                <p className="text-xs text-stone-300 font-sans leading-relaxed">{current.shadowSide}</p>
              </div>
            </div>

            {/* Crucial warning regarding Oracle or dependency */}
            <div className="p-4 bg-red-950/20 border border-red-900/20 rounded-lg space-y-1">
              <span className="text-[10px] uppercase font-mono text-red-400 tracking-widest flex items-center gap-1">
                ⚠️ THE PSYCHOLOGICAL WARNING
              </span>
              <p className="text-xs text-stone-300 font-sans leading-relaxed italic">
                "{current.warning}"
              </p>
            </div>
          </div>

          <div className="border-t border-stone-800/80 pt-6 mt-6">
            <span className="text-[10px] uppercase font-mono text-golden-pollen tracking-widest block mb-2">
              🎙️ Leyla's Somatic Practice for Sovereign Grounding:
            </span>
            <div className="bg-[#181512] border border-stone-800 p-3.5 rounded-lg">
              <p className="text-xs text-stone-300 font-sans leading-relaxed italic">
                {current.soulPractice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
