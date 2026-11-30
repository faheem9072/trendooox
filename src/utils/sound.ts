// Royal Electronic Blue Web Audio API Sound Synthesizer
let audioCtx: AudioContext | null = null;
let soundEnabled = true;
let fanMotorOsc: OscillatorNode | null = null;
let fanMotorGain: GainNode | null = null;

export const initAudio = () => {
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
};

export const setSoundEnabled = (enabled: boolean) => {
  soundEnabled = enabled;
  if (!enabled) stopFanMotorSound();
  if (typeof window !== 'undefined') {
    localStorage.setItem('ekore_sound_enabled', enabled ? '1' : '0');
  }
};

export const isSoundEnabled = (): boolean => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('ekore_sound_enabled');
    if (stored !== null) return stored === '1';
  }
  return soundEnabled;
};

// Royal Electronic tactile click
export const playClick = () => {
  if (!isSoundEnabled()) return;
  try {
    initAudio();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(950, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(320, audioCtx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.04);
  } catch {
    // ignore
  }
};

// Holographic projection beam activate sound
export const playHoloBeam = () => {
  if (!isSoundEnabled()) return;
  try {
    initAudio();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(260, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  } catch {
    // ignore
  }
};

// Fan motor turbine audio synthesis (proportional to RPM)
export const updateFanMotorSound = (rpm: number) => {
  if (!isSoundEnabled() || rpm <= 0) {
    stopFanMotorSound();
    return;
  }
  try {
    initAudio();
    if (!audioCtx) return;

    if (!fanMotorOsc) {
      fanMotorOsc = audioCtx.createOscillator();
      fanMotorGain = audioCtx.createGain();

      fanMotorOsc.type = 'sine';
      fanMotorOsc.frequency.setValueAtTime(60 + (rpm / 1200) * 140, audioCtx.currentTime);
      fanMotorGain.gain.setValueAtTime(0.025, audioCtx.currentTime);

      fanMotorOsc.connect(fanMotorGain);
      fanMotorGain.connect(audioCtx.destination);
      fanMotorOsc.start();
    } else if (fanMotorGain) {
      const targetFreq = 50 + (rpm / 1200) * 160;
      fanMotorOsc.frequency.setTargetAtTime(targetFreq, audioCtx.currentTime, 0.1);
      fanMotorGain.gain.setTargetAtTime(0.025, audioCtx.currentTime, 0.1);
    }
  } catch {
    // ignore
  }
};

export const stopFanMotorSound = () => {
  if (fanMotorOsc) {
    try {
      fanMotorOsc.stop();
      fanMotorOsc.disconnect();
    } catch {
      // ignore
    }
    fanMotorOsc = null;
    fanMotorGain = null;
  }
};

// Royal Chime on purchase / action
export const playChime = () => {
  if (!isSoundEnabled()) return;
  try {
    initAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    [587.33, 739.99, 880.00, 1174.66].forEach((freq, i) => {
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);

      gain.gain.setValueAtTime(0.04, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.4);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.4);
    });
  } catch {
    // ignore
  }
};

export const playSwell = () => {
  playHoloBeam();
};
