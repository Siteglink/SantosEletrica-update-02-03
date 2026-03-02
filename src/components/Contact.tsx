import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    nome: '',
    empresa: '',
    telefone: '',
    email: '',
    mensagem: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const mailtoLink = `mailto:santoseletrica.mec@gmail.com?subject=Novo contato de ${formData.nome}&body=${encodeURIComponent(
      `Nome: ${formData.nome}\nEmpresa: ${formData.empresa}\nTelefone: ${formData.telefone}\nE-mail: ${formData.email}\n\nMensagem:\n${formData.mensagem}`
    )}`;
    window.location.href = mailtoLink;

    setSubmitMessage('Abrindo seu cliente de email...');
    setFormData({
      nome: '',
      empresa: '',
      telefone: '',
      email: '',
      mensagem: '',
    });

    setTimeout(() => {
      setSubmitMessage('');
      setIsSubmitting(false);
    }, 2000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
            Fale Conosco
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-[#3191cc] to-[#256fa3] rounded-3xl p-10 text-white shadow-xl">
              <h3 className="text-3xl font-bold mb-8">SANTOS ELÉTRICA LTDA</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-lg font-semibold mb-2">WhatsApp</p>
                  <a
                    href="https://wa.me/5581999600215?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl hover:underline"
                  >
                    (81) 9 9960-0215
                  </a>
                </div>
                <div>
                  <p className="text-lg font-semibold mb-2">CNPJ</p>
                  <p className="text-xl">58.648.399/0001-00</p>
                </div>
                <div>
                  <p className="text-lg font-semibold mb-2">Endereço</p>
                  <p className="text-xl leading-relaxed">
                    Rua Marques Amorim, nº136<br />
                    Boa Vista, Recife - PE
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="nome"
                  placeholder="Nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-gray-300 focus:border-[#3191cc] focus:ring-2 focus:ring-[#3191cc]/20 outline-none transition-all shadow-sm"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="empresa"
                  placeholder="Empresa"
                  value={formData.empresa}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-gray-300 focus:border-[#3191cc] focus:ring-2 focus:ring-[#3191cc]/20 outline-none transition-all shadow-sm"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="telefone"
                  placeholder="Telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-gray-300 focus:border-[#3191cc] focus:ring-2 focus:ring-[#3191cc]/20 outline-none transition-all shadow-sm"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="E-mail"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-gray-300 focus:border-[#3191cc] focus:ring-2 focus:ring-[#3191cc]/20 outline-none transition-all shadow-sm"
                />
              </div>
              <div>
                <textarea
                  name="mensagem"
                  placeholder="Mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-6 py-4 rounded-2xl border border-gray-300 focus:border-[#3191cc] focus:ring-2 focus:ring-[#3191cc]/20 outline-none transition-all resize-none shadow-sm"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-gradient-to-r from-[#3191cc] to-[#256fa3] text-white rounded-2xl font-semibold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
              {submitMessage && (
                <p className={`text-center mt-4 ${submitMessage.includes('sucesso') ? 'text-green-600' : 'text-red-600'}`}>
                  {submitMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
