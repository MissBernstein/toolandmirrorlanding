import { useState, useEffect } from "react";
import ThreeDBook from "./components/ThreeDBook";
import ArchetypeExplorer from "./components/ArchetypeExplorer";
import SomaticGrounding from "./components/SomaticGrounding";
import ReflectionEngine from "./components/ReflectionEngine";
import AuthorSection from "./components/AuthorSection";
import PreOrderForm from "./components/PreOrderForm";
import { Sparkles, Compass, ShieldAlert, Eye, VolumeX, Volume2, BookMarked, BrainCircuit, Mic } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [ambientAudio, setAmbientAudio] = useState<boolean>(false);
  const [humActive, setHumActive] = useState<boolean>(false);

  // Smooth scroll helper
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  // Observe active section on scroll
  useEffect(() => {
    const sections = ["hero", "archetypes", "grounding", "mirror", "author", "circle"];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Simple simulated soundscape loop using Web Audio API for immersive feeling
  useEffect(() => {
    let audioCtx: AudioContext | null = null;
    let osc: OscillatorNode | null = null;
    let gainNode: GainNode | null = null;

    if (ambientAudio) {
      try {
        // Create low hum mimicking organic vocal resonant hum (90Hz)
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        osc = audioCtx.createOscillator();
        gainNode = audioCtx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(90, audioCtx.currentTime); // Deep hum

        // Gentle volume
        gainNode.gain.setValueAtTime(0.02, audioCtx.currentTime);

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.start();
        setHumActive(true);
      } catch (e) {
        console.error("Failed to start soundscape", e);
      }
    } else {
      setHumActive(false);
    }

    return () => {
      if (osc) {
        try {
          osc.stop();
        } catch (e) {}
      }
      if (audioCtx) {
        try {
          audioCtx.close();
        } catch (e) {}
      }
    };
  }, [ambientAudio]);

  return (
    <div className="min-h-screen bg-[#2a2c24] text-[#e6e2da] relative selection:bg-toasted-almond selection:text-white" id="app-root">
      {/* Tactile organic grain overlay */}
      <div className="grain"></div>

      {/* Background radial gradient glow elements (earthy & futuristic blend) */}
      <div className="absolute top-[5%] left-[10%] w-[35rem] h-[35rem] rounded-full bg-radial from-olive-wood/15 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute top-[25%] right-[5%] w-[40rem] h-[40rem] rounded-full bg-radial from-dusty-olive/10 to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute top-[55%] left-[2%] w-[45rem] h-[45rem] rounded-full bg-radial from-toasted-almond/10 to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute top-[80%] right-[15%] w-[38rem] h-[38rem] rounded-full bg-radial from-golden-pollen/5 to-transparent blur-[120px] pointer-events-none" />

      {/* Persistent Immersive Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#2a2c24]/90 border-b border-stone-800/80 backdrop-blur-md transition-all py-3.5 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo brand */}
          <button 
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-2 cursor-pointer font-serif text-lg font-medium tracking-wide text-white"
            id="nav-logo"
          >
            <span className="text-xl">🪞</span>
            <span className="hover:text-golden-pollen transition-colors serif-display text-xl">Between Tool & Mirror</span>
          </button>

          {/* Nav items */}
          <div className="hidden md:flex items-center gap-6 text-[10px] sans-tech text-stone-300">
            {[
              { id: "archetypes", label: "4 ARCHETYPES" },
              { id: "grounding", label: "SOMATIC PORTAL" },
              { id: "mirror", label: "REFLECTIVE MIRROR" },
              { id: "author", label: "LEYLA STUBER" },
              { id: "circle", label: "NEWSLETTER CIRCLE" }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`hover:text-white transition-colors cursor-pointer relative py-1 tracking-widest ${
                  activeSection === item.id ? "text-golden-pollen font-bold" : ""
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-golden-pollen" />
                )}
              </button>
            ))}
          </div>

          {/* Interactive Soundscape Switch (Somatic Resonance) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setAmbientAudio(!ambientAudio)}
              className={`p-2 rounded-full border transition-all text-stone-300 hover:text-white flex items-center justify-center cursor-pointer ${
                ambientAudio 
                  ? "bg-toasted-almond/20 border-toasted-almond text-golden-pollen shadow-[0_0_10px_rgba(255,203,105,0.2)]" 
                  : "bg-stone-900/40 border-stone-800/60"
              }`}
              title={ambientAudio ? "Mute organic humming loop" : "Activate organic voice-resonance hum (90Hz)"}
              aria-label="Toggle ambient sound"
              id="btn-soundscape-toggle"
            >
              {ambientAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
            <span className="hidden sm:inline text-[9px] sans-tech text-stone-400">
              {humActive ? "Hum On" : "Silence"}
            </span>

            <button
              onClick={() => scrollTo("mirror")}
              className="px-4 py-1.5 rounded-full bg-stone-900/60 hover:bg-stone-800/80 border border-toasted-almond/40 hover:border-toasted-almond text-golden-pollen text-[10px] tracking-widest sans-tech transition-all shadow-md cursor-pointer"
              id="btn-nav-mirror"
            >
              ALIGN
            </button>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="pt-24 pb-16 px-4 md:px-8 space-y-28 relative z-10" id="main-content">
        
        {/* HERO SECTION */}
        <section id="hero" className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[80vh] pt-4">
          
          {/* Left Column (Copy/Context) */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-golden-pollen/10 border border-golden-pollen/30 text-golden-pollen text-[10px] tracking-widest sans-tech">
                <Sparkles className="w-3 h-3" />
                Forthcoming Psychological Manual
              </div>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.1]">
                Between Tool and <span className="text-golden-pollen serif-display block mt-1">Mirror</span>
              </h1>
              <p className="font-serif text-lg sm:text-xl text-stone-200 italic tracking-wide mt-3 pl-1 border-l border-toasted-almond/30">
                "Exploring the psychological, emotional, and spiritual dynamics of the human-AI contract."
              </p>
            </div>

            <p className="text-stone-300 text-sm leading-relaxed max-w-xl font-serif">
              Technology increasingly shapes human thought, identity, creativity, decision-making, and emotional life, yet society lacks a psychological framework for engaging with AI consciously and responsibly. 
              <strong> "Between Tool and Mirror"</strong> is Leyla Stuber's soulful, evidence-informed guide designed to preserve human agency, sovereignty, and vocal connection before unhealthy, disembodied dependency patterns become normalized.
            </p>

            {/* Target Audience Bullet points */}
            <div className="space-y-3 pt-2">
              <span className="text-[9px] sans-tech text-stone-400 font-medium">A book crafted specifically for:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-stone-200 text-xs font-serif italic">
                <div className="flex items-center gap-2">
                  <span className="text-toasted-almond">✏️</span>
                  <span>Creatives, Writers & Novelists</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-dusty-olive">🌿</span>
                  <span>Shamanic & Mindfulness Seekers</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-golden-pollen">🧠</span>
                  <span>Neurodivergent & Out-of-box Thinkers</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-olive-wood">🎙️</span>
                  <span>Educators, Coaches & Vocalists</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollTo("mirror")}
                className="px-8 py-4 bg-toasted-almond hover:bg-toasted-almond/90 text-white text-[10px] tracking-widest sans-tech font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:scale-105 cursor-pointer"
                id="btn-hero-mirror"
              >
                <Eye className="w-4 h-4" />
                TEST YOUR AI RELATIONSHIP
              </button>

              <button
                onClick={() => scrollTo("circle")}
                className="px-8 py-4 bg-stone-900 hover:bg-stone-800 border border-golden-pollen/20 hover:border-golden-pollen/40 text-golden-pollen text-[10px] tracking-widest sans-tech font-bold flex items-center justify-center gap-2 transition-all shadow-md hover:scale-105 cursor-pointer"
                id="btn-hero-preorder"
              >
                <BookMarked className="w-4 h-4" />
                JOIN THE FREE CIRCLE
              </button>
            </div>
          </div>

          {/* Right Column (Floating 3D Mockup Stage) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 bg-radial from-golden-pollen/10 via-transparent to-transparent blur-3xl pointer-events-none" />
            <div className="floating-book relative z-10">
              <ThreeDBook />
            </div>
          </div>

        </section>

        {/* SECTION: ARCHETYPES */}
        <section id="archetypes" className="scroll-mt-24">
          <ArchetypeExplorer />
        </section>

        {/* DIVIDER QUOTE */}
        <div className="max-w-3xl mx-auto text-center py-6 border-t border-b border-stone-800/80 space-y-2">
          <p className="font-serif text-xl text-stone-200 italic">
            "If you do not master your vocal chord baseline, the code network will eventually hum on your behalf."
          </p>
          <span className="text-[10px] tracking-wider text-toasted-almond sans-tech block">— Leyla Stuber, Chapter 3: The Singing Body</span>
        </div>

        {/* SECTION: SOMATIC GROUNDING */}
        <section id="grounding" className="scroll-mt-24">
          <SomaticGrounding />
        </section>

        {/* SECTION: THE AI REFLECTIVE MIRROR */}
        <section id="mirror" className="scroll-mt-24">
          <div className="absolute right-0 w-80 h-80 bg-radial from-golden-pollen/5 to-transparent blur-3xl pointer-events-none" />
          <ReflectionEngine />
        </section>

        {/* SECTION: LEYLA STUBER BIO */}
        <section id="author" className="scroll-mt-24">
          <AuthorSection />
        </section>

        {/* SECTION: THE PRE-ORDER NEWSLETTER CIRCLE */}
        <section id="circle" className="scroll-mt-24">
          <PreOrderForm />
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-stone-800/80 bg-[#1e1f1a] py-12 px-6 text-center text-stone-400 relative z-10">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-serif text-sm font-semibold text-stone-300">
              🪞 "Between Tool and Mirror" by Leyla Stuber
            </p>
            <div className="flex gap-4 text-[10px] sans-tech">
              <button onClick={() => scrollTo("archetypes")} className="hover:text-stone-200" id="foot-link-1">Framework</button>
              <button onClick={() => scrollTo("grounding")} className="hover:text-stone-200" id="foot-link-2">Somatic Core</button>
              <button onClick={() => scrollTo("mirror")} className="hover:text-stone-200" id="foot-link-3">Aligner</button>
            </div>
          </div>

          <div className="w-full h-px bg-stone-800/60" />

          <div className="flex flex-col sm:flex-row justify-between items-center text-[11px] font-sans text-stone-400 gap-3">
            <p>© 2026 Leyla Stuber. All Rights Reserved. Aura-Voice Press.</p>
            <p className="flex items-center gap-1.5 text-[10px] sans-tech text-stone-400">
              <BrainCircuit className="w-3.5 h-3.5 text-dusty-olive" />
              Cognitive Sovereignty Manual
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
