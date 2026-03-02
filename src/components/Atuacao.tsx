import { Factory, Building2, Warehouse, Cog } from 'lucide-react';

const areas = [
  {
    icon: Factory,
    title: 'Indústrias de pequeno, médio e grande porte',
  },
  {
    icon: Building2,
    title: 'Fábricas e plantas industriais',
  },
  {
    icon: Warehouse,
    title: 'Galpões logísticos',
  },
  {
    icon: Cog,
    title: 'Empresas de produção e manufatura',
  },
];

export default function Atuacao() {
  return (
    <section
      id="atuacao"
      className="py-24 relative"
      style={{
        background: 'linear-gradient(135deg, #e3f2fd 0%, #f0f8ff 100%)',
      }}
    >
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 35px,
              #3191cc 35px,
              #3191cc 36px
            )`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            ATUAÇÃO
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="bg-gradient-to-r from-[#3191cc] to-[#256fa3] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <p className="text-gray-800 font-medium leading-relaxed">
                  {area.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
