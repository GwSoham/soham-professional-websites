export function Textarea({ className, ...props }) {
  return <textarea className={`w-full bg-black text-white border border-yellow-400 rounded-md px-3 py-2 focus:border-yellow-400 focus:ring focus:ring-yellow-400 ${className || ""}`} {...props} />;
}