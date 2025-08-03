import { useState, useEffect } from "react";

export interface ScreenSize {
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLargeDesktop: boolean;
}

export const useScreenSize = (): ScreenSize => {
  const [screenSize, setScreenSize] = useState<ScreenSize>({
    width: 0,
    height: 0,
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isLargeDesktop: false,
  });

  useEffect(() => {
    const updateScreenSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      setScreenSize({
        width,
        height,
        isMobile: width < 768, // md breakpoint
        isTablet: width >= 768 && width < 1024, // lg breakpoint
        isDesktop: width >= 1024 && width < 1280, // xl breakpoint
        isLargeDesktop: width >= 1280, // 2xl breakpoint
      });
    };

    // Check on mount
    updateScreenSize();

    // Add resize listener
    window.addEventListener("resize", updateScreenSize);

    // Cleanup
    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);

  return screenSize;
};

// Convenience hook for just mobile detection
export const useIsMobile = (): boolean => {
  const { isMobile } = useScreenSize();
  return isMobile;
};
