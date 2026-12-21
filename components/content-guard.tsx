"use client";

import { useEffect, useState } from "react";
import { sourceMark } from "@/lib/portfolio";

export function ContentGuard() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: number;
    function stop(event: Event) {
      event.preventDefault();
      setVisible(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setVisible(false), 2400);
    }
    function guardCopy(event: ClipboardEvent) {
      // Keep contact details, short excerpts and the visitor's own text usable.
      if (document.activeElement?.closest("input, textarea, [contenteditable]")) return;
      const selection = window.getSelection();
      if (!selection?.rangeCount || selection.toString().trim().length < 80) return;
      const main = document.querySelector("main");
      if (main && selection.getRangeAt(0).intersectsNode(main)) stop(event);
    }
    function guardArtwork(event: Event) {
      const target = event.target;
      if (!(target instanceof Element) || target.closest("a, input, textarea, [contenteditable]")) return;
      if (target.closest("svg[data-source], img[data-source], video[data-source], .scene")) stop(event);
    }
    document.addEventListener("copy", guardCopy);
    document.addEventListener("contextmenu", guardArtwork);
    document.addEventListener("dragstart", guardArtwork);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("copy", guardCopy);
      document.removeEventListener("contextmenu", guardArtwork);
      document.removeEventListener("dragstart", guardArtwork);
    };
  }, []);

  return <div role="status" className="source-notice">{visible && sourceMark}</div>;
}
