
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Production from './components/Production';
import Trailer from './components/Trailer';
import Director from './components/Director';
import SpiderMan4 from './components/SpiderMan4';
import Premiere from './components/Premiere';
import About from './components/About';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#0A0A0A] text-white overflow-x-hidden">
      <div className="relative">
        <Header />
        <main>
          <Hero />
          <Production />
          <Trailer />
          <Director />
          <SpiderMan4 />
          <Premiere />
          <About />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
