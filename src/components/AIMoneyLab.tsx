import { Zap, BookOpen, Bot, MessageSquare, Video, ArrowRight } from 'lucide-react';

export function AIMoneyLab() {
  return (
    <section id="money-lab" className="py-24 px-4 relative bg-black">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6 backdrop-blur-sm">
            <Zap className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-sm font-light tracking-wide">30 Day AI Money Lab</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            From Confused to <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Getting Paid</span>
          </h2>
          <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed">
            A clear 30-day path to your first AI income stream—choose your lane, build your offer, and start getting paid.
          </p>
        </div>

        <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-teal-500/20">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-light text-white mb-6">What's Included</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-light">Written Playbook</p>
                    <p className="text-sm text-gray-300 font-light">"Make Money With AI For Beginners" ebook</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Bot className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-light">AI Money Mentor Bot</p>
                    <p className="text-sm text-gray-300 font-light">Custom GPT for daily guidance and strategy</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-light">Future You SMS</p>
                    <p className="text-sm text-gray-300 font-light">Daily check-ins from your future self</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Video className="w-5 h-5 text-teal-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-light">Weekly Video Messages</p>
                    <p className="text-sm text-gray-300 font-light">AI Twin videos with progress updates</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-light text-white mb-6">The 30-Day Path</h3>
              <div className="space-y-4">
                <div className="pl-4 border-l-2 border-teal-500/30">
                  <p className="text-sm text-teal-400 font-light mb-1">Week 1</p>
                  <p className="text-white font-light">Pick your AI lane: videos, agents, automation, or art/content</p>
                </div>
                <div className="pl-4 border-l-2 border-teal-500/30">
                  <p className="text-sm text-teal-400 font-light mb-1">Week 2</p>
                  <p className="text-white font-light">Build and publish your first offer in that lane</p>
                </div>
                <div className="pl-4 border-l-2 border-teal-500/30">
                  <p className="text-sm text-teal-400 font-light mb-1">Week 3</p>
                  <p className="text-white font-light">Connect a simple AI agent or automation</p>
                </div>
                <div className="pl-4 border-l-2 border-teal-500/30">
                  <p className="text-sm text-teal-400 font-light mb-1">Week 4</p>
                  <p className="text-white font-light">Talk to real people and create your weekly routine</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-6 border-t border-teal-500/20">
            <button className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full font-light text-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all">
              Enter AI Money Lab
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
