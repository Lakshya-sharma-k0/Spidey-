
import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Director: React.FC = () => {
  const [activeDot, setActiveDot] = useState(3);
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section ref={ref} className={`py-20 md:py-32 bg-black/20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <p className="text-gray-400 text-lg mb-2">DIRECTED BY</p>
            <h2 className="text-5xl md:text-7xl font-black uppercase">Jonathan Watts</h2>
          </div>
          <div>
            <p className="text-red-600 font-bold mb-4">RELEASE DATE :</p>
            <p className="text-gray-300 leading-relaxed">
              No Way Home was released in the United States on December 17, 2021. It follows Peter Parker as he seeks help from Doctor Strange to restore his secret identity, leading to a multiverse collision that changes his world forever.
            </p>
          </div>
        </div>
        <div className="flex justify-center items-center gap-3 mt-20">
          {[1, 2, 3, 4, 5].map(num => (
            <button key={num} onClick={() => setActiveDot(num)} className={`w-10 h-2 rounded-full transition-colors ${activeDot === num ? 'bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}>
              <span className="sr-only">Go to section {num}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Director;
