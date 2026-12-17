import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [userInteracted, setUserInteracted] = useState(false);

  // Attempt unmuted playback on load; if blocked by browser autoplay policy,
  // autoplay muted smoothly so head motion & lip-sync start immediately, and
  // unmute seamlessly on the first click anywhere on the hero or Sound button.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.volume = 1.0;

    const tryAutoplay = async () => {
      try {
        video.muted = false;
        await video.play();
        setIsMuted(false);
      } catch {
        video.muted = true;
        setIsMuted(true);
        try {
          await video.play();
        } catch {
          // ignore if play deferred
        }
      }
    };

    tryAutoplay();
  }, []);

  const toggleSound = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    setUserInteracted(true);

    if (video.muted) {
      video.muted = false;
      video.volume = 1.0;
      // Restart from beginning of greeting if user just turned sound on for the first time
      if (!userInteracted) {
        video.currentTime = 0;
      }
      try {
        await video.play();
      } catch {
        // ignore
      }
      setIsMuted(false);
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  };

  // First click anywhere on the Hero unmutes the greeting naturally
  const handleHeroClick = async () => {
    const video = videoRef.current;
    if (!video || userInteracted) return;
    setUserInteracted(true);
    if (video.muted) {
      video.muted = false;
      video.volume = 1.0;
      video.currentTime = 0;
      try {
        await video.play();
        setIsMuted(false);
      } catch {
        // ignore
      }
    }
  };

  return (
    <section
      id="home"
      onClick={handleHeroClick}
      className="relative min-h-[94vh] md:min-h-screen w-full bg-[#C80B15] overflow-hidden flex items-start"
    >
      {/* Full-bleed Speaking + Head-Moving Avatar Video (wearing white headphones + Apple MacBook) */}
      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <video
          ref={videoRef}
          src="/hero-avatar.mp4?v=10"
          poster="/hero-scene.jpg?v=3"
          autoPlay
          loop
          playsInline
          muted={isMuted}
          className="w-full h-full object-cover object-[72%_bottom] md:object-[68%_bottom] lg:object-right-bottom select-none"
        />
        {/* Subtle scrim only on narrow viewports so white copy stays high-contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#C40A14]/70 via-[#C40A14]/25 to-transparent lg:bg-gradient-to-r lg:from-[#C40A14]/45 lg:via-transparent lg:to-transparent pointer-events-none"
        />
      </motion.div>

      {/* Subtle bottom-left coral accent ribbon (matching video hero corner) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 90"
        className="pointer-events-none absolute bottom-0 left-0 w-44 md:w-64 opacity-60 z-10"
      >
        <path
          d="M0 78 Q 80 35, 165 62 T 320 42 L 320 90 L 0 90 Z"
          fill="#FF6B52"
        />
        <path
          d="M0 68 Q 90 25, 185 56 T 320 35"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="2"
        />
      </svg>

      {/* Hero Copy positioned in Upper-Left open crimson zone right above the MacBook lid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 pt-28 sm:pt-32 md:pt-36 lg:pt-[15vh]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl lg:max-w-[540px]"
        >
          <h1 className="text-white font-extrabold tracking-[-0.035em] leading-[1.04] text-4xl sm:text-5xl md:text-[3.5rem] xl:text-[4rem] drop-shadow-[0_4px_20px_rgba(90,0,0,0.3)]">
            <span className="block">{PROFILE.roleLine1}</span>
            <span className="block mt-1">{PROFILE.roleLine2}</span>
          </h1>

          <p className="mt-4 sm:mt-5 text-white/90 text-sm sm:text-base md:text-[1.08rem] max-w-md leading-relaxed font-normal drop-shadow-[0_2px_10px_rgba(90,0,0,0.28)]">
            {PROFILE.heroSubtitle}
          </p>

          {/* CTA Buttons positioned directly above the angled MacBook lid just like the video */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#projects"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white text-[#111111] font-semibold text-sm md:text-[15px] shadow-[0_12px_28px_rgba(0,0,0,0.22)] hover:scale-[1.03] hover:bg-[#F5F5F7] transition-all duration-200"
            >
              View My Work
            </a>
            <a
              href="#contact"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center px-7 py-3 rounded-full border border-white/80 bg-[#A80000]/25 backdrop-blur-[2px] text-white font-semibold text-sm md:text-[15px] hover:bg-white/20 hover:border-white transition-all duration-200"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>

      {/* Signature Floating Right-Side Sound Toggle Button (matches video!) */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? 'Unmute Voice Intro' : 'Mute Sound'}
        className="absolute right-5 md:right-8 top-1/2 -translate-y-1/2 z-20 group flex flex-col items-center gap-1.5"
      >
        <span className="relative w-12 h-12 rounded-full bg-white text-[#111111] shadow-[0_8px_24px_rgba(0,0,0,0.28)] flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
          {isMuted && (
            <span className="absolute inset-0 rounded-full border-2 border-white/80 animate-ping opacity-60" />
          )}
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-[#111111]" />
          ) : (
            <Volume2 className="w-5 h-5 text-[#D80000]" />
          )}
        </span>
        <span className="text-[9px] font-bold tracking-[0.14em] uppercase text-white/95 drop-shadow">
          {isMuted ? 'TAP SOUND' : 'MUTE SOUND'}
        </span>
      </button>
    </section>
  );
};
