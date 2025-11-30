import { Zap, ArrowRight } from 'lucide-react';

export function AIMoneyLab() {
  const openChatWithMessage = (message: string) => {
    const event = new CustomEvent('openChatWithMessage', { detail: message });
    window.dispatchEvent(event);
  };

  return (
    <div className="pt-20 min-h-screen">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 mb-6">
              <Zap className="w-8 h-8 text-emerald-400" />
            </div>
            <h1 className="text-6xl font-light text-white mb-6 tracking-wide">
              30 Day AI Money Lab
            </h1>
            <p className="text-xl text-gray-400 font-light max-w-3xl mx-auto">
              From confused to getting paid in 30 days. Pick one AI lane, build your first offer, and launch your first income stream.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div
              className="bg-black/30 backdrop-blur-2xl border border-emerald-500/30 rounded-2xl p-8"
              style={{ boxShadow: '0 0 30px rgba(16, 185, 129, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h2 className="text-3xl font-light text-white mb-6">The 4 Weeks</h2>
              <div className="space-y-6 text-gray-300 font-light">
                <div>
                  <h3 className="text-white text-lg mb-2">Week 1: Pick your AI lane</h3>
                  <p>Videos, agents, automation, or art/content.</p>
                </div>
                <div>
                  <h3 className="text-white text-lg mb-2">Week 2: Build and publish your first offer</h3>
                  <p>Build and publish your first offer in that lane.</p>
                </div>
                <div>
                  <h3 className="text-white text-lg mb-2">Week 3: Connect a simple AI agent or automation</h3>
                  <p>Connect a simple AI agent or automation.</p>
                </div>
                <div>
                  <h3 className="text-white text-lg mb-2">Week 4: Talk to real people and create your weekly routine</h3>
                  <p>Talk to real people, promote, and create your weekly routine.</p>
                </div>
              </div>
            </div>

            <div
              className="bg-black/30 backdrop-blur-2xl border border-teal-500/30 rounded-2xl p-8"
              style={{ boxShadow: '0 0 30px rgba(20, 184, 166, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h2 className="text-3xl font-light text-white mb-6">What's Included</h2>
              <div className="space-y-3 text-gray-300 font-light">
                <p>• Written playbook: Make Money With AI For Beginners</p>
                <p>• Personal AI Money Mentor bot (custom GPT)</p>
                <p>• Future Self SMS agent (daily check-ins)</p>
                <p>• Weekly AI Twin video messages</p>
                <p>• Monthly group Q&A call</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <button
              onClick={() => openChatWithMessage('Tell me more about the 30 Day AI Money Lab.')}
              className="px-10 py-5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-lg rounded-full font-light hover:shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Chat about AI Money Lab
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="https://bebeyonddigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 bg-black/40 backdrop-blur-sm border border-emerald-500/40 text-emerald-300 text-lg rounded-full font-light hover:bg-emerald-500/20 hover:border-emerald-500 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Join AI Money Lab
              <ArrowRight className="w-5 h-5" />
            </a>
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
