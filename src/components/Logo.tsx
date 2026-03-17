import { cn } from "@/lib/utils";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("font-headline font-bold text-2xl text-primary hover:opacity-90 transition-opacity", className)}>
      Rejuva<span className="text-foreground">Shape</span>
    </Link>
  );
}
