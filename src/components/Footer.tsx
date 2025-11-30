import { Mail, Phone, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-teal-500/10 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-light text-xl">BA</span>
              </div>
              <span className="text-white text-xl font-light">BeyondAura</span>
            </div>
            <p className="text-gray-300 font-light text-sm leading-relaxed">
              Your luxury AI concierge for Be Beyond Digital
            </p>
          </div>

          <div>
            <h3 className="text-white font-light text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="https://bebeyonddigital.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">Main Site</a></li>
              <li><a href="https://bebeyonddigital.com/shop/42a8edb7-f2ad-4fcc-bad5-5c173de8d7d0" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">AI Twins</a></li>
              <li><a href="https://bebeyonddigital.com/shop/ba318034-86ad-4c05-8875-f634ac990bf0" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">DBC Community</a></li>
              <li><a href="https://calendly.com/bebeyonddigital/free-15-min-session" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">Book a Call</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-light text-lg mb-4">Programs</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-300 text-sm font-light">30 Day AI Money Lab</span></li>
              <li><span className="text-gray-300 text-sm font-light">Rise & Grind 90-Day</span></li>
              <li><a href="https://bebeyonddigital.com/shop/e7cffc6d-b209-4ba2-89c2-ab847183f042" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">DBA Volumes</a></li>
              <li><a href="https://bebeyonddigital.com/shop/6c41c97c-3115-4a7b-9140-aa5866e72a2b" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">RBA</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-light text-lg mb-4">Connect</h3>
            <div className="space-y-3">
              <a href="mailto:bebeyonddigital@gmail.com" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">
                <Mail className="w-4 h-4" />
                bebeyonddigital@gmail.com
              </a>
              <div className="flex items-center gap-2 text-gray-300 text-sm font-light">
                <Phone className="w-4 h-4" />
                240.AI.TWINS
              </div>
              <a href="https://t.me/+hJ8dXRRLJko4YzQx" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">
                <MessageCircle className="w-4 h-4" />
                Join Telegram
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-teal-500/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm font-light">
              © 2025 Be Beyond Digital. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="https://www.tiktok.com/@bebeyonddigital" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">TikTok</a>
              <a href="https://www.instagram.com/bebeyonddigital" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">Instagram</a>
              <a href="https://www.facebook.com/kristine.dubose" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors text-sm font-light">Facebook</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
