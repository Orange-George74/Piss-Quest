// Sound effect config for piss stream
// This will be used by the audio system to generate the sound
export const pissSound = {
  frequency: 800,
  attack: 0.01,
  release: 0.5,
  type: 'noise',
  volume: 0.3,
  pan: 0,
  detune: 1200,
  filterFreq: 500
};

// Helper function to create the sound with Web Audio API
export function createPissSound(audioContext) {
  // Create noise buffer
  const bufferSize = audioContext.sampleRate * 2;
  const noiseBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  
  // Fill buffer with noise
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }
  
  // Create and configure noise source
  const noiseSource = audioContext.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  noiseSource.loop = true;
  
  // Create filter for softer noise
  const filter = audioContext.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = pissSound.filterFreq;
  filter.Q.value = 1;
  
  // Create gain node for envelope
  const gainNode = audioContext.createGain();
  gainNode.gain.value = 0;
  
  // Connect nodes
  noiseSource.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  // Create envelope
  const now = audioContext.currentTime;
  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(pissSound.volume, now + pissSound.attack);
  
  // Start noise source
  noiseSource.start();
  
  return {
    play: () => {
      const now = audioContext.currentTime;
      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(pissSound.volume, now + pissSound.attack);
    },
    stop: () => {
      const now = audioContext.currentTime;
      gainNode.gain.cancelScheduledValues(now);
      gainNode.gain.setValueAtTime(gainNode.gain.value, now);
      gainNode.gain.linearRampToValueAtTime(0, now + pissSound.release);
    },
    setFrequency: (value) => {
      filter.frequency.value = value;
    },
    setVolume: (value) => {
      gainNode.gain.setValueAtTime(value, audioContext.currentTime);
    },
    cleanup: () => {
      noiseSource.stop();
      noiseSource.disconnect();
      filter.disconnect();
      gainNode.disconnect();
    }
  };
}
