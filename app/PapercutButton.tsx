"use client";

import { useRef, useState } from "react";

// Clickable "linkin park": plays the Papercut bridge (2:08–2:33) and washes
// the page in a sunset while it plays.
const SRC = "/papercut.mp3";
const START = 128;
const END = 153;


export default function PapercutButton() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.currentTime = START;
      a.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      <div
        aria-hidden
        className="sunset pointer-events-none fixed inset-0 -z-10 transition-opacity duration-1000"
        style={{ opacity: playing ? 1 : 0 }}
      />
      <audio
        ref={audioRef}
        src={SRC}
        preload="none"
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (a.currentTime >= END) {
            a.pause();
            setPlaying(false);
          }
        }}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "stop papercut" : "play papercut, 2:08 to 2:33"}
        className="cursor-pointer underline underline-offset-2"
      >
        linkin park
      </button>
    </>
  );
}
