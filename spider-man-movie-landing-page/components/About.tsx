import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const About: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section ref={ref} className={`py-20 md:py-32 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-12 uppercase">About the Creator</h2>
        <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-8 md:p-12 backdrop-blur-sm flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="w-48 h-48 md:w-56 md:h-56 flex-shrink-0">
            <img 
              src="https://i.ibb.co/LDJW9MbT/IMG-1082.jpg" 
              alt="Lakshya Sharma" 
              className="w-full h-full object-cover rounded-full border-4 border-red-600 shadow-lg shadow-red-600/30"
            />
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-white mb-2">Lakshya Sharma</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Hi, I'm Lakshya Sharma. I'm passionate about exploring the depths of intelligence and discovering new ideas and knowledge. I am currently pursuing a degree in Mathematics and Computing from Madhav Institute of Technology and Science, Gwalior.
            </p>
            <a 
              href="https://www.linkedin.com/in/lakshya-sharma-249796384?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-red-600 text-white font-bold py-3 px-6 rounded-lg text-lg uppercase tracking-wider hover:bg-red-700 hover:scale-105 transition-all duration-300 group"
            >
              Connect on LinkedIn
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;