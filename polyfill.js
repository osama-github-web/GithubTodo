// Comprehensive warning suppression for React Native Web and Reanimated
const originalWarn = console.warn;
const originalError = console.error;

console.warn = (...args) => {
  const message = String(args[0]);
  
  // Suppress React Native Web warnings
  if (
    message.includes('"shadow*" style props are deprecated') || 
    message.includes('props.pointerEvents is deprecated') ||
    message.includes('Use "boxShadow"') ||
    message.includes('Use style.pointerEvents')
  ) {
    return;
  }
  
  // Suppress Reanimated layout animation warnings
  if (
    message.includes('[Reanimated]') &&
    message.includes('may be overwritten by a layout animation')
  ) {
    return;
  }
  
  originalWarn.apply(console, args);
};

console.error = (...args) => {
  const message = String(args[0]);
  
  // Suppress similar error messages
  if (
    message.includes('"shadow*" style props are deprecated') || 
    message.includes('[Reanimated]')
  ) {
    return;
  }
  
  originalError.apply(console, args);
};
