"use client";

import React, { useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Check,
  Coins,
  ShieldCheck,
  CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import axios from "axios";

const plans = [
  {
    id: "Starter",
    name: "Starter Pack",
    price: 1,
    credits: 5,
    description: "Perfect for testing out FrameFlow features.",
    features: [
      "10 Premium Credits",
      "High quality image enhancements",
      "Background removal & change",
    ],
    popular: false,
    color: "bg-slate-900 text-white dark:bg-slate-800"
  },
  {
    id: "Pro",
    name: "Pro Pack",
    price: 5,
    credits: 30,
    description: "Great value for active creators and designers.",
    features: [
      "30 Premium Credits",
      "All image & video processing tools",
      "Priority customer support",
      "Save 33% per credit compared to Starter"
    ],
    popular: true,
    color: "bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white border-indigo-500 shadow-indigo-500/10 shadow-lg"
  },
  {
    id: "Pro Max",
    name: "Pro Max Pack",
    price: 10,
    credits: 70,
    description: "For professional agencies requiring high volumes.",
    features: [
      "70 Premium Credits",
      "Highest priority execution speeds",
      "Dedicated 24/7 account support",
      "Custom integrations assistance",
      "Save more per credit compared to Starter"
    ],
    popular: false,
    color: "bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100"
  }
];

function SubscriptionPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>("John Doe");
  const [userEmail, setUserEmail] = useState<string>("john.doe@example.com");
  const router = useRouter();

  const handlePayment = async (planId: string, amount: number) => {
    const user = await axios.get("/api/authcheck");
    setUserName(user.data.name || "Not Mentioned");
    setUserEmail(user.data.email);
    setLoadingPlan(planId);
    try {
      const response = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amount * 100 }),
      });

      if (!response.ok) {
        throw new Error("Failed to initiate payment. Please try again.");
      }

      const order = await response.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_API_KEY,
        amount: order.amount,
        currency: order.currency,
        name: "FrameFlow",
        description: `Purchase ${planId} plan`,
        image: "/favicon.ico",
        order_id: order.id,
        handler: async (response: any) => {
          const loadingToast = toast.loading("Verifying payment... Please do not close this window.");
          try {
            const verifyResponse = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });

            const result = await verifyResponse.json();
            if (result.success) {
              toast.success(`Payment verified! ${result.creditsAdded} credits added to your account.`, {
                id: loadingToast,
              });
              router.push("/dashboard");
              router.refresh();
            } else {
              toast.error(result.message || "Payment verification failed.", {
                id: loadingToast,
              });
            }
          } catch (err) {
            console.error("Payment verification failed:", err);
            toast.error("Failed to verify payment details.", {
              id: loadingToast,
            });
          }
        },
        prefill: {
          name: userName,
          email: userEmail,
        },
        theme: {
          color: "#6558F5",
        },
        modal: {
          ondismiss: () => {
            toast.error("Payment cancelled by user.");
          }
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error: any) {
      console.error("Payment handler error:", error);
      toast.error(error.message || "Something went wrong during payment initialization.");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <>
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="lazyOnload"
      />

      <div className="space-y-10 max-w-5xl mx-auto">
        <div className="text-center space-y-3 pb-6 border-b border-border">
          <div className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
            <Coins className="h-3.5 w-3.5 text-primary" />
            Credit Packages
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-foreground">
            Simple, transparent <em className="italic">credits</em>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Top up your balance with one-time packages to process images, remove
            backgrounds, and compress videos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col justify-between rounded-lg border bg-card p-6 sm:p-7 transition-colors",
                plan.popular
                  ? "border-primary"
                  : "border-border hover:border-foreground/20"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-2.5 left-6 rounded-md bg-primary px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-primary-foreground">
                  Popular
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-1.5">
                  <h3 className="text-lg font-medium text-foreground">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-5xl font-normal tracking-tight text-foreground">
                    ₹{plan.price}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    one-time
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-md border border-border bg-background px-3.5 py-2.5">
                  <span className="font-mono text-xs font-medium text-foreground">
                    {plan.credits} Credits
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    ₹{(plan.price / plan.credits).toFixed(1)} / credit
                  </span>
                </div>

                <ul className="space-y-3 border-t border-border pt-5">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <Check
                        className={cn(
                          "h-4 w-4 mt-0.5 shrink-0",
                          plan.popular ? "text-primary" : "text-muted-foreground"
                        )}
                      />
                      <span className="text-xs leading-relaxed text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Button
                  variant={plan.popular ? "default" : "outline"}
                  className="w-full"
                  disabled={loadingPlan !== null}
                  onClick={() => handlePayment(plan.id, plan.price)}
                >
                  {loadingPlan === plan.id ? (
                    <>
                      <Spinner className="h-4 w-4" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="h-4 w-4" />
                      Buy {plan.credits} Credits
                    </>
                  )}
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 pt-6 border-t border-border font-mono text-[11px] text-muted-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <span>Secure payment powered by Razorpay</span>
        </div>
      </div>
    </>
  );
}

export default SubscriptionPage;
