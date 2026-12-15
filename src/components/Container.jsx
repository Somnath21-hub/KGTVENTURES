/**
 * Centered layout container constrained to 1200px max width with consistent horizontal padding.
 */
export default function Container({ children, className = '', as: Component = 'div' }) {
  return (
    <Component className={`mx-auto w-full max-w-container px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </Component>
  );
}
