import { Calendar } from 'lucide-react';

export function BookWithKristine() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-teal-500/20 to-blue-500/20 mb-6">
              <Calendar className="w-8 h-8 text-teal-400" />
            </div>
            <h1 className="text-6xl font-light text-white mb-6 tracking-wide">
              Book With Kristine
            </h1>
            <p className="text-xl text-gray-400 font-light max-w-3xl mx-auto">
              Choose the kind of support you need right now.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <a
              href="https://calendly.com/bebeyonddigital/free-15-min-session"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/30 backdrop-blur-2xl border border-teal-500/30 rounded-2xl p-8 hover:border-teal-500 hover:bg-black/50 transition-all duration-300 group flex flex-col"
              style={{ boxShadow: '0 0 30px rgba(20, 184, 166, 0.2), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h3 className="text-2xl font-light text-white mb-4">Free 15-Min Clarity Call</h3>
              <p className="text-gray-400 font-light mb-6 flex-grow">
                Quick check-in to ask questions, get clarity, and decide your next step.
              </p>
              <div className="px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white text-center rounded-full font-light hover:shadow-lg hover:shadow-teal-500/50 transition-all">
                Book free 15-min call
              </div>
            </a>

            <a
              href="https://calendly.com/bebeyonddigital/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/30 backdrop-blur-2xl border border-blue-500/30 rounded-2xl p-8 hover:border-blue-500 hover:bg-black/50 transition-all duration-300 group flex flex-col"
              style={{ boxShadow: '0 0 30px rgba(59, 130, 246, 0.2), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h3 className="text-2xl font-light text-white mb-4">30-Min Strategy Session</h3>
              <p className="text-gray-400 font-light mb-6 flex-grow">
                Deeper conversation about your AI Twins, digital products, or AI income plan.
              </p>
              <div className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-center rounded-full font-light hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                Book 30-min session
              </div>
            </a>

            <a
              href="https://calendly.com/bebeyonddigital/ai-twin-class"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/30 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-500 hover:bg-black/50 transition-all duration-300 group flex flex-col"
              style={{ boxShadow: '0 0 30px rgba(6, 182, 212, 0.2), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
            >
              <h3 className="text-2xl font-light text-white mb-4">AI Twin Activation Class</h3>
              <p className="text-gray-400 font-light mb-6 flex-grow">
                Learn how to use your AI Twin for branding, content, and income.
              </p>
              <div className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-center rounded-full font-light hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
                Join AI Twin Class
              </div>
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
