import Shell from '@/components/Shell';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Work from '@/components/Work';
import Toolbox from '@/components/Toolbox';
import Journey from '@/components/Journey';
import Numbers from '@/components/Numbers';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';
import Marquee from '@/components/Marquee';
import { toolNames } from '@/data/content';

export default function Home() {
  return (
    <Shell>
      <Loader />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Marquee label="What I do" items={['Full Stack Developer', 'Software Engineer', 'ICBT student', 'Maths teacher']} />
        <Work />
        <Toolbox />
        <Marquee label="Languages and tools" items={toolNames} outline reverse />
        <Numbers />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </Shell>
  );
}
