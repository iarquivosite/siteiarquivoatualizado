import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-[#0a3659] to-[#0a3659]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Transforme sua gestão documental hoje mesmo
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Não perca mais tempo com documentos desorganizados. 
            Entre em contato conosco e descubra como podemos ajudar sua empresa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/5531989490106?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20mais%20informa%C3%A7%C3%B5es"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#0a3659] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center gap-2 transform hover:scale-105"
            >
              <Phone size={20} />
              Solicite um orçamento sem compromisso
              <ArrowRight size={16} />
            </a>
            <a
              href="https://wa.me/5531989490106?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20mais%20informa%C3%A7%C3%B5es"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#0a3659] transition-all duration-300 inline-flex items-center gap-2"
            >
              WhatsApp: (31) 9.8949-0106
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;