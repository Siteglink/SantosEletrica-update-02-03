import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Atuacao from './components/Atuacao';
import Diferenciais from './components/Diferenciais';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <Atuacao />
      <Diferenciais />
      <CTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
