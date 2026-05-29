import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ContactForm } from './components/ContactForm';
import './App.css';

function App() {
  return (
    <div className="landing-container">
      <Navbar />
      <Hero />
      <main>
        <ContactForm />
      </main>
      <footer className="footer">
        <p>© 2024 - Desarrollado por [Tu Nombre] - Ingeniería de Software</p>
      </footer>
    </div>
  );
}

export default App;