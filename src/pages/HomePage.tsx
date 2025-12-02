import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Process from '../components/Process';
import Stats from '../components/Stats';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <Hero />
      <Stats />
      <Features />
      <Process />
      <Footer />
    </div>
  );
};

export default HomePage;
