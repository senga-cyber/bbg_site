import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button type={type} data-variant={variant} {...props}>
      {children}
    </button>
  );
}
