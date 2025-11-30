import { BookOpen, Users, Zap, TrendingUp, Bot, Calendar } from 'lucide-react';

export function ProductShowcase() {
  const categories = [
    {
      icon: Zap,
      title: 'AI Twins',
      description: 'Professional AI-generated photos for business, social media, and personal branding',
      items: ['Business Headshots', 'Lifestyle Packages', 'Premium Shoots', 'AI Twin Prompt Book'],
      link: 'https://bebeyonddigital.com/shop/42a8edb7-f2ad-4fcc-bad5-5c173de8d7d0',
      gradient: 'from-teal-500 to-cyan-500'
    },
    {
      icon: TrendingUp,
      title: 'Money Programs',
      description: 'Structured paths to build AI income streams and digital assets',
      items: ['30 Day AI Money Lab', 'Rise & Grind 90-Day Builder', 'Money Mentor Bot', 'Future Self SMS'],
      gradient: 'from-blue-500 to-indigo-500'
    },
    {
      icon: BookOpen,
      title: 'Digital Products',
      description: 'Books, guides, and blueprints for building your AI-powered business',
      items: ['AI Twin Prompt Book', 'Digital Blueprint E-book', 'Create Digital Products', 'Architecture of Creation'],
      link: 'https://bebeyonddigital.com/shop/5ce2016d-b209-4ba2-89c2-ab847183f042',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Communities',
      description: 'Exclusive memberships for ongoing support and education',
      items: ['DBC (Digital Boss Code)', 'DBA (Boss Academy)', 'RBA (Royal Business)', 'Telegram Group'],
      link: 'https://bebeyonddigital.com/shop/ba318034-86ad-4c05-8875-f634ac990bf0',
      gradient: 'from-amber-500 to-orange-500'
    },
    {
      icon: Bot,
      title: 'AI Bots & Tools',
      description: 'Custom GPTs and AI agents to accelerate your work',
      items: ['AI Tutor Bot', 'Prompt Pilot', 'Custom GPT Builds', 'Voice Agent'],
      link: 'https://bebeyonddigital.com/shop/2ad0b330-94ba-4faa-afc3-2c846304b63b',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Calendar,
      title: 'Sessions & Classes',
      description: 'Live guidance and training with Kristine',
      items: ['Free 15-Min Call', '30-Min Strategy', 'AI Twin Class', 'Custom Consultations'],
      link: 'https://calendly.com/bebeyonddigital/free-15-min-session',
      gradient: 'from-rose-500 to-red-500'
    }
  ];

  return (
    <section id="products" className="py-24 px-4 relative bg-black">

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Everything You Need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Thrive</span>
          </h2>
          <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
            Navigate the complete Be Beyond Digital ecosystem with clarity and confidence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="group bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-teal-500/20 hover:border-teal-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl font-light text-white mb-3">{category.title}</h3>
                <p className="text-gray-300 font-light mb-6 leading-relaxed min-h-[3rem]">{category.description}</p>

                <ul className="space-y-2 mb-6">
                  {category.items.map((item) => (
                    <li key={item} className="text-white font-light text-sm flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category.gradient}`}></span>
                      {item}
                    </li>
                  ))}
                </ul>

                {category.link && (
                  <a
                    href={category.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-teal-400 font-light text-sm hover:text-teal-300 transition-colors"
                  >
                    Explore →
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-300 font-light mb-6">Not sure where to start?</p>
          <a
            href="https://bebeyonddigital.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full font-light text-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all"
          >
            Visit Main Site
          </a>
        </div>
      </div>
    </section>
  );
}
