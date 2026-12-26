"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { sourceMark } from "@/lib/portfolio";
import { Delivery, defaultBox, type FormBox } from "./contact-reel/delivery";
import { Sender } from "./contact-reel/sender";
import { Orbit } from "./contact-reel/orbit";
import { Deadlines } from "./contact-reel/deadlines";
import { AirMail } from "./contact-reel/air-mail";
import "./contact-cartoon.css";

const shorts = [
  { title: "Special delivery", duration: 16, Scene: Delivery },
  { title: "Return to sender", duration: 15.5, Scene: Sender },
  { title: "Close encounters", duration: 16.5, Scene: Orbit },
  { title: "Deadlines", duration: 15.5, Scene: Deadlines },
  { title: "Air mail", duration: 19, Scene: AirMail },
];

function measureForm(svg: SVGSVGElement): FormBox {
  const form = svg.closest("#contact")?.querySelector(".contact-form");
  if (!form) return defaultBox;
  const art = svg.getBoundingClientRect();
  const rect = form.getBoundingClientRect();
  const bottom = form.querySelector("button")?.getBoundingClientRect().bottom ?? rect.bottom;
  if (!art.width || !rect.width) return defaultBox;
  const unit = 480 / art.width;
  return {
    center: [(rect.left + rect.width/2 - art.left)*unit, ((rect.top + bottom)/2 - art.top)*unit],
    w: (rect.width-4)*unit, h: (bottom-rect.top)*unit,
    below: rect.top > art.bottom,
  };
}

export function ContactCartoon() {
  const [index, setIndex] = useState(0);
  const [t, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [box, setBox] = useState(defaultBox);
  const stage = useRef<SVGSVGElement>(null);
  const cursor = useRef(0);
  const { Scene, title, duration } = shorts[index];
  const finished = t >= duration;
  const verb = playing ? "Pause" : finished ? "Replay" : "Play";
  const Icon = playing ? Pause : finished ? RotateCcw : Play;

  useEffect(() => {
    const svg = stage.current;
    if (!svg || index !== 0) return;
    const observer = new ResizeObserver(() => setBox(measureForm(svg)));
    observer.observe(svg);
    const form = svg.closest("#contact")?.querySelector(".contact-form");
    if (form) observer.observe(form);
    return () => observer.disconnect();
  }, [index]);

  useEffect(() => {
    const svg = stage.current;
    if (!playing || !svg) return;
    if (index === 0) setBox(measureForm(svg));
    let request = 0;
    let previous = performance.now();
    let inView = true;
    let lastFrame = -1;
    function tick(now: number) {
      cursor.current = Math.min(duration, cursor.current + Math.max(0, now - previous)/1000);
      previous = now;
      const frame = Math.floor(cursor.current*30);
      if (cursor.current >= duration) {
        setTime(duration);
        setPlaying(false);
        return;
      }
      if (frame !== lastFrame) setTime(frame/30);
      lastFrame = frame;
      request = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(request);
      if (inView && !document.hidden) {
        previous = performance.now();
        request = requestAnimationFrame(tick);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(request);
    };
  }, [playing, duration, index]);

  function seek(seconds: number) {
    cursor.current = seconds;
    setTime(seconds);
  }
  function toggle() {
    if (finished) seek(0);
    setPlaying(!playing);
  }
  function skip(direction: number) {
    seek(0);
    setIndex((index + direction + shorts.length) % shorts.length);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  return (
    <div className="contact-comic" role="group" aria-label="Vivek’s sketchbook" data-playing={playing}>
      <button type="button" className="reel-stage" onClick={toggle} aria-label={verb + " " + title}>
        <svg ref={stage} data-source={sourceMark} viewBox="0 0 480 356" className="ink" strokeWidth="4.8"
          aria-hidden="true" style={{overflow: playing && index === 0 && t > .85 && t < 3.65 ? "visible" : "hidden"}}>
          <Scene t={t} box={box}/>
        </svg>
      </button>
      <div className="reel-tools">
        <input type="range" aria-label="Sketch timeline" aria-valuetext={Math.floor(t) + " of " + duration + " seconds"}
          min={0} max={duration} step={.01} value={t}
          onChange={event => { setPlaying(false); seek(event.currentTarget.valueAsNumber); }}
          style={{backgroundSize: (100*t/duration) + "% 3px"}}/>
        <button type="button" className="reel-title" onClick={toggle} aria-label={verb + " sketch"}>
          <span className="reel-toggle"><Icon size={17} fill={finished ? "none" : "currentColor"}/></span>
          <span aria-live="polite">{title}</span>
        </button>
        <button type="button" aria-label="Previous sketch" onClick={() => skip(-1)}><ArrowLeft/></button>
        <span className="reel-count">{index + 1}/{shorts.length}</span>
        <button type="button" aria-label="Next sketch" onClick={() => skip(1)}><ArrowRight/></button>
      </div>
    </div>
  );
}
