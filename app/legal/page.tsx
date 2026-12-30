"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ModeToggle } from "@/components/theme-toggle";
import { BrandMark } from "@/components/brand-mark";

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="w-full border-b border-border bg-background/90 backdrop-blur-xs sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center">
            <BrandMark size="sm" />
          </Link>
          <ModeToggle />
        </div>
      </header>

      <main className="flex-1 px-4 py-12 md:py-20 flex justify-center">
        <div className="w-full max-w-3xl space-y-10">
          <div className="space-y-4">
            <Link
              href="/sign-up"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Sign Up
            </Link>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-foreground">
              Terms &amp; <em className="italic">Privacy</em>
            </h1>
            <p className="font-mono text-xs text-muted-foreground">
              Last updated:{" "}
              {new Date().toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>

          <div className="space-y-10 rounded-lg border border-border bg-card p-6 sm:p-10">
            <section className="space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-foreground">
                1. Terms of Service
              </h2>

              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <div className="space-y-1.5">
                  <h3 className="font-medium text-foreground">
                    1.1 Acceptance of Terms
                  </h3>
                  <p>
                    By accessing and using FrameFlow (&quot;the Service&quot;), you agree to
                    be bound by these Terms of Service. If you do not agree to
                    these terms, please do not use the Service.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-medium text-foreground">
                    1.2 User Accounts
                  </h3>
                  <p>
                    You are responsible for safeguarding the password that you use
                    to access the Service and for any activities or actions under
                    your password. You agree not to disclose your password to any
                    third party.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-medium text-foreground">
                    1.3 Acceptable Use
                  </h3>
                  <p>You agree not to use the Service to:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      Upload or transmit any content that is illegal, harmful, or
                      offensive.
                    </li>
                    <li>
                      Interfere with or disrupt the integrity or performance of
                      the Service.
                    </li>
                    <li>
                      Attempt to gain unauthorized access to the Service or its
                      related systems.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <hr className="border-border" />

            <section className="space-y-5">
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-foreground">
                2. Privacy Policy
              </h2>

              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <div className="space-y-1.5">
                  <h3 className="font-medium text-foreground">
                    2.1 Information We Collect
                  </h3>
                  <p>
                    We collect information you provide directly to us, such as
                    when you create or modify your account, use our services, or
                    communicate with us. This includes your name, email address,
                    profile picture, and uploaded media.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-medium text-foreground">
                    2.2 How We Use Information
                  </h3>
                  <p>
                    We use the information we collect to provide, maintain, and
                    improve our services, as well as to communicate with you about
                    updates, security alerts, and support messages.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-medium text-foreground">
                    2.3 Third-Party Services
                  </h3>
                  <p>
                    We utilize third-party services like Cloudinary for media
                    processing and storage. By using our service, you acknowledge
                    that your uploaded content will be processed by these
                    specialized partners in accordance with their respective
                    privacy policies.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-medium text-foreground">
                    2.4 Data Security
                  </h3>
                  <p>
                    We implement reasonable security measures to protect your
                    personal information and media files. However, no method of
                    transmission over the Internet or electronic storage is 100%
                    secure.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-border py-5">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center font-mono text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} FrameFlow. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
