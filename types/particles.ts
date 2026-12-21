export interface Particle {
  startX: number;
  startY: number;
  r: number;
  alpha: number;
  alphaDir: number;
  speed: number;
  orbitRx: number;
  orbitRz: number;
  orbitTilt: number;
  orbitPhase: number;
  orbitSpeed: number;
  targetNodeIdx: number;
  targetNx: number;
  targetNy: number;
  targetX: number;
  targetY: number;
}

export interface ParticleConfig {
  count: number;
  mobileCount: number;
  twinkleSpeed: number;
  fov: number;
  iconSampleSize: number;
}

export interface ParticleFrame {
  x: number;
  y: number;
  r: number;
  a: number;
  isForeground: boolean;
}

export interface DissolvedParticle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  orbitRx: number;
  orbitRz: number;
  orbitTilt: number;
  orbitPhase: number;
  orbitSpeed: number;
}

export interface ParticleBridgeState {
  particles: DissolvedParticle[];
  isActive: boolean;
  transitionProgress: number;
}
