
import React from 'react';
import AnimatedSpiders from './AnimatedSpiders';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Badge: React.FC<{ children: React.ReactNode; primary?: boolean }> = ({ children, primary = false }) => (
  <span className={`text-xs md:text-sm font-semibold py-1 px-3 rounded-full transition-all duration-300 ${primary ? 'bg-red-600 text-white' : 'border border-white/50 text-white/80'}`}>
    {children}
  </span>
);

const Header: React.FC = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <header ref={ref} className={`relative min-h-screen flex flex-col justify-center items-center p-4 md:p-8 overflow-hidden transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <AnimatedSpiders count={75} />
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          <Badge primary>ACTION</Badge>
          <Badge primary>SCI-FI</Badge>
          <Badge primary>COMEDY</Badge>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <Badge>Tom Holland</Badge>
          <Badge>Tobey Maguire</Badge>
          <Badge>Andrew Garfield</Badge>
          <Badge>Zendaya</Badge>
        </div>
        <div className="flex items-center justify-center">
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase text-white drop-shadow-lg">
            SPIDERMAN
          </h1>
          <img src="https://customer-assets.emergentagent.com/job_github-clone-14/artifacts/4er7pl2p_image%206344742.png" alt="Spider Icon" className="w-12 h-12 md:w-20 md:h-20 ml-2 -mt-4 animate-pulse" />
        </div>
      </div>
    </header>
  );
};

export default Header;
