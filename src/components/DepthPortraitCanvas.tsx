"use client";

import { useEffect, useRef } from "react";

interface DepthPortraitCanvasProps {
  imageSrc: string;
  depthSrc?: string;
  className?: string;
  /** Displacement strength for 3D parallax (default: 0.032) */
  strength?: number;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = vec2(a_position.x * 0.5 + 0.5, 1.0 - (a_position.y * 0.5 + 0.5));
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Real-time 3D Depth-Map Parallax Fragment Shader
// Uses grayscale depth texture when loaded, blended with smooth procedural
// facial contour fallback so 3D relief works immediately with zero ghosting.
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform sampler2D u_image;
  uniform sampler2D u_depth;
  uniform vec2 u_mouse;
  uniform vec2 u_resolution;
  uniform vec2 u_imageSize;
  uniform float u_strength;
  uniform float u_useDepthMap;

  // object-cover UV mapping matching object-[50%_20%]
  vec2 coverUv(vec2 uv, vec2 res, vec2 imgSize) {
    float screenRatio = res.x / max(res.y, 1.0);
    float imgRatio = imgSize.x / max(imgSize.y, 1.0);
    vec2 scaled = uv;
    if (screenRatio > imgRatio) {
      float scale = imgRatio / screenRatio;
      scaled.y = (uv.y - 0.2) * scale + 0.2;
    } else {
      float scale = screenRatio / imgRatio;
      scaled.x = (uv.x - 0.5) * scale + 0.5;
    }
    return scaled;
  }

  float proceduralFaceDepth(vec2 uv) {
    // Approximate centered head + nose + shoulders contour in image UV space
    vec2 head = (uv - vec2(0.5, 0.38)) / vec2(0.14, 0.28);
    float headMask = exp(-dot(head, head) * 1.45);

    vec2 nose = (uv - vec2(0.5, 0.42)) / vec2(0.055, 0.11);
    float nosePeak = exp(-dot(nose, nose) * 2.1) * 0.45;

    vec2 shoulders = (uv - vec2(0.5, 0.92)) / vec2(0.32, 0.34);
    float shoulderMask = exp(-dot(shoulders, shoulders) * 1.2) * 0.55;

    return clamp(max(headMask + nosePeak, shoulderMask), 0.0, 1.0);
  }

  void main() {
    vec2 uv = coverUv(v_uv, u_resolution, u_imageSize);

    // Sample depth (either real MiDaS-style depth map or procedural fallback)
    float mapDepth = texture2D(u_depth, uv).r;
    float fallbackDepth = proceduralFaceDepth(uv);
    float depth = mix(fallbackDepth, mapDepth, u_useDepthMap);

    // Slight zoom to hide edge sampling during parallax shift
    vec2 centeredUv = (uv - vec2(0.5, 0.36)) * 0.94 + vec2(0.5, 0.36);

    // Multi-sample parallax offset for smoother displacement (zero harsh tearing)
    vec2 offset = u_mouse * u_strength * (depth - 0.25);
    vec2 sampleUv = clamp(centeredUv - offset, 0.002, 0.998);

    // Subtle second sample weighted by neighbor depth for silky edge interpolation
    float depth2 = mix(
      proceduralFaceDepth(sampleUv),
      texture2D(u_depth, sampleUv).r,
      u_useDepthMap
    );
    vec2 refinedOffset = u_mouse * u_strength * (mix(depth, depth2, 0.5) - 0.25);
    vec2 finalUv = clamp(centeredUv - refinedOffset, 0.002, 0.998);

    vec4 color = texture2D(u_image, finalUv);

    // Subtle dynamic directional rim lighting responding to cursor position
    vec2 lightDir = normalize(vec2(u_mouse.x, -u_mouse.y) + vec2(0.001));
    float dX = mix(proceduralFaceDepth(finalUv + vec2(0.006, 0.0)), texture2D(u_depth, finalUv + vec2(0.006, 0.0)).r, u_useDepthMap) - depth2;
    float dY = mix(proceduralFaceDepth(finalUv + vec2(0.0, 0.006)), texture2D(u_depth, finalUv + vec2(0.0, 0.006)).r, u_useDepthMap) - depth2;
    float normalLight = clamp(dot(normalize(vec2(-dX, dY) + vec2(0.0001)), lightDir), 0.0, 1.0);
    float rimGlow = normalLight * smoothstep(0.15, 0.75, depth2) * length(u_mouse) * 0.16;

    color.rgb += vec3(1.0, 0.42, 0.1) * rimGlow;

    gl_FragColor = color;
  }
`;

export function DepthPortraitCanvas({
  imageSrc,
  depthSrc,
  className = "",
  strength = 0.036,
}: DepthPortraitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl", { alpha: false, antialias: true }) ||
      canvas.getContext("experimental-webgl");
    if (!gl) return;
    const context = gl as WebGLRenderingContext;

    function compile(type: number, source: string) {
      const shader = context.createShader(type);
      if (!shader) return null;
      context.shaderSource(shader, source);
      context.compileShader(shader);
      return shader;
    }

    const vs = compile(context.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(context.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = context.createProgram();
    if (!program) return;
    context.attachShader(program, vs);
    context.attachShader(program, fs);
    context.linkProgram(program);
    context.useProgram(program);

    // Fullscreen quad
    const buffer = context.createBuffer();
    context.bindBuffer(context.ARRAY_BUFFER, buffer);
    context.bufferData(
      context.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      context.STATIC_DRAW
    );

    const posLoc = context.getAttribLocation(program, "a_position");
    context.enableVertexAttribArray(posLoc);
    context.vertexAttribPointer(posLoc, 2, context.FLOAT, false, 0, 0);

    const uImage = context.getUniformLocation(program, "u_image");
    const uDepth = context.getUniformLocation(program, "u_depth");
    const uMouse = context.getUniformLocation(program, "u_mouse");
    const uResolution = context.getUniformLocation(program, "u_resolution");
    const uImageSize = context.getUniformLocation(program, "u_imageSize");
    const uStrength = context.getUniformLocation(program, "u_strength");
    const uUseDepthMap = context.getUniformLocation(program, "u_useDepthMap");

    function createTexture(unit: number) {
      const tex = context.createTexture();
      context.activeTexture(context.TEXTURE0 + unit);
      context.bindTexture(context.TEXTURE_2D, tex);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_S, context.CLAMP_TO_EDGE);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_T, context.CLAMP_TO_EDGE);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MIN_FILTER, context.LINEAR);
      context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MAG_FILTER, context.LINEAR);
      context.texImage2D(
        context.TEXTURE_2D,
        0,
        context.RGBA,
        1,
        1,
        0,
        context.RGBA,
        context.UNSIGNED_BYTE,
        new Uint8Array([10, 8, 7, 255])
      );
      return tex;
    }

    const imgTex = createTexture(0);
    const depthTex = createTexture(1);
    context.uniform1i(uImage, 0);
    context.uniform1i(uDepth, 1);
    context.uniform1f(uStrength, strength);
    context.uniform1f(uUseDepthMap, 0);

    let imgW = 16;
    let imgH = 9;
    let imageReady = false;
    let depthReady = false;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imgW = img.naturalWidth || 16;
      imgH = img.naturalHeight || 9;
      context.activeTexture(context.TEXTURE0);
      context.bindTexture(context.TEXTURE_2D, imgTex);
      context.texImage2D(context.TEXTURE_2D, 0, context.RGBA, context.RGBA, context.UNSIGNED_BYTE, img);
      imageReady = true;
    };
    img.src = imageSrc;

    if (depthSrc) {
      const depthImg = new Image();
      depthImg.crossOrigin = "anonymous";
      depthImg.onload = () => {
        context.activeTexture(context.TEXTURE1);
        context.bindTexture(context.TEXTURE_2D, depthTex);
        context.texImage2D(context.TEXTURE_2D, 0, context.RGBA, context.RGBA, context.UNSIGNED_BYTE, depthImg);
        depthReady = true;
      };
      depthImg.onerror = () => {
        depthReady = false;
      };
      depthImg.src = depthSrc;
    }

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, targetX));
      targetY = Math.max(-1, Math.min(1, targetY));
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      context.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const render = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;

      if (imageReady) {
        context.uniform2f(uMouse, curX, curY);
        context.uniform2f(uResolution, canvas.width, canvas.height);
        context.uniform2f(uImageSize, imgW, imgH);
        context.uniform1f(uUseDepthMap, depthReady ? 1.0 : 0.0);
        context.drawArrays(context.TRIANGLES, 0, 6);
      }

      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [imageSrc, depthSrc, strength]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D depth-tracked portrait of Akshat Pradhan"
      className={`block h-full w-full ${className}`}
    />
  );
}
