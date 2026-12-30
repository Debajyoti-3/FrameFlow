"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Turnstile } from "@/components/ui/turnstile";

export default function page() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!turnstileToken) {
      toast.error("Please complete the Turnstile captcha verification.");
      return;
    }
    setLoading(true);

    try {
      await axios.post("/api/forgot-password", { email, turnstileToken });
      setSubmitted(true);
      toast.success("If an account exists, a reset link has been sent.");
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="w-full max-w-[400px]">
        <div className="rounded-lg border border-border bg-card p-6 sm:p-8 space-y-6 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-border bg-secondary text-primary">
            <Mail className="h-5 w-5" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-normal tracking-[-0.02em] text-foreground">
              Check your <em className="italic">email</em>
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We&apos;ve sent a password reset link to{" "}
              <span className="font-medium text-foreground">{email}</span>.
            </p>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Didn&apos;t receive the email? Check your spam folder or{" "}
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-foreground underline underline-offset-4 hover:text-primary transition-colors cursor-pointer"
            >
              try another address
            </button>
            .
          </p>
          <Button variant="outline" asChild className="w-full">
            <Link href="/sign-in">Return to Sign In</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[400px]">
      <div className="rounded-lg border border-border bg-card p-6 sm:p-8 space-y-6">
        <div className="space-y-1.5 text-center">
          <h1 className="font-serif text-4xl font-normal tracking-[-0.02em] text-foreground">
            Reset <em className="italic">password</em>
          </h1>
          <p className="text-sm text-muted-foreground">
            Enter your email to receive a reset link
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="overflow-x-auto">
            <Turnstile onVerify={setTurnstileToken} />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Sending link..." : "Send Reset Link"}
          </Button>
        </form>
      </div>

      <p className="mt-5 text-center">
        <Link
          href="/sign-in"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Sign In
        </Link>
      </p>
    </div>
  );
}
