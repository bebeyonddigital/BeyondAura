import { Camera, ArrowRight } from 'lucide-react';

export function AITwins() {
  const openChatWithMessage = (message: string) => {
    const event = new CustomEvent('openChatWithMessage', { detail: message });
    window.dispatchEvent(event);
  };

  return (
    <div className="pt-20 min-h-screen">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-teal-500/20 to-blue-500/20 mb-6">
              <Camera className="w-8 h-8 text-teal-400" />
            </div>
            <h1 className="text-6xl font-light text-white mb-6 tracking-wide">
              AI Twins Studio
            </h1>
            <p className="text-xl text-gray-400 font-light max-w-3xl mx-auto">
              Professional AI-generated photos for your brand, content, or business. Choose the package that fits your goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a
              href="https://bebeyonddigital.com/shop/38d3808a-b200-41eb-9ce5-ffd1704067ae"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/30 backdrop-blur-2xl border border-teal-500/30 rounded-2xl p-8 hover:border-teal-500 hover:bg-black/50 transition-all duration-300 group"
              style={{ boxShadow: '0 0 30px rgba(20, 184, 166, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h3 className="text-2xl font-light text-white mb-4">Single AI Twin Photo</h3>
              <p className="text-gray-400 font-light mb-6">
                Try AI Twin technology with one professional image.
              </p>
              <span className="inline-flex items-center gap-2 text-teal-400 font-light group-hover:gap-4 transition-all">
                View package <ArrowRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href="https://bebeyonddigital.com/shop/cefd1331-cbce-4e95-8d5b-173344340ce5"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/30 backdrop-blur-2xl border border-blue-500/30 rounded-2xl p-8 hover:border-blue-500 hover:bg-black/50 transition-all duration-300 group"
              style={{ boxShadow: '0 0 30px rgba(59, 130, 246, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h3 className="text-2xl font-light text-white mb-4">Business Headshot Package</h3>
              <p className="text-gray-400 font-light mb-6">
                Professional AI headshots for LinkedIn, websites, and profiles.
              </p>
              <span className="inline-flex items-center gap-2 text-blue-400 font-light group-hover:gap-4 transition-all">
                View package <ArrowRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href="https://bebeyonddigital.com/shop/e9fefe61-7b98-43ad-b4dc-5435b7be95c3"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/30 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-500 hover:bg-black/50 transition-all duration-300 group"
              style={{ boxShadow: '0 0 30px rgba(6, 182, 212, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h3 className="text-2xl font-light text-white mb-4">AI Twin Photo Shoot – Starter</h3>
              <p className="text-gray-400 font-light mb-6">
                Multiple looks and settings. Perfect for creators and entrepreneurs.
              </p>
              <span className="inline-flex items-center gap-2 text-cyan-400 font-light group-hover:gap-4 transition-all">
                View package <ArrowRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href="https://bebeyonddigital.com/shop/42a8edb7-f2ad-4fcc-bad5-5c173de8d7d0"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/30 backdrop-blur-2xl border border-emerald-500/30 rounded-2xl p-8 hover:border-emerald-500 hover:bg-black/50 transition-all duration-300 group"
              style={{ boxShadow: '0 0 30px rgba(16, 185, 129, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h3 className="text-2xl font-light text-white mb-4">AI Twin Activation Class</h3>
              <p className="text-gray-400 font-light mb-6">
                Live class teaching you how to use your AI Twin for branding and income.
              </p>
              <span className="inline-flex items-center gap-2 text-emerald-400 font-light group-hover:gap-4 transition-all">
                Join class <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>

          <div className="max-w-2xl mx-auto text-center p-6 bg-black/20 backdrop-blur-sm border border-teal-500/20 rounded-xl">
            <p className="text-gray-400 font-light text-sm">
              Need help choosing a package? Use the chat widget and say{' '}
              <button
                onClick={() => openChatWithMessage('Help me pick an AI Twin package.')}
                className="text-teal-400 hover:text-teal-300 underline"
              >
                Help me pick an AI Twin package
              </button>
              .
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
