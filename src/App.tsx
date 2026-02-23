import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Horoscope from './components/Horoscope';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-primary min-h-screen text-text font-sans selection:bg-gold selection:text-white">
      <Navbar />
      
      <Hero />
      <TrustedBy />
      <About />
      <Horoscope />
      <Services />
      <Testimonials />
      <Contact />
      
      <footer className="py-12 bg-white border-t border-gold/10 text-center">
        <p className="text-text/40 text-sm">© 2026 Celestial Guidance. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
