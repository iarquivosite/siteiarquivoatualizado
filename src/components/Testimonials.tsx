import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Maria Silva',
      company: 'Empresa ABC Ltda',
      role: 'Diretora Administrativa',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'A iArquivo transformou completamente nossa gestão documental. O processo foi rápido, seguro e o resultado superou nossas expectativas. Agora temos acesso instantâneo a todos os nossos documentos.',
      rating: 5
    },
    {
      name: 'João Santos',
      company: 'Consultoria XYZ',
      role: 'Gerente de TI',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'Excelente serviço! A equipe é muito profissional e o sistema de digitalização é de alta qualidade. Recomendo para qualquer empresa que busca modernizar seus processos.',
      rating: 5
    },
    {
      name: 'Ana Costa',
      company: 'Advocacia Moderna',
      role: 'Sócia Fundadora',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      text: 'Como escritório de advocacia, precisávamos de uma solução confiável para nossos documentos. A iArquivo entregou exatamente o que prometeu, com total conformidade legal.',
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            O que nossos <span className="text-[#0a3659]">clientes</span> dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Veja os depoimentos de empresas que já transformaram sua gestão documental conosco
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex items-center gap-6 mb-6">
              <img
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {testimonials[currentTestimonial].name}
                </h3>
                <p className="text-gray-600">
                  {testimonials[currentTestimonial].role}
                </p>
                <p className="text-[#0a3659] font-medium">
                  {testimonials[currentTestimonial].company}
                </p>
              </div>
            </div>

            <div className="flex mb-4">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-current" size={20} />
              ))}
            </div>

            <blockquote className="text-gray-700 text-lg leading-relaxed italic">
              "{testimonials[currentTestimonial].text}"
            </blockquote>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-[#0a3659] text-white p-3 rounded-full hover:bg-[#0a3659]/90 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-[#0a3659] text-white p-3 rounded-full hover:bg-[#0a3659]/90 transition-colors"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial ? 'bg-[#0a3659]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;