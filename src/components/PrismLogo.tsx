"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PrismLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showText?: boolean;
  textSize?: string;
}

export const PrismLogo: React.FC<PrismLogoProps> = ({
  size = 'md',
  className = '',
  showText = false,
  textSize = 'text-xl',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const sizeMap = {
    sm: {
      box: 'w-8 h-8 rounded-xl',
      inner: 'rounded-[10px] inset-[1.5px]',
      px: 36,
      glow: 'blur-md -inset-1',
    },
    md: {
      box: 'w-10 h-10 rounded-2xl',
      inner: 'rounded-[13px] inset-[1.75px]',
      px: 46,
      glow: 'blur-lg -inset-1.5',
    },
    lg: {
      box: 'w-14 h-14 rounded-2xl',
      inner: 'rounded-[14px] inset-[2.25px]',
      px: 64,
      glow: 'blur-xl -inset-2',
    },
    xl: {
      box: 'w-20 h-20 rounded-3xl',
      inner: 'rounded-[20px] inset-[3px]',
      px: 92,
      glow: 'blur-2xl -inset-3',
    },
  };

  const currentSize = sizeMap[size];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    const width = currentSize.px;
    const height = currentSize.px;

    // 1. Scene & Perspective Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.7, 3.6);
    camera.lookAt(0, -0.05, 0);

    // 2. High Quality WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 2, 3));
    container.appendChild(renderer.domElement);

    // 3. Custom Glass Prism with Exact Dichroic Spectral Shader
    // Recreating the exact photo: Left = Emerald Green / Cyan, Right = Amethyst Purple / Violet
    const pyramidRadius = 1.0;
    const pyramidHeight = 1.7;
    const pyramidGeo = new THREE.ConeGeometry(pyramidRadius, pyramidHeight, 4, 1, false);
    pyramidGeo.center();

    // High Fidelity Glass Prism Material with Dynamic Refraction & Specular Flares
    const glassMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vWorldPosition;
        varying vec3 vViewPosition;

        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPos.xyz;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec3 vWorldPosition;
        varying vec3 vViewPosition;
        uniform float uTime;

        void main() {
          vec3 viewDir = normalize(vViewPosition);
          vec3 normal = normalize(vNormal);

          // 1. Exact Spectral Colors from the user's reference photograph:
          // Left side: Emerald Cyan-Green (rgb(0, 220, 160) to rgb(0, 180, 230))
          // Right side: Vibrant Amethyst Purple (rgb(190, 70, 240) to rgb(120, 50, 220))
          vec3 emeraldGreen = vec3(0.0, 0.88, 0.58);
          vec3 electricCyan = vec3(0.05, 0.72, 0.95);
          vec3 royalViolet   = vec3(0.55, 0.22, 0.92);
          vec3 amethystPink  = vec3(0.85, 0.32, 0.95);

          // Horizontal gradient across the prism geometry in local space
          float xNorm = (vPosition.x + 0.7) / 1.4;
          xNorm = clamp(xNorm, 0.0, 1.0);

          vec3 leftColor = mix(emeraldGreen, electricCyan, smoothstep(-0.6, 0.8, vPosition.y));
          vec3 rightColor = mix(royalViolet, amethystPink, smoothstep(-0.6, 0.8, vPosition.y));
          vec3 baseSpectral = mix(leftColor, rightColor, smoothstep(0.35, 0.65, xNorm));

          // 2. Light & Specular Reflections (Directional Key Lights)
          vec3 lightDir1 = normalize(vec3(-0.6, 0.8, 0.6));
          vec3 lightDir2 = normalize(vec3(0.6, 0.7, 0.5));
          
          float diff1 = max(dot(normal, lightDir1), 0.0);
          float diff2 = max(dot(normal, lightDir2), 0.0);

          // Specular highlights
          vec3 halfDir1 = normalize(lightDir1 + viewDir);
          float spec1 = pow(max(dot(normal, halfDir1), 0.0), 32.0);
          
          vec3 halfDir2 = normalize(lightDir2 + viewDir);
          float spec2 = pow(max(dot(normal, halfDir2), 0.0), 24.0);

          // 3. Fresnel Glass Edge Glow (Refractive transparency effect)
          float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 2.2);

          // Combine Spectral Transmission with Specular Glass Lustre
          vec3 finalColor = baseSpectral * (0.75 + diff1 * 0.35 + diff2 * 0.3);
          finalColor += vec3(1.0, 1.0, 1.0) * (spec1 * 0.65 + spec2 * 0.45);
          finalColor += mix(electricCyan, amethystPink, xNorm) * (fresnel * 0.5);

          gl_FragColor = vec4(finalColor, 0.92 + fresnel * 0.08);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
      },
      transparent: true,
      side: THREE.DoubleSide,
    });

    const prismMesh = new THREE.Mesh(pyramidGeo, glassMaterial);
    prismMesh.position.y = 0.05;

    // 4. Ultra-Crisp Luminous Glass Ridge Edges (The illuminated green/cyan/magenta edge lines)
    const edgesGeo = new THREE.EdgesGeometry(pyramidGeo, 20);
    const edgesMaterial = new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      linewidth: 2,
      transparent: true,
      opacity: 0.95,
    });
    const edgeLines = new THREE.LineSegments(edgesGeo, edgesMaterial);
    prismMesh.add(edgeLines);

    // Group for isometric tilt and rotation
    const prismGroup = new THREE.Group();
    prismGroup.add(prismMesh);
    prismGroup.rotation.x = 0.26; // ~15° isometric forward tilt
    scene.add(prismGroup);

    // 5. Prismatic Contact Floor Shadow & Color Bleed (matching the photo's colored shadow on the surface)
    const shadowGeo = new THREE.PlaneGeometry(3.0, 3.0);
    const shadowMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        void main() {
          vec2 center = vUv - vec2(0.5, 0.46);
          float dist = length(center * vec2(1.1, 2.0));
          float alpha = smoothstep(0.48, 0.0, dist);

          // Floor caustic dispersion (Cyan on left, Purple on right)
          vec3 shadowColor = mix(vec3(0.0, 0.85, 0.6), vec3(0.65, 0.2, 0.9), vUv.x);
          gl_FragColor = vec4(shadowColor, alpha * 0.38);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMaterial);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -0.92;
    scene.add(shadowMesh);

    // 6. Animation Render Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      glassMaterial.uniforms.uTime.value = elapsedTime;
      shadowMaterial.uniforms.uTime.value = elapsedTime;

      // 3D Smooth Vertical Revolution
      prismGroup.rotation.y = elapsedTime * 0.9;

      // Edge glow chromatic shift
      const edgeCycle = (Math.sin(elapsedTime * 0.9) + 1) / 2;
      edgesMaterial.color.setHSL(0.48 + edgeCycle * 0.36, 0.95, 0.7);

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      pyramidGeo.dispose();
      edgesGeo.dispose();
      glassMaterial.dispose();
      edgesMaterial.dispose();
      shadowGeo.dispose();
      shadowMaterial.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [currentSize.px]);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Outer Card with Rotating Border Light */}
      <div className={`relative ${currentSize.box} flex items-center justify-center select-none group`}>
        
        {/* 1. Ambient soft purple diffusion glow (breathing background aura) */}
        <div
          className={`absolute ${currentSize.glow} rounded-full bg-gradient-to-tr from-violet-500/50 via-fuchsia-500/40 to-purple-600/40 opacity-75 pointer-events-none transition-all duration-700 group-hover:opacity-100 animate-pulse-slow`}
        ></div>

        {/* 2. Rotating Border Light Beam Container */}
        <div className={`relative w-full h-full ${currentSize.box} overflow-hidden shadow-[0_4px_24px_rgba(139,92,246,0.25)]`}>
          
          {/* Main Conic Gradient Light Beam (Slow rotating purple light that dismisses/fades smoothly along its tail) */}
          <div
            className="absolute -inset-[150%] animate-rotate-border-slow pointer-events-none"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, transparent 200deg, rgba(168,85,247,0.12) 230deg, rgba(192,38,211,0.45) 270deg, rgba(139,92,246,0.9) 320deg, rgba(217,70,239,1) 350deg, #c026d3 358deg, transparent 360deg)',
            }}
          ></div>

          {/* Secondary optical tail ray for ultra-smooth dissipation */}
          <div
            className="absolute -inset-[150%] animate-rotate-border-slow pointer-events-none blur-[1px]"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, transparent 240deg, rgba(139,92,246,0.25) 285deg, rgba(217,70,239,0.7) 340deg, #a855f7 356deg, transparent 360deg)',
            }}
          ></div>

          {/* 3. Pure White Foreground Card Frame */}
          <div
            className={`absolute ${currentSize.inner} bg-white flex items-center justify-center shadow-[inset_0_1px_2px_rgba(255,255,255,1),0_1px_3px_rgba(139,92,246,0.06)] z-10 overflow-hidden`}
          >
            {/* Real-time WebGL 3D Dichroic Glass Prism matching exact colors */}
            <div
              ref={containerRef}
              style={{
                width: `${currentSize.px}px`,
                height: `${currentSize.px}px`,
              }}
              className="pointer-events-none flex items-center justify-center transform transition-transform duration-500 group-hover:scale-105"
            />
          </div>

        </div>

      </div>

      {showText && (
        <div className="flex items-center tracking-tight">
          <span className={`${textSize} font-extrabold text-slate-900`}>
            Prism <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600">Lab</span>
          </span>
        </div>
      )}
    </div>
  );
};
