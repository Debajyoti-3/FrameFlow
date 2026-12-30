"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  Trash2,
  User,
  Mail,
  Coins,
  CreditCard,
  ChevronDown,
  ChevronUp,
  Camera,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { getProfileImageUrl } from "@/lib/profileImage";

interface Transaction {
  id: string;
  razorpayOrderId: string;
  paymentId: string | null;
  amount: number;
  currency: string;
  credits: number;
  status: string;
  createdAt: string;
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string>("john.doe@example.com");
  const [name, setName] = useState<string>("John Doe");
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [credits, setCredits] = useState<number>(0);
  const [creditUsed, setCreditUsed] = useState<number>(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);
  const [showDeletePrompt, setShowDeletePrompt] = useState(false);
  const [confirmationText, setConfirmationText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const router = useRouter();

  const handleDeleteAccount = async () => {
    if (confirmationText === "Delete my account") {
      setIsDeleting(true);
      try {
        await axios.get("/api/delete-account");
        toast.success("Account Deleted Successfully");
        router.push("/sign-in");
      } catch (error: any) {
        console.log("Error in Account Deletion: ", error);
        if (error.response?.status === 429) {
          toast.error("Too many requests!");
        } else {
          toast.error("Failed to delete account");
        }
      } finally {
        setIsDeleting(false);
      }
    } else {
      toast.error("Please type 'Delete my account' exactly to confirm.");
    }
  };

  const handleProfileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size must be within 10 MB");
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("/api/profile-update", formData);
      if (res.data.publicId) {
        setProfilePic(res.data.publicId);
        toast.success("Profile image uploaded successfully");
      }
    } catch (error: any) {
      console.log("Image upload failed", error);
      if (error.response?.status === 429) {
        toast.error("Too many requests!");
      } else {
        toast.error("Failed to upload profile image");
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleAvatarClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("/api/profile");

        setEmail(res.data.user?.email || "");
        setName(res.data.user?.name || "");
        setCredits(res.data.user?.credits ?? 5);
        setCreditUsed(res.data.user?.creditUsed ?? 0);
        setTransactions(res.data.user?.transactions || []);

        console.log("profile email: ", email);
        if (res.data.user?.profilePic) {
          setProfilePic(res.data.user.profilePic);
        }
      } catch (error: any) {
        console.log("Failed to fetch profile: ", error);
        if (error.response?.status === 429) {
          toast.error("Too many requests!");
        } else {
          toast.error("Failed to fetch profile");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [profilePic]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Spinner className="w-6 h-6 text-primary" />
      </div>
    );
  }

  const usagePercent = credits > 0 ? Math.min(100, (creditUsed / credits) * 100) : 0;
  const isHighUsage = usagePercent >= 80;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-1.5 pb-6 border-b border-border">
        <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-foreground">
          Profile <em className="italic">settings</em>
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your account details, credit balance, and billing history.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>
              Your profile photo and account details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col items-center sm:flex-row sm:items-start gap-5">
              <div
                onClick={handleAvatarClick}
                className="relative cursor-pointer group rounded-full shrink-0"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleProfileUpload}
                  accept="image/*"
                  className="hidden"
                />
                <Avatar className="w-20 h-20 border border-border">
                  {profilePic ? (
                    <AvatarImage
                      src={getProfileImageUrl(profilePic, {
                        width: 300,
                        height: 300,
                      })}
                      alt="Profile"
                    />
                  ) : (
                    <AvatarImage src="/avatar.png" alt="Default Avatar" />
                  )}
                  <AvatarFallback className="text-xl">
                    {name?.[0]?.toUpperCase() ||
                      email?.[0]?.toUpperCase() ||
                      "U"}
                  </AvatarFallback>
                </Avatar>

                <div className="absolute inset-0 bg-foreground/45 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="h-5 w-5 text-background" />
                </div>

                {isUploading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-foreground/60 rounded-full z-10">
                    <Spinner className="w-5 h-5 text-background" />
                  </div>
                )}
              </div>

              <div className="space-y-4 w-full min-w-0">
                <div className="space-y-1.5">
                  <Label>Full Name</Label>
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-md bg-background border border-border">
                    <User className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span className="text-sm text-foreground truncate">
                      {name || "Not set"}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>Email Address</Label>
                  <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-md bg-background border border-border">
                    <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span className="text-sm text-foreground truncate">
                      {email}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Credits Balance</CardTitle>
              <Badge variant="secondary">Active</Badge>
            </div>
            <CardDescription>
              Track your remaining credits and purchase top-ups
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-md border border-border bg-background p-4 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Available Credits
                  </span>
                  <div className="font-serif text-4xl font-normal text-foreground leading-none flex items-baseline gap-1.5">
                    {Math.max(0, credits - creditUsed)}
                    <span className="font-mono text-[11px] text-muted-foreground">
                      / {credits} total
                    </span>
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-card text-primary shrink-0">
                  <Coins className="h-4 w-4" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between font-mono text-[11px] text-muted-foreground">
                  <span>{usagePercent.toFixed(0)}% used</span>
                  <span>{creditUsed} used</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500 ease-out",
                      isHighUsage ? "bg-destructive" : "bg-primary"
                    )}
                    style={{ width: `${usagePercent}%` }}
                  />
                </div>
              </div>
            </div>

            <Button
              className="w-full"
              onClick={() => router.push("/subscription")}
            >
              <CreditCard className="h-4 w-4" />
              Buy Credits
            </Button>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader
            className={cn(
              "pb-4 flex flex-row items-center justify-between space-y-0 gap-4",
              isHistoryExpanded &&
                transactions.length > 0 &&
                "border-b border-border"
            )}
          >
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                Transaction History
              </CardTitle>
              <CardDescription>
                Review your previous credit purchases and payments
              </CardDescription>
            </div>
            {transactions.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
                className="shrink-0"
              >
                {isHistoryExpanded ? (
                  <>
                    Hide <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    Show ({transactions.length}){" "}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </Button>
            )}
          </CardHeader>

          {!isHistoryExpanded || transactions.length === 0 ? (
            transactions.length === 0 && (
              <CardContent className="p-0 border-t border-border">
                <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground mb-3">
                    <Coins className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-medium text-foreground">
                    No transactions yet
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                    When you purchase credits, your transaction history will
                    appear here.
                  </p>
                </div>
              </CardContent>
            )
          ) : (
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {transactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-background/70 transition-colors"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-primary">
                        <Coins className="h-4 w-4" />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {tx.credits} Credits Purchased
                          </span>
                          <Badge
                            variant={
                              tx.status === "captured" || tx.status === "success"
                                ? "secondary"
                                : tx.status === "pending"
                                  ? "outline"
                                  : "destructive"
                            }
                            className="uppercase text-[10px]"
                          >
                            {tx.status === "captured" ? "Success" : tx.status}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-muted-foreground">
                          <span className="truncate">
                            ID:{" "}
                            <code className="bg-background px-1.5 py-0.5 rounded border border-border text-foreground">
                              {tx.paymentId || tx.razorpayOrderId}
                            </code>
                          </span>
                          <span className="hidden sm:inline text-border">•</span>
                          <span>
                            {new Date(tx.createdAt).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-border shrink-0">
                      <span className="sm:hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        Amount Paid
                      </span>
                      <div className="text-right">
                        <span className="font-mono text-sm font-medium text-foreground">
                          ₹
                          {(tx.amount / 100).toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                          })}
                        </span>
                        <span className="font-mono text-[10px] text-muted-foreground block uppercase">
                          INR
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          )}
        </Card>

        <Card className="border-destructive/30 md:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
            <CardDescription>Irreversible account actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Deleting your account will permanently remove all your data,
                including uploaded media and preferences. This action cannot be
                undone.
              </p>

              {!showDeletePrompt ? (
                <Button
                  variant="destructive"
                  className="w-full sm:w-auto"
                  onClick={() => setShowDeletePrompt(true)}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete Account
                </Button>
              ) : (
                <div className="space-y-4 p-4 rounded-md bg-destructive/5 border border-destructive/25">
                  <div className="space-y-2">
                    <Label className="text-destructive normal-case tracking-normal font-sans text-xs font-medium">
                      Type{" "}
                      <span className="font-mono font-semibold">
                        &quot;Delete my account&quot;
                      </span>{" "}
                      to confirm
                    </Label>
                    <Input
                      type="text"
                      className="border-destructive/30 focus-visible:border-destructive focus-visible:ring-destructive/20"
                      placeholder="Delete my account"
                      value={confirmationText}
                      onChange={(e) => setConfirmationText(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <Button
                      variant="destructive"
                      className={cn(
                        "flex-1",
                        confirmationText !== "Delete my account" &&
                          "cursor-not-allowed"
                      )}
                      onClick={handleDeleteAccount}
                      disabled={
                        confirmationText !== "Delete my account" || isDeleting
                      }
                    >
                      {isDeleting ? (
                        <>
                          <Spinner className="h-4 w-4" />
                          Deleting...
                        </>
                      ) : (
                        "Confirm Deletion"
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => {
                        setShowDeletePrompt(false);
                        setConfirmationText("");
                      }}
                      disabled={isDeleting}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
