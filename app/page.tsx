"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BrandMark } from "@/components/brand-mark";
import { ProductShowcase } from "@/components/landing/product-showcase";
import {
  ImageIcon,
  VideoIcon,
  Share2Icon,
  Sparkles,
  Eraser,
  ArrowRight,
  ShieldCheck,
  Coins,
  Menu,
  X,
} from "lucide-react";
import { ModeToggle } from "@/components/theme-toggle";
import axios from "axios";

const featuresList = [
  {
    icon: VideoIcon,
    title: "Video Compressor",
    description:
      "Upload video files up to 15 MB, monitor original versus compressed output sizes, preview clips on hover, and download directly.",
    href: "/video-upload",
  },
  {
    icon: ImageIcon,
    title: "Background Remover",
    description:
      "Remove image backgrounds in a single step and compare the isolated result alongside the original before downloading.",
    href: "/remove-bg",
  },
  {
    icon: Eraser,
    title: "Background Changer",
    description:
      "Swap removed image backgrounds with any custom solid color using a live hex picker and side-by-side preview.",
    href: "/bg-change",
  },
  {
    icon: Sparkles,
    title: "Smart Image Enhancer",
    description:
      "Automatically tag uploaded photos and fine-tune brightness, contrast, saturation, warmth, sharpness, and blur.",
    href: "/smart-enhance",
  },
  {
    icon: Share2Icon,
    title: "Social Share Crop",
    description:
      "Reformat images to exact aspect ratios for Instagram, TikTok, YouTube, Twitter, Facebook, LinkedIn, Pinterest, and Discord.",
    href: "/social-share",
  },
  {
    icon: Coins,
    title: "Credit-Based Access",
    description:
      "Track available and used credits from your dashboard and top up with one-time credit packages when you need more capacity.",
    href: "/subscription",
  },
];

function LandingPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await axios.get("/api/profile");
        if (res.data.user) {
          setUser(res.data.user);
        }
      } catch (err) {
        console.log("Not logged in");
      } finally {
        setCheckingAuth(false);
      }
    };
    checkUser();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="sticky top-0 z-30 w-full border-b border-border bg-background/90 backdrop-blur-xs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between gap-4">
            <Link href="/" className="flex items-center">
              <BrandMark size="sm" />
            </Link>

            <nav className="hidden md:flex items-center gap-7 font-mono text-xs text-muted-foreground">
              <a
                href="#showcase"
                className="hover:text-foreground transition-colors"
              >
                Workspace
              </a>
              <a
                href="#features"
                className="hover:text-foreground transition-colors"
              >
                Features
              </a>
              <Link
                href="/subscription"
                className="hover:text-foreground transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="/dashboard"
                className="hover:text-foreground transition-colors"
              >
                Dashboard
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <ModeToggle />
              {!checkingAuth &&
                (user ? (
                  <Button
                    size="sm"
                    onClick={() => router.push("/dashboard")}
                    className="hidden sm:inline-flex"
                  >
                    Dashboard
                  </Button>
                ) : (
                  <>
                    <Link
                      href="/sign-in"
                      className="hidden sm:inline-flex h-8 items-center px-3 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Sign In
                    </Link>
                    <Button
                      size="sm"
                      onClick={() => router.push("/sign-up")}
                      className="hidden sm:inline-flex"
                    >
                      Get Started
                    </Button>
                  </>
                ))}
              <Button
                variant="outline"
                size="icon"
                className="md:hidden h-9 w-9"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 py-4 space-y-3">
            <nav className="flex flex-col space-y-2 font-mono text-xs text-muted-foreground">
              <a
                href="#showcase"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-foreground transition-colors"
              >
                Workspace
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-foreground transition-colors"
              >
                Features
              </a>
              <Link
                href="/subscription"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-foreground transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-foreground transition-colors"
              >
                Dashboard
              </Link>
            </nav>
            {!checkingAuth && (
              <div className="pt-3 border-t border-border flex flex-col gap-2">
                {user ? (
                  <Button
                    size="sm"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      router.push("/dashboard");
                    }}
                  >
                    Go to Dashboard
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        router.push("/sign-in");
                      }}
                    >
                      Sign In
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        router.push("/sign-up");
                      }}
                    >
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-20 pb-14 sm:pt-28 sm:pb-20 text-center">
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Image &amp; video processing workspace
            </div>

            <h1 className="font-serif font-normal tracking-[-0.025em] leading-[1.03] text-foreground text-5xl sm:text-7xl lg:text-[84px]">
              Transform your media.
              <br />
              <em className="italic text-foreground">Elevate your creativity.</em>
            </h1>

            <p className="mx-auto max-w-xl text-base sm:text-[17px] leading-relaxed text-muted-foreground">
              FrameFlow brings powerful image and video transformation tools into
              one calm workspace. Enhance, crop, remove backgrounds, and
              compress media effortlessly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Button
                size="lg"
                onClick={() => router.push(user ? "/dashboard" : "/sign-up")}
                className="w-full sm:w-auto"
              >
                {user ? "Open Dashboard" : "Start Processing Free"}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => router.push("/subscription")}
                className="w-full sm:w-auto"
              >
                View Pricing Plans
              </Button>
            </div>
          </div>
        </section>

        <section
          id="showcase"
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28"
        >
          <ProductShowcase />
        </section>

        <section
          id="features"
          className="border-t border-border bg-card py-20 sm:py-28"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Capabilities
              </p>
              <h2 className="font-serif font-normal text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.08] text-foreground">
                Every essential media tool,{" "}
                <em className="italic">unified in one studio.</em>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Designed for creators and teams who want direct controls, clean
                previews, and predictable exports without switching between apps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border rounded-lg overflow-hidden">
              {featuresList.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Link
                    key={feature.title}
                    href={feature.href}
                    className="group bg-card p-6 sm:p-7 transition-colors hover:bg-background flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-base font-medium text-foreground">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground group-hover:text-primary transition-colors">
                      Open tool
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-background">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 sm:divide-x divide-border">
            <div className="sm:pr-8 space-y-1.5">
              <div className="font-serif text-3xl sm:text-4xl text-foreground">
                15 MB
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Direct video upload &amp; compression
              </div>
            </div>
            <div className="sm:px-8 space-y-1.5">
              <div className="font-serif text-3xl sm:text-4xl text-foreground">
                25+ Presets
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Social media crop dimensions
              </div>
            </div>
            <div className="sm:pl-8 space-y-1.5">
              <div className="font-serif text-3xl sm:text-4xl text-foreground">
                Pay as you go
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                One-time credit top-up packages
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-card py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="font-serif font-normal text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.08] text-foreground">
              Ready to streamline your{" "}
              <em className="italic">media workflow?</em>
            </h2>
            <p className="mx-auto max-w-lg text-sm sm:text-base text-muted-foreground leading-relaxed">
              Create your account to start uploading, enhancing, cropping, and
              compressing assets from a single workspace.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Button
                size="lg"
                onClick={() => router.push(user ? "/dashboard" : "/sign-up")}
                className="w-full sm:w-auto"
              >
                {user ? "Go to Dashboard" : "Get Started Free"}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => router.push("/subscription")}
                className="w-full sm:w-auto"
              >
                Explore Credits
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <Link href="/" className="inline-flex">
                <BrandMark size="sm" />
              </Link>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-[220px]">
                Image and video transformation workspace for creators and teams.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                Media Tools
              </h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>
                  <Link href="/video-upload" className="hover:text-foreground transition-colors">
                    Video Compressor
                  </Link>
                </li>
                <li>
                  <Link href="/remove-bg" className="hover:text-foreground transition-colors">
                    Background Remover
                  </Link>
                </li>
                <li>
                  <Link href="/bg-change" className="hover:text-foreground transition-colors">
                    Background Changer
                  </Link>
                </li>
                <li>
                  <Link href="/smart-enhance" className="hover:text-foreground transition-colors">
                    Smart Enhancer
                  </Link>
                </li>
                <li>
                  <Link href="/social-share" className="hover:text-foreground transition-colors">
                    Social Share Crop
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                Platform
              </h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>
                  <Link href="/dashboard" className="hover:text-foreground transition-colors">
                    My Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/subscription" className="hover:text-foreground transition-colors">
                    Pricing Packages
                  </Link>
                </li>
                <li>
                  <Link href="/profile-page" className="hover:text-foreground transition-colors">
                    Profile Settings
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Get Support
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                Trust &amp; Contact
              </h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>Secure SSL payments</span>
                </li>
                <li>
                  <a
                    href="mailto:support@frameflow.app"
                    className="hover:text-foreground transition-colors"
                  >
                    support@frameflow.app
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-muted-foreground">
            <span>
              © {new Date().getFullYear()} FrameFlow. All rights reserved.
            </span>
            <div className="flex gap-5">
              <Link href="/legal" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/legal" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
