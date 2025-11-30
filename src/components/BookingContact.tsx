import { Calendar, Phone, Mail, MessageCircle } from 'lucide-react';

export function BookingContact() {
  const bookingOptions = [
    {
      name: 'AI Twin Class',
      description: 'Live training to create your own AI Twin images',
      duration: 'Live Class',
      icon: Calendar,
      link: 'https://calendly.com/bebeyonddigital/ai-twin-class',
      gradient: 'from-teal-500 to-cyan-500'
    },
    {
      name: '30-Min Strategy Session',
      description: 'Deep dive strategy and personalized guidance',
      duration: '$97',
      icon: Calendar,
      link: 'https://calendly.com/bebeyonddigital/30min',
      gradient: 'from-blue-500 to-indigo-500'
    },
    {
      name: 'Free 15-Min Call',
      description: 'Perfect if you\'re new and want to explore',
      duration: 'Free',
      icon: Calendar,
      link: 'https://calendly.com/bebeyonddigital/free-15-min-session',
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section id="booking-contact" className="py-24 px-4 relative bg-black">
      <div className="absolute inset-0">
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6 backdrop-blur-sm">
            <Calendar className="w-4 h-4 text-teal-400" />
            <span className="text-teal-300 text-sm font-light tracking-wide">Book & Connect</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Work with <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-400">Kristine</span>
          </h2>
          <p className="text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
            Choose the session that fits your needs—from quick clarity calls to strategic deep dives
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {bookingOptions.map((option) => {
            const Icon = option.icon;
            return (
              <div
                key={option.name}
                className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 border border-teal-500/20 hover:border-teal-500/50 transition-all duration-300 flex flex-col"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${option.gradient} flex items-center justify-center mb-6`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-light text-white mb-2">{option.name}</h3>
                <p className="text-sm text-teal-400 font-light mb-4">{option.duration}</p>
                <p className="text-gray-300 font-light mb-6 flex-grow leading-relaxed">
                  {option.description}
                </p>

                <a
                  href={option.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-block text-center px-6 py-3 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full font-light hover:shadow-lg hover:shadow-teal-500/50 transition-all"
                >
                  Book Now
                </a>
              </div>
            );
          })}
        </div>

        <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-teal-500/20">
          <h3 className="text-2xl font-light text-white mb-8 text-center">Stay Connected</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href="mailto:bebeyonddigital@gmail.com"
              className="flex flex-col items-center gap-3 p-6 rounded-xl border border-teal-500/20 hover:border-teal-500/50 hover:bg-teal-500/5 transition-all"
            >
              <Mail className="w-8 h-8 text-teal-400" />
              <span className="text-white font-light text-center">Email</span>
              <span className="text-xs text-gray-400 font-light text-center">bebeyonddigital@gmail.com</span>
            </a>

            <a
              href="tel:240.AI.TWINS"
              className="flex flex-col items-center gap-3 p-6 rounded-xl border border-teal-500/20 hover:border-teal-500/50 hover:bg-teal-500/5 transition-all"
            >
              <Phone className="w-8 h-8 text-teal-400" />
              <span className="text-white font-light text-center">Call/Text</span>
              <span className="text-xs text-gray-400 font-light text-center">240.AI.TWINS</span>
            </a>

            <a
              href="https://t.me/+hJ8dXRRLJko4YzQx"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 rounded-xl border border-teal-500/20 hover:border-teal-500/50 hover:bg-teal-500/5 transition-all"
            >
              <MessageCircle className="w-8 h-8 text-teal-400" />
              <span className="text-white font-light text-center">Telegram</span>
              <span className="text-xs text-gray-400 font-light text-center">Join Community</span>
            </a>

            <a
              href="https://bebeyonddigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 rounded-xl border border-teal-500/20 hover:border-teal-500/50 hover:bg-teal-500/5 transition-all"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-light text-sm">BD</span>
              </div>
              <span className="text-white font-light text-center">Main Site</span>
              <span className="text-xs text-gray-400 font-light text-center">bebeyonddigital.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
