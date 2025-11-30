import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { ChatInterface } from './ChatInterface';

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [initialMessage, setInitialMessage] = useState<string | undefined>();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleQuickMessage = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setInitialMessage(customEvent.detail);
        setIsOpen(true);
      }
    };

    window.addEventListener('openChatWithMessage', handleQuickMessage);

    return () => {
      window.removeEventListener('openChatWithMessage', handleQuickMessage);
    };
  }, []);

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-8 right-8 z-50 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full blur-xl opacity-50 animate-pulse" style={{ animationDuration: '3s' }} />

            <button
              onClick={() => setIsOpen(true)}
              className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-teal-400/50 shadow-2xl shadow-teal-500/50 transition-all hover:scale-110 hover:border-teal-400"
            >
              <img
                src="/9973F514-AC89-4AA8-9CF4-64D86094EC72.png"
                alt="Chat with BeyondAura"
                className="w-full h-full object-cover"
              />
            </button>

            <div className="absolute -top-14 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-light whitespace-nowrap border border-teal-500/30">
              Chat with BeyondAura
            </div>
          </div>
        </div>
      )}

      {isOpen && (
        <div className="fixed bottom-4 md:bottom-8 right-4 md:right-8 left-4 md:left-auto z-50 md:w-[440px] h-[calc(100vh-8rem)] md:h-[650px]">
          <div className="h-full bg-black/20 backdrop-blur-3xl rounded-3xl shadow-2xl border border-teal-500/40 flex flex-col overflow-hidden" style={{ boxShadow: '0 0 80px rgba(20, 184, 166, 0.4), 0 8px 32px rgba(0, 0, 0, 0.5)' }}>
            <div className="flex items-center justify-between p-5 border-b border-teal-500/30 bg-gradient-to-r from-teal-500/10 via-transparent to-blue-500/10">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-full blur-md opacity-50" />
                  <img
                    src="/9973F514-AC89-4AA8-9CF4-64D86094EC72.png"
                    alt="BeyondAura"
                    className="w-12 h-12 rounded-full border-2 border-teal-400/60 relative z-10 object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-white font-light text-lg">Chat with BeyondAura</h3>
                  <p className="text-xs text-gray-300 font-light">
                    <a
                      href="https://elevenlabs.io/app/talk-to?agent_id=agent_9001k2qfcg27fwkrtm58tp4438df"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-400 hover:text-teal-300 transition-colors"
                    >
                      Talk to Aurora via voice
                    </a>
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setInitialMessage(undefined);
                }}
                className="text-gray-400 hover:text-white transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-hidden">
              <ChatInterface initialMessage={initialMessage} inputRef={inputRef} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
