import { useState, useEffect } from "react";
import { useMediaQuery } from "react-responsive";

export const useDeviceSizes = () => {
  const [mounted, setMounted] = useState(false);

  // Wait for client-side render
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isDesktop = useMediaQuery({ minWidth: 1025 }, undefined, mounted);
  const isTablet = useMediaQuery(
    { minWidth: 768, maxWidth: 1024 },
    undefined,
    mounted,
  );
  const isMobile = useMediaQuery({ maxWidth: 767 }, undefined, mounted);
  const isNotMobile = useMediaQuery({ minWidth: 768 }, undefined, mounted);

  if (!mounted) {
    // Return stable placeholder values so SSR + first client render match
    return {
      isDesktop: false,
      isTablet: false,
      isMobile: false,
      isNotMobile: false,
    };
  }

  return {
    isDesktop,
    isTablet,
    isMobile,
    isNotMobile,
  };
};
