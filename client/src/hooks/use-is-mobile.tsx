import { useState, useEffect } from 'react';

/**
 * Hook to detect if the current device is a mobile device
 * based on screen size and user agent
 * @returns boolean indicating if the current device is mobile
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    // Function to check if device is mobile based on screen size and user agent
    const checkIfMobile = () => {
      // Check screen size (width less than 768px is considered mobile)
      const isMobileBySize = window.innerWidth < 768;
      
      // Check user agent for mobile device indicators
      const isMobileByAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      
      // Consider device mobile if either condition is true
      setIsMobile(isMobileBySize || isMobileByAgent);
    };
    
    // Initial check
    checkIfMobile();
    
    // Add event listener for window resize to update if needed
    window.addEventListener('resize', checkIfMobile);
    
    // Clean up event listener on unmount
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);
  
  return isMobile;
}