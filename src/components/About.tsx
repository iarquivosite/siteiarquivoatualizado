import React from 'react';
import { Shield, Users, FileCheck, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Shield,
      title: 'Segurança',
      description: 'Protocolos avançados de segurança digital e conformidade'
    },
    {
      icon: Users,
      title: 'Acessibilidade',
      description: 'Acesso fácil e intuitivo aos documentos digitalizados'
    },
    {
      icon: FileCheck,
      title: 'Conformidade Legal',
      description: 'Documentos digitalizados com validade jurídica'
    },
    {
      icon: Zap,
      title: 'Eficiência',
      description: 'Processos otimizados para máxima produtividade'
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Sobre a <span className="text-[#0a3659]">iArquivo</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              A iArquivo é especializada em digitalização, organização e gestão eletrônica 
              de documentos. Atuamos com empresas públicas e privadas que desejam modernizar 
              seus processos, reduzir custos e otimizar o acesso à informação.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-[#0a3659] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;