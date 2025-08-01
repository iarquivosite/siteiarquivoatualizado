import React from 'react';
import { Truck, ScanLine, Settings, UploadCloud as CloudUpload } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      icon: Truck,
      title: 'Coleta e Recebimento',
      description: 'Coleta segura dos documentos em sua empresa com total sigilo e organização'
    },
    {
      icon: ScanLine,
      title: 'Digitalização em Alta Resolução',
      description: 'Processo de digitalização com equipamentos de última geração e alta qualidade'
    },
    {
      icon: Settings,
      title: 'Indexação, OCR e Organização',
      description: 'Aplicação de tecnologias avançadas para organização e reconhecimento de texto'
    },
    {
      icon: CloudUpload,
      title: 'Entrega e Backup em Nuvem',
      description: 'Entrega dos arquivos digitalizados com backup seguro em nuvem'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Como <span className="text-[#07395e]">Funciona?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Nosso processo é simples, seguro e eficiente
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Process Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              <img
                src="https://i.ibb.co/rRdG1CZj/falta-converter.png"
                alt="Processo de digitalização - iArquivo"
                className="w-full h-auto transform hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Process Steps */}
          <div className="order-1 lg:order-2 space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4 group">
                <div className="bg-[#07395e] w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="text-white" size={20} />
                </div>
                <div className="bg-gray-50 rounded-xl p-6 flex-1 group-hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Passo {index + 1}: {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Process;