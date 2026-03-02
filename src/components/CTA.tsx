export default function CTA() {
  return (
    <section
      className="py-32 relative"
      style={{
        backgroundImage:
          'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://i.ibb.co/5Xg2Gdnm/bg-sess-o-final.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-semibold text-white mb-8 leading-tight">
          Pronto para levar mais eficiência e segurança para sua indústria?
        </h2>
        <a
          href="https://wa.me/5581999600215?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20para%20serviços%20de%20elétrica%20industrial."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-12 py-5 bg-gradient-to-r from-[#3191cc] to-[#256fa3] text-white rounded-full font-semibold text-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
        >
          Solicitar Orçamento
        </a>
      </div>
    </section>
  );
}
