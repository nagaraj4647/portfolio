import { useLocation } from 'react-router-dom';

/**
 * CSS-only page transition. Framer Motion used to live here and pulled the
 * whole animation library into the first paint of the home page.
 */
export default function PageTransition({ children }) {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-enter">
      {children}
    </div>
  );
}
