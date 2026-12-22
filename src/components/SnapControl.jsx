import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, AlertCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const SECTION_ORDER = ['hero', 'about', 'projects', 'contact'];
const COOLDOWN_MS = 800;
const DOUBLE_SNAP_MIN_MS = 180;
const DOUBLE_SNAP_MAX_MS = 450;
const MAX_SPIKE_DURATION_MS = 80;

export default function SnapControl() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [snapDetected, setSnapDetected] = useState(false);
  const [statusLabel, setStatusLabel] = useState('');
  const [micError, setMicError] = useState(false);

  const audioCtxRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const pendingTimerRef = useRef(null);
  const feedbackTimerRef = useRef(null);
  const errorTimerRef = useRef(null);

  const scrollToNextSection = useCallback(() => {
    const sections = SECTION_ORDER.map((id) => ({
      id,
      el: document.getElementById(id),
    })).filter((s) => s.el);

    if (sections.length === 0) return;

    const scrollMid = window.scrollY + window.innerHeight * 0.35;
    let currentIndex = 0;

    sections.forEach((sec, idx) => {
      if (sec.el.offsetTop <= scrollMid) {
        currentIndex = idx;
      }
    });

    const nextSection = sections[(currentIndex + 1) % sections.length];
    nextSection.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const openResume = useCallback(() => {
    window.open(personalInfo.resumePath, '_blank', 'noopener,noreferrer');
  }, []);

  const triggerVisualPulse = useCallback((label) => {
    setSnapDetected(true);
    setStatusLabel(label);
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => {
      setSnapDetected(false);
      setStatusLabel('');
    }, 900);
  }, []);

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

        // Check if this completes a double-snap (180ms - 450ms after first snap)
        if (firstSnapTime > 0) {
          const delta = now - firstSnapTime;
          if (delta >= DOUBLE_SNAP_MIN_MS && delta <= DOUBLE_SNAP_MAX_MS) {
            if (pendingTimerRef.current) {
              clearTimeout(pendingTimerRef.current);
              pendingTimerRef.current = null;
            }
            firstSnapTime = 0;
            cooldownUntil = now + COOLDOWN_MS;
            triggerVisualPulse('Resume');
            openResume();
            return;
          }
          if (delta < DOUBLE_SNAP_MIN_MS) {
            // Ignore echo/bounce within 180ms
            return;
          }
        }

        // First snap: wait up to DOUBLE_SNAP_MAX_MS for an optional second snap
        firstSnapTime = now;
        if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
        pendingTimerRef.current = setTimeout(() => {
          firstSnapTime = 0;
          cooldownUntil = performance.now() + COOLDOWN_MS;
          triggerVisualPulse('Next');
          scrollToNextSection();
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
          // Adapt ambient baseline slowly when idle
          bgHigh = bgHigh * 0.92 + highAvg * 0.08;

          if (isCrispSpike && now >= cooldownUntil) {
            spikeActive = true;
            spikeRejected = false;
            spikeStart = now;
          }
        } else {
          const elapsed = now - spikeStart;

          if (elapsed > MAX_SPIKE_DURATION_MS && highAvg > 0.1) {
            // Sustained sound (speech, music, door/desk noise) -> reject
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
  }, [openResume, scrollToNextSection, stopListening, triggerVisualPulse]);

  useEffect(() => {
    return () => {
      stopListening();
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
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
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2.5">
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

      {/* Minimal Floating Pill Toggle */}
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isEnabled}
        title={
          isEnabled
            ? 'Snap Mode ON — 1 snap: next section · 2 snaps: open resume'
            : 'Enable acoustic Snap Mode navigation'
        }
        className={`group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#121216]/90 backdrop-blur-xl border transition-all duration-300 cursor-pointer shadow-[0_10px_32px_rgba(0,0,0,0.55)] ${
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

        {/* Pulsing gold indicator dot on snap detection / active listening */}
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

        {statusLabel && (
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#D4AF37] pl-0.5">
            {statusLabel}
          </span>
        )}
      </button>
    </div>
  );
}
