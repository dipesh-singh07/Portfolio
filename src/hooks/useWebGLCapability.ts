import { useEffect, useState } from 'react';

export interface WebGLCapability {
  supported: boolean;
  isMobile: boolean;
  dpr: number;
}

export function useWebGLCapability(): WebGLCapability {
  const [cap, setCap] = useState<WebGLCapability>(() => {
    if (typeof window === 'undefined') {
      return { supported: true, isMobile: false, dpr: 1 };
    }
    const mobile = window.innerWidth < 768;
    return {
      supported: checkWebGL(),
      isMobile: mobile,
      dpr: mobile ? Math.min(window.devicePixelRatio || 1, 1.25) : Math.min(window.devicePixelRatio || 1, 1.75),
    };
  });

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 768;
      setCap((prev) => ({
        ...prev,
        isMobile: mobile,
        dpr: mobile ? Math.min(window.devicePixelRatio || 1, 1.25) : Math.min(window.devicePixelRatio || 1, 1.75),
      }));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return cap;
}

function checkWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}
