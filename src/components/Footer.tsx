export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <img
              src="https://i.ibb.co/LhZ8zVmW/Logo-1.webp"
              alt="Santos Elétrica"
              className="h-12 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-gray-400 leading-relaxed">
              Soluções completas em elétrica industrial, automação e manutenção.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Menu</h3>
            <nav className="space-y-3">
              <button
                onClick={() => scrollToSection('inicio')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('atuacao')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Atuação
              </button>
              <button
                onClick={() => scrollToSection('diferenciais')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Diferenciais
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="block text-gray-400 hover:text-white transition-colors"
              >
                Contato
              </button>
            </nav>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6">Contato</h3>
            <div className="space-y-3 text-gray-400">
              <p>
                <a
                  href="https://wa.me/5581999600215?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: (81) 9 9960-0215
                </a>
              </p>
              <p>Rua Marques Amorim, nº136</p>
              <p>Boa Vista, Recife - PE</p>
              <p>CNPJ: 58.648.399/0001-00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-500">
            © 2026 SANTOS ELÉTRICA LTDA – Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
