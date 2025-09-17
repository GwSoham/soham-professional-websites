export function Card({ children, className }) {
  return <div className={`bg-black shadow-xl rounded-xl p-6 ${className || ""}`}>{children}</div>;
}
export function CardHeader({ children }) { return <div className="mb-4">{children}</div>; }
export function CardTitle({ children, className }) { return <h3 className={`text-2xl font-bold text-yellow-400 ${className || ""}`}>{children}</h3>; }
export function CardDescription({ children, className }) { return <p className={`text-yellow-300 ${className || ""}`}>{children}</p>; }
export function CardContent({ children, className }) { return <div className={`${className || ""}`}>{children}</div>; }