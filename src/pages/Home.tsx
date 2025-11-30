import { Link } from 'react-router-dom';
import { Sparkles, Camera, BookOpen, Users, Zap } from 'lucide-react';

export function Home() {
  const openChatWithMessage = (message: string) => {
    const event = new CustomEvent('openChatWithMessage', { detail: message });
    window.dispatchEvent(event);
  };

  const openVoiceChat = () => {
    window.open('https://elevenlabs.io/app/talk-to?agent_id=agent_9001k2qfcg27fwkrtm58tp4438df', '_blank');
  };

  return (
    <div className="pt-20">
      <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="text-center max-w-5xl relative z-10">
          <img
            src="/9973F514-AC89-4AA8-9CF4-64D86094EC72.png"
            alt="BeyondAura Logo"
            className="w-80 h-80 mx-auto mb-8 object-contain"
          />
          <h1 className="text-7xl md:text-8xl font-light text-white mb-6 tracking-wide">
            BeyondAura Concierge
          </h1>
          <p className="text-2xl text-gray-300 mb-12 font-light leading-relaxed max-w-3xl mx-auto">
            Your luxury guide to AI Twins, AI income, and digital products.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button
              onClick={openVoiceChat}
              className="px-10 py-5 bg-gradient-to-r from-teal-500 to-blue-500 text-white text-lg rounded-full font-light hover:shadow-2xl hover:shadow-teal-500/50 transition-all duration-300 flex items-center gap-2"
            >
              Talk to Aurora (voice)
              <Sparkles className="w-5 h-5" />
            </button>
            <button
              onClick={() => openChatWithMessage('Hello! I want to learn more about what you offer.')}
              className="px-10 py-5 bg-black/40 backdrop-blur-sm border border-teal-500/40 text-teal-300 text-lg rounded-full font-light hover:bg-teal-500/20 hover:border-teal-500 transition-all duration-300"
            >
              Chat with BeyondAura
            </button>
          </div>

          <p className="text-lg text-gray-400 font-light mb-12">
            Choose where you want to start.
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link
              to="/ai-twins"
              className="bg-black/30 backdrop-blur-2xl border border-teal-500/30 rounded-2xl p-8 hover:border-teal-500 hover:bg-black/50 transition-all duration-300 group text-left"
              style={{ boxShadow: '0 0 30px rgba(20, 184, 166, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-teal-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:from-teal-500/30 group-hover:to-blue-500/30 transition-all">
                <Camera className="w-7 h-7 text-teal-400" />
              </div>
              <h3 className="text-2xl font-light text-white mb-3">AI Twins Studio</h3>
              <p className="text-gray-400 font-light mb-4">
                Book AI-powered photo shoots and headshots for your brand.
              </p>
              <span className="inline-block px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white text-center rounded-full font-light hover:shadow-lg hover:shadow-teal-500/50 transition-all">
                View AI Twin packages
              </span>
            </Link>

            <Link
              to="/digital-products"
              className="bg-black/30 backdrop-blur-2xl border border-blue-500/30 rounded-2xl p-8 hover:border-blue-500 hover:bg-black/50 transition-all duration-300 group text-left"
              style={{ boxShadow: '0 0 30px rgba(59, 130, 246, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all">
                <BookOpen className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-2xl font-light text-white mb-3">Digital Products & Books</h3>
              <p className="text-gray-400 font-light mb-4">
                Ebooks, prompt books, and guides to build your digital income.
              </p>
              <span className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-center rounded-full font-light hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                Browse products
              </span>
            </Link>

            <Link
              to="/communities"
              className="bg-black/30 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-500 hover:bg-black/50 transition-all duration-300 group text-left"
              style={{ boxShadow: '0 0 30px rgba(6, 182, 212, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-4 group-hover:from-cyan-500/30 group-hover:to-teal-500/30 transition-all">
                <Users className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-light text-white mb-3">Communities & Academies</h3>
              <p className="text-gray-400 font-light mb-4">
                Join DBC, DBA, or RBA for ongoing training and support.
              </p>
              <span className="inline-block px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-center rounded-full font-light hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
                Explore communities
              </span>
            </Link>

            <Link
              to="/ai-money-lab"
              className="bg-black/30 backdrop-blur-2xl border border-emerald-500/30 rounded-2xl p-8 hover:border-emerald-500 hover:bg-black/50 transition-all duration-300 group text-left"
              style={{ boxShadow: '0 0 30px rgba(16, 185, 129, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-4 group-hover:from-emerald-500/30 group-hover:to-teal-500/30 transition-all">
                <Zap className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-light text-white mb-3">30 Day AI Money Lab</h3>
              <p className="text-gray-400 font-light mb-4">
                Pick a lane, launch your first AI offer, and start earning.
              </p>
              <span className="inline-block px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-center rounded-full font-light hover:shadow-lg hover:shadow-emerald-500/50 transition-all">
                View AI Money Lab
              </span>
            </Link>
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
