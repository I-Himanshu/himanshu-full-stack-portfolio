
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import { generateChatResponse, isGeminiEnabled } from '../services/gemini';
import type { ChatMessage } from '../types';
import { logEvent } from '../services/analytics';
import { PREDEFINED_CHAT_RESPONSES } from '../constants';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm Himanshu's AI assistant. Ask me anything about his projects, skills, or experience.", timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleToggle = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    logEvent('toggle_chat', newState ? 'open' : 'close');
  };

  const handleQuickAction = (action: keyof typeof PREDEFINED_CHAT_RESPONSES) => {
    const labels: Record<string, string> = {
      skills: "What are your skills?",
      projects: "Tell me about your projects.",
      about: "Tell me about yourself.",
      contact: "How can I contact you?"
    };
    
    const userText = labels[action];
    const responseText = PREDEFINED_CHAT_RESPONSES[action];

    const userMsg: ChatMessage = { role: 'user', text: userText, timestamp: new Date() };
    const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: new Date() };

    setMessages(prev => [...prev, userMsg, aiMsg]);
    
    // Log the interaction including response
    logEvent('chat_quick_action', action, { 
      question: userText,
      // Truncate response slightly to avoid URL length issues if necessary, though most browsers handle 2k+ chars
      response: responseText.substring(0, 500) 
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input;
    // Log initial attempt
    logEvent('chat_message_sent', 'user', { length: userText.length.toString() });

    const userMsg: ChatMessage = { role: 'user', text: userText, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Convert internal messages to Gemini history format
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await generateChatResponse(userMsg.text, history);
      
      const aiMsg: ChatMessage = { 
        role: 'model', 
        text: responseText || "I couldn't process that right now.", 
        timestamp: new Date() 
      };
      
      setMessages(prev => [...prev, aiMsg]);
      
      // Log successful response
      logEvent('chat_response_received', 'model', {
        input: userText.substring(0, 100),
        response: (responseText || "").substring(0, 500)
      });
      
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I ran into an issue.", timestamp: new Date() }]);
      logEvent('chat_error', 'api_fail', { error: String(error) });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 rounded-2xl border border-neutral-700 bg-neutral-900 shadow-2xl overflow-hidden flex flex-col h-[500px] animate-in slide-in-from-bottom-10 fade-in duration-300">
          {/* Header */}
          <div className="flex items-center justify-between bg-neutral-800 p-4 border-b border-neutral-700">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-500/20 p-2 rounded-full">
                <Sparkles size={18} className="text-indigo-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">Ask about Himanshu</h3>
                <p className="text-xs text-neutral-400">
                  {isGeminiEnabled ? 'Powered by Gemini' : 'Automated Assistant'}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-neutral-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-900/95">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex items-start gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-neutral-700' : 'bg-indigo-900/50'}`}>
                  {msg.role === 'user' ? <User size={14} className="text-neutral-300" /> : <Bot size={14} className="text-indigo-400" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-neutral-800 text-white rounded-tr-sm' 
                    : 'bg-indigo-900/20 text-indigo-100 border border-indigo-500/10 rounded-tl-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {/* Quick Actions / Predefined Options */}
            {(!isGeminiEnabled || messages.length === 1) && !isLoading && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button 
                  onClick={() => handleQuickAction('skills')} 
                  className="p-2 text-xs border border-neutral-700 rounded-lg text-neutral-300 hover:bg-neutral-800 hover:text-indigo-400 transition-colors text-left"
                >
                  🛠️ Skills
                </button>
                <button 
                  onClick={() => handleQuickAction('projects')} 
                  className="p-2 text-xs border border-neutral-700 rounded-lg text-neutral-300 hover:bg-neutral-800 hover:text-indigo-400 transition-colors text-left"
                >
                  🚀 Projects
                </button>
                <button 
                  onClick={() => handleQuickAction('about')} 
                  className="p-2 text-xs border border-neutral-700 rounded-lg text-neutral-300 hover:bg-neutral-800 hover:text-indigo-400 transition-colors text-left"
                >
                  👨‍💻 About Me
                </button>
                <button 
                  onClick={() => handleQuickAction('contact')} 
                  className="p-2 text-xs border border-neutral-700 rounded-lg text-neutral-300 hover:bg-neutral-800 hover:text-indigo-400 transition-colors text-left"
                >
                  📧 Contact
                </button>
              </div>
            )}

            {isLoading && (
              <div className="flex items-start gap-2">
                 <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-indigo-900/50">
                   <Bot size={14} className="text-indigo-400" />
                 </div>
                 <div className="bg-indigo-900/20 px-4 py-3 rounded-2xl rounded-tl-sm border border-indigo-500/10">
                   <div className="flex gap-1">
                     <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                     <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                     <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></span>
                   </div>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          {isGeminiEnabled ? (
            <form onSubmit={handleSubmit} className="p-3 bg-neutral-800 border-t border-neutral-700 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-neutral-900 border border-neutral-700 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button 
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-2 rounded-full transition-colors flex items-center justify-center w-10 h-10"
              >
                <Send size={16} />
              </button>
            </form>
          ) : (
            <div className="p-3 bg-neutral-800 border-t border-neutral-700 text-center">
              <p className="text-xs text-neutral-500">
                Live chat is offline. Please select a topic above.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={handleToggle}
        className={`group relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
          isOpen ? 'bg-neutral-800 rotate-90 text-white' : 'bg-indigo-600 hover:bg-indigo-500 hover:scale-105 text-white'
        }`}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        {!isOpen && (
          <span className="absolute right-0 top-0 -mr-1 -mt-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-400"></span>
          </span>
        )}
      </button>
    </div>
  );
};

export default ChatWidget;