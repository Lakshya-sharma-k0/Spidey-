
import React from 'react';
import AnimatedSpiders from './AnimatedSpiders';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Hero: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section ref={ref} className={`relative py-20 md:py-32 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <AnimatedSpiders count={50} />
      <div className="absolute top-0 right-0 text-white/20 font-black text-2xl p-8">01</div>
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h2 className="text-4xl md:text-6xl font-black uppercase mb-6 leading-tight">
          The Ultimate <span className="text-red-600">Spider-Man</span> Story
        </h2>
        <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto mb-10">
          When a multiverse threat arises, Peter Parker must join forces with familiar allies to face his greatest challenge. The fate of all realities now rests in his hands.
        </p>
        <button className="bg-red-600 text-white font-bold py-3 px-8 rounded-lg text-lg uppercase tracking-wider hover:bg-red-700 hover:scale-105 transition-all duration-300 group">
          Book Now
          <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
