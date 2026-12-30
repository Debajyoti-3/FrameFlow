"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mail, Phone, MapPin, Send, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { BrandMark } from "@/components/brand-mark";
import { ModeToggle } from "@/components/theme-toggle";

export default function ContactPage() {
  const handleSend = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    toast.success("Message Sent");
  };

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

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-10">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
          <div className="space-y-2">
            <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-foreground">
              Get in <em className="italic">Touch</em>
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
              We&apos;d love to hear from you. Send us a message and we&apos;ll respond as
              soon as possible.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <Card className="md:col-span-2 h-fit">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>
                Fill out the form or reach us directly
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-foreground">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-medium text-foreground">Email Us</h3>
                  <p className="text-xs text-muted-foreground break-all mt-0.5">
                    support@cloudinarysaas.com
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-foreground">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-foreground">Call Us</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    +1 (555) 123-4567
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-foreground">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-foreground">Visit Us</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    123 Cloud Street, Internet City
                  </p>
                  <p className="text-xs text-muted-foreground">
                    San Francisco, CA 94107
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>
                We&apos;ll get back to you within 24 hours
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" required />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="How can we help?"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Type your message here..."
                    rows={5}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" onClick={handleSend}>
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
