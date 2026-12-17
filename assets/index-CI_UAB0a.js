const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./construct-DzI-SDw1.js","./worlds-BB8JB546.js","./index-BPYpZsyI.js","./transfer-GwCC2Sys.js","./valleyWater-Cb0cJ283.js","./Images-CqdEYnQ4.js","./Atlas-t8wJR2cw.js","./Binary-CJeZ7UXi.js","./geometry-C7WEjjrc.js","./valley-Bmxx1rOc.js","./Discovery-CBiMkXV2.js"])))=>i.map(i=>d[i]);
import{s as b,a0 as qt,T as Pt,ac as ft,ad as le,L as J,_ as Mt,a6 as vt,R as Be,a5 as Ne,b as j,B as Z,F as $,h as me,y as Le,A as ue,K as V,v as fe,a as I,D as ge,M as N,$ as He,W as ht,Y as mt,Z as ce,w as Se,x as ut,ae as Ft,u as gt,t as Ae,af as Te,a2 as Oe,r as xt,ag as Tt,X as xe,G as ve,a4 as Ce,a8 as be,a9 as Q,ah as Et,ai as At,N as Ye,aj as yt,P as wt,V as Ee,g as Ct}from"./worlds-BB8JB546.js";import{_ as _t}from"./index-BPYpZsyI.js";import{a as bt}from"./transfer-GwCC2Sys.js";import{c as jt,a as Dt,f as Ze}from"./valleyWater-Cb0cJ283.js";import{m as Vt,v as It,c as Ot}from"./valley-Bmxx1rOc.js";import{r as Wt}from"./Discovery-CBiMkXV2.js";const ye=[25,.72,27],_e=.001,re=[53,-53*.43/.68,53*.74/.68],we=5.5,qe=we/6371e3,Ue=[re[0],re[1]+we,re[2]],zt=[-23,56,729],oe=(e,n,t=1)=>[e[0]+t*n[0],e[1]+t*n[1],e[2]+t*n[2]];function M(e,n,t,s,o,g,u,z,f=1,x=.111){return{u:e,eye:n,aim:t,fov:s,roll:o,near:g,far:u,roam:z,exposure:f,bloom:x}}function De(e,n,t){return{...e,eye:oe(n,e.eye,t),aim:oe(n,e.aim,t),near:e.near*t,far:e.far*t,roam:(e.roam??0)*t}}const Rt=e=>De(e,Ue,qe),Bt=e=>De(e,re,1),Nt=e=>De(e,ye.map(n=>-n/_e),1/_e),Ht=qt([...[M(0,[-23,56,830],[-23,56,729],53,0,.06,3600,0,1,.095),M(.068,[-23,56,827],[-23,56,729],51,-.004,.06,3600,.12,1.04,.158),M(.12,[-23,57,816],[-22.6,55,729],52,-.016,.06,3600,1.7,.86,.177),M(.2,[-21,60,790],[-18,47,709],58,-.052,.06,3600,4.5,.72,.16),M(.24,[-16,63,772],[-7,48,661],64,-.087,.06,3600,6,.78,.14),M(.42,[12,90,692],[7,54,497],62,-.058,.08,3600,11,1,.154),M(.55,[44,114,599],[40,48,363],58,.023,.1,3600,15,1.09,.16),M(.7,[24,125,527],[3,20,130],54,.063,.1,3600,25,1.2,.145),M(.85,[-9,154,426],[0,0,0],49,.012,.1,3600,27,1.25,.139),M(1,[-69,153,322],[0,0,0],45,-.091,.1,3600,26,1.12,.126),M(1.1,[-72,146,248],[0,0,0],44,-.125,.1,3600,21,1.04,.133),M(1.25,[-50,140,163],[-2,0,5],47,-.149,.089,3600,16,1,.125),M(1.38,[-12,107,102],[0,0,23],51,-.103,.056,3600,11,.969,.135),M(1.47,[15,72,81],[14,0,26],55,-.018,.035,3600,10,.914,.152),M(1.6,[34,29,59],[25,0,29],59,.101,.007,3600,4,.938,.138),M(1.69,[29,10,44],ye,61,.084,.004,3600,2,.92,.132),M(1.78,[25.7,2.12,32.1],ye,58,.011,5e-4,3600,.534,.94,.134)].map(Nt),M(1.85,[140,210,1450],[0,0,0],55,-.015,.2,2e6,108,.976,.135),M(1.89,[24,52,650],[0,0,0],51,-.025,.18,2e6,41,.972,.144),M(1.96,[-8,22,430],[4,-2,12],48,-.009,.13,2e6,27,.872,.135),M(2.02,[-12,16,330],[9,-5,28],47,.023,.09,2e6,16,.838,.13),M(2.13,[-8,11,247],[20,-8,67],49,.041,.06,2e6,6,.83,.124),M(2.22,[2,6,209],[47,-10,107],51,.014,.025,2e6,3.7,.877,.119),M(2.32,[13.8,.51,172.5],[52.2,-11.56,110],55,-.063,.012,2e6,2.3,.952,.128),M(2.356,[16.94,-2.42,162.4],[53.41,-12.41,104],57,-.081,.007,2e6,.62,.997,.127),M(2.39,[18,-4,158],[52,-13,101],58,-.092,.006,2e6,.39,1,.126),M(2.425,[18.36,-5.49,153.4],[49.6,-15.14,96],58,-.089,.007,2e6,.61,1,.126),M(2.49,[19,-8,134],[39,-20,87],56,-.063,.016,2e6,1.5,1,.121),M(2.55,[19.5,-8.5,118],[31,-17.4,52],52,-.028,.028,2e6,1.92,.859,.134),M(2.625,[22,-8.5,106],[28.4,-18.7,45],53,-.012,.029,2e6,.99,.804,.143),M(2.657,[24,-8,103],[30.25,-18.9,45],53,-.009,.029,2e6,.68,.989,.145),M(2.74,[31,-8.4,98],[34.5,-20.8,49],51,-.027,.031,2e6,2,.819,.133),M(2.84,[36,-9.4,92],[44,-27,57],46,-.061,.024,2e6,2.3,.901,.126),M(2.94,[39,-9.79,85],re,42,-.097,.019,2e6,1.8,1.037,.126),M(3,[41,-9.89,80],re,40,-.12,.018,2e6,1.4,1.08,.115),...[M(3.12,[-8.51,15.98,14.6],[-.86,0,0],43,-.118,.012,2e6,1.08,1.036,.108),M(3.25,[-2.67,8.69,8.62],[-.393,1.69,0],49,-.046,.007,2e6,.68,.978,.104),M(3.35,[1.48,4.21,5.887],[-.921,2.157,0],54,.036,.003,2e6,.34,.95,.099),M(3.42,[1.39,3.26,4.74],[-.978,2.591,.2],58,.082,.0015,2e6,.16,.953,.114),M(3.48,[.653,4.158,4.169],[-.982,4.733,.05],59,.11,.001,2e6,.079,.93,.127),M(3.53,[.198,5.218,2.47],[-.496,5.352,.08],58,.098,5e-4,2e6,.045,.909,.132),M(3.58,[.026,5.505,1.11],[-.077,5.405,.015],56,.06,3e-4,2e6,.025,.91,.123),M(3.64,[.003,5.557,.433],[.023,5.476,.045],56,-.032,87e-6,2e6,.009,.97,.104),M(3.7,[0,5.523,.107],[0,5.506,.026],58,-.066,44e-6,1.05,.004,1,.091)].map(Bt),...[M(3.745,[3080,11070,27240],[-920,4050,9700],58,-.08,22,452e3,1150,1,.092),M(3.77,[2520,6800,10580],[-621,2230,1020],60,-.092,15,325e3,612,1,.091),M(3.8,[-137,3790,6250],[-432,927,409],62,-.038,7.1,211e3,389,1,.093),M(3.83,[-620,1810,3100],[264,388,690],63,.088,5,142e3,241,1,.095),M(3.86,[-143,972,1700],[75,110,364],62,.124,3.9,89100,121,1,.092),M(3.885,[85,590,962],[56,85,171],61,.093,2.4,66811,68,1,.092),M(3.91,[112,318,604],[4,28,166],60,.041,1.42,49768,32,1,.09),M(3.94,[29,143,283],[4,20,107],58,.019,.87,34100,16,1,.089),M(3.97,[14,54,144],[-2,5.8,42],56,.004,.27,26500,7,1,.086),M(3.99,[8.23,35.8,97.94],[-3.88,5.2,37.98],55,0,.183,24200,3.38,1,.085),M(4,[8,35,96],[-4,5,37],55,0,.18,24e3,3.3,1,.085)].map(Rt)]);function ze(e){return e<1.82?{scale:_e,offset:ye}:e<3.62?{scale:1,offset:[0,0,0]}:{scale:1/qe,offset:Ue.map(n=>-n/qe)}}function Ut(e){const n=Ht(e),{scale:t,offset:s}=ze(e),o=De({u:e,...n},s,t);if(o.focus=(n.focus??1)*t,e>3.738&&e<3.858){const g=b(3.738,3.795,e)*(1-b(3.795,3.858,e));o.aim[1]+=.114*Math.hypot(...oe(o.aim,o.eye,-1))*g,o.focus*=1+.259*g}return o.exposure=(o.exposure??1)*(1-.137*b(3.488,3.517,e)*(1-b(3.518,3.553,e))),o.exposure*=1-.232*b(.098,.192,e)*(1-b(.216,.288,e)),o.seed=e<.024?1+14*b(0,.024,e):0,o}function Gt(e,n){const t=Ut(e);if(e<=2.014||e>=3.61||n>=1.13)return t;const s=1-b(.454,1.13,n),o=d=>Math.hypot(...d),g=d=>d.map(c=>c/o(d)),u=d=>g(oe(d,t.eye,-1)),z=(d,c)=>{if(c<=0)return;const v=o(oe(t.aim,t.eye,-1)),y=oe(t.eye,g(d),v);t.aim=oe(t.aim,oe(y,t.aim,-1),c*s)},f=u([0,0,0]),x=u(re),r=b(2.014,2.269,e)*(1-b(2.274,2.411,e));z(u([52,-13,151]),.476*r);const h=b(2.347,2.614,e)*(1-b(2.792,3.026,e)),p=.441+.559*b(2.684,2.902,e);z(oe(f,oe(x,f,-1),p),h),t.fov+=s*((11.1+9.3*(1-b(.341,.461,n)))*h+2.3*r);const l=b(2.334,2.644,e)*(1-b(2.71,3.268,e));t.roll=(t.roll??0)+.409*s*l;const a=b(3.237,3.396,e)*(1-b(3.516,3.61,e)),i=u(t.aim);return z([f[0],i[1],f[2]],.517*a),t}const Xt=["relief","courses","shingle","deposits","mist","jets","divides","lattice","sphere","night","estuary","cities","threads","stellar","matter","crags"];async function Je(e){return Promise.all(Xt.filter(n=>e.quality>=2||n!=="crags").map(async n=>{const t=e.asset("cosmos/"+n+".wnz"),s=await bt(t);if(!s.ok)throw Error("Could not read "+n+" field");return{name:n,file:t.startsWith("blob:")?await s.arrayBuffer():await s.blob()}}))}async function uo(e){const n={};return await Promise.all(e.map(async({name:t,file:s})=>{const g=(s instanceof ArrayBuffer?new Response(s).body:s.stream()).pipeThrough(new DecompressionStream("gzip"));n[t]=new Uint8Array(await new Response(g).arrayBuffer())})),n}async function Yt(e){const n=Je(e),t=async()=>{const o=await n,g=o.some(({file:u})=>u instanceof ArrayBuffer&&!u.byteLength);return(await _t(async()=>{const{buildFlight:u}=await import("./construct-DzI-SDw1.js");return{buildFlight:u}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]),import.meta.url)).buildFlight(g?await Je(e):o,e.quality)};if(typeof Worker>"u")return t();let s;try{s=new Worker(new URL(""+new URL("launch.worker-DfjSJ-d2.js",import.meta.url).href,import.meta.url),{type:"module"})}catch{return t()}return new Promise((o,g)=>{let u=!0;function z(){u&&(u=!1,s.terminate(),t().then(o,g))}s.onmessage=({data:f})=>{if(!f)return z();u&&(u=!1,s.terminate(),o(f))},s.onerror=f=>{f.preventDefault(),z()},s.onmessageerror=z,n.then(f=>{if(!u)return;const x=f.flatMap(({file:r})=>r instanceof ArrayBuffer?[r]:[]);try{s.postMessage({files:f,quality:e.quality},x)}catch{z()}},f=>{u=!1,s.terminate(),g(f)})})}function je(e){const n=new Z;return n.setAttribute("position",new V(e.position,3)),n.setIndex(new V(e.index,1)),n.boundingSphere=new fe(new j,1.001),n}function Ke(e,n,t,s=!1){if(e.byteLength!==t*t*t*(s?1:4))throw Error("Incomplete volume "+n);const o=new Mt(e,t,t,t);return o.name=n,o.format=s?vt:Be,o.minFilter=J,o.magFilter=J,o.wrapS=o.wrapT=o.wrapR=s?ft:Ne,o.needsUpdate=!0,o}async function Zt(e,n){const t=await bt(e.asset("cosmos/"+n+".png"));if(!t.ok)throw Error("Could not read "+n+" atlas");const s=await createImageBitmap(await t.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=new Pt(s);return o.addEventListener("dispose",()=>s.close()),o.flipY=!1,o.name=n,o.wrapS=o.wrapT=ft,o.minFilter=le,o.magFilter=J,o.anisotropy=4,o.needsUpdate=!0,o}function Ve(){return new Z().setAttribute("position",new $([-1,-1,0,3,-1,0,-1,3,0],3))}function Jt(e,n){return{jets:{value:e},progress:{value:0},epoch:{value:0},turn:{value:0},pixels:{value:0},galaxyEye:{value:new j},solarEye:{value:new j},stellarEye:{value:new j(1,1,1)},hub:{value:new j(...ye)},web:{value:new j(...zt)},webSpan:{value:1},webStrength:{value:1},galaxyStrength:{value:1},nurseryStrength:{value:0},skyStrength:{value:0},...n,quality:{value:0}}}function We(e,n){const t=new me;t.instanceCount=e.byteLength/8;const s=new Le(new Int16Array(e.buffer),4),o=new Le(e,8);return t.setAttribute("site",new ue(s,3,0,!0)),t.setAttribute("flavour",new ue(o,2,6,!0)),t.setAttribute("position",new $(new Float32Array(n*3),3)),t}const Kt=`varying vec3 site,flow;
varying vec4 plume;
void main(){
  float u=plume.x,k=clamp(u,.0,1.);
  float power=smoothstep(-.149,.057,u)*(1.-smoothstep(.351,1.239,u));
  float time=epoch*(17.9+1.482*flow.z);
  vec3 p=vec3(plume.xyz)-vec3(time/plume.w,.0,.0);
  float gust=sin(3.713*p.x+flow.z*6.41+epoch*.147);
  float center=(.051+.376*flow.y)*k-.121*k*k+.031*gust*k;
  float rise=plume.y-center;
  float side=plume.z-flow.y*u*.573;
  float radius=.041+.107*k;
  if(power<=.0||abs(rise)>2.27*radius||abs(side)>2.46*radius)discard;
  vec3 domain=p*vec3(.087,.237,.169)+vec3(.119,.441+.204*flow.z,.526);
  vec3 curl=texture(mist,domain*1.97).rgb-.5;
  vec3 noise=texture(mist,domain*4.43+curl*.021).rgb-.5;
  float flicker=dot(noise,vec3(.197,.437,.366));
  float shiver=hillFog(domain*12.17+curl*.043+noise*.014);
  vec2 d=vec2(rise,side*.816)/radius;
  d+=1.136*curl.yz+.619*noise.zx;
  float cloud=exp(-1.82*dot(d,d))*power;
  float billows=.17+.91*smoothstep(.251,.727,shiver+.38*curl.x+.447*flicker);
  float alpha=cloud*billows*flow.x*(.837+.236*gust);
  float amount=smoothstep(3.741,3.777,progress)*(1.-smoothstep(3.823,3.864,progress));
  vec3 ray=normalize(site-eyeLocal);
  float rim=pow(max(.0,dot(ray,valleySun)),4.);
  float lit=smoothstep(-.072,.078,rise+.086*curl.y+.147*k);
  vec3 ice=mix(vec3(.487,.541,.607),vec3(2.26,1.744,1.266),lit);
  ice+=rim*vec3(.921,.644,.543);
  gl_FragColor=vec4(valleyAir(ice,site),amount*(1.-exp(-alpha)));
}
`;function $t(e,n,t,s){const o=[[-2688,4782,-6816,1386,1.1,.237],[-2990,4409,-6279,653,.236,-.237],[-2016,4319,-7191,712,.547,.213],[-4704,3778,-7488,1347,.722,.316],[-1680,3797,-5472,875,.276,.096],[-672,3517,-6144,693,.399,-.21],[2304,3736,-7296,1472,.597,-.19]],g=[4,6,8,11,15,19][t],u=new Z,z=[],f=[],x=[],r=[],h=o.flatMap(([a,i,d,c,v,y],w)=>Array.from({length:g},(S,L)=>{const F=.72*((L+.5)/g-.5);return{x:a,y:i,z:d+F*c,length:c,strength:v,drift:y,j:w,w:F}}));h.sort((a,i)=>a.z-i.z);for(const{x:a,y:i,z:d,length:c,strength:v,drift:y,j:w,w:S}of h){const L=x.length/3;for(let F=0;F<2;F++)for(let T=0;T<2;T++){const U=T*1.51-.184,q=F*.697-.392;x.push(a+c*U,i+c*q,d),z.push(U,q,S,c),f.push(7.3*v/g,y,w)}r.push(L,L+1,L+2,L+2,L+1,L+3)}u.setAttribute("position",new $(x,3)),u.setAttribute("station",new $(z,4)),u.setAttribute("source",new $(f,3)),u.setIndex(r);const p=new I({uniforms:n,transparent:!0,depthWrite:!1,side:ge,vertexShader:`
    attribute vec4 station;
    attribute vec3 source;
    varying vec3 site,flow;
    varying vec4 plume;
    void main(){
      site=position;
      plume=station;
      flow=source;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:s+Kt});p.forceSinglePass=!0;const l=new N(u,p);return l.name="Spindrift · upper wind",l.renderOrder=45,e.add(l),a=>{l.visible=a>3.741&&a<3.864}}const Ge=`// The same angular front touches the sky, the cloud bank and the slopes.
uniform vec4 dawnHits[6];
uniform float dawnPower[6];
uniform int dawnCount;
float morningLight(vec3 ray){
  float light=0.;
  for(int i=0;i<dawnCount;i++){
    float separation=length(ray-dawnHits[i].xyz);
    float wave=separation-max(0.,dawnHits[i].w-.227)*.463;
    light+=dawnPower[i]*exp(-5.3*wave*wave);
  }
  return min(1.75,light);
}
`,Pe=`varying vec3 sight;
varying vec2 st;
void main(){
  st=.5*position.xy+.5;
  sight=vec3((position.xy+projectionMatrix[2].xy) /
    vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.) * mat3(viewMatrix);
  gl_Position=vec4(position.xy,1.,1.);
}
`,Qt=`precision highp sampler3D;
uniform sampler3D mist;
uniform vec3 eyeLocal;
uniform float depthPhase;
uniform float epoch,progress,pixels,turn,quality;
varying vec3 sight;
const vec3 sun=normalize(vec3(-.68,.43,-.74));
float haze(vec3 p){
  return dot(texture(mist,p).rgb,vec3(.619,.264,.117));
}
float turbulence(vec3 p){
  return .716*haze(p)+.213*haze(p*4.23)+.071*haze(p*14.91);
}
float randomize(vec2 frag){
  // Stratified offsets distribute the variance over a small reconstruction
  // footprint. There is no frame counter, so a reverse pass stays stable.
  return fract(52.982*fract(dot(frag,vec2(.06711056,.00583715))));
}
float altitude(vec3 p){return p.y+dot(p.xz,p.xz)/12742.;}
float cloud(vec3 v,float qualityPass){
  float h=altitude(v);
  float r=length(v.xz);
  // No point inside the valley opening can receive a cloud sample,
  // even under maximum warp. Skip its more expensive octaves early.
  if(h<2.902||h>13.514||r<6.31||r>=261.)return .0;
  vec3 p=v+epoch*vec3(.0087,.0004,-.0049)+vec3(.27*turn,.0,-.32*turn);
  float t=(h-2.76)/10.95;
  vec3 warp=texture(mist,p*.02319+vec3(.42,.13,.37)).xyz-.5;
  float base=smoothstep(8.11,20.3,r+warp.b*3.6)*(1.-smoothstep(75.,261.,r));
  if(base<.004)return .0;
  vec3 field=vec3(.0139,.0217,.0132)*p+.114*warp;
  float macro=haze(field+vec3(.24,.04,.713));
  float lifted=exp(-pow(abs(h-9.92)*.28,2.))*smoothstep(6.1,11.4,p.z)*(1.-smoothstep(16.,28.,p.z));
  float shape=.666*macro+.295*haze(field*2.351+.11)+.114*warp.g;
  float cover=smoothstep(.431,.628,shape+.14*lifted);
  float vertical=smoothstep(.013,.258,t)*(1.-smoothstep(.43,.968,t));
  float deck=smoothstep(.67,.829,t)*(1.-smoothstep(.828,.982,t))*smoothstep(.363,.601,warp.r+.411);
  float height=cover*vertical+.326*deck;
  if(height*base<.004)return .0;
  vec3 q=vec3(.097,.114,.097)*p+.084*warp+vec3(.314,.214,.527);
  float f=haze(q);
  float small=.5;
  if(qualityPass>.5){
    small=turbulence(q*2.461+vec3(0.,.00261*epoch,0.));
  }
  float billow=height+.942*(f-.514)+.641*(small-.5)-.27;
  return base*max(0.,billow)*smoothstep(.013,.127,height);
}
void main(){
  vec3 eye=.001*eyeLocal;
  vec3 ray=normalize(sight);
  // Exact intersection of the ray with both boundaries of the curved
  // cloud slab, measured in km in the landing tangent frame. Bound the
  // interval by the regional footprint as well, especially near grazing.
  vec2 lateral=ray.xz;
  float len=max(.00000001,dot(lateral,lateral));
  float a=len/12742.;
  float b=ray.y+dot(eye.xz,lateral)/6371.;
  float c=altitude(eye)-13.71;
  float h=b*b-4.*a*c;
  if(h<=.0||(b>=.0&&c>.0)){gl_FragColor=vec4(0.);return;}
  float r=sqrt(h);
  float start=c<.0?.0:2.*c/(-b+r);
  float finish=b>.0?-2.*c/(b+r):(-b+r)/(2.*a);
  float bed=c+10.95;
  float foot=b*b-4.*a*bed;
  if(foot>.0&&b<.0&&bed>.0)finish=min(finish,2.*bed/(-b+sqrt(foot)));
  float radial=dot(eye.xz,lateral);
  float span=radial*radial-len*(dot(eye.xz,eye.xz)-265.*265.);
  if(span<=.0){gl_FragColor=vec4(0.);return;}
  float crossRange=sqrt(span);
  start=max(start,(-radial-crossRange)/len);
  finish=min(finish,(-radial+crossRange)/len);
  float inside=1.-smoothstep(2.,40.,start);
  float stride=min(finish-start,mix(531.,73.,inside));
  if(stride<.01){gl_FragColor=vec4(0.);return;}
  float count=quality<2.5?18.+quality*6.:20.+quality*7.;
  // The lower edge of the cloud bank dissipates in a few kilometres.
  // Use the ray length inside the layer to choose the sample count.
  float local=1.-smoothstep(4.,19.,stride);
  float thin=smoothstep(3.682,3.753,progress)*local;
  count=max(9.,count*(1.-.469*thin));
  float jitter=fract(randomize(gl_FragCoord.xy)+depthPhase);
  float adapt=.8*inside*smoothstep(4.,38.,stride);
  float T=1.;
  vec3 L=vec3(0.);
  float phase=.043/pow(1.48-1.36*dot(ray,sun),1.5);
  for(int i=0;i<57;i++){
    if(float(i)>=count||T<.011)break;
    float stepIndex=float(i)/count;
    float t0=stepIndex*(1.+adapt*(stepIndex-1.));
    float stepSize=min(1.,count-float(i))/count;
    float ds=stride*stepSize*(1.+adapt*(2.*stepIndex+stepSize-1.));
    float t=start+stride*t0+jitter*ds;
    vec3 p=eye+t*ray;
    float density=cloud(p,1.);
    if(density>.001){
      float occult=quality<2.5?1.672*cloud(p+1.221*sun,.0):
                    cloud(p+.876*sun,.0)+.74*cloud(p+2.161*sun,.0);
      float upper=smoothstep(3.3,12.4,altitude(p));
      float blue=exp(-.00371*t);
      float term=exp(-2.89*occult);
      float scatter=1.-exp(-density*4.68);
      vec3 direct=vec3(1.19,.817,.458)*(.76+phase);
      vec3 fill=mix(vec3(.061,.124,.223),vec3(.343,.42,.532),upper);
      vec3 light=fill+direct*term*(.67+.52*scatter);
      light=mix(vec3(.341,.47,.64),light,blue);
      float tau=1.-exp(-density*ds*1.061);
      L+=T*light*tau;
      T*=1.-tau;
    }

  }
  // A thinner layer of suspended droplets extends below the billows.
  // Integrate its height profile along the same chord as the dense layer.
  vec3 a0=eye+start*ray;
  vec3 a1=a0+(stride*.5)*ray;
  vec3 a2=a0+stride*ray;
  vec3 h0=vec3(altitude(a0),altitude(a1),altitude(a2));
  vec3 humidity=smoothstep(2.91,6.43,h0)*(1.-smoothstep(7.12,10.72,h0));
  // Weight each sample by the true ground footprint so a grazing ray
  // never reveals the circular boundary of this local weather field.
  vec3 footprint=vec3(length(a0.xz),length(a1.xz),length(a2.xz));
  vec3 edge=1.-smoothstep(93.,264.,footprint);
  humidity*=edge*edge;
  vec3 drift=vec3(.0087,.0004,-.0049)*epoch;
  float wet=.036+.051*haze((a1+drift)*.0125+vec3(.18,.31,.253));
  float drops=wet*min(stride,39.)*dot(humidity,vec3(.16667,.66666,.16667));
  vec3 indirect=vec3(.417,.49,.577)+vec3(.348,.219,.112)*phase;
  float extinction=exp(-drops);
  L+=T*(1.-extinction)*indirect;
  T*=extinction;
  float strength=smoothstep(3.539,3.663,progress)*(1.-smoothstep(3.765,3.796,progress));
  if(dawnCount>0){
    float warmth=morningLight(ray);
    L+=warmth*(vec3(1.,.568,.241)*L*.712+vec3(.439,.229,.096)*(1.-T));
  }
  gl_FragColor=vec4(L,1.-T)*strength;
}
`;function en(e,n,t){const s=e.renderer,o=new He,g=Ve(),u=new ht(1,1,{type:s.extensions.has("EXT_color_buffer_float")?mt:ce,minFilter:J,magFilter:J,depthBuffer:!1,generateMipmaps:!1}),z={value:0},f=new N(g,new I({uniforms:{...t,depthPhase:z},vertexShader:Pe,fragmentShader:Ge+Qt,depthTest:!1,depthWrite:!1}));f.frustumCulled=!1,o.add(f);const x=new N(g,f.material);x.visible=!1,x.name="Clouds · preflight",n.add(x);const r=new N(g,new I({uniforms:{air:{value:u.texture}},vertexShader:Pe,fragmentShader:`
      varying vec2 st;
      uniform sampler2D air;
      void main(){
        vec2 stepSize=.798/vec2(textureSize(air,0));
        vec4 sum=texture2D(air,st)*.344;
        sum+=.164*(texture2D(air,st+stepSize)+texture2D(air,st-stepSize));
        stepSize.y*=-1.;
        sum+=.164*(texture2D(air,st+stepSize)+texture2D(air,st-stepSize));
        gl_FragColor=sum;
      }`,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1}));r.name="Orographic clouds",r.frustumCulled=!1,r.renderOrder=128,n.add(r);function h(l){if(r.visible=l.u>3.539&&l.u<3.796,!r.visible)return;z.value=l.camera.view?.enabled?l.camera.view.offsetX:0;const a=l.live?Math.min(.5,Math.sqrt((48e3+15600*l.quality)/(l.width*l.height))):[.267,.326,.362,.626,.734,.922][l.quality];u.setSize(Math.max(1,Math.round(l.width*a)),Math.max(1,Math.round(l.height*a)));const i=s.getRenderTarget();s.setRenderTarget(u),s.render(o,l.camera),s.setRenderTarget(i)}function p(){u.dispose(),o.clear()}return{update:h,dispose:p}}function tn(e,n){const t=n[0].level===3,s=new Se;let o=0;const g=n.map(({min:h,max:p,roots:l,traits:a})=>{const i=o,d=l.length/4;o+=d;const c=new Se(new j(...h),new j(...p));return s.union(c),{min:h,max:p,box:c,roots:l,traits:a,offset:i,size:d}});e.boundingSphere=s.getBoundingSphere(new fe);const u=new Float32Array(8*o),z=new Int32Array(o);for(const{roots:h,traits:p,offset:l,size:a}of g)for(let i=0;i<a;i++){const d=l+i;z[d]=d;for(let c=0;c<4;c++)u[d*8+c]=h[i*4+c],u[d*8+c+4]=p[i*4+c]}const f=new Le(u,8);f.setUsage(ut),e.setAttribute("seed",new ue(f,4,0)),e.setAttribute("weather",new ue(f,4,4)),e.instanceCount=o;const x=[],r=new j;return(h,p,l=!1)=>{if(!p)return 0;let a=o,i=0,d=0;for(const{min:c,max:v,box:y,roots:w,traits:S,offset:L,size:F}of g){const T=Math.round(F*p);if(!(!T||!h.intersectsBox(y))){if(x.length=0,!l)for(const U of h.planes){const q=U.normal;r.set(q.x>0?c[0]:v[0],q.y>0?c[1]:v[1],q.z>0?c[2]:v[2]),U.distanceToPoint(r)<0&&x.push(U)}e:for(let U=0;U<T;U++){const q=U*4;if(x.length){const E=w[q+3],A=t?E*Math.max(S[q],S[q+1],S[q+2]):.682*E;r.set(w[q],w[q+1]+(t?0:.465*E),w[q+2]);for(let m=0;m<x.length;m++)if(x[m].distanceToPoint(r)<-A)continue e}const O=d++;if(z[O]===L+U)continue;z[O]=L+U,a=Math.min(a,O),i=O+1;const X=O*8;for(let E=0;E<4;E++)u[X+E]=w[q+E],u[X+4+E]=S[q+E]}}}if(a<i){const c=f.updateRanges[0];c&&(a=Math.min(a,c.start/8),i=Math.max(i,(c.start+c.count)/8)),f.clearUpdateRanges(),f.addUpdateRange(a*8,(i-a)*8),f.needsUpdate=!0}return d}}const nn=`attribute vec4 seed;
attribute vec4 weather;
uniform float epoch;
centroid varying vec3 site,norm;
centroid varying vec4 hue;
centroid varying vec2 atlasUV;
flat varying vec2 trunk;
void main(){
  float t=seed.w;
  float angle=weather.x;
  mat2 yaw=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  vec3 p=position;
  p.xz=yaw*p.xz*weather.y;
  float h=max(.0,p.y);
  float wind=sin(epoch*.712+seed.x*.041+seed.z*.118)+.411*cos(epoch*.283+seed.x*.121-seed.z*.171);
  p.xz+=vec2(.009,.0041)*h*h*wind;
  site=seed.xyz+p*t;
  norm=vec3(normal);
  norm.xz=yaw*norm.xz;
  hue=vec4(weather.z,weather.w,h,t/31.);
  trunk=seed.xz;
  atlasUV=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(site,1.);
}
`,on=`centroid varying vec3 site,norm;
centroid varying vec4 hue;
centroid varying vec2 atlasUV;
flat varying vec2 trunk;
void main(){
  vec3 omega=site-eyeLocal;
  float distanceEye=length(omega);
  vec3 ray=omega/distanceEye;
  vec3 n=normalize(norm);
  if(n.y<.0)n=-n;
  vec3 light;
  if(atlasUV.x>=.0){
    vec4 leaf=highNeedles(atlasUV,hue.w*31.,distanceEye,n.y);
    if(leaf.a<mix(.313,.127,smoothstep(130.,687.,distanceEye)))discard;
    #ifndef NEEDLE_DEPTH
    light=canopyLight(pow(max(vec3(.007),leaf.rgb),vec3(2.15)),n,ray,trunk,hue);
  }else{
    float sun=clamp(hue.y*.431+.569,.0,1.);
    sun*=smoothstep(.105,.915,hue.z)*.8+.093;
    vec3 bark=mix(vec3(.055,.032,.018),vec3(.208,.132,.071),hue.x);
    light=bark*(vec3(.362,.447,.53)*.61+vec3(5.64,3.663,1.839)*sun*.43*max(.0,dot(n,valleySun)));
    #endif
  }
  #ifdef NEEDLE_DEPTH
  gl_FragColor=vec4(1.);
  #else
  gl_FragColor=vec4(elevationLight(light,site),1.);
  #endif
}
`,an=`attribute vec4 seed;
attribute vec4 weather;
centroid varying vec3 site,norm;
centroid varying vec4 value;
void main(){
  vec3 p=position*weather.xyz;
  float a=weather.w*6.28;
  p*=.83+.16*sin(dot(p,vec3(3.86,7.16,2.37))+a);
  p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
  norm=normalize(p);
  site=seed.xyz+seed.w*p;
  value=weather;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(site,1.);
}
`,rn=`centroid varying vec3 site,norm;
centroid varying vec4 value;
void main(){
  vec3 N=normalize(norm+.61*normalize(cross(dFdx(site),dFdy(site))));
  float pattern=hillTexture(site*.0841);
  float mineral=hillTexture(site*.467+.17*pattern);
  float growth=smoothstep(.413,.626,pattern+.231*(mineral-.5))*smoothstep(.13,.671,N.y);
  vec3 rock=mix(vec3(.112,.105,.084),vec3(.271,.249,.209),value.w);
  vec3 soil=mix(rock,vec3(.089,.124,.041),growth);
  soil*=.384+.89*mineral+.31*pattern;
  vec3 light=vec3(.312,.418,.526)*(.46+.54*max(.0,N.y));
  light+=vec3(1.789,1.236,.869)*max(.0,dot(N,valleySun));
  gl_FragColor=vec4(elevationLight(light*soil,site),1.);
}
`,sn=2*Math.PI;function Fe(e){const n=[],t=[],s=[],o=[],g=xt(662+e*771);function u(r,h,p,l,a,i){const d=n.length/3,c=(i%4+.01)/4,v=(Math.floor(i/4)+.01)/4,y=Math.cos(r),w=Math.sin(r);for(let S=0;S<=1;S++){const L=h*(S?.927:1);for(let F=0;F<=1;F++){const T=(2*F-1)*L;n.push(y*S*a-w*T,p+S*(l-p),w*S*a+y*T),t.push(a?y*.302:-w,a?.914:.191,a?w*.302:y),s.push(c+.245*F,v+.245*S)}}o.push(d,d+1,d+2,d+2,d+1,d+3)}if(e<=2){const r=e===0?5:3,h=n.length/3;for(let p=0;p<2;p++)for(let l=0;l<r;l++){const a=l*sn/r,i=p===0?.0218:.0061,d=Math.cos(a),c=Math.sin(a);if(n.push(d*i,p===0?-.064:.823,c*i),t.push(d,0,c),s.push(-1,0),p===0){const v=h+l,y=h+(l+1)%r;o.push(v,y,v+r,v+r,y,y+r)}}}const z=e>=2?2:3;for(let r=0;r<z;r++)u(r*Math.PI/z-.08,.188+.038*g(),.163,.997,0,12+(r+e)%3);const f=[29,11,3,0][e];for(let r=0;r<f;r++){const h=r/f,p=.232+.693*h,l=(.033+.151*Math.pow(1-h,.73))*(.729+.497*g());u(r*2.39996323,.097-.039*h,p,p+.031*h-.025,l,(r+e)%3)}const x=new me;return x.setAttribute("position",new $(n,3)),x.setAttribute("normal",new $(t,3)),x.setAttribute("uv",new $(s,2)),x.setIndex(o),x}function ln(e,n,t,s,o,g){const u=[Fe(0),Fe(1),Fe(2),Fe(3)],z=new Ft(1,1),f=new I({uniforms:{...t,sprigs:{value:o}},side:ge,vertexShader:nn,fragmentShader:s+jt+on}),x=new I({uniforms:f.uniforms,side:ge,colorWrite:!1,defines:{NEEDLE_DEPTH:1},vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),r=new I({uniforms:t,vertexShader:an,fragmentShader:s+rn}),h=new gt,p=new Ae,l=Array.from(new Set(n.map(a=>a.level))).map(a=>{const i=n.filter(L=>L.level===a),d=a===4?3:a===1&&g<2?2:a===0&&g===0?1:a,c=a===3?z:u[d],v=new me;for(const L of Object.keys(c.attributes))v.setAttribute(L,c.getAttribute(L));v.setIndex(c.getIndex());const y=tn(v,i),w=new N(v,a===3?r:f);w.name=a===3?"Glacial erratics":"Montane woodland "+a;const S=a===3?null:new N(v,x);return S&&(S.name="Needle silhouettes "+a,S.renderOrder=-9,S.visible=!1,S.frustumCulled=!1,e.add(S)),w.frustumCulled=!1,w.renderOrder=1,e.add(w),{m:w,level:a,mask:S,select:y}});return a=>{const i=!a.live&&a.u>=3.813&&a.u<3.961;f.depthFunc=i?Te:Oe,f.depthWrite=!i;const d=a.u>3.707&&a.u<4.268;d&&(e.updateWorldMatrix(!0,!1),p.multiplyMatrices(a.camera.projectionMatrix,a.camera.matrixWorldInverse).multiply(e.matrixWorld),h.setFromProjectionMatrix(p));for(const{m:c,level:v,mask:y,select:w}of l){const S=v===4?[0,.16,.34,.875,1,1][a.quality]:v===2?[.54,.749,.831,1,1,1][a.quality]:v===3?[.28,.61,.831,1,1,1][a.quality]:1,L=v===3?b(3.734,3.758,a.u):b(3.707,3.748,a.u);c.geometry.instanceCount=d?w(h,S*L,a.live&&a.u<3.769):0,c.visible=c.geometry.instanceCount>0,y&&(y.visible=i&&c.visible)}}}const $e=`attribute vec4 habitat,settle,coarse;
attribute vec3 direction;
uniform float refinement;
centroid varying vec4 data;
centroid varying vec3 site,norm;
void main(){
  float weight=clamp(refinement+1.-settle.w,0.,1.);
  data=mix(habitat,coarse,weight);
  site=position+settle.xyz*weight;
  norm=mix(normal,direction,weight);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(site,1.);
}
`,Qe=`attribute vec4 habitat,peak,irradiance;
uniform float clarity;
centroid varying vec4 data;
centroid varying vec3 site,norm;
centroid varying vec3 returned;
void main(){
  vec2 rim=min(position.xz-vec2(-5760.,-8928.),vec2(4608.,-3264.)-position.xz);
  float amount=clarity*smoothstep(.0,293.,min(rim.x,rim.y))*smoothstep(1841.,2220.,position.y);
  float altitude=.2*peak.x-dot(position.xz,position.xz)/12742000.;
  site=vec3(position.x,mix(position.y,altitude,amount),position.z);
  norm=mix(normal,peak.yzw/32767.,amount);
  data=vec4(habitat.xy,mix(habitat.zw,irradiance.xy,amount));
  returned=vec3(irradiance.z*.5,irradiance.w/3.,amount);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(site,1.);
}
`,pe=`precision highp sampler3D;
uniform sampler3D mist;
uniform sampler2D mapEarth,street,jets;
uniform vec3 north,east,meridian,observer,daylight,stellarEye;
uniform float rotation,epoch,progress,pixels,turn;
const float PI=3.141592653589793;
const float R=6371000.;
float sat(float t){return clamp(t,0.,1.);}
float square(float t){return t*t;}
mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec2 geoUV(vec3 p){
  return vec2((atan(dot(p,east),dot(p,meridian))+rotation)*.5,asin(clamp(dot(p,north),-1.,1.)))/PI+.5;
}
vec2 streets(vec2 uv){
  return (uv*vec2(2048.,1024.)-vec2(1088.,464.))/128.;
}
float streetWeight(vec2 uv){
  vec2 r=abs(uv-.5);
  return 1.-smoothstep(.381,.499,max(r.x,r.y));
}
float localZone(vec3 p){
  return smoothstep(.915,.972,p.y)*(1.-smoothstep(.022,.041,length(p.xz)));
}
float altitude(vec3 q,float h){
  float t=max(0.,h-.5);
  float value=t*(.000782+.0051*t);
  float d=localZone(q);
  return mix(value,-.000038,d);
}
float gas(vec3 p){
  return dot(texture(mist,p).rgb,vec3(.625,.25,.125));
}
float fractal(vec3 p){
  return .639*gas(p)+.253*gas(p*4.98+.079)+.108*gas(p*19.681+.035);
}
#ifdef PIXEL
float texWidth(vec2 uv){
  vec2 a=dFdx(uv),b=dFdy(uv);
  a.x-=round(a.x);b.x-=round(b.x);
  vec2 shape=vec2(2048.,1024.);
  return max(.0,log2(max(.00001,max(length(a*shape),length(b*shape))))-.232);
}
// Parallel bands split around a rotating eye. Evaluate all three levels
// of circulation at the same coordinates in the shadow and light passes.
vec2 depression(vec2 local,float footprint,vec3 atmosphere){
  float time=.0127*epoch+1.561*turn;
  vec2 p=local*vec2(7.311,7.528);
  float r=length(p);
  float rim=smoothstep(.176,1.82,r);
  vec3 knot=textureLod(mist,atmosphere*2.763+vec3(.03*sin(time),.057,.39),0.).rgb-.5;
  vec3 cloud=textureLod(mist,atmosphere*8.941+.068*knot,0.).rgb-.5;
  vec2 curl=textureLod(jets,p*.198+.07*cloud.xz+vec2(.526,.337),max(.0,log2(max(1.,footprint*1796.)))).rg-.5;
  vec2 q=p+(.127*knot.xy+.048*cloud.zy+.081*curl)*(.172+.828*rim);
  float t=length(q);
  float theta=atan(q.y,q.x);
  float winding=4.14*log(.356+t)+.119*sin(theta+.0071*epoch)+.042*knot.r;
  float pulse=time*.561+sin(.47*time)*.136;
  vec2 stream=spin(winding-pulse)*q;
  float lod=max(.0,log2(max(1.,footprint*6161.)));
  vec2 shell=textureLod(jets,.573*stream+vec2(.159,.318)+.053*cloud.xz,lod).rg-.5;
  vec2 jet=textureLod(jets,1.94*stream+.051*shell+.023*cloud.xz+vec2(.181,.03*time),lod+1.71).rg-.5;
  float band=theta+winding-pulse+.217*shell.y+.109*knot.b;
  float arc=cos(2.*band-1.146);
  float squalls=sin(5.*band+.167*shell.x+1.43*t)+.479*cos(11.*band+.928*t);
  float rack=.158*arc+.087*squalls+.101*cos(3.*theta+4.611*t)+.154*knot.r-.106*curl.x;
  float wind=.714*shell.x+.441*jet.g+.278*shell.y+.413*cloud.x;
  vec3 pile=textureLod(mist,atmosphere*22.14+.136*knot.xyz+.094*cloud.zxy,0.).rgb-.5;
  float dotty=dot(pile,vec3(.512,.324,.196))*(1.-smoothstep(.002,.009,footprint));
  float cap=dotty+.257*jet.g+.374*wind;
  float sea=.513+(.273-t*.249)+rack+.433*wind+.148*knot.b+.261*dotty;
  float low=smoothstep(.382,.805,sea);
  float eye=1.-smoothstep(.044,.094,t+.022*pile.r+.012*shell.x);
  float bank=exp(-square((t-.162+.01*jet.g)*12.838));
  float core=1.-smoothstep(.088,.767,t+.08*jet.g);
  float density=mix(low,.712+.571*cap,.843*core)+.261*bank;
  float veil=1.-smoothstep(.298,1.78,t+.26*shell.y);
  float convection=.314+.288*shell.x+.431*jet.y+.381*cloud.z;
  float high=(.264+.378*core+convection+.31*cap+.412*rack)*veil;
  return sat(1.-.904*eye)*clamp(vec2(density,high),0.,1.);
}
#endif
vec2 weather(vec3 p,float depth,float footprint){
  vec2 uv=geoUV(p);
  float wind=epoch*.00000187;
  uv.x+=wind*(1.+.343*sin(dot(p,north)*17.34));
  vec3 pos=p+vec3(.000042,.000007,.000018)*epoch;
#ifdef PIXEL
  // The eye is over the coastal shelf, a short distance offshore.
  vec2 local=(uv-.5)*vec2(2.*PI,PI)+vec2(.224,-.204);
  float fade=1.-smoothstep(.214,.397,length(local));
  if(fade>=1.)return depression(local,footprint,pos);
#endif
  vec2 cloud=textureLod(mapEarth,uv,depth).ba;
  vec3 v=pos*27.19;
  float fine=1.-smoothstep(.00037,.003,footprint);
  float detail=mix(gas(v),fractal(v),fine);
  float curl=mix(detail,gas(v*4.26+.318*detail),fine);
  float level=max(.0,log2(max(1.,footprint*2793.)));
  vec2 cells=textureLod(jets,uv*vec2(14.,10.73)+.037*detail,level).rg-.5;
  vec2 lens=textureLod(jets,uv*vec2(61.,39.2)+.143*curl,level+1.94).rg-.5;
  cloud.x+=.224*(detail-.5)+.146*(curl-.5)+.277*cells.x+.153*lens.g;
  cloud.y+=.274*(curl-.5)+.175*cells.y+.098*lens.x;
  vec2 extent=vec2(smoothstep(.431,.783,cloud.x),smoothstep(.487,.823,cloud.y));
#ifdef PIXEL
  if(fade>.0)extent=mix(extent,depression(local,footprint,pos),fade);
#endif
  // A cold front crosses the strait around the landing site. Stretch its
  // windward edge along the prevailing wind and shear the cirrus above.
  float weight=smoothstep(.953,.994,p.y)*smoothstep(3.31,3.576,progress);
  if(weight>.0001) {
    vec2 km=p.xz*6371.+epoch*vec2(.0087,-.0049);
    vec2 plane=spin(-.962)*km;
    vec3 warp=texture(mist,vec3(.000579*km,.217)).xyz-.5;
    plane.y+=84.*warp.x+17.*warp.g+24.*sin(.0173*plane.x)+29.*cos(.00921*plane.x);
    vec3 layer=vec3(plane*vec2(.0021,.0037),.023);
    float wave=gas(layer+warp*.079);
    float eddy=gas(layer*4.963+warp*.131);
    float width=.51*warp.r+.27*warp.g+.219*sin(.033*plane.y+1.2*warp.b);
    float density=.617*wave+.244*eddy+.139*curl+.42*width;
    float rolls=smoothstep(.478,.66,density+.341*(detail-.5));
    vec3 high=vec3(.0021*plane.x,.0143*plane.y,.133);
    float ice=gas(high+.21*warp+.079*wave);
    float veil=smoothstep(.462,.647,.612*ice+.327*wave+.061*detail+.39*width);
    vec2 deck=vec2(rolls*.713,veil*.742);
    extent+=(1.-extent)*deck*weight;
  }
  return extent;
}
// Long paths through the lower atmosphere warm the horizon where the
// visible disk rises. Follow the same apparent direction as the corona.
float dawnArc(float mu,float nl,float cosTheta){
  float meridian=exp(-square((nl-.026)*6.167));
  float star=pow(max(.0,cosTheta),38.);
  float tangent=exp(-max(.0,mu)*7.194);
  return star*meridian*tangent;
}
vec3 airFromGround(vec3 L,vec3 n,vec3 v,float nl) {
  float mu=max(.0,dot(n,v));
  float toward=clamp(dot(-v,daylight),-1.,1.);
  float secant=1./sqrt(.00105+mu*mu);
  float depth=secant*(1.-exp(-max(.0,length(observer)-1.)*R/7240.));
  vec3 vis=exp(-vec3(.0341,.0831,.1546)*depth);
  float lit=smoothstep(-.218,.217,nl);
  vec3 direct=mix(vec3(.216,.36,.712),vec3(.213,.472,.872),lit);
  vec3 night=vec3(.016,.041,.109);
  vec3 haze=mix(night,direct,lit);
  haze+=vec3(1.,.487,.12)*(1.-smoothstep(.019,.327,abs(nl)))*lit*.441;
  haze+=vec3(.93,.47,.156)*pow(max(.0,toward),13.)*lit*.342;
  float facing=clamp(dot(v,normalize(stellarEye)),-1.,1.);
  float arc=dawnArc(mu,nl,facing);
  haze=mix(haze,vec3(2.697,.676,.142),min(.927,1.019*arc));
  vec3 tint=vec3(1.,1.-.432*arc,1.-.684*arc);
  vec3 blush=vec3(1.128,.321,.057)*arc;
  return L*vis*tint+haze*(1.-vis)+blush;
}
`,kt=`uniform sampler2D divides,district;
vec3 nightLights(vec2 inset,float footprint){
  float level=max(0.,log2(max(.0001,footprint))-.267);
  float lamp=textureLod(street,inset,level).r;
  float halo=textureLod(street,inset,max(level+1.67,3.)).r;
  vec3 amber=mix(vec3(.967,.338,.098),vec3(1.24,.871,.576),smoothstep(.363,.867,lamp));
  vec3 streets=amber*(lamp*lamp*.663+lamp*.141);
  vec2 local=inset*2048.-vec2(1110.,616.);
  vec2 zone=local/192.;
  vec2 border=abs(zone-.5);
  float blend=(1.-smoothstep(.35,.495,max(border.x,border.y)))*(1.-smoothstep(1.77,5.74,footprint));
  float nearMap=1.-smoothstep(.126,.803,footprint);
  if(nearMap>.0&&blend<1.){
    // Individual lamps resolve from the outer settlement map too. Match
    // their optical size to those along the river as the camera closes in.
    vec3 block=textureLod(mist,vec3(local*.0172,.711),.0).rgb;
    vec2 axis=spin(.381)*local+block.xy*.149;
    vec2 d=fract(axis*vec2(1.143,1.93))-.5;
    float grid=1.-smoothstep(.039,.249,min(abs(d.x),abs(d.y)));
    float level=max(.0,log2(max(1.,footprint*7.)));
    vec3 knots=textureLod(mist,vec3(local*.107,.333),level).rgb;
    float heat=dot(knots,vec3(.83,.271,.149));
    streets*=mix(1.,.057+(.522+.779*grid+.614*block.z)*square(1.524*heat),nearMap);
  }
  if(blend>.0){
    float lod=max(.0,log2(max(1.,footprint*8.))-.239);
    vec2 lights=textureLod(district,zone,lod).rg;
    vec2 diffuse=textureLod(district,zone,max(1.89,lod+1.97)).rg;
    float mercury=smoothstep(.37,.886,gas(vec3(zone*.477,.632)));
    vec3 sodium=mix(vec3(1.226,.438,.108),vec3(.91,.963,1.164),mercury*.812);
    vec3 housing=sodium*(.795*square(lights.r)+.099*lights.r);
    housing+=vec3(.877,.447,.207)*diffuse.x*.141;
    // Opposite traffic phases drift along the brightest arteries, faint
    // at full view. Coordinate units here are about 1.2 kilometres.
    vec2 flow=vec2(dot(local,vec2(.362,.932)),dot(local,vec2(-.826,.564)));
    vec2 passing=.5+.5*cos(vec2(3.87,4.91)*flow+vec2(.57,-.718)*epoch+1.39*turn);
    passing*=passing; passing*=passing;
    vec3 headlamps=vec3(1.69,1.195,.769)+vec3(.894,.839,1.061)*passing.x+vec3(.819,.119,.048)*passing.y;
    vec3 roads=headlamps*square(lights.y)*1.441+vec3(1.18,.621,.273)*diffuse.y*.42;
    vec2 terminal=local-vec2(94.,105.);
    float strip=1.-smoothstep(2.4,3.12,length(terminal));
    roads*=mix(vec3(1.),vec3(.712,1.086,1.939),strip);
    float districtScale=smoothstep(.138,.633,footprint);
    // A pair of approach beacons moves along the runway headings.
    // Wrap well outside their visible interval so time reversal is exact.
    if(dot(terminal,terminal)<324.&&nearMap>.0){
      vec2 point=spin(-.503)*terminal;
      for(int j=0;j<2;j++){
        float signY=j==0?1.:-1.;
        float leg=mod(.133*epoch+19.661*float(j)+.66*turn+3.1,30.)-14.;
        float window=smoothstep(-13.,-9.,leg)*(1.-smoothstep(.0,2.19,leg));
        vec2 d=point-vec2(leg,.829)*signY;
        float r=dot(d,d);
        float width=.0069+.368*square(footprint);
        float strobe=pow(.5+.5*cos(epoch*5.134+signY),17.);
        vec3 flash=vec3(2.51,.124,.037)*strobe+vec3(.869,.882,1.19);
        roads+=flash*(exp(-r/width)+.091*exp(-r/(width*13.)))*(.019/width)*nearMap*window;
      }
    }
    float radiance=1.117+districtScale*.269;
    housing*=radiance*(.523+1.084*lamp);
    streets=mix(streets,housing+roads,blend*(1.-.614*districtScale));
  }
  return streets+vec3(.62,.227,.067)*halo*.354;
}
vec2 foldSlope(vec2 p,float depth){
  vec2 d=vec2(.84/1024.,.0)*exp2(min(depth,6.));
  return vec2(textureLod(divides,p+d,depth).r-textureLod(divides,p-d,depth).r,
              textureLod(divides,p+d.yx,depth).r-textureLod(divides,p-d.yx,depth).r);
}
vec3 orbitalSurface(vec3 surfaceP){
  vec3 n=normalize(surfaceP);
  vec3 L=daylight,V=normalize(observer-surfaceP);
  float mu=max(.0,dot(n,V));
  float nl=dot(n,L);
  float lit=smoothstep(-.182,.216,nl);
  vec2 uv=geoUV(n);
  float lod=texWidth(uv);
  float pixelAngle=max(length(dFdx(n)),length(dFdy(n)));
  vec2 inset=streets(uv);
  vec2 roadDx=dFdx(inset),roadDy=dFdy(inset);
  float footprint=max(length(roadDx),length(roadDy))*2048.;
  vec4 land=textureLod(mapEarth,uv,lod);
  float zoom=length(observer-surfaceP);
  float fine=1.-smoothstep(.082,.686,zoom);
  float latitude=abs(dot(n,north));
  float wet=land.g,heat=1.-.869*latitude*latitude-.71*max(0.,land.r-.54);
  float basin=smoothstep(.948,.994,n.y);
  vec3 soil=n*88.;
  if(basin>.0){
    vec3 warp=texture(mist,n*3.177+vec3(.13,.459,.274)).rgb-.5;
    vec3 crinkle=texture(mist,n*27.311+warp*.26).rgb-.5;
    soil+=basin*(.961*warp+.209*crinkle);
  }
  float v=fractal(soil),a=fractal(soil*5.54+.49);
  float j=fine>.0?fractal(soil*17.+.812):.5;
  float h=land.r+(v-.5)*.038+(a-.5)*(.024+fine*.017)+(j-.5)*.016*fine;
  // The drainage map adds local ridges, river beds and coastal relief
  // below the resolution of the globe. Use whole longitudinal repeats.
  vec2 chart=vec2(uv.x*11.,uv.y*5.743);
  vec3 rest=vec3(dot(n,meridian),dot(n,north),dot(n,east));
  rest.xz=spin(rotation)*rest.xz;
  vec3 mountain=texture(mist,rest*1.066+vec3(.416,.731,.428)).rgb-.5;
  vec2 region=chart+mountain.rg*.024;
  vec2 detail=uv*vec2(37.,22.31)+mountain.rb*.043;
  vec2 nearField=uv*vec2(149.,79.39)+mountain.rg*.226;
  float macroLod=max(.0,log2(max(1.,pixelAngle*1884.)));
  float localLod=max(.0,log2(max(1.,pixelAngle*6241.)));
  vec2 base=textureLod(divides,region,macroLod).rg;
  vec2 split=textureLod(divides,detail,localLod).rg;
  float microLod=max(.0,log2(max(1.,pixelAngle*25273.)));
  vec2 dip=textureLod(divides,nearField,microLod).rg;
  float erode=sat(base.g+.351*split.g+.23*(dip.g-.13));
  float peak=(base.r-.556)*.67+.332*(split.r-.56)+.289*(dip.r-.562)-.11*erode;
  float rise=smoothstep(.616,.853,h);
  float realDay=smoothstep(-.11,.153,nl)*(1.-smoothstep(.928,.976,latitude));
  h+=realDay*(.089+.172*rise)*peak;
  float inland=smoothstep(.495,.519,h);
  float shore=smoothstep(.382,.496,h);
  float snow=(1.-smoothstep(.019,.086,heat+.692*(.727-h)+.187*(v-.5)));
  float ice=smoothstep(.873,.973,latitude+.069*(v-.5)+.047*(a-.5));
  vec3 terrain=mix(vec3(.531,.284,.112),vec3(.089,.163,.061),smoothstep(.137,.671,wet));
  terrain=mix(terrain,vec3(.094,.138,.081),smoothstep(.559,.767,wet)*smoothstep(.559,.81,heat));
  terrain=mix(terrain,vec3(.216,.204,.191),smoothstep(.715,.906,h));
  // The northern watershed is wet and mountainous. Rock and boreal
  // vegetation give a cooler reflected sky below the cloud deck.

  vec3 highland=mix(vec3(.032,.078,.059),vec3(.166,.184,.218),smoothstep(.298,.746,.517*a+.483*v));
  highland*=.691+.427*v+.21*wet;
  terrain=mix(terrain,highland,basin*.952);
  float crest=smoothstep(.804,.965,h+.087*peak+.057*(a-.5));
  float cold=sat(.314+.728*latitude+.41*(wet-.53));
  snow=max(snow,crest*(.31+.74*cold));
  terrain*=max(.381,1.+.62*peak-.297*erode+.124*(split.r-.57));
  terrain=mix(terrain,vec3(.023,.118,.079),sat(.336*erode+.121*wet));
  terrain=mix(terrain,vec3(.687,.851,.937),max(snow,ice));
  terrain*=.629+.63*v+.214*(j-.5);
  float relief=.0;
  if(lit>.0&&inland>.0){
    vec2 eastward=vec2(.0006,0.)*exp2(lod);
    vec2 incline=vec2(
      textureLod(mapEarth,uv+eastward,lod).x-textureLod(mapEarth,uv-eastward,lod).x,
      textureLod(mapEarth,uv+eastward.yx,lod).x-textureLod(mapEarth,uv-eastward.yx,lod).x);
    vec3 T=normalize(cross(north,n)),B=cross(n,T);
    vec2 grade=vec2(.0);
    if(realDay>.0){
      grade=foldSlope(region,macroLod)*1.42+foldSlope(detail,localLod)*1.97;
      if(microLod<4.7)grade+=foldSlope(nearField,microLod)*1.39*(1.-smoothstep(2.33,4.7,microLod));
      grade*=realDay*(.311+1.17*rise+.17*base.g);
    }
    vec2 slope=incline*2.873+grade;
    relief=dot(L,normalize(n-slope.x*T-slope.y*B));
  }
  vec3 landColor=terrain*(vec3(.039,.066,.127)+vec3(1.,.873,.759)*lit*(max(.0,relief)*1.478+.222));
  vec3 deep=mix(vec3(.0031,.0121,.0381),vec3(.012,.114,.163),shore);
  deep=mix(deep,vec3(.614,.813,.927),ice);
  vec3 ocean=deep*(.116+lit*(.643+1.12*max(.0,nl)));
  float glint=max(0.,dot(n,normalize(L+V)));
  float ripple=lit>.0&&inland<1.?gas(n*293.+.003*epoch):.0;
  float white=pow(glint,356.)+.156*pow(glint,41.);
  ocean+=vec3(1.,.772,.572)*white*lit*(.34+.63*ripple)*(1.-ice);
  vec3 color=mix(ocean,landColor,inland);
  vec2 coast=inset*.5+.25;
  float extent=streetWeight(coast)*(1.-smoothstep(-.257,.086,nl));
  float w=localZone(n);
  vec2 cloud=vec2(.0);
  if((w<1.&&lit>.0)||extent>.001)cloud=weather(normalize(n+L*.001291/max(.094,nl)),lod,pixelAngle);
  color*=1.-min(.94,.692*cloud.x+.24*cloud.y)*(1.-w)*lit;
  if(extent>.001){
    // Fine lamps and their atmospheric scattering are drawn from the same
    // source at two different optical radii.
    float weight=streetWeight(inset);
    vec3 roads=vec3(.0);
    if(weight<1.){
      float level=max(.0,log2(max(.00001,footprint*.5))-.246);
      float quarterLight=textureLod(street,coast,level).g;
      float scatter=textureLod(street,coast,max(level+1.761,2.823)).g;
      vec3 yellow=mix(vec3(.916,.383,.137),vec3(1.132,.831,.516),smoothstep(.486,.921,quarterLight));
      roads=yellow*(.417*quarterLight*quarterLight+.051*quarterLight)+vec3(.47,.167,.048)*scatter*.321;
      float close=1.-smoothstep(.236,1.096,footprint);
      if(close>.0){
        float spark=gas(vec3(coast*144.813,.632));
        roads*=mix(1.,.173+3.15*square(spark),close);
      }
    }
    if(weight>.0)roads=mix(roads,nightLights(inset,footprint),weight);
    color+=roads*extent*(1.-cloud.x*.628)*inland;
  }
  return airFromGround(color,n,V,nl);
}
`,cn=`centroid varying vec4 data;
centroid varying vec3 site,norm;
#ifdef CRAGS
centroid varying vec3 returned;
#endif
void main(){
  vec3 p=site;
  float range=length(eyeLocal-p);
  float distant=max(smoothstep(69311.,164000.,length(p.xz)),smoothstep(147000.,472000.,range));
  vec3 coarse=vec3(.0);
  if(distant>.0){
    vec3 siteNormal=normalize(vec3(.0,1.,.0)+p/6371000.);
    coarse=orbitalSurface(siteNormal);
    if(eyeLocal.y<17641.){
      float farEdge=1.-smoothstep(7503.,17641.,eyeLocal.y);
      coarse=mix(coarse,valleyMist(normalize(p-eyeLocal)),farEdge*.964);
    }
    if(distant>=1.){gl_FragColor=vec4(coarse,1.);return;}
  }
  float altitude=p.y+dot(p.xz,p.xz)/(2.*6371000.);
  float nearPass=1.-smoothstep(96.,817.,range);
  float medium=1.-smoothstep(2600.,11100.,range);
  float farPass=1.-smoothstep(18000.,87130.,range);
  bool fine=quality>=2.5;
  vec3 n=normalize(norm);
  // Suppress subpixel rock grains in the aerial view. Each noise octave
  // covers a different number of metres, so it retires separately.
  float incidence=abs(dot(n,(p-eyeLocal)/max(.001,range)));
  float footprint=range/max(pixels,1.)*inversesqrt(.122+incidence*.878);
  float ledges=1.-smoothstep(8.6,65.,footprint);
  float flakes=1.-smoothstep(.68,9.,footprint);
  float coarseVeins=1.-smoothstep(26.,126.,footprint);
  vec3 rock=p*vec3(.00135,.00293,.00119);
  float seam=fine?hillTexture(rock*.297):hillFog(rock*.297);
  vec3 ridge=texture(mist,rock+seam*.166).rgb-.5;
  float veins=hillTexture(rock*4.772+.189*ridge);
  veins=mix(.5+seam*.36-.18,veins,.2+.8*ledges);
  float timber=altitude>2032.?.5:(fine?hillTexture(p*.00371):hillFog(p*.00371));
  float fineDetail=(1.-smoothstep(4250.,21830.,range))*flakes;
  float weather=.5;
  if(fineDetail>.001){
    vec3 fault=rock*16.36+.32*ridge;
    weather=fine?hillTexture(fault):hillFog(fault);
  }
  weather=mix(.5+.56*(veins-.5),weather,fineDetail);
  // The finest grain and its normal project to the same patch on a
  // smaller viewport. Reuse the RGB sample for both on lighter profiles.
  vec3 ripples=medium>.01?texture(mist,p*.041).rgb-.5:vec3(.0);
  float needle=medium*flakes>.02?(fine?hillTexture(p*.03917):.5+dot(ripples,vec3(.619,.254,.127))):.5;
  float moss=nearPass>.02?hillTexture(p*.276):.5;
  float grit=mix(.5,weather,farPass)+medium*flakes*(needle-.5)*.716+nearPass*(moss-.5)*.671;
  vec3 rough=ledges>.01?texture(mist,p*.0097).rgb-.5:vec3(.0);
  vec3 micro=ridge*(.16+.357*coarseVeins)+farPass*rough*(.18*ledges+.35*fineDetail)+medium*flakes*ripples*.381;
  vec3 stratum=rock*vec3(.391,1.31,.241)+.276*ridge;
  float line=fine?hillTexture(stratum):hillFog(stratum);
  // Folded strata run across neighbouring faces. Broken bands of darker
  // schist interrupt the pale, weathered rock where the snow lets go.
  float fold=dot(rock,vec3(.197,1.16,-.31))+.423*seam+.027*ridge.g;
  float strata=hillFog(vec3(fold*2.794,rock.xz*.327)+.116*ridge);
  float fissure=smoothstep(.544,.726,strata+.212*(line-.5))*ledges;
  micro+=.284*vec3(.41,-.93,.57)*(line-.5);
  micro+=vec3(.019,.177,-.048)*(strata-.5)*ledges;
  // The regional divides break into smaller branching catchments at
  // the snow line. Bend the horizontal coordinates around the rock face,
  // and carry the slope of the hard beds through to the normal.
  float alp=smoothstep(311.,1471.,altitude)*farPass;
  float ledge=.0,runoff=.0;
  if(alp>.001){
    mat2 angle=mat2(.791,.612,-.612,.791);
    vec2 uv=angle*p.xz*.000297+vec2(-.000064,.000153)*p.y+.029*ridge.gb;
    float lod=log2(max(1.,footprint*.31));
    vec2 relief=textureLod(divides,uv,lod).rg;
    float d=exp2(lod)/1024.;
    vec2 gradient=vec2(textureLod(divides,uv+vec2(d,0.),lod).r,
      textureLod(divides,uv+vec2(0.,d),lod).r)-relief.r;
    vec2 face=gradient*angle;
    vec3 shift=vec3(-face.x,dot(gradient,vec2(.331,-.568)),-face.y);
    micro+=clamp(shift*8.371,-.52,.52)*(.29+.71*ledges)*alp;
    runoff=alp*smoothstep(.076,.571,relief.g);
    ledge=alp*(.53*relief.r+.47*line-.522);
  }
  vec3 normal=normalize(n+micro*(1.-.583*n.y));
  float steep=1.-normal.y;
  float sediment=smoothstep(.103,.41,steep+(veins-.5)*.41+.153*(grit-.5)+.172*(line-.5));
  float wet=data.x,stone=data.y,cavity=data.z,shadow=data.w;
  float slate=clamp(.24*stone+.55*veins+.31*grit-.11,0.,1.);
  vec3 cliff=mix(vec3(.091,.081,.066),vec3(.38,.361,.312),slate);
  cliff*=(.272+.65*grit+.519*line+.221*strata)*(1.-.344*fissure);
  cliff*=clamp(1.+1.292*ledge-.37*runoff,.247,1.461);
  cliff=mix(cliff,cliff*vec3(.659,.813,1.019),.58*alp*(1.-wet));
  vec3 meadow=mix(vec3(.122,.093,.043),vec3(.077,.107,.042),wet);
  meadow=mix(meadow,vec3(.193,.173,.077),smoothstep(610.,1540.,altitude));
  float stand=smoothstep(.203,.546,timber+.421*(wet-.5));
  stand*=1.-smoothstep(860.,1710.,altitude+448.*(veins-.5));
  stand*=1.-smoothstep(.122,.419,steep);
  vec3 grove=mix(vec3(.016,.029,.018),vec3(.053,.079,.025),weather);
  vec3 color=mix(meadow,grove,stand*.932);
  color*=.513+.693*grit+.384*seam;
  color=mix(color,cliff,sediment);
  float drift=altitude+386.*(1.-normal.x)+621.*(veins-.5)+413.*(grit-.5)+479.*(line-.5);
  float fall=smoothstep(2038.,2619.,drift);
  float driftWidth=.107+.094*(1.-ledges)+.083*(1.-coarseVeins);
  float thick=fall*.412-steep*1.111+(veins-.5)*.261+.173*(line-.5)-.051*fissure+.079*runoff+.194*ledge;
  // Deep snow on the lee side of the high peaks. Small flakes of snow
  // cling to the horizontal bands of rock where the larger face is bare.
  float top=smoothstep(2736.,4360.,altitude);
  float lee=clamp(.69+.38*n.x+.152*strata,.0,1.);
  thick+=top*(.153+.122*lee)+.096*fall*(strata-.35)*ledges;
  float cover=smoothstep(.061-driftWidth,.061+driftWidth,thick);
  vec3 snow=mix(vec3(.412,.511,.623),vec3(.913,.938,.951),.31+.54*grit+.16*wet);
  color=mix(color,snow,cover*fall);
  float lambert=max(.0,dot(normal,valleySun));
  vec3 shadowWind=.0000647*p+vec3(.017,.208,.0016*epoch);
  float cloud=fine?hillTexture(shadowWind):hillFog(shadowWind);
  float visibility=(.89+.11*veins)*shadow*(.72+.28*smoothstep(.349,.551,cloud));
  vec3 key=vec3(2.54,1.797,1.064)*visibility*lambert;
  float high=smoothstep(2410.,4150.,altitude);
  float grazing=smoothstep(-.062,.326,dot(n,valleySun));
  key*=mix(vec3(1.),vec3(1.489,.863,.672),high);
  key+=vec3(.946,.389,.178)*max(.0,shadow+.23)*grazing*high;
  vec3 fill=vec3(.401,.509,.639)*(.74+.26*n.y)*(.29+.71*cavity);
  vec3 bounce=vec3(.182,.163,.124)*pow(max(.0,-normal.z),1.5);
  float shade=medium>.001?standShade(p,footprint)*medium:.0;
  vec3 eye=normalize(eyeLocal-p);
  float rim=pow(1.-abs(clamp(dot(eye,normal),-1.,1.)),2.41);
  float firn=cover*fall;
  float exposed=smoothstep(.29,.77,cavity);
  float skim=pow(max(.0,dot(eye,reflect(-valleySun,normal))),17.);
  vec3 sky=vec3(.23,.412,.639)*(.183+.823*max(.0,normal.y));
  vec3 rockLight=vec3(.579,.448,.294)*max(.0,-normal.x+.193*normal.y);
  fill+=alp*exposed*(sky*.413+rockLight*.292)*(.826+.662*rim);
  #ifdef CRAGS
  // Retain the two measured bounce terms separately so the snow can
  // exchange blue skylight and the warmer light from the rising sun.
  float exposure=cavity*(.546+.454*clamp(normal.y,.0,1.));
  vec3 indirect=vec3(.293,.467,.731)*(.051+.949*exposure);
  indirect+=vec3(.452,.348,.213)*smoothstep(-.328,.48,dot(normal,valleySun))*cavity;
  indirect+=vec3(.553,.674,.838)*returned.x+vec3(4.627,2.837,1.271)*returned.y;
  fill=mix(fill,indirect,returned.z);
  color*=mix(vec3(1.),mix(vec3(.687,.653,.647),vec3(1.269,1.169,1.05),firn),returned.z);
  bounce*=1.-.94*returned.z;
  #endif
  vec3 lit=color*(key*(1.-.829*shade)+(fill+bounce)*(1.-.271*shade));
  lit+=vec3(.864,.798,.697)*visibility*skim*(.083+.294*firn);
  lit+=firn*rim*vec3(.184,.278,.324)*(.241+.759*exposed);
  if(dawnCount>0){
    float warmth=morningLight(-eye);
    lit+=warmth*vec3(1.,.496,.187)*(.172+.611*lit)*(.476+.527*max(.0,dot(normal,valleySun)));
  }
  gl_FragColor=vec4(mix(elevationLight(lit,p),coarse,distant),1.);
}
`,dn=`attribute float lift,edge;
centroid varying vec3 site;
centroid varying float height,turf;
void main(){
    site=position;
    height=lift;
    turf=edge;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`,pn=`centroid varying vec3 site;
centroid varying float height,turf;
void main(){
    vec3 n=normalize(cross(dFdx(site),dFdy(site)));
    vec3 grain=texture(mist,site*.0447).rgb-.5;
    float sediment=hillTexture(site*.00387);
    float cloud=hillFog(site*.00091);
    float wet=1.-smoothstep(.017,.461,height+.167*grain.b);
    float dry=smoothstep(.691,1.571,height+.392*grain.g+.814*(sediment-.5));
    vec3 stone=mix(vec3(.094,.082,.071),vec3(.488,.451,.387),sediment);
    stone*=.67+.294*grain.x+.21*grain.g;
    vec3 moss=mix(vec3(.066,.076,.024),vec3(.018,.051,.021),cloud);
    vec3 soil=mix(stone,moss,dry);
    soil*=1.-wet*.49;
    float ford=1.-smoothstep(157.,298.,max(site.z,-site.x));
    vec2 q=site.xz;
    float silt=valleyNoise(q*1.781);
    vec3 loam=mix(vec3(.051,.043,.029),vec3(.201,.137,.081),silt);
    float lichen=smoothstep(.224,.817,height+.273*(grain.y-.17));
    loam=mix(loam,vec3(.041,.063,.023),lichen*.891);
    soil=mix(soil,loam*(1.-.431*wet),ford*.893);
    n=normalize(mix(n,vec3(.0,1.,.0),.687*ford));
    float shoulder=turf+.192*(silt-.5)+.136*grain.g+.242*(sediment-.51);
    float skirt=smoothstep(.179,.771,shoulder)*smoothstep(.061,.314,turf);
    vec3 bank=mix(vec3(.029,.037,.017),vec3(.064,.078,.029),sediment);
    bank*=.463+.439*(grain.g+.5)+.427*silt;
    soil=mix(soil,bank,skirt*.964);
    n=normalize(mix(n,vec3(0.,1.,0.),skirt*.781));
    float key=max(.0,dot(normalize(n+.264*grain),valleySun));
    float facing=.172+.82*smoothstep(.321,.691,cloud+.184*sediment);
    float shadow=standShade(site,length(site-eyeLocal)*.00091);
    facing*=1.-.86*shadow;
    float sun=.517*valleyNoise(vec2(q.x-q.y*.923,q.y*.333)*.419+.019*valleyTime)+.483*valleyNoise(q*.473+1.892);
    facing=mix(facing,.173+.509*smoothstep(.24,.74,sun),ford*.723);
    facing*=1.-skirt*.87;
    vec3 light=soil*(1.-.214*shadow)*(vec3(.318,.426,.512)+vec3(2.817,1.96,1.114)*key*facing);
    gl_FragColor=vec4(elevationLight(light,site),1.);
}
`,fn=`attribute vec3 river;
centroid varying vec3 site;
centroid varying vec3 water;
void main(){
  site=position;
  water=river;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(site,1.);
}
`,vn=`uniform sampler2D deposits;
uniform float pixels;
centroid varying vec3 site;
centroid varying vec3 water;
void main(){
  vec3 p=site;
  vec3 V=normalize(eyeLocal-p);
  bool upper=p.z>103.;
  float reach=length(eyeLocal-p);
  float footprint=reach/max(1.,pixels);
  float width=water.z;
  float farPass=smoothstep(1.36,9.17,footprint);
  // Depth and sediment are sampled normal to the changing banks. The
  // two coordinates are lateral fraction and distance up the valley.
  vec2 uv=vec2(.5+.5*water.x,p.z/12288.);
  float lod=log2(max(1.,footprint*112./max(4.,width)));
  vec2 below=textureLod(deposits,uv,lod).rg;
  float shoal=1.-smoothstep(.641,1.019,abs(water.x));
  if(!upper)below=vec2(.867*shoal,.467);
  float depth=clamp(below.r,.0,1.);
  float shore=1.-smoothstep(.097,.467,depth);
  float sand=below.g;
  float t=epoch*.0363;
  vec2 flow=upper?vec2(water.x*width,p.z):vec2(water.x*width,-p.x);
  vec3 wave=vec3(flow*vec2(.018,.031)+vec2(.0,.736*t),p.z*.00191);
  vec3 ripple=texture(mist,wave).rgb-.5;
  vec3 eddy=texture(mist,wave*3.371+.092*ripple).rgb-.5;
  vec3 bend=texture(mist,vec3(.00471*flow.x,.00144*flow.y+.031*t,.261)).rgb;
  float seam=hillFog(vec3(.0127*flow.x,.00417*flow.y+.29*t,.141)+.096*bend);
  float wake=smoothstep(.418,.812,.72*sand+.49*ripple.x+.27*seam+.42*eddy.r);
  vec3 N=normalize(vec3((.14*ripple.x+.181*eddy.g),1.,(.151*ripple.y+.252*eddy.b)));
  N=normalize(mix(N,vec3(.0,1.,.0),.882*farPass));
  vec3 ray=reflect(-V,N);
  float fresnel=.05+.82*pow(1.-clamp(dot(N,V),.0,1.),3.92);
  vec3 deep=mix(vec3(.005,.048,.064),vec3(.018,.164,.155),.23+.671*bend.g);
  vec3 shelf=mix(vec3(.136,.179,.116),vec3(.071,.236,.199),sand);
  vec3 bed=mix(shelf,deep,smoothstep(.014,.832,depth));
  bed*=.69+.469*seam+.239*bend.z;
  float sky=smoothstep(.11,.81,bend.x-.07+.281*ripple.y);
  vec3 reflection=mix(vec3(.031,.086,.083),valleyMist(ray),.28+.313*sky);
  vec3 light=mix(bed,reflection,fresnel+.028);
  // Shallows break into narrower ribbons of white water. Lower the
  // contrast once they are smaller than a pixel.
  float spray=(.14+.861*shore)*mix(wake,.254,farPass*.816);
  spray+=.151*(1.-smoothstep(23.,67.,width))*smoothstep(.02,.73,ripple.x+eddy.z);
  light=mix(light,vec3(.491,.587,.621),clamp(.586*spray,.0,.828));
  float highlight=pow(max(.0,dot(ray,valleySun)),mix(389.,197.,farPass));
  light+=vec3(1.63,.902,.526)*highlight*(1.-.689*farPass)*(.413+.611*seam);
  float shade=hillTexture(vec3(p.xz*.00317,.37)+vec3(water.x*.061,.0,.154));
  float direct=smoothstep(.329,.641,shade+.227*(bend.b-.5));
  light*=(.647+.623*direct)*(1.-.458*standShade(p,footprint));
  float outer=smoothstep(142.,258.,max(abs(p.x),abs(p.z)));
  if(outer<1.){
    if(abs(water.x)>1.334+.221*outer)discard;
    light=mix(reachWater(p,V,reach,water.x),light,outer);
  }
  gl_FragColor=vec4(elevationLight(light,p),1.);
}
`,hn=(e,n)=>.5*(e*e+n*n)/6371e3*b(290,1130,Math.hypot(e,n));function mn(e,n){const t=new Z,s=[],o=[],g=[];for(let u=0;u<e.length/8;u++){const z=u*8+4*n,f=e[z],x=e[z+1],r=e[z+2],h=e[z+3],p=Math.max(Math.abs(f),Math.abs(x)),l=n===0?12200:8600;if(p>l)break;const a=p>5140?16:p>1510?8:p>480?3:1;if(u%a||p<(n===0?136:132)||s.length>0&&e[z]===e[z-8]&&e[z+1]===e[z-7])continue;const i=s.length/3,d=n===0?.133*Math.min(r,82)*b(165,236,p)*(1-b(5621,6071,p)):0,c=(r+1.93+d)*(1-b(l*.81,l,p)),v=h-hn(f,x)-301*b(l*.961,l,p);for(const y of[-1,1])s.push(f+(n===0?y*c:0),v,x+(n===1?y*c:0)),o.push(y*c/r,b(150,2800,p),r);i>0&&g.push(i-2,i,i+1,i-2,i+1,i-1)}return t.setAttribute("position",new $(s,3)),t.setAttribute("river",new $(o,3)),t.setIndex(g),t}function un(e,n,t,s){const{pos:o,normal:g,field:u,trace:z,tiles:f}=s,x=new V(o,3),r=new V(g,3),h=new V(u,4,!0),p=new Tt(s.delta,4),l=new V(s.direction,3,!0),a=new V(s.traits,4,!0),i={value:3},d=t.replace("uniform sampler3D mist;","").replace("uniform float epoch,progress;",""),c=`#define PIXEL
`+pe+kt+d+Ge+cn,v=new I({uniforms:{...n,refinement:i},vertexShader:$e,fragmentShader:c}),y=new I({uniforms:v.uniforms,vertexShader:$e,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",colorWrite:!1});v.depthFunc=Te,v.depthWrite=!1;const w=[];for(const{i:P,j:k,tri:_,starts:D,min:R,max:G}of f){const W=new Z;W.setAttribute("position",x),W.setAttribute("normal",r),W.setAttribute("habitat",h),W.setAttribute("settle",p),W.setAttribute("direction",l),W.setAttribute("coarse",a),W.setIndex(new V(_,1)),W.setDrawRange(0,D[1]),W.boundingBox=new Se(new j(...R),new j(...G)),W.boundingSphere=W.boundingBox.getBoundingSphere(new fe);const H=new N(W,v);H.name="Uplift and erosion · "+P+" / "+k;const B=new N(W,y);B.renderOrder=-12,B.name="Terrain depth · "+P+" / "+k,e.add(B),H.userData.shield=B,H.userData.starts=D,w.push(H),e.add(H)}const S={value:0};function L(P){const k=new Z;k.setAttribute("position",new V(P.pos,3)),k.setAttribute("normal",new V(P.normal,3)),k.setAttribute("habitat",new V(P.field,4,!0)),k.setAttribute("peak",new V(P.peak,4)),k.setAttribute("irradiance",new V(P.irradiance,4,!0)),k.setIndex(new V(P.tri,1)),k.boundingBox=new Se(new j(...P.min),new j(...P.max)),k.boundingSphere=k.boundingBox.getBoundingSphere(new fe);const _=new I({uniforms:{...n,clarity:S},defines:{CRAGS:1},vertexShader:Qe,fragmentShader:c}),D=new I({uniforms:_.uniforms,vertexShader:Qe,fragmentShader:y.fragmentShader,colorWrite:!1}),R=new N(k,_),G=new N(k,D);return R.name="Snow line · light reflected between peaks",G.name="Snow line · depth",G.renderOrder=-12,e.add(R,G),{snow:_,ice:R,cover:G}}const F=s.summits?L(s.summits):null,T=new I({uniforms:n,vertexShader:fn,fragmentShader:t+Dt+vn,side:ge}),U=[0,1].map(P=>{const k=new N(mn(z,P),T);return k.name=P?"West tributary":"Headwater",e.add(k),k}),q=new I({uniforms:n,vertexShader:dn,fragmentShader:t+pn}),O=new xe;O.name="Gravel and braided channels";const X=new V(s.banks.pos,3),E=new V(s.banks.heights,1),A=new V(s.banks.turf,1,!0);for(const{min:P,max:k,index:_}of s.banks.groups){const D=new Z;D.setAttribute("position",X),D.setAttribute("lift",E),D.setAttribute("edge",A),D.setIndex(new V(_,1)),D.boundingBox=new Se(new j(...P),new j(...k)),D.boundingSphere=D.boundingBox.getBoundingSphere(new fe);const R=new N(D,q);R.name="Alluvial terrace",R.renderOrder=2,O.add(R)}for(const P of[!0,!1]){const k=s.fords[P?0:1],_=new Z;_.setAttribute("position",new V(k.pos,3)),_.setAttribute("lift",new V(k.heights,1)),_.setAttribute("edge",new V(k.turf,1,!0)),_.setIndex(new V(k.index,1));const D=new N(_,q);D.name=P?"West ford":"North ford",D.renderOrder=2,O.add(D)}e.add(O);const m=new gt,C=new Ae;return P=>{const k=P.u,_=P.quality<3?3-b(3.66,3.692,k)-b(3.698,3.724,k)-b(3.77,3.79,k):3-b(3.642,3.672,k)-b(3.682,3.705,k)-b(3.709,3.739,k),D=P.live?b(3.852,3.877,k)+b(3.9,3.923,k)+b(3.951,3.978,k):b(3.896,3.922,k)+b(3.932,3.954,k)+b(3.964,3.981,k);i.value=Math.max(_,D,P.quality<2?1:0);const R=Math.floor(i.value),G=k<(P.live?3.843:3.887);v.depthWrite=!G,v.depthFunc=G?Te:Oe,e.updateMatrixWorld(),C.multiplyMatrices(P.camera.projectionMatrix,P.camera.matrixWorldInverse).multiply(e.matrixWorld),m.setFromProjectionMatrix(C),S.value=P.quality===2?b(3.79,3.809,k):b(3.742,3.769,k),S.value*=1-(P.live?b(3.818,3.852,k):b(3.866,3.895,k));const W=F!==null&&S.value>0&&i.value===0;F&&(F.ice.visible=W&&m.intersectsBox(F.ice.geometry.boundingBox),F.cover.visible=G&&F.ice.visible,F.snow.depthWrite=!G,F.snow.depthFunc=G?Te:Oe);for(const H of w){const B=H.userData.starts,Y=W&&B.length>5?4:R;H.geometry.setDrawRange(B[Y],B[Y+1]-B[Y]),H.visible=m.intersectsBox(H.geometry.boundingBox),H.userData.shield.visible=G&&H.visible}O.visible=k>3.526&&k<3.982;for(const H of U)H.visible=O.visible}}const gn=`precision highp sampler3D;
uniform vec3 eyeLocal;
uniform float quality;
uniform sampler3D mist;
uniform float epoch,progress;
float saturate(float t){return clamp(t,0.,1.);}
uniform sampler2D canopyShade;
float standShade(vec3 p,float footprint){
  vec2 uv=p.xz/6144.+vec2(.5,.25);
  float fade=smoothstep(3.726,3.793,progress)*(1.-smoothstep(4.069,4.259,progress));
  float lod=clamp(log2(max(1.,footprint/3.)),.0,6.2);
  vec2 edge=min(uv,1.-uv);
  fade*=smoothstep(.0,.037,min(edge.x,edge.y));
  return fade*textureLod(canopyShade,uv,lod).r;
}
float hillFog(vec3 p){
  return dot(texture(mist,p).rgb,vec3(.619,.254,.127));
}
float hillTexture(vec3 p){
  return .706*hillFog(p)+.294*hillFog(p*5.169+vec3(.713,.181,.135));
}
// Supersaturated air in the lowest few hundred metres catches the dawn.
// Stop at the actual surface and evaluate the finite length of the slant path.
vec2 mountainFog(vec3 x){
  vec3 wind=vec3(.919,.031,-.237)*epoch;
  vec3 domain=(x+wind)*vec3(.000116,.000247,.000178);
  vec3 f=texture(mist,domain+vec3(.61,.143,.27)).rgb;
  float density=.711*f.r+.19*f.g+.099*f.b;
  float drift=hillFog(domain*2.91+f*.152);
  float cloud=smoothstep(.449,.724,density+.632*drift-.293);
  float column=smoothstep(6.,177.,x.y)*(1.-smoothstep(412.,708.,x.y));
  return vec2((.000021+.000538*cloud)*column,drift);
}
vec3 mountainInversion(vec3 L,vec3 v,float range){
  if(min(eyeLocal.y,eyeLocal.y+v.y*range)>=731.)return L;
  vec2 land=eyeLocal.xz+v.xz*range;
  float strength=smoothstep(180.,785.,eyeLocal.y)*
    (1.-smoothstep(7261.,19431.,eyeLocal.y))*smoothstep(981.,3529.,range);
  // The sheltered bowl stays clear. This also carries the light to the
  // smaller forest survey without an abrupt change at its boundary.
  strength*=smoothstep(218.,1194.,length(land));
  if(strength<.001)return L;
  float dy=abs(v.y)<.0001?.0001:v.y;
  vec2 entry=(vec2(11.,731.)-eyeLocal.y)/dy;
  float start=max(.0,min(entry.x,entry.y));
  float end=min(range,max(entry.x,entry.y));
  if(end<=start)return L;
  float span=min(5807.,end-start);
  vec2 b=mountainFog(eyeLocal+v*(start+.49*span));
  vec2 a=quality<2.5?b:mountainFog(eyeLocal+v*(start+.196*span));
  vec2 c=quality<2.5?b:mountainFog(eyeLocal+v*(start+.764*span));
  vec2 field=.328*a+.417*b+.255*c;
  float sun=pow(max(.0,dot(v,valleySun)),2.873);
  float lit=.42*sun+.612*smoothstep(.259,.634,field.y)+.092*(a.y-c.y);
  vec3 air=mix(vec3(.128,.206,.273),vec3(.877,.704,.481),lit);
  return mix(L,air,(1.-exp(-span*field.x))*strength);
}
vec3 elevationLight(vec3 color,vec3 p){
  vec3 v=p-eyeLocal;
  float reach=max(.001,length(v));
  vec3 d=v/reach;

  vec3 base=basinAir(color,p);
  if(progress>4.056) {
    // From under the canopy, the peaks disappear into the same sky the
    // forest draws beyond its far plane. Distant ridges lose contrast first.
    float cover=smoothstep(4.056,4.268,progress);
    float extinction=pow(max(.0,1.-cover),.819+.761*smoothstep(146.,1620.,reach));
    return mix(valleySky(d),base,extinction);
  }
  return mountainInversion(base,d,reach);
}
`;function xn(e,n,t,s,o,g,u,z){const f=new xe;f.name="Alpine watershed";const x=Vt(u);n.add(f,x.sky);const r=new ve(o.land.canopy,2048,2048,vt,ce);r.name="Dawn · cast shadows across both river banks",r.generateMipmaps=!0,r.minFilter=le,r.magFilter=J,r.needsUpdate=!0;const h={...z,canopyShade:{value:r},...t,...x.uniforms,mist:{value:s},eyeLocal:{value:new j}},p=`uniform vec3 eyeLocal;
`+It.replaceAll("cameraPosition","eyeLocal")+gn.replace("uniform vec3 eyeLocal;",""),l=en(e,n,h),a=un(f,h,p,o.land),i=$t(f,h,e.quality,p),d=ln(f,o.woods,h,p,g,e.quality),c=new j(...Ue);function v(y){const w=y.u;if(x.sky.visible=w>=3.749,f.visible=w>=3.458&&w<4.275,!f.visible){l.update(y),x.update(y.time,y.loop);return}const{scale:S,offset:L}=ze(w);f.position.fromArray(L).addScaledVector(c,S),f.scale.setScalar(S*qe),h.eyeLocal.value.copy(t.solarEye.value).sub(c).divideScalar(qe),x.update(y.time,y.loop),i(w),d(y),l.update(y),a(y)}return{update:v,dispose:l.dispose}}const et=`varying vec3 surfaceP;
void main(){
  vec3 n=normalize(position);
  float h=textureLod(mapEarth,geoUV(n),.0).r;
  float height=altitude(n,h);
#ifdef LOW_CLOUDS
  height=mix(.001839,.000936,localZone(n));
#endif
#ifdef HIGH_CLOUDS
  height=mix(.00249,.00164,localZone(n));
#endif
  surfaceP=n*(1.+height);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(surfaceP,1.);
}
`,yn=`uniform float quality;
varying vec3 surfaceP;
void main(){
  vec3 n=normalize(surfaceP);
  float nl=dot(n,daylight);
  vec3 V=normalize(observer-surfaceP);
  vec2 uv=geoUV(n);
  float lod=texWidth(uv);
  float visible=(1.-localZone(n))*(1.-smoothstep(3.615,3.755,progress)*smoothstep(.866,.983,n.y));
  float pixelAngle=max(length(dFdx(n)),length(dFdy(n)));
  if(visible<.001)discard;
  vec2 cloud=weather(n,lod,pixelAngle);
  float wet=cloud.x;
  float alpha=wet*.964;
#ifdef LOW_CLOUDS
  if(quality<2.5) {
    float high=cloud.y*.491;
    wet=mix(wet,cloud.y,high);
    alpha+=high*(1.-alpha);
  }
#endif
#ifdef HIGH_CLOUDS
  wet=cloud.y;
  alpha=wet*.491;
#endif
  vec3 canopy=n*(1.+.00178*wet);
  vec3 wall=normalize(cross(dFdx(canopy),dFdy(canopy)));
  alpha*=visible;
  if(alpha<.002)discard;
  if(nl<=-.219){
    gl_FragColor=vec4(airFromGround(vec3(.006,.012,.026),n,V,nl),alpha);
    return;
  }
  float shine=mix(.5,gas(n*69.+.0014*epoch),1.-smoothstep(.0018,.008,pixelAngle));
  float light=smoothstep(-.219,.243,nl);
  // Grazing cloud paths absorb more blue light near the terminator.
  float path=1.-smoothstep(.03,.38,abs(nl));
  light*=mix(1.,.641,path*smoothstep(3.31,3.48,progress));
  float edge=smoothstep(.261,.784,wet);
  float lit=.28+.764*sqrt(max(0.,nl));
  vec3 direct=vec3(1.,.965,.916)*lit*(.87+.383*shine);
  vec3 silver=vec3(.218,.263,.316)*(.86+.231*shine);
  vec3 dawn=vec3(.696,.371,.186)*(1.-smoothstep(.02,.31,abs(nl)));
  float facing=max(.0,dot(V,normalize(stellarEye)));
  dawn+=vec3(1.253,.366,.031)*pow(facing,11.)*path;
  float sunward=sat(dot(wall,daylight)-nl+.49);
  float close=1.-smoothstep(.0004,.000912,pixelAngle);
  if(close>0.&&quality>=2.5){
    // Evaluate a short step toward the light on close views. Screen
    // derivatives alone use the same slope for two adjacent pixels.
    vec2 bank=weather(normalize(n+daylight*.000782),lod,pixelAngle);
#ifdef HIGH_CLOUDS
    float neighbour=bank.y;
#else
    float neighbour=bank.x;
#endif
    sunward=mix(sunward,sat(.49+1.509*(wet-neighbour)),close);
  }
  float shade=.678+.663*sunward;
  shade*=.92+.089*smoothstep(.13,.869,wet);
  direct*=vec3(1.021,1.063,1.131);
  vec3 color=(mix(silver,direct,.39+.61*edge)+dawn)*light*shade+vec3(.006,.012,.026);
  gl_FragColor=vec4(airFromGround(color,n,V,nl),alpha);
}
`,wn=`varying vec3 sight;
void main(){
  vec3 d=normalize(sight);
  vec3 c=observer;
  float t=-dot(c,d);
  float h=length(c+t*d);
  const float top=1.0224;
  if(h>=top)discard;
  float w=sqrt(max(.0,top*top-h*h));
  float start=max(.0,t-w),end=t+w;
  if(end<=start)discard;

  vec3 radiance=vec3(0.),trans=vec3(1.);
  float cosTheta=dot(d,daylight);
  vec3 beta=vec3(.049,.129,.294);
  float forward=1./pow(max(.059,1.75-1.69*cosTheta),1.5);
  float stepLength=(end-start)/14.;
  for(int i=0;i<14;i++){
    vec3 p=c+d*(start+(float(i)+.5)*stepLength);
    float nl=dot(normalize(p),daylight);
    float depth=max(.0,length(p)-1.)/.001187;
    float ratio=stepLength/.001187;
    float rayleigh=exp(-depth)*ratio;
    float fog=exp(-depth*3.8)*ratio*.43;
    vec3 tau=beta*rayleigh+fog*.073;
    vec3 vis=exp(-tau);
    float phase=.41+.29*cosTheta*cosTheta;
    float twilight=smoothstep(-.207,.078,nl);
    vec3 shade=vec3(.021,.057,.173);
    vec3 warm=vec3(1.46,.714,.296);
    float dusk=1.-smoothstep(.041,.311,abs(nl));
    vec3 direct=mix(vec3(1.09,1.17,1.32),warm,dusk);
    vec3 scatter=mix(shade,direct,twilight);
    radiance+=trans*(1.-vis)*scatter*(phase+.039*forward);
    trans*=vis;

  }
  float facing=clamp(dot(d,normalize(-stellarEye)),-1.,1.);
  float glint=dawnArc(.0,dot(normalize(c+t*d),daylight),facing);
  float arc=glint*exp(-max(.0,h-1.)*327.)*(1.-smoothstep(1.014,top,h));
  radiance*=vec3(1.+.098*arc,1.-.612*arc,1.-.886*arc);
  radiance+=vec3(1.719,.462,.048)*arc;
  float altitude=R*(length(c)-1.);
  // Bring in the local sky over the entire descent through the mesosphere.
  // The high exponent compensates for the steep dark toe of the display curve.
  float path=mix(smoothstep(3.562,3.749,progress),1.-smoothstep(8200.,133000.,altitude),.329);
  float entry=pow(path,3.81);
  float glare=smoothstep(3.598,3.692,progress);
  float disk=smoothstep(3.659,3.692,progress);
  vec3 nearSky=valleySky(d,normalize(-stellarEye),glare,disk,1.-smoothstep(1730.,3620.,altitude));
  vec3 color=mix(radiance,nearSky,entry);
  float opacity=mix(1.-dot(trans,vec3(.19,.47,.34)),1.,entry);
  if(dawnCount>0){
    float warmth=morningLight(d);
    color+=vec3(1.,.436,.14)*warmth*(.081+.64*arc+.42*color);
  }
  gl_FragColor=vec4(color,opacity);
}
`,bn=`attribute vec3 site;
attribute vec2 flavour;
varying vec3 flux;
void main(){
  vec3 s=normalize(site);
  s.xz=spin(-rotation)*s.xz;
  vec3 n=meridian*s.x+north*s.y+east*s.z;
  vec2 uv=geoUV(n);
  float h=textureLod(mapEarth,uv,.0).r;
  float z=altitude(n,h)+.000109;
  vec3 p=n*(1.+z);
  vec3 V=observer-p;
  float night=1.-smoothstep(-.29,.081,dot(n,daylight));
  float intensity=night*smoothstep(-.035,.187,dot(n,normalize(V)));
  intensity*=1.-smoothstep(3.517,3.655,progress);
  float cloud=textureLod(mapEarth,uv,1.).b;
  intensity*=1.-.94*smoothstep(.416,.768,cloud);
  float lum=.046+.923*pow(flavour.y,3.);
  intensity*=1.-streetWeight(streets(uv)*.5+.25);
  float a=clamp(pixels/max(.031,length(V))*.00116,.064,4.31);
  float size=clamp(.51+a*(.61+.55*flavour.x),1.,4.37);
  gl_PointSize=size;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  flux=mix(vec3(1.,.269,.061),vec3(1.22,.853,.517),flavour.x)*lum*intensity;
  flux*=min(3.,a*a*1.39)/size;
}
`,zn=`varying vec3 flux;
void main(){
  vec2 p=2.*gl_PointCoord-1.;
  gl_FragColor=vec4(flux*exp(-dot(p,p)*3.),1.);
}
`;function kn(e,n,t,s,o,g,u,z,f,x){const r=new ve(o,2048,1024,Be,ce);if(r.name="Relief, moisture and two-level weather atlas",r.wrapS=Ne,r.generateMipmaps=!0,r.magFilter=J,r.minFilter=le,r.needsUpdate=!0,u.byteLength!==2048*2048*2)throw Error("Incomplete settlement survey");const h=new ve(u,2048,2048,Ce,ce);if(h.name="Ground lights · perigee",h.generateMipmaps=!0,h.magFilter=J,h.minFilter=le,h.needsUpdate=!0,z.byteLength!==1536*1536*2)throw Error("Incomplete light survey");const p=new ve(z,1536,1536,Ce,ce);p.name="Perigee · boroughs and crossings",p.generateMipmaps=!0,p.magFilter=J,p.minFilter=le,p.needsUpdate=!0;const l=new j(.17,.753,-.619).normalize(),a=l.clone().cross(new j(0,1,0)).normalize(),i=a.clone().cross(l).normalize(),d=new j(...re),c=new xe;c.name="The living planet",e.add(c);const v={...n,mist:{value:t},divides:{value:s},mapEarth:{value:r},street:{value:h},district:{value:p},observer:{value:new j},daylight:{value:d.clone().normalize().negate()},north:{value:l},east:{value:a},meridian:{value:i},rotation:{value:0},valleyTime:{value:0},valleyCycle:{value:0}},y=new Z;y.setAttribute("position",new V(f.vertices,3)),y.setIndex(new V(f.index,1)),y.boundingSphere=new fe(new j,1.003);const w=new N(y,new I({uniforms:v,vertexShader:pe+et,fragmentShader:`#define PIXEL
`+pe+kt+"varying vec3 surfaceP;void main(){gl_FragColor=vec4(orbitalSurface(surfaceP),1.);}"}));w.name="Cube-sphere · relief",w.renderOrder=76,c.add(w);const S=je(x),L=["LOW_CLOUDS","HIGH_CLOUDS"].map((q,O)=>{const X=new N(S,new I({uniforms:v,defines:{[q]:1},vertexShader:pe+et,fragmentShader:`#define PIXEL
`+pe+yn,transparent:!0,depthWrite:!1}));return X.name=O?"Cirrus":"Maritime cloud",X.renderOrder=112+O,c.add(X),X}),F=new N(Ve(),new I({uniforms:v,vertexShader:Pe,fragmentShader:pe+Ot+Ge+wn,transparent:!0,depthWrite:!1,premultipliedAlpha:!0}));F.name="Upper atmosphere · optical path",F.frustumCulled=!1,F.renderOrder=115,c.add(F);const T=new be(We(g,1),new I({uniforms:v,vertexShader:pe+bn,fragmentShader:zn,transparent:!0,blending:Q,depthWrite:!1}));T.name="Night · settlements",T.frustumCulled=!1,T.renderOrder=110,c.add(T);function U(q){if(c.visible=q.u>1.719&&q.u<3.798,!c.visible)return;const{scale:O,offset:X}=ze(q.u);c.position.fromArray(X).addScaledVector(d,O),c.scale.setScalar(O*we),v.rotation.value=.064*Math.sin(q.time*.00179+.11*q.loop),v.observer.value.copy(n.solarEye.value).sub(d).divideScalar(we),v.valleyTime.value=q.time,v.valleyCycle.value=n.turn.value,F.visible=q.u<3.749||(v.observer.value.length()-1)*6371e3>8190,T.visible=q.u>1.844&&q.u<3.655,L.forEach((E,A)=>E.visible=q.u<3.755&&(A===0||q.quality>=3))}return{update:U,uniforms:v}}const he=`precision highp sampler3D;
uniform sampler3D mist;
uniform float progress,epoch,turn,pixels,quality;
uniform vec3 solarEye;
uniform vec3 giant,ringNormal,moonLight,moonCold,moons[3];
uniform sampler2D belts;
const float PHOTOSPHERE=12.5;
const float JOVIAN=19.3;
const float PI=3.141592653589793;
const vec3 gold=vec3(1.,.538,.216);
float sq(float x){return x*x;}
float sat(float t){return clamp(t,0.,1.);}
mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float n3(vec3 p){return dot(texture(mist,p).rgb,vec3(.625,.25,.125));}
float clouds(vec3 p){
  vec3 v=texture(mist,p).rgb;
  return dot(v,vec3(.492,.269,.129))+.11*n3(p*5.17+vec3(.226,-.913,.582));
}
float occulter(vec3 p,vec3 d,vec3 o,float radius){
  vec3 m=o-p;
  float t=dot(m,d);
  if(t<.0)return 1.;
  float h=length(m-t*d);
  float soft=max(.009,.29*t*PHOTOSPHERE/length(p));
  return smoothstep(radius-soft,radius+soft,h);
}
// The belt is one texel tall. Integrate along the radius only. Shadow
// rays may be inside nonuniform branches so give them an explicit footprint.
vec4 bands(float r,float dr){
  float level=log2(max(1.,(4096./24.)*dr));
  return textureLod(belts,vec2((r-22.)/24.,.5),level);
}
float transmission(float r,float dr){
  float tau=bands(r,dr).a*smoothstep(22.,22.26,r)*(1.-smoothstep(45.7,46.,r));
  return exp(-2.53*tau);
}
float diskShadow(vec3 p,vec3 s) {
  float k=dot(s,ringNormal);
  float d=dot(giant-p,ringNormal)/k;
  if(d<0.)return 1.;
  float r=length(p+s*d-giant);
  if(r<19.||r>49.)return 1.;
  // Average transmittance across the apparent stellar disk. A broad
  // penumbra appears where the rings are high above the cloud deck.
  float w=min(1.41,.193*d*PHOTOSPHERE/(length(p)*max(.164,abs(k))));
  float dr=max(.52*w,.72*length(solarEye-p)/pixels);
  float flux=.34*transmission(r,dr);
  flux+=.231*(transmission(r+w,dr)+transmission(r-w,dr));
  flux+=.099*(transmission(r+2.1*w,dr)+transmission(r-2.1*w,dr));
  return flux;
}
`,St=`precision highp sampler3D;
attribute vec4 orbit;
attribute vec4 shape;
#ifndef BELT
  attribute vec4 origin;
  attribute vec3 tip;
#endif
uniform vec3 diskX,diskY,ringNormal,solarEye;
uniform float epoch,progress,pixels;
uniform sampler3D mist;
varying vec3 guide,point,grain,relative;
flat varying float hue,footprint;
flat varying vec4 rockFrame;
flat varying vec3 inverseScale;
mat2 rot(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
vec3 displace(vec3 q,vec3 shift,float seed){
  vec3 fault=textureLod(mist,(q+shift)*.082,0.).rgb-.5;
  vec3 frost=textureLod(mist,(q+shift)*.188,0.).rgb-.5;
  float facet=sin(dot(q,vec3(3.71,5.81,3.13))+seed*117.);
  float contour=.879+.056*facet+dot(fault,vec3(.367,.183,.15))+.166*frost.y;
#ifndef BELT
  // A fragment cleaves along several planes. Measuring the furthest
  // extent in a skew frame keeps the radial surface single-valued even
  // at a sharp corner. The broken ends are rougher than the long faces.
  vec3 skew=q+q.yzx*(fract(seed*vec3(7.,13.,23.))-.5)*.727;
  vec3 ends=max(skew,-skew*(.821+.582*fract(seed*vec3(9.,17.,29.))));
  float shear=abs(dot(q,vec3(-.861,.73,.682)));
  float spine=max(max(ends.x,ends.y),max(ends.z,shear*.821));
  float scar=dot(q,vec3(.671,.822,-.471))+.16*fault.g;
  float split=exp(-abs(scar+.271-.329*fract(seed*47.))*21.);
  float cut=min(1.13,(.769+.15*fract(31.*seed))/max(.657,spine));
  float cleft=.438+.536*smoothstep(.06,.73,seed);
  cut+=.143*fault.r+.087*frost.g-.061*split+.019*facet;
  contour=mix(contour,cut,cleft);
#endif
  return q*clamp(contour,.331,1.251);
}
void main(){
  float seed=shape.x;
#ifdef BELT
  float radius=orbit.y;
  float t=orbit.x+epoch*.0029*pow(35.86/radius,1.5);
  vec3 local=vec3(cos(t)*radius,.0,sin(t)*radius);
  local.y=(seed-.5)*.184*local.x+orbit.z*local.z;
#else
  vec3 local=diskX*orbit.x+diskY*orbit.y+ringNormal*orbit.z;
#endif
  float d=length(solarEye-(modelMatrix*vec4(local,1.)).xyz);
  float side=smoothstep(.03,.34,d);
#ifdef BELT
  side*=smoothstep(1.832,1.943,progress)*(1.-smoothstep(3.402,3.523,progress));
#else
  side*=1.-smoothstep(9.5+orbit.w*101.,32.+orbit.w*192.,d);
#endif
  footprint=pixels*orbit.w*side/max(.01,d);
  // Keep the pattern attached to the unrotated solid as it tumbles.
  vec3 shift=vec3(3.17,4.23,-.819)*seed;
  vec3 basis=position;
  vec3 p=displace(position,shift,seed);
#ifndef BELT
  float radiusPx=pixels*orbit.w/max(.01,d);
  if(origin.w>.0&&radiusPx<1.816*origin.w){
    float blend=smoothstep(origin.w,1.816*origin.w,radiusPx);
    vec3 from=displace(origin.xyz,shift,seed),to=displace(tip,shift,seed);
    p=mix(.5*(from+to),p,blend);
    basis=mix(.5*(origin.xyz+tip),basis,blend);
  }
#endif
  grain=p+shift;
  vec3 axes=vec3(1.,shape.yz);
#ifndef BELT
  axes.z*=.642+.385*smoothstep(.07,.81,fract(seed*17.));
#endif
  inverseScale=1./axes;
  p*=axes;
  guide=basis/axes;
  mat2 tilt=rot(shape.w*epoch+seed*5.8),spin=rot(.87*shape.w*epoch+seed*4.1);
  rockFrame=vec4(tilt[0],spin[0]);
  p.xy=tilt*p.xy;
  guide.xy=tilt*guide.xy;
  p.xz=spin*p.xz;
  guide.xz=spin*guide.xz;
  relative=p;
  p*=orbit.w*side;
  point=(modelMatrix*vec4(local+p,1.)).xyz;
  hue=seed;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(local+p,1.);
}
`,Lt=`varying vec3 guide,point,grain,relative;
flat varying float hue,footprint;
flat varying vec4 rockFrame;
flat varying vec3 inverseScale;
#ifndef BELT
// Fractures between uneven grains of frozen material. Find the two
// nearest growth centres and the signed distance to their bisector.
vec3 frostCells(vec3 p){
  vec3 cell=floor(p),q=fract(p),one=vec3(.0),two=vec3(1.);
  float a=5.,b=5.,salt=0.;
  for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec3 off=vec3(float(x),float(y),float(z));
    vec3 h=fract((cell+off)*vec3(.1031,.103,.0973));
    h+=dot(h,h.yxz+33.33);
    vec3 scatter=fract((h.xxy+h.yxx)*h.zyx);
    vec3 r=off+.137+.726*scatter-q;
    float d=dot(r,r);
    if(d<a){two=one;one=r;b=a;a=d;salt=scatter.z;}
    else if(d<b){two=r;b=d;}
  }
  return vec3((b-a)*.5/length(two-one),salt,a);
}
vec3 inside(vec3 d){
  d.xz=mat2(rockFrame.zw,-rockFrame.w,rockFrame.z)*d.xz;
  d.xy=mat2(rockFrame.xy,-rockFrame.y,rockFrame.x)*d.xy;
  return normalize(d*inverseScale);
}
#endif
float basin(vec3 p){
  return dot(textureLod(mist,p,.0).rgb,vec3(.621,.25,.129));
}
void main(){
  vec3 axis=normalize(guide);
  vec3 dx=dFdx(relative),dy=dFdy(relative);
  vec3 n=normalize(cross(dx,dy));
  #ifdef BELT
  n=normalize(n+axis*1.19);
#else
  n=normalize(n+axis*mix(1.05,.344,smoothstep(.184,.886,hue)));
#endif
  vec3 L=normalize(-point),V=normalize(solarEye-point);
  float lit=occulter(point,L,giant,JOVIAN);
  vec3 ice=mix(vec3(.327,.215,.131),vec3(.852,.898,.932),smoothstep(.02,.951,hue));
  float depth=.53,vein=0.;
  float fracture=0.,powder=.0,trapped=.0,plate=.0,crush=.0;
  if(footprint>2.5){
    vec3 stratum=texture(mist,grain*.142).rgb-.5;
    float medium=smoothstep(8.,36.,footprint);
    float fine=smoothstep(27.,89.,footprint);
    vec3 rind=texture(mist,grain*.374+stratum*.081).rgb-.5;
    float fleck=texture(mist,grain*.897+.093*rind).g-.5;
    float f=dot(stratum,vec3(1.32,.77,.53))+.52*medium*rind.r+.31*fine*fleck;
    float blend=smoothstep(2.5,14.,footprint);
    vein=exp(-sq((f+.124)*17.))*blend;
    float pits=smoothstep(.646,.821,.5+medium*rind.g+.391*stratum.r);
    // Evaluate slopes at a fixed scale on the original solid, then rotate
    // the result with the rock. The smallest pits stay stable on a pause.
    vec3 u=grain*.281+.061*stratum;
    float h=mix(.032,.009,fine);
    vec3 grad=vec3(
      basin(u+vec3(h,.0,.0))-basin(u-vec3(h,.0,.0)),
      basin(u+vec3(.0,h,.0))-basin(u-vec3(.0,h,.0)),
      basin(u+vec3(.0,.0,h))-basin(u-vec3(.0,.0,h)));
    grad=1.22*grad+.214*rind;
#ifndef BELT
    if(footprint>8.){
      float resolution=smoothstep(8.,47.,footprint);
      vec3 micro=textureLod(mist,grain*3.663+.187*rind+.124*stratum,.0).rgb-.5;
      vec3 chips=textureLod(mist,grain*1.817+.37*stratum,.0).rgb-.5;
      vec3 uv=grain*vec3(2.139,4.872,2.741)+.451*stratum+.237*rind+.083*chips+.044*micro;
      uv.x+=.321*uv.y;
      uv.z+=.219*uv.x;
      uv*=.764+.601*fract(47.48*hue);
      vec3 cell=frostCells(uv);
      float width=.009+.937/footprint;
      float gap=cell.x;
      float crack=exp(-sq(gap/width));
      float ridge=exp(-sq((gap-1.88*width)/(.77*width)));
      plate=(cell.y-.5)*resolution;
      float erode=.5+.571*chips.z+.76*micro.g+.4*fleck+.62*rind.b;
      float crust=smoothstep(-.38,.191,rind.r+.95*stratum.b-.06+.382*chips.y);
      fracture=resolution*crack*(.93+.91*plate)*sat(.57+erode)*(.113+.87*crust);
      powder=resolution*sat(.42+.46*ridge+.77*chips.g+micro.r+.57*fleck-.387*cell.z);
      grad+=resolution*(.421*chips+.571*micro+.313*rind)*(.217+1.34*powder);
      grad*=.351+.92*powder+.398*fracture;
      depth+=resolution*(.587*(erode-.5)+crust*(.158*ridge-.23*crack))+.26*plate;
      vec3 path=inside(refract(-V,n,.753));
      vec3 core=grain+.22*path+.04*rind;
      float dust=basin(.933*core+.11*stratum);
      vec3 offset=grain-hue*vec3(3.17,4.23,-.819);
      float seam=dot(offset,vec3(.6,.254,-.754))+.144*stratum.g+.096*rind.x+.027*micro.b;
      float slice=seam-.147+.339*fract(hue*33.18);
      float ribs=cos(slice*103.)+.43*sin(slice*261.+.70*chips.g);
      float shatter=exp(-abs(slice+.194*path.z+.044*chips.g-.34*(dust-.5))*27.);
      float lobe=.6+.4*sin(.371+21.89*hue);
      crush=resolution*lobe*(exp(-abs(slice)*61.)+.139*exp(-abs(slice)*4.)*max(0.,ribs));
      trapped=resolution*sat(.29+.721*(dust-.5)+.392*shatter+.671*chips.z+.191*micro.r);
    }
#endif
    grad.xy=mat2(rockFrame.xy,-rockFrame.y,rockFrame.x)*grad.xy;
    grad.xz=mat2(rockFrame.zw,-rockFrame.w,rockFrame.z)*grad.xz;
    grad-=n*dot(n,grad);
    n=normalize(n-blend*grad);
    depth+=blend*(.76*f-.221*pits);
    ice*=mix(vec3(.443,.379,.302),vec3(1.32,1.391,1.478),sat(depth));
  }
#ifdef BELT
  ice*=vec3(.431,.324,.291);
#endif
  float diffuse=max(.0,dot(n,L));
  vec3 H=normalize(L+V);
  float spec=pow(sat(dot(n,H)),26.+21.*hue);
  float edge=sq(1.-sat(dot(n,V)));
  float forward=pow(sat(-dot(L,V)),4.);
  vec3 light=vec3(.041,.052,.072)*(.91+.693*depth);
  light+=vec3(.116,.073,.034)*sat(dot(n,normalize(giant-point)));
  light+=lit*vec3(1.,.906,.783)*(.051+diffuse*1.476);
  vec3 result=light*ice;
  result+=lit*spec*vec3(1.,.92,.83)*(.251+.772*vein+.29*hue);
  result+=lit*vec3(.421,.617,.91)*edge*(.117+forward*hue*.714);
#ifndef BELT
  // The neighbouring planet and the ring plane are bright even on the
  // shadow side. Fresnel reflection runs across the cleavage planes.
  float frost=smoothstep(.01,.86,hue);
  float relief=smoothstep(3.,29.,footprint);
  vec3 R=reflect(-V,n);
  vec3 home=giant-point;
  float r=JOVIAN/length(home);
  float against=smoothstep(sqrt(max(.01,1.-r*r))-.066,.973,dot(normalize(home),R));
  float mirror=exp(-sq(dot(R,ringNormal)*12.));
  float reflection=.043+.781*edge+.068*plate;
  vec3 glint=vec3(1.,.597,.341)*against*(.591+.358*powder);
  glint+=vec3(.754,.861,1.)*mirror*(.667-.38*powder);
  float absorb=sat(.712*depth+.267*powder+.157*fracture);
  float body=pow(sat(dot(-L,V)),1.78);
  float thin=pow(1.-sat(dot(axis,V)),1.39);
  float through=lit*(.143+.91*body)*(.217+thin+.46*trapped)*(.28+.92*trapped);
  vec3 blue=vec3(.197,.427,.671);
  float glitter=pow(sat(dot(R,L)),96.)*(1.-.85*powder);
  result*=mix(vec3(1.),mix(vec3(.23,.384,.509),vec3(.846,.973,1.12),absorb),frost*relief);
  result+=frost*relief*reflection*glint;
  result+=frost*through*blue*(.411+.68*vein+.34*powder);
  result+=lit*(.633*fracture+.457*crush)*vec3(.624,.89,1.)*(.036+.448*frost)*(.38+.72*edge+.49*body);
  result+=lit*crush*frost*trapped*vec3(.382,.74,1.26);
  result+=lit*vec3(1.,.978,.891)*frost*(2.32*glitter+powder*powder*spec+.416*fracture*edge);
#endif
  gl_FragColor=vec4(result,1.);
}
`,tt=({orbit:e})=>{const n=new Float64Array(e.length/4);for(let t=0;t<n.length;t++)n[t]=.0029*(35.86/e[t*4+1])**1.5;return n};function Sn(e,n,t){const s=t.fine,o=t.rocks,g=tt(s),u=tt(o),z=g.length+u.length,f=new I({uniforms:n,vertexShader:St,fragmentShader:he+Lt});function x(w){const S=new me;S.setAttribute("position",new V(w.position,3)),S.setAttribute("origin",new V(w.origin,4)),S.setAttribute("tip",new V(w.tip,3)),S.setIndex(new V(w.index,1));const L=new Float32Array(z*8),F=new Le(L,8);F.setUsage(ut),S.setAttribute("orbit",new ue(F,4,0)),S.setAttribute("shape",new ue(F,4,4));const T=new N(S,f);return T.name="Orbital debris · "+w.index.length/3+" faces",T.frustumCulled=!1,e.add(T),S.instanceCount=0,{obj:T,geo:S,values:L,buffer:F,end:0}}const r=t.grains.map(x),[,h,p,l,a]=t.grains.map(w=>w.threshold),i=new Ae().makeBasis(n.diskX.value,n.diskY.value,n.ringNormal.value);i.setPosition(n.giant.value);const d=i.clone().invert(),c=new j,v=new Ae;function y(w,S){for(const q of r)q.end=0;c.copy(w.camera.position).applyMatrix4(d);const L=v.multiplyMatrices(w.camera.matrixWorldInverse,i).elements,F=w.camera.projectionMatrix.elements,T=n.pixels.value;function U({orbit:q,shape:O},X){const E=Math.floor(X.length*S);for(let A=0;A<E;A++){const m=A*4,C=q[m+1],P=q[m+2],k=q[m+3],_=q[m]+w.time*X[A],D=C*Math.cos(_),R=C*Math.sin(_),G=D-c.x,W=R-c.y,H=P-c.z,B=G*G+W*W+H*H,Y=32+192*k;if(B>Y*Y)continue;const te=-(D*L[2]+R*L[6]+P*L[10]+L[14]),ae=k*1.8+.035;if(te<=-ae||(Math.abs(D*L[0]+R*L[4]+P*L[8]+L[12])-ae)*F[0]>te+ae||(Math.abs(D*L[1]+R*L[5]+P*L[9]+L[13])-ae)*F[5]>te+ae)continue;const ee=Math.sqrt(B),de=k*T/Math.max(.01,ee),Me=de<h?0:de<p?1:de<l?2:de<a?3:4,ke=r[Me],ne=ke.end,se=ke.values;se[ne]=D,se[ne+1]=R,se[ne+2]=P,se[ne+3]=k,se[ne+4]=O[m],se[ne+5]=O[m+1],se[ne+6]=O[m+2],se[ne+7]=O[m+3],ke.end+=8}}w.u>2.097&&w.u<2.634&&U(o,u),w.u>2.176&&w.u<2.618&&U(s,g);for(const q of r)q.geo.instanceCount=q.end/8,q.obj.visible=q.end>0,q.end&&(q.buffer.clearUpdateRanges(),q.buffer.addUpdateRange(0,q.end),q.buffer.needsUpdate=!0)}return y}const Ln=`attribute vec3 tangent;
attribute vec3 bitangent;
attribute vec4 field;
uniform float epoch,turn,flame,eclipse;
uniform vec3 stellarEye;
varying vec3 flux;
void main(){
  float t=field.x,twist=field.y;
  float env=.5+.5*sin(1.71*twist+epoch*.23);
  float flare=sin(t*3.14159265);
  float a=field.z;
  vec3 point=normalize(position+tangent*(a*cos(t*3.14159))+
      bitangent*(a*.18*(cos(t*9.4+twist+.21*epoch)+.37*env)));
  point*=12.41+field.w*flare*(.69+.61*env+.063*sin(t*11.+twist+.26*epoch));
  float rotation=.387-.009*epoch-.327*turn;
  point.xz=mat2(cos(rotation),sin(rotation),-sin(rotation),cos(rotation))*point.xz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
  float e=(.26+.74*env)*(.55+.45*sin(t*32.+twist+epoch*.61));
  // Test the far half of each loop against the spherical photosphere.
  vec3 eye=normalize(stellarEye-point);
  float travel=max(.0,-dot(point,eye));
  float visibility=smoothstep(12.463,12.526,length(point+travel*eye));
  float tangentView=1.-smoothstep(.03,.489,abs(dot(normalize(point),eye)));
  float pulse=.4+.6*pow(abs(cos(t*6.31-.45*epoch+twist*.71)),2.);
  vec3 ember=mix(vec3(1.,.113,.012),vec3(1.,.462,.097),env*pulse*.845);
  flux=ember*(.043+.173*e)*flame*visibility*(.214+tangentView*(1.33+.92*eclipse))*(.818+.37*pulse);
}
`,qn=`varying vec3 flux;
void main(){gl_FragColor=vec4(flux,1.);}
`,Pn=`varying vec3 local;
uniform vec3 diskX,diskY;
void main(){
  local=diskX*position.x+diskY*position.y;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
}
`,Mn=`uniform vec4 ringHits[6];
uniform float ringPower[6];
uniform int ringCount;
varying vec3 local;
void main(){
  vec3 p=giant+local;
  vec3 L=normalize(-p),V=normalize(solarEye-p);
  float mu=abs(dot(V,ringNormal));
  float r=length(local);
  vec4 band=bands(r,.62*length(vec2(dFdx(r),dFdy(r))));
  // Transfer extinction to resolved fragments at close range. Limiting
  // the planar contribution after the secant also works for grazing rays.
  float nearWeight=smoothstep(1.86,12.47,length(solarEye-p));
  float tau=band.a*(.031+.969*nearWeight);
  tau*=smoothstep(22.,22.12,r)*(1.-smoothstep(45.89,46.,r));
  float alpha=nearWeight*(1.-exp(-tau/max(mu,.024)));
  float shadow=occulter(p,L,giant,JOVIAN)*occulter(p,L,moons[0],2.03);
  float forward=pow(sat(-dot(L,V)),4.);
  float side=step(.0,dot(V,ringNormal)*dot(L,ringNormal));
  float diffuse=mix(.33,.82,side)+forward*.232;
  vec3 ice=mix(vec3(.493,.357,.247),vec3(.985,.929,.871),band.b);
  vec3 shade=ice*(shadow*diffuse*band.r+vec3(.026,.032,.046));
  for(int i=0;i<ringCount;i++){
    float wake=length(local-ringHits[i].xyz)-ringHits[i].w*26.;
    float sunward=step(.0,dot(ringHits[i].xyz,local));
    float shard=pow(.5+.5*sin(3.81*r+.14*wake),4.);
    float band=exp(-.0124*wake*wake)*ringPower[i];
    shade+=vec3(.578,.755,1.25)*band*(.61+shard)*(.41+band*.67);
    alpha*=1.+.185*band*sunward;
  }
  gl_FragColor=vec4(shade,min(1.,alpha));
}
`,Fn=`uniform vec4 ringHits[6];
uniform float ringPower[6];
uniform int ringCount;
attribute vec3 tone;
uniform vec3 diskX,diskY,ringNormal,solarEye;
uniform float epoch,pixels;
varying vec4 color;
varying vec3 sunPosition;
varying float sizePx;
void main(){
  float t=position.x+epoch*.0029*pow(35.86/position.y,1.5);
  vec3 local=(diskX*cos(t)+diskY*sin(t))*position.y+ringNormal*position.z;
  float energy=0.,motion=0.;
  for(int i=0;i<ringCount;i++){
    float front=length(local-ringHits[i].xyz)-ringHits[i].w*26.;
    float wave=exp(-.021*front*front)*ringPower[i];
    motion+=wave*sin(.52*front);
    energy+=wave;
  }
  local+=clamp(motion,-1.5,1.5)*ringNormal*(.18+.21*tone.y);
  energy=min(energy,1.8);
  vec3 p=(modelMatrix*vec4(local,1.)).xyz;
  float range=max(.05,length(solarEye-p));
  float a=pixels*tone.x/range;
  sizePx=clamp(.83*a+.86,1.24,6.52);
  gl_PointSize=sizePx;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
  vec3 light=normalize(-p);
  float behind=dot(-local,light);
  float eclipse=behind>.0?smoothstep(16.6,21.8,length(local+behind*light)):1.;
  sunPosition=mat3(viewMatrix)*light;
  vec3 tint=mix(vec3(.287,.202,.138),vec3(.753,.831,.887),tone.y)*tone.z;
  float alpha=clamp(1.17*a*a,.0,.921)*smoothstep(.05,1.384,range)*(1.-smoothstep(29.,106.,range));
  tint+=vec3(.46,.722,1.)*energy*2.68;
  color=vec4(tint*(.115+.885*eclipse),alpha);
}
`,Tn=`varying vec4 color;
varying vec3 sunPosition;
varying float sizePx;
void main(){
  vec2 xy=vec2(2.*gl_PointCoord.x-1.,1.-2.*gl_PointCoord.y);
  float r=length(xy);
  if(r>=1.)discard;
  vec3 n=vec3(xy,sqrt(1.-r*r));
  float diffuse=max(.0,dot(n,sunPosition));
  float sparkle=pow(max(.0,dot(n,normalize(sunPosition+vec3(0.,0.,1.)))),11.);
  float weight=smoothstep(1.6,5.,sizePx);
  vec3 light=vec3(.154,.168,.219)+vec3(1.,.93,.827)*(1.42*diffuse+sparkle*.693);
  gl_FragColor=vec4(mix(vec3(.723),light,weight)*color.rgb,color.a*(1.-smoothstep(.17+.51*weight,1.,r)));
}
`,En=`attribute vec3 tone;
uniform float epoch,turn,pixels,progress;
uniform vec3 nucleus;
varying vec3 flux;
void main(){
  vec3 axis=normalize(nucleus);
  vec3 east=normalize(cross(vec3(.0,1.,.0),axis));
  vec3 up=cross(axis,east);
  bool ion=tone.y<.5;
  float lifetime=ion?.023:.011;
  float phase=fract(tone.x+epoch*lifetime+.163*turn);
  float t=phase*phase;
  float z=position.z;
  float width=ion?.091+.86*t:.118+2.31*t;
  float stream=sin(17.*t-.416*epoch+turn);
  vec2 spread=position.xy*vec2(1.,.58);
  spread.x+=sin(31.*z)*.713;
  spread.y+=cos(33.*z+1.271)*.472;
  float bend=t*t*(ion?-1.947:-9.26);
  vec3 p=axis*t*(ion?43.:24.4);
  p+=east*(width*spread.x+bend+.831*t*stream);
  p+=up*(width*spread.y+.428*t*cos(11.*t-.378*epoch));
  vec4 view=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*view;
  // Project the flow in its current spatial basis on either side of the
  // galactic-to-solar transition.
  float r=pixels*length(modelMatrix[0].xyz)/max(.001,-view.z);
  float size=clamp(r*(.032+.336*tone.z),1.,8.);
  gl_PointSize=size;
  vec3 c=ion?vec3(.123,.417,1.31):vec3(.927,.617,.31);
  float outflow=smoothstep(.0,.012,phase)*(1.-smoothstep(.784,.997,phase));
  float fade=smoothstep(1.567,1.724,progress)*(1.-smoothstep(2.79,2.94,progress));
  float pulse=.891+.187*sin(t*61.-epoch*.741+z*4.);
  flux=c*outflow*fade*pulse*(.029+.216*pow(1.-t,4.34))*min(r*r*.014,1.97)/(size*size);
}
`,An=`varying vec3 flux;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  gl_FragColor=vec4(flux*exp(-dot(p,p)*3.),1.);
}
`,Cn=`uniform vec3 nucleus;
varying vec3 local;
void main(){
  vec3 rel=solarEye-nucleus;
  vec3 ray=normalize(normalize(local)*4.51-rel);
  vec3 point=rel-ray*dot(rel,ray);
  float r=length(point);
  vec3 light=normalize(-nucleus);
  float facing=dot(point,light);
  float gas=exp(-r*1.241)*(.734+.231*n3(point*.712+.019*epoch));
  float inner=exp(-r*3.628);
  float bow=exp(-sq((r-1.223+.37*facing)*3.91))*smoothstep(-.36,.45,facing);
  float core=exp(-sq(r*5.39));
  vec3 color=vec3(.059,.423,.351)*(gas+.354*bow);
  color+=vec3(.665,.879,1.)*(inner+3.21*core);
  float fade=smoothstep(1.567,1.724,progress)*(1.-smoothstep(2.79,2.94,progress));
  color*=fade*(1.-smoothstep(2.69,3.883,r));
  gl_FragColor=vec4(color,1.);
}
`,Re=`varying vec3 local;
void main(){
  local=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`,nt=(e,n,t)=>new j(e,n,t);function ie(e,n,t,s=3){e.setAttribute(n,new V(t,s))}function _n(e,{pos:n,tangent:t,bitangent:s,field:o}){const g=new Z;ie(g,"position",n),ie(g,"tangent",t),ie(g,"bitangent",s),ie(g,"field",o,4);const u=new Et(g,new I({uniforms:e,vertexShader:Ln,fragmentShader:qn,transparent:!0,depthWrite:!1,blending:Q}));return u.frustumCulled=!1,u.renderOrder=103,u.name="Magnetic loops",u}function jn(e){const n=e.length/4,t=new ve(e,n,1,Be);return t.name="Optical thickness · resonant gaps",t.generateMipmaps=!0,t.minFilter=le,t.magFilter=J,t.needsUpdate=!0,t}function Dn(e,n,t){const s=new At(22,46,384,3),o=new N(s,new I({uniforms:n,vertexShader:Pn,fragmentShader:he+Mn,transparent:!0,depthWrite:!1,side:ge,forceSinglePass:!0}));o.name="Seven annuli",o.renderOrder=107;const g=new xe;g.name="Ice and shepherds",g.position.copy(n.giant.value),g.add(o),e.add(g);const u=Sn(g,n,t),z=new me,f=t.grains[1];z.setAttribute("position",new V(f.position,3)),z.setIndex(new V(f.index,1)),z.setAttribute("orbit",new Ye(t.belt.orbit,4)),z.setAttribute("shape",new Ye(t.belt.shape,4));const x=new N(z,new I({uniforms:n,defines:{BELT:1},vertexShader:St,fragmentShader:he+Lt}));x.frustumCulled=!1,x.name="Asteroid belt",e.add(x);const r=new Z,{pos:h,tone:p}=t;ie(r,"position",h),ie(r,"tone",p);const l=new be(r,new I({uniforms:n,vertexShader:Fn,fragmentShader:Tn,transparent:!0,depthWrite:!1}));l.name="Orbiting frost",l.frustumCulled=!1,l.renderOrder=108,g.add(l);function a(i){const d=i.u,c=i.quality,v=d>1.956&&d<2.661;g.visible=d<2.925,l.visible=v,x.visible=d>1.832&&d<3.523;const y=[.27,.52,.76,.91,1,1][c];l.geometry.setDrawRange(0,Math.floor(95111*y)),u(i,y),x.geometry.instanceCount=Math.floor(1200*y)}return a}function Vn(e,n,{pos:t,tone:s},o){const g=nt(-33,26,96),u=nt(1,.376,.14).normalize(),z=g.clone(),f={...n,nucleus:{value:z}},x=new Z;ie(x,"position",t),ie(x,"tone",s);const r=new be(x,new I({uniforms:f,vertexShader:En,fragmentShader:An,transparent:!0,depthWrite:!1,blending:Q}));r.frustumCulled=!1,r.renderOrder=106,r.name="Ion and dust tails";const h=new N(je(o),new I({uniforms:f,vertexShader:Re,fragmentShader:he+Cn,transparent:!0,depthWrite:!1,blending:Q,side:yt}));return h.scale.setScalar(4.51),h.name="Coma · illuminated bow",h.renderOrder=105,e.add(r,h),p=>{r.visible=h.visible=p.u<2.94;const l=p.time*.032+p.loop*2.39996323;z.copy(g).addScaledVector(u,5.6*Math.sin(l)),h.position.copy(z),r.position.copy(z)}}const In=`uniform vec3 stellarEye;
varying vec3 local;
uniform float flame;
vec3 hash3(vec3 p){
  vec3 r=fract(p*vec3(.1031,.1030,.0973));
  r+=dot(r,r.yxz+33.33);
  return fract((r.xxy+r.yxx)*r.zyx);
}
// Convective cells evolve at two related frequencies. Each cell's motion
// depends on its own centre, keeping the granulation attached to the surface.
vec2 granules(vec3 p){
  vec3 cell=floor(p);
  vec3 f=p-cell;
  float m=2.,n=2.;
  for(int i=-1;i<=1;i++)
  for(int j=-1;j<=1;j++)
  for(int k=-1;k<=1;k++){
    vec3 c=vec3(float(i),float(j),float(k));
    vec3 r=hash3(cell+c);
    vec3 v=c+.5+.356*sin(6.28*r+.298*epoch)-f;
    float d=dot(v,v);
    n=min(n,max(m,d));m=min(m,d);
  }
  return vec2(1.-smoothstep(.018,.572,m),smoothstep(.0,.192,n-m));
}
void main(){
  vec3 N=normalize(local);
  vec3 V=normalize(stellarEye-N*PHOTOSPHERE);
  float mu=sat(dot(N,V));
  vec3 p=N;
  p.xz=spin(.009*epoch+.327*turn)*p.xz;
  float area=max(length(dFdx(N)),length(dFdy(N)));
  float coverageFine=1.-smoothstep(.227,.741,26.*area);
  vec3 current=texture(mist,.359*p+vec3(.0036*epoch,.11,.071)).rgb-.5;
  vec3 advection=texture(mist,.812*p+.127*current+vec3(.013*epoch,0.,.071)).rgb-.5;
  vec3 weave=p+.071*current+.016*advection;
  float lanes=clouds(weave*.794+vec3(.0,.26,.006*epoch));
  float spots=n3(weave*.347+vec3(.211,.0,.13)+.054*advection);
  float penumbra=1.-smoothstep(.213,.366,spots);
  float umbra=1.-smoothstep(.183,.239,spots-advection.g*.027);
  float border=exp(-sq((spots-.303)*24.));
  float cells=.579;
  if(coverageFine>.0){
    vec2 shape=granules(26.*p+1.16*current+.171*advection);
    cells=mix(cells,dot(shape,vec2(.46,.54)),coverageFine);
  }
  float fine=clouds(p*2.97+.271*advection+.011*epoch);
  float magnetic=exp(-sq((lanes-.479)*34.));
  float intensity=.337+.428*cells+.714*lanes+.483*fine+.149*magnetic;
  intensity*=1.-.37*penumbra-.569*umbra+.091*border;
  vec3 hot=mix(vec3(1.,.213,.051),vec3(1.,.584,.196),sat(.491*cells+.31*fine+.221*lanes));
  hot*=mix(vec3(.841,.492,.253),vec3(1.),pow(mu,.731));
  vec3 glow=hot*intensity*(1.147+1.082*mu)*1.473;
  glow+=vec3(1.,.361,.087)*(.476+.573*fine)*exp(-mu*7.);
  // The outer limb has a longer path through the air. Short wavelengths
  // attenuate first, leaving a bright centre and a softer amber edge.
  float dawn=smoothstep(3.531,3.676,progress);
  float column=dawn*(.043+.221/(mu+.113));
  vec3 transmission=exp(-column*vec3(.362,.741,1.631));
  glow*=transmission*(1.+dawn*dawn*2.43);
  float coverage=mix(1.,smoothstep(.0,.43,mu),dawn);
  gl_FragColor=vec4(glow,flame*coverage);
}
`,ot=`varying vec3 local;
uniform int planetType;
uniform vec3 location;
uniform float bodySize;
uniform vec3 axis;
uniform sampler2D jets;
// The two dyes run through the same rotating flow. Keep the longitude
// derivative continuous when the sample crosses the date line.
vec2 stream(vec2 uv){
  vec2 x=dFdx(uv),y=dFdy(uv);
  x.x-=round(x.x);y.x-=round(y.x);
  return textureGrad(jets,uv,x,y).rg-.5;
}

vec3 localSphere(vec3 p){
  vec3 east=normalize(cross(axis,vec3(.0,.0,1.)));
  vec3 north=cross(axis,east);
  vec3 q=vec3(dot(p,east),dot(p,axis),dot(p,north));
  q.xz=spin(.0087*epoch+.319*turn)*q.xz;
  return q;
}

// Pull an area of the cloud field back along a tapered, rotating flow.
// Its elliptic coordinates keep the eye and the surrounding wake together.
vec3 gyre(vec3 q,vec3 pole,vec2 size,float intensity,out float radius){
  pole=normalize(pole);
  if(dot(pole,q)<.792){radius=10.;return q;}
  vec3 east=normalize(cross(vec3(0.,1.,0.),pole));
  vec3 north=cross(pole,east);
  vec2 p=vec2(dot(q,east),dot(q,north))/size;
  radius=length(p);
  float angle=intensity*exp(-.896*radius*radius);
  vec2 delta=(spin(angle)*p-p)*size;
  return normalize(q+east*delta.x+north*delta.y);
}

vec3 cloudsAt(vec3 q){
  float lat=q.y;
  float beat=.021*epoch+.71*turn;
  vec3 drift=texture(mist,q*1.67+vec3(.013,.57,.002*epoch)).rgb-.5;
  vec3 flow=normalize(q+.021*drift);
  float red,ivory,smaller,tiny;
  float pulse=sin(.033*epoch+turn);
  flow=gyre(flow,vec3(-.874,-.194,-.491),vec2(.227,.122),4.923+.641*sin(beat),red);
  flow=gyre(flow,vec3(-.89,.127,-.311),vec2(.098,.059),-3.731+.286*pulse,ivory);
  flow=gyre(flow,vec3(-.216,.438,-.898),vec2(.081,.067),4.013-.223*pulse,smaller);
  flow=gyre(flow,vec3(-.816,-.435,-.343),vec2(.071,.044),-4.673+.28*sin(beat),tiny);
  // Independent of the mean rotation, alternating jets stretch the high
  // clouds east and west. Bound the differential drift during long holds.
  float wind=.076*sin(beat+.87)*sin(flow.y*17.)+.018*cos(flow.y*61.+.29*pulse);
  flow.xz=spin(wind)*flow.xz;
  vec3 strip=vec3(flow.x*1.61,flow.y*7.13,flow.z*1.61);
  float az=atan(flow.x,flow.z)/(2.*PI);
  float away=1.-smoothstep(.78,.961,abs(lat));
  vec2 longWind=vec2(8.*az,2.161*flow.y)+vec2(.073*sin(.371*beat),.118)+drift.xz*.021;
  vec2 broad=stream(longWind)*away;
  vec2 smallWind=vec2(29.*az,8.581*flow.y)+vec2(.11*cos(beat),.49)+drift.xz*.077;
  vec2 lesser=stream(smallWind+broad*.071)*away;
  vec2 frozen=stream(vec2(73.*az,16.612*flow.y)+vec2(.096*sin(beat+.71),.296)+.089*lesser)*away;
  vec3 knot=texture(mist,flow*2.81+.051*drift).rgb-.5;
  float lane=n3(strip*.58);
  float turbulence=clouds(strip*2.17+.117*knot);
  float ribbon=clouds(strip*4.34+lane*.031+.23*knot);
  vec3 eddy=texture(mist,strip*.783+.094*turbulence).rgb-.5;
  float shear=flow.y+.022*eddy.r+.0123*(ribbon-.5)+.022*pow(max(lane,0.),3.);
  shear+=.007*sin(63.*flow.y+.8*knot.r)+.008*drift.g;
  shear+=.0191*broad.y+.0096*broad.x+.0042*lesser.r;
  float strata=.43*sin(shear*33.+1.67)+.29*cos(shear*78.-2.3)+.14*sin(shear*127.+1.5);
  float aa=1.-smoothstep(.002,.014,fwidth(shear));
  float threads=.38*sin(shear*275.+.8)+.27*cos(shear*513.+.671)+.215*cos(shear*931.+2.218*lane);
  float band=clamp(.485+.46*strata+.142*threads*aa+.71*(lane-.5)+.41*(ribbon-.5),.02,.99);
  float height=.47*broad.x+.31*lesser.y+.193*lesser.x+.097*frozen.x+.342*broad.y;
  float back=smoothstep(.046,.518,band)*(1.-smoothstep(.61,.891,band));
  band=sat(band+(.323+.167*back)*height);
  vec3 shadow=vec3(.109,.041,.023),tenne=vec3(.412,.206,.094),light=vec3(.922,.717,.469);
  if(planetType==2){shadow=vec3(.023,.057,.078);tenne=vec3(.074,.244,.351);light=vec3(.357,.767,.81);}
  vec3 color=mix(shadow,tenne,smoothstep(.03,.59,band));
  color=mix(color,light,smoothstep(.495,.831,band));
  if(planetType==1){
    // Gaps in the high cream deck reveal a colder blue-grey layer.
    float gap=.214*cos(51.*shear+.34)+.24*lane-.051+.26*broad.r-.43*lesser.g-.36*height;
    float open=smoothstep(.069,.428,gap)*(1.-smoothstep(.331,.689,band));
    vec3 slate=mix(vec3(.061,.062,.069),vec3(.375,.544,.673),sat(band+.411*height));
    color=mix(color,slate,.76*open);
  }
  if(planetType==1&&red<1.842){
    float mantle=red+.066*knot.g+.121*eddy.r;
    float outer=exp(-sq((mantle-1.232)*4.61));
    float scar=exp(-sq((mantle-.943)*11.2));
    float cell=clouds(flow*7.07+.211*knot+.083*sin(beat));
    float centre=1.-smoothstep(.36,1.299,mantle);
    float scatter=.337+.521*cell+.639*knot.r+.381*eddy.r+.267*(ribbon-.5);
    vec3 vortex=mix(vec3(.248,.046,.022),vec3(.961,.497,.231),sat(scatter-.094*centre));
    float spiral=.761*height+.24*lesser.x+.37*(cell-.5);
    vortex+=vec3(.286,.191,.117)*scar;
    vortex*=max(.18,1.+1.44*spiral);
    vortex*=vec3(1.,.738,.632)+vec3(0.,.16,.238)*sat(mantle-.142);
    vortex=mix(vortex,vec3(1.,.751,.509),.774*smoothstep(.049,.43,spiral));
    vortex=mix(vortex,vec3(.219,.057,.028),.578*smoothstep(.023,.381,-spiral));
    color=mix(color,vortex,1.-smoothstep(.634,1.233,mantle));
    color=mix(color,light,.516*outer*sat(1.21*cell+.86*knot.g));
  }
  float ovals=min(ivory,min(smaller,tiny))+.093*eddy.b;
  float cloud=1.-smoothstep(.231,1.031,ovals);
  color=mix(color,light*1.076,cloud*(.558+.331*ribbon));
  float cap=smoothstep(.71,.97,abs(lat));
  float frost=smoothstep(.514,.688,turbulence+.161*knot.g+.119*eddy.r+.091*drift.g);
  float lift=smoothstep(.246,.46,.64*height+.49*lesser.x+.461*frozen.g);
  color*=max(.18,.887+.228*turbulence+.541*height+.467*lesser.r+.267*frozen.x);
  color=mix(color,light*1.116,.581*lift);
  color=mix(color,light,.161*frost);
  return mix(color,tenne*.217+vec3(.069,.146,.173),cap*.741);
}

// Cold light in two ovals above the poles on the unlit hemisphere.
vec3 aurora(vec3 q){
  vec3 pole=normalize(vec3(.127,.941,-.265));
  float high=abs(dot(q,pole));
  if(high<.713)return vec3(.0);
  vec3 t=normalize(cross(pole,vec3(.0,.0,1.)));
  vec2 f=vec2(dot(q,t),dot(q,cross(t,pole)));
  float a=atan(f.y,f.x);
  float phase=.164*epoch+.763*turn;
  float shift=.032*sin(4.*a+phase)+.018*cos(7.*a-.614*phase);
  vec3 noise=texture(mist,vec3(f*1.321,.0083*epoch)).rgb-.5;
  float h=high-.887-shift-.064*noise.r-.0051*noise.b;
  vec3 ribbon=texture(mist,vec3(f*3.626+.061*noise.g,.013*epoch)).rgb-.5;
  float filaments=.624+.108*sin(a*71.+noise.y*6.42+phase)+.61*noise.b+.68*ribbon.r;
  float intensity=sat(.537+1.38*noise.g+.22*ribbon.g)*max(.0,filaments);
  vec3 light=vec3(.048,.287,.331)*exp(-sq(h*87.));
  light+=vec3(.065,.029,.196)*exp(-sq((h-.017)*35.));
  vec2 rayNoise=textureLod(mist,vec3(cos(a)*9.083,sin(a)*9.083,.023*epoch),.0).gb-.5;
  float ray=pow(.5+.5*sin(351.*a+21.*noise.y+4.89*phase+3.53*ribbon.g+3.929*rayNoise.y),2.);
  ray=ray*sat(.383+2.42*rayNoise.x)+.67*max(.0,rayNoise.g)+.112;
  float folded=h+.0051*ribbon.g-.0021*cos(92.*a+phase);
  float curtain=exp(-sq((folded+.0061)*242.))+exp(-sq((folded+.014)*418.))*.457;
  light+=vec3(.051,.387,.274)*curtain*(.433+.74*ray);
  light+=vec3(.024,.153,.224)*exp(-sq((folded-.008)*61.))*ray;
  return light*intensity;
}

void main(){
  vec3 N=normalize(local),p=location+N*bodySize;
  vec3 L=normalize(-p),V=normalize(solarEye-p);
  float mu=sat(dot(V,N)),nl=dot(L,N);
  float lit=smoothstep(-.114,.123,nl);
  float shadow=1.;
  if(planetType==1){
    shadow=diskShadow(p,L);
    shadow*=occulter(p,L,moons[0],2.03);
    shadow*=occulter(p,L,moons[1],1.38);
    shadow*=occulter(p,L,moons[2],.85);
  }
  vec3 q=localSphere(N);
  vec3 color=cloudsAt(q);
  float limb=pow(1.-mu,4.);
  vec3 tint=planetType==1?vec3(.98,.772,.423):vec3(.157,.598,1.);
  vec3 chroma=mix(vec3(.031,.059,.092),vec3(.031,.041,.061),sat(N.y+.5));
  if(planetType==1){
    float ring=exp(-sq((abs(q.y)-.314)*3.6));
    chroma+=vec3(.042,.043,.056)*ring*(.4+.6*lit);
  }
  float incidence=pow(max(.0,nl+.047),.792);
  vec3 outL=color*(chroma+vec3(1.,.93,.846)*shadow*(.085*lit+incidence*1.79));
  outL+=vec3(.007,.009,.015)*(1.-lit)*(1.-mu);
  outL+=tint*(.16*lit*limb+.42*limb*limb)*(.1+.9*shadow)*smoothstep(-.131,.29,nl);
  outL+=vec3(.089,.182,.254)*limb*(.12+.6*lit);
  outL+=tint*exp(-sq(nl*10.54))*(.013+.051*limb)*shadow;
  if(nl<.06)outL+=aurora(q)*(.721+.471*limb)*(1.-smoothstep(-.288,.06,nl));
  float visibility=length(location)>500.?1.-smoothstep(3.455,3.625,progress):1.;
  gl_FragColor=vec4(outL,visibility);
}
`,On=`precision highp sampler3D;
uniform sampler3D mist;
uniform float epoch,turn,spinRate;
uniform int mode;
varying vec3 local;
float strata(vec3 p){
  return dot(textureLod(mist,p,.0).rgb,vec3(.526,.291,.183))-.5;
}
void main(){
  vec3 q=position;
  float t=spinRate*epoch+.09*turn;
  q.xz=mat2(cos(t),sin(t),-sin(t),cos(t))*q.xz;
  float basin=strata(q*.938+vec3(.826,.249,1.33));
  float rim=strata(q*3.28+(basin+.5)*.22);
  float folds=strata(q*9.813+(rim+.5)*.11);
  float height=basin+.564*rim+.291*folds;
  // The mountain profile on the occulting moon must stay much smaller
  // than the disk, yet can interrupt its narrow ring of transmitted light.
  float relief=mode==2?.0191:mode==3?.043:.067;
  local=position*(1.+relief*height);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
}
`,at=`uniform float bodySize,spinRate;
uniform vec3 location,baseTint;
uniform int mode;
varying vec3 local;
vec3 hash3(vec3 p){
  vec3 r=fract(p*vec3(.1031,.1030,.0973));
  r+=dot(r,r.yxz+33.33);
  return fract((r.xxy+r.yxx)*r.zyx);
}
// Crater intersections. Bowl interiors have a raised rim and central peak.
float crater(vec3 p){
  vec3 f=fract(p);
  vec3 c=floor(p);
  float m=0.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
    vec3 offset=vec3(float(i),float(j),float(k));
    vec3 r=hash3(c+offset);
    vec3 d=offset+.5+.62*(r-.5)-f;
    float a=length(d)/(.109+.389*pow(r.x,2.79));
    m+=exp(-sq((a-.89)*8.2))*.46+.27*exp(-a*13.)-1.+smoothstep(.126,.97,a);
  }
  return m;
}
// Distance between neighbouring volcanic provinces. Their warped borders
// stay on the rotating crust while gas travels independently above them.
float fracture(vec3 p){
  vec3 f=fract(p),base=floor(p);
  float a=5.,b=5.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
    vec3 c=vec3(float(i),float(j),float(k));
    vec3 d=c+.5+.734*(hash3(base+c)-.5)-f;
    float w=dot(d,d);
    b=min(b,max(w,a));a=min(a,w);
  }
  return sqrt(b)-sqrt(a);
}
vec3 lava(vec3 q,float a,float b,float c,float bowl){
  vec3 fault=texture(mist,q*.897+vec3(.216,.03,.411)).rgb-.5;
  vec3 broken=texture(mist,q*3.23+.113*fault).rgb-.5;
  vec3 plates=q+.127*fault+.037*broken;
  float r=fracture(plates*2.31+vec3(5.162,3.46,2.39));
  float tide=.813+.187*sin(.839*epoch+9.*a+7.*b+turn);
  float crust=smoothstep(.378,.617,a+.213*fault.g-.164*broken.r);
  float channel=exp(-r*71.)*crust*tide;
  float halo=exp(-r*13.)*crust;
  float fissure=abs(a+.24*b+.08*c-.625);
  float hot=exp(-fissure*94.)*smoothstep(.508,.653,c+.16*bowl)*smoothstep(.405,.613,b);
  float fire=1.23*hot+.924*channel;
  vec3 light=mix(vec3(1.07,.154,.023),vec3(2.27,.671,.098),sat(fire))*fire;
  vec3 plume=texture(mist,q*.612+vec3(-.009*epoch,.107,.013*epoch)).rgb;
  float drift=smoothstep(.327,.674,.631*plume.r+.31*plume.g+.162*plume.b+.11*(a-.5));
  float cloud=.48+.441*drift;
  light+=vec3(1.,.13,.024)*cloud*(.037*smoothstep(.321,.671,a)+halo*.184);
  light*=1.-.277*drift;
  return light;
}
void main(){
  vec3 n=normalize(local),p=location+local*bodySize;
  vec3 V=normalize(solarEye-p),L=normalize(-p);
  vec3 q=n;
  q.xz=spin(spinRate*epoch+.09*turn)*q.xz;
  float a=clouds(q*.938+vec3(.826,.249,1.33));
  float b=clouds(q*3.28+a*.22);
  float c=clouds(q*11.09+.125*b);
  float bowl=crater(q*4.8)+.45*crater(q*15.4);
  float scale=pixels*bodySize/max(1.,length(solarEye-location));
  float near=smoothstep(14.,164.,scale);
  c=mix(.5,c,.213+.787*near);
  float field=a+.54*b+.246*c+.164*bowl;
  vec3 dX=dFdx(n),dY=dFdy(n);
  vec3 k1=cross(dY,n),k2=cross(n,dX);
  float det=dot(dX,k1);
  vec3 gradient=sign(det)*(dFdx(field)*k1+dFdy(field)*k2);
  vec3 normal=normalize(max(1e-11,abs(det))*n-(.011+.006*near)*gradient);
  float nl=dot(normal,L),mu=sat(dot(n,V));
  float side=smoothstep(-.068,.057,dot(n,L));
  vec3 color=baseTint*(.36+a*.58+b*.41+c*.226+.189*bowl);
  float shadow=mode==1?occulter(p,L,giant,JOVIAN)*diskShadow(p,L):1.;
  float limb=pow(1.-mu,4.);
  vec3 reflected=vec3(.026,.037,.052);
  if(mode==1)reflected+=gold*.212*max(0.,dot(n,normalize(giant-p)));
  if(mode==2){
    float sky=sat(dot(normal,normalize(vec3(.7,.5,.6))));
    reflected+=vec3(.114,.167,.223)*(.111+.421*sky);
    reflected*=1.+.269*bowl;
  }
  vec3 light=color*(reflected+shadow*vec3(1.26,1.019,.867)*side*(.151+.979*max(.0,nl)));
  light+=vec3(.16,.219,.23)*limb*(.02+.21*side);
  if(mode==3){
    light+=lava(q,a,b,c,bowl);
    light+=vec3(.52,.116,.027)*limb*(.111+.418*side);
  }
  gl_FragColor=vec4(light,1.);
}
`,Wn=`uniform float bodySize;
uniform vec3 location,haloTint;
varying vec3 local;
void main(){
  vec3 p=location+normalize(local)*bodySize*1.094;
  vec3 ray=normalize(p-solarEye);
  float depth=dot(location-solarEye,ray);
  vec3 off=solarEye+depth*ray-location;
  float h=max(.0,length(off)/bodySize-1.);
  vec3 n=normalize(off);
  float exposure=smoothstep(-.136,.396,dot(n,normalize(-location)));
  float w=(.471*exp(-h*284.)+.171*exp(-h*83.)+.053*exp(-h*42.))*(1.-smoothstep(.039,.094,h));
  float visibility=length(location)>500.?1.-smoothstep(3.455,3.625,progress):1.;
  gl_FragColor=vec4(haloTint*w*(.086+exposure),visibility);
}
`,Rn=`varying vec3 sight;
uniform vec3 solarEye;
void main(){
  sight=vec3((position.xy+projectionMatrix[2].xy) /
      vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.) * mat3(viewMatrix);
  gl_Position=vec4(position.xy,.9999998,1.);
}
`,Bn=`uniform vec4 solarHits[6];
uniform float solarPower[6];
uniform int solarCount;
uniform vec3 stellarEye;
uniform float flame,eclipse;
varying vec3 sight;
void main(){
  vec3 ray=normalize(sight);
  vec3 d=normalize(-stellarEye);
  if(dot(d,ray)<.094)discard;
  float r=PHOTOSPHERE/length(stellarEye);
  vec3 x=normalize(cross(d,vec3(0.,1.,0.)));
  vec3 y=cross(x,d);
  vec2 uv=vec2(dot(ray,x),dot(ray,y))/max(.000012,r);
  float radius=length(uv),dr=max(0.,radius-1.);
  vec3 L=vec3(.0);
  if(dr<7.1){
    vec2 q=uv/max(.01,radius);
    float pole=dot(q,vec2(-.472,.881));
    float equator=dot(q,vec2(.881,.472));
    float twist=.007*epoch+.049*dr+.249*pole*equator*smoothstep(.0,2.64,dr);
    vec2 f=spin(twist)*q;
    float a=n3(vec3(f*.921,.015*epoch));
    float b=clouds(vec3(f*3.78,.49+.029*dr+.019*epoch));
    float c=texture(mist,vec3(f*8.53,.087*dr-.016*epoch)).g;
    float rayWeight=.249+.771*a*a+.71*b+.36*c;
    float asymmetric=.614+.643*equator*equator;
    float inner=exp(-dr*39.)*(.61+.943*b)+.316*exp(-dr*5.16);
    float e=inner*(1.-.319*eclipse);
    e+=.424*exp(-dr*2.67)*rayWeight*asymmetric;
    e+=.151*exp(-dr*(1.73-a))*asymmetric*pow(b,3.);
    // Polar plumes are short. The equatorial helmet streamers bend and
    // run out to several radii before the wind pulls them straight.
    float guide=pole+.337*equator+.158*(a-.5);
    float stream=exp(-sq((guide+.141)*5.3))+exp(-sq((guide-.296)*4.71));
    e+=stream*(.112+.143*eclipse)*rayWeight*exp(-dr*1.534);
    vec3 gas=mix(vec3(1.,.325,.043),vec3(.962,.829,.681),.537*(1.-exp(-dr*3.))+.402*eclipse);
    L+=gas*e*(1.-smoothstep(5.7,7.1,dr));
    for(int i=0;i<solarCount;i++){
      float k=solarHits[i].w;
      vec2 direction=spin(-.173*k)*vec2(.846,.532);
      float ejection=pow(sat(dot(direction,f)),7.);
      float face=dr+.21*a+.17*c-k*1.87;
      float cloud=exp(-sq(face*1.84))*ejection*rayWeight;
      float streamer=exp(-dr*.89)*(.239+1.83*ejection)*pow(.43+1.16*b,3.);
      L+=solarPower[i]*vec3(1.18,.513,.264)*(.62*cloud+streamer);
    }
    if(eclipse>.0&&dr<1.){
      vec3 m=normalize(moonLight-solarEye);
      vec2 gap=vec2(dot(m,x),dot(m,y))/r;
      float distance=length(gap);
      vec2 axis=-gap/max(.0001,distance);
      // A final sliver of photosphere shines past the opposite lunar edge.
      float bead=smoothstep(.005,.049,distance)*(1.-smoothstep(.061,.256,distance));
      vec2 delta=uv-axis;
      float g=length(delta);
      float glare=1.31*exp(-sq(g*9.73))+.173*exp(-sq(g*3.81));
      glare+=.313*exp(-abs(delta.y)*84.-abs(delta.x)*4.6);
      L+=vec3(1.,.764,.398)*(bead*eclipse*glare);
    }
  }
  float rise=smoothstep(1.56,1.83,progress);
  float p=radius*r;
  float wash=(.047+.139*rise)*exp(-dr*.537)+.022*exp(-dr*.187);
  float spike=exp(-abs(uv.y)*44.)*exp(-abs(uv.x)*.431);
  spike+=.35*exp(-abs(uv.x)*66.)*exp(-abs(uv.y)*.873);
  L+=gold*(wash+.11*spike)*(1.-eclipse*.687);
  float remote=1.-smoothstep(.004,.04,r);
  L+=gold*remote*(.437*exp(-p*117.)+3.17*exp(-p*528.));
  L+=gold*.127*remote*exp(-abs(uv.y)*r*601.)*exp(-abs(uv.x)*r*26.);
  float through=smoothstep(1.601,1.741,progress)*(1.-smoothstep(1.837,2.068,progress));
  if(through>.0&&p<.274){
    vec2 lens=uv*r;
    vec2 v=spin(.184)*lens;
    float overtone=.65*exp(-abs(v.y)*581.-abs(v.x)*21.);
    overtone+=.338*exp(-abs(v.x)*667.-abs(v.y)*32.);
    float flare=2.68*exp(-p*259.)+.67*exp(-p*72.)+.124*exp(-p*31.);
    L+=vec3(1.09,.683,.316)*(overtone+flare)*through*(1.-smoothstep(.217,.274,p));
  }
  gl_FragColor=vec4(L*flame*smoothstep(.094,.726,dot(d,ray)),1.);
}
`,K=e=>new j(...e),Nn=e=>new j(-34,9,7).projectOnPlane(e).normalize();function Hn(e,n,t,s){const o=new xe;o.name="Planetary system",e.add(o);const g=K([.301,.911,.28]).normalize(),u=Nn(g),z=g.clone().cross(u).normalize(),f=K([52,-13,151]),x=Array.from({length:3},()=>new j),r=K([14.4,-4.8,61.8]),h=jn(s.orbits.bands),p={...n,mist:{value:t},flame:{value:0},eclipse:{value:0},ringNormal:{value:g},diskX:{value:u},diskY:{value:z},giant:{value:f},moons:{value:x},moonLight:{value:r},belts:{value:h}},l=je(s.giants),a=je(s.moons);function i(m,C,P,k,_={},D){const R={...p,location:{value:C},bodySize:{value:P},..._},G=new I({uniforms:R,vertexShader:k===at?On:Re,fragmentShader:he+k}),W=new N(P>7||C===r?l:a,G);if(W.position.copy(C),W.scale.setScalar(P),W.name=m,o.add(W),D){const H=new N(l,new I({uniforms:{...R,haloTint:{value:K(D)}},vertexShader:Re,fragmentShader:he+Wn,transparent:!0,blending:Q,depthWrite:!1,side:yt}));H.name=m+" · limb",H.scale.setScalar(1.094),H.renderOrder=104,W.add(H)}return W}const d=new N(Ve(),new I({uniforms:p,vertexShader:Rn,fragmentShader:he+Bn,transparent:!0,blending:Q,depthWrite:!1}));d.name="Inner and outer corona",d.frustumCulled=!1,d.renderOrder=102,o.add(d);const c=i("Photosphere",new j,12.5,In);c.material.transparent=!0,c.material.depthWrite=!1,c.renderOrder=102.5;const v=_n(p,s.filaments),y=new xe;y.name="Approach · apparent solar disk",y.add(c,v),o.add(y);const w=n.stellarEye.value,S=K([.68,-.43,.74]).normalize();i("Aurelia",f,19.3,ot,{axis:{value:g},planetType:{value:1}},[1,.581,.27]);const L=Dn(o,p,s.orbits),F=Vn(o,p,s.tail,s.orbits.grains[2]),T=(m,C,P,k,_,D=0,R)=>i(m,C,P,at,{baseTint:{value:K(k)},spinRate:{value:_},mode:{value:D}},R),U=T("Occultation",r,4.942,[.239,.216,.196],.0041,2),q=x.map((m,C)=>T(["Lumen","Mora","Nacre"][C],m,[2.03,1.38,.85][C],[[.618,.533,.432],[.614,.705,.738],[.389,.304,.237]][C],[.06,-.044,.093][C],1)),O=[];function X(m,C,P,k){const _=m.position.clone(),D=K([_.z,0,-_.x]).normalize();O.push(R=>{const G=R.time*k+.067*R.loop;m.position.copy(_).addScaledVector(D,C*Math.sin(G)),m.position.y+=P*Math.sin(G*.63+.245),m.material.uniforms.location.value.copy(m.position)})}X(T("Pumice",K([-29,12,244]),8.57,[.387,.197,.139],.019,3,[.613,.287,.241]),3.97,1.21,.027),X(T("Flint",K([-37,12,41]),4.5,[.51,.376,.227],-.036),5.18,2.16,.043),X(T("Dawn",K([38,49,-47]),1.29,[.54,.22,.106],.01),11.21,2.64,.016),X(T("Rime",K([-75,27,132]),1.6,[.883,.79,.703],.082),4.13,2.14,.046);function E(m,C,P){const k=K(C),_=i(m,k,P,ot,{axis:{value:K([-.351,.792,.288]).normalize()},planetType:{value:2}},[.348,.684,1]);k.length()>500&&(_.material.transparent=!0,_.material.depthWrite=!1,_.renderOrder=100.5),X(_,6.59,2.8,.019)}E("Cobalt",[-87,-3,126],10.6),E("Mistral",[467,-289,-212],5.26),E("Aster",[-487,321,-141],6.86);function A(m){const C=m.u,P=n.solarEye.value,k=P.length(),D=1+b(3.539,3.682,C)*(k*.01274/12.5-1);if(w.copy(P).normalize().lerp(S,b(3.522,3.665,C)).setLength(k/D),o.visible=C>1.567&&C<3.69,!o.visible)return;const{scale:R,offset:G}=ze(C);o.scale.setScalar(R),o.position.fromArray(G),y.scale.setScalar(D),y.position.copy(P).addScaledVector(w,-D),p.flame.value=b(1.568,1.754,C)*(1-b(3.646,3.689,C)),c.visible=v.visible=p.flame.value>0;const W=Math.sin(.13*m.time+m.loop*2.4);r.set(14.4+.092*W,-4.8+.024*Math.cos(.187*m.time),61.8-.021*W),U.position.copy(r);const H=P.clone().normalize().dot(r.clone().sub(P).normalize().negate());p.eclipse.value=b(.9969,.999975,H);for(let B=0;B<3;B++){const Y=[-1.31,1.71,.487][B]+m.time*[.016,.021,-.012][B]+m.loop*2.4,te=[56,28,39.8][B],ae=x[B].copy(f).addScaledVector(u,te*Math.cos(Y)).addScaledVector(z,te*Math.sin(Y));ae.addScaledVector(g,[3.68*Math.sin(Y+.711),-5.9,13.51][B]),q[B].position.copy(ae)}for(const B of O)B(m);F(m),L(m)}return{group:o,uniforms:p,update:A}}function Un(e){const n=xt(12017),t=new xe,s={seconds:{value:0},power:{value:0},pixels:{value:1}},o=12631,g=new Z,u=new Float32Array(3*o),z=new Float32Array(2*o);for(let h=0;h<o;h++){const p=n()*2*Math.PI,l=2*n()-1,a=Math.sqrt(1-l*l),i=.41+.512*n()**.41,d=h%3===0,c=1+.126*Math.sin(p*13+l*9)+.077*Math.cos(29*p-l*5.1),v=(d?.97+.056*n():i)*c;u[3*h]=v*a*Math.cos(p),u[3*h+1]=v*(d?.138:1.44)*l,u[3*h+2]=v*a*Math.sin(p),z[2*h]=d?.32*n():.27+.62*Math.abs(l)+.13*n(),z[2*h+1]=n()}g.setAttribute("position",new V(u,3)),g.setAttribute("heat",new V(z,2));const f={blending:Q,transparent:!0,depthWrite:!1,uniforms:s},x=new be(g,new I({...f,vertexShader:`
    uniform float seconds,pixels,power;
    attribute vec2 heat;
    varying vec3 light;
    void main(){
      float k=pow(seconds+.001,.648);
      vec3 center=position*k;
      center+=sin(position.zxy*12.3+position.yzx*3.+.54*seconds)*k*.043;
      vec4 eye=modelViewMatrix*vec4(center,1.);
      gl_Position=projectionMatrix*eye;
      float cloud=step(heat.y,.31);
      float radius=(1.37+heat.y*.86+cloud*9.)*pixels;
      gl_PointSize=clamp(radius,1.,42.);
      vec3 chroma=mix(vec3(.162,.53,1.),vec3(1.,.326,.084),heat.x);
      chroma=mix(chroma,vec3(.88,.901,1.),.29*heat.y);
      light=chroma*power*(.16+1.12*pow(heat.y,7.))*mix(1.,.247,cloud);
      light*=min(1.,radius*radius)*smoothstep(.012,.31,seconds)/(.86+.57*k);
    }`,fragmentShader:`
    varying vec3 light;
    void main(){
      vec2 v=2.*gl_PointCoord-1.;
      gl_FragColor=vec4(light*exp(-dot(v,v)*4.7),1.);
    }`}));x.rotation.set(.466,-.133,-.518);const r=new N(new wt(5.5,5.5),new I({...f,vertexShader:`
    varying vec2 v;
    void main(){
      v=position.xy;
      vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
      center.xy+=position.xy*length(modelMatrix[0].xyz);
      gl_Position=projectionMatrix*center;
    }`,fragmentShader:`
    uniform float power,seconds;
    varying vec2 v;
    void main(){
      float r=length(v);
      float flash=exp(-2.92*seconds);
      vec3 color=mix(vec3(.548,.72,1.),vec3(1.,.649,.337),1.-flash);
      float beam=exp(-abs(v.y)*93.-abs(v.x)*1.76)+.341*exp(-abs(v.x)*113.-abs(v.y)*2.62);
      float halo=.016/(.006+r*r)+.24*beam;
      color*=power*halo*(.147+4.43*flash)*(1.-smoothstep(1.6,2.71,r));
      gl_FragColor=vec4(color,1.);
    }`}));t.name="The life of a star";for(const h of[x,r])h.frustumCulled=!1,h.renderOrder=120,t.add(h);return t.visible=!1,e.add(t),{root:t,uniforms:s}}function Gn(e){const n={normalAt:{value:new j},eastOf:{value:new j},seconds:{value:0},power:{value:0}},t=new N(new wt(2,1,416,12),new I({uniforms:n,transparent:!0,depthWrite:!1,side:ge,forceSinglePass:!0,blending:Q,vertexShader:`
    uniform vec3 normalAt,eastOf;
    uniform float seconds;
    varying vec3 field;
    void main(){
      float x=position.x;
      vec3 pole=normalize(cross(normalAt,eastOf));
      float phase=seconds*.743-.27;
      float theta=x*1.33;
      float z=.044*sin(theta*7.1+phase)+.032*cos(theta*12.1+phase*1.7);
      z+=.011*sin(theta*33.+phase*2.7)+.005*cos(theta*79.-phase*2.);
      float upper=uv.y;
      vec3 n=normalAt*cos(theta)+eastOf*sin(theta);
      vec3 p=normalize(n+pole*(z+upper*.014));
      float height= .012+.067*upper*(.69+.26*cos(x*11.+phase)+.073*sin(x*71.));
      p=p*(1.+height);
      field=vec3(x,upper,z);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    uniform float seconds,power;
    varying vec3 field;
    void main(){
      float x=field.x,y=field.y;
      float t=seconds*.668;
      float curtain=.657+.203*sin(x*97.+2.*t)+.126*cos(x*183.+1.7*t)+.156*sin(x*367.-5.*t);
      float lower=smoothstep(.0,.102,y);
      float upper=pow(max(0.,1.-y),1.83);
      float spread=1.-smoothstep(.19,.41,abs(x)-seconds*.476);
      vec3 color=mix(vec3(.037,1.14,.519),vec3(.429,.19,1.01),smoothstep(.08,.67,y));
      color*=curtain*(.65+.31*sin(16.*x-2.*t)+.16*cos(x*51.+3.*t));
      gl_FragColor=vec4(color*power*lower*upper*spread*(1.-smoothstep(.49,.99,abs(x)))*1.39,1.);
    }`}));return t.name="The magnetic curtain",t.frustumCulled=!1,t.renderOrder=122,t.visible=!1,e.add(t),{ribbon:t,uniforms:n}}function rt(e,n){const t=[];function s(){const o=t.length===6?t.pop():t.length?n(e):e;return t.unshift(o),o}return{active:t,take:s}}function Xn(e){const n=rt(Un(e),a=>{const i=a.root.clone(),d={seconds:{value:0},power:{value:0},pixels:{value:1}};for(const c of i.children){const v=c;v.material=v.material.clone(),v.material.uniforms=d}return e.add(i),{root:i,uniforms:d}}),t=rt(Gn(e),a=>{const i=a.ribbon.clone();return i.material=i.material.clone(),e.add(i),{ribbon:i,uniforms:i.material.uniforms}}),s=new j(...re),o=new j(52,-13,151),g=new j(.301,.911,.28).normalize(),u=new j(...ye),z=new j(...zt),f=Wt((a,i)=>{const{u:d,ray:c,camera:v}=a;if(d<.024||d>3.94)return;if(d>2.34&&d<3.467){const S=new fe(s,we),L=c.intersectSphere(S,new j);if(L){if(i)return"earth";const F=t.take(),T=F.uniforms.normalAt.value.copy(L).sub(s).normalize();return F.uniforms.eastOf.value.set(1,0,0).applyQuaternion(v.quaternion).projectOnPlane(T).normalize(),"earth"}}if(d>3.42)return a.point.copy(a.direction),"daybreak";if(d>1.82&&d<2.7){const S=a.plane(o,g),L=S?.distanceTo(o)??1/0;if(L>=21.7&&L<=46.4||a.near(o,20.4))return S&&L<=46.4?a.point.copy(S):a.point.copy(o),"rings"}if(d>1.82&&a.near(new j,19.5,27))return"sun";if(i)return"galaxy";const y=n.take();let w=d<1.82?v.position.distanceTo(d<.421?z:d<1.58?new j:u):v.position.length();return w=Math.max(w*.873,v.near*8),y.root.userData.range=w,c.at(w,y.root.position),y.root.scale.setScalar(w*.149/v.projectionMatrix.elements[5]),y.root.quaternion.copy(v.quaternion),y.root.userData.galactic=d<1.82,"galaxy"}),x=f.fronts("rings",.179,1.17,3.21),r=f.fronts("sun",.158,.75,3.4),h=f.fronts("daybreak",.41,1.64,3.11),p={ringHits:x.uniforms.pulseOrigins,ringCount:x.uniforms.pulseCount,ringPower:x.uniforms.pulseStrength,solarHits:r.uniforms.pulseOrigins,solarCount:r.uniforms.pulseCount,solarPower:r.uniforms.pulseStrength,dawnHits:h.uniforms.pulseOrigins,dawnCount:h.uniforms.pulseCount,dawnPower:h.uniforms.pulseStrength};function l(a){f.time(a);for(let i=0;i<n.active.length;i++){const{root:d,uniforms:c}=n.active[i],v=f.get("galaxy",i);if(c.power.value=f.envelope(v,.109,.982,3.412),d.visible=c.power.value>0&&d.userData.galactic===a.u<1.82,!d.visible)continue;const y=d.userData.range,w=a.camera.position.distanceTo(d.position);c.power.value*=b(.28,.67,w/y),c.pixels.value=Math.min(3,a.height/738*y/Math.max(.01,w)),c.seconds.value=v.age}for(let i=0;i<t.active.length;i++){const{ribbon:d,uniforms:c}=t.active[i],v=f.get("earth",i);if(c.power.value=f.envelope(v,.44,2.9,5.421)*(1-b(3.417,3.532,a.u)),d.visible=c.power.value>0,!d.visible)continue;const{scale:y,offset:w}=ze(a.u);d.position.fromArray(w).addScaledVector(s,y),d.scale.setScalar(y*we),c.seconds.value=v.age}r.update(),h.update(),x.update();for(let i=0;i<p.ringCount.value;i++){const d=p.ringHits.value[i];d.x-=o.x,d.y-=o.y,d.z-=o.z}}return{update:l,tap:f.tap,uniforms:p,anchors:{rings:o,sun:new j,earth:s}}}const Yn=`// Optical folds at the edge of first light. Each surface has its own
// expansion rate and tilt. The eye crosses all of them before it meets
// the more slowly expanding web, so the last folds move behind the camera.
vec3 shellColour(vec3 p,float j,float pulse,float extent){
  float sweep=.213*turn+.017*epoch-.346*j+progress*.75;
  vec3 q=p;
  q.y+=.145*sin(p.x*6.81+2.61*p.z+.42*j+sweep);
  q.x+=.097*cos(4.215*p.z+1.114*q.y+2.73*j);
  vec3 v=texture(mist,q*.83+vec3(0.,.067*sweep,.379*j)).rgb-.5;
  vec3 u=texture(mist,q*2.71+v*.31+vec3(0.,.117*j,.034*epoch)).rgb-.5;
  vec3 r=q+.178*v+.045*u;
  float n=turbulent(r*2.33+.132*sweep);
  float dust=texture(mist,r*11.4+v*.621).r;
  float flow=q.y+.34*v.g+.071*u.r+.212*p.z-.155*p.x;
  float stratum=.129*sin(p.z*9.87+v.z*.73+.98*j)+.072*sin(p.x*15.1+2.74*v.y+sweep);
  float spine=flow+stratum;
  float fold=spine+.034*(n-.46)+.019*(dust-.5);
  float signal=fold+.013*cos(fold*36.11+.167*j+v.x*6.91);
  float lobe=exp(-7.21*abs(spine));
  float ribbon=exp(-19.7*abs(signal));
  float coal=exp(-134.*abs(signal))+.639*exp(-119.*abs(signal+.057+.018*u.z));
  float warp=1.-smoothstep(.17,.86,abs(spine));
  float fibre=pow(.5+.5*cos(267.*signal+2.761*dust+3.11*n),5.);
  float shine=pow(.5+.5*cos(7.78*p.x+.113*epoch+p.z*6.41+3.67*v.x+j),3.);
  float hot=smoothstep(.264,.758,n+.15*dust+.162*v.y);
  float gradient=smoothstep(-.67,.64,r.x-.079*q.z-.21*v.r+.06*j);
  vec3 flame=mix(vec3(.817,.177,.036),vec3(1.39,.764,.328),hot);
  vec3 spark=mix(vec3(.063,.038,.319),vec3(.13,.42,1.26),hot);
  vec3 gas=mix(flame,spark,gradient);
  vec3 white=mix(vec3(1.21,.841,.596),vec3(.526,.727,1.26),gradient);
  vec3 col=gas*(.009*warp+.116*lobe+.091*ribbon)*(.311+.76*n+.387*v.x);
  col+=gas*warp*hot*(.009+.079*dust)*(.24+fibre);
  col+=white*(.521*coal+.52*ribbon*fibre+.023*lobe)*(.231+.77*shine)*hot;
  return col*extent*(.154+.811*pulse);
}
vec3 firstLight(vec3 dir){
  float intensity=smoothstep(.021,.14,progress)*(1.-smoothstep(.147,.329,progress));
  if(intensity<=0.)return vec3(0.);
  vec3 radiance=vec3(0.);
  float age=smoothstep(.035,.264,progress);
  float size=3.81+627.*progress+3448.*progress*progress;
  vec3 eye=(galaxyEye-web)/size;
  for(int i=0;i<3;i++){
    float j=float(i);
    vec3 oval=mix(vec3(.582,1.75,.818),vec3(.728,1.087,.88),age);
    mat2 tilt=spin(.217*j+.153*cos(.192*turn+.037*epoch+j*2.38));
    vec3 o=eye,d=dir;
    o.xy=tilt*o.xy;d.xy=tilt*d.xy;
    o*=oval;d*=oval;
    o+=vec3(.073*j,-.011*j,.034*j);
    float radius=.797-.139*j;
    vec2 hit=raySphere(o,normalize(d),radius)/length(d);
    float lengthInGas=hit.y-hit.x;
    if(lengthInGas<=0.)continue;
    float fade=smoothstep(.0,.65,lengthInGas);
    vec3 p=(o+d*hit.y)/oval;
    float pulse=.53+.47*cos(1.32*j-12.775*progress+.169*epoch);
    radiance+=shellColour(p,j,pulse,fade);
  }
  return radiance*intensity*webStrength;
}
`,Zn=`// Radiation eats away the shoulders of dense dust columns. Work in a
// ray's local chord through each tapered column, so the narrowest parts of
// the lit rim are independent of the sample interval in the larger cloud.
vec4 windFront(vec3 origin,vec3 ray,vec3 tip,vec3 foot,vec2 breadth,float salt,vec3 embryo){
  vec3 source=vec3(.136,.435,-.661);
  vec3 h=foot-tip;
  vec3 tangent=normalize(h);
  vec3 q=origin-tip;
  float k=dot(tangent,ray);
  float span=max(.00035,1.-k*k);
  float axial=dot(q,tangent);
  float t=clamp((axial-k*dot(q,ray))/(span*length(h)),0.,1.);
  vec3 centre=tip+h*t;
  float travel=dot(centre-origin,ray);
  float size=mix(breadth.x,breadth.y,t);
  vec3 across=origin+ray*travel-centre;
  float offset=length(across);
  if(travel<.0||offset>size*2.35)return vec4(0.);
  float depth=sqrt(max(0.,sq(1.6*size)-sq(offset)));
  vec3 dust=origin+(travel-.378*depth)*ray;
  vec3 uv=dust+vec3(.097*salt,.137*salt,.113*turn)+epoch*vec3(.0009,-.00036,.00053);
  vec3 v=texture(mist,uv*.321).rgb-.5;
  vec3 w=texture(mist,uv*.918+v*.267).bgr-.5;
  vec3 r=uv+(.151*v+.081*w);
  float medium=haze(r*2.79)-.5;
  // Suppress frequencies smaller than a pixel as the tips recede.
  float footprint=max(.00001,travel/pixels);
  float band=1.-smoothstep(.008,.034,footprint);
  float grain=(haze(r*7.34-.147*medium)-.5)*band;
  float beta=dot(normalize(tangent+vec3(.13,.01,.05)),uv);
  float ridge=.168*sin(6.13*beta+3.*v.b+.116*epoch+salt);
  vec3 rest=across/size;
  vec3 fractal=texture(mist,rest*.316+salt*.1101+uv*.267+v*.203).rgb-.5;
  vec3 f=texture(mist,rest*1.49+uv*1.021+.318*fractal+.26*w).rgb-.5;
  vec3 shear=rest+.941*v+.491*w+.436*fractal;
  float rough=.293*f.g+.419*fractal.x+.204*fractal.z;
  float distance=length(shear)-.982+ridge+.387*medium+.153*grain+rough;
  float filament=texture(mist,r*vec3(11.1,2.15,8.1)+.19*w).g-.5;
  float feather=(1.-smoothstep(.0021,.011,footprint))*filament;
  distance+=.091*feather;
  float extinction=1.-smoothstep(-.298,.207,distance);
  float edge=exp(-sq((distance-.081)*6.48));
  float cold=exp(-sq((distance+.164)*6.63));
  float gold=exp(-sq((distance-.092+.023*grain)*19.69));
  vec3 light=normalize(source-dust);
  vec3 n=normalize(shear-.711*ray+.24*w);
  float incidence=sat(.384+.632*dot(n,light)-.316*t);
  float lava=exp(-sq((distance+.073-.087*fractal.z)*33.));
  float haze=exp(-sq((distance-.198-.13*f.y)*5.1));
  float ridgelet=.5+.5*cos(12.61*fractal.r+11.63*f.z+2.5*medium+grain+5.38*distance);
  float cavity=exp(-4.57*abs(distance));
  float gust=.49+.23*cos(19.2*r.x+34.1*r.y+5.742*medium+salt-.213*epoch);
  float absorbed=extinction*(.679+.19*(1.-smoothstep(-.894,-.45,distance))+.068*w.r+.034*grain);
  float back=exp(-3.11*abs(distance-.242));
  vec3 tint=mix(vec3(.029,.116,.248),vec3(.676,.212,.067),smoothstep(-.74,1.41,-dust.y+.71*w.x));
  vec3 amber=mix(vec3(.421,.129,.021),vec3(1.49,.653,.189),incidence);
  vec3 pearl=mix(vec3(.107,.366,.683),vec3(.914,1.172,1.426),incidence);
  vec3 colour=mix(amber,pearl,smoothstep(-.19,1.16,dust.y-.13*dust.x+.23*v.x));
  float flare=1.35*incidence*(.621+.379*gust)*(.841+.67*medium+.32*grain+.53*f.b);
  float fading=(1.-smoothstep(1.81,2.35,offset/size))*smoothstep(.02,.67,travel);
  vec3 L=tint*(.011+.023*cavity+.058*(1.+v.g+w.r))*extinction;
  vec3 ion=mix(vec3(1.38,.882,.529),vec3(.407,.919,1.317),smoothstep(.06,1.97,uv.y));
  L+=ion*(.056*haze+.025*lava+.037*gold+.034*ridgelet*edge)*flare;
  L+=tint*(.036+.126*ridgelet)*cavity*extinction*incidence;
  L+=colour*(.217*edge+.248*gold+.021*back)*max(0.,flare)*clamp(1.+.86*feather,.67,1.26);
  L+=ion*flare*(.122*lava+.051*edge)*smoothstep(-.142,.37,medium+.62*f.z);
  L+=tint*.163*cold*(.27+.46*incidence);
  // Starlight leaking through the dust. The actual points and fainter
  // neighbours sit at the same sites in the local star catalogue.
  if(embryo.z<0.){
    vec3 lens=embryo-origin;
    vec3 dv=lens-max(0.,dot(lens,ray))*ray;
    float gap=length(dv);
    float glare=exp(-gap*30.5);
    float gas=exp(-sq((gap-.102+.036*w.g+.036*fractal.x+.018*grain)*15.));
    float leak=.737+.633*w.g+.393*f.x+.27*medium;
    vec3 tint=mix(vec3(1.4,.463,.113),vec3(.279,.617,1.14),step(0.,embryo.x));
    L+=tint*(.657*glare+.022*gas)*leak*(.56+extinction*.44);
  }
  return vec4(L,absorbed)*fading;
}
vec3 columns(vec3 eye,vec3 dir,vec3 radiance,float strength){
  float visibility=smoothstep(1.657,1.822,progress)*(1.-smoothstep(2.081,2.571,progress));
  if(visibility<=.0)return radiance;
  vec4 west=windFront(eye,dir,vec3(-.93,.074,-1.638),vec3(-3.749,-3.713,-2.83),vec2(.181,1.191),1.,vec3(-1.081,-.081,-1.551));
  vec4 tip=windFront(eye,dir,vec3(-.486,-.819,-1.551),vec3(-2.989,-3.601,-2.679),vec2(.071,1.051),2.,vec3(0.));
  vec4 east=windFront(eye,dir,vec3(1.214,.364,-2.051),vec3(4.036,4.114,-3.641),vec2(.284,1.716),3.,vec3(1.524,.849,-2.181));
  vec4 arc=windFront(eye,dir,vec3(.186,1.159,-2.217),vec3(3.959,2.901,-4.012),vec2(.08,.931),4.,vec3(0.));
  vec4 wisp=windFront(eye,dir,vec3(-1.446,-.036,-1.793),vec3(-3.134,-2.466,-2.403),vec2(.06,.673),6.1,vec3(0.));
  vec4 finger=windFront(eye,dir,vec3(-.716,-1.629,-2.217),vec3(-2.997,-2.742,-3.174),vec2(.083,.693),8.21,vec3(0.));
  vec4 knot=windFront(eye,dir,vec3(-.274,-1.418,-2.291),vec3(-.386,-1.516,-2.397),vec2(.041,.089),7.43,vec3(0.));
  vec4 column=east+arc*(1.-east.a);
  column=wisp+column*(1.-wisp.a);
  column=finger+column*(1.-finger.a);
  column=knot+column*(1.-knot.a);
  column=west+column*(1.-west.a);
  column=tip+column*(1.-tip.a);
  return radiance*(1.-sat(column.a)*visibility)+column.rgb*(visibility*strength);
}
`,st=`precision highp sampler3D;
uniform sampler3D mist;
uniform float progress,epoch,turn,pixels,webSpan,webStrength,quality;
uniform vec3 galaxyEye,web;
attribute vec4 rootA,rootB,curve,eddy;
centroid varying vec3 flux;
centroid varying vec3 measure;
const float pi=3.141592654;
const float tau=6.283185307;
vec3 normalized(vec3 p){
  return p*inversesqrt(max(.000000000001,dot(p,p)));
}
vec3 wind(vec3 seed,float clock) {
  return vec3(sin(seed.y*24.+clock+sin(seed.x*17.-clock)),
              cos(seed.z*17.+clock*1.18+cos(seed.x*24.)),
              sin(seed.z*13.-clock+cos(seed.y*22.-clock)));
}
void main(){
  float t=position.x;
  float branch=position.z;
  float seed=rootB.w;
  float clock=turn*.234+epoch*.061+progress*4.7;
  float wave=sin(t*pi);
  vec3 x=.5*rootA.xyz;
  vec3 v=.5*rootB.xyz-x;
  float mass=.368+.632*smoothstep(.028,.142,length(v));
  vec3 a=curve.xyz/6.,b=eddy.xyz/24.;
  vec3 spine=x+v*t+a*wave+b*sin(t*tau);
  vec3 tangent=normalized(v+pi*cos(t*pi)*a+tau*cos(t*tau)*b);
  vec3 binormal=normalized(cross(tangent,vec3(.157,.893,.23)));
  vec3 normal=cross(binormal,tangent);
  float capture=smoothstep(.072,.382,progress);
  vec3 tide=wind(spine,clock)*(.019-.0152*capture);
  // Limit the spatial frequency to what the curved strip can resolve.
  vec3 flow=texture(mist,spine*.713-.0166*clock).rgb-.5;
  vec3 w=.217*sin(spine.yzx*109.+.413*clock+2.71*flow.zxy+
              .83*sin(spine.zxy*83.-.731*clock));
  float intensity=rootA.w;
  float knots=curve.w*16.;
  float accent=fract(seed+.8773*branch);
  float phase=tau*(seed+.618033989*branch+.073*t*knots+.413*t)+.443*clock;
  float arc=phase+flow.g*5.41+w.g*1.47;
  float depth=(.00184+.0101*accent)*sqrt(wave*wave+.021);
  float secondary=step(.5,branch);
  vec3 displaced=(cos(arc)*normal+sin(arc)*binormal)*depth;
  displaced+=w*.0036*sin(phase*2.3);
  vec3 path=spine+tide+.0034*w+.0133*flow+displaced*secondary*mass;
  float flattened=1.-smoothstep(.097,.247,progress);
  path.y*=1.-.478*flattened;
  path.y+=.206*path.x*flattened;
  vec3 p=path-(galaxyEye-web)/webSpan;
  float distanceEye=max(.0001,length(p));
  float scale=max(1.,pixels)/distanceEye;
#ifdef KNOT
  vec3 local=mat3(viewMatrix)*p;
  gl_Position=projectionMatrix*vec4(local,1.);
  gl_Position.z=.9999996*gl_Position.w;
  float heat=smoothstep(.091,.451,rootA.w)*(.39+.61*rootB.w);
  float size=(.00784+.0148*heat)*scale;
  gl_PointSize=clamp(size,2.,125.);
  float align=.774+.226*sin(seed*53.7+epoch*.307+eddy.w);
  float age=smoothstep(.113,.317,progress)*webStrength;
  float energy=heat*align*age*smoothstep(.034,.197,distanceEye);
  energy*=min(1.53,size/2.41);
  vec3 hot=vec3(1.381,.457,.127),cold=vec3(.173,.412,1.11);
  flux=mix(hot,cold,smoothstep(-.127,.173,spine.x+eddy.w*.231-.092))*energy;
  measure=vec3(age*smoothstep(.034,.197,distanceEye),heat,gl_PointSize);
#else
  float broad=(.00181+.00129*intensity)*(.77+.53*tide.z+.36*flow.r);
  float hair=.000291+.000566*accent;
  float width=mix(broad,hair,secondary)*mass;
  float screen=max(width*scale,1.29);
  float coverage=min(1.,width*scale/screen);
  vec3 crossSection=normalized(cross(p,tangent));
  p+=crossSection*(position.y*screen/scale);
  vec3 local=mat3(viewMatrix)*p;
  gl_Position=projectionMatrix*vec4(local,1.);
  gl_Position.z=.9999998*gl_Position.w;
  float line=cos(t*pi*knots+1.29*w.r+phase*.49);
  float knot=pow(abs(line),3.5);
  float birth=smoothstep(.047,.227,progress)*webStrength;
  float wake=.244+.756*smoothstep(-.176,.301,flow.r+.34*w.g);
  float tideLight=.468+.532*pow(.5+.5*cos(7.7*t+phase+flow.r*3.9),2.);
  float weight=pow(intensity*2.,1.4)*(.196+.691*knot)*wake;
  weight*=mix(1.,.677*tideLight,secondary)*(.319+.681*wave);
  weight*=smoothstep(.023,.145,distanceEye)*pow(clamp(.367/distanceEye,.09,2.67),.651);
  vec3 blue=mix(vec3(.057,.156,.69),vec3(.318,.696,1.81),accent);
  vec3 amber=mix(vec3(1.27,.231,.066),vec3(2.17,.986,.452),accent);
  float cool=smoothstep(-.19,.16,spine.x+.19*flow.x+.19*(eddy.w-.5));
  vec3 hue=mix(amber,blue,cool);
  hue=mix(vec3(1.73,.987,.583),hue,smoothstep(.128,.29,progress));
  flux=hue*birth*weight*coverage*1.678;
  measure=vec3(position.y,knot,secondary);
#endif
}
`,it=`centroid varying vec3 flux;
centroid varying vec3 measure;
void main(){
#ifdef KNOT
  vec2 p=gl_PointCoord*2.-1.;
  float r=length(p);
  if(r>=1.)discard;
  float glow=.104*exp(-r*6.1)+.329*exp(-r*r*112.);
  float focus=exp(-r*r*min(2871.,measure.z*measure.z*.17));
  vec3 color=flux*(glow+1.381*focus);
  float rare=smoothstep(.315,.851,measure.y);
  float spike=exp(-abs(p.x)*82.)+.514*exp(-abs(p.y)*91.);
  spike*=rare*exp(-r*4.86);
  color+=(vec3(1.)*.181*measure.x+.27*flux)*spike;
  gl_FragColor=vec4(color,1.);
#else
  float r=abs(measure.x);
  float core=exp(-22.74*r*r);
  float fog=exp(-5.11*r*r);
  vec3 emission=flux*(.474*core+.223*fog);
  emission+=vec3(.338,.356,.383)*dot(flux,vec3(.329,.567,.104))*core*measure.y;
  gl_FragColor=vec4(emission,1.);
#endif
}
`;function Jn(e,n){if(e.byteLength%32)throw Error("Incomplete cosmic web");const t=new me,s=new Le(new Int16Array(e.buffer),16);t.instanceCount=e.byteLength/32;for(const[l,a]of["rootA","rootB","curve","eddy"].entries())t.setAttribute(a,new ue(s,4,4*l,!0));const o=56,g=11,u=[],z=[];for(let l=0;l<g;l++)for(let a=0;a<=o;a++){const i=u.length/3;u.push(a/o,-1,l,a/o,1,l),a&&z.push(i-2,i-1,i,i,i-1,i+1)}t.setAttribute("position",new $(u,3)),t.setIndex(z);const f=new I({uniforms:n,vertexShader:st,fragmentShader:it,transparent:!0,side:ge,forceSinglePass:!0,depthWrite:!1,blending:Q}),x=new N(t,f);x.name="Advection · gravitational filaments",x.frustumCulled=!1,x.renderOrder=99;const r=new me;r.setAttribute("position",new $([0,0,0,1,0,0],3));for(const l of["rootA","rootB","curve","eddy"])r.setAttribute(l,t.getAttribute(l));r.instanceCount=t.instanceCount;const h=new be(r,new I({uniforms:n,defines:{KNOT:1},vertexShader:st,fragmentShader:it,transparent:!0,depthWrite:!1,blending:Q}));h.frustumCulled=!1,h.name="Condensing knots",h.renderOrder=99;function p(l,a){h.visible=l>.113&&l<.914,x.visible=l>.047&&l<.914,t.setDrawRange(0,6*o*[2,3,5,8,10,g][a])}return{field:x,lights:h,update:p}}const lt=`// Differential orbital phase. Evaluate this forward for the stellar sites
// and backward for the rays that sample gas and obscuring dust.
uniform float discPhase;
vec2 discOrbit(vec2 p,float radius,float signum) {
  float a=signum*discPhase*(.714+.684/(1.+.036*radius));
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c)*p;
}
`,ct=`precision highp sampler3D;
uniform sampler3D mist;
uniform float rayPhase,stride;
uniform float progress,epoch,turn,pixels,webSpan,webStrength,galaxyStrength,nurseryStrength,skyStrength,quality;
uniform vec3 galaxyEye,solarEye,web,hub;
varying vec3 sight;
varying vec2 st;
const float PI=3.141592653589793;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float jitter(){
  uvec2 p=uvec2(gl_FragCoord.xy);
  uint t=13141603u*p.x+4001u*p.y;
  t^=t>>16u;t*=0x7feb352du;t^=t>>15u;t*=0x846ca68bu;t^=t>>16u;
  return fract(float(t)/4294967296.+rayPhase);
}
vec2 raySphere(vec3 eye,vec3 d,float r){
  float k=-dot(eye,d),h2=r*r-dot(eye+k*d,eye+k*d);
  if(h2<=0.)return vec2(0.);
  float h=sqrt(h2);
  return max(vec2(0.),vec2(k-h,k+h));
}
mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float haze(vec3 p){
  return dot(texture(mist,p).rgb,vec3(.626,.25,.124));
}
float turbulent(vec3 p){
  return .799*haze(p)+.201*haze(p*5.04+vec3(.047,.13,.04));
}
`,Kn=`uniform sampler3D lattice;

// Integrate along a ray through the expanding field, in comoving coordinates.
// A warp at two wavelengths carries both the filaments and the diffuse gas.
vec3 genesis(vec3 dir){
  vec3 eye=(galaxyEye-web)/webSpan;
  vec3 oval=mix(vec3(.487,1.39,.839),vec3(1.),smoothstep(.117,.346,progress));
  vec2 hit=raySphere(eye*oval,normalize(dir*oval),.521)/length(dir*oval);
  float chord=hit.y-hit.x;
  if(chord<.0001)return vec3(0.);
  float evolve=smoothstep(.088,.31,progress);
  float dilute=smoothstep(.123,.397,progress);
  float oscillation=.61*turn+.039*epoch;
  float wave=smoothstep(.019,.165,progress);
  float seeds=smoothstep(.038,.314,progress);
  float kq=clamp(.78+.39*chord,.7,1.);
  float num=floor(kq*stride*(25.+quality*9.));
  float ds=chord/num,t=hit.x+jitter()*ds;
  vec3 L=vec3(0.);
  float T=1.;
  for(int i=0;i<76;i++){
    if(float(i)>=num||T<.005)break;
    vec3 p=eye+t*dir;
    t+=ds;
    float r=length(p*oval);
    float edge=1.-smoothstep(.257,.487,r);
    if(edge<.005)continue;
    vec3 cloud=p*.82+vec3(.137,.29,.3)+vec3(.044,.152,.025)*oscillation;
    vec3 v=texture(mist,cloud).rgb-.5;
    vec3 q=p+.171*v*(1.42-1.2*evolve)+.024*(texture(mist,p*6.).gbr-.5);
    float n=turbulent(q*(1.31+1.649*wave)+.1*oscillation);
    float l=length(q);
    float vein=texture(lattice,p+.5+v*.036).r;
    float threads=vein*vein*(.846+.48*v.g);
    float phase=(l+v.y*.052+n*.132)*(76.+18.*wave)-17.*progress+oscillation;
    float folds=pow(.5+.5*cos(phase),7.)*smoothstep(.305,.698,n+.12*v.x);
    vec3 field=p;
    field.y-=.211*p.x;
    field.y+=.041*sin(field.z*29.+3.3*v.x-1.83*oscillation)+.056*sin(p.x*26.+field.z*15.+2.74*v.y);
    float layer=field.y+.047*(n-.46)+.123*v.g;
    float ion=exp(-sq(layer*25.41))*(.111+.886*smoothstep(.321,.677,n+v.g*.071));
    float skin=exp(-sq((abs(layer)-.037-.071*v.r)*89.273))*(.147+.853*folds);
    float core=exp(-r*r*18.);
    float first=core*(1.-evolve);
    float form=(.37*folds+.096*smoothstep(.46,.63,n))*(1.-.95*dilute);
    float twist=1.-smoothstep(.042,.18,abs(p.y+.15*p.x+.153*v.g));
    float waveFront=(.319*ion+.972*skin)*(.576+.732*core)*(1.-smoothstep(.148,.411,progress));
    float energy=first*(.011+.548*folds)*twist+form*seeds*(.069+.261*twist)+threads*(.323+1.23*evolve);
    vec3 hot=mix(vec3(1.,.162,.039),vec3(1.,.734,.401),smoothstep(.208,.76,n+r*.2+vein*.35));
    vec3 gas=mix(vec3(.051,.081,.329),vec3(.093,.448,.953),smoothstep(.254,.731,n+v.z*.08));
    gas=mix(gas,vec3(1.42,.291,.052),smoothstep(.335,.643,.412+v.r*.54-p.x*.77+v.y*.27));
    vec3 color=mix(hot,gas,smoothstep(.091,.266,progress+v.x*.064));
    color+=vein*vein*vec3(1.38,.936,.672)*.39;
    float plasma=smoothstep(.107,.284,progress+p.x*.296+v.g*.147);
    vec3 emission=mix(vec3(1.619,.529,.131),vec3(.093,.298,1.213),plasma);
    emission+=vec3(.914,.862,.687)*smoothstep(.3,.77,folds+vein*.32);
    float local=smoothstep(.0,.152,t);
    float back=smoothstep(.154,.294,progress)*(1.-smoothstep(.263,.49,progress));
    float haze=.093*back*(.13+smoothstep(.357,.76,n+v.b*.108));
    waveFront*=.253+.747*local;
    energy=energy*(.247+.753*local)+haze;
    float opacity=ds*edge*(energy*8.87+waveFront*3.4+(.067+.216*n)*(1.-.94*dilute));
    L+=T*edge*(energy*color*mix(14.3,3.26,evolve)+waveFront*emission*5.12)*ds;
    T*=exp(-opacity);
  }
  return L*(1.+.17*seeds)*webStrength;
}
void main(){
  vec3 d=normalize(sight);
  gl_FragColor=vec4(genesis(d)+firstLight(d),1.);
}
`,$n=`uniform sampler2D arms;

float warp(vec2 p,float r){
  if(r<=25.)return 0.;
  vec2 phase=vec2(2.*p.x*p.y,p.x*p.x-p.y*p.y)/(r*r);
  return 2.96*smoothstep(25.,92.,r)*dot(phase,vec2(cos(.048*r),sin(.048*r)));
}
vec3 companion(vec3 centre,vec3 ray,float scale,vec3 tint){
  float radius=length(centre.xz);
  centre.xz=discOrbit(centre.xz,radius,1.);
  vec3 p=centre-galaxyEye;
  float t=dot(p,ray);
  if(t<=0.)return vec3(0.);
  vec3 q=(ray*t-p)/scale;
  float r=length(q*vec3(.73,1.42,1.11));
  return tint*(.063*exp(-3.1*r)+.466*exp(-16.6*r));
}
// Resolve a second, tilted disk on the same bar and arms used by the
// companion population in Galaxies.h. The thin disk is integrated on its
// midplane, with a finite, broadened profile for the edge-on approach.
vec3 satelliteDisk(vec3 ray){
  vec3 eye=galaxyEye;
  eye.xz=discOrbit(eye.xz,103.,-1.);
  ray.xz=discOrbit(ray.xz,103.,-1.);
  vec3 to=vec3(-102.,4.,-14.)-eye;
  float d=dot(to,ray);
  if(d<=0.||length(to-ray*d)>33.)return vec3(.0);
  vec3 n=normalize(vec3(.163,1.,-.166));
  float dotRay=dot(n,ray);
  if(abs(dotRay)<.036)return vec3(.0);
  float t=dot(to,n)/dotRay;
  vec3 pt=ray*t-to;
  vec2 p=vec2(pt.x-.2275*pt.z,pt.z/.923);
  float r=length(p);
  if(r>23.||t<.0)return vec3(.0);
  vec3 gas=texture(mist,.103*pt+vec3(.139,.428,.3+.000213*epoch)).rgb-.5;
  float warp=gas.x+.684*gas.y+.524*gas.z;
  float azimuth=atan(p.y,p.x);
  float theta=azimuth-.346*r-.29*sin(r*.125)+.452*warp;
  theta+=.172*sin(2.16*azimuth-.159*r);
  float arm=exp(-sq(sin(theta)/.463));
  float dust=exp(-sq(sin(theta+.294-.381*gas.r)/.191));
  float light=max(.04,.711+1.14*warp);
  vec3 young=vec3(.28,.487,1.13)*arm*light*.119;
  vec3 old=vec3(1.,.471,.179)*exp(-r*.194)*.162;
  vec3 gasLight=mix(vec3(.746,.416,.314),vec3(.647,.231,.417),.5+gas.z)*.017;
  vec3 L=young+old+gasLight*light;
  float f=1.-smoothstep(9.21,22.19,r+3.71*warp);
  float secant=smoothstep(.036,.159,abs(dotRay))/sqrt(.251+abs(dotRay));
  return L*f*secant*(1.-dust*.561);
}
vec3 spiral(vec3 d){
  vec3 eye=galaxyEye;
  vec3 k=vec3(1.,6.,1.);
  vec2 hit=raySphere(k*eye,normalize(k*d),109.)/length(k*d);
  float chord=hit.y-hit.x;
  vec3 satellites=companion(vec3(-102.,4.,-14.),d,17.,vec3(1.,.637,.442));
  satellites+=satelliteDisk(d);
  satellites+=companion(vec3(81.,17.,-24.),d,8.,vec3(1.,.581,.249));
  satellites+=companion(vec3(64.,-18.,-47.),d,7.,vec3(.524,.655,1.));
  satellites+=companion(vec3(-44.,-22.,93.),d,5.,vec3(.813,.631,.681));
  if(chord<.01)return satellites*galaxyStrength;
  float num=floor(stride*(29.+quality*7.));
  float ds=chord/num;
  vec3 L=vec3(0.);
  vec3 T=vec3(1.);
  float t=hit.x+jitter()*ds;
  vec3 drift=epoch*vec3(.00043,.000278,-.000235)+turn*vec3(.018,-.029,.011);
  float pulse=.043*sin(.197*epoch+.639*turn);
  for(int i=0;i<66;i++){
    if(float(i)>=num||max(T.g,T.r)<.003)break;
    vec3 p=eye+t*d;
    t+=ds;
    float r=length(p.xz);
    if(r>107.)continue;
    p.xz=discOrbit(p.xz,r,-1.);
    float y=p.y-warp(p.xz,r);
    float core=exp(-length(p*vec3(.157,.282,.157)));
    vec3 b=p;
    b.xz=spin(-.456)*b.xz;
    float bar=exp(-length(b*vec3(.115,.452,.346)));
    vec3 old=vec3(1.,.56,.257)*(.115*bar+core*.146)+core*core*vec3(.449,.373,.242);
    // The core and bar extend well beyond the molecular layer. Once its
    // broadest Gaussian is negligible, avoid the texture lookups entirely.
    if(abs(y)>10.8){L+=old*T*ds;continue;}
    float young=exp(-sq(y/(.819+.007*r)));
    vec2 uv=p.xz/216.+.5;
    vec4 disk=textureLod(arms,uv,max(0.,log2(t/pixels*6.1)));
    disk*=disk;
    old+=vec3(1.,.56,.257)*disk.a*exp(-sq(y*.313))*.0168;
    if(abs(y)>max(5.06,3.91*(.819+.007*r))){L+=old*T*ds;continue;}
    vec3 gas=texture(mist,p*.064+drift).rgb-.5;
    vec3 wisps=quality<2.5?gas.yzx:texture(mist,p*.271+.137*gas-.713*drift).rgb-.5;
    float turbulence=dot(gas,vec3(1.35,.861,.697))+.473*wisps.r;
    float knots=dot(wisps,vec3(.83,.451,.18))+.729*gas.r;
    float light=young*max(.0,1.1+turbulence*.946);
    vec3 H=vec3(1.76,.113,.294)*disk.b*young*max(0.,1.13+turbulence+pulse);
    H*=.71+1.53*smoothstep(.071,.418,knots);
    vec3 B=vec3(.183,.397,1.036)*disk.r*light*.613;
    B*=.774+.468*smoothstep(-.341,.31,knots);
    vec3 j=H*.0697+old+B;
    float dust=disk.g*exp(-sq((y-.513+.522*turbulence+.294*knots)*1.143));
    dust*=1.573+2.611*max(.0,.714+turbulence+.771*knots);
    vec3 tr=exp(-ds*dust*vec3(.918,1.32,1.751));
    L+=j*T*ds*(.14+.86*tr);
    T*=tr;
  }
  return (L+satellites*sqrt(T))*galaxyStrength;
}
void main(){gl_FragColor=vec4(spiral(normalize(sight)),1.);}
`,Qn=`// Ionised gas with embedded absorption. The blue and ochre lobes continue
// around the observer after the central star resolves.
// Distance to a tapered column of dust in the nursery. Stellar winds eat
// away the side nearest the hot cluster and leave a thin luminous rim.
float pillar(vec3 p,vec3 a,vec3 b,float tip,float base){
  vec3 path=b-a;
  float t=clamp(dot(p-a,path)/dot(path,path),.0,1.);
  float radius=mix(tip,base,t);
  return length(p-a-path*t)-radius;
}
vec3 nursery(vec3 d) {
  vec3 eye=solarEye*.001;
  vec2 hit=raySphere(eye,d,11.8);
  float chord=hit.y-hit.x;
  if(chord<.001)return vec3(0.);
  vec3 L=vec3(0.),T=vec3(1.);
  float num=floor(stride*(20.+quality*8.));
  float ds=chord/num;
  float t=hit.x+jitter()*ds;
  vec3 drift=vec3(.0021,.0014,.00105)*epoch+vec3(.026,-.041,.034)*turn;
  vec3 beacon=vec3(-1.68,-.55,-3.26);
  for(int i=0;i<64;i++) {
    if(float(i)>=num||max(T.r,T.b)<.01)break;
    vec3 p=eye+d*t;
    t+=ds;
    float rad=length(p);
    if(rad<=.574||rad>=11.5||t<=.97)continue;
    vec3 q=p;
    q.xy=spin(-.49)*p.xy;
    q.yz=spin(.25)*q.yz;
    vec3 noise=texture(mist,.045*q+drift*.318+vec3(.56,.22,.409)).rgb-.5;
    vec3 r=q+(1.98*noise+.76*(texture(mist,.157*q).rgb-.5));
    float n=turbulent(r*vec3(.064,.103,.096)+vec3(.73,.175,.28)+drift*.48);
    float detail=turbulent(r*.38+drift*.24);
    float f=n+.296*(detail-.5)+.326*noise.r;
    float edge=(1.-smoothstep(5.1,11.5,rad))*smoothstep(.574,1.59,rad);
    // Thin the near wall as the sightline passes into the cavity. A
    // dense knot here could darken the field for only two frames on the
    // short flight, depending on where the gas had drifted.
    edge*=smoothstep(.97,3.71,t)*(1.-.748*smoothstep(2.02,6.91,p.z));
    float distance=length(r*vec3(.242,.37,.177));
    float ridge=.14*(1.-abs(distance-.95));
    float field=f+ridge-.075;
    float fire=smoothstep(.485,.617,field);
    float dust=smoothstep(.577,.75,field)*1.24;
    float h=1./(1.+.219*dot(p-beacon,p-beacon));
    float k=1./(1.+.081*rad*rad);
    float rim=exp(-sq((field-.596)*39.));
    vec3 ochre=vec3(1.12,.304,.073);
    vec3 teal=vec3(.029,.267,.641);
    vec3 hue=mix(ochre,teal,smoothstep(-1.74,1.86,q.y+noise.z*1.72+q.x*.23));
    vec3 emission=hue*(fire*.57+.043*max(0.,f)+rim*.694)*(k+.49*h+.159);
    emission+=vec3(1.,.885,.621)*(rim*.293*k+.178*h*fire);
    vec3 scatter=vec3(.41,.416,.451)*fire*.116;
    vec3 extinction=vec3(1.01,1.36,1.91)*dust*1.21+vec3(.17)*fire;
    if(p.z<.451&&p.z> -6.11){
      vec3 erosion=p+noise*.91+.547*(detail-.5)+.389*(n-.5);
      float west=pillar(erosion,vec3(-1.612,-.28,-1.3),vec3(-4.13,-4.97,-2.71),.211,1.341);
      float spur=pillar(erosion,vec3(-1.07,-1.16,-1.46),vec3(-3.72,-3.316,-2.4),.122,.681);
      float east=pillar(erosion,vec3(1.861,.472,-1.919),vec3(3.813,4.159,-3.6),.319,1.441);
      float ridge=min(east,min(west,spur));
      float shield=1.-smoothstep(-.129,.226,ridge);
      float skin=exp(-sq((ridge-.123)*7.16));
      vec3 edgeColor=mix(vec3(1.3,.374,.123),vec3(.267,.781,1.641),step(east,west));
      edgeColor*=.281+.883*n;
      float gap=length(p-vec3(-1.86,.893,-2.641));
      vec3 knot=vec3(.123,.291,.714)*exp(-gap*1.592);
      emission=(emission+knot)*(1.-.883*shield)+edgeColor*.951*skin;
      extinction+=shield*vec3(3.62,4.53,6.12);
      scatter*=1.-.93*shield;
    }
    vec3 tr=exp(-extinction*edge*ds);
    L+=T*(emission+scatter)*(.36+.64*tr)*ds*edge;
    T*=tr;
  }
  return .251*L*nurseryStrength;
}
void main(){gl_FragColor=vec4(nursery(normalize(sight)),1.);}
`,eo=`// A faint protostar well to the left of the main flight. Its tilted dust
// disk feeds a pair of collimated jets. Pulses travel outward through the
// cooler reflecting cavity and break into narrow, hotter shock fronts.
vec4 protostar(vec3 eye,vec3 ray){
  vec3 centre=vec3(-4.161,.71,-1.37);
  vec3 rel=eye-centre;
  float distanceEye=length(rel);
  // Only a narrow opening through the near side of the pillar lets
  // light from the disk escape toward the camera.
  if(distanceEye>9.7||rel.x<.754*distanceEye)return vec4(.0);
  vec2 hit=raySphere(rel,ray,1.63);
  float chord=hit.y-hit.x;
  if(chord<.001)return vec4(0.);
  vec3 axis=normalize(vec3(-.331,.919,.259));
  vec3 east=normalize(cross(axis,vec3(0.,0.,1.)));
  vec3 side=cross(east,axis);
  mat3 frame=mat3(east,axis,side);
  vec3 base=rel*frame;
  vec3 direction=ray*frame;
  float count=floor(stride*(26.+6.*quality));
  float ds=chord/count;
  float t=hit.x+ds*jitter();
  vec3 T=vec3(1.),L=vec3(0.);
  for(int i=0;i<57;i++){
    if(float(i)>=count)break;
    vec3 p=base+t*direction;
    t+=ds;
    float h=abs(p.y);
    float phase=.181*epoch+turn*1.51;
    vec2 curl=vec2(sin(9.61*h-phase),cos(7.22*h-phase));
    vec2 offset=p.xz+curl*.032*h*p.y;
    float r=length(offset);
    if(r>.16+.524*h&&h>.183)continue;
    vec3 w=texture(mist,p*.461+vec3(.015*epoch,0.,.117)).rgb-.5;
    vec3 f=texture(mist,1.373*p+.19*w).rgb-.5;
    float detail=clamp(.557+.914*w.g+.81*f.g,.073,1.391);
    float end=1.-smoothstep(.741,1.41,h+.231*w.r);
    float cone=.046+.28*h+.062*w.r;
    float cavity=exp(-sq((r-cone)*29./(1.+3.59*h)));
    float pulse=sin(26.*h-1.826*epoch+.219*w.g+.51*turn);
    float jet=exp(-sq(r/(.031+.016*h)));
    float bow=exp(-sq((h+.37*r-.761-.023*pulse)*28.));
    float front=bow*exp(-sq(r*5.51));
    float z=abs(p.y-.037*w.b*r);
    float ring=exp(-sq(z/(.012+.139*r)))*exp(-sq((r-.216)*4.938));
    float embers=exp(-sq((z-.158*r)*47.))*exp(-sq(r*2.214));
    float disc=exp(-sq(z*43.))*exp(-sq((r-.279)*7.213));
    float wake=.613+.361*sin(2.*atan(p.x,p.z)+r*32.-.36*epoch+w.r*2.61);
    float tint=h*.79+.233*turn;
    vec3 gas=mix(vec3(.136,.683,1.618),vec3(.951,.184,.097),smoothstep(.621,1.161,tint));
    vec3 light=gas*(jet*(3.1+2.54*pulse)+front*3.26);
    light+=cavity*vec3(.613,.163,.104)*(.763+.351*pulse);
    light+=embers*vec3(8.18,3.53,.739);
    light+=disc*wake*vec3(7.49,2.115,.486);
    light*=detail*end;
    vec3 extinction=ring*vec3(29.,41.,62.)+vec3(.083*cavity*end);
    vec3 tr=exp(-extinction*ds);
    L+=T*(.43+.57*tr)*light*ds;
    T*=tr;
  }
  float t0=max(.0,-dot(rel,ray));
  vec3 displacement=rel+t0*ray;
  float closest=length(displacement);
  float star=.151*exp(-12.87*closest)+5.47*exp(-sq(closest*36.));
  L+=vec3(1.,.769,.531)*star*(.534+.466*T);
  // A cooler companion peeks through the feeding disk on later visits.
  float bearing=epoch*.097+turn*3.84;
  vec3 secondary=.188*vec3(cos(bearing),.082,sin(bearing));
  float along=max(.0,dot(secondary-base,direction));
  float gap=length(secondary-base-direction*along);
  float binary=smoothstep(.13,.586,abs(turn));
  float escape=.31+.69*smoothstep(-.07,.176,dot(base,secondary)/distanceEye);
  L+=vec3(.413,.717,1.25)*binary*escape*(2.74*exp(-sq(47.*gap))+.023*exp(-gap*15.));
  float clear=(1.-smoothstep(5.94,9.7,distanceEye))
       *smoothstep(.754,.817,rel.x/distanceEye);
  return vec4(L*clear*.979,(1.-T.g)*clear*.74);
}
`,to=`uniform sampler2D field;
uniform vec2 fieldScale;
uniform float blossom;
// Fine gas is evaluated on a curved shock front in the stellar
// coordinate frame. The same point stays put under scroll, resize or
// reversal. At a distance the coarser scattering integral takes over.
vec3 shocks(vec3 origin,vec3 ray,vec3 light){
  vec2 hit=raySphere(origin,ray,4.861);
  float lengthInGas=hit.y-hit.x;
  if(lengthInGas<=.001)return light;
  vec3 p=origin+hit.y*ray;
  vec3 pos=p+vec3(.0031,.001,-.0008)*epoch+vec3(.027,-.032,.047)*turn;
  pos.xy=spin(-.39)*pos.xy;
  vec3 swirl=texture(mist,pos*.283+vec3(.47,.29,.53)).rgb-.5;
  vec3 mid=texture(mist,pos*.821+.219*swirl).gbr-.5;
  vec3 r=pos+.321*swirl+.079*mid;
  float scale=hit.y/max(pixels,1.);
  float filter1=1.-smoothstep(.012,.058,scale);
  float filter2=1.-smoothstep(.0026,.0148,scale);
  vec3 fine=texture(mist,r*vec3(2.169,1.13,3.07)+.193*mid).rgb-.5;
  vec3 grit=texture(mist,r*vec3(5.24,8.29,3.72)+.104*fine).rgb-.5;
  float stria=dot(fine,vec3(.613,.339,.139))*filter1+dot(grit,vec3(.284,.168,.134))*filter2;
  float ash=.476*swirl.r+.247*mid.g+.382*mid.r+.313*stria;
  float envelope=.43*swirl.g+.591*swirl.b+.478*mid.b+.201*stria;
  float fold=ash+.064*r.y+.082*envelope;
  float filament=exp(-sq((fold-.061)*44.))+.414*exp(-sq((fold+.036)*52.));
  float knot=smoothstep(-.113,.138,envelope)*smoothstep(.117,.514,ash+.37*swirl.y+.17);
  float shadow=smoothstep(.016,.319,envelope-ash)*smoothstep(-.241,.021,fold);
  vec3 lamp=mix(vec3(1.34,.617,.272),vec3(.244,.583,1.147),smoothstep(-.37,1.46,p.y+.417*p.x));
  vec3 surface=light*clamp(1.+.637*ash+.678*stria-.482*shadow,.396,1.72);
  float level=dot(light,vec3(.29,.55,.16));
  surface+=lamp*knot*(.037+.124*filament+.16*abs(stria))*min(.56,level*5.42);
  float amount=smoothstep(.026,1.57,lengthInGas)*smoothstep(1.657,1.796,progress);
  return mix(light,surface,amount);
}
void main(){
  vec3 base=vec3(.000631,.00105,.00221)*skyStrength;
  if(progress>=3.61){gl_FragColor=vec4(base,1.);return;}
  vec3 d=normalize(sight);
  vec2 edge=.5/vec2(textureSize(field,0));
  vec2 uv=st*fieldScale;
  vec3 L=texture2D(field,min(fieldScale-edge,uv)).rgb;
  // Suppress independent ray offsets around small, high-contrast wisps.
  if(progress<.919||progress>1.59) {
    vec2 b=1.19*edge;
    vec3 a=texture2D(field,min(fieldScale-edge,uv+b)).rgb;
    a+=texture2D(field,min(fieldScale-edge,uv-b)).rgb;
    b.y=-b.y;
    a+=texture2D(field,min(fieldScale-edge,uv+b)).rgb;
    a+=texture2D(field,min(fieldScale-edge,uv-b)).rgb;
    float blur=.711*(1.-smoothstep(.66,.919,progress))+.532*smoothstep(1.59,1.821,progress);
    L=mix(L,a*.25,blur);
  }
  if(nurseryStrength>.0001){
    vec3 eye=solarEye*.001;
    if(quality>1.5)L=shocks(eye,d,L);
    L=columns(eye,d,L,nurseryStrength);
    vec4 jet=protostar(eye,d);
    L=L*(1.-jet.a)+jet.rgb*nurseryStrength;
  }
  L+=base;
  if(progress<.22){
    vec3 delta=d-normalize(web-galaxyEye);
    float g=length(delta);
    float age=smoothstep(0.,.15,progress);
    float a=g/max(.00061,blossom);
    float e=exp(-a*a*.972)*(1.-age)*7.9;
    float m=exp(-a*.168)*.154*(1.-age);
    e+=.433*exp(-abs(delta.y)*pixels*.45)*exp(-a*.17)*(1.-age);
    vec2 radial=delta.xy*mat2(.74,-.67,.67,.74);
    float vortex=cos(atan(radial.x,radial.y)*3.-log(.1+a)*6.+.116*epoch);
    e+=.073*exp(-abs(a-4.71-.581*vortex)*2.3)*smoothstep(.011,.071,progress)*(1.-age);
    L+=vec3(1.,.713,.412)*(e+m);
  }
  gl_FragColor=vec4(L,1.);
}
`,dt=`attribute vec3 site;
attribute vec2 flavour;
uniform float progress,epoch,turn,pixels,webSpan,webStrength,galaxyStrength,skyStrength,quality;
uniform vec3 galaxyEye,web;
uniform sampler2D arms;
uniform vec2 populationLimit,pointLimit;
varying vec3 flux;
varying float halo;
varying vec2 rays;

vec3 rand3(uint a) {
  uvec3 x=a+uvec3(7485633,24561,323681);
  x^=x>>16u;x*=0x7feb352du;x^=x>>15u;x*=0x846ca68bu;x^=x>>16u;
  return vec3(x)*(1./4294967296.);
}
vec3 temperature(float n){
  vec3 t=mix(vec3(1.,.369,.114),vec3(1.,.891,.721),smoothstep(.046,.45,n));
  t=mix(t,vec3(.256,.552,1.19),smoothstep(.39,.87,n));
  return mix(t,vec3(1.61,.217,.303),smoothstep(.906,.983,n));
}
void main(){
  uint i=uint(gl_InstanceID)*19u+uint(gl_VertexID);
  vec3 rnd=rand3(i),b=rand3(i+9127117u);
  vec3 jitter=(rnd-.5)*2.;
  float scale=max(.11,pixels/900.);
  float w=flavour.x;
  float hue=flavour.y;
  float intensity=0.;
  float size=1.;
  float flare=.0;
  vec3 c=vec3(0.);
  vec3 p;
#ifdef MATTER
  float a=smoothstep(.072,.382,progress);
  float b0=turn*.234+epoch*.061+progress*4.7;
  vec3 seed=site*.5;
  vec3 tide=vec3(
     sin(seed.y*24.+b0+sin(seed.x*17.-b0)),
     cos(seed.z*17.+b0*1.18+cos(seed.x*24.)),
     sin(seed.z*13.-b0+cos(seed.y*22.-b0))
  );
  vec3 q=seed+tide*(.019-.0152*a)+jitter*(.001+.006*(1.-a));
  float flattened=1.-smoothstep(.097,.247,progress);
  q.y*=1.-.478*flattened;
  q.y+=.206*q.x*flattened;
  p=q*webSpan+web-galaxyEye;
  float depth=length(p)/webSpan;
  float photon=pow(w,3.);
  float sharp=smoothstep(.09,.36,progress);
  float birth=smoothstep(.037,.22,progress)*smoothstep(.00,.29,depth);
  intensity=(.041+.093*w+1.22*photon+32.2*pow(w,89.))*birth*webStrength*(.67+.54*sharp);
  intensity*=pow(clamp(.49/depth,.13,3.),.89);
  size=clamp((.771+1.91*photon+4.36*pow(w,89.))*scale*pow(.72/max(.1,depth),.67),1.84,21.);
  c=temperature(mix(.244,hue,a));
#else
  vec3 stellar=site*vec3(154.,77.,154.)+jitter*(.017+1.38*w)*(.39+.73*b.y);
  vec2 native=stellar.xz;
  float radiusXY=length(native);
  stellar.xz=discOrbit(native,radiusXY,1.);
  p=stellar-galaxyEye;
  vec3 v=mat3(viewMatrix)*p;
  gl_Position=projectionMatrix*vec4(v,1.);
  // Cull before querying foreground dust and stellar temperature. Include
  // the full extent of the diffraction halo even at mobile resolutions.
  if(v.z>=0.||any(greaterThan(abs(gl_Position.xy),pointLimit*gl_Position.w))){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    flux=vec3(0.);
    halo=0.;rays=vec2(0.);
    return;
  }
  float depth=length(p);
  // Cool, young stars are born in clusters. The brightest fraction grows a
  // diffraction halo as the camera resolves it. The dim members emerge later.
  float luminosity=.032+.169*pow(rnd.x,4.)+1.7*pow(b.z,51.)+9.3*pow(b.x,273.);
  float dist=clamp(386./max(.281,depth),.1,89.);
  float burn=mix(.85,1.22,rnd.z);
  float pulse=sin(b.y*432.+epoch*(.123+.291*b.x)+turn*7.21);
  burn*=1.+pulse*(.024+.166*smoothstep(.23,1.34,luminosity));
  float radius=(.42+.78*sqrt(luminosity))*pow(dist,.495);
  size=clamp(1.27*scale*radius,1.382,39.);
  flare=smoothstep(5.72,9.37,luminosity)*smoothstep(.38,.989,b.y);
  intensity=luminosity*pow(dist,1.19)*burn;
  float chance=.27+.73*smoothstep(1.031,1.51,progress);
  float expected=(quality<=.5 ? 2. : quality<=1.5 ? 3. : quality<=2.5 ? 5. : 3.*quality-2.)*chance;
  // Adjacent levels share an overlap so an individual star resolves
  // gradually as the camera nears its cluster, in either travel direction.
  float weight=1.-smoothstep(populationLimit.x,populationLimit.y,float(gl_InstanceID));
  intensity*=weight*galaxyStrength*smoothstep(.079,1.06,depth)*(.472/expected);
  intensity*=mix(1.,.17,smoothstep(.43,.57,w)*smoothstep(80.,101.,length(site*vec3(154.,77.,154.))));
  // Approximate the column of foreground dust toward each star. The
  // volumetric pass uses the same atlas directly along the viewing ray.
  vec2 uv=.5+native/216.;
  float dust=textureLod(arms,uv,.84).g;
  float above=1.-smoothstep(-.784,2.017,stellar.y);
  float column=1.+.512*smoothstep(.88,.96,1.-galaxyEye.y/depth);
  float opacity=above*column*min(1.,3.41*dust*dust);
  intensity*=1.-.913*opacity;
  c=temperature(hue+.18*(rnd.y-.5));
  c*=vec3(1.,1.-.108*opacity,1.-.32*opacity);
#endif
#ifdef MATTER
  vec3 v=mat3(viewMatrix)*p;
  gl_Position=projectionMatrix*vec4(v,1.);
#endif
  gl_Position.z=.9999997*gl_Position.w;
  if(v.z>=0.||intensity<.00004){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    flux=vec3(0.);
    halo=0.;rays=vec2(0.);
    return;
  }
  float pad=1.+3.72*flare;
  gl_PointSize=size*pad;
  rays=vec2(pad,size*pad);
  halo=smoothstep(2.24,7.,size);
  flux=c*intensity*min(4.,scale*scale)*3.49/(size*size);
}
`,pt=`varying vec3 flux;
varying float halo;
varying vec2 rays;
void main(){
  vec2 t=gl_PointCoord*2.-1.;
  float r=dot(t,t);
  if(r>1.)discard;
  float ring=r;
  r*=rays.x*rays.x;
  float e=exp(-r*mix(3.,8.,halo));
  float spike=(exp(-abs(t.x)*56.)+exp(-abs(t.y)*56.))*.191;
  e+=halo*(.061+spike)*max(.0,1.-r);
  if(rays.x>1.01){
    // A restrained diffraction figure only on the brightest resolved stars.
    float flare=(rays.x-1.)/3.72;
    float scale=.61*rays.y;
    vec2 local=t*mat2(.99756,-.06976,.06976,.99756);
    vec2 streak=exp(-scale*scale*local*local);
    float beam=dot(streak,vec2(1.,.78));
    float envelope=(1.-ring)*exp(-2.37*sqrt(ring));
    e+=flare*envelope*(.163*beam+.024);
  }
  gl_FragColor=vec4(min(vec3(16.),flux*e),1.);
}
`,no=`attribute vec3 tone;
uniform float progress,pixels,skyStrength,epoch,turn;
uniform vec3 galaxyEye;
varying vec3 flux;
varying vec2 orient;
varying float shape;
void main(){
  vec3 p=position;
  float depth=length(position);
  vec3 n=normalize(position);
  float k=tone.x;
  float f=skyStrength;
  vec3 warm=mix(vec3(.27,.56,1.),vec3(.952,.916,.856),tone.y*1.5);
  warm=mix(warm,vec3(1.16,.462,.167),smoothstep(.66,.98,tone.y));
  float lum=.021+.113*k*k+1.479*pow(k,21.)+8.1*pow(k,126.);
  float size=.68+1.74*sqrt(lum);
  shape=0.;
  if(tone.z>0.){
    shape=tone.z;
    p-=galaxyEye;
    float s=depth/max(.1,length(p));
    size=(4.+30.*pow(k,6.))*s;
    lum=.063+.364*k*k;
    f*=smoothstep(.24,.67,progress)*(1.-smoothstep(1.43,1.71,progress));
    warm=mix(vec3(1.,.54,.268),vec3(.543,.774,1.),tone.y);
  }
  float scale=pixels/850.;
  gl_PointSize=clamp(size*scale,1.,138.);
  if(shape==0.)lum*=scale*scale*4./(gl_PointSize*gl_PointSize);
  orient=vec2(sin(743.36*k),cos(743.36*k));
  float pulse=sin(276.*tone.x+epoch*(.074+.27*tone.y)+turn*1.56);
  lum*=1.+pulse*.139*smoothstep(.586,.967,tone.x);
  flux=warm*lum*f;
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
  gl_Position.z=.9999997*gl_Position.w;
}
`,oo=`varying vec3 flux;
varying vec2 orient;
varying float shape;
void main(){
  vec2 a=gl_PointCoord*2.-1.;
  float r=length(a);
  if(r>=1.)discard;
  float m=exp(-4.*r*r);
  if(shape>0.){
    vec2 xy=mat2(orient,vec2(-orient.y,orient.x))*a;
    xy.x*=1.+shape*3.92;
    float rad=length(xy);
    float p=atan(xy.y,xy.x)+log(max(.02,rad))*2.33;
    float beat=smoothstep(-.266,.931,sin(2.*p));
    m=.224*exp(-3.8*rad)*(.331+1.31*beat)+1.45*exp(-22.*rad);
  }
  gl_FragColor=vec4(flux*m,1.);
}
`,ao=`precision highp sampler3D;
uniform sampler3D mist;
uniform float epoch,turn,pixels,nurseryStrength;
uniform vec3 solarEye;
attribute vec3 tone;
varying vec3 flux;
varying vec2 measure;
void main(){
  vec3 eye=solarEye*.001;
  vec3 site=position;
  float t=tone.z;
  float motion=.018*sin(t*2.71+epoch*.042+turn*.583);
  site.xy+=motion*vec2(sin(t*41.),cos(t*31.));
  vec3 p=site-eye;
  float r=max(.001,length(p));
  vec3 local=mat3(viewMatrix)*p;
  gl_Position=projectionMatrix*vec4(local,1.);
  gl_Position.z=.9999997*gl_Position.w;
  vec3 dir=p/r;
  // Two samples of the ionized gas between this new star and the eye.
  // A star deep in a cloud loses more of its short wavelengths.
  vec3 drift=vec3(.0021,.0014,.00105)*epoch+vec3(.026,-.041,.034)*turn;
  vec3 q=site-.26*p;
  vec3 a=texture(mist,q*.067+drift*.48+vec3(.73,.175,.28)).rgb-.5;
  vec3 b=texture(mist,(site-.7*p)*.092+drift*.26).rgb-.5;
  float density=.671+.457*dot(a,vec3(1.,.32,.17))+.22*b.r;
  float cover=smoothstep(.615,.921,density)*2.67;
  vec3 visibility=exp(-cover*vec3(.643,.916,1.659));
  vec3 pale=mix(vec3(1.,.433,.231),vec3(.949,.898,.824),smoothstep(.0,.47,tone.y));
  vec3 color=mix(pale,vec3(.351,.611,1.),smoothstep(.463,.94,tone.y));
  float birth=smoothstep(.381,2.878,r);
  float line=length(cross(normalize(-eye),dir));
  float proximity=clamp(8.41/r,.146,2.6);
  float strength=birth*nurseryStrength*smoothstep(.003,.029,line);
  float pulse=1.+.119*cos(.129*epoch+543.*tone.z+turn*4.63);
  float power=tone.x*pulse;
  float scale=max(.114,pixels/870.);
  float radius=clamp(scale*(.566+1.97*sqrt(power))*sqrt(proximity),1.4,18.);
  float flare=smoothstep(1.633,6.84,power);
  float stretch=1.+4.889*flare;
  gl_PointSize=radius*stretch;
  flux=power*color*visibility*strength*scale*scale*min(5.,proximity*proximity)*4.18/(radius*radius);
  measure=vec2(stretch,gl_PointSize);
}
`,ro=`varying vec3 flux;
varying vec2 measure;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=length(p);
  if(r>1.)discard;
  float x=r*measure.x;
  float fade=exp(-x*x*5.17);
  float scale=.594*measure.y;
  vec2 beam=exp(-p*p*scale*scale);
  float flare=(measure.x-1.)/4.889;
  float glow=flare*exp(-3.461*r)*(1.-r);
  float radiance=fade+glow*(.071+dot(beam,vec2(.56,.713)));
  gl_FragColor=vec4(flux*radiance,1.);
}
`,so=Ct([[0,.15],[.039,5.12],[.077,27.92],[.122,64.3],[.193,104],[.25,156],[.33,291],[.47,551],[.7,835],[.96,1210]]);function io(e,n,t,s,o,g,u,z,f,x){const r=e.renderer,h=new He,p=new ht(1,1,{type:r.extensions.has("EXT_color_buffer_float")?mt:ce,minFilter:J,magFilter:J,depthBuffer:!1,generateMipmaps:!1}),l={...t,mist:{value:s},lattice:{value:o},arms:{value:g},rayPhase:{value:0},stride:{value:1},pointLimit:{value:new Ee},blossom:{value:1},discPhase:{value:0},populationLimit:{value:new Ee},fieldScale:{value:new Ee(1,1)}},a=Ve(),i=A=>{const m=new N(a,new I({vertexShader:Pe,fragmentShader:ct+A,uniforms:l,depthWrite:!1,depthTest:!1,transparent:!0,blending:Q}));m.frustumCulled=!1,h.add(m);const C=new N(a,m.material);return C.name="Volume · preflight",C.visible=!1,n.add(C),m},d=i(Yn+Kn),c=i(lt+$n),v=i(Qn),y=new N(a,new I({vertexShader:Pe,fragmentShader:ct+eo+Zn+to,uniforms:{...l,field:{value:p.texture}},depthWrite:!1}));y.frustumCulled=!1,y.name="Emission and extinction · volume resolve",y.renderOrder=10001,n.add(y);const w=(A,m,C,P,k="")=>{const _=new be(m,new I({uniforms:l,vertexShader:C,fragmentShader:P,defines:k?{[k]:1}:{},depthWrite:!1,transparent:!0,blending:Q}));return _.name=A,_.frustumCulled=!1,_.renderOrder=100,n.add(_),_},S=Jn(z,l);n.add(S.field,S.lights);const L=w("Advection · first matter",We(u,3),dt,pt,"MATTER"),F=w("Spiral and companions",We(f,13),lt+dt,pt),T=new Z;T.setAttribute("position",new V(x.pos,3)),T.setAttribute("tone",new V(x.tone,3));const U=w("Deep field",T,no,oo),q=new Z;q.setAttribute("position",new V(x.young.pos,3)),q.setAttribute("tone",new V(x.young.tone,3));const O=w("H II regions · newly formed stars",q,ao,ro);function X(A){const m=A.u,C=A.live?Math.min(3,A.quality):A.quality;t.quality.value=C;const P=m<3.712;t.webSpan.value=so(m);const k=t.turn.value,_=.021*Math.sin(A.time*.0137+.593*k)+.012*Math.sin(A.time*.029+k)+.0184*k;if(l.discPhase.value=_*(1-b(1.438,1.679,m)),t.webStrength.value=b(.004,.041,m)*(1-b(.597,.914,m)),t.galaxyStrength.value=b(.31,.81,m)*(1-.915*b(1.47,1.69,m))*(1-b(1.662,1.753,m)),t.nurseryStrength.value=b(1.5,1.703,m)*(1-.96*b(1.778,2.117,m))*(1-b(2.911,3.61,m)),t.skyStrength.value=b(.176,.59,m)*(1-b(3.48,3.689,m)),S.update(m,C),y.visible=P,L.visible=t.webStrength.value>1e-4,F.visible=t.galaxyStrength.value>1e-4,O.visible=t.nurseryStrength.value>1e-4,U.visible=t.skyStrength.value>1e-4,!P)return;d.visible=L.visible,c.visible=F.visible,v.visible=t.nurseryStrength.value>1e-4,l.blossom.value=.001+.019*b(.013,.119,m);const D=A.camera.view?.enabled?A.camera.view.offsetX:0;l.rayPhase.value=D,l.stride.value=A.live?.82:D&&C>=4?.821:1,l.pointLimit.value.set(1+188/A.width,1+188/A.height);const R=[2,3,5,7,10,13][C],G=R*(.231+.769*b(1.021,1.545,m))*(1-.58*b(1.59,1.739,m)),W=R,H=F.geometry;H.setDrawRange(0,W);const B=f.length/8,Y=G/W,te=Math.max(1,B*.051*(1-b(.87,1,Y)));if(l.populationLimit.value.set(B*Y-te,B*Y+te),H.instanceCount=Math.min(B,Math.ceil(B*Y+te)),L.geometry.setDrawRange(0,1+(C>3?1:0)),m>=3.61)return;const Xe=[69e3,112e3,168e3,201e3,244e3,295e3][A.quality],Ie=A.live?Math.min(.73,Math.sqrt(Xe/(A.width*A.height))):[.342,.42,.556,.757,.913,1][C];p.setSize(Math.max(1,Math.round(A.width*Ie)),Math.max(1,Math.round(A.height*Ie)));let ee=1;if(A.live){const ne=b(1.498,1.708,m)*(1-b(1.97,2.184,m));ee-=.43*b(1.277,1.599,m),ee-=.273*b(1.878,2.104,m),ee-=.104*b(2.61,3.07,m),ee+=[.043,.077,.136,.188,.239,.271][A.quality]*ne}else C<3&&(ee-=.411*b(1.285,1.615,m),ee-=.251*b(1.886,2.163,m),ee-=.085*b(2.67,3.14,m));const de=Math.max(1,Math.round(ee*p.width)),Me=Math.max(1,Math.round(ee*p.height));p.viewport.set(0,0,de,Me),l.fieldScale.value.set(de/p.width,Me/p.height);const ke=r.getRenderTarget();r.setRenderTarget(p),r.clear(),r.render(h,A.camera),r.setRenderTarget(ke)}return{update:X,dispose:()=>{p.dispose(),h.clear()}}}async function lo(e){const n=new He;n.name="WITHIN · Comoving frames";const[t,s,o,g]=await Promise.all([Yt(e),Zt(e,"spiral"),Ze(e,"sprigs"),Ze(e,"stratus")]),u=()=>new Promise(E=>setTimeout(E,0)),{matter:z,threads:f,stellar:x,sphere:r,cities:h,night:p,estuary:l}=t.maps,a=Ke(t.maps.mist,"mist",64),i=Ke(t.maps.lattice,"lattice",128,!0);function d(E,A){if(E.byteLength!==2*1024*1024)throw Error("Incomplete field "+A);const m=new ve(E,1024,1024,Ce,ce);return m.name=A,m.wrapS=m.wrapT=Ne,m.generateMipmaps=!0,m.minFilter=le,m.magFilter=J,m.anisotropy=4,m.needsUpdate=!0,m}const c=Xn(n),v=Jt(d(t.maps.jets,"Atmospheric currents"),c.uniforms),y=d(t.maps.divides,"Relief and runoff"),w=io(e,n,v,a,i,s,z,f,x,t.orbits.deep),S=Hn(n,v,a,t.orbits),L=kn(n,v,a,y,r,h,p,l,t.tree,t.orbits.cloudShell);await u();const F=t.maps.deposits;if(F.byteLength!==256*2048*2)throw Error("Incomplete river survey");const T=new ve(F,256,2048,Ce,ce);T.name="Valley · depth and sand",T.generateMipmaps=!0,T.minFilter=le,T.magFilter=J,T.needsUpdate=!0;const U=xn(e,n,v,a,t.terrain,o,g,{...L.uniforms,deposits:{value:T}});await u();function q(E){const{scale:A,offset:m}=ze(E.u);v.progress.value=E.u,v.epoch.value=E.time,v.turn.value=Math.sin(E.loop*2.39996323),v.quality.value=E.quality,v.pixels.value=E.height*.5*E.camera.projectionMatrix.elements[5],v.solarEye.value.copy(E.camera.position).sub(new j(...m)).divideScalar(A),v.galaxyEye.value.fromArray(ye).addScaledVector(v.solarEye.value,_e),c.update(E),w.update(E),S.update(E),L.update(E),U.update(E)}const O=new Ee;function X(E){return e.renderer.getDrawingBufferSize(O),Gt(E,O.x/Math.max(1,O.y))}return{scene:n,shot:X,update:q,tap:c.tap,anchors:c.anchors,dispose(){w.dispose(),U.dispose()}}}const go=Object.freeze(Object.defineProperty({__proto__:null,makeCosmos:lo},Symbol.toStringTag,{value:"Module"}));export{uo as e,go as i};
