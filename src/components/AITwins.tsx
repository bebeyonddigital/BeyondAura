import { Camera, Sparkles } from 'lucide-react';

export function AITwins() {
  const packages = [
    {
      name: 'Business Headshots',
      description: 'Professional AI headshots for LinkedIn, websites, and business profiles.',
      link: 'https://bebeyonddigital.com/shop/42a8edb7-f2ad-4fcc-bad5-5c173de8d7d0'
    },
    {
      name: 'Starter Shoot',
      description: 'Multiple AI-generated looks and settings to build your visual brand.',
      link: 'https://bebeyonddigital.com/shop/42a8edb7-f2ad-4fcc-bad5-5c173de8d7d0'
    },
    {
      name: 'Lifestyle Package',
      description: 'Full lifestyle shoot with diverse settings, outfits, and scenarios.',
      link: 'https://bebeyonddigital.com/shop/42a8edb7-f2ad-4fcc-bad5-5c173de8d7d0'
    },
    {
      name: 'Elite/Mix Package',
      description: 'Premium collection with 50+ images across multiple themes and styles.',
      link: 'https://bebeyonddigital.com/shop/42a8edb7-f2ad-4fcc-bad5-5c173de8d7d0'
    },
    {
      name: 'Single Photo',
      description: 'Try AI Twins with one professional photo—perfect for testing the quality.',
      link: 'https://bebeyonddigital.com/shop/42a8edb7-f2ad-4fcc-bad5-5c173de8d7d0'
    },
    {
      name: 'AI Twin Activation Class',
      description: 'Live training to create your own AI Twin images anytime you need them.',
      link: 'https://calendly.com/bebeyonddigital/ai-twin-class'
    }
  ];

  return (
    <section id="ai-twins" className="py-24 px-4 relative bg-black">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6 backdrop-blur-sm">
            <Camera className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-sm font-light tracking-wide">AI Twins</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Professional AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Photos</span>
          </h2>
          <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
            AI-generated professional photos for business, branding, and content creation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className="group bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-teal-500/20 hover:border-teal-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-teal-500/50 transition-shadow">
                <Sparkles className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-xl font-light text-white mb-3">{pkg.name}</h3>
              <p className="text-gray-300 font-light mb-6 leading-relaxed min-h-[3rem]">
                {pkg.description}
              </p>

              <a
                href={pkg.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full font-light text-sm hover:shadow-lg hover:shadow-teal-500/50 transition-all"
              >
                View Package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
