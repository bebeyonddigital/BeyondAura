import { Users, ArrowRight } from 'lucide-react';

export function Communities() {
  const communities = [
    {
      name: 'DBC (Digital Boss Code)',
      type: 'Ongoing Education',
      price: '$47/month',
      description: 'AI education community with continuous training and support',
      note: 'Kristine is an affiliate, not the owner',
      bestFor: 'Those who want ongoing AI education and community support',
      link: 'https://bebeyonddigital.com/shop/ba318034-86ad-4c05-8875-f634ac990bf0',
      gradient: 'from-teal-500 to-cyan-500'
    },
    {
      name: 'DBA (Digital Boss Academy)',
      type: 'Self-Paced Volumes',
      price: 'Volumes 1-3',
      description: "Kristine's step-by-step digital product curriculum you own forever",
      note: 'One-time purchase per volume',
      bestFor: 'Those who want structured lessons they can keep and review anytime',
      link: 'https://bebeyonddigital.com/shop/e7cffc6d-b209-4ba2-89c2-ab847183f042',
      gradient: 'from-blue-500 to-indigo-500'
    },
    {
      name: 'RBA (Royal Business Academy)',
      type: 'Complete Business System',
      price: 'Business-in-a-Box',
      description: 'MRR-style support with recurring revenue model and complete training',
      note: 'Includes business infrastructure',
      bestFor: 'Those who want a turnkey business system with recurring support',
      link: 'https://bebeyonddigital.com/shop/6c41c97c-3115-4a7b-9140-aa5866e72a2b',
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section id="communities" className="py-24 px-4 relative bg-black">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6 backdrop-blur-sm">
            <Users className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-sm font-light tracking-wide">Communities</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Community</span>
          </h2>
          <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
            Choose the path that fits your learning style and business goals
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {communities.map((community) => (
            <div
              key={community.name}
              className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-teal-500/20 hover:border-teal-500/50 transition-all duration-300 flex flex-col"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${community.gradient} flex items-center justify-center mb-6`}>
                <Users className="w-7 h-7 text-white" />
              </div>

              <div className="mb-4">
                <h3 className="text-2xl font-light text-white mb-2">{community.name}</h3>
                <p className="text-sm text-teal-400 font-light mb-2">{community.type}</p>
                <p className="text-lg text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400 font-light">
                  {community.price}
                </p>
              </div>

              <p className="text-gray-300 font-light mb-4 leading-relaxed">
                {community.description}
              </p>

              <p className="text-sm text-gray-400 font-light italic mb-4">
                {community.note}
              </p>

              <div className="mt-auto">
                <div className="bg-teal-500/5 border border-teal-500/20 rounded-xl p-4 mb-6">
                  <p className="text-xs text-gray-400 font-light mb-1">BEST FOR:</p>
                  <p className="text-sm text-white font-light leading-relaxed">{community.bestFor}</p>
                </div>

                <a
                  href={community.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full font-light hover:shadow-lg hover:shadow-teal-500/50 transition-all"
                >
                  Explore {community.name}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-gray-300 font-light mb-4">Not sure which community is right for you?</p>
          <button className="inline-flex items-center gap-2 px-6 py-3 border border-teal-500/30 text-teal-300 rounded-full font-light hover:bg-teal-500/10 transition-all">
            Ask BeyondAura
          </button>
        </div>
      </div>
    </section>
  );
}
