"use client";

import Image from "next/image";
import { sourceMark } from "@/lib/portfolio";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";

export function ProjectPreview({ title, media }: { title: string; media: readonly string[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const film = media[0].endsWith(".mp4");
  const move = (step: number) => setIndex((i) => ((i ?? 0) + step + media.length) % media.length);

  return (
    <>
      <button className="text-link" onClick={() => { setIndex(0); dialog.current?.showModal(); }}>
        {film ? <>Play film <Play size={16} /></> : "Screenshots"}
      </button>
      <dialog ref={dialog} aria-label={title + " preview"}
        onClick={(e) => { if (e.target === dialog.current) dialog.current?.close(); }}
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (film) return;
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
        <div className="preview">
          <div className="preview-bar">
            {title}
            <button onClick={() => dialog.current?.close()} aria-label="Close preview"><X /></button>
          </div>
          {index !== null && (film ? (
            <video data-source={sourceMark} controlsList="nodownload" src={media[0]} controls autoPlay muted playsInline aria-label={title + " product film"} />
          ) : (
            <>
              <div className="shot"><Image data-source={sourceMark} draggable={false} src={media[index]} fill sizes="(max-width: 1100px) 92vw, 1040px" alt={title + " interface, screenshot " + (index + 1)} /></div>
              <div className="preview-bar">
                <button aria-label="Previous screenshot" onClick={() => move(-1)}><ChevronLeft /></button>
                <span aria-live="polite">{index + 1} / {media.length}</span>
                <button aria-label="Next screenshot" onClick={() => move(1)}><ChevronRight /></button>
              </div>
            </>
          ))}
        </div>
      </dialog>
    </>
  );
}
