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
  uniform float uTilt;  // -1..1 from drag / scroll velocity: cards flip and lean with the motion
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
    // Velocity tilt: the card turns (leading edge shorter, trailing edge taller) and leans like a flipped page.
    y *= 1.0 + uTilt * 0.35 * position.x;
    x += uTilt * position.y * uH0 * sec * sec * 0.18;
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

/** True when the pointer has not moved for a moment during a drag (so releasing does not fling). */
function isHeldStill(drag: { time: number }, now: number) {
  return now - drag.time > 80;
}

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
            uTilt: { value: 0 },
            uSize: { value: new THREE.Vector2(1, 1) },
          },
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.frustumCulled = false;
        scene.add(mesh);
        return { mesh, material, texture };
      });

      let a = 1;
      let edge = EDGE;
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
        // Flatter curve on narrow screens: full EDGE stretches the side walls into smears on a phone.
        edge = w < 640 ? 0.78 : w < 1024 ? 0.95 : EDGE;
        a = w / 2 / Math.tan(edge);
        // Centre cards ≈ 1/3 of the stage: edge walls (≈4.4×) overflow it like the reference.
        // Narrow screens get proportionally bigger cards, or the centre shrinks to thumbnails.
        const share = w < 640 ? 0.36 : w < 1024 ? 0.16 : 0.11;
        h0 = Math.max(64, Math.min(w * share, h / 3));
        dirty = true;
      };
      const observer = new ResizeObserver(resize);
      observer.observe(host);
      resize();

      let offset = 0;
      let velocity = reduced ? 0 : -SPEED; // tunnel angle per second
      let tilt = 0;
      let hovering = false;
      let drag: { id: number; x: number; time: number } | null = null;
      let dragVelocity = 0;
      let visible = true;
      const onEnter = () => (hovering = true);
      const onLeave = () => (hovering = false);
      // Drag left/right to scroll the tunnel; on release it coasts with inertia back to autoplay speed.
      const onDown = (event: PointerEvent) => {
        if (event.button !== 0) return;
        drag = { id: event.pointerId, x: event.clientX, time: event.timeStamp };
        dragVelocity = 0;
        try {
          host.setPointerCapture(event.pointerId);
        } catch {
          // pointer already gone (e.g. synthetic event): drag still works while over the stage
        }
        host.dataset.dragging = "";
      };
      const onMove = (event: PointerEvent) => {
        if (!drag || event.pointerId !== drag.id) return;
        const dx = event.clientX - drag.x;
        const elapsed = Math.max(1, event.timeStamp - drag.time) / 1000;
        offset += dx / a;
        dragVelocity = dragVelocity * 0.6 + (dx / a / elapsed) * 0.4;
        drag = { ...drag, x: event.clientX, time: event.timeStamp };
        dirty = true;
      };
      const onUp = (event: PointerEvent) => {
        if (!drag || event.pointerId !== drag.id) return;
        velocity = Math.max(-3, Math.min(3, dragVelocity));
        drag = null;
        delete host.dataset.dragging;
      };
      host.addEventListener("pointerenter", onEnter);
      host.addEventListener("pointerleave", onLeave);
      host.addEventListener("pointerdown", onDown);
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerup", onUp);
      host.addEventListener("pointercancel", onUp);
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(host);

      let last = performance.now();
      let frame = 0;
      const tick = (now: number) => {
        frame = requestAnimationFrame(tick);
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        if (!visible) return;
        // Physics: while dragging, the hand drives offset; otherwise velocity eases toward the cruise speed.
        const cruise = reduced || hovering ? 0 : -SPEED;
        if (drag) {
          if (isHeldStill(drag, now)) dragVelocity *= 0.8; // holding still: no fling on release
        } else {
          velocity += (cruise - velocity) * (1 - Math.exp(-dt * 1.6));
          offset += velocity * dt;
        }
        const live = drag ? dragVelocity : velocity;
        const targetTilt = reduced ? 0 : Math.max(-1, Math.min(1, live / 1.2));
        tilt += (targetTilt - tilt) * (1 - Math.exp(-dt * 8));
        const still = Math.abs(velocity) < 1e-4 && Math.abs(tilt) < 1e-3 && !drag;
        if (still && !dirty) return;
        dirty = false;
        const spans = widths.map((k) => (k * h0) / a);
        const gap = (GAP * h0) / a;
        const total = spans.reduce((sum, s) => sum + s + gap, 0);
        offset %= total;
        let run = 0;
        meshes.forEach(({ mesh, material }, i) => {
          const centre = run + spans[i] / 2;
          run += spans[i] + gap;
          let t = (centre + offset) % total;
          if (t > total / 2) t -= total;
          if (t < -total / 2) t += total;
          mesh.visible = Math.abs(t) - spans[i] / 2 < edge * 1.25;
          material.uniforms.uT0.value = t;
          material.uniforms.uSpan.value = spans[i];
          material.uniforms.uA.value = a;
          material.uniforms.uEdge.value = edge;
          material.uniforms.uH0.value = h0;
          material.uniforms.uSize.value.set(widths[i] * h0, h0);
          material.uniforms.uTilt.value = tilt;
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
        host.removeEventListener("pointerdown", onDown);
        host.removeEventListener("pointermove", onMove);
        host.removeEventListener("pointerup", onUp);
        host.removeEventListener("pointercancel", onUp);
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
