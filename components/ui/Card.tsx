import { cn } from "@/lib/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  return (
    <div className={cn("rounded-2xl border border-zinc-200 p-6", className)}>
      {children}
    </div>
  );
}
