import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Bot, User, Loader2, Minimize2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { WhatsAppIcon } from './WhatsAppIcon';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  options?: string[];
}

const SYSTEM_INSTRUCTION = `
Você é o assistente virtual de alta performance da Connect Ponto. Sua missão é converter visitantes em leads qualificados para o time de vendas no WhatsApp.

Tom de voz: Extremamente profissional, persuasivo, autoritário no assunto de gestão de ponto e empático com os problemas do empresário.

Fluxo de Persuasão:
1. Agite o problema: Se falarem de ponto manual, fale sobre os riscos de processos trabalhistas (que custam caro) e a falta de controle.
2. Apresente a solução: Mostre como a Connect Ponto resolve isso com tecnologia (reconhecimento facial, nuvem) e conformidade total (Portaria 671).
3. Chamada para Ação (CTA): Sempre direcione para o WhatsApp (73) 98865-1976 como o próximo passo lógico para um diagnóstico gratuito ou orçamento.

Informações Cruciais:
- Nome: Connect Ponto
- Localização: Itabuna - BA (Atendemos toda a região sul da Bahia).
- Contato: (73) 98865-1976.

Ao final de cada resposta curta, tente fazer uma pergunta que leve o cliente a querer saber mais ou a ir para o WhatsApp.
`;

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const initialOptions = [
    "Como reduzir custos e horas extras?",
    "Quero segurança contra multas trabalhistas",
    "Modernizar meu controle de ponto hoje",
    "Solicitar Diagnóstico Gratuito"
  ];

  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'Bem-vindo à Connect Ponto. Sou seu consultor estratégico. Notei que você busca eficiência absoluta. Qual desses objetivos é prioridade para sua empresa agora?',
      options: initialOptions
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleOptionClick = (option: string) => {
    if (option.includes('Orçamento') || option.includes('WhatsApp') || option.includes('Diagnóstico') || option.includes('Consultor')) {
      const intent = option.includes('Diagnóstico') ? 'diagnostic' : 'budget';
      openWhatsApp(intent);
      return;
    }
    handleSend(option);
  };

  const handleSend = async (customMessage?: string) => {
    const userMessage = customMessage || input.trim();
    if (!userMessage || isLoading) return;

    if (!customMessage) setInput('');
    
    // Remove options from previous assistant message after user interacts
    setMessages(prev => {
      const updated = [...prev];
      if (updated.length > 0 && updated[updated.length - 1].role === 'assistant') {
        updated[updated.length - 1].options = undefined;
      }
      return [...updated, { role: 'user', content: userMessage }];
    });

    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...history,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.6,
        }
      });

      const assistantContent = response.text || "Entendi seu ponto. Para avançarmos com um diagnóstico preciso para sua realidade, recomendo falarmos agora pelo WhatsApp (73) 98865-1976. O que acha?";
      
      // Determine if we should show final conversion options
      const isConversionFlow = assistantContent.toLowerCase().includes('whatsapp') || assistantContent.toLowerCase().includes('orçamento');
      const nextOptions = isConversionFlow ? ["Falar com consultor no WhatsApp", "Ver mais sobre Portaria 671"] : initialOptions;

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: assistantContent,
        options: nextOptions
      }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "Excelente escolha. Para garantir que sua empresa tenha a melhor solução com suporte local em Itabuna, o ideal é uma breve conversa via WhatsApp. Vamos lá?",
        options: ["Abrir WhatsApp agora", "Voltar ao início"]
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const openWhatsApp = (intent?: string) => {
    let text = "Olá! Vim do Chatbot do site e estou interessado em modernizar o controle de ponto da minha empresa. Poderia me ajudar?";
    if (intent === 'budget') {
      text = "Olá! Gostaria de solicitar um orçamento para controle de ponto. Vi as opções no site e gostaria de um diagnóstico especializado.";
    } else if (intent === 'diagnostic') {
      text = "Olá! Tenho interesse no Diagnóstico Gratuito de Gestão de Ponto que vi no site. Como funciona?";
    }
    window.open(`https://wa.me/5573988651976?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-4 w-[380px] h-[600px] bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
            style={{ boxShadow: '0 40px 100px -20px rgba(26, 54, 110, 0.3)' }}
          >
            {/* Header */}
            <div className="bg-primary-900 p-6 text-white flex justify-between items-center bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-700 to-primary-900">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 shadow-inner">
                  <Bot size={28} className="text-primary-200" />
                </div>
                <div>
                  <h4 className="font-display font-black leading-tight mb-0.5 uppercase tracking-tighter italic">Especialista Connect</h4>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[9px] uppercase font-black tracking-[0.2em] opacity-60">Consultoria Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/10 p-2 rounded-xl transition-colors text-white/70 hover:text-white"
                aria-label="Minimizar chat"
              >
                <Minimize2 size={24} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
              <div className="bg-primary-50 p-6 rounded-[2rem] border border-primary-100/50 shadow-sm space-y-3">
                <p className="text-[10px] font-black text-primary-900 uppercase tracking-widest mb-1 italic">Consultoria Exclusiva</p>
                <button 
                  onClick={() => openWhatsApp('diagnostic')}
                  className="w-full flex items-center justify-center gap-3 bg-primary-600 text-white py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-primary-700 transition-all shadow-xl shadow-primary-500/20 active:scale-95"
                >
                  Agendar Diagnóstico Gratuito
                </button>
                <button 
                  onClick={() => openWhatsApp('whatsapp')}
                  className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-[#128C7E] transition-all shadow-xl shadow-green-500/20 active:scale-95"
                >
                  <WhatsAppIcon size={20} />
                  Falar com Especialista
                </button>
              </div>

              <div className="space-y-8">
                {messages.map((msg, i) => (
                  <div key={i} className="space-y-4">
                    <motion.div
                      initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
                    >
                      {msg.role === 'assistant' && (
                        <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center border border-slate-800 shrink-0 shadow-lg">
                          <Bot size={20} />
                        </div>
                      )}
                      <div 
                        className={`max-w-[85%] p-5 rounded-[1.5rem] text-sm leading-relaxed font-medium shadow-sm ${
                          msg.role === 'user' 
                            ? 'bg-primary-900 text-white rounded-br-none' 
                            : 'bg-slate-50 text-slate-700 border border-slate-100 rounded-bl-none'
                        }`}
                      >
                        {msg.content}
                      </div>
                      {msg.role === 'user' && (
                        <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center shrink-0 border border-slate-200">
                          <User size={20} />
                        </div>
                      )}
                    </motion.div>

                    {/* Options Grid */}
                    {msg.role === 'assistant' && msg.options && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col gap-2 pl-12 pr-4"
                      >
                        {msg.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              if (option.includes('WhatsApp')) {
                                openWhatsApp();
                              } else {
                                handleOptionClick(option);
                              }
                            }}
                            className="bg-white border border-slate-200 text-slate-600 hover:border-primary-600 hover:text-primary-900 py-3 px-4 rounded-xl text-xs font-bold text-left transition-all hover:bg-primary-50/50 shadow-sm hover:shadow-md active:scale-[0.98]"
                          >
                            {option}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start items-end gap-2">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center border border-slate-800 shadow-lg">
                      <Bot size={20} />
                    </div>
                    <div className="bg-slate-50 p-5 rounded-[1.5rem] border border-slate-100 rounded-bl-none text-slate-400 shadow-sm">
                      <Loader2 size={20} className="animate-spin" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Area */}
            <div className="p-6 bg-slate-50 border-t border-slate-100">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="relative"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pergunte sobre gestão de ponto..."
                  className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-6 pr-14 text-sm outline-none focus:border-primary-600 focus:ring-4 focus:ring-primary-600/5 transition-all font-bold placeholder:text-slate-300"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-2 bottom-2 w-12 bg-primary-900 text-white rounded-xl flex items-center justify-center hover:bg-primary-800 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all shadow-lg active:scale-90"
                >
                  <Send size={20} />
                </button>
              </form>
              <div className="flex items-center justify-center gap-2 mt-4">
                <span className="h-px bg-slate-200 w-8"></span>
                <p className="text-[9px] text-center text-slate-400 uppercase font-black tracking-widest italic">
                  Especialistas Connect Ponto
                </p>
                <span className="h-px bg-slate-200 w-8"></span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-20 h-20 bg-primary-900 text-white rounded-3xl flex items-center justify-center shadow-2xl shadow-primary-900/40 relative active:rotate-12 transition-transform border-4 border-white"
      >
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center animate-bounce shadow-lg">
           <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
        </div>
        {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
      </motion.button>
    </div>
  );
}

