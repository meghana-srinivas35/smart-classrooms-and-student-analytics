import React, { useEffect } from 'react';

const FloatingParticles = () => {
  useEffect(() => {
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
      particle.style.animationDelay = Math.random() * 5 + 's';
      
      const container = document.querySelector('.floating-particles');
      if (container) {
        container.appendChild(particle);
        
        setTimeout(() => {
          if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        }, 25000);
      }
    };

    for (let i = 0; i < 20; i++) {
      setTimeout(() => createParticle(), i * 500);
    }

    const interval = setInterval(createParticle, 2000);

    return () => clearInterval(interval);
  }, []);

  return <div className="floating-particles"></div>;
};

export default FloatingParticles;