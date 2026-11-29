"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { originalStoragePath, thumbnailUrl } from "@/lib/admin-thumbnail";

export function useUploadedPreviews() {
  const [files, setFiles] = useState<Record<string, File>>({});
  function remember(url: string, file: File) {
    setFiles(current => ({ ...current, [url]: file }));
  }
  function forget(url: string) {
    setFiles(current => {
      if (!(url in current)) return current;
      const next = { ...current };
      delete next[url];
      return next;
    });
  }
  return { files, remember, forget };
}

type Props = { src: string; localFile?: File; alt: string; width: number; height: number };

export function AdminImagePreview(props: Props) {
  return <PreviewContent key={props.src} {...props} />;
}

function PreviewContent({ src, localFile, alt, width, height }: Props) {
  const frame = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const thumbnail = thumbnailUrl(src);
  const originalPath = originalStoragePath(src);
  const retryUrl = thumbnail && attempt ? `${thumbnail}${thumbnail.includes("?") ? "&" : "?"}retry=${attempt}` : thumbnail;

  useEffect(() => {
    if (localFile || !frame.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [localFile]);

  const attachFile = useCallback((image: HTMLImageElement | null) => {
    if (!image || !localFile) return;
    const url = URL.createObjectURL(localFile);
    image.src = url;
    return () => URL.revokeObjectURL(url);
  }, [localFile]);

  return <span ref={frame} className="admin-image-thumbnail" style={{ aspectRatio: `${width} / ${height}`, maxWidth: width }}>
    {localFile ? (
      // The file already lives in the browser. The ref owns and releases its object URL.
      // eslint-disable-next-line @next/next/no-img-element
      <img ref={attachFile} width={width} height={height} alt={alt} />
    ) : visible && (failed || !thumbnail) ? <span className="admin-thumbnail-actions">
      {thumbnail && <button type="button" onClick={() => { setFailed(false); setAttempt(n => n + 1); }}>重试缩略图</button>}
      {originalPath && <a href={`/api/admin/media/original?src=${encodeURIComponent(src)}`} target="_blank" rel="noopener noreferrer nofollow">查看原图并补建预览</a>}
    </span> : visible && retryUrl ? <Image key={attempt} unoptimized src={retryUrl} loading="eager" width={width} height={height} alt={alt} onError={() => setFailed(true)} /> : null}
  </span>;
}
