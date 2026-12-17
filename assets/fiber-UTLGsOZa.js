import{d as X}from"./Discovery-CBiMkXV2.js";import{u as Z,t as Q,w as U,aa as A,N as $,M as S,a as R,D as _,$ as ee,V as N,a1 as te,J as O,I as V,ak as ne,Y as ae,Z as oe,O as re,h as ie,F as Y,a9 as se,r as le,b as ce,s as M,a0 as fe}from"./worlds-BB8JB546.js";import{b as P,s as de,c as ve,a as pe,f as he}from"./Loom-spzv3iKu.js";import{r as me,i as ue}from"./Fields-BM7XJaGS.js";import{b as ge,s as H,r as ye}from"./Atlas-t8wJR2cw.js";import{f as xe}from"./Filament-2S_QXcx9.js";import{d as be}from"./Fields-B1MeEwm3.js";import"./index-BPYpZsyI.js";import"./geometry-C7WEjjrc.js";import"./transfer-GwCC2Sys.js";import"./Binary-CJeZ7UXi.js";import"./Images-CqdEYnQ4.js";function we(f,r){const o=new Z,m=new Q,s=new U,l=A.smoothstep;for(const{mesh:e}of f)Array.isArray(e.material)||(e.material=[e.material]),e.geometry.addGroup(0,e.geometry.index.count,0);return e=>{o.setFromProjectionMatrix(m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));const d=Math.abs(r.flow.value),i=r.pass.value,a=1.89*l(i,.397,.854),t=(1-l(e.position.z-1.86,.55,2.98))*l(e.position.z,.58,1.6);let c=0;for(let v=0;v<r.fiberCount.value;v++)c+=Math.abs(r.fiberWaves.value[v].w);const x=.02+.385*Math.abs(r.press.value)+.04*d+.171*c;for(const{mesh:v,tiles:u}of f){const g=v.geometry.groups,p=v.name==="web",y=v.name==="knit",q=p?0:y?-1:1,k=q*r.stretch.value*1.234,b=x+(p?.125*d+.586*t:0),n=p?.087*c:0,z=p?l(i,0,.349):l(i,.113,.569),h=a+.1*(p?l(i,.129,.585):z),J=a+.568*z;let C=0;for(let w=0;w<u.length;w+=8){const L=u[w],F=u[w+1];if(!F)continue;const W=u[w+4]-n,B=u[w+7]+n+(y?r.overhead.value*Math.max(0,u[w+7]-2.13)*2.37:0),j=Math.max(1,4.31-W),D=p?.336*z*j:0,K=u[w+3]+k-b,I=u[w+6]+k+b,E=h*Math.max(1,4.31-B),G=J*j;if(s.min.set(u[w+2]-D-.01,K+E,W-.01),s.max.set(u[w+5]+D+.01,I+G,B+.01),(y||!o.intersectsBox(s))&&(q>0||(s.min.y=K-G,s.max.y=I-E,!o.intersectsBox(s))))continue;const T=g[C-1];T&&T.start+T.count===L?T.count+=F:(C===g.length?v.geometry.addGroup(L,F,0):(g[C].start=L,g[C].count=F),C++)}g.length=C,v.visible=C>0}return o}}function ze(f,r){const o=r?7:11,m=r?103:219,s=xe(o,m),l=[];for(let a=0;a<52;a++)for(const t of[-1,1])l.push(a,t);s.setAttribute("pick",new $(new Float32Array(l),2)),s.instanceCount=l.length/2;const e=new S(s,new R({uniforms:{pass:f},side:_,vertexShader:`
      attribute vec2 pick;
      uniform float pass;
      varying vec3 P,N;
      varying vec2 mark;
      varying float index;
      void main(){
        float i=pick.x,s=pick.y;
        float r=.122+.0036*i;
        float x=position.y*42.;
        float k=i*7.394+s*32.;
        float a=x*1.74+k;
        float curved=.131*sin(.814*x)+.073*sin(.61*x+1.644);
        float peel=smoothstep(.016,.487,pass+.013*sin(k+.77*x)+.018*sin(a*.3));
        float lift=peel*peel*(13.3+.71*cos(k))+(1.-.795*peel)*peel*(.36+.413*sin(a*1.041));
        float z=-2.987+.196*cos(.681*x+.23*i)+.057*sin(k)+peel*(.26+.037*sin(a));
        float y=(i*(.157+.00231*i)+.031+lift)*s+curved+.012*sin(a*1.36);
        vec3 n=vec3(.038*sin(a),position.x,position.z);
        P=vec3(x,y,z)+n*r*(1.+.033*sin(24.*x+.42*i));
        N=n;
        index=k;
        mark=vec2(uv.x*16.+1.91*x,uv.y*29.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }
    `,fragmentShader:`
      varying vec3 P,N;
      varying vec2 mark;
      varying float index;
      uniform float pass;
      void main(){
        float grain=sin(6.283*mark.x+.719*sin(index+mark.y*32.));
        float tip=1.-abs(dot(normalize(N),normalize(cameraPosition-P)));
        float sunlight=smoothstep(.0,.32,pass)*max(0.,dot(normalize(N),normalize(vec3(-.58,-sign(P.y),-.19))));
        float shade=.139+.73*abs(N.z)+.111*grain;
        vec3 dim=mix(vec3(.008,.019,.047),vec3(.037,.08,.122),.42+.35*sin(index));
        vec3 lit=vec3(.876,.354,.094)*sunlight*(.041+.472*tip);
        gl_FragColor=vec4((dim+lit)*shade,1.);
      }
    `}));e.frustumCulled=!1,e.name="Underside of the woven facing";const d=new U;function i(a){const t=A.smoothstep(f.value-.032,.016,.487),c=A.smoothstep(f.value+.032,.016,.487),x=e.scale.y;let v=m,u=0,g=0;for(let p=0;p<52;p+=4){const y=p+3,q=(p*(.157+.00231*p)+12.59*t*t-.79)*x,k=(y*(.157+.00231*y)+14.01*c*c+.86)*x;for(let b=0;b<m;b+=10){const n=Math.min(b+10,m);d.min.set(21-42*n/m-.02,q,-3.62),d.max.set(21-42*b/m+.02,k,-2.06),!(!a.intersectsBox(d)&&(d.min.y=-k,d.max.y=-q,!a.intersectsBox(d)))&&(v=Math.min(v,b),u=Math.max(u,n),g=(y+1)*2)}}s.instanceCount=g,s.setDrawRange(v*6*o,Math.max(0,u-v)*6*o)}return{mesh:e,trim:i}}const ke=`uniform vec4 fiberWaves[6];
uniform int fiberCount;
uniform vec2 splash[6];
uniform float overhead,pass,kind,stretch,press,t,flow;
attribute vec2 patina;
varying vec2 woven,light,lens;
varying vec3 dropCentre,ellipsoid;
varying vec3 p,n,before;
void main(){
  vec3 x=position;before=position;
  lens=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*.5;
  dropCentre=vec3(0.);ellipsoid=vec3(1.);
  n=normal;
  float d=length(x.xz-vec2(-.18,.93));
  float energy=exp(-pow(.59*d,2.));
  float ripple=sin(d*6.31-press*4.2)*press*energy;
  float layer=kind<1.5?1.:kind==2.?-1.:kind==3.?0.:.42;
  if(kind<6.){
    x.y+=layer*stretch*1.234-.343*energy*press+.041*ripple;
    x.y+=.039*sin(t*2.365+x.x*.752+x.z)*flow;
    if(kind==3.)x.y+=flow*.124*sin(3.2*t+x.y*4.+x.x*.921+x.z*1.26);
    for(int i=0;i<fiberCount;i++){
      vec4 wave=fiberWaves[i];
      float h=length(position.xz-wave.xy);
      float crest=(h-wave.z*6.2)*1.8;
      x.y+=layer*.17*exp(-crest*crest)*smoothstep(0.,.03,wave.z)*(1.-smoothstep(.49,1.,wave.z))*wave.w;
      if(kind==3.){
        float front=h-wave.z*7.16;
        float kick=exp(-front*front)*smoothstep(.0,.033,wave.z)*(1.-smoothstep(.418,1.,wave.z));
        x.yz+=vec2(.16*cos(front*5.),.086*sin(front*4.1))*kick*wave.w;
      }
    }
    if(kind==3.){
      // The fine plies move first as a pocket of air parts the fibres.
      // Pick one direction per bundle. Never split a tube at the axis.
      float phase=fract(patina.y*271.71);
      float side=phase>.473?1.:-1.;
      float front=1.-smoothstep(.57,1.81,length(vec2((x.x-.078)*1.92,x.z-1.825)));
      float draft=(1.-smoothstep(.55,2.98,cameraPosition.z-1.86))*smoothstep(.58,1.6,cameraPosition.z);
      x.y+=side*front*draft*(.397+.188*phase);
    }
  }else if(kind>=11.){
    // A secondary crown sheds a few beads. They move under gravity
    // above the weave before coalescing with the rising parent cap.
    float id=kind-11.;
    float start=.108+.039*id;
    float rise=.478+.076*id;
    vec2 impact=splash[gl_InstanceID];
    float h=clamp((impact.x-start)/rise,0.,1.);
    float lift=4.*h*(1.-h);
    float a=.693+id*1.612+.243*h+impact.y;
    vec2 drift=vec2(cos(a),sin(a));
    vec2 locus=vec2(-.18,.93)+drift*(.431+(1.03+.112*sin(id*3.))*lift);
    float y=1.941+1.234*stretch+(1.13+.221*id)*lift;
    dropCentre=vec3(locus.x,y,locus.y);
    float size=(.117-.019*id)*smoothstep(.0,.211,h)*(1.-smoothstep(.731,1.,h));
    float tide=.936+.191*abs(2.*h-1.);
    ellipsoid=vec3(1.,tide,1.)*max(.00001,size);
    n=normalize(normal/ellipsoid);
    x=dropCentre+normal*ellipsoid;
    if(size<.003) {gl_Position=vec4(2.,2.,2.,1.);return;}
  }else{
    // Ellipsoidal caps under surface tension. The radius at the shoulder
    // is wider than the footprint. Compression displaces the same volume
    // sideways. Each satellite has a surveyed contact height.
    float radius=1.286;
    vec2 centre=vec2(-.18,.93);
    float bed=1.028;
    if(kind>6.){
       vec4 shape=kind==7.?vec4(.271,1.102,-1.359,-1.68):
                  kind==8.?vec4(.152,1.192,-1.78,-1.06):
                  kind==9.?vec4(.321,1.124,2.23,-1.07):vec4(.116,1.183,.878,-2.411);
       radius*=shape.x;bed=shape.y;centre=shape.zw;
    }
    float wobble=.019*sin(t*3.18+kind*1.337)+.009*cos(7.1*t+kind*.722);
    float force=kind<6.5?press:.33*press;
    float bulge=clamp(1.+force*.379+.173*wobble,.823,1.317);
    float height=clamp((.771+wobble)/(bulge*bulge),.424,.951);
    float roundness=1.-.083*position.y/1.286+.016*sin(5.*normal.x+2.67*normal.z+kind);
    ellipsoid=radius*vec3(1.024*bulge,height,.957*bulge);
    float compression=.318*exp(-pow(.59*length(centre-vec2(-.18,.93)),2.))*press;
    dropCentre=vec3(centre.x,bed+1.234*stretch+.473*ellipsoid.y-compression,centre.y);
    dropCentre.x+=radius*(.011*sin(t*2.94+kind)+.119*force);
    dropCentre.z+=radius*(.012*cos(t*1.891+kind)+.069*force);
    x=normal*ellipsoid*vec3(roundness,1.,roundness);
    x.y+=.021*radius*sin(kind+x.x*4.+x.z*3.73)*normal.y;
    vec3 slope=normal;
    slope.y+=.081*(1.-slope.y*slope.y);
    n=normalize(slope/ellipsoid);
    x+=dropCentre;
  }
  // Keep the last run of the cut edge outside the field of view while
  // the lens is overhead, returning to true length for the sectional view.
  if(kind>=1.5&&kind<3.)x.z+=overhead*max(0.,x.z-2.13)*2.37;
  // The fine fibres peel away individually at different depths. Each tube
  // keeps its own tint, so a strand stays intact when the camera reverses.
  if(pass>0.){
    float spun=float(abs(kind-3.)<.1);
    float seed=fract(patina.y*271.71);
    float side=spun>.5?(seed>.473?1.:-1.):sign(layer);
    float early=spun>.5?.058+.236*fract(seed*17.11):.278;
    // Let the first filament start from rest at the cutaway. A negative
    // start time would advance it by several pixels on the first frame.
    float moving=smoothstep(max(0.,early-.165),early+.291,pass);
    float clear=smoothstep(.397,.854,pass);
    float d=max(1.,4.31-x.z);
    float drape=exp(-.21*x.x*x.x);
    float span=(.137+.43*seed)*d*mix(.74,1.,drape);
    x.y+=side*(moving*span+clear*d*1.89);
    x.x+=spun*(seed-.5)*moving*.67*d;
  }
  p=x;woven=uv;light=patina;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,qe=`// A refracted beam through a cap in contact with a non-planar substrate.
// The undistorted camera buffer carries scene-linear radiance and the
// depth of the actual tuft or gap under each pixel.
vec2 onScreen(vec3 pos){
 vec3 eye=(viewMatrix*vec4(pos,1.)).xyz;
 return .5+lens*eye.xy/max(.01,-eye.z);
}
float penetration(vec3 origin,vec3 ray,float dist,out vec2 at){
 vec3 q=origin+ray*dist;
 at=.5+lens*q.xy/max(.01,-q.z);
 float d=textureLod(under,clamp(at,.001,.999),0.).a;
 return -q.z-d/max(.0001,1.-d);
}
bool traceSubstrate(vec3 world,vec3 direction,float limit,out vec2 at){
 vec3 o=(viewMatrix*vec4(world,1.)).xyz;
 vec3 ray=mat3(viewMatrix)*direction;
 float last=0.;
 for(int j=1;j<=RAY_TAPS;j++){
   float dist=limit*float(j)/float(RAY_TAPS);
   float beyond=penetration(o,ray,dist,at);
   if(any(lessThan(at,vec2(.0002)))||any(greaterThan(at,vec2(.9998))))return false;
   if(beyond>=-.001){
      for(int i=0;i<4;i++){
         float mid=.5*(last+dist);
         if(penetration(o,ray,mid,at)>.0)dist=mid;
         else last=mid;
      }
      return true;
   }
   last=dist;
 }
 return false;
}
vec3 reflectRoom(vec3 r){
 vec3 sky=mix(vec3(.027,.051,.091),vec3(.186,.336,.512),smoothstep(-.12,.86,r.y));
 float flag=smoothstep(.07,.501,r.x+.31*r.y);
 float shadow=smoothstep(.006,.082,abs(r.y-.18)+.29*abs(r.z+.283));
 vec3 tent=mix(vec3(.036,.018,.014),vec3(.572,.164,.022),smoothstep(.16,.84,-r.x+.21*r.y));
 vec3 environment=mix(tent,sky,flag)*(.307+.693*shadow);
 // Two planes of reflected light, separated by the dark hem of the fly.
 float gap=smoothstep(.49,.57,r.x-.32*r.z)*smoothstep(.031,.113,r.y+.28*r.z);
 float seam=1.-smoothstep(.006,.024,abs(r.x+.064*r.z-.434));
 float fly=smoothstep(.108,.217,-r.x)*smoothstep(.526,.665,-r.z);
 environment+=vec3(1.217,2.193,3.448)*gap*(.42+.58*r.y);
 environment+=vec3(.344,.687,1.316)*fly;
 environment*=1.-.786*seam;
 float band=smoothstep(-.49,.291,r.z);
 float ridge=exp(-sq((r.y+.117+.142*cos(5.*r.x))/.083));
 environment+=vec3(.083,.116,.137)*band*ridge;
 return environment;
}
vec3 throughWater(vec3 v,vec3 s,vec3 key,vec3 rim){
 vec2 uv=gl_FragCoord.xy/frame;
 vec3 transmitted=refract(-v,s,1./1.333);
 vec3 r=reflect(-v,s);
 float nv=sat(dot(s,v));
 float vAir=1.-nv;
 vec3 q=(p-dropCentre)/ellipsoid;
 vec3 path=transmitted/ellipsoid;
 float b=dot(q,path);
 float a=dot(path,path);
 float c=dot(q,q)-1.;
 float stepOut=max(.001,(sqrt(max(.0001,b*b-a*c))-b)/a);
 vec2 at;
 bool hit=traceSubstrate(p,transmitted,stepOut,at);
 vec3 scatter=reflectRoom(transmitted);
 vec3 refracted;
 if(hit){
    refracted=textureLod(under,at,0.).rgb;
 }else{
    vec3 exitPoint=p+transmitted*stepOut;
    vec3 outward=normalize((exitPoint-dropCentre)/(ellipsoid*ellipsoid));
    vec3 emerge=refract(transmitted,-outward,1.333);
    bool total=dot(emerge,emerge)<.15;
    if(total)emerge=reflect(transmitted,outward);
    if(traceSubstrate(exitPoint,emerge,ellipsoid.x*1.96,at)){
       refracted=textureLod(under,at,0.).rgb*(total?.61:.917);
    }else{
       float field=1.-smoothstep(.791,1.,abs(at.x-.5)*2.);
       field*=1.-smoothstep(.811,1.,abs(at.y-.5)*2.);
       vec3 wall=reflectRoom(emerge);
       vec2 fallback=clamp(mix(uv,at,.771),.021,.979);
       refracted=mix(wall,textureLod(under,fallback,0.).rgb,field*.718);
    }
 }
 vec3 reflected=reflectRoom(r);
 vec2 bounce;
 if(r.y<.09&&traceSubstrate(p+.006*r,r,ellipsoid.x*1.681,bounce)){
    reflected=mix(reflected,textureLod(under,bounce,0.).rgb,.84);
 }
 // Fresnel terms at the entry and the exit; the meniscus reflects the
 // cool doorway on its upper edge and the amber fly along the base.
 float f=.02037+.97963*pow(vAir,5.);
 vec3 transmittance=exp(-vec3(.092,.037,.019)*stepOut/max(.046,ellipsoid.x));
 float rimWidth=1.-smoothstep(.043,.724,nv);
 float underEdge=1.-smoothstep(-.592,.051,q.y);
 float caustic=exp(-sq((q.x+.32*q.z-.446)/.398)-sq((q.z-.516)/.438));
 float meniscus=1.-smoothstep(.245,.771,nv);
 vec3 tint=vec3(.826,.937,1.02)*(.961-.39*underEdge-.651*meniscus);
 vec3 color=mix(refracted*transmittance*tint,reflected,f);
 color+=refracted*caustic*1.56*nv;
 float crescent=pow(sat(dot(r,normalize(vec3(.126,.027,-.161)))),4.);
 color+=vec3(.36,.689,1.03)*crescent*exp(-sq((nv-.572)*7.93))*.452;
 color+=vec3(.623,.813,1.01)*pow(vAir,7.)*.416;
 color+=reflected*(.043+rimWidth*.151);
 float line=exp(-sq((r.y-.164-.61*r.z)/.073));
 color+=vec3(.691,.837,1.03)*(.021+.201*f)*line;
 vec3 up=normalize(vec3(-.28,.962,-.59));
 vec3 lantern=normalize(vec3(-.716,.748,.29));
 vec3 door=normalize(vec3(.651,.687,-.472));
 // Narrow disk highlights sit inside broad, dimmer reflections.
 float lx=dot(r,normalize(vec3(.415,.173,.763)));
 float glint=bulb(r,lantern,397.)+.318*bulb(r,lantern,89.);
 float strip=bulb(r,door,48.)*(.303+.697*exp(-sq((r.x-.659)*17.)));
 float slit=bulb(r,up,127.);
 color+=vec3(9.56,6.77,2.717)*glint+vec3(.491,.772,1.13)*strip;
 color+=vec3(.761,.989,1.16)*(1.91*slit+.63*pow(sat(lx),171.));
 color+=vec3(.53,.623,.81)*pow(vAir,12.)*.314;
 return color;
}
`,Ce=`uniform vec4 fiberWaves[6];
uniform int fiberCount;
uniform float overhead,pass,kind,stretch,press,t,flow,seal;
uniform vec2 frame;
uniform sampler2D grain,crush,under;
varying vec3 p,n,before;
varying vec2 woven,light,lens;
varying vec3 dropCentre,ellipsoid;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float bulb(vec3 a,vec3 b,float k){return pow(sat(dot(a,b)),k);}
#ifndef TRACED_FIELD
#include <liquid>
#endif
float pressure(vec3 center,vec2 point,float width,float radius){
 vec2 delta=(point-center.xz)/(width*radius);
 // Project the lamp through the convex surface. The high intensity
 // crescent is shifted from the geometric footprint in the light direction.
 float centre=exp(-1.73*dot(delta,delta));
 float shade=exp(-sq(length(delta-vec2(.621,-.344))/.834));
 float caustic=exp(-sq((length(delta+vec2(.121,.216))-.612)/.109));
 float shadow=1.-smoothstep(.811,1.102,length(delta-vec2(.345,-.175)));
 float bed=1.-smoothstep(.471,.926,length(delta));
 return -.215*centre-.297*shade-.348*shadow-.163*bed+.688*caustic*(1.-smoothstep(-.97,.69,delta.x));
}
void main(){
 vec3 v=normalize(cameraPosition-p);
 vec3 s=normalize(n);
 if(dot(s,v)<0.)s=-s;
 vec3 key=normalize(vec3(-.692,.731,.35));
 vec3 rim=normalize(vec3(.277,.194,.97));
 vec3 blue=vec3(.197,.674,1.13);
 vec3 warm=vec3(1.43,.739,.271);
 float arclight=1.-sat(dot(s,v));
 float c=sq(arclight);
 vec3 r=reflect(-v,s);
 float forward=sat(dot(s,rim));
 float above=sat(dot(s,key));
 float d=length(p.xz-vec2(-.18,.93));
 vec3 radiance;
 #ifndef TRACED_FIELD
 gl_FragColor=vec4(throughWater(v,s,key,rim),1.);
 #else
 vec4 yarn=texture2D(grain,vec2(woven.x*8.,woven.y*.131+1.31*woven.x));
 vec4 crease=texture2D(crush,vec2(p.x,p.z)*.431);
 float lustre=sat(.61+.217*light.y+.193*yarn.z+.122*crease.z);
 // Warp and bonded microfibres have different sweep coordinates. Recover
 // the strand tangent after deformation so highlights run with the twist.
 bool membrane=kind==3.;
 vec2 uvThread=membrane?woven.yx:woven;
 bool stray=kind<1.5&&light.x<.329;
 if(stray)uvThread=uvThread.yx;
 float strandRate=membrane?17.:stray?4.33:24.147;
 float lay=membrane?15.93:stray?3.18:13.97;
 float shift=.172*sin(uvThread.x*21.81+light.y*76.3)+.138*cos(uvThread.y*21.13);
 float wander=texture2D(crush,vec2(uvThread.x*2.42,uvThread.y*.57+light.y*17.)).b;
 float phase=uvThread.y*strandRate+uvThread.x*lay+shift+.31*(wander-.497);
 float pitch=fwidth(phase);
 float clarity=1.-smoothstep(.22,.673,pitch);
 float detail=clarity*cos(phase*6.283);
 float micro=(1.-smoothstep(.052,.218,pitch))*cos(phase*18.85+.87*sin(phase*2.39));
 vec3 tangent=dFdx(p)*dFdy(uvThread.y)-dFdy(p)*dFdx(uvThread.y);
 tangent=normalize(tangent+vec3(1e-10));
 if(membrane){
   // Keep the surface normal radial when the bundle bends into the street grid.
   vec3 profile=s-dot(s,tangent)*tangent;
   if(dot(profile,profile)>.02)s=normalize(mix(s,normalize(profile),.87));
   if(dot(s,v)<0.)s=-s;
 }
 vec3 across=cross(s,tangent);
 float groove=clarity*sin(phase*6.283);
 vec3 fiber=normalize(s+.229*(yarn.xyz-.5)+(.241*groove+.069*micro)*across+.139*(crease.x-.5)*tangent);
 float silk=pow(sat(1.-abs(dot(tangent,normalize(v+key)))),8.);
 float grazing=pow(1.-sat(dot(v,fiber)),3.1);
 float fineGlow=.46*silk+.31*grazing;
 float occlusion=1.-.284*clarity*pow(.5-.5*detail,3.);
 float chatoyance=.783+.24*crease.y+.062*sin(31.*uvThread.x+.531*light.y)+.171*wander;
 float side=sat(dot(fiber,normalize(vec3(-.137,-.413,.976))));
 float hi=bulb(fiber,normalize(v+rim),33.);
 float hit=bulb(fiber,normalize(v+key),81.);
 float open=sightLine.x;
 float clear=sightLine.y;
 float sun=sightLine.z;
 float back=sightLine.w;
 // As the fibres separate, loosen the old contact shadows incrementally.
 float free=smoothstep(.044,.437,pass);
 vec3 reflected=roomSky.rgb*.41+roomHeat.rgb*vec3(1.0,.937,.716);
 float relief=mix(.147+.853*open,1.,free);
 float visibleKey=mix(sun,1.,.686*free);
 float visibleFill=mix(back,1.,.597*free);
 float aboveKey=sat(dot(fiber,key));
 float cold=sat(dot(fiber,rim));
 float toplight=mix(roomHeat.a,1.26*aboveKey*visibleKey,.731);
 vec3 reflection=warm*.111*hit*(.167+visibleKey)+blue*(hi*.43+.231*pow(c,2.1))*(.23+.871*visibleFill);
 float unlit=light.x*lustre*(1.+.132*detail+.076*micro);
 float junction=.5+.5*cos(before.x*18.937+2.174*before.z);
 if(kind<1.5){
   float top=smoothstep(.557,.964,before.y);
   float tangle=mix(.22+.78*open,1.,free);
   float geometry=1.+pressure(vec3(-.18,0.,.93),p.xz,1.286,1.+press*.329);
   geometry+=pressure(vec3(-1.359,0.,-1.68),p.xz,.348,1.);
   geometry+=pressure(vec3(-1.78,0.,-1.06),p.xz,.194,1.);
   geometry+=pressure(vec3(2.23,0.,-1.07),p.xz,.411,1.);
   geometry+=pressure(vec3(.878,0.,-2.411),p.xz,.149,1.);
   geometry=max(.121,geometry);
   // A broad fold falls away from the lantern. Camera movement keeps
   // this gradient fixed to the cut of the fabric.
   float trough=before.x*.668-before.z*.282+sin(.871*before.z+.153*before.x)*.407;
   float wrapped=smoothstep(-2.94,2.892,trough);
   float reach=1.-.753*wrapped;
   float glacial=smoothstep(-.43,4.39,before.x+.536*before.z);
   float pure=sat(.23+.649*light.y+.227*(crease.w-.5)+.11*wander);
   vec3 gold=mix(vec3(.351,.062,.0014),vec3(.916,.366,.013),pure);
   gold*=kind==1.?.714:1.;
   gold*=.813+.296*yarn.b+.19*(crease.z-.51);
   float facing=sat(.62+.38*fiber.y);
   float openLight=clear*.231+.204*roomSky.a+.037*facing;
   vec3 diffuse=vec3(1.094,.843,.517)*toplight*reach;
   diffuse+=reflected*vec3(1.04,1.134,1.17)*(.29+.71*reach);
   diffuse+=vec3(.483,.712,1.29)*(openLight+.383*visibleFill*cold)*(.72+.61*glacial);
   float buried=1.-smoothstep(-.5,.92,s.y);
   diffuse+=vec3(.076,.162,.264)*free;
   float threads=occlusion*chatoyance*(.96+.079*detail+.056*micro);
   vec3 cloth=gold*diffuse*threads*geometry*mix(.614,1.,tangle);
   float roll=pow(sat(1.-abs(dot(tangent,normalize(v+rim)))),12.);
   float sheen=pow(sat(dot(fiber,normalize(key+v))),16.)*silk;
   float streak=pow(sat(dot(fiber,normalize(rim+v))),24.)*roll;
   float glitter=pow(sat(.647*crease.z+.64*yarn.w),6.);
   vec3 axis=normalize(tangent*.673+fiber*.751);
   float longitudinal=pow(sat(1.-abs(dot(axis,normalize(v+rim)))),4.);
   vec3 gloss=vec3(1.,.846,.453)*(.171*sheen+.084*hit+.094*glitter)*visibleKey*reach;
   gloss+=vec3(.438,.749,1.39)*(.261*streak+.183*hi+.049*longitudinal)*visibleFill*(.421+1.318*glacial);
   gloss+=vec3(.126,.167,.211)*grazing*relief;
   radiance=cloth+gloss*geometry*(.704+.172*detail+.183*wander);
   radiance+=vec3(.04,.111,.228)*glacial*visibleFill*clear*geometry*pow(sat(fiber.y),3.3);
   radiance+=.262*vec3(.562,.792,1.31)*sq(roll)*sq(cold)*grazing*clear;
   radiance+=.083*blue*(.11+.67*visibleFill)*(.89-.744*top)*side;
   if(stray){
     float charge=.387+.621*visibleKey+.271*visibleFill;
     radiance+=mix(vec3(.643,.41,.143),vec3(.327,.492,.716),grazing)*charge*(.086+.429*fineGlow)*(.339+.661*reach);
   }
   for(int i=0;i<fiberCount;i++){
     vec4 wave=fiberWaves[i];
     float ring=length(before.xz-wave.xy);
     float flash=exp(-sq((ring-wave.z*6.2)*2.9))*smoothstep(.0,.01,wave.z)*(1.-smoothstep(.711,1.,wave.z));
     radiance+=warm*flash*wave.w*(kind==1.?1.1:.42);
   }
   radiance+=vec3(.476,.108,.002)*press*exp(-sq((d-1.49)/.25));
 }else if(kind==2.){
   vec3 graphite=vec3(.006,.013,.029);
   radiance=graphite*(.414+2.3*toplight+2.1*roomSky.a)+unlit*reflection*.74;
   radiance+=blue*(.36+.64*flow)*.194*pow(side,1.41);
   radiance+=vec3(.198,.294,.351)*.11*unlit*forward;
   // The underside of the knit catches the city in its clear coat.
   float lastLight=smoothstep(.018,.263,pass);
   radiance+=vec3(.059,.086,.171)*lastLight*(.38+1.13*forward+.53*silk);
   radiance+=vec3(.551,.203,.087)*lastLight*(.13+.204*c+.52*hit)*unlit;
 }else if(kind==3.){
   float sky=.36+.64*smoothstep(-.024,.23,before.y);
   vec3 glacier=mix(vec3(.017,.101,.163),vec3(.536,.761,.926),sq(light.y));
   radiance=glacier*(sky*.183+.21*above+.094*side)+1.47*reflection;
   float passing=sat(cos(t*4.731+p.x*2.19+p.z*.48+light.y*2.))*.81;
   radiance+=blue*(.117+flow*.591*passing)*(.52+.613*side);
   radiance*=unlit*.419;
   radiance+=warm*.126*sat(s.y)*sq(above);
   float haze=1.-smoothstep(.19,.85,abs(before.y));
   float fibreBacklight=silk*(.41+.59*grazing)+.17*pow(grazing,.5);
   vec3 silkLight=mix(vec3(.063,.376,.662),vec3(.996,.721,.395),light.y*light.y);
   radiance*=occlusion*chatoyance*(.857+.256*light.y);
   radiance+=silkLight*fibreBacklight*(.423+.557*flow)*(.62+.38*haze);
   vec3 edgeRay=normalize(vec3(-.421,.368,-.851));
   vec3 sideRay=normalize(vec3(.922,-.434,-.663));
   float line=pow(sat(dot(fiber,normalize(sideRay+v))),37.);
   float sunward=sat(dot(fiber,edgeRay));
   float shade=pow(sat(dot(fiber,v)),2.17);
   radiance+=vec3(.827,1.28,1.643)*line*.54*relief;
   radiance+=vec3(.207,.472,.762)*(sunward*.923+.083)*(.193+.807*side)*(.317+.68*fineGlow);
   radiance+=vec3(.772,.476,.126)*pow(1.-shade,2.)*aboveKey*clear*.666;
   radiance*=.816+.152*detail+.071*micro;
   // Cross-light with the warm sky as the lower layer pulls free.
   float turning=smoothstep(.0,.53,pass);
   float threadRim=pow(sat(1.-abs(dot(s,v))),1.92);
   vec3 sunset=normalize(vec3(-.339,.413,-.878));
   float goldRim=pow(sat(.58+.42*dot(fiber,sunset)),4.);
   radiance+=vec3(1.57,.541,.089)*turning*(.98*threadRim+.471*goldRim)*(.54+.96*light.y);
   radiance*=mix(.492,1.12,relief)*(.62+.34*clear+.27*visibleKey+.21*visibleFill);
   radiance+=glacier*(roomSky.a+roomSky.rgb)*.293+reflected*.638;
   float along=before.x*.723+sin(before.z*.931)*.836;
   float deep=1.-smoothstep(-.41,1.74,along);
   radiance*=mix(vec3(.547,.883,1.074),vec3(1.059,.847,.732),deep);
   // Parallel crystalline chains scatter a narrow streak along each
   // filament. Pair the cold slot of sky with the much smaller sun in
   // the gap at the far end of the membrane.
   vec3 eye=normalize(v+vec3(.00001));
   vec3 slot=normalize(vec3(.538,.719,-.938));
   vec3 torch=normalize(vec3(-.763,.231,-.611));
   float strandSky=dot(tangent,normalize(eye+slot));
   float strandSun=dot(tangent,normalize(eye+torch));
   float sideBand=exp(-39.*sq(strandSky+.064*groove));
   float sunBand=exp(-131.*sq(strandSun-.029*detail));
   float bluePin=bulb(fiber,normalize(eye+slot),58.);
   float pin=bulb(fiber,normalize(eye+torch),103.);
   float crown=pow(sat(dot(fiber,slot))*.82+.18,2.67);
   float metal=pow(sat(dot(fiber,torch))*.82+.18,2.19);
   float exposure=.417+.57*relief+.197*visibleFill;
   float window=smoothstep(-1.42,1.68,along);
   vec3 glint=vec3(.306,.731,1.301)*(.144+.982*window);
   vec3 ember=vec3(1.351,.721,.247)*(1.-.753*window);
   float glisten=.32+.89*pow(wander,1.86)+.268*groove;
   vec3 reflectedLight=glint*((.462*sideBand+.324*grazing)*crown+bluePin*1.46);
   reflectedLight+=ember*(metal*(.903*sunBand+.521*grazing)+2.317*pin);
   // Keep the valley between twisted plies dark. The finer loose ends
   // have a longer grazing highlight and transmit the sunset at the rim.
   float bundle=smoothstep(.208,.436,light.x);
   float gap=.243+.66*open+.173*free;
   float direct=1.-.586*smoothstep(.14,.721,abs(before.y));
   radiance*=.474+.41*gap+.26*turning;
   radiance*=.63+.283*occlusion+.17*detail;
   radiance+=reflectedLight*(.424+1.37*direct)*glisten*(1.32-.32*bundle)*exposure*gap;
   float channel=exp(-sq((p.x+.37*p.z+.112)/.944)-sq((p.z+.056)/2.417));
   vec3 transmitted=mix(vec3(1.436,.659,.187),vec3(.14,.653,1.342),window);
   radiance+=transmitted*channel*(.091+.716*grazing+.471*silk)*(.147+.928*metal+.781*crown);
   radiance+=vec3(.011,.012,.017)*(clear+.148);
 }else{
   float seam=pow(sat(sin(141.*p.z+49.*p.x)),8.);
   vec3 tape=vec3(.057,.092,.101)*(.17+.74*crease.z+.36*seam);
   radiance=(kind==5.?warm*.867:tape)*(.286+above+.214*side)+reflection;
   radiance+=warm*seal*exp(-sq((p.x+4.2)*.681))*(.32+.58*seam);
 }
 if(kind==3.)for(int i=0;i<fiberCount;i++){
    vec4 wave=fiberWaves[i];
    float ring=length(before.xz-wave.xy)-wave.z*7.16;
    radiance+=vec3(.342,.81,1.372)*exp(-sq(ring*3.973))*smoothstep(.0,.031,wave.z)*(1.-smoothstep(.412,1.,wave.z))*wave.w;
 }
 float fade=.789*smoothstep(3.74,10.83,length(p.xz));
 float distanceGlow=1.-smoothstep(0.,7.21,abs(p.x));
 radiance*=mix(.119+.907*distanceGlow,.961,overhead);
 radiance*=mix(.41+.61*smoothstep(-3.61,.77,p.z),.927,overhead);
 radiance=mix(radiance,vec3(.011,.028,.047),fade*(1.-overhead));
 gl_FragColor=vec4(max(vec3(.000016),radiance),1.);
 #endif
}
`,Me=Ce.replace("#include <liquid>",qe);function Ae(f=.147,r=.184,o=13.27,m=0,s=.374,l=.74,e=.487,d=0,i=0,a=.26,t=4.1,c=0,x=.244){const v=o*Math.cos(r);return{eye:[m+v*Math.sin(f),s+o*Math.sin(r),l+v*Math.cos(f)],aim:[m,s,l],near:.038,far:124,fov:32.1,bloom:.067,exposure:1.01,focus:o-1.07,pupil:x}}function Fe(f){const r=new ie,o=[],m=[],s=[],l=32;for(let t=0;t<=l;t++){for(const c of[-1,1])o.push(c,t/l,0),m.push(c,t/l);if(t){let c=t*2;s.push(c-2,c,c+1,c-2,c+1,c-1)}}r.setAttribute("position",new Y(o,3)),r.setAttribute("uv",new Y(m,2)),r.setIndex(s);const e=[],d=le(3321);for(let t=0;t<252;t++)e.push(t===0?1.37:(d()-.5)*14,t===0?1.95:(d()-.5)*6.1,d(),t===0?1:d()*.996);r.setAttribute("field",new $(new Float32Array(e),4)),r.instanceCount=e.length/4;const i=new R({uniforms:f,transparent:!0,depthWrite:!1,blending:se,side:_,vertexShader:`attribute vec4 field;
    varying vec2 along;
    varying float amplitude,colour;
    uniform float t,stretch,flow,pass;
    void main(){
      float travel=fract(t*(.114+.17*field.z+.186*flow)+field.z*2.73);
      float y=travel*7.81-3.9-(1.-uv.y)*(.681+flow*3.96)*(.49+.62*field.w);
      float width=.0026+field.w*.0059;
      float x=field.x+sin(y*1.164+field.z*24.)*.266+.18*sin(y*3.3+field.z*78.);
      float z=field.y+.531*cos(y*1.31+field.z*6.28)+.271*cos(y*2.64+x);
      float gap=(uv.y-.96)*25.;
      float charge=exp(-gap*gap);
      vec3 q=vec3(x+width*uv.x*(.36+.82*charge),y,z);
      gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
      along=uv;
      amplitude=(.07+flow*.824)*smoothstep(-3.77,-2.79,y)*(1.-smoothstep(2.62,3.91,y));
      amplitude*=(.193+.731*field.w)*(1.-smoothstep(.32,.916,pass));colour=charge;
    }`,fragmentShader:`varying vec2 along;varying float amplitude,colour;
    void main(){
      vec3 rgb=mix(vec3(.054,.417,1.),vec3(.641,.917,1.37),colour);
      float energy=pow(along.y,1.36)*.737+colour*1.135;
      gl_FragColor=vec4(rgb,energy*amplitude*exp(-3.62*along.x*along.x));
    }`}),a=new S(r,i);return a.frustumCulled=!1,a}async function Te(f){const r=me(f,f.quality<=1?"threadMini":"thread"),o=new ee,[m,s,l]=await Promise.all([ge(f,f.quality<=1?"spun/compact":"spun/yarn","weave"),H(f,"torre/twill.wtx",4),H(f,"torre/crush.wtx",4)]),e={splash:{value:Array.from({length:6},()=>new N)},splashCount:{value:0},fiberWaves:{value:Array.from({length:6},()=>new te)},fiberCount:{value:0},overhead:{value:0},pass:{value:0},stretch:{value:.487},press:{value:0},t:{value:0},seal:{value:0},flow:{value:.26},grain:{value:s},crush:{value:l},under:{value:null},frame:{value:new N}},d=n=>new R({defines:{RAY_TAPS:f.quality<=1?8:f.quality>=4?21:14},uniforms:{...e,kind:{value:n}},side:n>5?re:_,vertexShader:ke,fragmentShader:Me}),i=[],a=[],t=[];for(const n of m){const z=["warp","grid","knit","web","tape","edge"].indexOf(n.name.replace("Landing","")),h=ye(n,d(z));h.frustumCulled=!1,n.name.endsWith("Landing")?i.push(h):a.push(h),n.tiles&&t.push({mesh:h,tiles:n.tiles}),o.add(h)}const c=new S(new O(1.286,123,94),d(6));c.frustumCulled=!1,c.layers.set(2);const x=Fe(e);o.add(c,x);const v=[];for(const n of[7,8,9,10,11,12,13,14]){const z=new O(1.286,34,27),h=n>=11?new V(z,d(n),6):new S(z,d(n));h.frustumCulled=!1,h.layers.set(2),o.add(h),h instanceof V&&v.push(h)}const u=be(`void main(){
   vec3 v=normalize(ray);
   vec3 c=vec3(.001,.007,.013)+vec3(.061,.161,.279)*exp(-6.*length(v.xy-vec2(.392,.095)));
   gl_FragColor=vec4(c,1.);
 }`,e),{mesh:g,trim:p}=ze(e.pass,f.quality<=1);o.add(u,g);function y(n){e.stretch.value=n[6]??.487,e.press.value=n[7]??0,e.flow.value=n[9]??.26,e.seal.value=n[11]??0}ue(o,await r);const q=we(t,e),k=ne(f.renderer.extensions.has("EXT_color_buffer_float")?ae:oe,!1),b={scene:o,shot:()=>Ae(),transmission:{foreground:x,layer:2,incident:e.under,capture:k,depth:!0},dispose:()=>k.dispose(),update(n){e.overhead.value=1-A.smoothstep(n.u,-.03,.19),e.t.value=n.time,e.pass.value=Math.max(0,(n.u-.65)/.35),u.visible=n.u<.65,g.visible=n.u>.195&&n.u<.844,g.scale.y=.031+.969*A.smoothstep(n.u,.376,.636),e.frame.value.set(n.width,n.height);const z=n.camera.aspect>1.82?.181:.028;for(const h of a)h.visible=n.u<.859;if(n.u<.859){const h=q(n.camera);g.visible&&p(h)}b.transmission.active=n.u<.859;for(const h of i)h.visible=n.u<z;for(const h of v)h.count=e.splashCount.value,h.visible=h.count>0}};return{world:b,set:y,u:e}}const Pe=[[-.15,[.57853,11.37,-1.541],[.573,1.075,-1.551],32,10.295,.006,0],[-.064,[.57853,11.37,-1.541],[.573,1.075,-1.551],32,10.295,.011,0],[-.041,[.648,10.874,-1.305],[.573,1.081,-1.442],32.3,9.75,.017,0],[0,[1.176,7.93,.24],[.573,1.174,-.85],35,6.767,.072,0],[.12,[.72,5.83,2.296],[-.157,1.727,.3],37,3.511,.064,-.043],[.21,[.317,4.767,5.016],[-.18,1.765,.917],34,3.861,.084,-.08],[.301,[-.693,2.781,7.361],[-.176,1.381,1.347],34,5.991,.127,-.083],[.38,[-1.398,.864,7.815],[-.21,.615,1.426],37,6.283,.146,-.04],[.451,[-1.187,.311,6.416],[.122,.061,.459],31,4.697,.091,.014],[.52,[-.74,.124,4.52],[.032,.014,.39],37,2.78,.049,.061],[.61,[-.255,.058,3.124],[.02,0,.298],49,1.43,.021,.109],[.7,[.036,.034,2.045],[.1,-.214,-.866],53,1.01,.011,.124],[.776,[.088,.064,1.105],[.135,-.272,-2.104],49,1.391,.01,.089],[.838,[.118,.123,.032],[.161,.106,-3.05],43,2.824,.009,.037],[.91,[.129,.087,-1.694],[.115,.277,-4.87],38,3.964,.014,.006],[.962,[.125,.037,-2.991],[.123,.294,-6.206],35.5,4.316,.008,0],[1,[.12,.01,-3.606],ve,pe,he,0,0]],Se=fe(Pe.map(([f,r,o,m,s,l,e])=>({u:f,eye:r,aim:o,fov:m,focus:s,pupil:l,roll:e,near:.014,far:98,roam:.111*s,bloom:.067,exposure:1.005}))),Oe=async f=>{const r=await Te(f),o=r.world,m=o.update;o.scene.name="The weave";const s=new ce(-.18,2.21,.93);o.anchors={rain:s};const l=X(o,i=>i.u<.423&&i.near(s,1.473,19)?"rain":"yarn"),e=l.pulses(["rain","yarn"],2.718,(i,a)=>{const t=a.kind==="rain"?s:a.point;i.set(t.x,t.z,a.age/2.718,a.weight)});r.u.fiberWaves.value=e.waves.value;const d=new Float32Array(6);return o.scene.userData.yarnAges=i=>{let a=0;for(let t=0;t<6;t++){const c=l.get("yarn",t);c.kind&&i>=c.start&&i<c.start+1.92&&(d[a++]=i-c.start)}return d.fill(-1,a),d},o.shot=i=>{const a=Se(i),t=M(.829,1,i);return a.exposure=1.005-.005*t,a.bloom=.067+.061*t,a.near=.014+(2/P-.014)*t+de(i-1)/P,a.far=98+(28700/P-98)*t,a.roam=(1-t)*(a.roam??0)+t*85/P,a},o.update=i=>{const a=i.u,t=.12+.45*M(.311,.59,a),c=.29*M(.148,.231,a)*M(.342,.261,a);l.time(i),e.update(),r.u.fiberCount.value=e.count.value;const x=l.power("yarn",.139,.476,1.793);let v=0;for(let p=0;p<6;p++){const y=l.get("rain",p);y.weight>.5&&y.age>.072&&y.age<.972&&r.u.splash.value[v++].set(y.age,y.start*4.9%(2*Math.PI))}r.u.splashCount.value=v;const u=l.sum("rain",({age:p})=>.532*M(0,.096,p)*M(1.938,.133,p)*Math.cos(11.71*(p-.119))*Math.exp(-1.67*Math.max(0,p-.119))),g=.14+.537*M(.13,.42,a);s.y=1.511+1.234*g,r.set([0,0,0,0,0,0,g+x*.251,A.clamp(c+u,-.48,.659),0,t+x*.66]),m(i)},o};export{Oe as makeFiber};
