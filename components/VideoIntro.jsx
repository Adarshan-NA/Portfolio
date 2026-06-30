"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import styles from "./VideoIntro.module.css";

const CinematicLayer = dynamic(() => import("./CinematicLayer"), {
  ssr: false,
  loading: () => null,
});

function attemptPlay(video) {
  if (!video) {
    return Promise.resolve();
  }

  return video.play().catch(() => undefined);
}

export default function VideoIntro({
  firstName = "Adarshan",
  lastName = "",
  roles = "Business Intelligence Analyst | Power Platform Developer | Business Solutions Developer",
  subheadline = "Turning data into decisions, automation into impact, and AI into innovation.",
  linkedInUrl = "https://www.linkedin.com/in/n-a-adarshan/",
  videoSrc = "/videos/talking-head-office.mp4",
}) {
  const heroRef = useRef(null);
  const mainVideoRef = useRef(null);
  const ambientVideoRef = useRef(null);
  const userPausedRef = useRef(false);
  const shouldResumeVideoRef = useRef(true);
  const heroVisibleRef = useRef(true);
  const displayName = [firstName, lastName].filter(Boolean).join(" ");
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);

  useEffect(() => {
    const mainVideo = mainVideoRef.current;
    const ambientVideo = ambientVideoRef.current;

    if (!mainVideo || !ambientVideo) {
      return;
    }

    mainVideo.muted = true;
    ambientVideo.muted = true;

    Promise.all([attemptPlay(mainVideo), attemptPlay(ambientVideo)]).then(() => {
      setIsPlaying(!mainVideo.paused);
    });
  }, [videoSrc]);

  useEffect(() => {
    const hero = heroRef.current;
    const mainVideo = mainVideoRef.current;
    const ambientVideo = ambientVideoRef.current;

    if (!hero || !mainVideo || !ambientVideo) {
      return undefined;
    }

    const pauseForPerformance = () => {
      shouldResumeVideoRef.current = !userPausedRef.current && !mainVideo.paused;
      mainVideo.pause();
      ambientVideo.pause();
      setIsPlaying(false);
    };

    const resumeForPerformance = () => {
      if (!shouldResumeVideoRef.current || !heroVisibleRef.current || document.hidden) {
        return;
      }

      Promise.all([attemptPlay(mainVideo), attemptPlay(ambientVideo)]).then(() => {
        setIsPlaying(!mainVideo.paused);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        heroVisibleRef.current = entry.isIntersecting && entry.intersectionRatio > 0.08;

        if (heroVisibleRef.current) {
          resumeForPerformance();
          return;
        }

        pauseForPerformance();
      },
      { threshold: [0, 0.08, 0.2] },
    );

    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseForPerformance();
        return;
      }

      resumeForPerformance();
    };

    observer.observe(hero);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [videoSrc]);

  useEffect(() => {
    if (!showSoundHint) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setShowSoundHint(false);
    }, 5400);

    return () => window.clearTimeout(timeout);
  }, [showSoundHint]);

  const togglePlay = useCallback(() => {
    const mainVideo = mainVideoRef.current;
    const ambientVideo = ambientVideoRef.current;
    const shouldPlay = mainVideo ? mainVideo.paused : !isPlaying;

    if (shouldPlay) {
      userPausedRef.current = false;
      shouldResumeVideoRef.current = true;
      Promise.all([attemptPlay(mainVideo), attemptPlay(ambientVideo)]).then(() => {
        if (mainVideo) {
          setIsPlaying(!mainVideo.paused);
          return;
        }

        setIsPlaying(true);
      });
      return;
    }

    mainVideo?.pause();
    ambientVideo?.pause();
    userPausedRef.current = true;
    shouldResumeVideoRef.current = false;
    setIsPlaying(false);
  }, [isPlaying]);

  const toggleMute = useCallback(() => {
    const mainVideo = mainVideoRef.current;
    const ambientVideo = ambientVideoRef.current;
    const nextMuted = !isMuted;

    if (mainVideo) {
      mainVideo.muted = nextMuted;
      mainVideo.volume = 0.72;
    }

    if (ambientVideo) {
      ambientVideo.muted = true;
    }

    if (!nextMuted) {
      setShowSoundHint(false);
      Promise.all([attemptPlay(mainVideo), attemptPlay(ambientVideo)]).then(() => {
        if (mainVideo) {
          setIsPlaying(!mainVideo.paused);
        }
      });
    }

    setIsMuted(nextMuted);
  }, [isMuted]);

  const scrollToNext = useCallback(() => {
    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const scrollToProjects = useCallback((event) => {
    event.preventDefault();
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    window.history.pushState(null, "", "#projects");
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className={styles.hero}
      aria-label="Cinematic portfolio hero"
    >
      <div className={`${styles.videoStage} js-video-reveal`}>
        <video
          ref={ambientVideoRef}
          className={styles.ambientVideo}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          controlsList="nodownload noplaybackrate"
          tabIndex={-1}
          aria-hidden="true"
        />
        <video
          ref={mainVideoRef}
          className={styles.mainVideo}
          src={videoSrc}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload noplaybackrate"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          aria-label="Cinematic talking-head office video"
        />
        <div className={styles.videoGrain} aria-hidden="true" />
        <div className={styles.videoOverlay} aria-hidden="true" />
      </div>

      <CinematicLayer />

      <div className={styles.contentWrap}>
        <h1 className={styles.name} aria-label={displayName}>
          <span data-reveal className={`${styles.reveal} ${styles.nameLine} js-name-line`}>
            {firstName}
          </span>
          {lastName ? (
            <span
              data-reveal
              className={`${styles.reveal} ${styles.nameLine} ${styles.nameLineLast} js-name-line`}
            >
              {lastName}
            </span>
          ) : null}
        </h1>
        <p data-reveal className={`${styles.reveal} ${styles.roles} js-roles`}>
          {roles}
        </p>
        <p data-reveal className={`${styles.reveal} ${styles.subheadline} js-subheadline`}>
          {subheadline}
        </p>

        <div data-reveal className={`${styles.reveal} ${styles.actions} js-actions`}>
          <a className={styles.primaryAction} href="#projects" onClick={scrollToProjects}>
            View Projects
          </a>
          <a
            className={styles.secondaryAction}
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Let&apos;s Connect
          </a>
        </div>
      </div>

      <div
        data-reveal
        className={`${styles.reveal} ${styles.controls} js-controls`}
        aria-label="Video controls"
      >
        <button
          type="button"
          className={styles.controlButton}
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause hero video" : "Play hero video"}
        >
          <span className={styles.iconWrap} aria-hidden="true">
            {isPlaying ? <Pause size={18} strokeWidth={2.1} /> : <Play size={18} strokeWidth={2.1} />}
          </span>
          <span>{isPlaying ? "Pause" : "Play"}</span>
        </button>
        <button
          type="button"
          className={styles.controlButton}
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
        >
          <span className={styles.iconWrap} aria-hidden="true">
            {isMuted ? (
              <VolumeX size={18} strokeWidth={2.1} />
            ) : (
              <Volume2 size={18} strokeWidth={2.1} />
            )}
          </span>
          <span>{isMuted ? "Sound" : "Mute"}</span>
        </button>
      </div>

      {showSoundHint ? (
        <button
          data-reveal
          type="button"
          className={`${styles.reveal} ${styles.soundHint} js-sound-hint`}
          onClick={toggleMute}
          aria-label="Enable sound for the hero video"
        >
          <span className={styles.soundDot} aria-hidden="true" />
          Tap for sound
        </button>
      ) : null}

      <button
        data-reveal
        type="button"
        className={`${styles.reveal} ${styles.scrollCue} js-scroll`}
        onClick={scrollToNext}
        aria-label="Scroll to next section"
      >
        <span>Scroll</span>
        <i aria-hidden="true" />
      </button>
    </section>
  );
}
