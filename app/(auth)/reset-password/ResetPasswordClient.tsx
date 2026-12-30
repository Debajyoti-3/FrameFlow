"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function ResetPasswordClient() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }

    if (!passwordRegex.test(password)) {
      toast.error("Password must be at least 8 characters and a number");
      return;
    }

    setLoading(true);

    try {
      await axios.post("/api/reset-password", {
        token,
        newPassword: password,
      });

      setSuccess(true);
      toast.success("Password reset successful. You can now log in.");
    } catch {
      toast.error("Failed to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="w-full max-w-[400px]">
        <div className="rounded-lg border border-border bg-card p-6 sm:p-8 space-y-6 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-border bg-destructive/10 text-destructive">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-normal tracking-[-0.02em] text-foreground">
              Invalid or <em className="italic">expired</em> link
            </h1>
            <p className="text-sm text-muted-foreground">
              The password reset link is invalid or has expired.
            </p>
          </div>
          <Button asChild className="w-full">
            <Link href="/forgot-password">Request New Link</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="w-full max-w-[400px]">
        <div className="rounded-lg border border-border bg-card p-6 sm:p-8 space-y-6 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-border bg-secondary text-primary">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-normal tracking-[-0.02em] text-foreground">
              Password <em className="italic">updated</em>
            </h1>
            <p className="text-sm text-muted-foreground">
              Your password has been successfully updated.
            </p>
          </div>
          <Button asChild className="w-full">
            <Link href="/sign-in">Continue to Sign In</Link>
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
            New <em className="italic">password</em>
          </h1>
          <p className="text-sm text-muted-foreground">
            Choose a strong password for your account
          </p>
        </div>

        <form onSubmit={handleReset} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="new-password">New Password</Label>
            <div className="relative">
              <Input
                id="new-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
                placeholder="Enter new password"
                required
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
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="confirm-password">Confirm Password</Label>
            <Input
              id="confirm-password"
              type={showPassword ? "text" : "password"}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Confirm new password"
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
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
