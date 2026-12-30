import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export function RouteFocusManager() {
  const { pathname } = useLocation();
  const isInitialRender = useRef(true);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      const heading = document.querySelector('main h1');
      if (heading instanceof HTMLElement) {
        if (!heading.hasAttribute('tabindex')) {
          heading.setAttribute('tabindex', '-1');
        }
        heading.focus({ preventScroll: true });
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  return null;
}
