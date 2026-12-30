"use client"

import { Button } from "@/components/ui/button"
import { Home, Search, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background text-foreground">
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 sm:p-8 text-center space-y-6">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-md border border-border bg-background text-muted-foreground">
          <Search className="h-5 w-5" />
        </div>
        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            404
          </div>
          <h1 className="font-serif text-4xl font-normal tracking-[-0.02em] text-foreground">
            Page not <em className="italic">found</em>
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Button>
          <Button asChild className="flex-1">
            <Link href="/">
              <Home className="h-4 w-4" />
              Return Home
            </Link>
          </Button>
        </div>
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Need help?{' '}
        <Link
          href="/contact"
          className="text-foreground underline underline-offset-4 hover:text-primary transition-colors"
        >
          Contact support
        </Link>
      </p>
    </div>
  )
}
