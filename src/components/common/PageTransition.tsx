'use client';

import { usePathname } from 'next/navigation';

/**
 * Four edge bars that sweep in for 0.3s whenever the route changes, then disappear. The wrapper
 * is keyed on the pathname so the CSS animation restarts on every navigation; the keyframes end
 * at opacity 0, so nothing has to be unmounted by an effect.
 */
export function PageTransition() {
  const pathname = usePathname();

  return (
    <div key={pathname} className="fixed inset-0 z-9999 pointer-events-none" aria-hidden="true">
      {/* Top overlay */}
      <div
        className="absolute top-0 left-0 w-full h-1 bg-linear-to-r/srgb from-blue-600 via-blue-500 to-blue-600 transform origin-left"
        style={{
          animation: 'slideInFromLeft 0.3s ease-out forwards',
        }}
      />

      {/* Bottom overlay */}
      <div
        className="absolute bottom-0 right-0 w-full h-1 bg-linear-to-r/srgb from-blue-600 via-blue-500 to-blue-600 transform origin-right"
        style={{
          animation: 'slideInFromRight 0.3s ease-out forwards',
        }}
      />

      {/* Left overlay */}
      <div
        className="absolute top-0 left-0 w-1 h-full bg-linear-to-b/srgb from-blue-600 via-blue-500 to-blue-600 transform origin-top"
        style={{
          animation: 'slideInFromTop 0.3s ease-out forwards',
        }}
      />

      {/* Right overlay */}
      <div
        className="absolute top-0 right-0 w-1 h-full bg-linear-to-b/srgb from-blue-600 via-blue-500 to-blue-600 transform origin-bottom"
        style={{
          animation: 'slideInFromBottom 0.3s ease-out forwards',
        }}
      />

      <style jsx>{`
        @keyframes slideInFromLeft {
          0% {
            transform: scaleX(0);
            opacity: 1;
          }
          99% {
            transform: scaleX(1);
            opacity: 1;
          }
          100% {
            transform: scaleX(1);
            opacity: 0;
          }
        }

        @keyframes slideInFromRight {
          0% {
            transform: scaleX(0);
            opacity: 1;
          }
          99% {
            transform: scaleX(1);
            opacity: 1;
          }
          100% {
            transform: scaleX(1);
            opacity: 0;
          }
        }

        @keyframes slideInFromTop {
          0% {
            transform: scaleY(0);
            opacity: 1;
          }
          99% {
            transform: scaleY(1);
            opacity: 1;
          }
          100% {
            transform: scaleY(1);
            opacity: 0;
          }
        }

        @keyframes slideInFromBottom {
          0% {
            transform: scaleY(0);
            opacity: 1;
          }
          99% {
            transform: scaleY(1);
            opacity: 1;
          }
          100% {
            transform: scaleY(1);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
