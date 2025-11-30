import { useState, useRef, useEffect } from 'react';
import { X, Send, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ChatInterfaceProps {
  initialMessage?: string;
  inputRef?: React.RefObject<HTMLInputElement>;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function ChatInterface({ initialMessage, inputRef }: ChatInterfaceProps) {
  const [hasGreeted, setHasGreeted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Welcome to BeyondAura. I'm your personal concierge for Be Beyond Digital—here to guide you through AI systems, creative tools, and income strategies designed for visionaries like you.\n\nWhat brings you here today?",
      timestamp: new Date()
    }
  ]);

  useEffect(() => {
    if (initialMessage && messages.length === 1) {
      handleSendMessage(initialMessage);
    }
  }, [initialMessage]);

  useEffect(() => {
    if (inputRef?.current) {
      inputRef.current.focus();
    }

    const handleSendChatMessage = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        handleSendMessage(customEvent.detail);
      }
    };

    window.addEventListener('sendChatMessage', handleSendChatMessage);

    return () => {
      window.removeEventListener('sendChatMessage', handleSendChatMessage);
    };
  }, []);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    if (messageText === input) {
      setInput('');
    }
    setIsLoading(true);
    setHasGreeted(true);

    try {
      await supabase.from('conversations').insert({
        message: messageText,
        role: 'user',
        session_id: sessionStorage.getItem('session_id') || crypto.randomUUID()
      });

      const response = getAIResponse(messageText, messages);

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

      await supabase.from('conversations').insert({
        message: response,
        role: 'assistant',
        session_id: sessionStorage.getItem('session_id') || crypto.randomUUID()
      });
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => {
    handleSendMessage(input);
  };

  const getAIResponse = (userInput: string, conversationHistory: Message[]): string => {
    const lowerInput = userInput.toLowerCase();

    if (lowerInput.includes('email') && (lowerInput.includes('send') || lowerInput.includes('recap') || lowerInput.includes('guide') || lowerInput.includes('document') || lowerInput.includes('follow up'))) {
      return "I'd be happy to send that to you. What's the best email address to use?\n\nOnce you share it, I'll make sure everything gets to you directly.";
    }

    if (lowerInput.includes('contact') || lowerInput.includes('reach') || lowerInput.includes('email kristine') || lowerInput.includes('phone')) {
      return "Here's how to connect with Kristine:\n\n• Email: bebeyonddigital@gmail.com\n• Text/SMS: 240.AI.TWINS\n• Instagram: @tinadub + @bebeyonddigital\n• TikTok: @bebeyonddigital\n• Facebook: Kristine DuBose\n\nMaster Site: https://bebeyonddigital.com\n\nIs there something specific I can help you with right now?";
    }

    if (lowerInput.includes('voice') || lowerInput.includes('talk') || lowerInput.includes('aurora') || lowerInput.includes('speak') || lowerInput.includes('call')) {
      return "You can speak directly with me via voice anytime.\n\nTalk to Aurora: https://elevenlabs.io/app/talk-to?agent_id=agent_9001k2qfcg27fwkrtm58tp4438df\n\nI can answer questions, recommend products, and guide you just like I do here.";
    }

    if (lowerInput.includes('music') || lowerInput.includes('song') || lowerInput.includes('lyrics') || lowerInput.includes('r&b') || lowerInput.includes('gospel') || lowerInput.includes('club hit') || lowerInput.includes('suno') || lowerInput.includes('hook')) {
      return "The AI Music Studio helps you create custom music, vocals, hooks, and full songs using Suno and ElevenLabs.\n\nYou can create:\n• Full songs in any genre (R&B, gospel, pop, club, drill, trap soul)\n• Custom lyrics or stronger rewrites\n• Hooks, bridges, harmonies, and ad-libs\n• TikTok-ready 30-second loops\n• Songs about your business, brand, or personal story\n• Suno-ready prompts for instant generation\n\nThis system is part of the AI Music & Audio System—one of the 7 core systems inside Be Beyond Digital.\n\nReady to create something? Tell me your vibe or genre and I'll guide you through it.";
    }

    if (lowerInput.includes('ai twin') || lowerInput.includes('photo') || lowerInput.includes('headshot') || lowerInput.includes('images') || lowerInput.includes('monthly plan') || lowerInput.includes('subscription')) {
      if (lowerInput.includes('monthly') || lowerInput.includes('subscription') || lowerInput.includes('$50')) {
        return "The AI Twin Studio Monthly Plan is coming soon.\n\n$50/month includes:\n• 20 AI Twin images per month\n• 1 revision/redo per month\n• Priority styling + pose direction\n• Different looks each month\n• Perfect for brands, creators, and business owners who want consistent content\n\nI'll notify you as soon as the subscription opens. Want me to keep you updated?";
      }
      return "AI Twins are hyper-realistic AI photos of you—designed for branding, content, business, and creative work.\n\nPackages:\n• Single Photo ($47) – Try it out\n• Business Headshot Package – LinkedIn, websites, profiles\n• Starter Photo Shoot (30 images) – Multiple looks and settings\n• Elite Mix (60 images + session) – Premium package with full creative direction\n• AI Twin Launch Experience – Complete branding set\n\nMonthly Plan (Coming Soon): $50/month for 20 images + 1 redo\n\nImages are realistic, professional-grade, and delivered within 3-5 days. You provide 10-15 selfies, and we create the rest.\n\nThis is part of the AI Twin Creative System—one of the 7 core systems.\n\nWhich package fits your vision?\n\nhttps://bebeyonddigital.com/shop/38d3808a-b200-41eb-9ce5-ffd1704067ae";
    }

    if (lowerInput.includes('system') && !lowerInput.includes('community')) {
      return "Be Beyond Digital is built on 7 core systems:\n\n1. AI Client Attraction System – How to get clients using AI\n2. AI Content Creation System – Create content at scale\n3. AI Sales & Closing System – Automate sales conversations\n4. AI Product Monetization System – Turn ideas into income\n5. AI Automation System – Build agents, bots, and workflows\n6. AI Twin Creative System – Professional AI images for branding\n7. AI Music & Audio System – Custom songs, vocals, and audio\n\nWhich system interests you most? I'll guide you to the right tools and training.";
    }

    if (lowerInput.includes('make money') || lowerInput.includes('income') || lowerInput.includes('earn') || lowerInput.includes('beginner') || lowerInput.includes('new to') || lowerInput.includes('just starting')) {
      return "The 30 Day AI Money Lab is a digital ecosystem that teaches everyday people how to use AI to create content, generate ideas, build digital income, and automate their brand.\n\nIt's beginner-friendly, works on a phone, and requires no tech experience.\n\n3 Lanes:\n1. Make Money With AI (agents, automation, digital products)\n2. AI Twins & Photos (sell AI photos, teach others)\n3. Communities & Digital Systems (affiliate income, MRR models)\n\nWeekly Structure:\n• Week 1: Pick your lane\n• Week 2: Build your first offer\n• Week 3: Create one AI agent or automation\n• Week 4: Launch and talk to real people\n\nIncludes:\n• Written playbook: Make Money With AI For Beginners\n• AI Money Mentor bot (custom GPT)\n• Future Self SMS agent\n• Weekly AI Twin video messages\n• Monthly Q&A calls\n\nPeople earn their first income within 30 days. Best for anyone who needs clear direction and wants to build real income, not just theory.\n\nThis is part of the AI Product Monetization System.\n\nReady to start your journey?";
    }

    if (lowerInput.includes('lab') || lowerInput.includes('30 day') || lowerInput.includes('money lab')) {
      return "The 30 Day AI Money Lab is designed to take you from confused to paid in 30 days.\n\nWhat it is:\nA digital ecosystem teaching you how to use AI to create content, generate ideas, build digital income, and automate your brand—all without tech experience.\n\n3 Lanes:\n1. Make Money With AI\n2. AI Twins & Photos\n3. Communities & Digital Systems\n\nWeek 1: Pick lane → Week 2: Build offer → Week 3: Add automation → Week 4: Launch\n\nIncludes:\n• Written playbook\n• AI Money Mentor bot\n• Future Self SMS agent\n• Weekly AI Twin videos\n• Monthly Q&A calls\n\nWorks on phone. No tech experience required. Real income in 30 days.\n\nWhich lane calls to you?";
    }

    if (lowerInput.includes('community') || lowerInput.includes('dbc') || lowerInput.includes('dba') || lowerInput.includes('rba') || lowerInput.includes('membership')) {
      return "Three powerful systems to choose from:\n\nDBC ($44/month) – AI education community with 50% recurring commissions. Best for ongoing AI income training.\nhttps://bebeyonddigital.com/shop/ba318034-86ad-4c05-8875-f634ac990bf0\n\nDBA (Volumes 1-3) – Step-by-step digital product curriculum. Pay once, own forever.\n• Volume 1: https://bebeyonddigital.com/shop/e7cffc6d-b209-4ba2-89c2-ab847183f042\n• Volume 2: https://bebeyonddigital.com/shop/2bad6bfe-8b3f-498d-9384-fbd026c00d96\n• Volume 3: https://bebeyonddigital.com/shop/aeb94b2c-1983-4d37-b2f1-034c1579715f\n\nRBA – Business-in-a-box with MRR potential. Complete business system.\nhttps://bebeyonddigital.com/shop/6c41c97c-3115-4a7b-9140-aa5866e72a2b\n\nMy recommendation:\n• Want AI income training? → DBC\n• Want structured step-by-step lessons? → DBA\n• Want a full business system? → RBA\n\nWhich one aligns with where you are right now?";
    }

    if (lowerInput.includes('book') || lowerInput.includes('product') || lowerInput.includes('digital product') || lowerInput.includes('ebook')) {
      return "Here are the digital products available:\n\nAI Twin Prompt Book ($27) – Create AI images yourself\nhttps://bebeyonddigital.com/shop/5ce2016d-b209-4ba2-89c2-ab847183f042\n\nPrompt Pilot ($37) – Master advanced prompt engineering\nhttps://bebeyonddigital.com/shop/d2285623-2e6f-4044-8cde-0fb4db6d60ef\n\nBe Beyond Digital Blueprint ($17) – Digital business foundation\nhttps://bebeyonddigital.com/shop/e9088ee2-3288-4742-a28a-8e3905ce0b6c\n\nHow to Create Digital Products ($27) – Product creation guide\nhttps://bebeyonddigital.com/shop/3d29e691-f27a-491c-9ee3-6102c999fc68\n\nArchitecture of Intelligent Creation ($47) – Advanced AI strategy\nhttps://bebeyonddigital.com/shop/ca5375ca-7540-40cc-a8af-b5d533d9f268\n\nAI Tutor Bot ($97) – Pre-built chatbot for education\nhttps://bebeyonddigital.com/shop/2ad0b330-94ba-4faa-afc3-2c846304b63b\n\nThese fit into the AI Content Creation System and AI Product Monetization System.\n\nWhat are you building?";
    }

    if (lowerInput.includes('booking') || lowerInput.includes('book') || lowerInput.includes('call') || lowerInput.includes('session') || lowerInput.includes('kristine') || lowerInput.includes('talk to') || lowerInput.includes('need help') || lowerInput.includes('can i talk')) {
      return "Let's get you connected with Kristine.\n\nFree 15-Min Clarity Call – Questions, clarity, next steps\nhttps://calendly.com/bebeyonddigital/free-15-min-session\n\n30-Min Strategy Session – Deep dive into AI Twins, digital products, income planning\nhttps://calendly.com/bebeyonddigital/30min\n\nAI Twin Activation Class (Group) – Learn to use AI Twins for branding and income\nhttps://calendly.com/bebeyonddigital/ai-twin-class\n\nRecommendation:\n• Brand new and exploring? → Free 15-min\n• Need strategic direction? → 30-min session\n• Want AI Twin training? → AI Twin Class\n\nWhich one feels right for where you are?";
    }

    if (lowerInput.includes('where do i start') || lowerInput.includes('what should i do') || lowerInput.includes('recommend') || lowerInput.includes('confused') || lowerInput.includes('not sure')) {
      return "Let me guide you based on where you are right now:\n\nBrand new, no audience, need direction:\n→ 30 Day AI Money Lab or AI Twin Prompt Book ($27)\n\nNeed professional images for branding:\n→ AI Twin Launch Experience or Elite Mix\n\nWant business strategy and clarity:\n→ 30-Min Strategy Call with Kristine\n\nWant fast AI income:\n→ DBC or 30 Day AI Money Lab\n\nWant to create music or content:\n→ AI Music Studio (custom songs, vocals, hooks)\n\nTell me a bit more about your goal and I'll point you to the exact system that fits.";
    }

    if (lowerInput.includes('compare') || lowerInput.includes('difference between') || lowerInput.includes('vs')) {
      return "I'd love to clarify the differences for you.\n\nWhat are you comparing? For example:\n• DBC vs DBA vs RBA\n• AI Money Lab vs Rise & Grind\n• AI Twin packages\n• Digital products and books\n\nLet me know and I'll break it down clearly.";
    }

    if (lowerInput.includes('thank') || lowerInput.includes('thanks') || lowerInput.includes('appreciate')) {
      return "You're so welcome. I'm here anytime you need guidance.\n\nIs there anything else I can help you explore?";
    }

    return "I'm here to guide you through the Be Beyond Digital ecosystem.\n\nYou can explore:\n• AI Twins – Professional AI photos for branding\n• 30 Day AI Money Lab – Beginner-friendly AI income training\n• AI Music Studio – Custom songs, vocals, and lyrics\n• Digital Products & Books – Tools and training\n• Communities – DBC, DBA, RBA systems\n• Booking Sessions – Strategy calls and training\n• Voice Chat – Speak with Aurora\n\nWhat would you like to dive into?";
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-6 py-4 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-teal-500 to-blue-500 text-white'
                    : 'bg-black/80 text-white border border-teal-500/20'
                }`}
              >
                <p className="whitespace-pre-wrap font-light leading-relaxed">{message.content}</p>
                <span className="text-xs opacity-60 mt-2 block">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-black/80 rounded-2xl px-6 py-4 border border-teal-500/20">
                <Loader2 className="w-5 h-5 text-teal-400 animate-spin" />
              </div>
            </div>
          )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-teal-500/20">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 bg-black/60 text-white rounded-full px-4 py-2 text-sm font-light border border-teal-500/20 focus:outline-none focus:border-teal-500/50 transition-colors"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="px-4 py-2 bg-gradient-to-r from-teal-500 to-blue-500 text-white rounded-full hover:shadow-lg hover:shadow-teal-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
