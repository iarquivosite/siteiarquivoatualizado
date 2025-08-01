import React from 'react';
import { ArrowRight, MessageCircle, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <section id="inicio" className="pt-16 md:pt-16 sm:pt-12 bg-gradient-to-br from-white via-blue-50/30 to-gray-50/50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[#0b3659]/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-blue-100/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-[#0b3659]/20 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-[#0b3659]/30 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-[#0b3659]/25 rounded-full animate-pulse delay-500"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-24 sm:py-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6 sm:space-y-4">
              <div className="inline-flex items-center px-4 py-2 bg-[#0b3659]/10 rounded-full text-[#0b3659] text-sm font-semibold backdrop-blur-sm border border-[#0b3659]/20">
                <span className="w-2 h-2 bg-[#0b3659] rounded-full mr-2 animate-pulse"></span>
                Soluções em Digitalização e Gestão Documental
              </div>
              
              <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold text-[#07395e] leading-[1.1] tracking-tight">
                Digitalize seu acervo com{' '}
                <span className="text-[#07395e]">segurança</span> e{' '}
                <span className="text-[#07395e]">tecnologia</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-light max-w-2xl">
                Oferecemos soluções completas para digitalização e gestão documental 
                com <span className="font-semibold text-[#07395e]">alta produtividade</span> e <span className="font-semibold text-[#07395e]">conformidade legal</span>.
              </p>
              
              <div className="flex items-center gap-3 text-lg">
                <div className="w-8 h-0.5 bg-[#07395e]"></div>
                <span className="font-bold text-[#07395e] text-xl">Organize hoje. Acesse sempre!</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-4 sm:pt-2">
              <a
                href="https://wa.me/5531989490106?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20mais%20informa%C3%A7%C3%B5es"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#07395e] text-white px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#07395e]/25 transition-all duration-500 inline-flex items-center justify-center gap-3 transform hover:scale-105 hover:-translate-y-1 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[#07395e]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <MessageCircle size={22} className="relative z-10" />
                <span className="relative z-10">Fale com a iArquivo</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              
              <a
                href="#servicos"
                className="group border-2 border-[#07395e] text-[#07395e] px-10 py-5 rounded-2xl font-bold text-lg hover:bg-[#07395e] hover:text-white transition-all duration-500 inline-flex items-center justify-center gap-3 backdrop-blur-sm bg-white/80 hover:shadow-xl"
              >
                <span>Saiba Mais</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>
            
            {/* Stats or features */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200/50 md:mt-0 sm:mt-2 sm:pt-4">
              <div className="text-center">
                <div className="text-sm text-gray-600 font-medium mb-1">Seguro</div>
                <div className="text-2xl font-bold text-[#07395e]">100%</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600 font-medium mb-1">Acesso</div>
                <div className="text-2xl font-bold text-[#07395e]">24/7</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-600 font-medium mb-1">Conforme</div>
                <div className="text-2xl font-bold text-[#07395e]">Legal</div>
              </div>
            </div>
          </div>

          <div className="relative lg:pl-8">
            {/* Main image container - extra large */}
            <div className="relative -mt-16 md:-mt-16 sm:mt-8">
              <img
                src="https://i.ibb.co/Tq4zPCzJ/falta-converter-banner-principal.png"
                alt="Digitalização de documentos - iArquivo"
                className="w-full h-auto max-w-none scale-110 transform hover:scale-115 transition-transform duration-700 md:scale-110 sm:scale-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;