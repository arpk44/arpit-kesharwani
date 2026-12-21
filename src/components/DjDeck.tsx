import { useEffect, useRef, useState } from 'react';
import { Disc3, Pause, Play, Volume2 } from 'lucide-react';
import { PROFILE } from '../data/profile';

/**
 * Real interactive Web Audio API mini-house deck (zero copyright issues, no external files).
 * Plays a warm 4-on-the-floor kick + soft offbeat hat + mellow Rhodes-style chord groove.
 */
export function DjDeck() {
  const [playing, setPlaying] = useState(false);
  const [bpm, setBpm] = useState<124 | 128>(124);
  const [step, setStep] = useState(0);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const playKick = (ctx: AudioContext, t: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    gain.gain.setValueAtTime(0.32, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.23);
  };

  const playHat = (ctx: AudioContext, t: number) => {
    const bufferSize = Math.floor(ctx.sampleRate * 0.045);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 6500;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.055, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(t);
  };

  const playChord = (ctx: AudioContext, t: number, freqs: number[]) => {
    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      filter.type = 'lowpass';
      filter.frequency.value = 1100;
      gain.gain.setValueAtTime(0.04, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  };

  useEffect(() => {
    if (!playing) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    // Eighth-note step interval
    const stepMs = (60 / bpm / 2) * 1000;
    const chords = [
      [220, 261.63, 329.63, 392],   // Am7
      [174.61, 220, 261.63, 329.63], // Fmaj7
      [196, 246.94, 293.66, 392],   // G6
      [164.81, 196, 246.94, 329.63], // Em7
    ];

    const tick = () => {
      const s = stepRef.current % 8;
      const now = ctx.currentTime;
      if (s % 2 === 0) playKick(ctx, now);
      if (s % 2 === 1) playHat(ctx, now);
      if (s === 0) {
        const chordIdx = Math.floor(stepRef.current / 8) % chords.length;
        playChord(ctx, now, chords[chordIdx]);
      }
      setStep(s);
      stepRef.current += 1;
    };

    tick();
    timerRef.current = window.setInterval(tick, stepMs);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [playing, bpm]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      ctxRef.current?.close();
    };
  }, []);

  return (
    <div className="life-card life-music">
      <div className="music-top">
        <button
          type="button"
          className={`vinyl-disc ${playing ? 'is-spinning' : ''}`}
          onClick={() => setPlaying((p) => !p)}
          title={playing ? 'Pause house loop' : 'Play house loop'}
          aria-label={playing ? 'Pause DJ house loop' : 'Play DJ house loop'}
        >
          <div className="vinyl-center">
            {playing ? <Pause size={10} /> : <Play size={10} />}
          </div>
        </button>

        <div className="music-head">
          <span className="life-kicker mono">
            <Disc3 size={12} /> LEARNING TO DJ · {playing ? 'PLAYING' : 'CLICK DECK'}
          </span>
          <h3 className="life-card-title">On heavy rotation</h3>
        </div>

        <button
          type="button"
          className="bpm-btn mono"
          onClick={() => setBpm((b) => (b === 124 ? 128 : 124))}
          title="Toggle tempo"
        >
          {bpm} BPM
        </button>
      </div>

      {/* Live beat equalizer bar */}
      <div className="eq-bar" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className={`eq-step ${playing && step === i ? 'is-hit' : ''} ${
              i % 2 === 0 ? 'is-kick' : ''
            }`}
          />
        ))}
        <span className="eq-hint mono">
          <Volume2 size={11} /> {playing ? 'Tap vinyl to pause' : 'Tap vinyl to spin a beat'}
        </span>
      </div>

      <div className="artist-row">
        {PROFILE.favoriteArtists.map((artist) => (
          <span key={artist} className="artist-pill">
            {artist}
          </span>
        ))}
      </div>

      <p className="life-card-note">
        Concerts, late-night rave sets, and learning transitions behind the decks — mixing pop
        hooks with warm house energy.
      </p>
    </div>
  );
}
