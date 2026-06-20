// Procedural Web Audio API Background Ambient Soundscape Engine
// Generates persistent, dark, elegant, and mysterious Japanese background audio without external asset files.
// Handles browser autoplay restrictions smoothly.

export class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  
  // Wind generator nodes
  private windSource: AudioBufferSourceNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private windLfo: OscillatorNode | null = null;
  
  // Drone generator nodes
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private droneGain: GainNode | null = null;
  private droneLfo: OscillatorNode | null = null;
  
  // State variables
  private isPlaying = false;
  private isMuted = false;
  private activeCharId = 'yuki';
  private chimeTimerId: any = null;

  // Pentatonic scales for atmospheric plucks
  // Hirajoshi: A, B, C, E, F - dark, melancholic, mysterious, matches Japanese themes
  private hirajoshiLow = [110, 123.47, 130.81, 164.81, 174.61];
  private hirajoshiMid = [220, 246.94, 261.63, 329.63, 349.23];
  private hirajoshiHigh = [440, 493.88, 523.25, 659.25, 698.46];
  private hirajoshiUltra = [880, 987.77, 1046.50, 1318.51, 1396.91];

  constructor() {
    // Lazy initialization of Web Audio context on first user interaction
  }

  private initAudio() {
    if (this.ctx) return;

    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) {
        console.warn('Web Audio API not supported in this browser.');
        return;
      }
      this.ctx = new AudioCtxClass();
      
      // Create master gain
      this.masterGain = this.ctx.createGain();
      // Balanced atmospheric background volume
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.5, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      
      this.startChimeGenerator();
    } catch (e) {
      console.error('Failed to initialize ambient soundscape AudioContext:', e);
    }
  }

  private setupWindModule() {
    if (!this.ctx || !this.masterGain) return;

    // 1. Generate programmatic White Noise buffer for wind
    const bufferSize = 4 * this.ctx.sampleRate; // 4 seconds of noise
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const outputChannel = noiseBuffer.getChannelData(0);
    
    // Smooth white noise generator
    for (let i = 0; i < bufferSize; i++) {
      outputChannel[i] = Math.random() * 2 - 1;
    }
    
    this.windSource = this.ctx.createBufferSource();
    this.windSource.buffer = noiseBuffer;
    this.windSource.loop = true;
    
    // 2. High-resonance Bandpass filter for whispering wind effect
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.Q.value = 4.0; // Sharpness gives a nice atmospheric whistle
    this.windFilter.frequency.value = 240; // Base frequency
    
    // 3. Gentle automatic sweeping with LFO (Low-Frequency Oscillator) to mimic gusts
    this.windLfo = this.ctx.createOscillator();
    this.windLfo.frequency.setValueAtTime(0.06, this.ctx.currentTime); // very slow: 1 cycle every 16 seconds
    
    const windLfoGain = this.ctx.createGain();
    windLfoGain.gain.setValueAtTime(110, this.ctx.currentTime); // sweep 110Hz above/below base
    
    // 4. Wind Gain node
    this.windGain = this.ctx.createGain();
    this.windGain.gain.setValueAtTime(0.08, this.ctx.currentTime); // elegantly audible whisper
    
    // Connect modulators
    this.windLfo.connect(windLfoGain);
    windLfoGain.connect(this.windFilter.frequency);
    
    // Connect audio signal chain
    this.windSource.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.masterGain);
    
    // Start nodes
    this.windLfo.start();
    this.windSource.start();
  }

  private setupDroneModule() {
    if (!this.ctx || !this.masterGain) return;

    // Two detuned oscillators create a luxurious rich chorused pulse (Traditional Zen Temple humming)
    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc1.type = 'triangle'; // Warm, hollow woodwind harmonics
    this.droneOsc1.frequency.setValueAtTime(55, this.ctx.currentTime); // Perfect A1 grounding note

    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc2.type = 'sawtooth'; // Rich but strictly low-passed to sound deep & organic
    this.droneOsc2.frequency.setValueAtTime(55.25, this.ctx.currentTime); // 0.25Hz detuning for slow beat frequency pulse
    
    this.droneFilter = this.ctx.createBiquadFilter();
    this.droneFilter.type = 'lowpass';
    this.droneFilter.frequency.setValueAtTime(115, this.ctx.currentTime); // filter out buzzing high frequencies
    this.droneFilter.Q.value = 1.5;
    
    // Swelling volume modulator for organic breathing cycle
    this.droneLfo = this.ctx.createOscillator();
    this.droneLfo.frequency.setValueAtTime(0.08, this.ctx.currentTime); // 1 swell every 12 seconds
    
    const droneLfoGain = this.ctx.createGain();
    droneLfoGain.gain.setValueAtTime(0.05, this.ctx.currentTime); // swell magnitude

    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.18, this.ctx.currentTime); // audible base humble volume
    
    // Connect swelling modulator
    this.droneLfo.connect(droneLfoGain);
    droneLfoGain.connect(this.droneGain.gain);
    
    // Connect audio signal chain
    this.droneOsc1.connect(this.droneFilter);
    this.droneOsc2.connect(this.droneFilter);
    this.droneFilter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);
    
    // Start nodes
    this.droneLfo.start();
    this.droneOsc1.start();
    this.droneOsc2.start();
  }

  private startChimeGenerator() {
    const playNextChime = () => {
      if (!this.isPlaying || this.isMuted) return;
      
      // Random interval between 5 and 10 seconds for magical ambient distribution
      const delay = 5000 + Math.random() * 5000;
      this.chimeTimerId = setTimeout(() => {
        this.triggerJapaneseZenchime();
        playNextChime();
      }, delay);
    };
    
    playNextChime();
  }

  // Generates beautifully modeled sounds: Japanese glass chimes, water droplets, or ancient koto plucks
  private triggerJapaneseZenchime() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const now = this.ctx.currentTime;
    
    // Choose tone based on active character
    if (this.activeCharId === 'yuki') {
      // Yuki (Shadow Illusionist) -> Melancholic mid/high Koto pluck
      const notes = [...this.hirajoshiMid, ...this.hirajoshiHigh];
      const frequency = notes[Math.floor(Math.random() * notes.length)];
      
      this.synthesizePluck(frequency, {
        type: 'sine',
        attack: 0.015,
        decay: 1.8,
        gainVal: 0.22,
        modPower: 0.3,
        glideTo: frequency * 0.98
      });
    } else if (this.activeCharId === 'shirogane') {
      // Shirogane (Frost Ronin) -> Cold sparkling metallic crystalline ice-chime (higher scale)
      const notes = [...this.hirajoshiHigh, ...this.hirajoshiUltra];
      const frequency = notes[Math.floor(Math.random() * notes.length)];
      
      this.synthesizePluck(frequency, {
        type: 'triangle',
        attack: 0.005,
        decay: 2.2,
        gainVal: 0.20,
        modPower: 0.65, // slightly more ringing bell metal
        glideTo: frequency
      });
    } else if (this.activeCharId === 'akuma') {
      // Akuma (Flame Demon) -> Heavy low frequency wooden temple gong / stone block mallet strike
      const notes = [...this.hirajoshiLow, ...this.hirajoshiMid];
      const frequency = notes[Math.floor(Math.random() * notes.length)] * 0.5; // pitch shifted down!
      
      this.synthesizePluck(frequency, {
        type: 'sine',
        attack: 0.03,
        decay: 3.0,
        gainVal: 0.25,
        modPower: 0.1,
        glideTo: frequency * 0.93 // falling pitch sweep mimics heavy strikes
      });
    } else if (this.activeCharId === 'yomi') {
      // Yomi (Ancient Necromancer) -> Subterranean water drop falling into a dynamic silent cave
      const notes = [...this.hirajoshiHigh, ...this.hirajoshiUltra];
      const frequency = notes[Math.floor(Math.random() * notes.length)];
      
      // Water droplet: very fast rapid curve upward
      this.synthesizePluck(frequency, {
        type: 'sine',
        attack: 0.002,
        decay: 0.45,
        gainVal: 0.18,
        modPower: 0.9,
        glideTo: frequency * 1.45 // Sweeps upward rapidly, sounding like a perfect liquid drop (Tsukubai ripple)
      });
    }
  }

  private synthesizePluck(freq: number, opts: {
    type: 'sine' | 'triangle' | 'sawtooth' | 'square',
    attack: number,
    decay: number,
    gainVal: number,
    modPower: number,
    glideTo: number
  }) {
    if (!this.ctx || !this.masterGain) return;
    
    const now = this.ctx.currentTime;
    
    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const pluckGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    
    osc.type = opts.type;
    osc.frequency.setValueAtTime(freq, now);
    
    if (opts.glideTo !== freq) {
      // Sweeping / dynamic pitch modulation
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(opts.glideTo, now + opts.decay * 0.4);
    }
    
    // Sub-harmonic adds weight to Koto string vibration
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq * 0.5, now);
    if (opts.glideTo !== freq) {
      subOsc.frequency.exponentialRampToValueAtTime(opts.glideTo * 0.5, now + opts.decay * 0.4);
    }
    
    // Lowpass filter makes sure it is smooth and organic
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 2.2, now);
    
    // Gain envelope
    pluckGain.gain.setValueAtTime(0, now);
    pluckGain.gain.linearRampToValueAtTime(opts.gainVal, now + opts.attack);
    pluckGain.gain.exponentialRampToValueAtTime(0.0001, now + opts.decay);
    
    // Node connections
    osc.connect(filter);
    
    // Detuned sub-harmonic adds a rich string vibration resonance
    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(opts.gainVal * 0.4, now);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + opts.decay * 0.6);
    subOsc.connect(subGain);
    subGain.connect(filter);
    
    filter.connect(pluckGain);
    pluckGain.connect(this.masterGain);
    
    // Start & Destroy efficiently
    osc.start(now);
    subOsc.start(now);
    
    osc.stop(now + opts.decay + 0.1);
    subOsc.stop(now + opts.decay + 0.1);
  }

  // Transitions the ambient soundscape parameters dynamic when a new character is selected
  public setCharacterTheme(charId: string) {
    this.activeCharId = charId;
    
    if (!this.ctx) return;
    
    const now = this.ctx.currentTime;
    
    // Morph parameters dynamically over a beautiful 1-second transition!
    if (charId === 'yuki') {
      // Yuki -> Whispering quiet wind, stable meditative drone
      if (this.windFilter) {
        this.windFilter.frequency.setValueAtTime(this.windFilter.frequency.value, now);
        this.windFilter.frequency.exponentialRampToValueAtTime(240, now + 1.2);
        this.windFilter.Q.setValueAtTime(this.windFilter.Q.value, now);
        this.windFilter.Q.exponentialRampToValueAtTime(4.0, now + 1.2);
      }
      if (this.windGain) {
        this.windGain.gain.setValueAtTime(this.windGain.gain.value, now);
        this.windGain.gain.linearRampToValueAtTime(0.08, now + 1.2);
      }
      
      if (this.droneOsc1) {
        this.droneOsc1.frequency.setValueAtTime(this.droneOsc1.frequency.value, now);
        this.droneOsc1.frequency.exponentialRampToValueAtTime(55, now + 1.2); // A1 hum
      }
      if (this.droneOsc2) {
        this.droneOsc2.frequency.setValueAtTime(this.droneOsc2.frequency.value, now);
        this.droneOsc2.frequency.exponentialRampToValueAtTime(55.25, now + 1.2);
      }
      if (this.droneFilter) {
        this.droneFilter.frequency.setValueAtTime(this.droneFilter.frequency.value, now);
        this.droneFilter.frequency.exponentialRampToValueAtTime(115, now + 1.2);
      }
      if (this.droneGain) {
        this.droneGain.gain.setValueAtTime(this.droneGain.gain.value, now);
        this.droneGain.gain.linearRampToValueAtTime(0.18, now + 1.2);
      }
    } 
    else if (charId === 'shirogane') {
      // Shirogane -> High whistling icy mountain peak winds, freezing thin high-filtered drone
      if (this.windFilter) {
        this.windFilter.frequency.setValueAtTime(this.windFilter.frequency.value, now);
        this.windFilter.frequency.exponentialRampToValueAtTime(450, now + 1.2); // Whistlier, colder
        this.windFilter.Q.setValueAtTime(this.windFilter.Q.value, now);
        this.windFilter.Q.exponentialRampToValueAtTime(6.0, now + 1.2); // Sharp wind sound
      }
      if (this.windGain) {
        this.windGain.gain.setValueAtTime(this.windGain.gain.value, now);
        this.windGain.gain.linearRampToValueAtTime(0.10, now + 1.2);
      }
      
      if (this.droneOsc1) {
        this.droneOsc1.frequency.setValueAtTime(this.droneOsc1.frequency.value, now);
        this.droneOsc1.frequency.exponentialRampToValueAtTime(82.41, now + 1.2); // E2 cold pitch
      }
      if (this.droneOsc2) {
        this.droneOsc2.frequency.setValueAtTime(this.droneOsc2.frequency.value, now);
        this.droneOsc2.frequency.exponentialRampToValueAtTime(82.65, now + 1.2);
      }
      if (this.droneFilter) {
        this.droneFilter.frequency.setValueAtTime(this.droneFilter.frequency.value, now);
        this.droneFilter.frequency.exponentialRampToValueAtTime(250, now + 1.2); // brighter, icy
      }
      if (this.droneGain) {
        this.droneGain.gain.setValueAtTime(this.droneGain.gain.value, now);
        this.droneGain.gain.linearRampToValueAtTime(0.12, now + 1.2); // quieter drone
      }
    } 
    else if (charId === 'akuma') {
      // Akuma -> Heavy hot burning low wind, rumble subterranean demonic bass drone
      if (this.windFilter) {
        this.windFilter.frequency.setValueAtTime(this.windFilter.frequency.value, now);
        this.windFilter.frequency.exponentialRampToValueAtTime(120, now + 1.2); // low breathy rumble
        this.windFilter.Q.setValueAtTime(this.windFilter.Q.value, now);
        this.windFilter.Q.exponentialRampToValueAtTime(2.0, now + 1.2); // less whistle, more deep breath
      }
      if (this.windGain) {
        this.windGain.gain.setValueAtTime(this.windGain.gain.value, now);
        this.windGain.gain.linearRampToValueAtTime(0.12, now + 1.2);
      }
      
      if (this.droneOsc1) {
        this.droneOsc1.frequency.setValueAtTime(this.droneOsc1.frequency.value, now);
        this.droneOsc1.frequency.exponentialRampToValueAtTime(41.20, now + 1.2); // E1 heavy hum
      }
      if (this.droneOsc2) {
        this.droneOsc2.frequency.setValueAtTime(this.droneOsc2.frequency.value, now);
        this.droneOsc2.frequency.exponentialRampToValueAtTime(41.45, now + 1.2);
      }
      if (this.droneFilter) {
        this.droneFilter.frequency.setValueAtTime(this.droneFilter.frequency.value, now);
        this.droneFilter.frequency.exponentialRampToValueAtTime(85, now + 1.2); // intensely dark lowpass
      }
      if (this.droneGain) {
        this.droneGain.gain.setValueAtTime(this.droneGain.gain.value, now);
        this.droneGain.gain.linearRampToValueAtTime(0.24, now + 1.2); // heavier presence
      }
    } 
    else if (charId === 'yomi') {
      // Yomi -> Eerie shifting high-low cave air drafts, slow pulsing mystic dark drone
      if (this.windFilter) {
        this.windFilter.frequency.setValueAtTime(this.windFilter.frequency.value, now);
        this.windFilter.frequency.exponentialRampToValueAtTime(180, now + 1.2);
        this.windFilter.Q.setValueAtTime(this.windFilter.Q.value, now);
        this.windFilter.Q.exponentialRampToValueAtTime(3.5, now + 1.2);
      }
      if (this.windGain) {
        this.windGain.gain.setValueAtTime(this.windGain.gain.value, now);
        this.windGain.gain.linearRampToValueAtTime(0.07, now + 1.2);
      }
      
      if (this.droneOsc1) {
        this.droneOsc1.frequency.setValueAtTime(this.droneOsc1.frequency.value, now);
        this.droneOsc1.frequency.exponentialRampToValueAtTime(73.42, now + 1.2); // D2 hollow space
      }
      if (this.droneOsc2) {
        this.droneOsc2.frequency.setValueAtTime(this.droneOsc2.frequency.value, now);
        this.droneOsc2.frequency.exponentialRampToValueAtTime(73.67, now + 1.2);
      }
      if (this.droneFilter) {
        this.droneFilter.frequency.setValueAtTime(this.droneFilter.frequency.value, now);
        this.droneFilter.frequency.exponentialRampToValueAtTime(130, now + 1.2);
      }
      if (this.droneGain) {
        this.droneGain.gain.setValueAtTime(this.droneGain.gain.value, now);
        this.droneGain.gain.linearRampToValueAtTime(0.20, now + 1.2);
      }
    }

    // Force one instant chime immediately upon choosing character to build rich engagement!
    setTimeout(() => {
      this.triggerJapaneseZenchime();
    }, 150);
  }

  // Starts compiling and generating audio sounds
  public start() {
    this.isPlaying = true;
    this.initAudio();
    
    // Resume context if suspended (Browser autoplay security policy)
    if (this.ctx) {
      if (this.ctx.state === 'suspended' || (this.ctx.state as string) === 'interrupted') {
        this.ctx.resume().catch(err => console.warn('Could not resume AudioContext:', err));
      }
    }
  }

  // Mutes or unmutes the audio stream with smooth volume fades (eliminates pops or clicks)
  public setMute(muted: boolean) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;

    const targetVal = muted ? 0 : 0.5;
    const now = this.ctx.currentTime;
    // Smooth transition over 400ms to maintain elegant luxury experience
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(targetVal, now + 0.4);
  }

  // Full stop to clean running thread operations
  public stop() {
    this.isPlaying = false;
    
    if (this.chimeTimerId) {
      clearTimeout(this.chimeTimerId);
      this.chimeTimerId = null;
    }

    try {
      // Stop and release oscillator sources
      if (this.windSource) { this.windSource.stop(); this.windSource.disconnect(); }
      if (this.windLfo) { this.windLfo.stop(); this.windLfo.disconnect(); }
      if (this.droneOsc1) { this.droneOsc1.stop(); this.droneOsc1.disconnect(); }
      if (this.droneOsc2) { this.droneOsc2.stop(); this.droneOsc2.disconnect(); }
      if (this.droneLfo) { this.droneLfo.stop(); this.droneLfo.disconnect(); }
      
      if (this.ctx) {
        this.ctx.close();
        this.ctx = null;
      }
    } catch (e) {
      // Ignore cleanup failures
    }
  }
}

// Global Singleton Instance
export const soundscape = new AmbientSoundscape();
