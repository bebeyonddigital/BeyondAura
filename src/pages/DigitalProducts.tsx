import { BookOpen, Bot, ArrowRight } from 'lucide-react';

export function DigitalProducts() {
  const openChatWithMessage = (message: string) => {
    const event = new CustomEvent('openChatWithMessage', { detail: message });
    window.dispatchEvent(event);
  };

  return (
    <div className="pt-20 min-h-screen">
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 mb-6">
              <BookOpen className="w-8 h-8 text-blue-400" />
            </div>
            <h1 className="text-6xl font-light text-white mb-6 tracking-wide">
              Digital Products & Books
            </h1>
            <p className="text-xl text-gray-400 font-light max-w-3xl mx-auto">
              Guides, prompt books, and blueprints to help you master AI and build digital income.
            </p>
          </div>

          <div className="mb-20">
            <h2 className="text-4xl font-light text-white mb-8 text-center">
              Ebooks & Playbooks
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <a
                href="https://bebeyonddigital.com/shop/5ce2016d-b209-4ba2-89c2-ab847183f042"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black/30 backdrop-blur-2xl border border-blue-500/30 rounded-2xl p-6 hover:border-blue-500 hover:bg-black/50 transition-all duration-300 group"
                style={{ boxShadow: '0 0 30px rgba(59, 130, 246, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all">
                  <BookOpen className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-xl font-light text-white mb-2">AI Twin Prompt Book</h3>
                <p className="text-gray-400 font-light text-sm mb-4">
                  Create stunning AI Twin images with expert prompts.
                </p>
                <span className="inline-flex items-center gap-2 text-blue-400 font-light text-sm group-hover:gap-3 transition-all">
                  View product <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="https://bebeyonddigital.com/shop/e9088ee2-3288-4742-a28a-8e3905ce0b6c"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black/30 backdrop-blur-2xl border border-teal-500/30 rounded-2xl p-6 hover:border-teal-500 hover:bg-black/50 transition-all duration-300 group"
                style={{ boxShadow: '0 0 30px rgba(20, 184, 166, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500/20 to-emerald-500/20 flex items-center justify-center mb-4 group-hover:from-teal-500/30 group-hover:to-emerald-500/30 transition-all">
                  <BookOpen className="w-6 h-6 text-teal-400" />
                </div>
                <h3 className="text-xl font-light text-white mb-2">Be Beyond Digital Blueprint</h3>
                <p className="text-gray-400 font-light text-sm mb-4">
                  Foundation and roadmap for building your digital business.
                </p>
                <span className="inline-flex items-center gap-2 text-teal-400 font-light text-sm group-hover:gap-3 transition-all">
                  View product <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="https://bebeyonddigital.com/shop/3d29e691-f27a-491c-9ee3-6102c999fc68"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black/30 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-6 hover:border-cyan-500 hover:bg-black/50 transition-all duration-300 group"
                style={{ boxShadow: '0 0 30px rgba(6, 182, 212, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:from-cyan-500/30 group-hover:to-blue-500/30 transition-all">
                  <BookOpen className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-light text-white mb-2">How to Create Digital Products</h3>
                <p className="text-gray-400 font-light text-sm mb-4">
                  Step-by-step guide to planning and launching digital products.
                </p>
                <span className="inline-flex items-center gap-2 text-cyan-400 font-light text-sm group-hover:gap-3 transition-all">
                  View product <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="https://bebeyonddigital.com/shop/ca5375ca-7540-40cc-a8af-b5d533d9f268"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black/30 backdrop-blur-2xl border border-emerald-500/30 rounded-2xl p-6 hover:border-emerald-500 hover:bg-black/50 transition-all duration-300 group"
                style={{ boxShadow: '0 0 30px rgba(16, 185, 129, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-4 group-hover:from-emerald-500/30 group-hover:to-teal-500/30 transition-all">
                  <BookOpen className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-light text-white mb-2">The Architecture of Intelligent Creation</h3>
                <p className="text-gray-400 font-light text-sm mb-4">
                  Deeper strategy on using AI to build, create, and automate.
                </p>
                <span className="inline-flex items-center gap-2 text-emerald-400 font-light text-sm group-hover:gap-3 transition-all">
                  View product <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-4xl font-light text-white mb-8 text-center">
              AI Bots & Chatbots
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <a
                href="https://bebeyonddigital.com/shop/d2285623-2e6f-4044-8cde-0fb4db6d60ef"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black/30 backdrop-blur-2xl border border-blue-500/30 rounded-2xl p-8 hover:border-blue-500 hover:bg-black/50 transition-all duration-300 group"
                style={{ boxShadow: '0 0 30px rgba(59, 130, 246, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:from-blue-500/30 group-hover:to-cyan-500/30 transition-all">
                  <Bot className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-2xl font-light text-white mb-3">Prompt Pilot</h3>
                <p className="text-gray-400 font-light mb-6">
                  Advanced prompt engine to plan and build powerful AI flows.
                </p>
                <span className="inline-flex items-center gap-2 text-blue-400 font-light group-hover:gap-4 transition-all">
                  View product <ArrowRight className="w-4 h-4" />
                </span>
              </a>

              <a
                href="https://bebeyonddigital.com/shop/2ad0b330-94ba-4faa-afc3-2c846304b63b"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black/30 backdrop-blur-2xl border border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-500 hover:bg-black/50 transition-all duration-300 group"
                style={{ boxShadow: '0 0 30px rgba(6, 182, 212, 0.15), 0 8px 16px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-4 group-hover:from-cyan-500/30 group-hover:to-teal-500/30 transition-all">
                  <Bot className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-light text-white mb-3">AI Tutor Bot / Custom Chatbot</h3>
                <p className="text-gray-400 font-light mb-6">
                  Prebuilt AI Tutor Bot and custom chatbot builds for your brand.
                </p>
                <span className="inline-flex items-center gap-2 text-cyan-400 font-light group-hover:gap-4 transition-all">
                  View product <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          <div className="max-w-2xl mx-auto text-center p-6 bg-black/20 backdrop-blur-sm border border-teal-500/20 rounded-xl">
            <p className="text-gray-400 font-light text-sm">
              Not sure what to buy? Open the concierge chat and say{' '}
              <button
                onClick={() => openChatWithMessage('Recommend a product for me.')}
                className="text-teal-400 hover:text-teal-300 underline"
              >
                Recommend a product for me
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
