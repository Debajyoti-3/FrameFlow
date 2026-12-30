"use client"

import React, { useCallback, useState, useEffect } from "react";
import dayjs from "dayjs";
// @ts-ignore - dayjs plugin types
import relativeTime from "dayjs/plugin/relativeTime.js";
import { filesize } from "filesize";
import { FileDown, FileUp, Download, Clock } from "lucide-react";
import { CldVideoPlayer } from "next-cloudinary";
import "next-cloudinary/dist/cld-video-player.css";

// @ts-ignore - dayjs extend method
dayjs.extend(relativeTime);

import { Video } from "@/types";
import { getCldImageUrl, getCldVideoUrl } from "next-cloudinary";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface VideoCardProps {
  video: Video;
  onDownload: (url: string, title: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onDownload }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [previewError, setPreviewError] = useState(false);
  const [videoClicked, setVideoClicked] = useState(false);
  const [ClickedPublicId, setClickedPublicId] = useState<string | null>(null)

  const getThumbnailUrl = useCallback((publicId: string) => {
    return getCldImageUrl({
      src: publicId,
      width: 400,
      height: 225,
      crop: "fill",
      gravity: "auto",
      format: "jpg",
      quality: "auto",
      assetType: "video",
    });
  }, []);

  const getFullVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 1920,
      height: 1080,
    });
  }, []);

  const getPreviewVideoUrl = useCallback((publicId: string) => {
    return getCldVideoUrl({
      src: publicId,
      width: 400,
      height: 225,
      rawTransformations: ["e_preview:duration_15:max_seg_9:min_seg_dur_1"],
    });
  }, []);

  const handleVideoClick = (publicId: string) => {
    setVideoClicked(true);
    setClickedPublicId(publicId)
  };
  const handleCloseVideo = () => {
    setVideoClicked(false);
    setClickedPublicId(null);
  };

  const formatSize = useCallback((size: number) => {
    return filesize(size);
  }, []);

  const formatDuration = useCallback((seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.round(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  }, []);

  const formatRelativeTime = useCallback((date: Date | string) => {
    return (dayjs(date) as any).fromNow() as string;
  }, []);

  const compressionPercentage = Math.round(
    (1 - Number(video.compressedSize) / Number(video.originalSize)) * 100
  );

  useEffect(() => {
    setPreviewError(false);
  }, [isHovered]);

  const handlePreviewError = () => {
    setPreviewError(true);
  };

  return (
    <Card
      className="overflow-hidden transition-colors hover:border-foreground/20 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="aspect-video relative bg-muted overflow-hidden cursor-pointer border-b border-border"
        onClick={() => handleVideoClick(video.publicId)}
      >
        {videoClicked && ClickedPublicId ? (
          <div onClick={(e) => e.stopPropagation()} className="w-full h-full">
            <CldVideoPlayer
              width="1920"
              height="1080"
              src={ClickedPublicId}
            />
          </div>
        ) : isHovered ? (
          previewError ? (
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <p className="font-mono text-xs text-muted-foreground">Preview unavailable</p>
            </div>
          ) : (
            <video
              src={getPreviewVideoUrl(video.publicId)}
              autoPlay
              muted
              loop
              className="w-full h-full object-cover"
              onError={handlePreviewError}
            />
          )
        ) : (
          <img
            src={getThumbnailUrl(video.publicId)}
            alt={video.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        )}
        <div className="absolute bottom-2.5 right-2.5 bg-background/90 backdrop-blur-xs border border-border px-2 py-0.5 rounded-sm font-mono text-[11px] font-medium text-foreground flex items-center gap-1">
          <Clock size={12} className="text-muted-foreground" />
          {formatDuration(video.duration)}
        </div>
      </div>
      <CardContent className="p-4 space-y-4">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-medium text-[15px] text-foreground leading-snug line-clamp-1">
              {video.title}
            </h3>
            <span className="shrink-0 font-mono text-[10px] text-muted-foreground pt-0.5">
              {formatRelativeTime(video.createdAt)}
            </span>
          </div>
          {video.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {video.description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 divide-x divide-border rounded-md border border-border bg-background">
          <div className="flex items-center gap-2 px-3 py-2">
            <FileUp size={13} className="text-muted-foreground shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Original
              </div>
              <div className="font-mono text-xs font-medium text-foreground truncate">
                {formatSize(Number(video.originalSize))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2">
            <FileDown size={13} className="text-primary shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Output
              </div>
              <div className="font-mono text-xs font-medium text-foreground truncate">
                {formatSize(Number(video.compressedSize))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-1">
          <div className="font-mono text-xs">
            <span className="text-muted-foreground">Saved </span>
            <span className="font-medium text-primary">
              {compressionPercentage}%
            </span>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              onDownload(getFullVideoUrl(video.publicId), video.title)
            }
          >
            <Download size={14} />
            Download
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default VideoCard;
