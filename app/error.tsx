'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Home, RefreshCw, AlertCircle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error caught by error boundary:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 sm:p-8 text-center space-y-6">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-destructive/30 bg-destructive/10 text-destructive">
          <AlertCircle className="h-5 w-5" />
        </div>
        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Error 500
          </div>
          <h1 className="font-serif text-4xl font-normal tracking-[-0.02em] text-foreground">
            Something went <em className="italic">wrong</em>
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We encountered an unexpected error. Please try again in a moment.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
          <Button variant="outline" onClick={reset} className="flex-1">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
          <Button asChild className="flex-1">
            <Link href="/">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </Button>
        </div>
        {process.env.NODE_ENV === 'development' && (
          <div className="p-3.5 rounded-md border border-destructive/20 bg-destructive/5 text-left">
            <h3 className="font-mono text-[10px] uppercase tracking-wider text-destructive mb-1.5">
              Error Details
            </h3>
            <pre className="font-mono text-xs text-destructive overflow-auto">
              {error.message}
            </pre>
            {error.digest && (
              <p className="font-mono text-[11px] text-muted-foreground mt-2">
                Digest: {error.digest}
              </p>
            )}
          </div>
        )}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        If the problem persists, please{' '}
        <a
          href="/contact"
          className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
        >
          contact support
        </a>
        .
      </p>
    </div>
  );
}
