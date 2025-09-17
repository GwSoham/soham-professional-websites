export function Label({ children, className, ...props }) {
  return <label className={`block font-semibold text-yellow-400 ${className || ""}`} {...props}>{children}</label>;
}