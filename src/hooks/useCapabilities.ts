import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  webglSupported: boolean;
  prefersReducedMotion: boolean;
  isMobile: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function useCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>(() => ({
    webglSupported: detectWebGL(),
    prefersReducedMotion:
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  }));

  useEffect(() => {
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotion = () => {
      setCapabilities((prev) => ({
        ...prev,
        prefersReducedMotion: motionMq.matches,
      }));
    };

    const handleResize = () => {
      setCapabilities((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
      }));
    };

    motionMq.addEventListener('change', handleMotion);
    window.addEventListener('resize', handleResize);
    return () => {
      motionMq.removeEventListener('change', handleMotion);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return capabilities;
}
