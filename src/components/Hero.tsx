import { Sparkles, ArrowRight } from 'lucide-react';

interface HeroProps {
  onStartChat: () => void;
}

export function Hero({ onStartChat }: HeroProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden bg-black">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-teal-400" />
          <span className="text-teal-300 text-sm font-light tracking-wide">Your Luxury AI Concierge</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-light text-white mb-6 tracking-tight">
          Beyond<span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Aura</span>
        </h1>

        <p className="text-xl md:text-2xl text-white mb-12 font-light leading-relaxed max-w-3xl mx-auto">
          Navigate AI Twins, digital products, AI Money Lab, Rise & Grind 90, communities, and bookings with luxury guidance and clear next steps.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onStartChat}
            className="group px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full font-light text-lg tracking-wide hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 flex items-center gap-2"
          >
            Get Started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="https://calendly.com/bebeyonddigital/free-15-min-session"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-teal-500/30 text-teal-300 rounded-full font-light text-lg tracking-wide hover:bg-teal-500/10 transition-all duration-300"
          >
            Book a Call
          </a>
        </div>

      </div>
    </div>
  );
}
