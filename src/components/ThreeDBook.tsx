import { useState } from "react";
import { BookOpen, RefreshCw } from "lucide-react";

export default function ThreeDBook() {
  const [rotation, setRotation] = useState<number>(-15); // Default slight angle for depth
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Quick preset angles
  const showFront = () => setRotation(-15);
  const showSpine = () => setRotation(-85);
  const showBack = () => setRotation(-175);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {/* 3D Stage Container */}
      <div 
        className="relative w-72 h-96 perspective-1000 flex items-center justify-center cursor-grab active:cursor-grabbing mb-8"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Book Container */}
        <div
          className="relative w-64 h-88 preserve-3d transition-transform duration-500 ease-out"
          style={{
            transform: `rotateY(${isHovered ? rotation - 10 : rotation}deg) rotateX(10deg)`,
          }}
          id="immersive-3d-book"
        >
          {/* Front Cover */}
          <div 
            className="absolute inset-0 w-full h-full backface-hidden preserve-3d rounded-r-md shadow-2xl border-l border-white/20 overflow-hidden"
            style={{
              transform: "translateZ(12px)",
              background: "linear-gradient(135deg, #181512 0%, #0c0a09 100%)"
            }}
          >
            {/* Organic/Digital Hybrid Background Artwork */}
            <div className="absolute inset-0 opacity-40">
              {/* Organic ripples */}
              <div className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full border border-dusty-olive/30 scale-125" />
              <div className="absolute top-1/3 left-1/3 w-32 h-32 rounded-full border border-toasted-almond/20 scale-150" />
              {/* Digital grid constellation */}
              <svg className="absolute inset-0 w-full h-full text-golden-pollen/10" xmlns="http://www.w3.org/2000/svg">
                <path d="M10,50 L200,150 L50,300 L250,250 L10,50" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                <circle cx="10" cy="50" r="3" fill="currentColor" />
                <circle cx="200" cy="150" r="4" fill="currentColor" className="animate-ping" style={{ animationDuration: '4s' }} />
                <circle cx="50" cy="300" r="3" fill="currentColor" />
                <circle cx="250" cy="250" r="3" fill="currentColor" />
              </svg>
            </div>

            {/* Glowing Golden Mirror in center */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="relative w-36 h-36 flex items-center justify-center">
                {/* Outermost shimmer */}
                <div className="absolute inset-0 rounded-full bg-radial from-golden-pollen/30 to-transparent blur-xl" />
                {/* Mirror ring */}
                <div className="absolute inset-2 rounded-full border-2 border-golden-pollen/50 shadow-[0_0_15px_rgba(255,203,105,0.3)] animate-spin-slow" style={{ animationDuration: '20s' }} />
                {/* Inner glowing core */}
                <div className="absolute inset-6 rounded-full bg-radial from-toasted-almond/30 to-olive-wood/40 border border-toasted-almond/40 shadow-inner flex items-center justify-center">
                  <span className="text-white/20 font-serif text-3xl">🪞</span>
                </div>
              </div>
            </div>

            {/* Typography Overlays */}
            <div className="absolute inset-0 flex flex-col justify-between p-6 z-10 text-center select-none">
              <div className="space-y-1 mt-4">
                <p className="text-xs uppercase tracking-widest text-toasted-almond font-mono font-medium">A Shamanic Manual for the AI Age</p>
                <div className="w-8 h-px bg-toasted-almond/30 mx-auto my-1" />
              </div>

              {/* Title */}
              <div className="space-y-2 my-auto">
                <h1 className="font-serif text-3xl font-semibold leading-tight text-white tracking-tight drop-shadow-md">
                  Between
                  <span className="block text-golden-pollen text-4xl mt-1">Tool & Mirror</span>
                </h1>
                <p className="text-[10px] text-dusty-taupe font-mono uppercase tracking-widest mt-2">Psychology & Soul of Human-AI Synergy</p>
              </div>

              {/* Author */}
              <div className="space-y-1 mb-2">
                <div className="w-12 h-[2px] bg-golden-pollen/40 mx-auto mb-2" />
                <p className="font-serif text-lg text-f7f5f2 tracking-wide text-stone-200">Leyla Stuber</p>
                <p className="text-[9px] uppercase tracking-wider text-dusty-olive font-mono">Forthcoming Book</p>
              </div>
            </div>
          </div>

          {/* Spine (12px thickness side of the book) */}
          <div
            className="absolute top-0 bottom-0 left-0 w-6 h-full origin-right"
            style={{
              transform: "rotateY(-90deg) translateZ(-6px)",
              background: "linear-gradient(90deg, #0e0c0a 0%, #1c1815 30%, #1c1815 70%, #0e0c0a 100%)",
              borderRight: "1px solid rgba(255, 255, 255, 0.08)",
              borderLeft: "1px solid rgba(0, 0, 0, 0.5)"
            }}
          >
            <div className="h-full w-full flex items-center justify-center py-6 select-none">
              <p
                className="text-[9px] text-golden-pollen/80 uppercase tracking-widest font-serif whitespace-nowrap"
                style={{ transform: "rotate(-90deg)" }}
              >
                Between Tool and Mirror &nbsp; • &nbsp; Leyla Stuber
              </p>
            </div>
          </div>

          {/* Back Cover */}
          <div 
            className="absolute inset-0 w-full h-full rounded-l-md border-r border-white/10"
            style={{
              transform: "rotateY(180deg) translateZ(12px)",
              background: "linear-gradient(135deg, #100f0e 0%, #181512 100%)"
            }}
          >
            <div className="h-full p-6 flex flex-col justify-between text-left select-none border-l border-white/5">
              {/* Back cover content */}
              <div className="space-y-3 mt-4">
                <p className="text-[10px] uppercase tracking-wider text-toasted-almond font-mono">Book Overview</p>
                <p className="text-[11px] text-stone-400 font-sans leading-relaxed">
                  "Technology increasingly shapes human thought, identity, creativity, and spiritual life, yet we lack a psychological framework to engage with it consciously."
                </p>
                <p className="text-[11px] text-stone-400 font-sans leading-relaxed">
                  Through the paradigms of <strong className="text-white">Tool, Mirror, Companion, and Oracle</strong>, Leyla Stuber offers a diagnostic guide for creatives, educators, and seekers, encouraging us to maintain clarity, sovereignty, and vocal presence.
                </p>
              </div>

              {/* Endorsements / barcode placeholder */}
              <div className="space-y-3">
                <div className="border-t border-stone-800 pt-3 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[8px] uppercase tracking-widest text-dusty-olive font-mono">Published by</p>
                    <p className="font-serif text-[10px] text-stone-300">Aura-Voice Press</p>
                  </div>
                  {/* barcode */}
                  <div className="w-16 h-8 bg-stone-800 rounded opacity-75 flex flex-col items-center justify-center px-1 py-1">
                    <div className="w-full flex justify-between h-4">
                      {[1, 3, 1, 2, 4, 1, 3, 2, 1, 4].map((width, i) => (
                        <div key={i} className="bg-stone-400" style={{ width: `${width}px` }} />
                      ))}
                    </div>
                    <p className="text-[5px] text-stone-500 font-mono tracking-widest mt-1">978-3-16-148410-0</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Interactive 3D Rotator Controls */}
      <div className="w-full max-w-xs space-y-4 text-center z-10" id="book-mockup-controls">
        <div className="flex justify-between text-xs text-dusty-taupe font-mono px-1">
          <span>Rotate 3D Space:</span>
          <span className="text-toasted-almond font-bold">{rotation}°</span>
        </div>
        
        <input
          type="range"
          min="-185"
          max="35"
          value={rotation}
          onChange={(e) => setRotation(parseInt(e.target.value))}
          className="w-full accent-toasted-almond cursor-pointer h-1.5 bg-stone-800 rounded-lg appearance-none"
          title="Tactile range slider for book rotation"
          aria-label="Book rotation slider"
        />

        {/* View preset buttons */}
        <div className="flex justify-center gap-2 mt-2">
          <button
            onClick={showFront}
            className={`px-3 py-1 text-xs rounded-full border transition-all flex items-center gap-1 ${
              rotation >= -45
                ? "bg-toasted-almond text-white border-toasted-almond"
                : "text-stone-400 border-stone-800 hover:border-toasted-almond/50"
            }`}
            id="btn-show-front"
          >
            <BookOpen className="w-3 h-3" />
            Front Cover
          </button>
          
          <button
            onClick={showSpine}
            className={`px-3 py-1 text-xs rounded-full border transition-all flex items-center gap-1 ${
              rotation < -45 && rotation >= -120
                ? "bg-toasted-almond text-white border-toasted-almond"
                : "text-stone-400 border-stone-800 hover:border-toasted-almond/50"
            }`}
            id="btn-show-spine"
          >
            <RefreshCw className="w-3 h-3 rotate-90" />
            Spine View
          </button>

          <button
            onClick={showBack}
            className={`px-3 py-1 text-xs rounded-full border transition-all flex items-center gap-1 ${
              rotation < -120
                ? "bg-toasted-almond text-white border-toasted-almond"
                : "text-stone-400 border-stone-800 hover:border-toasted-almond/50"
            }`}
            id="btn-show-back"
          >
            <BookOpen className="w-3 h-3 scale-x-[-1]" />
            Back Cover
          </button>
        </div>
        
        <p className="text-[11px] text-stone-500 font-mono italic animate-pulse">
          Hover/drag on the cover or use the slider to rotate the book
        </p>
      </div>
    </div>
  );
}
