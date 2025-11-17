
import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import AnimatedSpiders from './AnimatedSpiders';

const Premiere: React.FC = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section ref={ref} className={`relative py-20 md:py-40 bg-black/20 text-center overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <AnimatedSpiders count={30} />
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="md:text-left">
                <p className="text-gray-400">PREMIERING :</p>
                <p className="text-xl font-bold uppercase tracking-widest text-white mb-8">IN THEATRES</p>
                <h2 className="text-8xl md:text-9xl font-black text-red-600 uppercase" style={{ WebkitTextStroke: '2px white' }}>
                SPIDER-MAN
                </h2>
                <p className="text-4xl md:text-5xl font-bold mt-4">MAY 3 2024</p>
            </div>
             <div className="flex flex-col md:flex-row gap-8 items-start">
                <img src="https://customer-assets.emergentagent.com/job_ui-animation-mvp/artifacts/o4h9d4y6_Frame%202121452983.png" alt="Spider-Man Part D" className="w-full md:w-1/3 rounded-lg shadow-lg" />
                <div>
                    <h3 className="text-4xl font-bold mb-4">PART D</h3>
                    <p className="text-gray-300 leading-relaxed text-left">
                     Rumors place the next Spider-Man installment in early development with a focus on grounded stories, classic rogues, and life after high school for Peter Parker.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Premiere;
