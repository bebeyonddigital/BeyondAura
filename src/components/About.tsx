import { Sparkles } from 'lucide-react';

export function About() {
  return (
    <section className="py-24 px-4 relative bg-black">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-sm font-light tracking-wide">About BeyondAura</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-light text-white mb-8">
            Luxury Guidance, <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Clear Next Steps</span>
          </h2>
        </div>

        <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-teal-500/20">
          <p className="text-lg md:text-xl text-white font-light leading-relaxed mb-6">
            BeyondAura is your luxury AI concierge, created by <span className="text-teal-400">Kristine</span>, founder of Be Beyond Digital.
          </p>

          <p className="text-lg text-gray-300 font-light leading-relaxed mb-6">
            Kristine has built a complete ecosystem of AI products, programs, and communities designed to help you create income, build digital assets, and master AI tools with confidence.
          </p>

          <p className="text-lg text-gray-300 font-light leading-relaxed">
            BeyondAura removes the overwhelm. Instead of navigating dozens of links and options alone, you get personalized guidance that matches your goals, budget, and experience level—all with CEO energy and editorial precision.
          </p>
        </div>
      </div>
    </section>
  );
}
