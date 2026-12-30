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
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { UploadIcon, DownloadIcon, ImageIcon, TagIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const FILE_MAX_SIZE = 10 * 1024 * 1024;

export default function SmartEnhancePage() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [isTransforming, setIsTransforming] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  const [enhance, setEnhance] = useState(false);
  const [improve, setImprove] = useState(false);
  const [brightness, setBrightness] = useState(0);
  const [contrast, setContrast] = useState(0);
  const [blur, setBlur] = useState(0);
  const [saturation, setSaturation] = useState(0);
  const [sharpness, setSharpness] = useState(0);
  const [bgBlur, setBgBlur] = useState(0);
  const [portraitMode, setPortraitMode] = useState(false);
  const [temperature, setTemperature] = useState(0);

  useEffect(() => {
    if (uploadedImage) {
      setIsTransforming(true);
    }
  }, [
    uploadedImage,
    enhance,
    improve,
    brightness,
    contrast,
    blur,
    saturation,
    sharpness,
    bgBlur,
    portraitMode,
    temperature,
  ]);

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
      const res = await axios.post<{ publicId: string; tags: string[] }>(
        "/api/smart-upload",
        formdata
      );

      if (!res.data) {
        throw new Error("Error in Image Upload");
      }
      toast.success("File uploaded and analyzed successfully!");
      setUploadedImage(res.data.publicId);
      setTags(res.data.tags || []);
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
        const extension = imageRef.current?.src.includes(".png") ? "png" : "jpg";
        const fileName = "smart_enhanced_image";
        link.download = `${fileName}.${extension}`;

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

  const transformKey = `${enhance}-${improve}-${brightness}-${contrast}-${blur}-${saturation}-${sharpness}-${bgBlur}-${portraitMode}-${temperature}`;

  const activeEffects: any[] = [];
  if (saturation !== 0) activeEffects.push({ saturation });
  if (sharpness !== 0) activeEffects.push({ sharpen: sharpness });
  if (bgBlur !== 0) activeEffects.push({ blurRegion: bgBlur });

  if (portraitMode) {
    activeEffects.push({ blurRegion: 1000 });
  }

  if (temperature > 0) {
    activeEffects.push({ tint: `${Math.floor(temperature)}:orange` });
  } else if (temperature < 0) {
    activeEffects.push({ tint: `${Math.abs(Math.floor(temperature))}:blue` });
  }

  return (
    <div className="space-y-8">
      <div className="space-y-1.5 pb-6 border-b border-border">
        <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-foreground">
          Smart <em className="italic">enhance</em>
        </h1>
        <p className="text-sm text-muted-foreground">
          Upload an image to get smart tags and apply fine-grained enhancements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="space-y-5 lg:col-span-4">
          <Card>
            <CardHeader>
              <CardTitle>Image Source</CardTitle>
              <CardDescription>Upload an image for analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
                  <p className="font-mono text-xs text-muted-foreground">
                    Analyzing &amp; Uploading...
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {uploadedImage && (
            <>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    <TagIcon className="h-4 w-4 text-primary" />
                    Smart Tags
                  </CardTitle>
                  <CardDescription>
                    Auto-detected tags for this image
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.length > 0 ? (
                      tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary">
                          {tag}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        No specific tags detected.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Adjustments</CardTitle>
                  <CardDescription>
                    Fine-tune the enhanced output
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5 max-h-[520px] overflow-y-auto">
                  <div className="space-y-3 border-b border-border pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="enhance-toggle" className="cursor-pointer">
                          Auto Enhance
                        </Label>
                        <input
                          id="enhance-toggle"
                          type="checkbox"
                          checked={enhance}
                          onChange={(e) => setEnhance(e.target.checked)}
                          className="h-4 w-4 rounded border-input accent-primary cursor-pointer"
                        />
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        Transformations may vary from image to image.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="improve-toggle" className="cursor-pointer">
                          Auto Improve Colors
                        </Label>
                        <input
                          id="improve-toggle"
                          type="checkbox"
                          checked={improve}
                          onChange={(e) => setImprove(e.target.checked)}
                          className="h-4 w-4 rounded border-input accent-primary cursor-pointer"
                        />
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        Tip: Use a portrait photo for best results.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <Label>Brightness</Label>
                        <span className="font-mono text-[11px] text-foreground">
                          {brightness}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="-99"
                        max="100"
                        value={brightness}
                        onChange={(e) => setBrightness(Number(e.target.value))}
                        className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <Label>Contrast</Label>
                        <span className="font-mono text-[11px] text-foreground">
                          {contrast}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="-100"
                        max="100"
                        value={contrast}
                        onChange={(e) => setContrast(Number(e.target.value))}
                        className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <Label>Saturation</Label>
                        <span className="font-mono text-[11px] text-foreground">
                          {saturation}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="-100"
                        max="100"
                        value={saturation}
                        onChange={(e) => setSaturation(Number(e.target.value))}
                        className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <Label>Temperature</Label>
                        <span className="font-mono text-[11px] text-foreground">
                          {temperature > 0 ? `+${temperature}` : temperature}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="-100"
                        max="100"
                        value={temperature}
                        onChange={(e) => setTemperature(Number(e.target.value))}
                        className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <Label>Sharpness</Label>
                        <span className="font-mono text-[11px] text-foreground">
                          {sharpness}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="2000"
                        step="50"
                        value={sharpness}
                        onChange={(e) => setSharpness(Number(e.target.value))}
                        className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <Label>Image Blur</Label>
                        <span className="font-mono text-[11px] text-foreground">
                          {bgBlur}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="2000"
                        step="100"
                        value={bgBlur}
                        onChange={(e) => setBgBlur(Number(e.target.value))}
                        className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setEnhance(false);
                      setImprove(false);
                      setPortraitMode(false);
                      setBrightness(0);
                      setContrast(0);
                      setSaturation(0);
                      setTemperature(0);
                      setSharpness(0);
                      setBgBlur(0);
                      setBlur(0);
                    }}
                  >
                    Reset Adjustments
                  </Button>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        <Card className="lg:col-span-8 min-h-[520px] flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-4 border-b border-border pb-4">
            <div>
              <CardTitle>Preview</CardTitle>
              <CardDescription>View your enhanced image</CardDescription>
            </div>
            {uploadedImage && !isTransforming && (
              <Button onClick={handleDownload} size="sm">
                <DownloadIcon className="h-3.5 w-3.5" />
                Download
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-1 flex flex-col items-center justify-center p-5 sm:p-6">
            {!uploadedImage && !isUploading && (
              <div className="w-full flex flex-col items-center justify-center rounded-md border border-dashed border-border bg-background py-28 px-6 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-muted-foreground mb-3">
                  <ImageIcon className="h-5 w-5" />
                </div>
                <p className="text-sm font-medium text-foreground">
                  No image uploaded yet
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Upload an image from the left panel to begin enhancing
                </p>
              </div>
            )}

            {isUploading && !uploadedImage && (
              <div className="w-full flex flex-col items-center justify-center rounded-md border border-border bg-background py-28 gap-3">
                <Spinner className="size-6 text-primary" />
                <p className="font-mono text-xs text-muted-foreground">
                  Analyzing &amp; Uploading...
                </p>
              </div>
            )}

            {uploadedImage && (
              <div className="relative w-full flex items-center justify-center rounded-md border border-border bg-background p-4 sm:p-6 min-h-[380px]">
                {isTransforming && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-[1px] rounded-md z-10">
                    <div className="flex items-center gap-2.5 rounded-md border border-border bg-card px-4 py-2.5">
                      <Spinner className="size-4 text-primary" />
                      <p className="font-mono text-xs text-foreground">
                        Applying Enhancements...
                      </p>
                    </div>
                  </div>
                )}

                <div className="w-full max-w-[760px] flex justify-center">
                  <CldImage
                    key={transformKey}
                    width={1200}
                    height={1200}
                    src={uploadedImage}
                    sizes="(max-width: 768px) 100vw, 800px"
                    alt="Enhanced Image"
                    preserveTransformations
                    enhance={enhance}
                    improve={improve}
                    brightness={brightness !== 0 ? brightness.toString() : undefined}
                    contrast={contrast !== 0 ? contrast.toString() : undefined}
                    blur={blur !== 0 ? blur.toString() : undefined}
                    effects={activeEffects.length > 0 ? activeEffects : undefined}
                    ref={imageRef}
                    onLoad={() => setIsTransforming(false)}
                    className="rounded-md object-contain max-h-[68vh] w-auto transition-opacity duration-200"
                    style={{ opacity: isTransforming ? 0.5 : 1 }}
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
