import React from 'react';

const FadeIn = ({ children, delay = 0, duration = 0.5, className = '' }) => {
    return (
        <div
            className={`fade-in-wrap ${className}`}
            style={{
                animation: `fadeInUp ${duration}s ease-out ${delay}s both`
            }}
        >
            {children}
        </div>
    );
};

export default FadeIn;

/* Ensure to add to index.css or a global css:
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
*/
