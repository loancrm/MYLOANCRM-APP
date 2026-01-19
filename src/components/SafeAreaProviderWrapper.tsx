import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Web-safe wrapper for SafeAreaProvider
// This prevents the "removeChild" error on web by suppressing DOM cleanup errors
const SafeAreaProviderWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      // Suppress the removeChild error on web (known issue with react-native-safe-area-context)
      const originalRemoveChild = Node.prototype.removeChild;
      
      // Patch removeChild to catch and suppress the specific error
      Node.prototype.removeChild = function(child: Node) {
        try {
          return originalRemoveChild.call(this, child);
        } catch (error: any) {
          // Suppress NotFoundError for removeChild from safe-area-context
          if (
            error?.name === 'NotFoundError' &&
            (error?.message?.includes('removeChild') ||
             error?.stack?.includes('react-native-safe-area-context') ||
             error?.stack?.includes('NativeSafeAreaProvider'))
          ) {
            // Node was already removed, which is fine - return the child to satisfy the return type
            return child;
          }
          // Re-throw other errors
          throw error;
        }
      };

      // Also suppress uncaught errors in the console
      const originalError = console.error;
      const errorHandler = (...args: any[]) => {
        const errorMessage = String(args[0] || '');
        // Suppress the specific removeChild error from safe-area-context
        if (
          errorMessage.includes('removeChild') &&
          (errorMessage.includes('react-native-safe-area-context') ||
           errorMessage.includes('NativeSafeAreaProvider'))
        ) {
          // Silently ignore this known harmless error
          return;
        }
        // Log other errors normally
        originalError.apply(console, args);
      };
      
      console.error = errorHandler;

      return () => {
        // Restore original methods on cleanup
        Node.prototype.removeChild = originalRemoveChild;
        console.error = originalError;
      };
    }
  }, []);

  if (Platform.OS === 'web') {
    // On web, provide initial metrics to prevent measurement issues
    return (
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 0, height: 0 },
          insets: { top: 0, left: 0, right: 0, bottom: 0 },
        }}
      >
        {children}
      </SafeAreaProvider>
    );
  }

  // On native, use SafeAreaProvider normally
  return <SafeAreaProvider>{children}</SafeAreaProvider>;
};

export default SafeAreaProviderWrapper;

