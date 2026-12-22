export interface HaloParticle {
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
  r: number;
  alpha: number;
  phase: number;
}

export interface SprayDot {
  angle: number;
  dist: number;
  spreadY: number;
  r: number;
  alpha: number;
}
export function hash(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function createHaloParticles(count: number, w: number, h: number): HaloParticle[] {
  const maxDist = w < 1024 ? 145 : 230;
  return Array.from({ length: count }, (_, i) => {
    const angle = hash(i * 3.1) * Math.PI * 2;
    const dist = Math.pow(hash(i * 7.3), 0.72) * maxDist;
    return {
      startX: hash(i * 11.7) * w,
      startY: hash(i * 17.9) * h,
      offsetX: Math.cos(angle) * dist,
      offsetY: Math.sin(angle) * dist * 0.52,
      r: hash(i * 23.1) * 1.15 + 0.35,
      alpha: hash(i * 29.3) * 0.65 + 0.25,
      phase: hash(i * 31.7) * Math.PI * 2,
    };
  });
}

export function createSprayDots(count: number): SprayDot[] {
  return Array.from({ length: count }, (_, i) => {
    const spread = (hash(i * 5.7) - 0.5) * 1.05;
    const dist = Math.pow(hash(i * 9.3), 0.55);
    return {
      angle: spread,
      dist,
      spreadY: 0.75 + hash(i * 15.3) * 0.45,
      r: hash(i * 13.1) * 1.05 + 0.4,
      alpha: 0.25 + (1 - dist) * 0.7,
    };
  });
}

export function drawHeroHalo(
  ctx: CanvasRenderingContext2D,
  halo: HaloParticle[],
  cx: number,
  cy: number,
  mountEase: number,
  heroAlpha: number
) {
  if (heroAlpha <= 0.01) return;
  for (const p of halo) {
    p.phase += 0.016;
    const px = p.startX + (cx + p.offsetX - p.startX) * mountEase;
    const py = p.startY + (cy + p.offsetY - p.startY) * mountEase;
    const twinkle = 0.65 + 0.35 * Math.sin(p.phase);

    ctx.beginPath();
    ctx.arc(px, py, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${(p.alpha * twinkle * heroAlpha).toFixed(3)})`;
    ctx.fill();
  }
}

export function drawSpine(
  ctx: CanvasRenderingContext2D,
  spineX: number,
  startY: number,
  endY: number,
  activeHeadY: number,
  smoothScrollY: number
) {
  for (let y = startY; y < endY; y += 2) {
    const isDrawn = y <= activeHeadY;
    if (!isDrawn && Math.floor(y) % 4 !== 0) continue;

    const seed = Math.round((y + smoothScrollY) * 0.45);
    const jitterX = (hash(seed) - 0.5) * (isDrawn ? 2.6 : 1.5);
    const size = isDrawn ? hash(seed + 19) * 0.75 + 0.95 : 0.9;
    const distFromHead = Math.abs(y - activeHeadY);
    const nearHead = distFromHead < 95 ? 1 - distFromHead / 95 : 0;

    let alpha = isDrawn ? 0.62 + hash(seed + 7) * 0.25 : 0.16;
    alpha += nearHead * (isDrawn ? 0.35 : 0.22);
    if (isDrawn && hash(seed + 41) < 0.14) alpha *= 0.45;

    ctx.fillStyle = `rgba(255,255,255,${Math.min(1, alpha).toFixed(3)})`;
    ctx.fillRect(spineX + jitterX, y, size, size);
  }
}

export function drawStarFlare(ctx: CanvasRenderingContext2D, x: number, y: number) {
  const flare = ctx.createRadialGradient(x, y, 0, x, y, 22);
  flare.addColorStop(0, "rgba(255,255,255,1)");
  flare.addColorStop(0.22, "rgba(255,255,255,0.55)");
  flare.addColorStop(0.55, "rgba(255,255,255,0.12)");
  flare.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = flare;
  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillRect(x - 7, y - 0.5, 14, 1);
  ctx.fillRect(x - 0.5, y - 7, 1, 14);
}

export function drawBranchNode(
  ctx: CanvasRenderingContext2D,
  el: HTMLElement,
  idx: number,
  spineX: number,
  activeHeadY: number,
  h: number,
  isDesktop: boolean,
  isTablet: boolean,
  sprayDots: SprayDot[]
) {
  const rect = el.getBoundingClientRect();
  const branchY = rect.top + 18;
  const reveal = Math.max(0, Math.min(1, (activeHeadY - (branchY - 140)) / 140));

  const textProgress = Math.max(0, Math.min(1, (reveal - 0.52) / 0.42));
  const textEase = 1 - Math.pow(1 - textProgress, 3);
  el.style.opacity = textEase.toFixed(3);
  el.style.transform = `translateY(${((1 - textEase) * 14).toFixed(1)}px)`;

  if (rect.top > h + 180 || rect.bottom < -180 || reveal <= 0.01) return;

  const dir = isDesktop ? (idx % 2 === 0 ? -1 : 1) : 1;
  const branchLen = isDesktop ? 68 : isTablet ? 48 : 34;
  const curveDrop = isDesktop ? 48 : 38;

  const branchProgress = Math.max(0, Math.min(1, reveal / 0.45));
  const steps = 40;
  const maxStep = Math.floor(steps * branchProgress);
  for (let s = 0; s <= maxStep; s++) {
    const t = s / steps;
    const inv = 1 - t;
    const cx = inv * inv * spineX + 2 * inv * t * spineX + t * t * (spineX + dir * branchLen);
    const cy = inv * inv * (branchY - curveDrop) + 2 * inv * t * branchY + t * t * branchY;
    const tipBoost = t > 0.6 ? (t - 0.6) / 0.4 : 0;
    const size = 1 + tipBoost * 0.85;

    ctx.fillStyle = `rgba(255,255,255,${(0.22 + tipBoost * 0.7).toFixed(3)})`;
    ctx.fillRect(cx - size * 0.5, cy - size * 0.5, size, size);
  }

  const bloom = Math.max(0, Math.min(1, (reveal - 0.25) / 0.5));
  const bloomEase = 1 - Math.pow(1 - bloom, 3);
  const burstFade = reveal < 0.68 ? 1 : Math.max(0, 1 - (reveal - 0.68) / 0.3);

  if (bloomEase > 0.01 && burstFade > 0.01) {
    const tipX = spineX + dir * branchLen;
    const maxRadius = (isDesktop ? 165 : isTablet ? 135 : 95) * bloomEase;
    for (const dot of sprayDots) {
      const rad = dot.dist * maxRadius;
      const a = dot.alpha * bloomEase * burstFade;
      if (a > 0.03) {
        ctx.beginPath();
        ctx.arc(tipX + dir * Math.cos(dot.angle) * rad, branchY + Math.sin(dot.angle) * rad * dot.spreadY, dot.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
        ctx.fill();
      }
    }
  }
}