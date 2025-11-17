
import React from 'react';

interface AnimatedSpidersProps {
  count: number;
}

const AnimatedSpiders: React.FC<AnimatedSpidersProps> = ({ count }) => {
  const spiders = Array.from({ length: count }).map((_, i) => {
    const style = {
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: `${Math.random() * 24 + 8}px`, // 8px to 32px
      height: `${Math.random() * 24 + 8}px`,
      opacity: `${Math.random() * 0.2 + 0.1}`, // 0.1 to 0.3
      animationDelay: `${Math.random() * 20}s`,
      animationDuration: `${Math.random() * 20 + 20}s`, // 20s to 40s
    };
    return (
      <img
        key={i}
        src="https://customer-assets.emergentagent.com/job_github-clone-14/artifacts/4er7pl2p_image%206344742.png"
        alt="Spider icon"
        className="absolute spider-icon-animation pointer-events-none"
        style={style}
      />
    );
  });

  return <div className="absolute inset-0 w-full h-full overflow-hidden -z-10">{spiders}</div>;
};

export default AnimatedSpiders;
