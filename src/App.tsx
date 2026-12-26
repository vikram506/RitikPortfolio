import { CaseStudies } from './components/CaseStudies';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Metrics } from './components/Metrics';
import { Nav } from './components/Nav';
import { Recognition } from './components/Recognition';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <Metrics />
        <CaseStudies />
        <Experience />
        <Skills />
        <Recognition />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
