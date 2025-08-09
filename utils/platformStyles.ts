import { Platform } from 'react-native';

export const createShadowStyle = (
  color: string = '#000',
  offset: { width: number; height: number } = { width: 0, height: 2 },
  opacity: number = 0.25,
  radius: number = 3.84,
  elevation: number = 5
) => {
  return Platform.select({
    ios: {
      shadowColor: color,
      shadowOffset: offset,
      shadowOpacity: opacity,
      shadowRadius: radius,
    },
    android: {
      elevation,
    },
    web: {
      boxShadow: `${offset.width}px ${offset.height}px ${radius}px rgba(${
        color === '#000' ? '0,0,0' : '255,215,0'
      },${opacity})`,
    },
  }) as any;
};

// Suppress React Native Web warnings
if (typeof window !== 'undefined') {
  // More aggressive warning suppression for web
  const originalWarn = console.warn;
  console.warn = (...args) => {
    const message = args[0];
    if (
      typeof message === 'string' &&
      (message.includes('"shadow*" style props are deprecated') || 
       message.includes('props.pointerEvents is deprecated') ||
       message.includes('Use "boxShadow"') ||
       message.includes('Use style.pointerEvents'))
    ) {
      return; // Suppress these specific warnings
    }
    originalWarn.apply(console, args);
  };
  
  // Also suppress at the warnOnce level
  if (window.__REACT_NATIVE_WEB_WARN_ONCE_CACHE__) {
    window.__REACT_NATIVE_WEB_WARN_ONCE_CACHE__.clear();
  }
}
