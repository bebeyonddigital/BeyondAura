import { DollarSign, Camera, Users } from 'lucide-react';

export function QuickActionCards() {
  const handleCardClick = (message: string) => {
    const event = new CustomEvent('openChatWithMessage', { detail: message });
    window.dispatchEvent(event);
  };

  const handleMoneyLabClick = () => {
    if (window.location.pathname === '/') {
      document.getElementById('ai-money-lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.href = '/#ai-money-lab';
    }
  };

  return (
    <div className="fixed bottom-8 left-8 z-40 space-y-3 hidden lg:block">
      <button
        onClick={handleMoneyLabClick}
        className="w-64 bg-black/40 backdrop-blur-xl border border-teal-500/30 rounded-2xl p-4 hover:border-teal-500 hover:bg-black/60 transition-all duration-300 group"
        style={{ boxShadow: '0 0 30px rgba(20, 184, 166, 0.1)' }}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center group-hover:from-emerald-500/30 group-hover:to-teal-500/30 transition-all">
            <DollarSign className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="text-left">
            <p className="text-white font-light text-sm">Make money with AI</p>
          </div>
        </div>
      </button>

      <button
        onClick={() => handleCardClick('I\'m interested in AI Twins and photos. Help me pick the right package.')}
        className="w-64 bg-black/40 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-4 hover:border-blue-500 hover:bg-black/60 transition-all duration-300 group"
        style={{ boxShadow: '0 0 30px rgba(59, 130, 246, 0.1)' }}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all">
            <Camera className="w-6 h-6 text-blue-400" />
          </div>
          <div className="text-left">
            <p className="text-white font-light text-sm">AI Twins & Photos</p>
          </div>
        </div>
      </button>

      <button
        onClick={() => handleCardClick('I want to understand the communities and the 90 day builder.')}
        className="w-64 bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl p-4 hover:border-purple-500 hover:bg-black/60 transition-all duration-300 group"
        style={{ boxShadow: '0 0 30px rgba(168, 85, 247, 0.1)' }}
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all">
            <Users className="w-6 h-6 text-purple-400" />
          </div>
          <div className="text-left">
            <p className="text-white font-light text-sm">Communities & 90 Day Builder</p>
          </div>
        </div>
      </button>
    </div>
  );
}
