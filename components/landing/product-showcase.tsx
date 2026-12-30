"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Crop,
  Eraser,
  Sparkles,
  UploadIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type ShowcaseTab = "enhance" | "social" | "background" | "video";

const tabs: {
  id: ShowcaseTab;
  label: string;
  href: string;
  icon: React.ElementType;
  caption: string;
}[] = [
  {
    id: "enhance",
    label: "Smart Enhance",
    href: "/smart-enhance",
    icon: Sparkles,
    caption: "Adjust brightness, contrast, saturation, warmth, and sharpness with live preview.",
  },
  {
    id: "social",
    label: "Social Share",
    href: "/social-share",
    icon: Crop,
    caption: "Crop and export assets to Instagram, YouTube, TikTok, LinkedIn, and Twitter presets.",
  },
  {
    id: "background",
    label: "BG Remove & Change",
    href: "/bg-change",
    icon: Eraser,
    caption: "Isolate subjects cleanly and replace studio backdrops with any solid color.",
  },
  {
    id: "video",
    label: "Video Upload",
    href: "/video-upload",
    icon: UploadIcon,
    caption: "Upload videos up to 15 MB for cloud compression, playback, and direct download.",
  },
];

const aspectPresets = [
  { label: "1:1", name: "Instagram Square", className: "aspect-square max-w-[300px]" },
  { label: "4:5", name: "Instagram Portrait", className: "aspect-[4/5] max-w-[260px]" },
  { label: "16:9", name: "YouTube Thumbnail", className: "aspect-video max-w-[460px]" },
  { label: "9:16", name: "Reel / Short", className: "aspect-[9/16] max-w-[190px]" },
];

const bgSwatches = [
  { label: "Studio", hex: "#E5E5E5" },
  { label: "Warm", hex: "#EDE6DC" },
  { label: "Slate", hex: "#DCE3EA" },
  { label: "Iris", hex: "#E6E3FD" },
  { label: "Obsidian", hex: "#1C1C1F" },
];

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("enhance");
  const [brightness, setBrightness] = useState(106);
  const [contrast, setContrast] = useState(108);
  const [saturation, setSaturation] = useState(104);
  const [aspectIndex, setAspectIndex] = useState(2);
  const [swatchIndex, setSwatchIndex] = useState(0);

  const currentTab = tabs.find((t) => t.id === activeTab) ?? tabs[0];
  const currentAspect = aspectPresets[aspectIndex];
  const currentSwatch = bgSwatches[swatchIndex];

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-background/70 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-border bg-muted" />
              <span className="h-2.5 w-2.5 rounded-full border border-border bg-muted" />
              <span className="h-2.5 w-2.5 rounded-full border border-border bg-muted" />
            </div>
            <span className="h-3.5 w-px bg-border" />
            <span className="font-mono text-[11px] text-muted-foreground">
              frameflow{currentTab.href}
            </span>
          </div>

          <Button asChild variant="ghost" size="sm" className="h-7 px-2.5 text-[11px]">
            <Link href={currentTab.href}>
              Open tool
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto border-b border-border px-3 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-[11px] font-medium transition-colors cursor-pointer",
                  isActive
                    ? "bg-secondary text-foreground border border-border"
                    : "text-muted-foreground border border-transparent hover:text-foreground hover:bg-secondary/60"
                )}
              >
                <Icon className={cn("h-3.5 w-3.5", isActive && "text-primary")} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-border p-5 flex flex-col justify-between gap-6 bg-card">
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Workspace Preview
                </p>
                <h3 className="text-sm font-medium text-foreground">
                  {currentTab.label}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {currentTab.caption}
                </p>
              </div>

              {activeTab === "enhance" && (
                <div className="space-y-3.5 pt-2 border-t border-border">
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-muted-foreground">Brightness</span>
                      <span className="text-foreground">{brightness - 100 >= 0 ? `+${brightness - 100}` : brightness - 100}</span>
                    </div>
                    <input
                      type="range"
                      min={70}
                      max={130}
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer"
                      aria-label="Preview brightness"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-muted-foreground">Contrast</span>
                      <span className="text-foreground">{contrast - 100 >= 0 ? `+${contrast - 100}` : contrast - 100}</span>
                    </div>
                    <input
                      type="range"
                      min={70}
                      max={140}
                      value={contrast}
                      onChange={(e) => setContrast(Number(e.target.value))}
                      className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer"
                      aria-label="Preview contrast"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-muted-foreground">Saturation</span>
                      <span className="text-foreground">{saturation - 100 >= 0 ? `+${saturation - 100}` : saturation - 100}</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={160}
                      value={saturation}
                      onChange={(e) => setSaturation(Number(e.target.value))}
                      className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer"
                      aria-label="Preview saturation"
                    />
                  </div>
                </div>
              )}

              {activeTab === "social" && (
                <div className="space-y-2.5 pt-2 border-t border-border">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Aspect Ratio
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {aspectPresets.map((preset, idx) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setAspectIndex(idx)}
                        className={cn(
                          "rounded-md border px-2.5 py-2 text-left transition-colors cursor-pointer",
                          idx === aspectIndex
                            ? "border-primary bg-primary/5 text-foreground"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <div className="font-mono text-xs font-medium">{preset.label}</div>
                        <div className="text-[10px] text-muted-foreground truncate">{preset.name}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "background" && (
                <div className="space-y-2.5 pt-2 border-t border-border">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Backdrop Color
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {bgSwatches.map((swatch, idx) => (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => setSwatchIndex(idx)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md border px-2 py-1.5 font-mono text-[10px] transition-colors cursor-pointer",
                          idx === swatchIndex
                            ? "border-primary text-foreground bg-secondary"
                            : "border-border text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <span
                          className="h-3 w-3 rounded-sm border border-border/70"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        {swatch.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "video" && (
                <div className="space-y-2.5 pt-2 border-t border-border">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Upload Flow
                  </p>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    <li className="flex items-center justify-between border-b border-border pb-1.5">
                      <span>Max file size</span>
                      <span className="font-mono text-foreground">15 MB</span>
                    </li>
                    <li className="flex items-center justify-between border-b border-border pb-1.5">
                      <span>Storage</span>
                      <span className="font-mono text-foreground">Cloudinary</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>Export</span>
                      <span className="font-mono text-foreground">MP4 download</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <Button asChild size="sm" className="w-full">
              <Link href={currentTab.href}>
                Try {currentTab.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <div className="md:col-span-8 bg-background p-5 sm:p-8 flex items-center justify-center min-h-[320px] sm:min-h-[380px]">
            {activeTab === "enhance" && (
              <div className="w-full max-w-[560px] overflow-hidden rounded-lg border border-border bg-card">
                <Image
                  src="/showcase-media.jpg"
                  alt="FrameFlow smart enhancement workspace preview"
                  width={1280}
                  height={720}
                  priority
                  className="w-full aspect-video object-cover transition-[filter] duration-150"
                  style={{
                    filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
                  }}
                />
              </div>
            )}

            {activeTab === "social" && (
              <div className="flex flex-col items-center gap-3 w-full">
                <div
                  className={cn(
                    "w-full overflow-hidden rounded-lg border border-border bg-card transition-all duration-300",
                    currentAspect.className
                  )}
                >
                  <Image
                    src="/showcase-media.jpg"
                    alt={`${currentAspect.name} crop preview`}
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {currentAspect.name} · {currentAspect.label}
                </span>
              </div>
            )}

            {activeTab === "background" && (
              <div className="flex flex-col items-center gap-3 w-full max-w-[560px]">
                <div
                  className="w-full rounded-lg border border-border p-6 sm:p-8 transition-colors duration-300 flex items-center justify-center"
                  style={{ backgroundColor: currentSwatch.hex }}
                >
                  <div className="w-full max-w-[380px] overflow-hidden rounded-md border border-black/10">
                    <Image
                      src="/showcase-media.jpg"
                      alt="Background color framing preview"
                      width={1280}
                      height={720}
                      className="w-full aspect-video object-cover"
                    />
                  </div>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  Backdrop · {currentSwatch.hex.toUpperCase()}
                </span>
              </div>
            )}

            {activeTab === "video" && (
              <div className="w-full max-w-[480px] rounded-lg border border-border bg-card overflow-hidden">
                <div className="relative aspect-video bg-muted overflow-hidden border-b border-border">
                  <Image
                    src="/showcase-media.jpg"
                    alt="Video upload and library preview"
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-2.5 right-2.5 rounded-sm border border-border bg-background/90 px-2 py-0.5 font-mono text-[11px] text-foreground">
                    MP4 · HD
                  </span>
                </div>
                <div className="p-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      Compressed video library
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Compare original vs output size directly from your dashboard
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm" className="shrink-0">
                    <Link href="/dashboard">Library</Link>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
