export default function Button({ children, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`bg-primary text-white px-4 py-2 rounded-xl ${className}`}
    >
      {children}
    </button>
  );
}