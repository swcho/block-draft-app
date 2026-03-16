import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { trackPageView } from '@/analytics';

// Place this hook once inside a component that is always mounted (e.g. App).
// It fires a page_view event whenever the route changes.
export function usePageTracking(): void {
  const location = useLocation();

  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location]);
}
