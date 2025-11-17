
import React, { useState } from 'react';
import AnimatedSpiders from './AnimatedSpiders';
import ArrowLeft from './icons/ArrowLeft';
import ArrowRight from './icons/ArrowRight';
import Star from './icons/Star';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const posters = [
  {
    id: 1,
    src: "https://webui-transformation.emergent.host/static/media/centre.c5ca3485d55c354593fb.jpg",
  },
  {
    id: 2,
    src: "https://webui-transformation.emergent.host/static/media/left.73b43561dc475e1ec4ea.jpg",
  },
  {
    id: 3,
    src: "https://webui-transformation.emergent.host/static/media/right.7307dcc5506cd5720b16.jpg",
  },
];

const Production: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? posters.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === posters.length - 1 ? 0 : prevIndex + 1));
  };
  
  const getCardIndices = () => {
    const prevIndex = currentIndex === 0 ? posters.length - 1 : currentIndex - 1;
    const nextIndex = currentIndex === posters.length - 1 ? 0 : currentIndex + 1;
    return { prevIndex, currentIndex, nextIndex };
  };

  const { prevIndex, nextIndex } = getCardIndices();
  
  return (
    <section ref={ref} className={`relative py-20 md:py-32 overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <AnimatedSpiders count={30} />
      <div className="absolute top-0 left-0 text-white/20 font-black text-2xl p-8">02</div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-400 uppercase tracking-widest mb-2">Production</p>
        <h3 className="text-4xl md:text-5xl font-black mb-4">MARVEL STUDIOS</h3>
        <div className="flex justify-center items-center text-yellow-400 mb-12">
          {[...Array(5)].map((_, i) => <Star key={i} />)}
        </div>

        <div className="relative flex items-center justify-center h-[400px] md:h-[600px]">
          {/* Left Card */}
          <div className="absolute w-1/2 md:w-1/3 h-full transition-all duration-500 ease-in-out left-0 md:left-[10%]">
             <img src={posters[prevIndex].src} alt="Movie Poster" className="w-full h-full object-cover rounded-2xl opacity-50 scale-75"/>
          </div>

          {/* Center Card */}
          <div className="relative w-3/4 md:w-1/2 h-full transition-all duration-500 ease-in-out z-10">
            <img src={posters[currentIndex].src} alt="Featured Movie Poster" className="w-full h-full object-cover rounded-2xl shadow-2xl shadow-red-600/30 scale-100"/>
          </div>

          {/* Right Card */}
          <div className="absolute w-1/2 md:w-1/3 h-full transition-all duration-500 ease-in-out right-0 md:right-[10%]">
             <img src={posters[nextIndex].src} alt="Movie Poster" className="w-full h-full object-cover rounded-2xl opacity-50 scale-75"/>
          </div>

          <button onClick={handlePrev} className="absolute left-0 md:left-[5%] top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
            <ArrowLeft />
          </button>
          <button onClick={handleNext} className="absolute right-0 md:right-[5%] top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
            <ArrowRight />
          </button>
        </div>

        <blockquote className="max-w-3xl mx-auto mt-16 italic text-gray-400 text-lg">
          "SPIDER-MAN WAS SUPPOSED TO SWING OFF INTO THE SUNSET AFTER 'NO WAY HOME'... LOOKS LIKE THE WEB NEVER SNAPS!"
        </blockquote>
      </div>
    </section>
  );
};

export default Production;
