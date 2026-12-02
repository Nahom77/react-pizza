import type React from "react";
import type { ReactNode } from "react";
import { Link } from "react-router";

type ButtonVariant = "primary" | "secondary" | "round" | "small";

interface Props {
  children: ReactNode;
  disabled?: boolean;
  to?: string;
  type: ButtonVariant;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

function Button({ children, disabled, to, type, onClick }: Props) {
  const base =
    "inline-block bg-yellow-400 text-sm hover:bg-yellow-300 focus:bg-yellow-300 font-semibold text-stone-800 uppercase tracking-wide rounded-full focus:outline-none focus:ring focus:ring-yellow-300 focus:ring-offset-2 transition-colors duration-300 disabled:cursor-not-allowed";

  const styles = {
    primary: base + " px-4 py-3 md:px-6 md:py-4",
    secondary:
      "inline-block text-sm px-4 py-2.5 md:px-6 md:py-3.5 border border-stone-200 hover:bg-stone-300 focus:bg-stone-300 font-semibold text-stone-400 hover:text-stone-800 focus:text-stone-800 uppercase tracking-wide rounded-full focus:outline-none focus:ring focus:ring-stone-200 focus:ring-offset-2 transition-colors duration-300 disabled:cursor-not-allowed",
    small: base + " py-2 md:py-2.5 px-4 md:px-5 text-xs",
    round: base + " py-1 md:py-2 px-2.5 md:px-3.5 text-sm ",
  };

  if (to)
    return (
      <Link to={to} className={styles[type]}>
        {children}
      </Link>
    );

  if (onClick)
    return (
      <button disabled={disabled} onClick={onClick} className={styles[type]}>
        {children}
      </button>
    );

  return (
    <button disabled={disabled} className={styles[type]}>
      {children}
    </button>
  );
}
export default Button;
