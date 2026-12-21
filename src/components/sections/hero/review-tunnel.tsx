"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import styles from "./review-tunnel.module.css";

type Card = { src: string; width: number; height: number };

const EDGE = 1.08; // tunnel angle (rad) at the screen edge → edge cards ≈ sec²(1.08) ≈ 4.4× the centre
const GAP = 0.07; // gap between cards, in centre-card heights
const SPEED = 0.05; // tunnel angle per second
const SEGMENTS = 48; // horizontal subdivisions per card, so the warp bends inside each card

const vertex = /* glsl */ `
  uniform float uT0;    // tunnel angle of the card centre
  uniform float uSpan;  // tunnel angle the card covers
  uniform float uA;     // px: x = uA * tan(t)
  uniform float uH0;    // px: card height at the centre
  uniform float uEdge;
  varying vec2 vUv;
  varying float vT;
  void main() {
    float t = uT0 + position.x * uSpan;
    float tc = clamp(t, -1.35, 1.35);
    float sec = 1.0 / cos(tc);
    float u = abs(t) / uEdge;
    // Door fold: walls lean in, so the far (outer) side of each card grows taller than its inner side.
    float x = uA * tan(tc);
    // Exit stretch: cards leaving the frame smear outward.
    float exit = smoothstep(0.75, 1.25, u);
    x += sign(t) * exit * exit * uA * 0.6;
    float y = position.y * uH0 * sec * sec;
    vUv = uv;
    vT = t;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(x, y, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform sampler2D uTex;
  uniform float uEdge;
  uniform vec2 uSize; // card px size at centre (for rounded corners)
  varying vec2 vUv;
  varying float vT;
  void main() {
    float u = abs(vT) / uEdge;
    float exit = smoothstep(0.7, 1.2, u);
    float dir = sign(vT);
    // Horizontal streak blur + spectral fringe as cards leave.
    vec3 col = vec3(0.0);
    float spread = exit * 0.12;
    float bias = exit * 3.0; // blurrier mip level as the card exits
    for (int i = 0; i < 16; i++) {
      float k = (float(i) / 15.0 - 0.5) * spread;
      vec2 p = vec2(clamp(vUv.x + k, 0.0, 1.0), vUv.y);
      float fr = exit * 0.035 * dir;
      col.r += texture2D(uTex, p + vec2(fr, 0.0), bias).r;
      col.g += texture2D(uTex, p, bias).g;
      col.b += texture2D(uTex, p - vec2(fr, 0.0), bias).b;
    }
    col /= 16.0;
    // Small rounded corners.
    vec2 px = vUv * uSize;
    vec2 q = abs(px - uSize * 0.5) - (uSize * 0.5 - 3.0);
    float corner = 1.0 - smoothstep(2.5, 3.5, length(max(q, 0.0)));
    float fade = 1.0 - smoothstep(0.95, 1.25, u);
    gl_FragColor = vec4(col, corner * fade);
    #include <colorspace_fragment>
  }
`;

/** Cotactic creatives in a WebGL tunnel fold slider (decorative, aria-hidden). */
export function ReviewTunnel({ images }: { images: Card[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const host = stage.current!;
    const el = canvas.current!;
    let disposed = false;
    let cleanup = () => {};

    void import("three").then((THREE) => {
      if (disposed) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: true, powerPreference: "low-power" });
      } catch {
        return; // no WebGL: decorative, leave empty
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
      const geometry = new THREE.PlaneGeometry(1, 1, SEGMENTS, 1);
      const loader = new THREE.TextureLoader();
      const widths = images.map((img) => img.width / img.height);

      const meshes = images.map((img) => {
        const texture = loader.load(img.src, () => (dirty = true));
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 4;
        const material = new THREE.ShaderMaterial({
          vertexShader: vertex,
          fragmentShader: fragment,
          transparent: true,
          uniforms: {
            uTex: { value: texture },
            uT0: { value: 0 },
            uSpan: { value: 0 },
            uA: { value: 0 },
            uH0: { value: 0 },
            uEdge: { value: EDGE },
            uSize: { value: new THREE.Vector2(1, 1) },
          },
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.frustumCulled = false;
        scene.add(mesh);
        return { mesh, material, texture };
      });

      let a = 1;
      let h0 = 1;
      let dirty = true;
      const resize = () => {
        const { width: w, height: h } = host.getBoundingClientRect();
        const ch = el.getBoundingClientRect().height; // canvas is taller than the stage
        renderer.setSize(w, ch, false);
        camera.left = -w / 2;
        camera.right = w / 2;
        camera.top = ch / 2;
        camera.bottom = -ch / 2;
        camera.updateProjectionMatrix();
        a = w / 2 / Math.tan(EDGE);
        // Centre cards ≈ 1/3 of the stage: edge walls (≈4.4×) overflow it like the reference.
        h0 = Math.max(56, Math.min(w * 0.085, h / 3));
        dirty = true;
      };
      const observer = new ResizeObserver(resize);
      observer.observe(host);
      resize();

      let offset = 0;
      let paused = false;
      let visible = true;
      const onEnter = () => (paused = true);
      const onLeave = () => (paused = false);
      host.addEventListener("pointerenter", onEnter);
      host.addEventListener("pointerleave", onLeave);
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(host);

      let last = performance.now();
      let frame = 0;
      const tick = (now: number) => {
        frame = requestAnimationFrame(tick);
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        if (!visible) return;
        const moving = !reduced && !paused;
        if (!moving && !dirty) return;
        dirty = false;
        const spans = widths.map((k) => (k * h0) / a);
        const gap = (GAP * h0) / a;
        const total = spans.reduce((sum, s) => sum + s + gap, 0);
        if (moving) offset = (offset - SPEED * dt) % total;
        let run = 0;
        meshes.forEach(({ mesh, material }, i) => {
          const centre = run + spans[i] / 2;
          run += spans[i] + gap;
          let t = (centre + offset) % total;
          if (t > total / 2) t -= total;
          if (t < -total / 2) t += total;
          mesh.visible = Math.abs(t) - spans[i] / 2 < EDGE * 1.25;
          material.uniforms.uT0.value = t;
          material.uniforms.uSpan.value = spans[i];
          material.uniforms.uA.value = a;
          material.uniforms.uH0.value = h0;
          material.uniforms.uSize.value.set(widths[i] * h0, h0);
        });
        renderer.render(scene, camera);
      };
      frame = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        io.disconnect();
        host.removeEventListener("pointerenter", onEnter);
        host.removeEventListener("pointerleave", onLeave);
        meshes.forEach(({ material, texture }) => {
          material.dispose();
          texture.dispose();
        });
        geometry.dispose();
        renderer.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [images, reduced]);

  return (
    <div ref={stage} aria-hidden className={styles.stage}>
      <canvas ref={canvas} className={styles.canvas} />
    </div>
  );
}
