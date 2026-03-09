import React, { useEffect, useRef } from "react";

interface InteractiveNeuralVortexProps {
  className?: string;
}

const InteractiveNeuralVortex: React.FC<InteractiveNeuralVortexProps> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const raf = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl");
    if (!gl) return;

    /* ---------- SHADERS ---------- */

    const vertex = `
      attribute vec2 a_position;
      varying vec2 vUv;

      void main(){
        vUv = 0.5 * (a_position + 1.0);
        gl_Position = vec4(a_position,0.0,1.0);
      }
    `;

    const fragment = `
      precision mediump float;

      varying vec2 vUv;

      uniform float u_time;
      uniform float u_ratio;
      uniform vec2 u_pointer;

      vec2 rotate(vec2 uv,float a){
        return mat2(cos(a),sin(a),-sin(a),cos(a))*uv;
      }

      float neuro(vec2 uv,float t,float p){

        vec2 acc=vec2(0.);
        vec2 res=vec2(0.);
        float scale=8.;

        for(int i=0;i<5;i++){
          uv=rotate(uv,1.);
          acc=rotate(acc,1.);

          vec2 layer=uv*scale+float(i)+acc-t;

          acc+=sin(layer)+2.4*p;

          res+=(.5+.5*cos(layer))/scale;

          scale*=1.3;
        }

        return res.x+res.y;
      }

      void main(){

        vec2 uv=.5*vUv;
        uv.x*=u_ratio;

        vec2 pointer=vUv-u_pointer;
        pointer.x*=u_ratio;

        float p=clamp(length(pointer),0.,1.);
        p=.5*pow(1.-p,2.);

        float t=.001*u_time;

        float n=neuro(uv,t,p);

        n=1.2*pow(n,3.);
        n+=pow(n,8.);
        n=max(.0,n-.5);

        n*=1.-length(vUv-.5);

        vec3 color=vec3(0.0,0.65,0.85);

        gl_FragColor=vec4(color*n,n);
      }
    `;

    /* ---------- SHADER COMPILER ---------- */

    const compile = (src: string, type: number) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(vertex, gl.VERTEX_SHADER));
    gl.attachShader(program, compile(fragment, gl.FRAGMENT_SHADER));
    gl.linkProgram(program);
    gl.useProgram(program);

    /* ---------- BUFFER ---------- */

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const pos = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "u_time");
    const uRatio = gl.getUniformLocation(program, "u_ratio");
    const uPointer = gl.getUniformLocation(program, "u_pointer");

    /* ---------- RESIZE ---------- */

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.uniform1f(uRatio, canvas.width / canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    /* ---------- RENDER LOOP ---------- */

    const render = (t: number) => {

      pointer.current.x += (pointer.current.tx - pointer.current.x) * 0.15;
      pointer.current.y += (pointer.current.ty - pointer.current.y) * 0.15;

      gl.uniform1f(uTime, t);

      gl.uniform2f(
        uPointer,
        pointer.current.x / window.innerWidth,
        1 - pointer.current.y / window.innerHeight
      );

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      raf.current = requestAnimationFrame(render);
    };

    raf.current = requestAnimationFrame(render);

    /* ---------- POINTER ---------- */

    const move = (e: PointerEvent) => {
      pointer.current.tx = e.clientX;
      pointer.current.ty = e.clientY;
    };

    window.addEventListener("pointermove", move);

    return () => {
      cancelAnimationFrame(raf.current!);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };

  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 w-full h-full pointer-events-none opacity-60 ${className}`}
    />
  );
};

export default InteractiveNeuralVortex;