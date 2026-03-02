import React, { useEffect } from 'react';

const LoginBackgroundFlow = () => {
  const svgIcons = [
    // Graduation Hat
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 3L1 9L12 15L21 12.09V17H23V9L12 3Z" fill="currentColor" opacity="0.6"/>
      <path d="M5 13.18V17.18C5 19.45 8.13 21.18 12 21.18C15.87 21.18 19 19.45 19 17.18V13.18L12 15.18L5 13.18Z" fill="currentColor" opacity="0.8"/>
    </svg>`,
    // Pen
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25Z" fill="currentColor" opacity="0.7"/>
      <path d="M20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="currentColor" opacity="0.5"/>
    </svg>`,
    // Backpack
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M17 4H15V2C15 1.45 14.55 1 14 1H10C9.45 1 9 1.45 9 2V4H7C5.9 4 5 4.9 5 6V19C5 20.1 5.9 21 7 21H17C18.1 21 19 20.1 19 19V6C19 4.9 18.1 4 17 4ZM11 3H13V4H11V3ZM17 19H7V6H9V7C9 7.55 9.45 8 10 8S11 7.55 11 7V6H13V7C13 7.55 13.45 8 14 8S15 7.55 15 7V6H17V19Z" fill="currentColor" opacity="0.6"/>
    </svg>`
  ];

  useEffect(() => {
    const createIcon = () => {
      const icon = document.createElement('div');
      icon.className = 'flow-icon';
      icon.innerHTML = svgIcons[Math.floor(Math.random() * svgIcons.length)];
      icon.style.left = Math.random() * 100 + '%';
      icon.style.animationDuration = (Math.random() * 10 + 15) + 's';
      icon.style.animationDelay = '0s';
      icon.style.color = '#3b82f6';
      icon.style.opacity = Math.random() * 0.4 + 0.3;
      icon.style.fontSize = (Math.random() * 10 + 20) + 'px';
      
      const container = document.querySelector('.login-background-flow');
      if (container) {
        container.appendChild(icon);
        
        setTimeout(() => {
          if (icon.parentNode) {
            icon.parentNode.removeChild(icon);
          }
        }, 25000);
      }
    };

    // Create icons immediately
    for (let i = 0; i < 8; i++) {
      setTimeout(() => createIcon(), i * 500);
    }

    const interval = setInterval(createIcon, 2000);

    return () => clearInterval(interval);
  }, [svgIcons]);

  return <div className="login-background-flow"></div>;
};

export default LoginBackgroundFlow;