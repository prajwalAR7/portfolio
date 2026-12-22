import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, AlertCircle } from 'lucide-react';

const COOLDOWN_MS = 800;
const DOUBLE_SNAP_MIN_MS = 150;
const DOUBLE_SNAP_MAX_MS = 550;
const MAX_SPIKE_DURATION_MS = 80;

export default function SnapControl({ onOpenResume }) {
  const [isEnabled, setIsEnabled] = useState(false);
  const [snapDetected, setSnapDetected] = useState(false);
  const [hudLabel, setHudLabel] = useState('');
  const [transitionKey, setTransitionKey] = useState(0);
  const [showShimmer, setShowShimmer] = useState(false);
  const [micError, setMicError] = useState(false);

  const audioCtxRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const pendingTimerRef = useRef(null);
  const feedbackTimerRef = useRef(null);
  const shimmerTimerRef = useRef(null);
  const errorTimerRef = useRef(null);

  const triggerSnapEffects = useCallback((label, withShimmer) => {
    setSnapDetected(true);
    setHudLabel(label);
    setTransitionKey((k) => k + 1);

    if (withShimmer) {
      setShowShimmer(true);
      if (shimmerTimerRef.current) clearTimeout(shimmerTimerRef.current);
      shimmerTimerRef.current = setTimeout(() => setShowShimmer(false), 540);
    }

    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => {
      setSnapDetected(false);
      setHudLabel('');
    }, 1100);
  }, []);

  const scrollToNextTarget = useCallback(() => {
    const elements = Array.from(document.querySelectorAll('[data-snap-target]'));
    if (elements.length === 0) return;

    const scrollY = window.scrollY;
    const threshold = scrollY + window.innerHeight * 0.35;
    let currentIndex = 0;

    elements.forEach((el, idx) => {
      const docTop = el.getBoundingClientRect().top + scrollY;
      if (docTop <= threshold) {
        currentIndex = idx;
      }
    });

    const nextEl = elements[(currentIndex + 1) % elements.length];
    const nextLabel = nextEl.getAttribute('data-snap-target') || 'Next';
    const nextDocTop = nextEl.getBoundingClientRect().top + scrollY;
    const offset = nextEl.id ? 0 : 96;

    triggerSnapEffects(`→ ${nextLabel}`, true);
    window.scrollTo({
      top: Math.max(0, nextDocTop - offset),
      behavior: 'smooth',
    });
  }, [triggerSnapEffects]);

  const openResumeModal = useCallback(() => {
    triggerSnapEffects('✦ Resume', false);
    if (onOpenResume) {
      onOpenResume();
    }
  }, [onOpenResume, triggerSnapEffects]);

  const stopListening = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (pendingTimerRef.current) {
      clearTimeout(pendingTimerRef.current);
      pendingTimerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsEnabled(false);
  }, []);

  const startListening = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError(true);
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      errorTimerRef.current = setTimeout(() => setMicError(false), 3000);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();

      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.2;
      source.connect(analyser);

      streamRef.current = stream;
      audioCtxRef.current = audioCtx;

      const freqData = new Uint8Array(analyser.frequencyBinCount);
      const binHz = audioCtx.sampleRate / analyser.fftSize;

      const lowStart = Math.max(1, Math.floor(50 / binHz));
      const lowEnd = Math.ceil(400 / binHz);
      const highStart = Math.floor(1800 / binHz);
      const highEnd = Math.min(freqData.length - 1, Math.ceil(4500 / binHz));

      let bgHigh = 0.03;
      let spikeActive = false;
      let spikeRejected = false;
      let spikeStart = 0;
      let firstSnapTime = 0;
      let cooldownUntil = 0;

      const bandAverage = (start, end) => {
        let sum = 0;
        const count = Math.max(1, end - start + 1);
        for (let i = start; i <= end; i += 1) {
          sum += freqData[i] / 255;
        }
        return sum / count;
      };

      const registerValidSnap = (now) => {
        if (now < cooldownUntil) return;

        // Double snap (150ms - 550ms) -> Open in-page Resume Modal
        if (firstSnapTime > 0) {
          const delta = now - firstSnapTime;
          if (delta >= DOUBLE_SNAP_MIN_MS && delta <= DOUBLE_SNAP_MAX_MS) {
            if (pendingTimerRef.current) {
              clearTimeout(pendingTimerRef.current);
              pendingTimerRef.current = null;
            }
            firstSnapTime = 0;
            cooldownUntil = now + COOLDOWN_MS;
            openResumeModal();
            return;
          }
          if (delta < DOUBLE_SNAP_MIN_MS) {
            return;
          }
        }

        // First snap -> Wait up to DOUBLE_SNAP_MAX_MS for an optional second snap
        firstSnapTime = now;
        if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
        pendingTimerRef.current = setTimeout(() => {
          firstSnapTime = 0;
          cooldownUntil = performance.now() + COOLDOWN_MS;
          scrollToNextTarget();
        }, DOUBLE_SNAP_MAX_MS);
      };

      const tick = () => {
        analyser.getByteFrequencyData(freqData);
        const now = performance.now();

        const lowAvg = bandAverage(lowStart, lowEnd);
        const highAvg = bandAverage(highStart, highEnd);
        const ratio = highAvg / (lowAvg + 0.01);

        const isCrispSpike =
          highAvg > 0.14 &&
          highAvg > bgHigh * 2.2 + 0.06 &&
          ratio > 1.45;

        if (!spikeActive) {
          bgHigh = bgHigh * 0.92 + highAvg * 0.08;

          if (isCrispSpike && now >= cooldownUntil) {
            spikeActive = true;
            spikeRejected = false;
            spikeStart = now;
          }
        } else {
          const elapsed = now - spikeStart;

          if (elapsed > MAX_SPIKE_DURATION_MS && highAvg > 0.1) {
            spikeRejected = true;
          }

          if (highAvg < 0.09) {
            if (!spikeRejected && elapsed <= MAX_SPIKE_DURATION_MS) {
              registerValidSnap(now);
            }
            spikeActive = false;
            spikeRejected = false;
          }
        }

        rafRef.current = requestAnimationFrame(tick);
      };

      setIsEnabled(true);
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      stopListening();
      setMicError(true);
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      errorTimerRef.current = setTimeout(() => setMicError(false), 3000);
    }
  }, [openResumeModal, scrollToNextTarget, stopListening]);

  useEffect(() => {
    return () => {
      stopListening();
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      if (shimmerTimerRef.current) clearTimeout(shimmerTimerRef.current);
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, [stopListening]);

  const handleToggle = () => {
    if (isEnabled) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <>
      {/* Vertical Gold Shimmer Line Sweeping Across Viewport on Scroll Glide */}
      <AnimatePresence>
        {showShimmer && (
          <motion.div
            key={`shimmer-${transitionKey}`}
            initial={{ y: '0vh', opacity: 0 }}
            animate={{ y: '100vh', opacity: [0, 0.9, 0.85, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent shadow-[0_0_18px_rgba(212,175,55,0.85)]"
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2.5">
        {/* Floating HUD Target Badge */}
        <AnimatePresence>
          {hudLabel && (
            <motion.div
              key={`hud-${transitionKey}`}
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              role="status"
              aria-live="polite"
              className="px-3.5 py-1.5 rounded-full bg-[#121216]/95 backdrop-blur-xl border border-[#D4AF37]/50 text-xs font-display font-medium tracking-wide text-[#F3E5AB] shadow-[0_8px_28px_rgba(212,175,55,0.2)]"
            >
              {hudLabel}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Graceful Mic Unavailable Toast */}
        <AnimatePresence>
          {micError && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              role="status"
              aria-live="polite"
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#121216]/95 backdrop-blur-xl border border-white/15 text-xs text-[#F5F5F7] shadow-[0_8px_28px_rgba(0,0,0,0.65)]"
            >
              <AlertCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Mic unavailable</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal Floating Pill Toggle + Expanding Gold Ripple */}
        <div className="relative">
          <AnimatePresence>
            {snapDetected && (
              <motion.span
                key={`ripple-${transitionKey}`}
                initial={{ scale: 0.95, opacity: 0.85 }}
                animate={{ scale: 1.85, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border border-[#D4AF37]"
              />
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={handleToggle}
            aria-pressed={isEnabled}
            title={
              isEnabled
                ? 'Snap Mode ON — 1 snap: next target · 2 snaps: open resume'
                : 'Enable acoustic Snap Mode navigation'
            }
            className={`relative group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#121216]/90 backdrop-blur-xl border transition-all duration-300 cursor-pointer shadow-[0_10px_32px_rgba(0,0,0,0.55)] ${
              isEnabled
                ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/40 text-[#F3E5AB] shadow-[0_0_24px_rgba(212,175,55,0.22)]'
                : 'border-white/10 text-[#9CA3AF] hover:border-[#D4AF37]/45 hover:text-[#F5F5F7]'
            }`}
          >
            {isEnabled ? (
              <Mic className="w-3.5 h-3.5 text-[#D4AF37]" />
            ) : (
              <MicOff className="w-3.5 h-3.5 text-[#9CA3AF] group-hover:text-[#D4AF37] transition-colors" />
            )}

            <span className="text-xs font-medium tracking-wide">Snap Mode</span>

            <span className="relative flex h-2 w-2 items-center justify-center">
              {snapDetected && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F3E5AB] opacity-90" />
              )}
              <span
                className={`relative inline-flex rounded-full h-1.5 w-1.5 transition-colors duration-200 ${
                  snapDetected
                    ? 'bg-[#F3E5AB] shadow-[0_0_10px_#F3E5AB]'
                    : isEnabled
                    ? 'bg-[#D4AF37]'
                    : 'bg-white/20'
                }`}
              />
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
