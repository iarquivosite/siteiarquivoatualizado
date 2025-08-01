import React from 'react';
import { Mail, MessageCircle, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="lg:col-span-2">
            <img
              src="https://i.ibb.co/WvtdD8M9/Logo-convertida.png"
              alt="iArquivo"
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-300 mb-4 leading-relaxed">
              A iArquivo é especializada em soluções completas de digitalização e gestão documental, 
              oferecendo segurança, eficiência e tecnologia avançada para sua empresa.
            </p>
            <p className="text-[#0a3659] font-semibold text-lg">
              Organize hoje. Acesse sempre!
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-gray-300 hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-gray-300 hover:text-white transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-gray-300 hover:text-white transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#vantagens" className="text-gray-300 hover:text-white transition-colors">
                  Vantagens
                </a>
              </li>
              <li>
                <a href="#contato" className="text-gray-300 hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-[#0a3659]" />
                <a
                  href="mailto:iarquivo.dig@gmail.com"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  iarquivo.dig@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle size={16} className="text-[#0a3659]" />
                <a
                  href="https://wa.me/5531989490106"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  (31) 9.8949-0106
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Instagram size={16} className="text-[#0a3659]" />
                <a
                  href="https://www.instagram.com/iarquivo_digital?igsh=bG81azJjeGQ3cXJm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  @iarquivo_digital
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} iArquivo - Soluções em Digitalização e Gestão Documental. 
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;