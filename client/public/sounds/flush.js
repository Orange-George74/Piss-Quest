// Sound effect config for toilet flush
export const flushSound = {
  startFreq: 800,
  endFreq: 100,
  duration: 1.5,
  volume: 0.6,
  fadeIn: 0.1,
  fadeOut: 0.8
};

// Helper function to create the flush sound with Web Audio API
export function createFlushSound(audioContext) {
  // Create noise buffer 
  const bufferSize = audioContext.sampleRate * 2;
  const noiseBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  
  // Fill buffer with noise
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }
  
  // Create noise source
  const noiseSource = audioContext.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  noiseSource.loop = true;
  
  // Create filter for tone shaping
  const filter = audioContext.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = flushSound.startFreq;
  filter.Q.value = 1.5;
  
  // Create gain node for volume envelope
  const gainNode = audioContext.createGain();
  gainNode.gain.value = 0;
  
  // Connect nodes
  noiseSource.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  return {
    play: () => {
      // Start sound
      const now = audioContext.currentTime;
      noiseSource.start();
      
      // Set up frequency sweep
      filter.frequency.setValueAtTime(flushSound.startFreq, now);
      filter.frequency.exponentialRampToValueAtTime(flushSound.endFreq, now + flushSound.duration);
      
      // Set up volume envelope
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(flushSound.volume, now + flushSound.fadeIn);
      gainNode.gain.setValueAtTime(flushSound.volume, now + flushSound.duration - flushSound.fadeOut);
      gainNode.gain.linearRampToValueAtTime(0, now + flushSound.duration);
      
      // Stop source after duration
      noiseSource.stop(now + flushSound.duration + 0.1);
    },
    cleanup: () => {
      try {
        noiseSource.stop();
      } catch (e) {
        // Source might have already stopped
      }
      noiseSource.disconnect();
      filter.disconnect();
      gainNode.disconnect();
    }
  };
}
