import React from 'react';
import { Globe, Home, ShieldCheck, Leaf } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Globe,
      title: 'Acesso Online Rápido e Seguro',
      description: 'Acesse seus documentos de qualquer lugar, a qualquer momento, com total segurança'
    },
    {
      icon: Home,
      title: 'Redução de Espaço Físico',
      description: 'Elimine a necessidade de grandes arquivos físicos e otimize seu espaço'
    },
    {
      icon: ShieldCheck,
      title: 'Eliminação de Perdas e Extravios',
      description: 'Garanta a preservação permanente dos seus documentos importantes'
    },
    {
      icon: Leaf,
      title: 'Sustentabilidade',
      description: 'Contribua para o meio ambiente reduzindo o uso de papel e materiais físicos'
    }
  ];

  return (
    <section id="vantagens" className="py-20 bg-[#0a3659]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Vantagens da <span className="text-blue-200">Digitalização</span>
          </h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Descubra como a digitalização pode transformar a gestão documental da sua empresa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="text-[#0a3659]" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-blue-100 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;