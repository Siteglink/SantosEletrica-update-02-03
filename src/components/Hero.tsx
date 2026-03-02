export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative h-screen flex items-center justify-center pt-20"
      style={{
        backgroundImage:
          'linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url(https://i.ibb.co/G3GBjYVv/Background-sess-o-1-1.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6 leading-tight">
          Energia que Move a Indústria com Segurança e Precisão
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-4xl mx-auto font-light leading-relaxed">
          Soluções completas em elétrica industrial, automação e manutenção para maximizar desempenho, reduzir paradas e aumentar produtividade.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollToSection('servicos')}
            className="px-8 py-4 bg-gradient-to-r from-[#3191cc] to-[#256fa3] text-white rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Nossos Serviços
          </button>
          <a
            href="https://wa.me/5581999600215?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20para%20serviços%20de%20elétrica%20industrial."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white hover:text-[#3191cc] transition-all duration-300 text-center"
          >
            Fale Conosco
          </a>
        </div>
      </div>
    </section>
  );
}
