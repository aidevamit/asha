import * as THREE from 'three';

/**
 * Creates a high-frequency procedural normal/bump canvas texture for fine grain wrapping paper.
 */
export function createPaperTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Base midnight plum / deep rose tone
    ctx.fillStyle = '#22161F';
    ctx.fillRect(0, 0, size, size);

    // Subtle pearlescent fibrous grain noise
    const imgData = ctx.getImageData(0, 0, size, size);
    const data = imgData.data;

    let seed = 42;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };

    for (let i = 0; i < data.length; i += 4) {
      const noise = (random() - 0.5) * 22;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise * 0.7));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise * 0.9));
    }
    ctx.putImageData(imgData, 0, 0);

    // Fine delicate gold dust foil flakes
    ctx.fillStyle = 'rgba(212, 175, 119, 0.12)';
    for (let i = 0; i < 400; i++) {
      const x = random() * size;
      const y = random() * size;
      const r = random() * 1.5 + 0.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}

/**
 * Creates smooth satin ribbon texture with anisotropic micro-sheen.
 */
export function createSatinRibbonTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 256;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0.0, '#B38B4D');
    gradient.addColorStop(0.25, '#E8CFA2');
    gradient.addColorStop(0.5, '#FBF0D8');
    gradient.addColorStop(0.75, '#E8CFA2');
    gradient.addColorStop(1.0, '#B38B4D');

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Micro-thread longitudinal stripes
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    for (let x = 0; x < width; x += 4) {
      ctx.fillRect(x, 0, 1.5, height);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}
