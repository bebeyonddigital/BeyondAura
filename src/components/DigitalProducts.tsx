import { BookOpen, Lightbulb } from 'lucide-react';

export function DigitalProducts() {
  const products = [
    {
      name: 'AI Twin Prompt Book',
      description: 'Master prompts to create stunning AI images anytime',
      price: '$27',
      link: 'https://bebeyonddigital.com/shop/5ce2016d-b209-4ba2-89c2-ab847183f042'
    },
    {
      name: 'Be Beyond Digital Blueprint',
      description: 'Foundation ebook for building your digital business',
      price: '$17',
      link: 'https://bebeyonddigital.com/shop/5ce2016d-b209-4ba2-89c2-ab847183f042'
    },
    {
      name: 'How to Create Digital Products',
      description: 'Step-by-step guide to creating products that sell',
      price: '$27',
      link: 'https://bebeyonddigital.com/shop/5ce2016d-b209-4ba2-89c2-ab847183f042'
    },
    {
      name: 'Architecture of Intelligent Creation',
      description: 'Advanced AI strategy for serious creators',
      price: '$47',
      link: 'https://bebeyonddigital.com/shop/5ce2016d-b209-4ba2-89c2-ab847183f042'
    },
    {
      name: 'Prompt Pilot',
      description: 'Master prompt engineering for any AI tool',
      price: '$37',
      link: 'https://bebeyonddigital.com/shop/5ce2016d-b209-4ba2-89c2-ab847183f042'
    }
  ];

  return (
    <section id="digital-products" className="py-24 px-4 relative bg-black">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6 backdrop-blur-sm">
            <BookOpen className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-sm font-light tracking-wide">Digital Products</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Books, Guides & <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Blueprints</span>
          </h2>
          <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
            Proven frameworks and strategies to build your AI-powered business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 border border-teal-500/20 hover:border-teal-500/50 transition-all duration-300 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-xl font-light text-white mb-2">{product.name}</h3>
              <p className="text-gray-300 font-light text-sm mb-4 flex-grow leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-light text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">
                  {product.price}
                </span>
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full font-light text-sm hover:shadow-lg hover:shadow-teal-500/50 transition-all"
                >
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
