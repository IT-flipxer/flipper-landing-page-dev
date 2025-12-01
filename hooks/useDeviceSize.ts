import { useMediaQuery } from "react-responsive";

interface DeviceSizes {
  isDesktop: boolean;
  isTablet: boolean;
  isMobile: boolean;
  isNotMobile: boolean;
}

export const useDeviceSizes = (): DeviceSizes => {
  const isDesktop = useMediaQuery({ minWidth: 1025 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const isNotMobile = useMediaQuery({ minWidth: 768 });

  return {
    isDesktop,
    isTablet,
    isMobile,
    isNotMobile,
  };
};
