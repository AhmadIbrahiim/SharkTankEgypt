const cues = {
  ready: [440, 587],
  correct: [523, 659],
  missed: [330, 247],
  timeout: [392, 262, 196],
  finish: [392, 523, 659],
  perfect: [392, 523, 659, 784],
};

export function gameAudio(button: HTMLButtonElement) {
  const key = 'shark-sound';
  let enabled = false;
  let context: AudioContext | undefined;
  let output: GainNode | undefined;
  try { enabled = localStorage.getItem(key) === 'on'; } catch {}
  button.hidden = !window.AudioContext;
  const showSetting = () => button.setAttribute('aria-pressed', String(enabled));
  showSetting();

  function unlock() {
    if (!enabled || button.hidden) return;
    try {
      if (!context || context.state === 'closed') {
        context = new AudioContext();
        output = context.createGain();
        output.gain.value = .16;
        output.connect(context.destination);
      }
      if (context.state !== 'running') void context.resume().catch(() => {});
    } catch {
      button.hidden = true;
    }
  }

  async function play(cue: keyof typeof cues) {
    if (!enabled || document.hidden || !context || !output) return;
    try {
      if (context.state !== 'running') await context.resume();
    } catch { return; }
    if (!enabled || document.hidden || context.state !== 'running') return;
    const now = context.currentTime + .01;
    for (const [i, frequency] of cues[cue].entries()) {
      const note = context.createOscillator();
      const envelope = context.createGain();
      const start = now + i * .085;
      note.frequency.value = frequency;
      envelope.gain.setValueAtTime(.001, start);
      envelope.gain.exponentialRampToValueAtTime(.8, start + .016);
      envelope.gain.exponentialRampToValueAtTime(.001, start + .15);
      note.connect(envelope).connect(output);
      note.start(start);
      note.stop(start + .15);
      note.onended = () => { note.disconnect(); envelope.disconnect(); };
    }
  }

  button.onclick = () => {
    enabled = !enabled;
    showSetting();
    try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch {}
    if (output && context) output.gain.setValueAtTime(enabled ? .16 : 0, context.currentTime);
    if (enabled) {
      unlock();
      void play('ready');
    }
  };
  return {unlock, play};
}
