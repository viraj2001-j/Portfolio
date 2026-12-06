<<<<<<< HEAD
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

export default function Home() {
  return (
    <Shell>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Work />
        <Toolbox />
        <Numbers />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </Shell>
  );
}
=======
'use client'
import { useState, useEffect } from 'react';
// import Head from 'next/head';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
// import AnimatedBackground from '../components/UI/AnimatedBackground';
import Hero from '../components/Sections/Hero';
import AboutMe from '../components/Sections/AboutMe';
import CoreSkills from '../components/Sections/CoreSkills';
import FeaturedProjects from '../components/Sections/FeaturedProjects';
import EducationalBackground from '../components/Sections/EducationalBackground';
import SkillsExpertise from '../components/Sections/SkillsExpertise';
import GetInTouch from '../components/Sections/GetInTouch';


const Home: React.FC = () => {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'core-skills', 'projects', 'education', 'expertise', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden">
        {/* <AnimatedBackground /> */}
        
        <Header 
          // activeSection={activeSection} 
          // onSectionChange={scrollToSection}
        />
        
        <main>
          <Hero />
          <AboutMe />
          <CoreSkills />
          <FeaturedProjects />
          <EducationalBackground />
          <SkillsExpertise />
          <GetInTouch />
          
        </main>

        <Footer />
        
      </div>
    </>
  );
};

export default Home;
>>>>>>> ba0ae833cde62ee4d22f0621acde572e08fc1ad6
