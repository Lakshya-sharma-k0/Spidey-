
import React from 'react';
import ArrowLeft from './icons/ArrowLeft';
import ArrowRight from './icons/ArrowRight';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Trailer: React.FC = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section ref={ref} className={`py-20 md:py-32 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          <div className="relative w-full max-w-2xl group cursor-pointer">
            <img src="https://webui-transformation.emergent.host/static/media/centre.c5ca3485d55c354593fb.jpg" alt="Trailer thumbnail" className="rounded-2xl w-full shadow-lg shadow-black/50" />
            <div className="absolute inset-0 bg-black/40 rounded-2xl transition-opacity duration-300 group-hover:opacity-0"></div>
            <div className="absolute top-4 right-4 bg-black/70 text-white text-sm px-3 py-1 rounded-md">3:04</div>
            <div className="absolute top-4 left-4">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/IMAX_logo.svg/1200px-IMAX_logo.svg.png" alt="IMAX Logo" className="h-6 opacity-80"/>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
          <div className="flex flex-row lg:flex-col items-center gap-6">
            <div className="flex items-center gap-4">
                <button className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><ArrowLeft/></button>
                <p className="font-bold uppercase tracking-widest">Trailer</p>
                <button className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><ArrowRight/></button>
            </div>
            <div className="text-center">
              <div className="text-9xl font-black text-red-600">17</div>
              <div className="text-4xl font-bold tracking-widest -mt-4">DEC</div>
            </div>
            <p className="text-gray-500 font-bold -rotate-90 hidden lg:block">BY</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trailer;
