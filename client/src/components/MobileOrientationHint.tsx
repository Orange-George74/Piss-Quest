import React, { useEffect, useState } from 'react';
import { useIsMobile } from '../hooks/use-is-mobile';

/**
 * Component that shows a hint to rotate the device for better gaming experience on mobile
 * Only appears on mobile devices in portrait orientation
 */
const MobileOrientationHint: React.FC = () => {
  const isMobile = useIsMobile();
  const [isPortrait, setIsPortrait] = useState(false);
  
  useEffect(() => {
    // Check if device is in portrait mode
    const checkOrientation = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);
    };
    
    // Initial check
    checkOrientation();
    
    // Add listener for orientation changes
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);
    
    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);
  
  // Only show hint on mobile devices in portrait orientation
  if (!isMobile || !isPortrait) return null;
  
  return (
    <div 
      className="fixed top-2 left-1/2 transform -translate-x-1/2 bg-black/70 text-white 
                 px-3 py-1.5 rounded-full text-sm z-50 flex items-center gap-2"
      style={{ 
        boxShadow: '0 0 8px rgba(255, 215, 0, 0.6)',
        border: '1px solid #FFD700'
      }}
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="16" 
        height="16" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className="animate-pulse"
      >
        <path d="M17 3L21 7L17 11"></path>
        <path d="M3 13L7 17L3 21"></path>
        <rect x="10" y="3" width="4" height="18" rx="1"></rect>
      </svg>
      <span>Rotate for better experience</span>
    </div>
  );
};

export default MobileOrientationHint;