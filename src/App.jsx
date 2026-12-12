import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Research from './sections/Research';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Leadership from './sections/Leadership';
import Credentials from './sections/Credentials';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Research />
        <Projects />
        <Experience />
        <Leadership />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;