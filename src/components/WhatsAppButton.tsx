export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5581999600215?text=Olá,%20gostaria%20de%20mais%20informações%20sobre%20os%20serviços%20da%20Santos%20Elétrica."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      aria-label="Fale conosco no WhatsApp"
    >
      <img
        src="https://i.ibb.co/spHmJGqP/cone-whats.png"
        alt="WhatsApp"
        className="w-full h-full object-contain"
      />
      <span className="absolute right-20 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
        Fale Conosco
      </span>
    </a>
  );
}
