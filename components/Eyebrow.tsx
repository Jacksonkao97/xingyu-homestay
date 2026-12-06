/** A small label above a section title, led by a short oak rule. */
export default function Eyebrow({
  children,
  className = "text-secondary",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-medium tracking-[0.18em] uppercase ${className}`}
    >
      <span aria-hidden className="bg-accent h-px w-6" />
      {children}
    </p>
  );
}
