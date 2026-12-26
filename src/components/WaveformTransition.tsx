import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uProgress;
  uniform vec2 uResolution;
  varying vec2 vUv;

  void main() {
    float t = clamp(1.0 - uProgress, 0.0, 1.0);
    float envelope = sin(t * 3.14159265);
    float phase = t * 5.2;

    // Multi-harmonic wave front
    float w1 = sin(vUv.x * 6.2831853 * 1.5 + phase) * 0.042;
    float w2 = sin(vUv.x * 6.2831853 * 3.2 - phase * 1.35) * 0.020;
    float w3 = sin(vUv.x * 6.2831853 * 7.5 + phase * 0.8) * 0.008;

    // Subtle vertical waveform bar ridges along the crest
    float barCount = clamp(uResolution.x / 18.0, 24.0, 84.0);
    float barPhase = vUv.x * barCount;
    float barCell = abs(fract(barPhase) - 0.5) * 2.0;
    float barShape = 1.0 - smoothstep(0.32, 0.72, barCell);
    float barPulse = 0.45 + 0.55 * sin(floor(barPhase) * 0.65 + phase * 2.2);
    float barCrest = barShape * barPulse * 0.024;

    float waveOffset = (w1 + w2 + w3 + barCrest) * envelope;
    float baseY = mix(-0.04, 1.04, t);
    float crestY = baseY + waveOffset;

    float dist = vUv.y - crestY;
    float px = 1.5 / max(uResolution.y, 1.0);
    float fillMask = 1.0 - smoothstep(-px, px, dist);

    // Sleek crest highlight + subtle leading echo wave
    float transitionActive = smoothstep(0.0, 0.06, t) * (1.0 - smoothstep(0.94, 1.0, t));
    float crestLine = exp(-abs(dist) * 150.0) * 0.5 * transitionActive;
    float echoLine = exp(-abs(dist - 0.026) * 220.0) * 0.2 * transitionActive;
    float softHalo = exp(-max(dist, 0.0) * 30.0) * 0.12 * transitionActive;

    // Surface color (#0d0e0d) + subtle GDG spectrum tint along the wave crest
    vec3 surfaceColor = vec3(0.05098, 0.05490, 0.05098);
    vec3 cBlue  = vec3(0.2588, 0.5216, 0.9569);
    vec3 cGreen = vec3(0.2039, 0.6588, 0.3255);
    vec3 cAmber = vec3(0.9765, 0.6706, 0.0000);
    vec3 cRed   = vec3(0.9176, 0.2627, 0.2078);

    float cx = fract(vUv.x + t * 0.22) * 4.0;
    vec3 waveTint = mix(cBlue, cGreen, smoothstep(0.0, 1.0, cx));
    waveTint = mix(waveTint, cAmber, smoothstep(1.0, 2.0, cx));
    waveTint = mix(waveTint, cRed, smoothstep(2.0, 3.0, cx));
    waveTint = mix(waveTint, cBlue, smoothstep(3.0, 4.0, cx));
    waveTint = mix(waveTint, vec3(1.0), 0.38);

    float lineGlow = clamp(crestLine + echoLine, 0.0, 1.0);
    float alpha = clamp(fillMask + crestLine + echoLine + softHalo, 0.0, 1.0);
    vec3 finalColor = mix(waveTint, surfaceColor, fillMask * (1.0 - lineGlow * 0.7));

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

interface WaveformTransitionProps {
  triggerRef?: RefObject<HTMLElement | null>;
}

export default function WaveformTransition({ triggerRef }: WaveformTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uProgress: { value: 1 },
        uResolution: { value: new THREE.Vector2(1, 1) },
      },
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const renderFrame = () => {
      renderer.render(scene, camera);
    };

    const handleResize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      material.uniforms.uResolution.value.set(width, height);
      renderFrame();
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (!triggerRef?.current) return;

      const mainTl = gsap.timeline({
        onUpdate: renderFrame,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      mainTl.to(
        material.uniforms.uProgress,
        {
          value: 0,
          ease: "none",
          duration: 1,
        },
        0,
      );

      mainTl.fromTo("#page-content", { opacity: 0, y: prefersReducedMotion ? 0 : 50 }, { opacity: 1, y: 0, ease: "none", duration: 0.4 }, 0.6);
    });

    return () => {
      ctx.revert();
      resizeObserver.disconnect();
      renderer.dispose();
      material.dispose();
      geometry.dispose();
    };
  }, [triggerRef]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-[20] pointer-events-none overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
