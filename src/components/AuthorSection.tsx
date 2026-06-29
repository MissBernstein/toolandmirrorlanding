import { Sparkles, Music, Heart, HelpCircle } from "lucide-react";

export default function AuthorSection() {
  const roles = [
    {
      title: "Vocal Coach & Singer",
      description: "Working with physical voice projection, physical harmonics, and acoustic vibrations to regulate the autonomic nervous system.",
      icon: Music,
      color: "text-golden-pollen"
    },
    {
      title: "Life & Relationship Coach",
      description: "Guiding neurodivergent individuals and creative communities through relational design, polyamory, boundaries, and emotional self-sovereignty.",
      icon: Heart,
      color: "text-toasted-almond"
    },
    {
      title: "Modern Shaman",
      description: "Bridging ancient earth rituals and biological realities with hyper-technological modern ecosystems, ensuring the human spirit remains grounded.",
      icon: Sparkles,
      color: "text-dusty-olive"
    },
    {
      title: "App Creator & Educator",
      description: "Experimenting directly with UI design, community portals, and technological tools to create healthy, intentional digital rituals.",
      icon: HelpCircle,
      color: "text-olive-wood"
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto p-6 md:p-8 bg-[#110f0d] border border-stone-800 rounded-2xl relative overflow-hidden" id="author-section">
      <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-dusty-olive/5 to-transparent blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Profile Content */}
        <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
          {/* Decorative Avatar space with initials */}
          <div className="relative w-32 h-32 mx-auto lg:mx-0 rounded-full bg-gradient-to-tr from-olive-wood via-toasted-almond to-golden-pollen p-1 flex items-center justify-center shadow-2xl">
            <div className="w-full h-full rounded-full bg-stone-950 flex flex-col items-center justify-center">
              <span className="font-serif text-3xl font-bold tracking-tight text-white">LS</span>
              <span className="text-[9px] uppercase font-mono tracking-widest text-golden-pollen mt-0.5">LEYLA STUBER</span>
            </div>
            {/* Pulsing ring */}
            <div className="absolute -inset-1 rounded-full border border-toasted-almond/20 animate-ping" style={{ animationDuration: '6s' }} />
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase tracking-wider text-toasted-almond block sans-tech font-semibold">Meet the Author</span>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white tracking-tight serif-display">Leyla Stuber</h3>
            <p className="text-stone-300 text-sm font-serif italic leading-relaxed">
              Vocal coach, singer, relationship catalyst, app developer, and modern shaman exploring human-AI dynamics.
            </p>
          </div>

          <p className="text-stone-400 text-xs font-sans leading-relaxed">
            Leyla's work sits at the unique intersection of spiritual practice, personal growth, neurodivergence, and community building. Observing how deeply technology alters the minds and relational patterns of creatives, writers, and students, she set out to write <strong>"Between Tool and Mirror"</strong> — a soulful psychological manual to help society cultivate cognitive sovereignty before toxic dependence becomes normalized.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {roles.map((r, i) => {
            const Icon = r.icon;
            return (
              <div key={i} className="p-4 rounded-xl bg-stone-900/60 border border-stone-850 hover:border-stone-800 transition-all flex gap-3 text-left">
                <div className={`p-2 rounded-lg bg-stone-950 h-fit shrink-0 ${r.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-sm font-semibold text-stone-200 tracking-wide">{r.title}</h4>
                  <p className="text-[11px] text-stone-500 font-sans leading-relaxed">{r.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
