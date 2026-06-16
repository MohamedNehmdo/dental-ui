import Link from "next/link";

const variantStyles = {
  primary: "bg-sky-600 text-white shadow-sm hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed",
  secondary: "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed",
} as const;

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof variantStyles;
  target?: string;
  rel?: string;
} & (
  | { href: string; onClick?: never; disabled?: never; type?: never }
  | { href?: never; onClick: () => void; disabled?: boolean; type?: never }
  | { href?: never; onClick?: never; type: "submit"; disabled?: boolean }
);

export function Button({ children, className = "", variant = "primary", ...props }: ButtonProps) {
  const baseClass = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold ${variantStyles[variant]} ${className}`;

  if ("onClick" in props && props.onClick) {
    return (
      <button
        type="button"
        onClick={props.onClick}
        disabled={props.disabled}
        className={baseClass}
      >
        {children}
      </button>
    );
  }

  if ("type" in props && props.type === "submit") {
    return (
      <button type="submit" disabled={props.disabled} className={baseClass}>
        {children}
      </button>
    );
  }

  return (
    <Link href={props.href} className={baseClass} target={props.target} rel={props.rel}>
      {children}
    </Link>
  );
}
