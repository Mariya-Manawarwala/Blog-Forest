import React from "react";

const Button = ({
  children,
  variant = "primary",
  className = "",
  ...props
}) => {
  const base =
    "px-6 py-2.5 rounded-lg font-medium transition-all duration-300 transform active:scale-95 text-sm flex items-center justify-center gap-2";

  const variants = {
    primary:
      "bg-brand text-white hover:bg-brand-hover shadow-md hover:shadow-lg",
    secondary:
      "bg-transparent border border-light-border dark:border-dark-border text-light-text dark:text-dark-text hover:border-brand hover:text-brand",
    danger:
      "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400",
    ghost:
      "text-light-muted dark:text-dark-muted hover:text-brand dark:hover:text-brand",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
