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
import { UploadIcon, DownloadIcon, ImageIcon } from "lucide-react";

const FILE_MAX_SIZE = 10 * 1024 * 1024;

export default function page() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageBgColor, setImageBgColor] = useState<string>("#ffffff");
  const [isTransforming, setIsTransforming] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (uploadedImage) {
      setIsTransforming(true);
    }
  }, [uploadedImage, imageBgColor]);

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
        const fileName = "bg_removed_image";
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

  return (
    <div className="space-y-8">
      <div className="space-y-1.5 pb-6 border-b border-border">
        <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-foreground">
          Change the <em className="italic">background</em>
        </h1>
        <p className="text-sm text-muted-foreground">
          Upload an image and replace its background with any solid color.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Controls</CardTitle>
            <CardDescription>
              Upload an image and select a backdrop color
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
              <div className="space-y-3 pt-4 border-t border-border">
                <Label htmlFor="bg-color">Background Color</Label>
                <div className="flex items-center gap-3 rounded-md border border-border bg-background p-2">
                  <Input
                    id="bg-color"
                    type="color"
                    value={imageBgColor}
                    onChange={(e) => setImageBgColor(e.target.value)}
                    className="h-9 w-14 shrink-0 p-1 cursor-pointer border-border"
                  />
                  <span className="font-mono text-xs text-foreground">
                    {imageBgColor.toUpperCase()}
                  </span>
                </div>
              </div>
            )}

            {uploadedImage && !isTransforming && (
              <Button onClick={handleDownload} className="w-full">
                <DownloadIcon className="h-4 w-4" />
                Download Image
              </Button>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-8">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-4 border-b border-border pb-4">
            <div>
              <CardTitle>Preview</CardTitle>
              <CardDescription>
                Compare the updated backdrop with the original
              </CardDescription>
            </div>
            {uploadedImage && !isTransforming && (
              <Button onClick={handleDownload} size="sm" variant="outline">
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
                  Upload an image from the panel to preview background colors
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
              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5">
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

                <div className="space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Output · {imageBgColor.toUpperCase()}
                  </div>
                  <div className="overflow-hidden rounded-md border border-border bg-background">
                    <CldImage
                      key={imageBgColor}
                      width={1080}
                      height={1080}
                      src={uploadedImage}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      alt="transformed image"
                      crop="fill"
                      aspectRatio="1:1"
                      removeBackground
                      background={`rgb:${imageBgColor.replace("#", "")}`}
                      gravity="auto"
                      ref={imageRef}
                      onLoad={() => setIsTransforming(false)}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Original
                  </div>
                  <div className="overflow-hidden rounded-md border border-border bg-background">
                    <CldImage
                      width={1080}
                      height={1080}
                      src={uploadedImage}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      alt="original image"
                      crop="fill"
                      aspectRatio="1:1"
                      gravity="auto"
                      onLoad={() => setIsTransforming(false)}
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
