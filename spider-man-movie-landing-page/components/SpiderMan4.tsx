
import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const SpiderMan4: React.FC = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section ref={ref} className={`py-20 md:py-32 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase">
            Spider-Man 4: Release Date, Cast, and Everything You Need to Know!
          </h2>
        </div>
        
        <div className="flex justify-center items-center gap-4 mb-16">
            {[...Array(4)].map((_, i) => (
                <img key={i} src="https://customer-assets.emergentagent.com/job_github-clone-14/artifacts/4er7pl2p_image%206344742.png" alt="Avatar" className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-red-600" />
            ))}
             <img src="https://customer-assets.emergentagent.com/job_github-clone-14/artifacts/4er7pl2p_image%206344742.png" alt="Emblem" className="w-16 h-16 md:w-20 md:h-20" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="flex flex-col md:flex-row gap-8 items-start">
                <img src="https://customer-assets.emergentagent.com/job_ui-animation-mvp/artifacts/o4h9d4y6_Frame%202121452983.png" alt="Spider-Man Feature" className="w-full md:w-1/3 rounded-lg shadow-lg"/>
                <div>
                    <p className="text-gray-400">SPIDER-MAN :</p>
                    <h3 className="text-4xl font-bold mb-4 text-red-600">PART C</h3>
                    <p className="text-gray-300 leading-relaxed">
                        Following the events of No Way Home, Peter Parker returns to street-level heroics in New York, rebuilding his life while protecting the city as a friendly neighborhood Spider-Man.
                    </p>
                </div>
            </div>

            <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
                <img src="https://customer-assets.emergentagent.com/job_ui-animation-mvp/artifacts/o4h9d4y6_Frame%202121452983.png" alt="Booking card image" className="w-full h-40 object-cover rounded-lg mb-6"/>
                <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                    <div>
                        <p className="text-sm text-gray-400">FILM</p>
                        <p className="font-bold text-lg">SPIDER-MAN 4</p>
                    </div>
                     <div>
                        <p className="text-sm text-gray-400">MAP - CINEMA</p>
                        <p className="font-bold text-lg">MIDTOWN THEATRE</p>
                    </div>
                     <div>
                        <p className="text-sm text-gray-400">DATE</p>
                        <p className="font-bold text-lg">MAY 29</p>
                    </div>
                     <div>
                        <p className="text-sm text-gray-400">TIME</p>
                        <p className="font-bold text-lg">9:30 PM</p>
                    </div>
                </div>
                <button className="mt-8 w-full bg-red-600 text-white font-bold py-3 px-6 rounded-lg text-lg uppercase tracking-wider hover:bg-red-700 hover:scale-105 transition-all duration-300 group flex items-center justify-center">
                    Book Now
                    <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
                </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default SpiderMan4;
