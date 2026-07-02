"use client";

import * as React from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Cinematic drone-descent hero — image-sequence player.
 *
 * A 51-frame drone flythrough (clouds → home → entrance → interior) is drawn
 * frame-by-frame onto a <canvas> and scrubbed by scroll, so the user "flies"
 * the camera as one continuous, fluid video rather than crossfading stills.
 *
 * Frames live at /public/hero/seq/001.jpg … 051.jpg.
 */

const FRAME_COUNT = 51;
const frameSrc = (i: number) =>
  `/hero/seq/${String(i + 1).padStart(3, "0")}.jpg`;

export function CinematicHero() {
  const rootRef = React.useRef<HTMLElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const scrollHintRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Preload every frame.
    const images: HTMLImageElement[] = [];
    const state = { frame: 0 };

    const clampFrame = (i: number) =>
      Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(i)));

    function draw(i: number) {
      const img = images[clampFrame(i)];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = canvas!.width;
      const ch = canvas!.height;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      let dw, dh, dx, dy;
      // "cover" fit
      if (cr > ir) {
        dw = cw;
        dh = cw / ir;
        dx = 0;
        dy = (ch - dh) / 2;
      } else {
        dh = ch;
        dw = ch * ir;
        dy = 0;
        dx = (cw - dw) / 2;
      }
      context!.clearRect(0, 0, cw, ch);
      context!.drawImage(img, dx, dy, dw, dh);
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.floor(canvas!.clientWidth * dpr);
      canvas!.height = Math.floor(canvas!.clientHeight * dpr);
      draw(state.frame);
    }

    let firstLoaded = false;
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = frameSrc(i);
      img.onload = () => {
        if (!firstLoaded) {
          firstLoaded = true;
          draw(reduce ? FRAME_COUNT - 1 : 0);
        }
        if (i === clampFrame(state.frame)) draw(state.frame);
      };
      images[i] = img;
    }

    resize();
    window.addEventListener("resize", resize);

    // Reduced motion: hold the final frame + headline, no flight.
    if (reduce) {
      state.frame = FRAME_COUNT - 1;
      draw(state.frame);
      gsap.set(contentRef.current, { opacity: 1, y: 0 });
      gsap.set(scrollHintRef.current, { opacity: 0 });
      return () => window.removeEventListener("resize", resize);
    }

    const ctx = gsap.context(() => {
      gsap.set(contentRef.current, { opacity: 0, y: 48 });

      gsap.to(state, {
        frame: FRAME_COUNT - 1,
        ease: "none",
        snap: { frame: 1 },
        onUpdate: () => draw(state.frame),
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => "+=" + window.innerHeight * 6,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.to(scrollHintRef.current, {
              opacity: self.progress > 0.03 ? 0 : 1,
              duration: 0.3,
              overwrite: true,
            });
            const reveal = gsap.utils.clamp(
              0,
              1,
              (self.progress - 0.82) / 0.16,
            );
            gsap.set(contentRef.current, {
              opacity: reveal,
              y: 48 * (1 - reveal),
            });
          },
        },
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <div className="relative">
      <section
        ref={rootRef}
        className="relative h-screen w-full overflow-hidden bg-black"
        aria-label="Cinematic introduction — a drone descent to a luxury home"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Aerial drone flight descending from the clouds to a luxury home"
        />

        {/* Atmospheric polish */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_50%,transparent_55%,rgba(0,0,0,0.5))]" />
        <div className="chero-grain pointer-events-none absolute inset-0 opacity-[0.05]" />

        {/* End-state content */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
          <div ref={contentRef} className="max-w-3xl text-center opacity-0">
            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white text-balance drop-shadow-[0_2px_30px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl">
              Find Your Dream Home
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-white/85 text-balance drop-shadow-[0_1px_12px_rgba(0,0,0,0.5)]">
              Luxury properties designed for modern living.
            </p>
            <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="accent">
                <Link href="/properties">
                  Browse Properties <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
              >
                <Link href="/contact">
                  <Phone /> Contact an Agent
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          ref={scrollHintRef}
          className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-white/80"
        >
          <span className="text-xs font-medium uppercase tracking-[0.25em]">
            Scroll to descend
          </span>
          <span className="grid h-9 w-9 animate-bounce place-items-center rounded-full border border-white/30">
            <ChevronDown className="h-4 w-4" />
          </span>
        </div>
      </section>
    </div>
  );
}
