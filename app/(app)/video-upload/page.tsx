"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UploadIcon, Film } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

function page() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [description, setDescription] = useState<string>("");

  const MAX_FILE_SIZE = 15 * 1024 * 1024;
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      toast.error("Please select a video file");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error(`File size exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`);
      return;
    }

    try {
      setIsUploading(true);

      const signatureRes = await axios.get("/api/video-upload");

      const { signature, timestamp, apiKey, cloudName } = signatureRes.data;

      const cloudinaryFormData = new FormData();

      cloudinaryFormData.append("file", file);
      cloudinaryFormData.append("api_key", apiKey);
      cloudinaryFormData.append("timestamp", timestamp);
      cloudinaryFormData.append("signature", signature);

      cloudinaryFormData.append("folder", "cloudinary-video-uploads");

      const cloudinaryRes = await axios.post(
        `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`,
        cloudinaryFormData
      );

      await axios.post("/api/video-upload", {
        title,
        description,
        publicId: cloudinaryRes.data.public_id,
        duration: cloudinaryRes.data.duration,
        originalSize: file.size,
        compressedSize: cloudinaryRes.data.bytes,
      });

      toast.success("Video uploaded successfully!");

      setFile(null);
      setTitle("");
      setDescription("");

      router.push("/dashboard");
    } catch (error: any) {
      console.error(error);

      const message =
        error?.response?.data?.error || error.message || "Upload failed";

      toast.error(message);
    } finally {
      setIsUploading(false);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="space-y-1.5 pb-6 border-b border-border">
        <h1 className="font-serif text-4xl sm:text-5xl font-normal tracking-[-0.02em] text-foreground">
          Upload <em className="italic">video</em>
        </h1>
        <p className="text-sm text-muted-foreground">
          Upload and compress video files up to {MAX_FILE_SIZE / (1024 * 1024)} MB.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <Card className="lg:col-span-8">
          <CardHeader>
            <CardTitle>Video Details</CardTitle>
            <CardDescription>
              Provide metadata and select a video file to upload
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter video title"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter video description (optional)"
                  rows={4}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="file">Video File</Label>
                <div className="relative">
                  <label
                    htmlFor="file"
                    className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border bg-background px-4 py-8 text-center cursor-pointer transition-colors hover:border-primary/50 hover:bg-secondary/50"
                  >
                    <Film className="h-5 w-5 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">
                      {file ? file.name : "Click to select a video file"}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {file
                        ? formatFileSize(file.size)
                        : `MP4, MOV, WEBM up to ${MAX_FILE_SIZE / (1024 * 1024)} MB`}
                    </span>
                  </label>
                  <Input
                    id="file"
                    type="file"
                    accept="video/*"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                    className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isUploading}>
                {isUploading ? (
                  <>
                    <Spinner className="h-4 w-4" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <UploadIcon className="h-4 w-4" />
                    Upload Video
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Upload Notes</CardTitle>
            <CardDescription>
              Direct cloud upload specifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-muted-foreground">
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <span>Max file size</span>
              <span className="font-mono text-foreground">
                {MAX_FILE_SIZE / (1024 * 1024)} MB
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <span>Output format</span>
              <span className="font-mono text-foreground">MP4</span>
            </div>
            <div className="flex items-center justify-between">
              <span>After upload</span>
              <span className="font-mono text-foreground">Dashboard</span>
            </div>
            <p className="pt-2 leading-relaxed">
              Once processed, your video appears in the dashboard where you can
              compare original versus compressed size, preview clips, and
              download the output.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default page;
