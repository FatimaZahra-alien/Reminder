"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { MovingBorder } from "@/components/ui/moving-border";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.style.opacity = "0";
    let animId: number;

    const tick = () => {
      const { currentTime, duration, style } = video;
      if (!duration) { animId = requestAnimationFrame(tick); return; }
      if (currentTime < 0.5) {
        style.opacity = String(currentTime / 0.5);
      } else if (currentTime > duration - 0.5) {
        style.opacity = String((duration - currentTime) / 0.5);
      } else {
        style.opacity = "1";
      }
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

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0a0f1e] flex items-center justify-center">

      <video
        ref={videoRef}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
        autoPlay muted playsInline
        className="absolute inset-0 z-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#0a0f1e] via-transparent to-[#0a0f1e]" />

      <div className="relative z-10 flex flex-col items-center gap-8">

        {/* Avatar */}
        <MovingBorder
          isCircle={true}
          borderWidth={4}
          gradientWidth={150}
          duration={4}
          colors={["#6366f1", "#a855f7", "#3b82f6"]}
        >
          <div className="w-[220px] aspect-square rounded-full overflow-hidden">
            <iframe
              src="https://giphy.com/embed/lvCTi0M7tykiuGfUtU"
              width="100%"
              height="100%"
              style={{ border: "none" }}
              allowFullScreen
            />
          </div>
        </MovingBorder>

        {/* Glass Hi Cutieeee button */}
      <MovingBorder
  radius={20}
  borderWidth={2}
  gradientWidth={120}
  duration={3}
  colors={["#6366f1", "#a855f7", "#3b82f6"]}
  className="!bg-transparent backdrop-blur-xl"
  outerClassName="rounded-[20px]"
>
  <Link href="/love">
    <div
      className="rounded-[20px] px-12 py-8 flex justify-center items-center cursor-pointer hover:scale-105 transition-transform duration-300"
      style={{
        background: "rgba(255, 255, 255, 0.08)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
      }}
    >
      <h1 className="text-4xl md:text-6xl font-bold text-white tracking-wide drop-shadow-lg">
        Hi Cutieeee 🤍
      </h1>
    </div>
  </Link>
</MovingBorder>

      </div>
    </section>
  );
}