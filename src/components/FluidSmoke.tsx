"use client";

import { useEffect, useRef } from "react";

export default function FluidSmoke() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) return;

    const vertexSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Pure GPU fragment shader: Domain-warped fBM curl smoke reacting to cursor
    const fragmentSource = `
      precision highp float;
      varying vec2 v_uv;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform vec2 u_mousePrev;
      uniform float u_time;
      uniform float u_intensity;

      // Fast hash + 2D simplex-style value noise
      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      // Fractal Brownian Motion for organic billowy smoke wisps
      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 5; i++) {
          value += amplitude * noise(p);
          p = rot * p * 2.05;
          amplitude *= 0.5;
        }
        return value;
      }

      // Distance from point p to cursor stroke segment a->b
      float segmentDist(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a;
        vec2 ba = b - a;
        float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
        return length(pa - ba * h);
      }

      void main() {
        vec2 uv = v_uv;
        float aspect = u_resolution.x / u_resolution.y;
        vec2 p = vec2(uv.x * aspect, uv.y);
        vec2 m = vec2(u_mouse.x * aspect, u_mouse.y);
        vec2 mp = vec2(u_mousePrev.x * aspect, u_mousePrev.y);

        // Domain warping: creates swirling, curling fluid smoke instead of circles
        vec2 q = vec2(
          fbm(p * 2.2 + vec2(0.0, u_time * 0.14)),
          fbm(p * 2.2 + vec2(5.2, 1.3 - u_time * 0.11))
        );
        vec2 r = vec2(
          fbm(p * 2.8 + 3.2 * q + vec2(1.7, 9.2) + u_time * 0.12),
          fbm(p * 2.8 + 3.2 * q + vec2(8.3, 2.8) - u_time * 0.09)
        );
        float smokeTex = fbm(p * 2.4 + 2.6 * r);

        // Fluid trail along cursor movement + soft halo around cursor
        float d = segmentDist(p, mp, m);
        float warpedDist = d + (smokeTex - 0.5) * 0.34;
        float trail = smoothstep(0.42, 0.0, warpedDist) * u_intensity;

        // Subtle ambient corner ember smoke so hero always feels alive
        float ambientLeft = smoothstep(0.85, 0.0, length(p - vec2(0.15, 0.85)) + (smokeTex - 0.5) * 0.35) * 0.38;
        float ambientRight = smoothstep(0.75, 0.0, length(p - vec2(aspect - 0.15, 0.2)) + (smokeTex - 0.5) * 0.35) * 0.24;

        float density = clamp((trail * 1.15 + ambientLeft + ambientRight) * smoothstep(0.12, 0.85, smokeTex), 0.0, 1.0);

        // Burnt-orange -> fiery red -> deep ember color ramp
        vec3 deepEmber = vec3(0.45, 0.05, 0.02);
        vec3 crimson = vec3(0.88, 0.22, 0.06);
        vec3 hotCore = vec3(1.0, 0.48, 0.16);

        vec3 color = mix(deepEmber, crimson, smoothstep(0.15, 0.6, density));
        color = mix(color, hotCore, smoothstep(0.55, 0.95, density));

        gl_FragColor = vec4(color * density * 1.25, density);
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uMousePrev = gl.getUniformLocation(program, "u_mousePrev");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uIntensity = gl.getUniformLocation(program, "u_intensity");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let targetX = 0.5;
    let targetY = 0.5;
    let curX = 0.5;
    let curY = 0.5;
    let prevX = 0.5;
    let prevY = 0.5;
    let intensity = 0.0;
    let targetIntensity = 0.0;

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width;
      targetY = 1.0 - (e.clientY - rect.top) / rect.height;
      targetIntensity = 1.0;
    };

    const onLeave = () => {
      targetIntensity = 0.0;
    };

    const parent = canvas.parentElement;
    parent?.addEventListener("mousemove", onMove);
    parent?.addEventListener("mouseleave", onLeave);

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const time = (now - start) * 0.001;

      prevX += (curX - prevX) * 0.08;
      prevY += (curY - prevY) * 0.08;
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      intensity += (targetIntensity - intensity) * 0.06;

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, curX, curY);
      gl.uniform2f(uMousePrev, prevX, prevY);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uIntensity, intensity);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("mousemove", onMove);
      parent?.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[1] w-full h-full"
    />
  );
}