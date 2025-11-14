function Button({ children, variant = "primary", className = "", ...props }) {
  const base =
    "px-4 py-2 rounded-lg text-white font-semibold transition w-full";

  const styles = {
    primary: "bg-indigo-600 hover:bg-indigo-700",
    danger: "bg-red-600 hover:bg-red-700",
  };

  return (
    <button
      type="submit" 
      {...props}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
