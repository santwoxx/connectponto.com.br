import { motion, AnimatePresence } from 'motion/react';
/**
 * SITE BY NATAN MARINHO
 * CONTACT: 73991422872
 */

import { 
  Clock, 
  ShieldCheck, 
  FileText, 
  Cloud, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Menu, 
  X,
  ChevronRight,
  MonitorCheck,
  Users,
  Settings2,
  AlertTriangle,
  Zap,
  Instagram,
  ArrowRight
} from 'lucide-react';
import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import ChatBot from './components/ChatBot';
import { WhatsAppIcon } from './components/WhatsAppIcon';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const NAV_LINKS = [
    { label: "Início", href: "#inicio" },
    { label: "Soluções", href: "#solucoes" },
    { label: "Diferenciais", href: "#beneficios" },
    { label: "Contato", href: "#contato" },
  ];

  const BRANDS = [
    "Control iD", "Evo", "EzPoint Web", "Topdata", "Secullum"
  ];

  const SERVICES = [
    {
      title: "Relógio de Ponto Eletrônico (REP)",
      desc: "Equipamentos homologados pela Portaria 671 do MTE e certificados pelo INMETRO. Segurança jurídica total para sua empresa em Itabuna.",
      icon: Clock
    },
    {
      title: "Controle de Acesso Biométrico",
      desc: "Soluções corporativas com reconhecimento facial de última geração para áreas restritas e condomínios.",
      icon: ShieldCheck
    },
    {
      title: "Gestão de Ponto Digital",
      desc: "Controle de jornada via REP, Celular ou Web. Ideal para trabalho presencial ou home office com validade jurídica.",
      icon: MonitorCheck
    },
    {
      title: "Tecnologia em Nuvem",
      desc: "Gestão eficiente via EzPoint Web. Acesse as informações da sua empresa de qualquer lugar.",
      icon: Cloud
    },
    {
      title: "Relatórios de RH",
      desc: "Insights automáticos para otimizar a produtividade e eliminar erros de fechamento de folha.",
      icon: FileText
    },
    {
      title: "Suporte Técnico",
      desc: "Manutenção especializada e suporte local ágil em Itabuna e toda a região baiana.",
      icon: Settings2
    }
  ];

  const BENEFITS = [
    "Certificados Portaria 671 (MTE)",
    "Controle preciso via Facial e Biometria",
    "Relatórios para Folha em 1 Clique",
    "Suporte Local em Itabuna e Ilhéus",
    "Gestão em Nuvem 24/7",
    "Conformidade Jurídica Total"
  ];

  const [formData, setFormData] = useState({ name: '', email: '', company: '', employees: '', message: '' });
  const [formErrors, setFormErrors] = useState({ name: '', email: '', company: '', employees: '', message: '' });
  const [formTouched, setFormTouched] = useState({ name: false, email: false, company: false, employees: false, message: false });

  const whatsappLink = `https://wa.me/5573988651976?text=${encodeURIComponent("Olá! Gostaria de uma consultoria gratuita sobre soluções de Controle de Ponto e Acesso.")}`;

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const phone = "5573988651976";
    const text = `🚀 *NOVA SOLICITAÇÃO DE CONSULTORIA*\n\n*Nome:* ${formData.name}\n*E-mail:* ${formData.email}\n*Empresa:* ${formData.company}\n*Porte:* ${formData.employees} funcionários\n\n*Mensagem:* ${formData.message}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const validateField = (name: string, value: string) => {
    if (name === 'name') {
      if (!value) return 'O nome é obrigatório';
      if (value.length < 3) return 'Nome muito curto';
    }
    if (name === 'email') {
      if (!value) return 'O e-mail é obrigatório';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return 'Insira um e-mail válido';
    }
    if (name === 'company') {
      if (!value) return 'O nome da empresa é obrigatório';
    }
    if (name === 'employees') {
      if (!value) return 'O número de funcionários é obrigatório';
    }
    if (name === 'message') {
      if (!value) return 'A mensagem é obrigatória';
      if (value.length < 10) return 'A mensagem deve ser mais detalhada';
    }
    return '';
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formTouched[name as keyof typeof formTouched]) {
      setFormErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleInputBlur = (name: string) => {
    setFormTouched(prev => ({ ...prev, [name]: true }));
    setFormErrors(prev => ({ ...prev, [name]: validateField(name, formData[name as keyof typeof formData]) }));
  };

  useEffect(() => {
    // Brand Watermark in Console
    console.log(
      "%c🚀 Site desenvolvido por Natan Marinho",
      "color: #1a366e; font-size: 20px; font-weight: bold; font-family: sans-serif; text-shadow: 2px 2px 0px #eee; padding: 10px;"
    );
    console.log(
      "%cContato: (73) 99142-2872",
      "color: #444; font-size: 14px; font-style: italic; padding: 5px;"
    );
  }, []);

  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setIsVisible(true);
    }, 1000); // Fast but premium feel
    return () => clearTimeout(timer);
  }, []);

  const [activeTab, setActiveTab] = useState('presencial');

  const MODALITIES = [
    { id: 'presencial', label: 'Presencial', desc: 'Registro rápido, via biometria facial ou digital, ideal para indústrias e comércio com ponto fixo.', visual: 'Bio facial' },
    { id: 'externo', label: 'Externo', desc: 'Controle geolocalizado para frotas e equipes de campo, garantindo que o ponto seja batido no local correto.', visual: 'GPS Map' },
    { id: 'home', label: 'Home Office', desc: 'Marcação via web ou aplicativo com reconhecimento facial, perfeito para o trabalho remoto com segurança.', visual: 'Web App' },
    { id: 'hibrido', label: 'Híbrido', desc: 'A versatilidade total para empresas que alternam entre o presencial e o remoto sem perder o controle.', visual: 'Multi-device' }
  ];

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[1000] bg-slate-950 flex flex-col items-center justify-center"
        >
          <div className="relative w-32 h-32 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-4 border-primary-500/10 rounded-[2.5rem]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 border-2 border-primary-500/30 rounded-[1.5rem]"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Clock className="text-primary-500" size={40} />
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <h2 className="text-white font-display font-black text-xl uppercase tracking-[1em] mb-2 italic">Connect Ponto</h2>
            <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden mx-auto">
               <motion.div
                 initial={{ width: 0 }}
                 animate={{ width: "100%" }}
                 transition={{ duration: 1.5, ease: "easeInOut" }}
                 className="h-full bg-primary-500 shadow-[0_0_15px_rgba(184,139,32,0.8)]"
               />
            </div>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div 
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="min-h-screen bg-white noise-panel"
        >
          {/* Navigation - Geometric Balance Style */}
      <header 
        className={`fixed top-0 w-full z-[100] transition-all duration-500 ease-in-out ${
          isScrolled ? 'bg-white/90 backdrop-blur-xl border-b border-slate-100 py-3 shadow-lg' : 'bg-white border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex justify-between items-center text-primary-900">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center group cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img 
              src="https://i.ibb.co/DfrvvK9b/connect-ponto-logo.png" 
              alt="Connect Ponto Logo" 
              className="h-16 md:h-24 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-12 items-center text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.href}
                href={link.href} 
                className={`relative group transition-colors duration-300 ${link.label === 'Início' ? 'text-primary-600' : 'hover:text-primary-600'}`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-[2px] bg-primary-600 transition-all duration-500 ${link.label === 'Início' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </a>
            ))}
          </nav>

          {/* CTA / Menu Button */}
          <div className="flex items-center gap-4 lg:gap-6">
            <a 
              href="https://wa.me/5573988651976" 
              target="_blank"
              className="hidden sm:flex items-center gap-2 border-2 border-primary-600 text-primary-600 px-6 py-3 text-[10px] font-black uppercase tracking-widest hover:bg-primary-50 transition-all rounded-full"
            >
              Área do Cliente
            </a>
            <a 
              href={whatsappLink} 
              target="_blank"
              className="hidden lg:flex items-center gap-2 bg-primary-600 text-white px-8 py-3.5 text-[10px] font-black uppercase tracking-widest hover:bg-primary-700 transition-all shadow-xl hover:-translate-y-1 rounded-full"
            >
              Consultoria Grátis <ArrowRight size={14} />
            </a>
            
            <button 
              className="relative w-12 h-12 flex items-center justify-center text-primary-900 rounded-full hover:bg-slate-100 transition-colors z-[110]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isMenuOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-0 bg-white z-[105] flex flex-col pt-32 px-12 md:hidden"
            >
              <div className="flex flex-col gap-8">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-4xl font-black uppercase italic tracking-tighter text-slate-900 flex items-center justify-between group"
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" size={32} />
                  </motion.a>
                ))}
              </div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-auto pb-12 space-y-8"
              >
                <div className="h-px bg-slate-100 w-full"></div>
                <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Atendimento Imediato</p>
                  <a 
                    href="https://api.whatsapp.com/send?phone=5573988651976" 
                    className="flex items-center gap-4 text-2xl font-black text-primary-600 italic"
                  >
                    (73) 98865-1976
                  </a>
                </div>
                <div className="flex gap-4">
                  <a href="https://www.instagram.com/connect_ponto/" target="_blank" className="w-12 h-12 bg-slate-50 flex items-center justify-center rounded-xl text-primary-900 border border-slate-100">
                    <Instagram size={24} />
                  </a>
                  <a href="https://api.whatsapp.com/send?phone=5573988651976" target="_blank" className="w-12 h-12 bg-primary-900 flex items-center justify-center rounded-xl text-white">
                    <MessageCircle size={24} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 flex flex-col pt-32">
        {/* Hero Section - Refactored for High Density */}
        <section id="inicio" className="relative px-6 md:px-12 lg:px-24 pb-20">
          <div className="max-w-[1800px] mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="z-10"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-50 text-primary-700 text-[10px] font-black uppercase tracking-[0.2em] mb-8 rounded-full border border-primary-100">
                  <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></div>
                  Controle de ponto, tratamento e cálculo de horas
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] mb-8 tracking-tighter uppercase italic">
                  Plataforma de <br />
                  <span className="text-primary-600">Ponto com</span> <br />
                  <span className="text-primary-500">Excelência.</span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-500 leading-relaxed max-w-xl mb-12 font-medium">
                  O sistema de ponto eletrônico da Connect Ponto simplifica processos, elimina retrabalho e ajuda o RH a focar no que realmente importa: <span className="text-slate-900 font-bold">pessoas</span>.
                </p>
                <div className="flex flex-col sm:flex-row gap-5">
                  <a 
                    href={whatsappLink}
                    target="_blank"
                    className="group px-12 py-7 bg-primary-900 text-white font-black rounded-2xl shadow-2xl hover:bg-primary-950 transition-all text-center flex items-center justify-center gap-4 uppercase tracking-widest text-xs"
                  >
                    Solicitar demonstração
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>

              <div className="relative hidden lg:block">
                <div className="absolute -inset-20 bg-primary-600/5 rounded-full blur-3xl"></div>
                <div className="relative z-10 glass-card p-4 rounded-[3rem] shadow-2xl border-white/50 bg-white/20 backdrop-blur-sm overflow-hidden">
                   <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden bg-slate-900">
                      {/* Abstract Visual Representation of the App */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-slate-900"></div>
                      <div className="absolute top-10 left-10 right-10 bottom-10 border border-white/10 rounded-2xl flex items-center justify-center">
                         <div className="text-center space-y-6">
                            <div className="w-24 h-24 bg-white/10 rounded-3xl mx-auto flex items-center justify-center text-white">
                               <Clock size={48} />
                            </div>
                            <div className="space-y-2">
                               <div className="h-2 w-32 bg-white/20 rounded-full mx-auto"></div>
                               <div className="h-2 w-24 bg-white/10 rounded-full mx-auto"></div>
                            </div>
                            <div className="pt-8">
                               <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 text-xs font-bold rounded-full text-white uppercase italic">
                                  Registro Seguro
                               </div>
                            </div>
                         </div>
                      </div>
                      {/* Floating UI Elements */}
                      <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-1/4 -right-8 p-6 bg-white shadow-2xl rounded-3xl border border-slate-50 flex items-center gap-4"
                      >
                         <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center font-black">
                            98%
                         </div>
                         <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Precisão</p>
                            <p className="text-sm font-black text-slate-900 italic">Cálculos OK</p>
                         </div>
                      </motion.div>
                   </div>
                </div>
              </div>
            </div>

            {/* Icon Grid Features - Inspired by reference */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mt-24">
              {[
                { icon: Clock, label: "Registro de Ponto" },
                { icon: ShieldCheck, label: "Medidas Antifraude" },
                { icon: Zap, label: "Cálculos Automáticos" },
                { icon: Users, label: "Fechamento Colaborativo" },
                { icon: FileText, label: "Gestão de Custos" },
                { icon: Instagram, label: "Gestão de Férias" },
                { icon: Settings2, label: "Gestão de Tarefas" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-primary-100 transition-all text-center space-y-4 group cursor-default"
                >
                  <div className="w-12 h-12 bg-slate-50 text-slate-400 group-hover:bg-primary-50 group-hover:text-primary-600 rounded-xl flex items-center justify-center mx-auto transition-colors">
                    <item.icon size={24} />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest leading-tight text-slate-600">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Improved Trust Section */}
        <section className="py-24 bg-slate-50 overflow-hidden">
          <div className="max-w-[1800px] mx-auto px-6">
            <h2 className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-16 italic">Empresas que confiam na Connect Ponto</h2>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
               {BRANDS.map((brand) => (
                 <span key={brand} className="text-3xl md:text-5xl font-display font-black text-slate-400 hover:text-primary-900 transition-all cursor-default scale-90 hover:scale-100">
                   {brand}
                 </span>
               ))}
            </div>
          </div>
        </section>

        {/* Video Presentation Section - Intro */}
        <section className="py-24 bg-white border-b border-slate-50 px-0 md:px-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 px-6 md:px-2">
              <div className="text-xs font-black text-primary-600 uppercase tracking-[0.4em] mb-4">Sobre Nós</div>
              <h2 className="text-4xl md:text-6xl text-slate-900 font-black italic uppercase tracking-tighter mb-6">Conheça a Connect Ponto</h2>
              <p className="text-slate-500 max-w-2xl mx-auto font-medium">Entenda como transformamos a gestão de pessoas e a segurança jurídica de empresas em Itabuna e região através da tecnologia.</p>
            </div>
            
            <div className="relative aspect-video md:rounded-[2.5rem] overflow-hidden shadow-2xl md:border-8 border-white/50 bg-slate-100 mx-auto w-full">
              <iframe 
                src="https://player.vimeo.com/video/1189545519?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;loop=1" 
                frameBorder="0" 
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write" 
                className="absolute inset-0 w-full h-full"
                title="Conheça a Connect Ponto"
              ></iframe>
            </div>
          </div>
        </section>

        {/* Modalities Section - Inspired by reference */}
        <section className="py-32 bg-white px-6 md:px-12 lg:px-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tighter italic">A plataforma mais completa para qualquer modelo de trabalho</h2>
              <p className="text-slate-500 font-medium max-w-2xl mx-auto">Processos modernos, inteligentes e diversificados feitos para que a sua gestão se destaque ainda mais.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-4">
                {MODALITIES.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left p-8 rounded-3xl transition-all duration-500 border-l-4 ${
                      activeTab === tab.id 
                        ? 'bg-slate-50 border-primary-600 shadow-sm' 
                        : 'border-transparent hover:bg-slate-50/50'
                    }`}
                  >
                    <h3 className={`text-2xl font-black mb-2 transition-colors ${activeTab === tab.id ? 'text-primary-900' : 'text-slate-400'}`}>
                      {tab.label}
                    </h3>
                    <p className={`text-sm font-medium transition-opacity duration-500 ${activeTab === tab.id ? 'opacity-100 italic' : 'opacity-0 h-0 hidden lg:block'}`}>
                      {tab.desc}
                    </p>
                  </button>
                ))}
              </div>

              <div className="relative aspect-square md:aspect-video lg:aspect-square bg-slate-50 rounded-[3rem] overflow-hidden shadow-inner flex items-center justify-center border border-slate-100">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="p-12 text-center"
                  >
                    <div className="w-32 h-32 bg-white rounded-3xl shadow-2xl mx-auto mb-8 flex items-center justify-center text-primary-600 border border-slate-50">
                       {MODALITIES.find(t => t.id === activeTab)?.id === 'presencial' && <Clock size={64} />}
                       {MODALITIES.find(t => t.id === activeTab)?.id === 'externo' && <MapPin size={64} />}
                       {MODALITIES.find(t => t.id === activeTab)?.id === 'home' && <MonitorCheck size={64} />}
                       {MODALITIES.find(t => t.id === activeTab)?.id === 'hibrido' && <Users size={64} />}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-600">Visualização Sugestiva</span>
                    <h4 className="text-4xl font-black text-slate-900 mt-4 uppercase italic tracking-tighter">
                      {MODALITIES.find(t => t.id === activeTab)?.visual}
                    </h4>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Section - High Visual */}
        <section className="py-32 bg-slate-950 px-0 md:px-12 lg:px-24 relative overflow-hidden text-white">
           <div className="absolute top-0 left-0 w-96 h-96 bg-primary-600/10 blur-[150px] rounded-full"></div>
           <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10 px-6 md:px-0">
             <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="space-y-8 lg:scale-110 lg:origin-right -mx-6 md:mx-0"
             >
                <div className="relative aspect-video md:rounded-3xl overflow-hidden shadow-2xl md:border-4 border-white/10 mb-8 w-full">
                  <iframe 
                    src="https://player.vimeo.com/video/1189545519?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;loop=1" 
                    frameBorder="0" 
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write" 
                    className="absolute inset-0 w-full h-full"
                    title="Segurança e Praticidade Connect Ponto"
                  ></iframe>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-8 bg-white/5 border border-white/10 rounded-3xl group hover:bg-white/10 transition-all">
                    <AlertTriangle className="text-red-400 mb-4" size={32} />
                    <h3 className="text-xl font-black mb-4 uppercase italic tracking-tighter">Ponto Manual</h3>
                    <ul className="space-y-3 text-slate-400 text-xs font-bold uppercase tracking-tighter">
                      <li className="flex gap-2">✕ Erros de fechamento</li>
                      <li className="flex gap-2">✕ Passivos judiciais</li>
                      <li className="flex gap-2">✕ Fraudes fáceis</li>
                    </ul>
                  </div>
                  <div className="p-8 bg-primary-900/40 border border-primary-500/30 rounded-3xl group shadow-[0_30px_60px_-15px_rgba(184,139,32,0.3)] backdrop-blur-sm">
                    <Zap className="text-primary-400 mb-4" size={32} />
                    <h3 className="text-xl font-black mb-4 uppercase italic tracking-tighter">Connect Ponto</h3>
                    <ul className="space-y-3 text-white text-xs font-bold uppercase tracking-tighter">
                      <li className="flex gap-2">✓ Automação erro zero</li>
                      <li className="flex gap-2">✓ Segurança jurídica</li>
                      <li className="flex gap-2">✓ Gestão em nuvem</li>
                    </ul>
                  </div>
                </div>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
             >
                <div className="text-xs font-black text-primary-400 uppercase tracking-[0.4em] mb-6">Segurança e Praticidade</div>
                <h2 className="text-5xl md:text-7xl mb-8 font-black leading-[0.9] tracking-tighter uppercase italic">
                   Chega de <br />
                   <span className="text-primary-600">Planilhas e</span> <br />
                   Mentiras.
                </h2>
                <p className="text-lg text-slate-400 leading-relaxed mb-12 font-medium">
                   Cada marcação é validada automaticamente. Estamos 100% em conformidade com a Portaria 671 do MTE, garantindo que você nunca mais seja pego de surpresa.
                </p>
                <a 
                  href={whatsappLink} 
                  target="_blank"
                  className="inline-flex items-center gap-6 bg-white text-primary-900 px-12 py-7 font-black uppercase tracking-widest text-[11px] rounded-full hover:bg-primary-50 transition-all shadow-2xl hover:-translate-y-2"
                >
                  Saber mais sobre registro seguro
                  <ArrowRight size={18} />
                </a>
             </motion.div>
           </div>
        </section>

        {/* Services - Clean Geometric Grid */}
        <section id="solucoes" className="py-24 md:py-32 bg-white px-6 md:px-12 lg:px-24 border-t border-slate-50 geometric-pattern">
          <div className="max-w-[1600px] mx-auto">
            <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <div className="text-xs font-black text-primary-600 uppercase tracking-[0.4em] mb-4">Soluções Corporativas</div>
                <h2 className="text-5xl md:text-7xl text-slate-900 leading-[0.9] font-black italic tracking-tighter uppercase">
                  Gestão Inteligente de <br/>Ponto & Acesso na Bahia
                </h2>
              </div>
              <p className="text-slate-500 font-bold max-w-sm mb-2 text-sm leading-relaxed uppercase tracking-tighter italic">
                Soluções homologadas pela Portaria 671 MTE para empresas em Itabuna que buscam segurança jurídica e produtividade.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {SERVICES.map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="glass-card p-10 md:p-14 group hover:shadow-[0_40px_80px_-15px_rgba(26,54,110,0.15)] transition-all duration-700 rounded-[2rem] border-slate-100/50"
                >
                  <div className="flex justify-between items-start mb-12">
                    <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center group-hover:bg-primary-600 group-hover:-rotate-12 transition-all duration-700 shadow-xl">
                      <service.icon size={32} strokeWidth={1.5} />
                    </div>
                    <span className="text-slate-100 font-black text-7xl group-hover:text-primary-50 transition-colors pointer-events-none italic tracking-tighter">0{i+1}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl mb-6 text-slate-900 uppercase tracking-tighter font-black group-hover:text-primary-600 transition-colors italic leading-none">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm md:text-base font-medium">
                    {service.desc}
                  </p>
                  <div className="mt-10 pt-10 border-t border-slate-50 flex items-center gap-3 text-primary-900 font-black text-xs uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                    Saber Mais <ChevronRight size={16} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits - High Contrast geometric */}
        <section id="beneficios" className="grid lg:grid-cols-2 bg-slate-950 text-white min-h-[800px]">
          <div className="p-8 md:p-16 lg:p-32 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 blur-[120px] rounded-full"></div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-5xl md:text-7xl lg:text-8xl mb:8 md:mb-16 leading-[0.9] font-black italic tracking-tighter uppercase">
                A Elite <br />
                <span className="text-primary-600">do Ponto.</span>
              </h2>
              <div className="space-y-px mt-12 md:mt-24">
                {BENEFITS.map((benefit, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="py-6 border-b border-white/5 last:border-0 flex items-center gap-8 group hover:pl-6 transition-all duration-500 cursor-default"
                  >
                    <span className="text-primary-600 font-black text-3xl italic">0{i+1}</span>
                    <span className="text-xl md:text-2xl font-bold text-slate-300 group-hover:text-white transition-colors">{benefit}</span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-16 md:mt-24 flex flex-col md:flex-row items-center gap-8">
                <a 
                  href="https://api.whatsapp.com/send?phone=5573988651976" 
                  target="_blank"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-6 bg-primary-600 text-white px-12 py-8 font-black uppercase tracking-[0.2em] text-xs hover:bg-primary-500 transition-all shadow-[0_30px_60px_-15px_rgba(37,99,235,0.4)] hover:-translate-y-2"
                >
                  <MessageCircle size={24} />
                  Fechar Serviço
                  <ArrowRight size={20} />
                </a>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Atendimento VIP</span>
                  <span className="text-lg font-black text-white italic">(73) 98865-1976</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="relative overflow-hidden bg-slate-900 border-l border-white/5 hidden lg:block">
            <div className="absolute inset-0 bg-[radial-gradient(square_at_center,_var(--tw-gradient-stops))] from-primary-600/30 to-transparent"></div>
            <div className="h-full flex items-center justify-center p-24">
               <div className="w-full flex-col gap-12 flex">
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="h-48 bg-white/5 border border-white/10 flex items-center px-16 gap-12 hover:bg-white/10 transition-all duration-700 group cursor-default"
                  >
                    <span className="text-8xl font-black italic opacity-20 group-hover:opacity-100 transition-opacity">CERT.</span>
                    <span className="text-2xl font-black uppercase tracking-[0.3em] group-hover:text-primary-400 transition-colors">INMETRO</span>
                  </motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="h-48 bg-primary-600 border border-white/10 flex items-center px-16 gap-12 rotate-1 shadow-2xl group cursor-default"
                  >
                    <span className="text-8xl font-black italic opacity-30 group-hover:opacity-100 transition-opacity">MTE</span>
                    <span className="text-2xl font-black uppercase tracking-[0.3em] group-hover:tracking-[0.4em] transition-all">PORTARIA 671</span>
                  </motion.div>
               </div>
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-24 bg-white border-y border-slate-100 overflow-hidden relative">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 text-center md:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 group"
            >
              <div className="text-7xl md:text-8xl font-black italic text-primary-900 leading-none group-hover:scale-110 transition-transform duration-500 origin-left">+300</div>
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Empresas na Região</h4>
                <p className="text-sm font-bold text-slate-500 leading-relaxed italic">Líder em implantação de ponto no Sul da Bahia.</p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-6 group md:border-x border-slate-100 md:px-12"
            >
              <div className="text-7xl md:text-8xl font-black italic text-primary-900 leading-none group-hover:scale-110 transition-transform duration-500 origin-left">0%</div>
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Risco Jurídico</h4>
                <p className="text-sm font-bold text-slate-500 leading-relaxed italic">Eliminamos erros de marcação e fraudes em pontos manuais.</p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-6 group"
            >
              <div className="text-7xl md:text-8xl font-black italic text-primary-900 leading-none group-hover:scale-110 transition-transform duration-500 origin-left">24h</div>
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Gestão em Nuvem</h4>
                <p className="text-sm font-bold text-slate-500 leading-relaxed italic">Relatórios gerenciais disponíveis instantaneamente em qualquer lugar.</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Success Cases - Inspired by reference */}
        <section className="py-32 bg-white px-6 md:px-12 lg:px-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <div className="text-xs font-black text-primary-600 uppercase tracking-[0.4em] mb-4">Cases de Sucesso</div>
              <h2 className="text-4xl md:text-6xl text-slate-900 font-black italic tracking-tighter uppercase mb-6">Mais de 300 empresas escolhem a Connect Ponto</h2>
              <p className="text-slate-500 font-medium max-w-2xl mx-auto italic">Aqui, cada solução é feita para quem busca resultado de verdade.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                { 
                  stat: "100%", 
                  label: "Cortes de erros manuais", 
                  quote: "Mudar para a Connect Ponto foi a melhor decisão para o nosso RH. A facilidade de fechar a folha é impressionante.",
                  company: "Posto Shell Itabuna"
                },
                { 
                  stat: "67%", 
                  label: "Redução no tempo de gestão", 
                  quote: "Tínhamos centenas de inconsistências semanais. Hoje, o sistema resolve quase tudo sozinho.",
                  company: "Clínica Vida Ilhéus"
                },
                { 
                  stat: "100%", 
                  label: "Respaldo jurídico total", 
                  quote: "Relatórios confiáveis e claros. Sinto total segurança em qualquer fiscalização ou processo.",
                  company: "Construtora Bahia"
                }
              ].map((item, i) => (
                <div key={i} className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:border-primary-200 hover:bg-white transition-all duration-500 group">
                  <div className="text-6xl font-black italic text-primary-600 mb-4 group-hover:scale-110 transition-transform origin-left">{item.stat}</div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-8">{item.label}</h4>
                  <p className="text-slate-600 font-medium italic mb-10 leading-relaxed">"{item.quote}"</p>
                  <div className="flex items-center gap-4 border-t border-slate-100 pt-8">
                     <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-black text-xs">CP</div>
                     <span className="text-xs font-black uppercase tracking-widest text-slate-900">{item.company}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-20 text-center">
               <a href={whatsappLink} target="_blank" className="inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.3em] text-primary-600 hover:text-primary-900 transition-colors group">
                  Ver todos os cases <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
               </a>
            </div>
          </div>
        </section>

        {/* FAQ Section - Inspired by reference */}
        <section className="py-24 bg-slate-50 px-6 md:px-12 lg:px-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tighter italic">Dúvidas?<br/><span className="text-primary-600">A Connect Ponto te ajuda!</span></h2>
              <p className="text-slate-500 font-medium">Confira as respostas para as perguntas que mais recebemos.</p>
            </div>

            <div className="space-y-4">
              {[
                { 
                  q: "O que é a Connect Ponto?", 
                  a: "A Connect Ponto é um sistema de ponto eletrônico que automatiza o controle de jornada e a gestão de horas trabalhadas em Itabuna e região. Com diferentes formas de registro, como aplicativo ou dispositivos físicos, nossa plataforma é 100% aderente à Portaria 671 do MTE."
                },
                { 
                  q: "Como funciona o registro de ponto digital?", 
                  a: "Nosso sistema permite registro via app ou navegador, usando biometria facial, QR Code ou PIN com geolocalização e prova de vida, garantindo segurança total contra fraudes."
                },
                { 
                  q: "Está de acordo com a legislação?", 
                  a: "Sim. Nossas soluções são 100% homologadas pela Portaria 671 do Ministério do Trabalho e Emprego, oferecendo segurança jurídica plena para sua empresa."
                },
                { 
                  q: "Funciona offline?", 
                  a: "Sim! Nosso aplicativo permite a marcação de ponto mesmo sem internet, sincronizando os dados automaticamente assim que a conexão for restabelecida."
                }
              ].map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group">
                  <button className="w-full p-8 text-left flex justify-between items-center group-hover:bg-slate-50 transition-colors">
                    <span className="font-black uppercase tracking-tighter text-slate-900 italic">{faq.q}</span>
                    <ChevronRight size={20} className="text-primary-600" />
                  </button>
                  <div className="px-8 pb-8 text-slate-500 font-medium text-sm leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 p-10 bg-slate-950 border border-primary-900/30 rounded-[2.5rem] text-center text-white relative overflow-hidden">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-600/10 to-transparent"></div>
               <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-8 relative z-10">Ainda tem dúvidas? Fale com nosso time agora!</h3>
               <a href={whatsappLink} target="_blank" className="inline-flex items-center gap-4 bg-primary-600 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-primary-500 transition-all shadow-xl relative z-10">
                  Falar com a Connect Ponto <MessageCircle size={16} />
               </a>
            </div>
          </div>
        </section>

        {/* Contact/Footer mix */}
        <section id="contato" className="py-24 md:py-32 bg-white px-6 md:px-12 lg:px-24 overflow-hidden">
          <div className="max-w-[1600px] mx-auto grid lg:grid-cols-2 gap-24 lg:gap-40 items-start">
            <div className="space-y-16">
              <div>
                <div className="text-xs font-black text-primary-600 uppercase tracking-[0.4em] mb-6">Atendimento Presencial & Digital</div>
                <h2 className="text-6xl md:text-8xl mb-12 italic font-black uppercase tracking-tighter leading-[0.9]">
                  Fale com <br />
                  <span className="text-primary-600">Itabuna.</span>
                </h2>
              </div>
              
              <div className="space-y-10">
                <a href="tel:5573988651976" className="flex items-center gap-8 group">
                  <div className="w-16 h-16 border border-slate-100 flex items-center justify-center rounded-2xl text-primary-900 group-hover:bg-primary-900 group-hover:text-white transition-all duration-500 shadow-sm">
                    <Phone size={28} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">WhatsApp / Central</span>
                    <p className="text-2xl md:text-3xl font-black italic group-hover:text-primary-600 transition-colors uppercase tracking-tighter">(73) 98865-1976</p>
                  </div>
                </a>
                <a href="https://www.instagram.com/connect_ponto/" target="_blank" className="flex items-center gap-8 group">
                  <div className="w-16 h-16 border border-slate-100 flex items-center justify-center rounded-2xl text-primary-900 group-hover:bg-primary-900 group-hover:text-white transition-all duration-500 shadow-sm">
                    <Instagram size={28} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Instagram Oficial</span>
                    <p className="text-2xl md:text-3xl font-black italic group-hover:text-primary-600 transition-colors uppercase tracking-tighter">@connect_ponto</p>
                  </div>
                </a>
                <div className="flex items-center gap-8 group">
                  <div className="w-16 h-16 border border-slate-100 flex items-center justify-center rounded-2xl text-primary-900 shadow-sm">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Endereço Estratégico</span>
                    <p className="text-lg md:text-xl font-bold leading-tight italic text-slate-600">Praça Otávio Mangabeira, Ed. Davino Alves, 102<br/>Centro, Itabuna - BA</p>
                  </div>
                </div>
              </div>

              <div className="p-10 border-l-4 border-primary-600 bg-slate-50 font-display italic text-xl text-slate-500 uppercase tracking-widest font-black leading-none py-14">
                Liderança em <br/>
                Controle de Ponto <br/>
                no Sul da Bahia.
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-600 -z-10 rounded-full opacity-10 animate-pulse"></div>
              <div className="glass-card p-8 md:p-16 rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(26,54,110,0.25)] bg-white border-slate-100/50">
                <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-10 text-slate-900">Solicitar Demonstração Gratuita em Itabuna</h3>
                <form className="space-y-10" onSubmit={handleFormSubmit}>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-900 flex justify-between">
                      Nome do Decisor
                      {formTouched.name && !formErrors.name && <span className="text-green-500 uppercase">Verificado</span>}
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      onBlur={() => handleInputBlur('name')}
                      placeholder="Ex: João Silva"
                      className={`w-full bg-white border-b-2 px-0 py-5 outline-none transition-all font-bold text-xl placeholder:text-slate-200 ${
                        formTouched.name 
                          ? formErrors.name ? 'border-red-500' : 'border-primary-600'
                          : 'border-slate-100 focus:border-primary-600'
                      }`} 
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-900 flex justify-between">
                        E-mail Corporativo
                        {formTouched.email && !formErrors.email && <span className="text-green-500 uppercase">OK</span>}
                      </label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onBlur={() => handleInputBlur('email')}
                        placeholder="contato@empresa.com"
                        className={`w-full bg-white border-b-2 px-0 py-5 outline-none transition-all font-bold text-xl placeholder:text-slate-200 ${
                          formTouched.email 
                            ? formErrors.email ? 'border-red-500' : 'border-primary-600'
                            : 'border-slate-100 focus:border-primary-600'
                        }`} 
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-900 flex justify-between">
                        Empresa
                        {formTouched.company && !formErrors.company && <span className="text-green-500 uppercase">OK</span>}
                      </label>
                      <input 
                        type="text" 
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        onBlur={() => handleInputBlur('company')}
                        placeholder="Nome da sua Empresa"
                        className={`w-full bg-white border-b-2 px-0 py-5 outline-none transition-all font-bold text-xl placeholder:text-slate-200 ${
                          formTouched.company 
                            ? formErrors.company ? 'border-red-500' : 'border-primary-600'
                            : 'border-slate-100 focus:border-primary-600'
                        }`} 
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-900 flex justify-between">
                      Escala da Operação
                      {formTouched.employees && !formErrors.employees && <span className="text-green-500 uppercase">OK</span>}
                    </label>
                    <select 
                      name="employees"
                      value={formData.employees}
                      onChange={handleInputChange}
                      onBlur={() => handleInputBlur('employees')}
                      className={`w-full bg-white border-b-2 px-0 py-5 outline-none transition-all font-black text-xl appearance-none cursor-pointer ${
                        formTouched.employees 
                          ? formErrors.employees ? 'border-red-500' : 'border-primary-600'
                          : 'border-slate-100 focus:border-primary-600'
                      }`}
                    >
                      <option value="">Selecione o porte</option>
                      <option value="1-10">1 a 10 funcionários</option>
                      <option value="11-50">11 a 50 funcionários</option>
                      <option value="51-200">51 a 200 funcionários</option>
                      <option value="200+">Mais de 200 funcionários</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-900 flex justify-between">
                      Descreva sua Necessidade
                      {formTouched.message && !formErrors.message && <span className="text-green-500 uppercase">OK</span>}
                    </label>
                    <textarea 
                      rows={2} 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      onBlur={() => handleInputBlur('message')}
                      placeholder="Quais desafios sua gestão busca superar agora?" 
                      className={`w-full bg-white border-b-2 px-0 py-5 outline-none transition-all font-bold text-xl placeholder:text-slate-200 resize-none ${
                        formTouched.message 
                          ? formErrors.message ? 'border-red-500' : 'border-primary-600'
                          : 'border-slate-100 focus:border-primary-600'
                      }`}
                    ></textarea>
                  </div>
                  <button 
                    disabled={Object.values(formErrors).some(err => err !== '') || !formData.name || !formData.email || !formData.company || !formData.employees || !formData.message}
                    className="w-full py-8 bg-primary-600 text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl hover:bg-primary-700 transition-all shadow-[0_25px_50px_-12px_rgba(184,139,32,0.3)] active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed group flex items-center justify-center gap-4"
                  >
                    Solicitar Consultoria Grátis
                    <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-50 border-t border-slate-100 py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
            <div className="lg:col-span-5 space-y-10">
              <div className="flex items-center">
                <img 
                  src="https://i.ibb.co/DfrvvK9b/connect-ponto-logo.png" 
                  alt="Connect Ponto Logo" 
                  className="h-20 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-slate-500 font-medium max-w-md leading-relaxed uppercase tracking-tighter text-sm italic">
                A Connect Ponto é líder em automação e controle de jornada em Itabuna e região. Oferecemos as soluções mais seguras do mercado, 100% integradas à Portaria 671 do MTE.
              </p>
              <div className="flex gap-4">
                 {[
                   { icon: Instagram, href: "https://www.instagram.com/connect_ponto/", label: "Instagram" },
                   { icon: MessageCircle, href: "https://api.whatsapp.com/send?phone=5573988651976", label: "WhatsApp" }
                 ].map((social, i) => (
                   <a 
                     key={i} 
                     href={social.href} 
                     target="_blank" 
                     aria-label={social.label}
                     className="w-14 h-14 bg-white border border-slate-200 flex items-center justify-center hover:bg-primary-900 hover:text-white transition-all duration-500 rounded-2xl shadow-sm group"
                   >
                      <social.icon size={24} className="group-hover:scale-110 transition-transform" />
                   </a>
                 ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
              <div className="space-y-6">
                <h4 className="text-[10px] font-black text-primary-900 uppercase tracking-[0.3em]">Navegação</h4>
                <nav className="flex flex-col gap-4">
                  {NAV_LINKS.map(link => (
                    <a key={link.href} href={link.href} className="text-sm font-bold text-slate-400 hover:text-primary-600 transition-colors uppercase tracking-widest">{link.label}</a>
                  ))}
                </nav>
              </div>
              <div className="space-y-6">
                <h4 className="text-[10px] font-black text-primary-900 uppercase tracking-[0.3em]">Legal</h4>
                <nav className="flex flex-col gap-4">
                  <a href="#" className="text-sm font-bold text-slate-400 hover:text-primary-600 transition-colors uppercase tracking-widest">Portaria 671 MTE</a>
                  <a href="#" className="text-sm font-bold text-slate-400 hover:text-primary-600 transition-colors uppercase tracking-widest">Termos de Uso</a>
                  <a href="#" className="text-sm font-bold text-slate-400 hover:text-primary-600 transition-colors uppercase tracking-widest">LGPD Compliance</a>
                </nav>
              </div>
              <div className="col-span-2 md:col-span-1 space-y-6">
                <h4 className="text-[10px] font-black text-primary-900 uppercase tracking-[0.3em]">Newsletter</h4>
                <div className="flex flex-col gap-4">
                  <p className="text-xs font-bold text-slate-400 leading-relaxed uppercase tracking-tighter italic">Receba tendências de RH e novidades da Portaria 671.</p>
                  <div className="flex">
                    <input type="email" placeholder="Seu e-mail" className="bg-white border border-slate-200 border-r-0 px-4 py-3 outline-none text-xs font-bold w-full uppercase tracking-widest" />
                    <button className="bg-primary-900 text-white px-4 py-3 hover:bg-primary-950 transition-colors">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-24 pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-4">
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                &copy; {new Date().getFullYear()} Connect Ponto. Líder em Controle de Ponto na Bahia.
              </div>
              {/* Developer Brand */}
              <div className="flex items-center gap-2 group cursor-default">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">Project by</span>
                <a 
                  href="https://wa.me/5573991422872" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-primary-900 transition-all border border-slate-200"
                >
                  Natan Marinho
                </a>
              </div>
            </div>
            <div className="flex gap-8">
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Itabuna - BA</span>
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Brasil</span>
            </div>
          </div>
        </div>
      </footer>
      <ChatBot />
      
      {/* Floating WhatsApp Button - Conversion Focused */}
      <div className="fixed bottom-32 right-8 z-[101] flex flex-col items-end gap-3 group">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          className="bg-white px-4 py-2 rounded-2xl shadow-2xl border border-slate-100 mb-2 pointer-events-none hidden md:block"
        >
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-800 flex items-center gap-2">
            <span className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse"></span>
            Orçamento Online agora
          </p>
        </motion.div>
        
        <a 
          href={whatsappLink} 
          target="_blank"
          className="relative w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(37,211,102,0.4)] hover:scale-110 transition-all duration-500 group"
          title="Fale conosco agora!"
        >
          {/* Pulse Effect */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:hidden"></span>
          
          <WhatsAppIcon size={32} className="relative z-10 group-hover:rotate-12 transition-transform" />
          
          {/* Floating Label for Mobile */}
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[8px] font-black w-5 h-5 flex items-center justify-center rounded-full animate-bounce">1</span>
        </a>
      </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
