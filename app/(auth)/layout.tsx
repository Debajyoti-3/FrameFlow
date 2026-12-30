import type { Metadata } from "next";
import Link from "next/link";
import { ModeToggle } from "@/components/theme-toggle";
import { BrandMark } from "@/components/brand-mark";

export const metadata: Metadata = {
  title: "Authentication - FrameFlow",
  description: "Sign in or sign up to FrameFlow",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="w-full border-b border-border bg-background/90 backdrop-blur-xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center">
            <BrandMark size="sm" />
          </Link>
          <ModeToggle />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full flex justify-center">{children}</div>
      </main>

      <footer className="w-full border-t border-border py-5">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
          <span>© {new Date().getFullYear()} FrameFlow. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/legal" className="hover:text-foreground transition-colors">
              Terms &amp; Privacy
            </Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">
              Support
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
