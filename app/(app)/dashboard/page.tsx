"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import axios from "axios";
import VideoCard from "@/components/videoCard";
import { Video } from "@/types";
import { Button } from "@/components/ui/button";
import { VideoIcon, UploadIcon, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

function Dashboard() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [credits, setCredits] = useState<number | null>(null);
  const [creditUsed, setCreditUsed] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [videosRes, profileRes] = await Promise.all([
        axios.get("/api/videos"),
        axios.get("/api/profile"),
      ]);

      if (Array.isArray(videosRes.data)) {
        setVideos(videosRes.data);
      } else {
        throw new Error("Unexpected response format");
      }

      if (profileRes.data?.user) {
        setCredits(profileRes.data.user.credits ?? 5);
        setCreditUsed(profileRes.data.user.creditUsed ?? 0);
      }
    } catch (error: any) {
      console.error("Dashboard fetch error:", error);
      if (error.response?.status === 429) {
        toast.error("Too many requests!");
      }
      setError("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDownload = useCallback(async (url: string, title: string) => {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to download file");

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${title}.mp4`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error("Download failed", err);
    }
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="h-10 w-44 rounded-md bg-muted animate-pulse" />
            <div className="h-4 w-72 rounded-md bg-muted animate-pulse" />
          </div>
          <div className="h-24 w-full md:w-80 rounded-lg border border-border bg-card animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="rounded-lg border border-border bg-card overflow-hidden"
            >
              <div className="aspect-video bg-muted animate-pulse" />
              <div className="p-4 space-y-3">
                <div className="h-4 w-2/3 rounded bg-muted animate-pulse" />
                <div className="h-10 w-full rounded bg-muted animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const totalCredits = credits !== null ? credits : 5;
  const used = creditUsed !== null ? creditUsed : 0;
  const remaining = Math.max(0, totalCredits - used);
  const usagePercent = totalCredits > 0 ? Math.min(100, (used / totalCredits) * 100) : 0;
  const isHighUsage = usagePercent >= 80;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border">
        <div className="space-y-2">
          <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-foreground">
            Your <em className="italic">videos</em>
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage, preview, and download your compressed video library.
          </p>
          <div className="pt-2">
            <Button asChild size="sm">
              <Link href="/video-upload">
                <UploadIcon className="h-3.5 w-3.5" />
                Upload Video
              </Link>
            </Button>
          </div>
        </div>

        <div className="w-full md:w-80 rounded-lg border border-border bg-card p-4 space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-0.5">
              <h2 className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Credits Usage
              </h2>
              <div className="font-serif text-3xl text-foreground leading-none pt-1">
                {remaining}{" "}
                <span className="font-mono text-[11px] text-muted-foreground">
                  / {totalCredits} left
                </span>
              </div>
            </div>
            <span
              className={cn(
                "font-mono text-xs font-medium px-2 py-0.5 rounded-md border",
                isHighUsage
                  ? "border-destructive/30 bg-destructive/10 text-destructive"
                  : "border-border bg-secondary text-foreground"
              )}
            >
              {usagePercent.toFixed(0)}% used
            </span>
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

          <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
            <span>{used} used</span>
            <Link
              href="/subscription"
              className="text-foreground hover:text-primary transition-colors underline underline-offset-4"
            >
              Top up
            </Link>
          </div>

          {isHighUsage && (
            <p className="font-mono text-[10px] text-destructive leading-snug">
              You have used {usagePercent.toFixed(0)}% of your credits.
            </p>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2.5 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {videos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card py-20 px-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-background text-muted-foreground mb-4">
            <VideoIcon className="h-5 w-5" />
          </div>
          <h3 className="text-base font-medium text-foreground mb-1">
            No videos uploaded yet
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm mb-5">
            Upload your first video file to compress it and access hover
            previews and downloads here.
          </p>
          <Button asChild size="sm">
            <Link href="/video-upload">
              <UploadIcon className="h-3.5 w-3.5" />
              Upload Video
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onDownload={handleDownload}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
