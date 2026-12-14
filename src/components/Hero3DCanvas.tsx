import { useEffect, useRef } from 'react';

/*
  MARVEL TECH IMMERSIVE ENGINE — custom WebGL, no library.
  Layer 1: fragment-shader nebula / energy field / horizon grid / mouse glow
  Layer 2: 4,200-point gold particle globe with latitude/longitude lattice
  Layer 3: glowing great-circle network arcs with travelling pulses
  Layer 4: flowing energy ribbons + deep starfield, mouse-orbit parallax
*/
export function Hero3DCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha:true, antialias:true, powerPreference:'high-performance' });
    if (!gl) return;
    const compile=(t:number,s:string)=>{const sh=gl.createShader(t)!;gl.shaderSource(sh,s);gl.compileShader(sh);return sh;};
    const program=(vs:string,fs:string)=>{const pr=gl.createProgram()!;gl.attachShader(pr,compile(gl.VERTEX_SHADER,vs));gl.attachShader(pr,compile(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);return gl.getProgramParameter(pr,gl.LINK_STATUS)?pr:null;};

    /* ---------- fullscreen shader ---------- */
    const bg=program(
      `attribute vec2 aP; varying vec2 vUv; void main(){vUv=aP*.5+.5; gl_Position=vec4(aP,0.,1.);}`,
      `precision highp float; varying vec2 vUv; uniform float uT; uniform vec2 uMouse; uniform float uAspect;
       float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
       float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
         return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
       float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(17.3,9.1);a*=.52;}return v;}
       void main(){
         vec2 uv=vUv; vec2 p=vec2((uv.x-.5)*uAspect,uv.y-.5);
         vec2 m=vec2((uMouse.x-.5)*uAspect,uMouse.y-.5);
         float t=uT*.055;
         vec2 warp=vec2(fbm(p*1.7+t),fbm(p*1.7-t+4.7));
         float neb=fbm(p*2.2+warp*1.65+vec2(t*.7,-t*.45));
         float neb2=fbm(p*4.6-warp*2.1-t);
         vec3 col=vec3(.012,.011,.010);
         col+=vec3(.48,.32,.11)*pow(neb,2.6)*1.25;
         col+=vec3(.95,.72,.34)*pow(neb2,4.2)*.75;
         col+=vec3(.20,.13,.045)*smoothstep(.85,.05,length(p-vec2(.72,.08)));
         float md=length(p-m);
         col+=vec3(.85,.62,.25)*exp(-md*md*5.5)*.34;
         col+=vec3(1.,.84,.48)*exp(-md*md*34.)*.22;
         /* perspective horizon grid, lower third */
         float horizon=smoothstep(.34,.10,uv.y);
         vec2 gp=vec2(p.x/(.16+abs(uv.y-.06)),1./(.10+abs(uv.y-.02)));
         float grid=(smoothstep(.965,1.,sin(gp.x*7.)) + smoothstep(.94,1.,sin(gp.y*2.2+uT*.55)))*horizon;
         col+=vec3(.78,.58,.24)*grid*.16;
         float vig=smoothstep(1.25,.25,length(p));
         gl_FragColor=vec4(col*(.35+.85*vig),.92);
       }`);
    /* ---------- geometry program ---------- */
    const geo=program(
      `attribute vec3 aPos; attribute vec3 aCol; attribute float aSize; attribute float aPhase;
       uniform float uT; uniform vec2 uMouse; uniform float uAspect; uniform float uOff; uniform float uScale; uniform float uMode;
       varying vec3 vCol; varying float vA; varying float vPhase;
       mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
       mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
       void main(){
         vec3 pos=aPos;
         float breathe=1.0+0.018*sin(uT*1.15+aPhase*6.2831);
         pos*=breathe;
         float spin=uMode>2.5?uT*.018:(uMode>1.5?uT*.10:uT*.16);
         pos=rotY(spin+uMouse.x*.85)*rotX(.42+uMouse.y*.55+sin(uT*.18)*.06)*pos;
         float z=pos.z+5.4;
         vec2 xy=vec2((pos.x+uOff)/uAspect,pos.y)*uScale*2.55/z;
         gl_Position=vec4(xy,0.,1.);
         float depth=clamp(1.65-z*.16,.18,1.15);
         vA=depth; vCol=aCol; vPhase=aPhase;
         gl_PointSize=aSize*(3.4/z)*(uMode<.5?1.0:1.25);
       }`,
      `precision highp float; varying vec3 vCol; varying float vA; varying float vPhase;
       uniform float uT; uniform float uAlpha; uniform float uMode;
       void main(){
         float a=uAlpha*vA;
         if(uMode<.5){ vec2 d=gl_PointCoord-.5; float r=length(d);
           a*=smoothstep(.5,.05,r); a+=smoothstep(.16,.0,r)*.55*uAlpha; }
         else if(uMode<1.5){ float pulse=.45+.55*pow(.5+.5*sin(uT*2.6-vPhase*18.85),3.);
           a*=pulse; }
         else if(uMode<2.5){ a*=.32+.68*pow(.5+.5*sin(uT*1.4-vPhase*12.56),2.); }
         gl_FragColor=vec4(vCol,a);
       }`);
    if(!bg||!geo) return;

    const GOLD=[.92,.70,.36],PALE=[1.,.90,.64],DEEP=[.62,.43,.18],WHITE=[1.,.97,.88];
    type Arr=number[];
    const push=(a:Arr,p:number[],c:number[],s=2,ph=0)=>a.push(p[0],p[1],p[2],c[0],c[1],c[2],s,ph);
    let seed=987654321; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};

    /* particle globe — fibonacci sphere */
    const globe:Arr=[]; const N=4200,R=1.58,GA=Math.PI*(3-Math.sqrt(5));
    const spherePt=(i:number,n:number,r:number)=>{const y=1-(i/(n-1))*2;const rad=Math.sqrt(Math.max(0,1-y*y));const th=GA*i;return [Math.cos(th)*rad*r,y*r,Math.sin(th)*rad*r];};
    for(let i=0;i<N;i++){const p=spherePt(i,N,R);const hot=rnd()>.93;push(globe,p,hot?WHITE:(rnd()>.72?PALE:GOLD),hot?4.6:2.1+rnd()*2.2,rnd());}
    /* inner core points */
    for(let i=0;i<700;i++){const p=spherePt(i,700,.72);push(globe,p,PALE,1.7+rnd()*1.6,rnd());}

    /* lat/long lattice */
    const lattice:Arr=[];
    for(let lat=-75;lat<=75;lat+=15){const ph=lat*Math.PI/180;for(let i=0;i<140;i++){const pt=(k:number)=>{const th=k/140*Math.PI*2;return [Math.cos(th)*Math.cos(ph)*R,Math.sin(ph)*R,Math.sin(th)*Math.cos(ph)*R];};push(lattice,pt(i),DEEP,1,i/140);push(lattice,pt(i+1),DEEP,1,(i+1)/140);}}
    for(let lon=0;lon<180;lon+=15){const th=lon*Math.PI/180;for(let i=0;i<140;i++){const pt=(k:number)=>{const ph=k/140*Math.PI*2;return [Math.cos(ph)*Math.cos(th)*R,Math.sin(ph)*R,Math.cos(ph)*Math.sin(th)*R];};push(lattice,pt(i),GOLD,1,i/140);push(lattice,pt(i+1),GOLD,1,(i+1)/140);}}

    /* network arcs between globe cities + node points */
    const arcs:Arr=[],nodes:Arr=[];
    const cities:number[][]=[];
    for(let i=0;i<26;i++){const th=rnd()*Math.PI*2,ph=Math.acos(2*rnd()-1);cities.push([Math.sin(ph)*Math.cos(th)*R,Math.cos(ph)*R,Math.sin(ph)*Math.sin(th)*R]);}
    cities.forEach((c,i)=>push(nodes,c,WHITE,7,i/26));
    for(let i=0;i<cities.length;i++){for(let j=i+1;j<cities.length;j++){
      const a=cities[i],b=cities[j];const d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
      if(d<1.15||d>2.75||rnd()>.42)continue;
      const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];const ml=Math.hypot(...mid)||1;
      const lift=R+.28+d*.22;const ctrl=mid.map(v=>v/ml*lift);
      for(let k=0;k<56;k++){const pt=(s:number)=>{const u=1-s;return [u*u*a[0]+2*u*s*ctrl[0]+s*s*b[0],u*u*a[1]+2*u*s*ctrl[1]+s*s*b[1],u*u*a[2]+2*u*s*ctrl[2]+s*s*b[2]];};
        push(arcs,pt(k/56),PALE,1,k/56);push(arcs,pt((k+1)/56),PALE,1,(k+1)/56);}
    }}
    /* orbit rings */
    const rings:Arr=[];
    [[2.05,1.18,.4],[2.34,1.38,-.7],[1.86,.82,1.9]].forEach(([r,tilt,rot],ri)=>{
      for(let i=0;i<220;i++){const pt=(k:number)=>{const a=k/220*Math.PI*2;let x=Math.cos(a)*r,y=Math.sin(a)*r;
        const y2=y*Math.cos(tilt),z2=y*Math.sin(tilt);
        return [x*Math.cos(rot)-y2*Math.sin(rot),x*Math.sin(rot)+y2*Math.cos(rot),z2];};
        push(rings,pt(i),ri===1?DEEP:GOLD,1,i/220);push(rings,pt(i+1),ri===1?DEEP:GOLD,1,(i+1)/220);}
    });
    /* flowing energy ribbons */
    const ribbons:Arr=[];
    for(let band=0;band<6;band++){const y0=-1.55+band*.58,amp=.20+band*.045,freq=1.15+band*.22;
      for(let i=0;i<180;i++){const pt=(k:number)=>{const x=-3.6+k/180*7.2;return [x,y0+Math.sin(x*freq+band*1.7)*amp,Math.cos(x*.8+band)*.55-0.4];};
        push(ribbons,pt(i),band%2?GOLD:PALE,1,i/180);push(ribbons,pt(i+1),band%2?GOLD:PALE,1,(i+1)/180);}}
    /* starfield */
    const stars:Arr=[];
    for(let i=0;i<1700;i++){push(stars,[(rnd()-.5)*11,(rnd()-.5)*6.4,-1-rnd()*4],rnd()>.88?WHITE:GOLD,1.1+rnd()*2.4,rnd());}

    const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const make=(data:Arr,mode:number,alpha:number,umode:number)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return{b,n:data.length/8,mode,alpha,umode};};
    const bufs=[make(stars,gl.POINTS,.55,3),make(ribbons,gl.LINES,.34,2),make(lattice,gl.LINES,.30,2),
      make(globe,gl.POINTS,.96,0),make(rings,gl.LINES,.62,2),make(arcs,gl.LINES,.95,1),make(nodes,gl.POINTS,1,0)];

    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx=.72,my=.42,tx=.72,ty=.42,raf=0,visible=true;
    const onMove=(e:PointerEvent)=>{tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight;};
    addEventListener('pointermove',onMove,{passive:true});
    const io=new IntersectionObserver(([e])=>visible=e.isIntersecting,{threshold:.02});io.observe(canvas);
    const resize=()=>{const dpr=Math.min(devicePixelRatio||1,1.75);const r=canvas.getBoundingClientRect();
      canvas.width=Math.max(1,r.width*dpr);canvas.height=Math.max(1,r.height*dpr);gl.viewport(0,0,canvas.width,canvas.height);};
    resize();addEventListener('resize',resize);

    const draw=(ms:number)=>{
      const t=reduced?2.4:ms*.001; mx+=(tx-mx)*.055; my+=(ty-my)*.055;
      const aspect=canvas.width/Math.max(canvas.height,1),wide=innerWidth>=1024;
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
      /* shader backdrop */
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(bg);
      gl.bindBuffer(gl.ARRAY_BUFFER,quad);
      const aP=gl.getAttribLocation(bg,'aP');gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,2,gl.FLOAT,false,0,0);
      gl.uniform1f(gl.getUniformLocation(bg,'uT'),t);
      gl.uniform2f(gl.getUniformLocation(bg,'uMouse'),mx,my);
      gl.uniform1f(gl.getUniformLocation(bg,'uAspect'),aspect);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disableVertexAttribArray(aP);
      /* geometry, additive glow */
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.useProgram(geo);
      const aPos=gl.getAttribLocation(geo,'aPos'),aCol=gl.getAttribLocation(geo,'aCol'),
            aSize=gl.getAttribLocation(geo,'aSize'),aPhase=gl.getAttribLocation(geo,'aPhase');
      gl.uniform1f(gl.getUniformLocation(geo,'uT'),t);
      gl.uniform2f(gl.getUniformLocation(geo,'uMouse'),mx-.5,my-.5);
      gl.uniform1f(gl.getUniformLocation(geo,'uAspect'),aspect);
      gl.uniform1f(gl.getUniformLocation(geo,'uOff'),wide?1.02:.18);
      gl.uniform1f(gl.getUniformLocation(geo,'uScale'),wide?1.12:1.28);
      for(const buf of bufs){gl.bindBuffer(gl.ARRAY_BUFFER,buf.b);
        [aPos,aCol,aSize,aPhase].forEach(a=>gl.enableVertexAttribArray(a));
        gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,32,0);gl.vertexAttribPointer(aCol,3,gl.FLOAT,false,32,12);
        gl.vertexAttribPointer(aSize,1,gl.FLOAT,false,32,24);gl.vertexAttribPointer(aPhase,1,gl.FLOAT,false,32,28);
        gl.uniform1f(gl.getUniformLocation(geo,'uAlpha'),buf.alpha);
        gl.uniform1f(gl.getUniformLocation(geo,'uMode'),buf.umode);
        gl.drawArrays(buf.mode,0,buf.n);}
    };
    const loop=(ms:number)=>{if(visible&&!document.hidden)draw(ms);raf=requestAnimationFrame(loop);};
    if(reduced)draw(2400);else raf=requestAnimationFrame(loop);
    return()=>{cancelAnimationFrame(raf);removeEventListener('pointermove',onMove);removeEventListener('resize',resize);io.disconnect();};
  },[]);
  return <canvas ref={ref} aria-hidden="true" data-hero-webgl="immersive-globe-network"
    className="pointer-events-none absolute inset-0 z-[1] h-full w-full" />;
}
