import { useEffect } from 'react';
import { initSite } from './site/initSite.js';
import IconSprite from './components/IconSprite.jsx';
import Preloader from './components/Preloader.jsx';
import IconSprite2 from './components/IconSprite2.jsx';
import Cursor from './components/Cursor.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import IconSprite22 from './components/IconSprite22.jsx';
import MobileMenu from './components/MobileMenu.jsx';
import IconSprite222 from './components/IconSprite222.jsx';
import Hero from './components/Hero.jsx';
import WhyChoose from './components/WhyChoose.jsx';
import Block1 from './components/Block1.jsx';
import About from './components/About.jsx';
import Awards from './components/Awards.jsx';
import WhereWeWork from './components/WhereWeWork.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';
import Florence from './components/Florence.jsx';
import OceanBand from './components/OceanBand.jsx';
import Updates from './components/Updates.jsx';
import Videos from './components/Videos.jsx';
import Contact from './components/Contact.jsx';
import BrandBand from './components/BrandBand.jsx';
import Footer from './components/Footer.jsx';
import Block2 from './components/Block2.jsx';
import WhatsAppFloat from './components/WhatsAppFloat.jsx';
import BottomNav from './components/BottomNav.jsx';
import Lightbox from './components/Lightbox.jsx';

/*
 * The page markup is plain React components (one per section).
 * All motion and interactivity (elevator hero, carousels, glass effects, forms) is set up once
 * by initSite() after the first render, exactly as on the original static page.
 */
export default function App() {
  useEffect(() => { initSite(); }, []);
  return (
    <>
      <IconSprite />
      <Preloader />
      <IconSprite2 />
      <Cursor />
      <SiteHeader />
      <IconSprite22 />
      <MobileMenu />
      <IconSprite222 />
      <main>
        <Hero />
        <WhyChoose />
        <Block1 />
        <About />
        <Awards />
        <WhereWeWork />
        <Services />
        <Projects />
        <ProjectDialog />
        <Florence />
        <OceanBand />
        <Updates />
        <Videos />
        <Contact />
      </main>
      <BrandBand />
      <Footer />
      <Block2 />
      <WhatsAppFloat />
      <BottomNav />
      <Lightbox />
    </>
  );
}
