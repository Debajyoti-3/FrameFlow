"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import axios from "axios";
import { ModeToggle } from "@/components/theme-toggle";
import { BrandMark } from "@/components/brand-mark";
import { getProfileImageUrl } from "@/lib/profileImage";

import {
  LogOutIcon,
  MenuIcon,
  LayoutDashboardIcon,
  Share2Icon,
  UploadIcon,
  XIcon,
  Eraser,
  Palette,
  Wand2,
  CreditCard,
  UserIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

const sidebarGroups = [
  {
    label: "Workspace",
    items: [
      { href: "/dashboard", icon: LayoutDashboardIcon, label: "Dashboard" },
      { href: "/video-upload", icon: UploadIcon, label: "Video Upload" },
    ],
  },
  {
    label: "Image Studio",
    items: [
      { href: "/social-share", icon: Share2Icon, label: "Social Share" },
      { href: "/remove-bg", icon: Eraser, label: "BG Remove" },
      { href: "/bg-change", icon: Palette, label: "BG Change" },
      { href: "/smart-enhance", icon: Wand2, label: "Smart Enhance" },
    ],
  },
  {
    label: "Account",
    items: [
      { href: "/subscription", icon: CreditCard, label: "Credits & Plans" },
      { href: "/profile-page", icon: UserIcon, label: "Profile" },
    ],
  },
];

const routeTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/video-upload": "Video Upload",
  "/social-share": "Social Share",
  "/remove-bg": "BG Remove",
  "/bg-change": "BG Change",
  "/smart-enhance": "Smart Enhance",
  "/subscription": "Credits & Plans",
  "/profile-page": "Profile",
};

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<{
    name?: string;
    email?: string;
    profilePic?: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get("/api/profile");
        if (response.data.user) {
          setUser(response.data.user);
        } else {
          setUser(null);
          router.push("/sign-in");
        }
      } catch (error: any) {
        console.error("Auth check failed", error);
        if (error.response?.status === 429) {
          toast.error("Too many requests!");
        }
        setUser(null);
        router.push("/sign-in");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleSignOut = async () => {
    try {
      await axios.get("/api/logout");
      setUser(null);
      toast.success("Logout successful");
      router.push("/sign-in");
    } catch (error: any) {
      console.error("Logout failed", error);
      if (error.response?.status === 429) {
        toast.error("Too many requests!");
      } else {
        toast.error("Logout failed");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-3">
          <Spinner className="size-6 text-primary" />
          <p className="font-mono text-xs text-muted-foreground">
            Loading workspace...
          </p>
        </div>
      </div>
    );
  }

  const currentTitle = routeTitles[pathname] ?? "Workspace";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-[1px] z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-60 bg-sidebar border-r border-sidebar-border transform transition-transform duration-200 ease-out lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between h-14 px-5 border-b border-sidebar-border">
            <Link href="/" className="inline-flex items-center">
              <BrandMark size="sm" />
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden h-8 w-8"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
            >
              <XIcon className="h-4 w-4" />
            </Button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
            {sidebarGroups.map((group) => (
              <div key={group.label} className="space-y-1.5">
                <div className="px-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {group.label}
                </div>
                <ul className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setSidebarOpen(false)}
                          className={cn(
                            "flex items-center gap-2.5 px-2.5 py-2 rounded-md text-[13px] transition-colors border",
                            isActive
                              ? "bg-sidebar-accent border-sidebar-border text-foreground font-medium"
                              : "border-transparent text-muted-foreground hover:bg-sidebar-accent/70 hover:text-foreground"
                          )}
                        >
                          <Icon
                            className={cn(
                              "h-4 w-4 shrink-0",
                              isActive ? "text-primary" : "text-muted-foreground"
                            )}
                          />
                          <span className="truncate">{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          {user && (
            <div className="p-3 border-t border-sidebar-border space-y-2">
              <Link
                href="/profile-page"
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-2.5 rounded-md px-2 py-2 hover:bg-sidebar-accent transition-colors"
              >
                <Avatar className="h-7 w-7">
                  {user.profilePic ? (
                    <AvatarImage
                      src={getProfileImageUrl(user.profilePic, {
                        width: 100,
                        height: 100,
                      })}
                      alt="Profile"
                    />
                  ) : (
                    <AvatarImage src="/avatar.png" alt="Profile" />
                  )}
                  <AvatarFallback>
                    {user.name?.[0]?.toUpperCase() ||
                      user.email?.[0]?.toUpperCase() ||
                      "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-medium text-foreground truncate">
                    {user.name || "Account"}
                  </div>
                  <div className="text-[10px] text-muted-foreground truncate">
                    {user.email}
                  </div>
                </div>
              </Link>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={handleSignOut}
              >
                <LogOutIcon className="h-3.5 w-3.5" />
                Sign Out
              </Button>
            </div>
          )}
        </div>
      </aside>

      <div className="lg:pl-60 flex flex-col min-h-screen">
        <header className="sticky top-0 z-30 h-14 w-full border-b border-border bg-background/90 backdrop-blur-xs">
          <div className="flex h-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden h-8 w-8 shrink-0"
                aria-label="Open sidebar"
                onClick={() => setSidebarOpen(true)}
              >
                <MenuIcon className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2 font-mono text-xs min-w-0">
                <span className="hidden sm:inline text-muted-foreground">
                  frameflow
                </span>
                <span className="hidden sm:inline text-border">/</span>
                <span className="text-foreground truncate">{currentTitle}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {user && (
                <>
                  <Button asChild size="sm" className="hidden sm:inline-flex">
                    <Link href="/subscription">
                      <CreditCard className="h-3.5 w-3.5" />
                      Buy Credits
                    </Link>
                  </Button>
                  <Link
                    href="/profile-page"
                    className="hidden sm:inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label="Profile settings"
                  >
                    <Avatar className="h-8 w-8">
                      {user.profilePic ? (
                        <AvatarImage
                          src={getProfileImageUrl(user.profilePic, {
                            width: 100,
                            height: 100,
                          })}
                          alt="Profile"
                        />
                      ) : (
                        <AvatarImage src="/avatar.png" alt="Profile" />
                      )}
                      <AvatarFallback>
                        {user.name?.[0]?.toUpperCase() ||
                          user.email?.[0]?.toUpperCase() ||
                          "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleSignOut}
                    className="hidden sm:inline-flex h-9 w-9"
                    aria-label="Sign out"
                  >
                    <LogOutIcon className="h-4 w-4" />
                  </Button>
                </>
              )}
              <ModeToggle />
            </div>
          </div>
        </header>

        <main className="flex-1">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
