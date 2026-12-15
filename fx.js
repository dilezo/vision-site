/* Vision: dithered-pixel background for the whole page (WebGL, no dependencies).
   The canvas covers the full document and scrolls natively with it. It is rendered at
   one pixel per 5 px cell and scaled up with `image-rendering: pixelated`; a CSS mask
   (styles.css, .fx-bg) cuts each cell into a small square. */
(() => {
  "use strict";

  // ~5 css px per cell, snapped to a whole number of device pixels so that the canvas pixels
  // and the CSS mask holes line up exactly on scaled screens (125%, 150%, 175%...)
  const BASE_CELL = 5;
  let CELL = BASE_CELL;

  const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

  const FRAG = `precision highp float;
uniform vec2 r;       // canvas size (cells)
uniform float t;      // time (s)
uniform vec2 vp;      // viewport size (css px)
uniform float pageH;  // page height (css px)
uniform float heroB;  // bottom of the hero, page y (css px)
uniform float groundY;// bottom of the closing block, page y (css px)
uniform vec3 eye;     // eye center, page x/y (css px, y down) and logo unit; z = 0 when absent
uniform float cell;   // css px per cell
uniform float side;   // where the hero flow starts, in viewport width (0..1)
uniform float gain;   // overall strength
uniform vec2 look;    // iris offset in logo units (follows the mouse)
uniform vec3 cDim;    // dithered color, dark end
uniform vec3 cLit;    // dithered color, bright end

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}
float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(0.5,a.y*0.75)));}
float b4(vec2 a){return b2(0.5*a)*0.25+b2(a);}
float b8(vec2 a){return b4(0.5*a)*0.25+b2(a);}

float blob(vec2 cc, vec2 c, float rad, vec2 P){
  vec2 q=(cc-c)/rad;
  float dd=length(q*vec2(0.85,1.25))+(fbm(P*2.6+vec2(t*0.06,-t*0.05))-0.5)*0.9;
  return smoothstep(1.0,0.15,dd)*(0.55+0.65*fbm(P*3.4+vec2(-t*0.11,t*0.07)));
}

void main(){
  float H=vp.y;
  // cell index in page space, y down
  vec2 cid=vec2(floor(gl_FragCoord.x), r.y-1.0-floor(gl_FragCoord.y));
  vec2 cc=(cid+0.5)*cell;
  vec2 P=cc/H;
  float ux=cc.x/vp.x;

  // eye, in the proportions of the logo
  float eyeLum=0.0;
  float clear=1.0;
  if(eye.z>0.0){
    float u=eye.z/H;
    vec2 q=vec2(cc.x-eye.x, eye.y-cc.y)/H;
    float ew=16.0*u, eh=5.25*u;
    float lid=eh*(1.0-pow(q.x/ew,2.0));
    float inside=step(abs(q.y),lid)*step(abs(q.x),ew);
    float edge=smoothstep(1.1*u,0.3*u,abs(abs(q.y)-max(lid,0.0)))*step(abs(q.x),ew+u);
    float by=3.0*u+4.875*u*(1.0-pow(q.x/(15.0*u),2.0));
    float brow=smoothstep(0.8*u,0.2*u,abs(q.y-by))*step(abs(q.x),15.0*u);
    vec2 iq=q-look*u;
    float ir=length(iq);
    float iris=smoothstep(5.6*u,5.1*u,ir)*(0.78+0.2*fbm(vec2(atan(iq.y,iq.x)*2.0,ir/u*0.6)));
    float pupil=step(abs(iq.x)/(1.45*u)+abs(iq.y)/(4.8*u),1.0);
    eyeLum=max(inside*0.1,iris*(1.0-pupil));
    eyeLum=max(eyeLum,edge*0.95);
    eyeLum=max(eyeLum,brow*0.85);
    clear=smoothstep(0.9,1.4,length(q/vec2(ew*1.05,ew*0.62)));
  }

  // flow texture shared by every mass: drifts across and undulates
  vec2 fp=vec2(P.x*1.6-t*0.09,P.y*2.4);
  vec2 warp=vec2(fbm(fp+vec2(t*0.11,0.0)),fbm(fp+vec2(3.1,t*0.08)));
  float flow=fbm(fp+warp*1.3+vec2(t*0.07,-t*0.05));
  flow*=0.55+0.55*sin(fp.y*0.9+t*0.25+warp.x*2.0);

  // 1. around the eye: right side of the hero, fading softly into the page
  float hero=smoothstep(side,side+0.4,ux+0.08*sin(fp.y*0.7+t*0.3));
  hero*=smoothstep(heroB+0.45*H,heroB-0.15*H,cc.y);
  hero*=flow*0.95;

  // 2. two masses that wander through the whole page
  float span=max(pageH-H,1.0);
  vec2 c1=vec2(vp.x*(0.78+0.16*sin(t*0.047+1.3)), 0.5*H+span*(0.5+0.5*sin(t*0.019-0.9)));
  vec2 c2=vec2(vp.x*(0.2+0.16*sin(t*0.039+4.0)), 0.5*H+span*(0.5+0.5*sin(t*0.016+2.2)));
  float wander=max(blob(cc,c1,0.55*H,P),blob(cc,c2,0.45*H,P)*0.85)*0.8;
  wander*=mix(0.45,1.0,smoothstep(0.18,0.38,abs(ux-0.5)));

  // 3. ground at the bottom of the closing block
  float ground=flow*smoothstep(groundY-0.75*H,groundY,cc.y)*step(cc.y,groundY)*smoothstep(0.42,0.82,ux)*1.6;

  // capped so the background stays airy: at most about a third of the cells light up
  float field=min(max(max(hero,wander),ground)*gain,0.6)*clear;
  float lum=clamp(max(eyeLum,field),0.0,1.0);
  float on=step(0.12,lum)*step(b8(cid)+0.001,lum*lum*1.1);
  vec3 col=mix(cDim,cLit,lum)*on;
  gl_FragColor=vec4(col,1.0);
}`;

  const canvas = document.getElementById("fx");
  if (!canvas) return;
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
  if (!gl) return;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = {};
  ["r", "t", "vp", "pageH", "heroB", "groundY", "eye", "cell", "side", "gain", "look", "cDim", "cLit"].forEach(
    (k) => (u[k] = gl.getUniformLocation(prog, k))
  );

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const eyeBox = document.getElementById("hero-eye");
  const hero = document.querySelector(".hero");
  const closing = document.querySelector(".closing");
  const drawer = document.querySelector(".hero .drawer");
  const root = document.documentElement;

  // Layout values only change on resize or reflow, so measure them there, not every frame.
  const layout = { vw: 0, vh: 0, pageH: 0, heroB: 0, groundY: 0, eye: [0, 0, 0] };
  function measure() {
    const sy = window.scrollY;
    layout.vw = root.clientWidth;
    layout.vh = window.innerHeight;
    // size the canvas from the content, not from itself
    const prevH = canvas.style.height;
    canvas.style.height = "0px";
    layout.pageH = root.scrollHeight;
    const dpr = window.devicePixelRatio || 1;
    const cell = Math.max(1, Math.round(BASE_CELL * dpr)) / dpr;
    const cellChanged = cell !== CELL;
    if (cellChanged) {
      CELL = cell;
      canvas.style.setProperty("--cell-size", cell + "px");
    }
    const cols = Math.ceil(layout.vw / CELL);
    const rows = Math.ceil(layout.pageH / CELL);
    // resizing wipes the canvas: only do it when the size really changes
    if (cellChanged || canvas.width !== cols || canvas.height !== rows) {
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = cols * CELL + "px";
      canvas.style.height = rows * CELL + "px";
    } else {
      canvas.style.height = prevH;
    }
    // the open CLI drawer must not move the background: measure as if it were closed
    let extra = 0;
    if (drawer && drawer.open) {
      const sum = drawer.querySelector("summary");
      extra = drawer.getBoundingClientRect().height - (sum ? sum.getBoundingClientRect().height : 0);
    }
    layout.span = layout.pageH - extra;
    layout.heroB = hero ? hero.getBoundingClientRect().bottom + sy - extra : 0;
    layout.groundY = closing ? closing.getBoundingClientRect().bottom + sy : 0;
    layout.eye = [0, 0, 0];
    if (eyeBox) {
      const b = eyeBox.getBoundingClientRect();
      if (b.width > 10) {
        const unit = b.width / 36;
        layout.eye = [b.left + b.width / 2, b.top + sy + b.height / 2 + 1.7 * unit, unit];
      }
    }
  }

  // Theme: red by default, blue while <html> has .theme-blue (set by app.js). Colors fade.
  const RED = { dim: [0.5, 0.1, 0.04], lit: [1.0, 0.45, 0.3] };
  const BLUE = { dim: [0.05, 0.3, 0.6], lit: [0.3, 0.75, 1.0] };
  let themeMix = root.classList.contains("theme-blue") ? 1 : 0;
  const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

  // The iris follows the mouse; without a mouse it drifts slowly on its own.
  const mouse = { x: 0, y: 0, active: false };
  const look = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  }, { passive: true });
  document.addEventListener("pointerleave", () => (mouse.active = false));

  function updateLook(time) {
    // idle scan, left to right (also used once the command is copied)
    let tx = Math.sin(time * 0.75) * 1.3;
    let ty = Math.cos(time * 0.45) * 0.45;
    // once the command is copied, the eye goes back to its idle left-right scan
    if (mouse.active && layout.eye[2] > 0 && !root.classList.contains("copied")) {
      const ex = layout.eye[0];
      const ey = layout.eye[1] - window.scrollY;
      const dx = (mouse.x - ex) / 320;
      const dy = (mouse.y - ey) / 320;
      tx = Math.max(-1, Math.min(1, dx)) * 1.6;
      ty = -Math.max(-1, Math.min(1, dy)) * 0.7;
    }
    look.x += (tx - look.x) * 0.12;
    look.y += (ty - look.y) * 0.12;
  }

  function draw(time) {
    updateLook(time);
    const target = root.classList.contains("theme-blue") ? 1 : 0;
    themeMix += (target - themeMix) * 0.08;
    gl.uniform2f(u.look, look.x, look.y);
    gl.uniform3fv(u.cDim, lerp3(RED.dim, BLUE.dim, themeMix));
    gl.uniform3fv(u.cLit, lerp3(RED.lit, BLUE.lit, themeMix));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.r, canvas.width, canvas.height);
    gl.uniform1f(u.t, time);
    gl.uniform2f(u.vp, layout.vw, layout.vh);
    gl.uniform1f(u.pageH, layout.span || layout.pageH);
    gl.uniform1f(u.heroB, layout.heroB);
    gl.uniform1f(u.groundY, layout.groundY);
    gl.uniform3f(u.eye, layout.eye[0], layout.eye[1], layout.eye[2]);
    const narrow = layout.vw <= 1080;
    gl.uniform1f(u.cell, CELL);
    gl.uniform1f(u.side, narrow ? 0.2 : 0.46);
    gl.uniform1f(u.gain, narrow ? 0.85 : 1.0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  let simTime = 0;
  let queued = false;
  const remeasure = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      measure();
      // redraw at once so the wiped canvas is never shown empty
      draw(reduced ? 12 : simTime);
    });
  };
  measure();
  window.addEventListener("resize", remeasure);
  // screen scaling can change without a resize (window moved to another monitor)
  const watchDpr = () => {
    const mq = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    mq.addEventListener("change", () => { remeasure(); watchDpr(); }, { once: true });
  };
  watchDpr();
  new ResizeObserver(remeasure).observe(document.body);
  if (document.fonts) document.fonts.ready.then(remeasure);

  if (reduced) {
    // no animation: jump straight to the theme color when it changes
    const still = () => {
      themeMix = root.classList.contains("theme-blue") ? 1 : 0;
      draw(12);
    };
    still();
    new MutationObserver(still).observe(root, { attributes: true, attributeFilter: ["class"] });
    return;
  }
  // Animation time runs a bit slower in the blue theme (eased through themeMix).
  let last = performance.now();
  const loop = () => {
    const now = performance.now();
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    simTime += dt * (1 - 0.4 * themeMix);
    if (!document.hidden) draw(simTime);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
