"use client";

import React, { useEffect, useState, useRef } from "react";
import { CldImage } from "next-cloudinary";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectItem,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { UploadIcon, DownloadIcon, ImageIcon } from "lucide-react";

const socialFormats = {
  "Instagram Square (1:1)": { width: 1080, height: 1080, aspectRatio: "1:1" },
  "Instagram Portrait (4:5)": { width: 1080, height: 1350, aspectRatio: "4:5" },
  "Instagram Story (9:16)": { width: 1080, height: 1920, aspectRatio: "9:16" },
  "Instagram Reel (9:16)": { width: 1080, height: 1920, aspectRatio: "9:16" },
  "Instagram Landscape (191:100)": {
    width: 1080,
    height: 566,
    aspectRatio: "191:100",
  },

  "TikTok (9:16)": { width: 1080, height: 1920, aspectRatio: "9:16" },
  "YouTube Shorts (9:16)": { width: 1080, height: 1920, aspectRatio: "9:16" },

  "Twitter Post (16:9)": { width: 1200, height: 675, aspectRatio: "16:9" },
  "Twitter Header (3:1)": { width: 1500, height: 500, aspectRatio: "3:1" },
  "Twitter Card (191:100)": {
    width: 1200,
    height: 628,
    aspectRatio: "191:100",
  },

  "Facebook Cover (205:78)": { width: 820, height: 312, aspectRatio: "205:78" },
  "Facebook Post (191:100)": {
    width: 1200,
    height: 628,
    aspectRatio: "191:100",
  },
  "Facebook Story (9:16)": { width: 1080, height: 1920, aspectRatio: "9:16" },

  "LinkedIn Post (191:100)": {
    width: 1200,
    height: 627,
    aspectRatio: "191:100",
  },
  "LinkedIn Cover (1192:220)": {
    width: 1192,
    height: 220,
    aspectRatio: "1192:220",
  },
  "LinkedIn Article (191:100)": {
    width: 1200,
    height: 627,
    aspectRatio: "191:100",
  },

  "Pinterest Pin (2:3)": { width: 1000, height: 1500, aspectRatio: "2:3" },
  "Pinterest Pin Square (1:1)": {
    width: 1000,
    height: 1000,
    aspectRatio: "1:1",
  },

  "YouTube Thumbnail (16:9)": { width: 1280, height: 720, aspectRatio: "16:9" },
  "YouTube Channel Art (2560:1440)": {
    width: 2560,
    height: 1440,
    aspectRatio: "2560:1440",
  },

  "Snapchat Story (9:16)": { width: 1080, height: 1920, aspectRatio: "9:16" },

  "Discord Banner (16:5)": { width: 960, height: 300, aspectRatio: "16:5" },

  "Reddit Banner (10:3)": { width: 1920, height: 576, aspectRatio: "10:3" },

  "Standard HD (16:9)": { width: 1920, height: 1080, aspectRatio: "16:9" },
  "Portrait HD (9:16)": { width: 1080, height: 1920, aspectRatio: "9:16" },
  "Square HD (1:1)": { width: 1080, height: 1080, aspectRatio: "1:1" },
};

type SocialFormat = keyof typeof socialFormats;

const FILE_MAX_SIZE = 10 * 1024 * 1024;

export default function page() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<SocialFormat>(
    "Instagram Square (1:1)"
  );
  const [isTransforming, setIsTransforming] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (uploadedImage) {
      setIsTransforming(true);
    }
  }, [uploadedImage, selectedFormat]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;
    if (file.size > FILE_MAX_SIZE) {
      toast.error("Image must be within 10 MB");
      return;
    }
    setIsUploading(true);

    const formdata = new FormData();
    formdata.append("file", file);

    try {
      const res = await axios.post<{ publicId: string }>(
        "/api/image-upload",
        formdata
      );

      if (!res.data) {
        throw new Error("Error in Image Upload");
      }
      toast.success("File uploaded successfully");
      setUploadedImage(res.data.publicId);
    } catch (error: any) {
      console.log("Error while Image Uploading: ", error);
      if (error.response?.status === 429) {
        toast.error("Too many requests!");
      } else {
        toast.error("Error in File Upload");
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = () => {
    if (!imageRef.current) return;

    fetch(imageRef.current.src)
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        const extension = imageRef.current?.src.includes(".png")
          ? "png"
          : "jpg";
        link.download = `${selectedFormat
          .replace(/\s+/g, "_")
          .toLowerCase()}.${extension}`;

        document.body.appendChild(link);
        link.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(link);
        toast.success("Image downloaded successfully");
      })
      .catch(() => {
        toast.error("Failed to download image");
      });
  };

  const activeDimensions = socialFormats[selectedFormat];

  return (
    <div className="space-y-8">
      <div className="space-y-1.5 pb-6 border-b border-border">
        <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-foreground">
          Social media <em className="italic">crop</em>
        </h1>
        <p className="text-sm text-muted-foreground">
          Transform your images to exact dimensions for every social platform.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Format Controls</CardTitle>
            <CardDescription>
              Upload an image and choose an export preset
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="image-upload">Image File (max 10 MB)</Label>
              <label
                htmlFor="image-upload"
                className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border bg-background px-4 py-6 text-center cursor-pointer transition-colors hover:border-primary/50 hover:bg-secondary/50"
              >
                <UploadIcon className="h-5 w-5 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground">
                  Click to choose an image
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  PNG, JPG, WEBP up to 10 MB
                </span>
              </label>
              <Input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </div>

            {isUploading && (
              <div className="flex items-center gap-3 rounded-md border border-border bg-background px-3.5 py-3">
                <Spinner className="size-4 text-primary" />
                <span className="font-mono text-xs text-muted-foreground">
                  Uploading image...
                </span>
              </div>
            )}

            {uploadedImage && (
              <div className="space-y-4 pt-4 border-t border-border">
                <div className="space-y-2">
                  <Label htmlFor="format-select">Social Media Format</Label>
                  <Select
                    value={selectedFormat}
                    onValueChange={(value) =>
                      setSelectedFormat(value as SocialFormat)
                    }
                  >
                    <SelectTrigger id="format-select" className="w-full">
                      <SelectValue placeholder="Select a format" />
                    </SelectTrigger>

                    <SelectContent>
                      {Object.keys(socialFormats).map((format) => (
                        <SelectItem key={format} value={format}>
                          {format}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 divide-x divide-border rounded-md border border-border bg-background">
                  <div className="px-3 py-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Dimensions
                    </div>
                    <div className="font-mono text-xs font-medium text-foreground">
                      {activeDimensions.width} × {activeDimensions.height}
                    </div>
                  </div>
                  <div className="px-3 py-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Ratio
                    </div>
                    <div className="font-mono text-xs font-medium text-foreground">
                      {activeDimensions.aspectRatio}
                    </div>
                  </div>
                </div>

                <Button onClick={handleDownload} className="w-full">
                  <DownloadIcon className="h-4 w-4" />
                  Download Export
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-8">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-4 border-b border-border pb-4">
            <div className="min-w-0">
              <CardTitle>Preview</CardTitle>
              <CardDescription className="truncate">
                {uploadedImage ? selectedFormat : "Cropped output preview"}
              </CardDescription>
            </div>
            {uploadedImage && (
              <Button
                onClick={handleDownload}
                size="sm"
                variant="outline"
                className="shrink-0"
              >
                <DownloadIcon className="h-3.5 w-3.5" />
                Download
              </Button>
            )}
          </CardHeader>
          <CardContent className="p-5 sm:p-6">
            {!uploadedImage && !isUploading && (
              <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border bg-background py-24 px-6 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-muted-foreground mb-3">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium text-foreground">
                  No image uploaded yet
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Upload an image to preview platform-specific crops
                </p>
              </div>
            )}

            {isUploading && !uploadedImage && (
              <div className="flex flex-col items-center justify-center rounded-md border border-border bg-background py-24 gap-3">
                <Spinner className="size-6 text-primary" />
                <p className="font-mono text-xs text-muted-foreground">
                  Uploading image...
                </p>
              </div>
            )}

            {uploadedImage && (
              <div className="relative flex justify-center rounded-md border border-border bg-background p-4 sm:p-6 overflow-auto">
                {isTransforming && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-[1px] rounded-md z-10">
                    <div className="flex items-center gap-2.5 rounded-md border border-border bg-card px-4 py-2.5">
                      <Spinner className="size-4 text-primary" />
                      <p className="font-mono text-xs text-foreground">
                        Transforming image...
                      </p>
                    </div>
                  </div>
                )}
                <div className="max-w-full overflow-auto flex justify-center">
                  <CldImage
                    width={activeDimensions.width}
                    height={activeDimensions.height}
                    src={uploadedImage}
                    sizes="100vw"
                    alt="transformed image"
                    crop="fill"
                    aspectRatio={activeDimensions.aspectRatio}
                    gravity="auto"
                    ref={imageRef}
                    onLoad={() => setIsTransforming(false)}
                    className="rounded-md max-h-[65vh] w-auto object-contain"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
