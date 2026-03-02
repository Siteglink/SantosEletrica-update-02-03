import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-white/95'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <img
              src="https://i.ibb.co/LhZ8zVmW/Logo-1.webp"
              alt="Santos Elétrica"
              className="h-12 w-auto"
            />
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('atuacao')}
              className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium"
            >
              Atuação
            </button>
            <button
              onClick={() => scrollToSection('diferenciais')}
              className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium"
            >
              Diferenciais
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium"
            >
              Contato
            </button>
            <a
              href="https://wa.me/5581999600215?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20para%20serviços%20de%20elétrica%20industrial."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-[#3191cc] to-[#256fa3] text-white rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 text-center"
            >
              Fale Conosco
            </a>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#3191cc]"
          >
            {mobileMenuOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              <button
                onClick={() => scrollToSection('inicio')}
                className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium text-left px-2 py-2"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium text-left px-2 py-2"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('atuacao')}
                className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium text-left px-2 py-2"
              >
                Atuação
              </button>
              <button
                onClick={() => scrollToSection('diferenciais')}
                className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium text-left px-2 py-2"
              >
                Diferenciais
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="text-gray-700 hover:text-[#3191cc] transition-colors font-medium text-left px-2 py-2"
              >
                Contato
              </button>
              <a
                href="https://wa.me/5581999600215?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20para%20serviços%20de%20elétrica%20industrial."
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 bg-gradient-to-r from-[#3191cc] to-[#256fa3] text-white rounded-full font-semibold text-center mt-2"
              >
                Fale Conosco
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
