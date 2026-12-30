"use client";

import axios from "axios";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { Turnstile } from "@/components/ui/turnstile";

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;

    setFormData((prev) => ({ ...prev, [id]: value }));

    if (id === "email") {
      setErrors((prev) => ({
        ...prev,
        email:
          value.length === 0
            ? ""
            : emailRegex.test(value)
              ? ""
              : "Invalid email format",
      }));
    }

    if (id === "password") {
      setErrors((prev) => ({
        ...prev,
        password:
          value.length === 0
            ? ""
            : passwordRegex.test(value)
              ? ""
              : "Password must be at least 8 characters and include a number",
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (errors.email || errors.password) {
      toast.error("Fix validation errors first");
      return;
    }

    if (!turnstileToken) {
      toast.error("Please complete the Turnstile captcha verification.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("/api/signup", {
        ...formData,
        turnstileToken,
      });

      if (response.status === 200 || response.status === 201) {
        toast.success("Account created successfully");
        router.push("/sign-in");
      }
    } catch (error: any) {
      console.error("Signup failed:", error);
      if (error.response?.status === 429) {
        toast.error("Too many requests!");
      } else {
        toast.error(error.response?.data?.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[420px]">
      <div className="rounded-lg border border-border bg-card p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5 text-center">
          <h1 className="font-serif text-4xl font-normal tracking-[-0.02em] text-foreground">
            Create your <em className="italic">account</em>
          </h1>
          <p className="text-sm text-muted-foreground">
            Start transforming images and videos in one workspace
          </p>
        </div>

        <div className="space-y-5">
          <a
            href="/api/google"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "w-full h-10"
            )}
          >
            <svg className="w-4 h-4 mr-1.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </a>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center font-mono text-[10px] uppercase tracking-wider">
              <span className="bg-card px-2 text-muted-foreground">or</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className={errors.email ? "border-destructive focus-visible:border-destructive" : undefined}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className={cn(
                    "pr-10",
                    errors.password && "border-destructive focus-visible:border-destructive"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password ? (
                <p className="text-xs text-destructive">{errors.password}</p>
              ) : (
                <p className="font-mono text-[10px] text-muted-foreground">
                  Must be at least 8 characters and include a number
                </p>
              )}
            </div>

            <div className="flex items-start gap-2.5 pt-1">
              <input
                type="checkbox"
                id="terms"
                className="mt-0.5 h-4 w-4 rounded border-input accent-primary cursor-pointer"
                required
              />
              <label htmlFor="terms" className="text-xs leading-relaxed text-muted-foreground cursor-pointer">
                I agree to FrameFlow&apos;s{" "}
                <Link
                  href="/legal"
                  className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                >
                  Terms of Service &amp; Privacy Policy
                </Link>
                .
              </label>
            </div>

            <div className="overflow-x-auto">
              <Turnstile onVerify={setTurnstileToken} />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={loading || !!errors.email || !!errors.password}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>
        </div>
      </div>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/sign-in"
          className="font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
