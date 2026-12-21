"use client";
import { useEffect, useRef } from "react";
// Capped drawing buffer and 20fps; paused offscreen and for reduced motion.
const fragment = `precision mediump float;
uniform vec2 resolution; uniform float time; uniform float dark;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/resolution;vec2 p=uv*vec2(resolution.x/resolution.y,1.)*3.;float t=time*.045;
float n=fbm(p+vec2(t,t*.5));float m=fbm(p*1.7-vec2(t*.7,t));float c=fbm(p+n*1.4+t);
vec3 base=mix(vec3(.988,.953,.925),vec3(.045,.032,.025),dark);
vec3 col=mix(base,mix(vec3(.914,.635,.031),vec3(.65,.32,.09),dark),smoothstep(.32,.92,c)*.7);
col=mix(col,vec3(.055,.36,.35),smoothstep(.50,1.,m)*.5);
col=mix(col,vec3(.55,.22,.28),smoothstep(.55,.96,n)*.35);
vec2 cell=floor(gl_FragCoord.xy/20.);vec2 center=vec2(hash(cell+3.1),hash(cell+8.3))*16.+2.;float d=length(mod(gl_FragCoord.xy,20.)-center);float star=exp(-d*d*2.)*step(.70,hash(cell+19.7))*(.7+.3*sin(time+hash(cell)*30.));
col=mix(col,vec3(1.,.98,.92),star);gl_FragColor=vec4(col,1.);}`;
export function Nebula() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    if (!gl) return;
    const compile = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };
    const vertex = compile(
        gl.VERTEX_SHADER,
        "attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}",
      ),
      pixel = compile(gl.FRAGMENT_SHADER, fragment);
    if (!vertex || !pixel) return;
    const program = gl.createProgram()!;
    gl.attachShader(program, vertex);
    gl.attachShader(program, pixel);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const resolution = gl.getUniformLocation(program, "resolution"),
      time = gl.getUniformLocation(program, "time"),
      dark = gl.getUniformLocation(program, "dark"),
      motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      visible = false,
      last = 0,
      elapsed = 0;
    const draw = () => {
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, elapsed);
      gl.uniform1f(
        dark,
        document.documentElement.dataset.theme === "light" ? 0 : 1,
      );
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    const tick = (now: number) => {
      if (now - last > 50) {
        elapsed += Math.min((now - last) / 1000, 0.1);
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      draw();
      if (visible && !document.hidden && !motion.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const resize = new ResizeObserver(() => {
      const scale = Math.min(
        0.75,
        Math.sqrt(160000 / (canvas.clientWidth * canvas.clientHeight)),
      );
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      sync();
    });
    resize.observe(canvas);
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    const theme = new MutationObserver(sync);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      theme.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(pixel);
    };
  }, []);
  return <canvas ref={ref} className="nebula" aria-hidden="true" />;
}
