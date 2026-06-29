import React, { useState, useEffect } from "react";
import { PreOrderSubmission } from "../types";
import { Mail, CheckCircle2, Award, Users, ArrowRight } from "lucide-react";

export default function PreOrderForm() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [role, setRole] = useState<string>("Writer");
  const [submittedData, setSubmittedData] = useState<PreOrderSubmission | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState<number>(142); // Seed subscriber count

  useEffect(() => {
    try {
      const stored = localStorage.getItem("between_tool_mirror_preorder");
      if (stored) {
        setSubmittedData(JSON.parse(stored));
      }
      const storedCount = localStorage.getItem("between_tool_mirror_sub_count");
      if (storedCount) {
        setCount(parseInt(storedCount));
      } else {
        const rand = Math.floor(Math.random() * 30) + 142;
        setCount(rand);
        localStorage.setItem("between_tool_mirror_sub_count", rand.toString());
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please provide your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please provide a valid email address.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const submission: PreOrderSubmission = {
        name: name.trim(),
        email: email.trim(),
        role,
        timestamp: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        })
      };

      try {
        localStorage.setItem("between_tool_mirror_preorder", JSON.stringify(submission));
        setSubmittedData(submission);
        const newCount = count + 1;
        setCount(newCount);
        localStorage.setItem("between_tool_mirror_sub_count", newCount.toString());
      } catch (err) {
        console.error(err);
      } finally {
        setIsSubmitting(false);
      }
    }, 1200);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setRole("Writer");
    setSubmittedData(null);
    localStorage.removeItem("between_tool_mirror_preorder");
  };

  const rolesList = [
    "Writer / Poet",
    "Visual Artist / Designer",
    "Educator / Scholar",
    "Software Crafter",
    "Sovereignty Seeker",
    "Neurodivergent Thinker"
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-6 md:p-8 bg-stone-900/60 border border-stone-800 rounded-2xl backdrop-blur-md" id="preorder-container">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left column: Text pitch */}
        <div className="md:col-span-5 space-y-4 text-center md:text-left">
          <span className="text-xs uppercase tracking-wider text-toasted-almond block sans-tech font-semibold">Sovereign Circle Newsletter</span>
          <h3 className="font-serif text-2xl md:text-3xl font-medium tracking-tight text-white leading-tight serif-display">
            Join the Circle of Awareness
          </h3>
          <p className="text-stone-300 text-xs font-serif leading-relaxed">
            Sign up to receive free book preview chapters, somatic vocal practices, and notifications when Leyla's physical book releases. No algorithmic noise. Just human-to-human transmission.
          </p>

          <div className="flex items-center gap-3 justify-center md:justify-start pt-2">
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full bg-dusty-olive border border-stone-950 flex items-center justify-center text-[9px] font-bold">A</div>
              <div className="w-7 h-7 rounded-full bg-toasted-almond border border-stone-950 flex items-center justify-center text-[9px] font-bold">B</div>
              <div className="w-7 h-7 rounded-full bg-golden-pollen border border-stone-950 flex items-center justify-center text-[9px] font-bold text-stone-950">C</div>
            </div>
            <p className="text-[10px] text-stone-500 font-mono flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-toasted-almond" />
              {count} Seekers aligned in the Circle
            </p>
          </div>
        </div>

        {/* Right column: Form or Card */}
        <div className="md:col-span-7">
          {!submittedData ? (
            <form onSubmit={handleSubmit} className="space-y-4" id="preorder-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="preorder-name" className="text-[10px] uppercase font-mono tracking-wider text-stone-500">
                    Sovereign Name
                  </label>
                  <input
                    id="preorder-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Leyla Stuber"
                    className="w-full p-2.5 rounded bg-stone-950 border border-stone-850 text-stone-200 placeholder-stone-700 text-xs font-sans focus:outline-none focus:border-toasted-almond focus:ring-0 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="preorder-email" className="text-[10px] uppercase font-mono tracking-wider text-stone-500">
                    Email Core
                  </label>
                  <input
                    id="preorder-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seeker@sovereign.net"
                    className="w-full p-2.5 rounded bg-stone-950 border border-stone-850 text-stone-200 placeholder-stone-700 text-xs font-sans focus:outline-none focus:border-toasted-almond focus:ring-0 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="preorder-role" className="text-[10px] uppercase font-mono tracking-wider text-stone-500">
                  Your Primary Creative Expression
                </label>
                <select
                  id="preorder-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-2.5 rounded bg-stone-950 border border-stone-850 text-stone-400 text-xs font-sans focus:outline-none focus:border-toasted-almond focus:ring-0 transition-colors"
                >
                  {rolesList.map((r) => (
                    <option key={r} value={r} className="bg-stone-950 text-stone-300">
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                {error && (
                  <p className="text-[11px] text-red-400 font-mono text-left" id="preorder-error">
                    {error}
                  </p>
                )}
                {!error && <div />}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-5 py-2 rounded-full bg-[#181512] hover:bg-[#201d19] border border-toasted-almond text-toasted-almond font-mono text-xs tracking-widest flex items-center justify-center gap-2 transition-all hover:scale-105"
                  id="btn-preorder-submit"
                >
                  {isSubmitting ? (
                    "SUBMITTING CHORD..."
                  ) : (
                    <>
                      ALIGN WITH CIRCLE
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Immersive Digital Membership Pass */
            <div className="p-6 rounded-xl border border-toasted-almond/30 bg-gradient-to-br from-[#12100f] to-[#0c0a09] relative overflow-hidden text-left space-y-4" id="preorder-success">
              {/* Abs decoration */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-radial from-golden-pollen/10 to-transparent blur-xl pointer-events-none" />

              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-golden-pollen text-xs uppercase font-mono tracking-widest font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    Circle Alignment Complete
                  </div>
                  <h4 className="font-serif text-lg text-white font-medium">Sovereignty Certificate</h4>
                </div>
                <Award className="w-8 h-8 text-toasted-almond" />
              </div>

              <div className="border-t border-b border-stone-800/80 py-4 space-y-3">
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-stone-500">Holder:</span>
                  <strong className="text-white font-semibold">{submittedData.name}</strong>
                </div>
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-stone-500">Assigned Vocation:</span>
                  <strong className="text-toasted-almond font-mono text-[11px]">{submittedData.role}</strong>
                </div>
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-stone-500">Anchored At:</span>
                  <span className="text-stone-300 font-mono text-[11px]">{submittedData.timestamp}</span>
                </div>
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-stone-500">Sovereignty ID:</span>
                  <span className="text-golden-pollen font-mono text-[11px] tracking-widest font-bold">
                    #SM-{Math.floor(100000 + Math.random() * 900000)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-stone-500 pt-1">
                <span>"Truth lies between the tool and the mirror."</span>
                <button
                  onClick={handleReset}
                  className="text-toasted-almond hover:underline flex items-center gap-1 cursor-pointer"
                  id="btn-preorder-reset"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Update email
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
