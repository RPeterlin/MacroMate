"use client";

import { ButtonVariants } from "../lib/types/navbarTypes";

export default function Button({
  children,
  clickHandler,
  variant = "base",
  className = "",
  disabled = false,
}: {
  children: React.ReactNode;
  clickHandler: (event: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: ButtonVariants;
  className?: string;
  disabled?: boolean;
}) {
  const baseClasses =
    "h-12 w-50 text-base font-bold rounded-sm transition disabled:opacity-50 cursor-pointer";

  if (variant === "hollow") {
    return (
      <button
        onClick={clickHandler}
        disabled={disabled}
        className={`${baseClasses} border-primary border hover:bg-primary ${className}`}
      >
        {children}
      </button>
    );
  } else {
    return (
      <button
        onClick={clickHandler}
        disabled={disabled}
        className={`${baseClasses} bg-primary hover:bg-primary ${className}`}
      >
        {children}
      </button>
    );
  }
}
