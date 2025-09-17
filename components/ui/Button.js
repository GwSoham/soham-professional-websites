export function Button({ children, variant, className, ...props }) {
  const base = "px-4 py-2 rounded-md font-semibold transition-colors duration-200";
  const style = variant === "outline"
    ? "border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
    : "bg-[#FFD700] text-black hover:bg-yellow-600";
  return <button className={`${base} ${style} ${className || ""}`} {...props}>{children}</button>;
}