import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const COLORS = {
  deep: '#080607',
  blue: '#54111d',
  cyan: '#b34a59',
};

const SPEED = 0.85;

const vertexShader = `
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uDeep;
  uniform vec3 uBlue;
  uniform vec3 uCyan;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;

    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + 17.13;
      amplitude *= 0.5;
    }

    return value;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    vec2 p = uv;

    p.x *= uResolution.x / uResolution.y;

    float t = uTime * 0.05;

    float warp = fbm(vec2(
      p.x * 1.6 + t,
      p.y * 0.7 - t * 0.6
    ));

    float curtain = fbm(vec2(
      p.x * 3.0 - t * 1.4,
      warp * 2.2 + t * 0.4
    ));

    float rays = fbm(vec2(
      p.x * 6.0 + warp,
      t * 0.8
    ));

    float glow = smoothstep(
      0.35,
      0.95,
      curtain * (0.7 + 0.5 * rays)
    );

    glow *= smoothstep(1.05, 0.15, uv.y);

    vec3 color = uDeep;
    color = mix(color, uBlue, glow * 0.85);
    color = mix(color, uCyan, pow(glow, 3.0) * 0.9);

    float vignette = smoothstep(
      1.3,
      0.4,
      length(uv - vec2(0.5, 0.45))
    );

    color *= mix(0.72, 1.0, vignette);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function AuroraBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    let renderer;
    let animationFrame = null;
    let lastFrame = null;
    let elapsed = 0;
    let disposed = false;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let geometry;
    let material;
    let scene;
    let camera;
    let uniforms;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        powerPreference: 'low-power',
      });
    } catch (error) {
      console.warn('NOLOOK Aurora: WebGL is unavailable.', error);
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, 2)
    );

    renderer.setSize(window.innerWidth, window.innerHeight);

    scene = new THREE.Scene();

    camera = new THREE.OrthographicCamera(
      -1,
      1,
      1,
      -1,
      0,
      1
    );

    uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(
          window.innerWidth,
          window.innerHeight
        ),
      },
      uDeep: { value: new THREE.Color(COLORS.deep) },
      uBlue: { value: new THREE.Color(COLORS.blue) },
      uCyan: { value: new THREE.Color(COLORS.cyan) },
    };

    material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
    });

    geometry = new THREE.PlaneGeometry(2, 2);

    scene.add(new THREE.Mesh(geometry, material));

    function render() {
      if (disposed) return;
      renderer.render(scene, camera);
    }

    function renderStatic() {
      uniforms.uTime.value = 40 * SPEED;
      render();
    }

    function frame(now) {
      if (disposed || document.hidden || reducedMotion.matches) {
        animationFrame = null;
        return;
      }

      if (lastFrame === null) {
        lastFrame = now;
      }

      const delta = Math.min((now - lastFrame) / 1000, 0.1);

      lastFrame = now;
      elapsed += delta;

      uniforms.uTime.value = elapsed * SPEED;

      render();

      animationFrame = requestAnimationFrame(frame);
    }

    function start() {
      if (
        animationFrame === null &&
        !document.hidden &&
        !reducedMotion.matches
      ) {
        lastFrame = null;
        animationFrame = requestAnimationFrame(frame);
      }
    }

    function stop() {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }

      lastFrame = null;
    }

    function handleVisibility() {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    }

    function handleMotionChange() {
      if (reducedMotion.matches) {
        stop();
        renderStatic();
      } else {
        start();
      }
    }

    function handleResize() {
      renderer.setSize(window.innerWidth, window.innerHeight);

      uniforms.uResolution.value.set(
        window.innerWidth,
        window.innerHeight
      );

      if (reducedMotion.matches) {
        renderStatic();
      }
    }

    document.addEventListener(
      'visibilitychange',
      handleVisibility
    );

    window.addEventListener('resize', handleResize);

    reducedMotion.addEventListener(
      'change',
      handleMotionChange
    );

    if (reducedMotion.matches) {
      renderStatic();
    } else {
      start();
    }

    return () => {
      disposed = true;

      stop();

      document.removeEventListener(
        'visibilitychange',
        handleVisibility
      );

      window.removeEventListener('resize', handleResize);

      reducedMotion.removeEventListener(
        'change',
        handleMotionChange
      );

      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}

/*
 * Original GLSL shader adapted from:
 * https://github.com/AleBrito124356/threejs-hero-collection
 *
 * MIT License
 * Copyright (c) 2026 Alejandro Brito
 */