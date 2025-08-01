import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img
              src="https://i.ibb.co/WvtdD8M9/Logo-convertida.png"
              alt="iArquivo"
              className="h-10 w-auto md:h-10 sm:h-8"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-[#0a3659] transition-colors font-medium">
              Início
            </a>
            <a href="#sobre" className="text-gray-700 hover:text-[#0a3659] transition-colors font-medium">
              Sobre
            </a>
            <a href="#servicos" className="text-gray-700 hover:text-[#0a3659] transition-colors font-medium">
              Serviços
            </a>
            <a href="#vantagens" className="text-gray-700 hover:text-[#0a3659] transition-colors font-medium">
              Vantagens
            </a>
            <a href="#contato" className="text-gray-700 hover:text-[#0a3659] transition-colors font-medium">
              Contato
            </a>
            <a
              href="https://itadigitalizador.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-[#0a3659] transition-colors font-medium"
            >
              Login
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex gap-3">
            <a
              href="https://itadigitalizador.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-[#0a3659] text-[#0a3659] px-6 py-2 rounded-full font-semibold hover:bg-[#0a3659] hover:text-white transition-colors inline-flex items-center gap-2"
            >
              Login
            </a>
            <a
              href="https://wa.me/5531989490106?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20mais%20informa%C3%A7%C3%B5es"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0a3659] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#0a3659]/90 transition-colors inline-flex items-center gap-2"
            >
              <Phone size={16} />
              Solicite um Orçamento
            </a>
          </div>

          {/* Mobile Login Button and Menu Button */}
          <div className="md:hidden">
            <div className="flex items-center gap-2">
              <a
                href="https://itadigitalizador.vercel.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-[#0a3659] text-[#0a3659] px-4 py-1.5 rounded-full font-semibold hover:bg-[#0a3659] hover:text-white transition-colors text-sm"
              >
                Login
              </a>
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-[#0a3659] transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a
                href="#inicio"
                className="block px-3 py-2 text-gray-700 hover:text-[#0a3659] font-medium"
                onClick={toggleMenu}
              >
                Início
              </a>
              <a
                href="#sobre"
                className="block px-3 py-2 text-gray-700 hover:text-[#0a3659] font-medium"
                onClick={toggleMenu}
              >
                Sobre
              </a>
              <a
                href="#servicos"
                className="block px-3 py-2 text-gray-700 hover:text-[#0a3659] font-medium"
                onClick={toggleMenu}
              >
                Serviços
              </a>
              <a
                href="#vantagens"
                className="block px-3 py-2 text-gray-700 hover:text-[#0a3659] font-medium"
                onClick={toggleMenu}
              >
                Vantagens
              </a>
              <a
                href="#contato"
                className="block px-3 py-2 text-gray-700 hover:text-[#0a3659] font-medium"
                onClick={toggleMenu}
              >
                Contato
              </a>
              <a
                href="https://itadigitalizador.vercel.app/login"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-3 py-2 text-gray-700 hover:text-[#0a3659] font-medium"
                onClick={toggleMenu}
              >
                Login
              </a>
              <a
                href="https://wa.me/5531989490106?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20mais%20informa%C3%A7%C3%B5es"
                target="_blank"
                rel="noopener noreferrer"
                className="block mx-3 my-2 bg-[#0a3659] text-white px-4 py-2 rounded-full font-semibold text-center"
              >
                Solicite um Orçamento
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;