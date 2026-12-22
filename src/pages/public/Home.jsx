import Navbar      from '../../components/public/Navbar';
import Hero        from '../../components/public/Hero';
import About       from '../../components/public/About';
import Skills      from '../../components/public/Skills';
import Projects    from '../../components/public/Projects';
import Services    from '../../components/public/Services';
import Education   from '../../components/public/Education';
import SocialLinks from '../../components/public/SocialLinks';
import Footer      from '../../components/public/Footer';

export default function Home() {
  return (
    <div className="dark:bg-dark-bg bg-light-bg min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Education />
      <SocialLinks />
      <Footer />
    </div>
  );
}
