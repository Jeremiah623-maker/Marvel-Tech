import { useEffect, useRef } from 'react';

/*
  MARVEL TECH IMMERSIVE ENGINE — custom WebGL, no library.
  Layer 1: subtle fragment-shader ambience
  Layer 2: 1,800-point gold particle globe with latitude/longitude lattice
  Layer 3: glowing great-circle network arcs with travelling pulses
  Layer 4: flowing energy ribbons + deep starfield, mouse-orbit parallax
*/
export function Hero3DCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const coarse=matchMedia('(pointer: coarse)').matches;
    const saveData=!!(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
    const low=coarse||innerWidth<1024||saveData||(navigator.hardwareConcurrency||8)<=4;
    const gl = canvas.getContext('webgl', { alpha:true, antialias:false, depth:false, stencil:false, preserveDrawingBuffer:false, powerPreference:low?'low-power':'high-performance' });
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
       float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<3;i++){v+=a*noise(p);p=p*2.03+vec2(17.3,9.1);a*=.52;}return v;}
       void main(){
         vec2 uv=vUv; vec2 p=vec2((uv.x-.5)*uAspect,uv.y-.5);
         vec2 m=vec2((uMouse.x-.5)*uAspect,uMouse.y-.5);
         float t=uT*.022;
         vec2 warp=vec2(fbm(p*1.7+t),fbm(p*1.7-t+4.7));
         float neb=fbm(p*2.2+warp*1.65+vec2(t*.7,-t*.45));
         float neb2=noise(p*4.6-warp*2.1-t);
         vec3 col=vec3(.012,.011,.010);
         col+=vec3(.48,.32,.11)*pow(neb,2.6)*.42;
         col+=vec3(.95,.72,.34)*pow(neb2,4.2)*.22;
         col+=vec3(.20,.13,.045)*smoothstep(.85,.05,length(p-vec2(.72,.08)))*.55;
         float md=length(p-m);
         col+=vec3(.85,.62,.25)*exp(-md*md*5.5)*.10;
         col+=vec3(1.,.84,.48)*exp(-md*md*34.)*.05;
         /* perspective horizon grid, lower third */
         float horizon=smoothstep(.34,.10,uv.y);
         vec2 gp=vec2(p.x/(.16+abs(uv.y-.06)),1./(.10+abs(uv.y-.02)));
         float grid=(smoothstep(.965,1.,sin(gp.x*7.)) + smoothstep(.94,1.,sin(gp.y*2.2+uT*.18)))*horizon;
         col+=vec3(.78,.58,.24)*grid*.045;
         float vig=smoothstep(1.25,.25,length(p));
         gl_FragColor=vec4(col*(.30+.70*vig),.78);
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
         float breathe=1.0+0.007*sin(uT*.55+aPhase*6.2831);
         pos*=breathe;
         float spin=uMode>2.5?uT*.008:(uMode>1.5?uT*.045:uT*.07);
         pos=rotY(spin+uMouse.x*.35)*rotX(.42+uMouse.y*.22+sin(uT*.09)*.025)*pos;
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
    const globe:Arr=[]; const N=low?650:1500,R=1.58,GA=Math.PI*(3-Math.sqrt(5));
    const spherePt=(i:number,n:number,r:number)=>{const y=1-(i/(n-1))*2;const rad=Math.sqrt(Math.max(0,1-y*y));const th=GA*i;return [Math.cos(th)*rad*r,y*r,Math.sin(th)*rad*r];};
    for(let i=0;i<N;i++){const p=spherePt(i,N,R);const hot=rnd()>.93;push(globe,p,hot?WHITE:(rnd()>.72?PALE:GOLD),hot?3.2:1.5+rnd()*1.4,rnd());}
    /* inner core points */
    const CORE=low?90:220;for(let i=0;i<CORE;i++){const p=spherePt(i,CORE,.72);push(globe,p,PALE,1.2+rnd()*1.0,rnd());}

    /* lat/long lattice */
    const lattice:Arr=[];const SEG=low?64:120;
    for(let lat=-75;lat<=75;lat+=(low?30:15)){const ph=lat*Math.PI/180;for(let i=0;i<SEG;i++){const pt=(k:number)=>{const th=k/SEG*Math.PI*2;return [Math.cos(th)*Math.cos(ph)*R,Math.sin(ph)*R,Math.sin(th)*Math.cos(ph)*R];};push(lattice,pt(i),DEEP,1,i/SEG);push(lattice,pt(i+1),DEEP,1,(i+1)/SEG);}}
    for(let lon=0;lon<180;lon+=(low?30:15)){const th=lon*Math.PI/180;for(let i=0;i<SEG;i++){const pt=(k:number)=>{const ph=k/SEG*Math.PI*2;return [Math.cos(ph)*Math.cos(th)*R,Math.sin(ph)*R,Math.cos(ph)*Math.sin(th)*R];};push(lattice,pt(i),GOLD,1,i/SEG);push(lattice,pt(i+1),GOLD,1,(i+1)/SEG);}}

    /* network arcs between globe cities + node points */
    const arcs:Arr=[],nodes:Arr=[];
    const cities:number[][]=[];
    for(let i=0;i<(low?10:16);i++){const th=rnd()*Math.PI*2,ph=Math.acos(2*rnd()-1);cities.push([Math.sin(ph)*Math.cos(th)*R,Math.cos(ph)*R,Math.sin(ph)*Math.sin(th)*R]);}
    cities.forEach((c,i)=>push(nodes,c,WHITE,4.5,i/16));
    for(let i=0;i<cities.length;i++){for(let j=i+1;j<cities.length;j++){
      const a=cities[i],b=cities[j];const d=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
      if(d<1.15||d>2.75||rnd()>.28)continue;
      const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];const ml=Math.hypot(...mid)||1;
      const lift=R+.28+d*.22;const ctrl=mid.map(v=>v/ml*lift);
      const ASEG=low?28:48;for(let k=0;k<ASEG;k++){const pt=(s:number)=>{const u=1-s;return [u*u*a[0]+2*u*s*ctrl[0]+s*s*b[0],u*u*a[1]+2*u*s*ctrl[1]+s*s*b[1],u*u*a[2]+2*u*s*ctrl[2]+s*s*b[2]];};
        push(arcs,pt(k/ASEG),PALE,1,k/56);push(arcs,pt((k+1)/ASEG),PALE,1,(k+1)/56);}
    }}
    /* orbit rings */
    const rings:Arr=[];
    [[2.05,1.18,.4],[2.34,1.38,-.7],[1.86,.82,1.9]].forEach(([r,tilt,rot],ri)=>{
      const RSEG=low?96:180;for(let i=0;i<RSEG;i++){const pt=(k:number)=>{const a=k/RSEG*Math.PI*2;let x=Math.cos(a)*r,y=Math.sin(a)*r;
        const y2=y*Math.cos(tilt),z2=y*Math.sin(tilt);
        return [x*Math.cos(rot)-y2*Math.sin(rot),x*Math.sin(rot)+y2*Math.cos(rot),z2];};
        push(rings,pt(i),ri===1?DEEP:GOLD,1,i/RSEG);push(rings,pt(i+1),ri===1?DEEP:GOLD,1,(i+1)/RSEG);}
    });
    /* flowing energy ribbons */
    const ribbons:Arr=[];
    for(let band=0;band<(low?2:3);band++){const y0=-1.55+band*.58,amp=.20+band*.045,freq=1.15+band*.22;
      const BSEG=low?80:150;for(let i=0;i<BSEG;i++){const pt=(k:number)=>{const x=-3.6+k/BSEG*7.2;return [x,y0+Math.sin(x*freq+band*1.7)*amp,Math.cos(x*.8+band)*.55-0.4];};
        push(ribbons,pt(i),band%2?GOLD:PALE,1,i/BSEG);push(ribbons,pt(i+1),band%2?GOLD:PALE,1,(i+1)/BSEG);}}
    /* starfield */
    const stars:Arr=[];
    for(let i=0;i<(low?200:450);i++){push(stars,[(rnd()-.5)*11,(rnd()-.5)*6.4,-1-rnd()*4],rnd()>.88?WHITE:GOLD,.8+rnd()*1.4,rnd());}

    const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const make=(data:Arr,mode:number,alpha:number,umode:number)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return{b,n:data.length/8,mode,alpha,umode};};
    const bufs=[make(stars,gl.POINTS,.20,3),make(ribbons,gl.LINES,.12,2),make(lattice,gl.LINES,.13,2),
      make(globe,gl.POINTS,.58,0),make(rings,gl.LINES,.26,2),make(arcs,gl.LINES,.48,1),make(nodes,gl.POINTS,.75,0)];

    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mx=.72,my=.42,tx=.72,ty=.42,raf=0,visible=true,last=0,started=false;
    const frameMs=low?1000/24:1000/30;
    /* cache locations once */
    const U={bgT:gl.getUniformLocation(bg,'uT'),bgM:gl.getUniformLocation(bg,'uMouse'),bgA:gl.getUniformLocation(bg,'uAspect'),
      gT:gl.getUniformLocation(geo,'uT'),gM:gl.getUniformLocation(geo,'uMouse'),gA:gl.getUniformLocation(geo,'uAspect'),
      gOff:gl.getUniformLocation(geo,'uOff'),gScale:gl.getUniformLocation(geo,'uScale'),
      gAlpha:gl.getUniformLocation(geo,'uAlpha'),gMode:gl.getUniformLocation(geo,'uMode')};
    const A={bgP:gl.getAttribLocation(bg,'aP'),pos:gl.getAttribLocation(geo,'aPos'),col:gl.getAttribLocation(geo,'aCol'),
      size:gl.getAttribLocation(geo,'aSize'),phase:gl.getAttribLocation(geo,'aPhase')};
    const draw=(ms:number)=>{
      const t=reduced?2.4:ms*.001; mx+=(tx-mx)*.03; my+=(ty-my)*.03;
      const aspect=canvas.width/Math.max(canvas.height,1),wide=innerWidth>=1024;
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
      /* shader backdrop */
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(bg);
      gl.bindBuffer(gl.ARRAY_BUFFER,quad);
      const aP=A.bgP;gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,2,gl.FLOAT,false,0,0);
      gl.uniform1f(U.bgT,t);
      gl.uniform2f(U.bgM,mx,my);
      gl.uniform1f(U.bgA,aspect);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disableVertexAttribArray(aP);
      /* geometry, additive glow */
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.useProgram(geo);
      const aPos=A.pos,aCol=A.col,aSize=A.size,aPhase=A.phase;
      gl.uniform1f(U.gT,t);
      gl.uniform2f(U.gM,mx-.5,my-.5);
      gl.uniform1f(U.gA,aspect);
      gl.uniform1f(U.gOff,wide?1.08:.55);
      gl.uniform1f(U.gScale,wide?1.0:.92);
      for(const buf of bufs){gl.bindBuffer(gl.ARRAY_BUFFER,buf.b);
        [aPos,aCol,aSize,aPhase].forEach(a=>gl.enableVertexAttribArray(a));
        gl.vertexAttribPointer(aPos,3,gl.FLOAT,false,32,0);gl.vertexAttribPointer(aCol,3,gl.FLOAT,false,32,12);
        gl.vertexAttribPointer(aSize,1,gl.FLOAT,false,32,24);gl.vertexAttribPointer(aPhase,1,gl.FLOAT,false,32,28);
        gl.uniform1f(U.gAlpha,buf.alpha);
        gl.uniform1f(U.gMode,buf.umode);
        gl.drawArrays(buf.mode,0,buf.n);}
    };
    const onMove=(e:PointerEvent)=>{tx=e.clientX/innerWidth;ty=1-e.clientY/innerHeight;};
    const fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
    if(fine&&!reduced)addEventListener('pointermove',onMove,{passive:true});
    let resizeRaf=0;
    const resize=()=>{cancelAnimationFrame(resizeRaf);resizeRaf=requestAnimationFrame(()=>{
      const dpr=Math.min(devicePixelRatio||1,low?1:1.25);const r=canvas.getBoundingClientRect();
      const w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);if(reduced)draw(2400);}
    });};
    const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
    const loop=(ms:number)=>{raf=0;if(!visible||document.hidden||reduced)return;
      if(ms-last>=frameMs){last=ms;draw(ms);}raf=requestAnimationFrame(loop);};
    const kick=()=>{if(started&&!raf&&visible&&!document.hidden&&!reduced)raf=requestAnimationFrame(loop);};
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting&&e.intersectionRatio>.12;if(visible)kick();else if(raf){cancelAnimationFrame(raf);raf=0;}},{threshold:[0,.12,.25]});
    io.observe(canvas);
    const onVis=()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else kick();};
    document.addEventListener('visibilitychange',onVis);
    /* start after first paint so hero text/CTAs stay responsive */
    const startRaf=requestAnimationFrame(()=>requestAnimationFrame(()=>{started=true;if(reduced)draw(2400);else kick();}));
    return()=>{cancelAnimationFrame(raf);cancelAnimationFrame(resizeRaf);cancelAnimationFrame(startRaf);
      if(fine&&!reduced)removeEventListener('pointermove',onMove);
      document.removeEventListener('visibilitychange',onVis);io.disconnect();ro.disconnect();};
  },[]);
  return <canvas ref={ref} aria-hidden="true" data-hero-webgl="immersive-globe-network"
    className="pointer-events-none absolute inset-0 z-[1] h-full w-full" />;
}
