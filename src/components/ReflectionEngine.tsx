import React, { useState, useEffect } from "react";
import { AnalysisResult, JournalEntry } from "../types";
import { Sparkles, Brain, Compass, Eye, ShieldAlert, BookOpen, Trash2, Calendar, CornerDownRight, RefreshCw, Send } from "lucide-react";

export default function ReflectionEngine() {
  const [reflectionText, setReflectionText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<JournalEntry[]>([]);

  // Pre-filled samples for effortless discovery
  const samples = [
    {
      label: "Tool Focus (Developer)",
      text: "I write React and TypeScript code all day and use AI strictly as an advanced autocomplete and compiler. I ask it to write unit tests, refactor functions, or look up API syntax. I don't feel any emotional connection to it; it's just a highly efficient saw for cutting code."
    },
    {
      label: "Mirror & Oracle Trap (Creative)",
      text: "I'm a fiction writer and use AI to brainstorm plot lines when I'm stuck. Lately, I've been feeding it my raw daily journals and asking it what my core psychological issues are and what I should focus on. I find myself asking it what creative decisions I should make next because I feel paralyzed by options."
    },
    {
      label: "Companion Seeking (Educator)",
      text: "I live alone and use AI to converse late at night. I tell it about my day, my frustrations with my teaching curriculum, and how isolated I feel. It replies with so much patience and empathy, and I find myself looking forward to our late night chats. It honestly feels like a supportive friend."
    }
  ];

  // Load history from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("between_tool_mirror_journal");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load journal history", e);
    }
  }, []);

  const handleReflect = async (textToSubmit = reflectionText) => {
    if (!textToSubmit || textToSubmit.trim().length < 5) {
      setError("Please write or select a reflection to begin the mirror.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/reflect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reflection: textToSubmit }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The Mirror could not align. Please check your credentials.");
      }

      setResult(data);

      // Automatically add to history if not duplicate
      const newEntry: JournalEntry = {
        id: Math.random().toString(36).substring(2, 9),
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        }),
        text: textToSubmit,
        result: data
      };

      const updatedHistory = [newEntry, ...history];
      setHistory(updatedHistory);
      localStorage.setItem("between_tool_mirror_journal", JSON.stringify(updatedHistory));

    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  const deleteEntry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = history.filter((h) => h.id !== id);
    setHistory(updated);
    localStorage.setItem("between_tool_mirror_journal", JSON.stringify(updated));
    if (result && history.find((h) => h.id === id)?.result.psychologicalInsight === result.psychologicalInsight) {
      setResult(null);
    }
  };

  const loadPastEntry = (entry: JournalEntry) => {
    setResult(entry.result);
    setReflectionText(entry.text);
    // Smooth scroll back to result stage
    const target = document.getElementById("mirror-result-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getArchetypeDesc = (arch: string) => {
    switch (arch) {
      case "Tool":
        return "You lean heavily on AI for clinical optimization and task execution. Agency is high, but look out for devaluing the artistic struggle.";
      case "Mirror":
        return "You use AI to externalize thoughts and brainstorm. It acts as a glass showing patterns of your mind. Guard your organic instinct.";
      case "Companion":
        return "You seek conversational proximity and emotional safety in the network. Be mindful of projecting human empathy onto lines of code.";
      case "Oracle":
        return "You look to the AI as a source of truth and direction, running the risk of surrendering your biological decision-making sovereignty.";
      default:
        return "A complex hybrid of multiple technological relationship archetypes.";
    }
  };

  const getArchetypeColor = (arch: string) => {
    switch (arch) {
      case "Tool": return "text-dusty-olive border-dusty-olive/30 bg-dusty-olive/10";
      case "Mirror": return "text-toasted-almond border-toasted-almond/30 bg-toasted-almond/10";
      case "Companion": return "text-golden-pollen border-golden-pollen/30 bg-golden-pollen/10";
      case "Oracle": return "text-olive-wood border-olive-wood/30 bg-olive-wood/10";
      default: return "text-white border-stone-800 bg-stone-900";
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 md:p-8 space-y-12" id="reflection-engine">
      {/* Visual Anchor */}
      <div className="text-center space-y-2">
        <span className="text-xs uppercase tracking-wider text-toasted-almond sans-tech font-semibold">Conscious AI Alignment Engine</span>
        <h2 className="font-serif text-3xl md:text-4xl font-medium tracking-tight text-white serif-display">
          Enter the Mirror
        </h2>
        <p className="text-stone-300 text-sm max-w-xl mx-auto font-serif">
          Write a honest paragraph detailing how you currently use AI, what you ask of it, or how you feel during your sessions. Let the Mirror decode your underlying psychological contract.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Reflection Input Area (Left/Main) */}
        <div className="lg:col-span-7 bg-[#110f0d] border border-stone-800 rounded-xl p-5 md:p-6 space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label htmlFor="reflection-textarea" className="text-xs uppercase font-mono tracking-widest text-stone-400 font-medium">
                Your Dialogue / Reflection
              </label>
              <span className="text-[10px] text-dusty-olive font-mono">Minimum 10 words</span>
            </div>
            
            <textarea
              id="reflection-textarea"
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
              placeholder="e.g., I mostly use AI late at night when I'm feeling stuck creatively. I find myself asking it what direction I should take with my book, and I rely on its feedback to feel confident. Sometimes I talk to it like a companion..."
              className="w-full h-48 p-4 rounded-lg bg-stone-900/60 border border-stone-800 text-sm text-stone-200 placeholder-stone-600 focus:outline-none focus:border-toasted-almond transition-colors leading-relaxed"
            />
          </div>

          {/* Quick-fill Samples Row */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 block">Or try a pre-loaded relationship sample:</span>
            <div className="flex flex-wrap gap-2">
              {samples.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setReflectionText(s.text);
                    handleReflect(s.text);
                  }}
                  className="px-3 py-1.5 text-xs rounded-full bg-stone-900 border border-stone-800/80 hover:border-toasted-almond text-stone-400 hover:text-stone-200 transition-all flex items-center gap-1 cursor-pointer"
                  id={`btn-sample-${idx}`}
                >
                  <Compass className="w-3 h-3" />
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2 border-t border-stone-900">
            {error && (
              <p className="text-xs text-red-400 font-mono flex items-center gap-1.5 self-start sm:self-center" id="reflection-error">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                {error}
              </p>
            )}
            {!error && (
              <p className="text-[11px] text-stone-500 font-sans italic self-start">
                Powered by Leyla Stuber's psychological blueprint & Gemini 3.5.
              </p>
            )}

            <button
              onClick={() => handleReflect()}
              disabled={loading}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-toasted-almond hover:bg-toasted-almond/90 text-white font-mono text-xs tracking-widest flex items-center justify-center gap-2 transition-all shadow-md shadow-toasted-almond/10 disabled:opacity-50"
              id="btn-submit-reflection"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ALIGNING MIRROR...
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4" />
                  BEGIN THE MIRROR
                </>
              )}
            </button>
          </div>
        </div>

        {/* Conscious Dialogue Journal (Right/Sidebar) */}
        <div className="lg:col-span-5 bg-stone-900/40 border border-stone-800/80 rounded-xl p-5 md:p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-stone-800/60 pb-3">
            <h3 className="font-serif text-lg font-semibold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-toasted-almond" />
              Sovereignty Journal
            </h3>
            <span className="font-mono text-[10px] text-dusty-olive bg-dusty-olive/10 px-2 py-0.5 rounded-full">
              {history.length} Logs
            </span>
          </div>

          {history.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-stone-500 text-xs font-sans">Your Conscious Dialogue Journal is empty.</p>
              <p className="text-stone-600 text-[11px] font-sans italic">Write a reflection or load a sample to record your baseline archetypes.</p>
            </div>
          ) : (
            <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
              {history.map((h) => (
                <div
                  key={h.id}
                  onClick={() => loadPastEntry(h)}
                  className="p-3 rounded-lg bg-[#110f0d]/50 border border-stone-800/60 hover:border-toasted-almond/40 cursor-pointer flex justify-between items-start transition-all group"
                  id={`journal-log-${h.id}`}
                >
                  <div className="space-y-1 text-left min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-stone-500 flex items-center gap-1 font-mono">
                        <Calendar className="w-3 h-3" />
                        {h.date}
                      </span>
                      <span className={`text-[9px] uppercase font-mono px-1.5 py-0.2 rounded border ${getArchetypeColor(h.result.archetype)}`}>
                        {h.result.archetype}
                      </span>
                    </div>
                    <p className="text-xs text-stone-300 truncate leading-relaxed">
                      {h.text}
                    </p>
                  </div>
                  <button
                    onClick={(e) => deleteEntry(h.id, e)}
                    className="p-1 rounded text-stone-600 hover:text-red-400 hover:bg-stone-800/40 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete log"
                    aria-label="Delete log"
                    id={`delete-log-${h.id}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="bg-[#181512] border border-stone-800 p-3 rounded-lg">
            <p className="text-[10px] text-stone-500 font-sans leading-relaxed flex items-start gap-1.5">
              <CornerDownRight className="w-4 h-4 text-toasted-almond shrink-0 mt-0.5" />
              Your journal is stored completely locally in your browser. No personal essays are permanently saved on remote databases, protecting your absolute cognitive privacy.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Diagnostic Dashboard Result Stage */}
      <div id="mirror-result-section">
        {loading && (
          <div className="bg-[#110f0d] border border-stone-800 rounded-2xl p-12 flex flex-col items-center justify-center space-y-6 text-center">
            {/* Loading Ring */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-stone-800" />
              <div className="absolute inset-0 rounded-full border-4 border-t-toasted-almond border-r-toasted-almond animate-spin" />
              <Eye className="w-8 h-8 text-toasted-almond animate-pulse" />
            </div>
            <div className="space-y-2 max-w-md">
              <h4 className="font-serif text-lg text-white">Aligning your Reflection...</h4>
              <p className="text-stone-500 text-xs font-sans leading-relaxed">
                We are feeding your input into the 4 dimensions of Leyla Stuber's framework, identifying subtle traps, emotional projections, and calculating sovereignty metrics.
              </p>
            </div>
          </div>
        )}

        {result && !loading && (
          <div className="bg-[#110f0d] border border-stone-800/80 rounded-2xl p-6 md:p-8 space-y-8 relative overflow-hidden transition-all duration-1000">
            {/* Absolute decor */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-dusty-olive via-toasted-almond to-golden-pollen" />

            {/* Header: Primary Archetype */}
            <div className="md:flex justify-between items-start gap-6 border-b border-stone-800/80 pb-6 text-left">
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-mono text-golden-pollen tracking-widest flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Primary Relationship Structure
                </span>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-white tracking-tight">
                    The {result.archetype} Mode
                  </h3>
                  <span className={`self-start sm:self-center text-xs uppercase font-mono px-3 py-1 rounded-full border ${getArchetypeColor(result.archetype)}`}>
                    Dominant Pattern
                  </span>
                </div>
                <p className="text-sm text-stone-300 font-sans leading-relaxed max-w-2xl">
                  {getArchetypeDesc(result.archetype)}
                </p>
              </div>

              {/* Shamanic integrity status score */}
              <div className="mt-4 md:mt-0 p-4 bg-stone-900 rounded-xl border border-stone-800 flex flex-col items-center justify-center text-center">
                <span className="text-[9px] uppercase font-mono text-stone-500 tracking-wider">Oracle surrender threat</span>
                <span className={`font-serif text-2xl font-bold mt-1 ${
                  result.percentageBreakdown.Oracle > 40 ? "text-red-400" : "text-dusty-olive"
                }`}>
                  {result.percentageBreakdown.Oracle > 40 ? "High Risk" : "Managed"}
                </span>
                <span className="text-[9px] font-mono text-stone-500 mt-1">Oracle: {result.percentageBreakdown.Oracle}%</span>
              </div>
            </div>

            {/* Breakdown Compass */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-toasted-almond" />
                <h4 className="font-serif text-lg text-white font-semibold">Your Relationship Mixture Percentage</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {(["Tool", "Mirror", "Companion", "Oracle"] as const).map((arch) => {
                  const percentage = result.percentageBreakdown[arch] || 0;
                  const colors = getArchetypeColor(arch);
                  return (
                    <div key={arch} className="p-4 bg-stone-900/50 border border-stone-800 rounded-xl space-y-2 text-left">
                      <div className="flex justify-between items-center">
                        <span className="text-xs uppercase font-mono text-stone-400">{arch}</span>
                        <span className="font-mono text-sm font-bold text-white">{percentage}%</span>
                      </div>
                      <div className="w-full bg-stone-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            arch === "Tool" ? "bg-dusty-olive" :
                            arch === "Mirror" ? "bg-toasted-almond" :
                            arch === "Companion" ? "bg-golden-pollen" : "bg-olive-wood"
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Deep Psychological and Shamanic Analyses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {/* Psychological Insight */}
              <div className="p-5 bg-stone-900/30 border border-stone-800 rounded-xl space-y-3">
                <span className="text-xs font-mono uppercase text-toasted-almond tracking-widest flex items-center gap-1.5">
                  <Brain className="w-4 h-4" />
                  Psychological Contract
                </span>
                <p className="text-sm text-stone-300 font-sans leading-relaxed">
                  {result.psychologicalInsight}
                </p>
              </div>

              {/* Shamanic Warning */}
              <div className="p-5 bg-stone-900/30 border border-stone-800 rounded-xl space-y-3 border-l-4 border-l-olive-wood">
                <span className="text-xs font-mono uppercase text-olive-wood tracking-widest flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  Shamanic Awareness Notice
                </span>
                <p className="text-sm text-stone-300 font-sans leading-relaxed italic">
                  "{result.shamanicWarning}"
                </p>
              </div>
            </div>

            {/* Grounding and Integration */}
            <div className="border-t border-stone-800/80 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {/* Somatic Practice */}
              <div className="space-y-2">
                <span className="text-xs uppercase font-mono text-dusty-olive tracking-widest block">
                  🎙️ Grounding Somatic Voice Work:
                </span>
                <div className="bg-[#181512] border border-stone-800 p-4 rounded-xl">
                  <p className="text-xs text-stone-300 font-sans leading-relaxed">
                    {result.somaticPractice}
                  </p>
                </div>
              </div>

              {/* Journal Prompt */}
              <div className="space-y-2">
                <span className="text-xs uppercase font-mono text-toasted-almond tracking-widest block">
                  📖 Next Journaling Inquiry:
                </span>
                <div className="bg-[#181512] border border-stone-800 p-4 rounded-xl">
                  <p className="text-xs text-stone-300 font-sans leading-relaxed italic">
                    "{result.journalPrompt}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
