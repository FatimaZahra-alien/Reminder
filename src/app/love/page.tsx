"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const gifs = [
  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExaG5laXU2cDJha3IybDUxMDk5bDdsd2pvNnZ2b3V2Y2ptdW1qa2liaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/L5f4Z5JoOKARG/giphy.gif",
  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExeW42c3liZ3UwcmR0MXdvZXRlY2NxczkxcnM3NGFrN285dnN5dm1zcCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/FpGwvvqgD0mtO/giphy.gif",
  "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDZzempoNXJid2hjMjR0azZlMzhyanltY2dsNjRyYmhqems5MTR1eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/KztT2c4u8mYYUiMKdJ/giphy.gif",
  "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdjF0eTVkMnZ6bjQzbmx0eG11ZjYxMDNlZTF6ZW42ano0bzl5bXRkNSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/nyhYZlVSG7xMGUS1C9/giphy.gif",
  "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbm02NGQ2Y2swajFtMDR3czRkeHV2Y3FmMnRraXozNTZkMG1qNzdjeSZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/hVle3v01CScLyGRe0i/giphy.gif",
];

export default function LovePage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [sliding, setSliding] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.style.opacity = "0";
    let animId: number;
    const tick = () => {
      const { currentTime, duration, style } = video;
      if (!duration) { animId = requestAnimationFrame(tick); return; }
      if (currentTime < 0.5) style.opacity = String(currentTime / 0.5);
      else if (currentTime > duration - 0.5) style.opacity = String((duration - currentTime) / 0.5);
      else style.opacity = "1";
      animId = requestAnimationFrame(tick);
    };
    const handleEnded = () => {
      video.style.opacity = "0";
      setTimeout(() => { video.currentTime = 0; video.play(); }, 100);
    };
    video.addEventListener("ended", handleEnded);
    animId = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(animId); video.removeEventListener("ended", handleEnded); };
  }, []);

  // Auto advance
  useEffect(() => {
    const timer = setInterval(() => navigate("right"), 3000);
    return () => clearInterval(timer);
  }, [current]);

  const navigate = (dir: "left" | "right") => {
    if (sliding) return;
    setDirection(dir);
    setSliding(true);
    setTimeout(() => {
      setCurrent(c =>
        dir === "right" ? (c + 1) % gifs.length : (c - 1 + gifs.length) % gifs.length
      );
      setSliding(false);
    }, 400);
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0a0f1e] flex items-center justify-center">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');
        .font-instrument { font-family: 'Instrument Serif', serif; }

        @keyframes fadeRise {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(168,85,247,0.3); }
          50%       { box-shadow: 0 0 40px rgba(168,85,247,0.7); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(80px) scale(0.9); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-80px) scale(0.9); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes slideOutLeft {
          from { opacity: 1; transform: translateX(0) scale(1); }
          to   { opacity: 0; transform: translateX(-80px) scale(0.9); }
        }
        @keyframes slideOutRight {
          from { opacity: 1; transform: translateX(0) scale(1); }
          to   { opacity: 0; transform: translateX(80px) scale(0.9); }
        }

        .anim-1 { animation: fadeRise 0.9s ease-out 0.1s both; }
        .anim-2 { animation: fadeRise 0.9s ease-out 0.4s both; }
        .anim-3 { animation: fadeRise 0.9s ease-out 0.7s both; }
        .anim-4 { animation: fadeRise 0.9s ease-out 1.0s both; }

        .float-anim { animation: float 4s ease-in-out infinite; }

        .shimmer-text {
          background: linear-gradient(90deg, #fff 0%, #a855f7 40%, #fff 60%, #6366f1 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
        .glass-card {
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.08);
          animation: pulse-glow 3s ease-in-out infinite;
        }
        .gif-ring {
          border: 2px solid rgba(168,85,247,0.5);
          box-shadow: 0 0 40px rgba(168,85,247,0.4), inset 0 0 30px rgba(99,102,241,0.1);
        }
        .slide-in-right  { animation: slideInRight  0.4s ease-out both; }
        .slide-in-left   { animation: slideInLeft   0.4s ease-out both; }
        .slide-out-left  { animation: slideOutLeft  0.4s ease-out both; }
        .slide-out-right { animation: slideOutRight 0.4s ease-out both; }

        .arrow-btn {
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.1);
          transition: all 0.2s ease;
        }
        .arrow-btn:hover {
          background: rgba(168,85,247,0.2);
          border-color: rgba(168,85,247,0.4);
        }
        .dot-active {
          background: #a855f7;
          box-shadow: 0 0 8px rgba(168,85,247,0.8);
          width: 1rem;
        }
        .dot-inactive { background: rgba(255,255,255,0.2); }
      `}</style>

      {/* Video */}
      <video
        ref={videoRef}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
        autoPlay muted playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#0a0f1e] via-[#0a0f1e]/60 to-[#0a0f1e]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-10 px-6 text-center max-w-3xl mx-auto py-20">

        {/* Eyebrow */}
        <p className="anim-1 font-instrument text-purple-300/80 text-sm tracking-[0.3em] uppercase">
          a little reminder
        </p>

        {/* Slider */}
        <div className="anim-2 flex flex-col items-center gap-4">
          <div className="flex items-center gap-6">

            {/* Prev */}
            <button
              onClick={() => navigate("left")}
              className="arrow-btn w-10 h-10 rounded-full flex items-center justify-center text-white text-xl"
            >
              ‹
            </button>

            {/* GIF */}
            <div className="float-anim w-44 h-44 overflow-hidden">
              <div
                key={current}
                className={`w-44 h-44 rounded-full overflow-hidden gif-ring ${
                  sliding
                    ? direction === "right" ? "slide-out-left" : "slide-out-right"
                    : direction === "right" ? "slide-in-right" : "slide-in-left"
                }`}
              >
                <img
                  src={gifs[current]}
                  alt={`gif ${current + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Next */}
            <button
              onClick={() => navigate("right")}
              className="arrow-btn w-10 h-10 rounded-full flex items-center justify-center text-white text-xl"
            >
              ›
            </button>

          </div>

          {/* Dots */}
          <div className="flex gap-2 mt-1">
            {gifs.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection("right"); setCurrent(i); }}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? "dot-active" : "dot-inactive w-2"}`}
              />
            ))}
          </div>
        </div>

        {/* Message */}
        <div className="anim-3 glass-card rounded-3xl px-10 py-10">
          <h1 className="font-instrument text-4xl md:text-6xl text-white leading-[1.15] font-normal">
            I just want to remind you
            <br />
            <em className="shimmer-text not-italic">that I love you</em>
            <br />
            <span className="text-purple-300/90 text-3xl md:text-5xl break-all">
              soooooooooooooooooooooooooo
            </span>
            <br />
            <span className="text-white/90">much</span>{" "}
            <span className="text-2xl">🤍</span>
          </h1>
        </div>

        {/* Back */}
        <Link
          href="/"
          className="anim-4 text-white/40 text-sm tracking-widest uppercase hover:text-white/70 transition-colors duration-300"
        >
          ← go back
        </Link>

      </div>
    </section>
  );
}