import { TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';

export function RiseGrind() {
  const deliverables = [
    '3 books published',
    '3 PLR products created',
    '3 songs on Suno (public)',
    '3 T-shirt designs on Etsy',
    '1 affiliate product promoted',
    '1 notary business running'
  ];

  return (
    <section id="rise-grind" className="py-24 px-4 relative bg-black">
      <div className="absolute inset-0">
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6 backdrop-blur-sm">
            <TrendingUp className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-sm font-light tracking-wide">Rise & Grind 90</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Rise & Grind <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">90-Day Builder</span>
          </h2>
          <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto leading-relaxed">
            For serious creators ready to build multiple published assets in 90 days—books, products, designs, and revenue streams.
          </p>
        </div>

        <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-teal-500/20">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-light text-white mb-6">By Day 90, You'll Have</h3>
              <div className="space-y-3">
                {deliverables.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0" />
                    <p className="text-white font-light">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-light text-white mb-6">90-Day Structure</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-teal-500 to-blue-500 flex items-center justify-center text-white text-sm font-light">
                      1
                    </div>
                    <h4 className="text-lg text-white font-light">Month 1: Foundation</h4>
                  </div>
                  <p className="text-gray-300 font-light text-sm pl-10">
                    Start one of each asset—lay the groundwork for all tracks.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-teal-500 to-blue-500 flex items-center justify-center text-white text-sm font-light">
                      2
                    </div>
                    <h4 className="text-lg text-white font-light">Month 2: Completion</h4>
                  </div>
                  <p className="text-gray-300 font-light text-sm pl-10">
                    Finish all 3 in each track—books, PLR, songs, shirts.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-teal-500 to-blue-500 flex items-center justify-center text-white text-sm font-light">
                      3
                    </div>
                    <h4 className="text-lg text-white font-light">Month 3: Traffic & Systems</h4>
                  </div>
                  <p className="text-gray-300 font-light text-sm pl-10">
                    Promote and automate—drive traffic and build repeatable systems.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-teal-500/5 border border-teal-500/20 rounded-xl">
            <p className="text-white font-light text-center mb-2">
              This is for builders who want real published work, not just ideas.
            </p>
            <p className="text-sm text-gray-300 font-light text-center">
              If you're not sure, start with the 30 Day AI Money Lab first, then level up to Rise & Grind 90.
            </p>
          </div>

          <div className="text-center pt-8">
            <button className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full font-light text-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all">
              Learn About Rise & Grind 90
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
