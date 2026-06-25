import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export default function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-black text-white hover:opacity-90",
    secondary: "bg-zinc-100 text-black hover:bg-zinc-200",
    outline: "border border-zinc-300 hover:bg-zinc-100",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-lg px-5 py-3 font-medium transition",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
