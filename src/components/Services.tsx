const services = [
  {
    image: 'https://i.ibb.co/Pz0CpHrp/1-3.webp',
    title: 'Atendimento técnico industrial especializado',
  },
  {
    image: 'https://i.ibb.co/M5RL1YZr/2-3.webp',
    title: 'Manutenção elétrica preventiva e corretiva',
  },
  {
    image: 'https://i.ibb.co/5xYkGbNg/3-4.webp',
    title: 'Montagem de painéis elétricos e quadros de comando',
  },
  {
    image: 'https://i.ibb.co/99XTGBPs/4-3.webp',
    title: 'Instalações elétricas industriais (baixa e média tensão)',
  },
  {
    image: 'https://i.ibb.co/NdYWy07v/5-2.webp',
    title: 'Retrofit de máquinas e modernização de equipamentos',
  },
  {
    image: 'https://i.ibb.co/TxSS4bv5/6-1.webp',
    title: 'Automação industrial completa',
  },
  {
    image: 'https://i.ibb.co/zTmbk59t/7.webp',
    title: 'Programação de CLPs (Siemens, Delta e outros)',
  },
  {
    image: 'https://i.ibb.co/6RqPnJz8/8.webp',
    title: 'Parametrização de inversores de frequência',
  },
  {
    image: 'https://i.ibb.co/9H8XVfCq/9.webp',
    title: 'Desenvolvimento de sistemas supervisórios',
  },
  {
    image: 'https://i.ibb.co/Rp35Wj6n/10.webp',
    title: 'Start-up e comissionamento industrial',
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            NOSSOS SERVIÇOS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluções completas para atender às demandas da indústria moderna.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl border-2 border-[#3191cc] bg-white shadow-lg hover:shadow-[0_20px_60px_rgba(49,145,204,0.4)] transition-all duration-500 hover:scale-105 hover:border-[#256fa3]"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-[#3191cc]/20 to-[#256fa3]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="absolute inset-0 flex items-end p-6">
                <h3 className="text-lg font-semibold text-white leading-relaxed transform group-hover:translate-y-[-8px] transition-transform duration-500">
                  {service.title}
                </h3>
              </div>
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3191cc] to-[#256fa3] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
