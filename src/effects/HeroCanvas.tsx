import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../lib/gsap'

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uRes;
  uniform vec2  uMouse;
  uniform float uMouseStr;

  // hash / noise / fbm
  vec2 hash(vec2 p){
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }
  float noise(vec2 p){
    const float K1 = 0.366025404;
    const float K2 = 0.211324865;
    vec2 i = floor(p + (p.x + p.y) * K1);
    vec2 a = p - i + (i.x + i.y) * K2;
    float m = step(a.y, a.x);
    vec2 o = vec2(m, 1.0 - m);
    vec2 b = a - o + K2;
    vec2 c = a - 1.0 + 2.0 * K2;
    vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
    vec3 n = h * h * h * h * vec3(dot(a, hash(i + 0.0)), dot(b, hash(i + o)), dot(c, hash(i + 1.0)));
    return dot(n, vec3(70.0));
  }
  float fbm(vec2 p){
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for(int i = 0; i < 5; i++){
      v += a * noise(p);
      p = rot * p * 2.0;
      a *= 0.5;
    }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

    float t = uTime * 0.05;

    // domain warp
    vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
    vec2 r = vec2(fbm(p + 1.8 * q + vec2(1.7, 9.2) + 0.15 * t),
                  fbm(p + 1.8 * q + vec2(8.3, 2.8) - 0.12 * t));
    float f = fbm(p + 1.8 * r);

    // palette: deep charcoal -> ember -> signature red
    vec3 base   = vec3(0.039, 0.039, 0.043);  // #0a0a0b
    vec3 ember  = vec3(0.45, 0.12, 0.06);
    vec3 red    = vec3(0.941, 0.247, 0.141);  // #F03F24

    vec3 col = base;
    col = mix(col, ember, smoothstep(0.0, 0.9, f * f));
    col = mix(col, red, smoothstep(0.55, 1.15, length(r)) * 0.7);

    // mouse glow
    vec2 m = (uMouse - 0.5 * uRes) / uRes.y;
    float md = length(p - m);
    col += red * uMouseStr * 0.25 * exp(-md * 3.5);

    // faint flowing filaments
    float lines = smoothstep(0.0, 0.04, abs(f - 0.5)) ;
    col += red * 0.04 * (1.0 - lines);

    // vignette
    float vig = smoothstep(1.2, 0.2, length(uv - 0.5));
    col *= mix(0.55, 1.0, vig);

    // grain
    float g = hash(gl_FragCoord.xy + uTime).x * 0.025;
    col += g;

    gl_FragColor = vec4(col, 1.0);
  }
`

export const HeroCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const reduced = prefersReducedMotion()
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' })
    const dpr = Math.min(window.devicePixelRatio, reduced ? 1 : 1.75)
    renderer.setPixelRatio(dpr)
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.Camera()

    const uniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(mount.clientWidth * dpr, mount.clientHeight * dpr) },
      uMouse: { value: new THREE.Vector2(mount.clientWidth * dpr * 0.5, mount.clientHeight * dpr * 0.5) },
      uMouseStr: { value: 0 },
    }

    const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms })
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    scene.add(quad)

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      renderer.setSize(w, h)
      uniforms.uRes.value.set(w * dpr, h * dpr)
    }
    window.addEventListener('resize', onResize)

    let targetStr = 0
    const onMove = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect()
      uniforms.uMouse.value.set((e.clientX - rect.left) * dpr, (rect.height - (e.clientY - rect.top)) * dpr)
      targetStr = 1
    }
    const onLeave = () => (targetStr = 0)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerleave', onLeave)

    // Pause when hero scrolled out of view or tab hidden.
    let onScreen = true
    const io = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting), { threshold: 0 })
    io.observe(mount)

    let frame = 0
    let last = performance.now()
    const render = (now: number) => {
      frame = requestAnimationFrame(render)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!onScreen || document.hidden) return
      // For reduced motion, render a single static frame.
      if (reduced && uniforms.uTime.value > 0) return
      uniforms.uTime.value += dt
      uniforms.uMouseStr.value += (targetStr - uniforms.uMouseStr.value) * 0.05
      renderer.render(scene, camera)
    }
    frame = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
      io.disconnect()
      quad.geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
