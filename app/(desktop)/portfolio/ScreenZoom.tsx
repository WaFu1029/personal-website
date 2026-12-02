"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Click a replica to take it full screen, Esc or a click to put it back.
 *
 * It asks the browser for real fullscreen rather than drawing a card over the
 * page, so the replica gets the whole display with no site chrome around it.
 * If the request is refused (Safari on some elements, an iframe without the
 * permission) the overlay still covers the viewport, so the click always does
 * something.
 *
 * The frames are found by what they are rather than by class: every replica
 * root is a container-query root with an explicit aspect-ratio, and csi's
 * frames carry a hashed CSS-module class, so there's no shared name to match.
 *
 * The enlarged copy is a `cloneNode` of the frame. The replicas are static DOM
 * with no handlers or state, so a clone behaves identically — and because they
 * size off container queries, the copy simply redraws at the new width.
 */
export default function ScreenZoom({ children }: { children: React.ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const frameFor = useCallback((target: EventTarget | null) => {
    const host = hostRef.current;
    if (!host || !(target instanceof Element)) return null;
    let el: Element | null = target;
    while (el && el !== host) {
      // Style tiles are built the same way as the replicas — a container-query
      // root with a fixed ratio — so they match the test below without meaning
      // to. They opt out rather than the test growing to know about them.
      if (el.hasAttribute("data-no-zoom")) return null;
      const cs = getComputedStyle(el);
      if (cs.containerType !== "normal" && cs.aspectRatio !== "auto") return el;
      el = el.parentElement;
    }
    return null;
  }, []);

  const close = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    setOpen(false);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const onClick = (event: MouseEvent) => {
      const frame = frameFor(event.target);
      const holder = holderRef.current;
      const overlay = overlayRef.current;
      if (!frame || !holder || !overlay) return;
      holder.replaceChildren(frame.cloneNode(true));
      setOpen(true);
      // needs the overlay painted before the browser will take it fullscreen
      requestAnimationFrame(() => {
        overlay.requestFullscreen?.().catch(() => {});
      });
    };

    host.addEventListener("click", onClick);
    return () => host.removeEventListener("click", onClick);
  }, [frameFor]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    // Esc out of native fullscreen fires this rather than our key handler
    const onFsChange = () => {
      if (!document.fullscreenElement) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFsChange);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFsChange);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  return (
    <>
      <div ref={hostRef} className="screen-zoom-host w-full">
        {children}
      </div>

      {/* Kept mounted so the clone can be written into it before it shows. */}
      <div
        ref={overlayRef}
        className="screen-zoom-overlay"
        data-open={open || undefined}
        onClick={close}
        role="presentation"
      >
        <div ref={holderRef} className="screen-zoom-holder" />
      </div>
    </>
  );
}
