import { Award, Clock, Lightbulb, TrendingUp, Shield, Zap } from 'lucide-react';

const diferenciais = [
  {
    icon: Award,
    title: 'Engenheiro eletricista responsável',
  },
  {
    icon: Clock,
    title: 'Atendimento rápido e especializado',
  },
  {
    icon: Lightbulb,
    title: 'Soluções personalizadas',
  },
  {
    icon: TrendingUp,
    title: 'Redução de paradas e aumento de produtividade',
  },
  {
    icon: Shield,
    title: 'Conformidade com normas técnicas e segurança',
  },
  {
    icon: Zap,
    title: 'Projetos com Foco em Eficiência Energética',
  },
];

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            DIFERENCIAIS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {diferenciais.map((diferencial, index) => {
            const Icon = diferencial.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-r from-[#3191cc] to-[#256fa3] rounded-3xl p-10 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="flex items-start space-x-6">
                  <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-[#3191cc]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-medium text-white leading-relaxed">
                      {diferencial.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
