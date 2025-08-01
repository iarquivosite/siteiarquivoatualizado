import React from 'react';
import { FileImage, Tag, Eye, Database, Cloud } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: FileImage,
      title: 'Digitalização de Documentos',
      description: 'Conversão de documentos físicos para formato digital com alta qualidade e resolução'
    },
    {
      icon: Tag,
      title: 'Indexação e Classificação',
      description: 'Organização sistemática dos documentos para facilitar a busca e recuperação'
    },
    {
      icon: Eye,
      title: 'OCR – Reconhecimento Óptico',
      description: 'Tecnologia avançada para reconhecimento e extração de texto dos documentos'
    },
    {
      icon: Database,
      title: 'Gestão Eletrônica (GED)',
      description: 'Sistema completo para gerenciamento e controle de documentos eletrônicos'
    },
    {
      icon: Cloud,
      title: 'Armazenamento e Backup',
      description: 'Soluções seguras de armazenamento em nuvem com backup automático'
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Nossos <span className="text-[#0a3659]">Serviços</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Oferecemos uma gama completa de soluções para digitalização e gestão documental
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 3).map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-[#0a3659] w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <service.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
          {services.slice(3).map((service, index) => (
            <div
              key={index + 3}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-[#0a3659] w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <service.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;