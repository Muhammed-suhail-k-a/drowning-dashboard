// ============================================================
// utils/alertSound.js
// Generates an emergency beep using the Web Audio API.
// No audio files needed — all synthesized in the browser.
// ============================================================

let audioCtx = null;

const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
};

/**
 * Plays a two-tone emergency alert sound.
 * Call this whenever a new danger case is detected.
 */
export const playDangerAlert = () => {
  try {
    const ctx = getAudioContext();

    // Resume if suspended (browser autoplay policy)
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const playTone = (frequency, startTime, duration, volume = 0.4) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, startTime);

      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.02);
      gainNode.gain.linearRampToValueAtTime(0, startTime + duration);

      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };

    const now = ctx.currentTime;
    // Alternating high-low emergency pattern
    playTone(880, now, 0.15);
    playTone(660, now + 0.2, 0.15);
    playTone(880, now + 0.4, 0.15);
    playTone(660, now + 0.6, 0.15);
  } catch (err) {
    console.warn("Audio alert failed:", err);
  }
};
