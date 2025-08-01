import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, Send, Instagram } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Criar o corpo do email
    const emailBody = `
Nome: ${formData.name}
Email: ${formData.email}
Telefone: ${formData.phone}
Empresa: ${formData.company}

Mensagem:
${formData.message}
    `.trim();
    
    // Criar o link mailto
    const mailtoLink = `mailto:iarquivo.dig@gmail.com?subject=Contato pelo Site - ${formData.name}&body=${encodeURIComponent(emailBody)}`;
    
    // Abrir o cliente de email
    window.location.href = mailtoLink;
    
    // Limpar o formulário
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: ''
    });
  };

  return (
    <section id="contato" className="py-20 bg-[#0a3659]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Entre em <span className="text-blue-200">Contato</span>
          </h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Pronto para digitalizar seus documentos? Fale conosco e solicite seu orçamento
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Formulário */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a3659] focus:border-transparent transition-colors"
                    placeholder="Seu nome completo"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a3659] focus:border-transparent transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a3659] focus:border-transparent transition-colors"
                    placeholder="(31) 99999-9999"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a3659] focus:border-transparent transition-colors"
                    placeholder="Nome da sua empresa"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0a3659] focus:border-transparent transition-colors resize-none"
                  placeholder="Conte-nos sobre suas necessidades de digitalização..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0a3659] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#0a3659]/90 transition-colors inline-flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Enviar Mensagem
              </button>
            </form>
          </div>

          {/* Informações de Contato */}
          <div className="space-y-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                Fale Conosco Diretamente
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center">
                    <MessageCircle className="text-[#0a3659]" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">WhatsApp</p>
                    <a
                      href="https://wa.me/5531989490106"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      (31) 9.8949-0106
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center">
                    <Mail className="text-[#0a3659]" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">E-mail</p>
                    <a
                      href="mailto:iarquivo.dig@gmail.com"
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      iarquivo.dig@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center">
                    <Phone className="text-[#0a3659]" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">Telefone</p>
                    <p className="text-blue-200">
                      Atendimento personalizado
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-white w-12 h-12 rounded-full flex items-center justify-center">
                    <Instagram className="text-[#0a3659]" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">Instagram</p>
                    <a
                      href="https://www.instagram.com/iarquivo_digital?igsh=bG81azJjeGQ3cXJm"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      @iarquivo_digital
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h4 className="text-xl font-semibold text-white mb-4">
                Horário de Atendimento
              </h4>
              <div className="space-y-2 text-blue-100">
                <p>Segunda a Sexta: 8h às 18h</p>
                <p>Sábado: 8h às 12h</p>
                <p>WhatsApp: 24h</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;