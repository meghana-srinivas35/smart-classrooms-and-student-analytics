import React, { useEffect } from 'react';

const LoginFloatingHats = () => {
  useEffect(() => {
    const createHat = () => {
      const hat = document.createElement('div');
      hat.className = 'login-floating-hat';
      hat.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 3L1 9L12 15L21 12.09V17H23V9L12 3Z" fill="#6366f1" opacity="0.4"/>
          <path d="M5 13.18V17.18C5 19.45 8.13 21.18 12 21.18C15.87 21.18 19 19.45 19 17.18V13.18L12 15.18L5 13.18Z" fill="#6366f1" opacity="0.6"/>
        </svg>
      `;
      hat.style.left = Math.random() * 100 + '%';
      hat.style.animationDuration = (Math.random() * 15 + 20) + 's';
      hat.style.animationDelay = Math.random() * 5 + 's';
      
      const container = document.querySelector('.login-floating-container');
      if (container) {
        container.appendChild(hat);
        
        setTimeout(() => {
          if (hat.parentNode) {
            hat.parentNode.removeChild(hat);
          }
        }, 40000);
      }
    };

    for (let i = 0; i < 8; i++) {
      setTimeout(() => createHat(), i * 1000);
    }

    const interval = setInterval(createHat, 3000);

    return () => clearInterval(interval);
  }, []);

  return <div className="login-floating-container"></div>;
};

export default LoginFloatingHats;