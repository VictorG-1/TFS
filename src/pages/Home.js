import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import HeroSection from '../components/HeroSection';
import AboutPreview from '../components/AboutPreview';
import WorkSection from '../components/WorkSection';
import ServicesSection from '../components/ServicesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import PartnersSection from '../components/PartnersSection';
import ContactSection from '../components/ContactSection';
import './Home.css';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="home-page">
      <HeroSection />
      <AboutPreview />
      <WorkSection />
      <ServicesSection />
      <TestimonialsSection />
      <PartnersSection />
      <ContactSection />
    </div>
  );
};

export default Home;
