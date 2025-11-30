import { Music, Sparkles } from 'lucide-react';

export function AIMusicStudio() {
  const openChatWithMessage = (message: string) => {
    const event = new CustomEvent('openChatWithMessage', { detail: message });
    window.dispatchEvent(event);
  };

  return (
    <div className="pt-20 min-h-screen">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-500/20 to-teal-500/20 mb-6">
              <Music className="w-8 h-8 text-amber-400" />
            </div>
            <div className="inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full mb-6">
              <span className="text-amber-400 text-sm font-light tracking-wide">COMING SOON</span>
            </div>
            <h1 className="text-6xl font-light text-white mb-6 tracking-wide">
              AI Music Studio
            </h1>
            <p className="text-2xl text-gray-300 font-light max-w-3xl mx-auto mb-4">
              Transform your ideas into full songs using AI.
            </p>
            <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
              Write. Create. Produce. Build your sound.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div
              className="bg-black/30 backdrop-blur-2xl border border-amber-500/30 rounded-2xl p-8"
              style={{ boxShadow: '0 0 30px rgba(251, 191, 36, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h2 className="text-3xl font-light text-white mb-6">The AI Music Studio helps you:</h2>
              <div className="space-y-3 text-gray-300 font-light">
                <p>• Write custom lyrics in any genre</p>
                <p>• Produce full songs with AI (R&B, trap soul, gospel, pop, hip-hop, dance, etc.)</p>
                <p>• Create hooks, bridges, harmonies, and ad-libs</p>
                <p>• Develop artist names and full music personas</p>
                <p>• Create album or single covers with AI</p>
                <p>• Build entire music concepts and storytelling</p>
                <p>• Turn voice notes into songs</p>
                <p>• Create music for marketing, promos, reels, or brand anthems</p>
              </div>
            </div>

            <div
              className="bg-black/30 backdrop-blur-2xl border border-teal-500/30 rounded-2xl p-8"
              style={{ boxShadow: '0 0 30px rgba(20, 184, 166, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h2 className="text-3xl font-light text-white mb-6">What you can ask:</h2>
              <div className="space-y-3 text-gray-300 font-light">
                <p>• Help me write a full R&B song</p>
                <p>• Make me a club hit</p>
                <p>• Write a gospel or worship track</p>
                <p>• Rewrite these lyrics to be stronger</p>
                <p>• Give me 5 hook ideas</p>
                <p>• Create a Suno-ready prompt</p>
                <p>• Make me a song about my business</p>
                <p>• Make a 30-second TikTok loop</p>
              </div>
            </div>
          </div>

          <div
            className="bg-gradient-to-br from-amber-500/10 to-teal-500/10 border border-amber-500/30 rounded-2xl p-12 mb-16 text-center"
            style={{ boxShadow: '0 0 40px rgba(251, 191, 36, 0.2), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-amber-400 text-sm font-light tracking-wide">COMING SOON</span>
            </div>
            <h2 className="text-4xl font-light text-white mb-4">AI Music Membership Plan</h2>
            <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto">
              Includes monthly lyric packs, Suno prompt packs, vocal training prompts, artist development templates, and more.
            </p>
          </div>

          <div className="text-center mb-12">
            <button
              onClick={() => openChatWithMessage('Tell me more about the AI Music Studio.')}
              className="px-10 py-5 bg-gradient-to-r from-amber-500 to-teal-500 text-white text-lg rounded-full font-light hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 inline-flex items-center gap-2 relative"
              style={{ boxShadow: '0 0 30px rgba(251, 191, 36, 0.3)' }}
            >
              <Music className="w-5 h-5" />
              Create My Song
              <span className="absolute -top-2 -right-2 px-2 py-1 bg-amber-500 text-xs rounded-full">COMING SOON</span>
            </button>
          </div>

          <div
            className="bg-black/20 backdrop-blur-sm border border-amber-500/20 rounded-xl p-8 text-center"
          >
            <h3 className="text-2xl font-light text-white mb-4">Ideal for:</h3>
            <p className="text-gray-300 font-light text-lg">
              Creators, musicians, dancers, influencers, coaches, and digital CEOs who want unique, professional music on demand.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 border-t border-teal-500/10 bg-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 font-light text-sm">
            Powered by BeyondAura AI • Be Beyond Digital
          </p>
        </div>
      </footer>
    </div>
  );
}
