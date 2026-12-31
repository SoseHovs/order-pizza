export default function Input({
  variant = "dashed",
  className = "",
  ...props
}) {
  const base = `
    w-36 rounded-2xl bg-white/70 px-4 py-1
    tracking-wider text-gray-500/60
    sm:w-48 md:w-72
    transition-all duration-500 ease-in-out
  `;

  const variants = {
    dashed: `
      border border-gray-100
      focus:outline-2 focus:outline-amber-100 focus:outline-dashed
    `,
    solid: `
      border-2 border-yellow-300
      focus:border-amber-500 focus:ring-2 focus:ring-yellow-400
    `,
  };

  return (
    <input {...props} className={`${base} ${variants[variant]} ${className}`} />
  );
}
