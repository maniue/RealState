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
const FRAME_URLS = Array.from(
  { length: FRAME_COUNT },
  (_, index) => `/hero/seq/${String(index + 1).padStart(3, "0")}.jpg`,
);

type FrameSource = HTMLImageElement | ImageBitmap;

type LoadedFrame = {
  source: FrameSource;
  width: number;
  height: number;
};

const clampFrame = (value: number) =>
  Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(value)));

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export function CinematicHero() {
  const rootRef = React.useRef<HTMLElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const scrollHintRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const content = contentRef.current;
    const scrollHint = scrollHintRef.current;

    if (!root || !canvas || !content || !scrollHint) return;

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const frames: Array<LoadedFrame | null> = new Array(FRAME_COUNT).fill(null);
    const htmlImages: Array<HTMLImageElement | null> = new Array(FRAME_COUNT).fill(
      null,
    );
    const abortController = new AbortController();
    const sequence = { frame: reduce ? FRAME_COUNT - 1 : 0 };
    const supportsImageBitmap = typeof window.createImageBitmap === "function";
    const setContentOpacity = gsap.quickSetter(content, "opacity");
    const setContentY = gsap.quickSetter(content, "y", "px");
    const setScrollHintOpacity = gsap.quickTo(scrollHint, "opacity", {
      duration: 0.3,
      overwrite: true,
    });

    let rafId = 0;
    let forceRender = false;
    let pendingFrame = sequence.frame;
    let lastDrawnFrame = -1;
    let lastCanvasWidth = 0;
    let lastCanvasHeight = 0;
    let lastSourceWidth = 0;
    let lastSourceHeight = 0;
    let drawX = 0;
    let drawY = 0;
    let drawWidth = 0;
    let drawHeight = 0;

    const updateDrawRect = (asset: LoadedFrame) => {
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      if (
        canvasWidth === lastCanvasWidth &&
        canvasHeight === lastCanvasHeight &&
        asset.width === lastSourceWidth &&
        asset.height === lastSourceHeight
      ) {
        return;
      }

      const imageRatio = asset.width / asset.height;
      const canvasRatio = canvasWidth / canvasHeight;

      if (canvasRatio > imageRatio) {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imageRatio;
        drawX = 0;
        drawY = (canvasHeight - drawHeight) / 2;
      } else {
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imageRatio;
        drawX = (canvasWidth - drawWidth) / 2;
        drawY = 0;
      }

      lastCanvasWidth = canvasWidth;
      lastCanvasHeight = canvasHeight;
      lastSourceWidth = asset.width;
      lastSourceHeight = asset.height;
    };

    const drawFrame = (frame: number, force = false) => {
      const nextFrame = clampFrame(frame);
      const asset = frames[nextFrame];

      if (!asset) return;

      if (
        !force &&
        nextFrame === lastDrawnFrame &&
        canvas.width === lastCanvasWidth &&
        canvas.height === lastCanvasHeight
      ) {
        return;
      }

      updateDrawRect(asset);
      context.drawImage(asset.source, drawX, drawY, drawWidth, drawHeight);
      lastDrawnFrame = nextFrame;
    };

    const render = () => {
      rafId = 0;
      const shouldForce = forceRender;
      forceRender = false;
      drawFrame(pendingFrame, shouldForce);
    };

    const requestRender = (force = false) => {
      forceRender = forceRender || force;
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(render);
    };

    const setFrame = (frame: number) => {
      const nextFrame = clampFrame(frame);
      if (nextFrame === pendingFrame) return;
      pendingFrame = nextFrame;
      requestRender();
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));

      if (canvas.width === width && canvas.height === height) return;

      canvas.width = width;
      canvas.height = height;
      lastCanvasWidth = 0;
      lastCanvasHeight = 0;
      requestRender(true);
    };

    const updateReveal = (progress: number) => {
      const reveal = clamp01((progress - 0.82) / 0.16);
      setContentOpacity(reveal);
      setContentY(48 * (1 - reveal));
      setScrollHintOpacity(progress > 0.03 ? 0 : 1);
    };

    const loadHtmlImage = (index: number) =>
      new Promise<LoadedFrame | null>((resolve) => {
        const image = new Image();

        htmlImages[index] = image;
        image.decoding = "async";
        image.setAttribute(
          "fetchpriority",
          index === pendingFrame ? "high" : "auto",
        );

        image.onload = () => {
          resolve({
            source: image,
            width: image.naturalWidth,
            height: image.naturalHeight,
          });
        };

        image.onerror = () => resolve(null);
        image.src = FRAME_URLS[index];
      });

    const loadFrame = async (index: number) => {
      if (abortController.signal.aborted || frames[index]) return;

      let asset: LoadedFrame | null = null;

      if (supportsImageBitmap) {
        try {
          const response = await fetch(FRAME_URLS[index], {
            signal: abortController.signal,
            cache: "force-cache",
          });

          if (!response.ok) {
            throw new Error(`Failed to load frame ${index}`);
          }

          const blob = await response.blob();
          const bitmap = await createImageBitmap(blob);
          asset = {
            source: bitmap,
            width: bitmap.width,
            height: bitmap.height,
          };
        } catch (error) {
          if (abortController.signal.aborted) return;
          asset = await loadHtmlImage(index);
        }
      } else {
        asset = await loadHtmlImage(index);
      }

      if (abortController.signal.aborted || !asset) return;

      frames[index] = asset;

      if (index === pendingFrame || lastDrawnFrame === -1) {
        requestRender(true);
      }
    };

    const startPreload = () => {
      const priorityFrame = reduce ? FRAME_COUNT - 1 : 0;
      const queue = [
        priorityFrame,
        ...Array.from({ length: FRAME_COUNT }, (_, index) => index).filter(
          (index) => index !== priorityFrame,
        ),
      ];
      const concurrency = supportsImageBitmap ? 4 : 6;
      let cursor = 0;

      const worker = async () => {
        while (!abortController.signal.aborted) {
          const index = queue[cursor];
          cursor += 1;

          if (index === undefined) return;

          await loadFrame(index);
        }
      };

      for (let index = 0; index < concurrency; index += 1) {
        void worker();
      }
    };

    setContentOpacity(reduce ? 1 : 0);
    setContentY(reduce ? 0 : 48);
    setScrollHintOpacity(reduce ? 0 : 1);

    resizeCanvas();
    startPreload();

    window.addEventListener("resize", resizeCanvas);
    window.visualViewport?.addEventListener("resize", resizeCanvas);

    // Reduced motion: hold the final frame + headline, no flight.
    if (reduce) {
      pendingFrame = FRAME_COUNT - 1;
      requestRender(true);

      return () => {
        abortController.abort();
        window.removeEventListener("resize", resizeCanvas);
        window.visualViewport?.removeEventListener("resize", resizeCanvas);

        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
        }

        for (const image of htmlImages) {
          if (!image) continue;
          image.onload = null;
          image.onerror = null;
        }

        for (const frame of frames) {
          if (
            frame &&
            typeof ImageBitmap !== "undefined" &&
            frame.source instanceof ImageBitmap
          ) {
            frame.source.close();
          }
        }
      };
    }

    const ctx = gsap.context(() => {
      gsap.to(sequence, {
        frame: FRAME_COUNT - 1,
        ease: "none",
        snap: { frame: 1 },
        onUpdate: () => setFrame(sequence.frame),
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => "+=" + window.innerHeight * 6,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => updateReveal(self.progress),
        },
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();

    if (document.readyState === "complete") {
      refresh();
    } else {
      window.addEventListener("load", refresh);
    }

    return () => {
      abortController.abort();
      window.removeEventListener("resize", resizeCanvas);
      window.visualViewport?.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("load", refresh);

      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }

      for (const image of htmlImages) {
        if (!image) continue;
        image.onload = null;
        image.onerror = null;
      }

      for (const frame of frames) {
        if (
          frame &&
          typeof ImageBitmap !== "undefined" &&
          frame.source instanceof ImageBitmap
        ) {
          frame.source.close();
        }
      }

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
