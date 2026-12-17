import{r as ye}from"./Discovery-CBiMkXV2.js";import{t as be,u as xe,v as we,w as ze,s as q,x as $,y as ke,b as E,z as K,A as Ae,c as de,G as Me,R as je,H as Fe,J as Te,K as Se,N as De,a as Q,O as ee,I as ne,X as Ce,D as fe,r as pe,Y as Ee,Z as Ue,W as qe,o as Ge,q as Oe,V as Re,_ as Ie,L as Le,$ as Ve,a0 as Be}from"./worlds-BB8JB546.js";import{g as Pe}from"./geometry-C7WEjjrc.js";import{s as Ne,a as _e,r as Ze}from"./Atlas-t8wJR2cw.js";import{u as We}from"./Binary-CJeZ7UXi.js";import{m as Xe}from"./Fields-B1MeEwm3.js";import"./index-BPYpZsyI.js";import"./transfer-GwCC2Sys.js";import"./Images-CqdEYnQ4.js";class Ye{combined=new be;frustum=new xe;region=new we;bounds=new ze;swell=0;update(r){this.swell=q(.773,1.166,r.u),this.frustum.setFromProjectionMatrix(this.combined.multiplyMatrices(r.camera.projectionMatrix,r.camera.matrixWorldInverse))}range(r,e){const s=this.swell,{min:a,max:t}=this.bounds;if(a.fromArray(r,e+2),t.fromArray(r,e+5),s&&a.z<-9){const n=1+q(9,21,-t.z)*2.1*s,u=1+q(9,21,-a.z)*2.1*s;a.x*=a.x<0?u:n,a.y*=a.y<0?u:n,t.x*=t.x>0?u:n,t.y*=t.y>0?u:n,a.z-=9.5*s*s*Math.max(0,-19.4-a.z),t.z-=9.5*s*s*Math.max(0,-19.4-t.z)}return this.frustum.intersectsBox(this.bounds)}contains(r,e,s,a){const t=this.swell,n=this.region;if(!t||s-a>=-9)n.center.set(r,e,s),n.radius=a;else{const u=q(9,21,-s-a)*2.1*t,m=q(9,21,-s+a)*2.1*t,g=1+(u+m)*.5,d=s+a-9.5*t*t*Math.max(0,-19.4-s-a),l=s-a-9.5*t*t*Math.max(0,-19.4-s+a);n.center.set(r*g,e*g,(d+l)*.5),n.radius=Math.hypot((d-l)*.5,a*(1+m))+Math.sqrt(r*r+e*e)*(m-u)*.5}return this.frustum.intersectsSphere(n)}}function He(p,r){const e=p.instances,s=r.instanceMatrix,a=s.array,t=r.geometry.getAttribute("tint"),n=t.array,u=n.slice(),m=new Int32Array(p.count).fill(-1),g=new Float32Array(p.count);for(let d=0;d<p.count;d++){const l=16*d;g[d]=1.075+2.03*Math.max(Math.hypot(e[l],e[l+2]),e[l+5],Math.hypot(e[l+8],e[l+10]))}return r.frustumCulled=!1,s.setUsage($),t.setUsage($),d=>{let l=0,x=!1;for(let k=0;k<p.count;k++){const M=k*16;if(d.contains(e[M+12],e[M+13],e[M+14],g[k])){if(m[l]!==k){m[l]=k,x=!0;for(let i=0;i<16;i++)a[l*16+i]=e[M+i];for(let i=0;i<4;i++)n[l*4+i]=u[k*4+i]}l++}}x&&(s.needsUpdate=t.needsUpdate=!0),r.count=l}}function Je(p,r){const e=p.geometry,s=e.groups;Array.isArray(p.material)||(p.material=[p.material]),e.addGroup(0,e.index.count,0),p.frustumCulled=!1;const a=[];return t=>{let n=-1,u=0,m=0;for(let g=0;g<=r.length;g+=8)if(g<r.length&&t.range(r,g))n<0&&(n=r[g]),u=r[g+1];else if(n>=0){const d=a[m]??={start:0,count:0,materialIndex:0};d.start=n,d.count=u-n,s[m++]=d,n=-1}s.length=m}}function Ke(p,r,e,s,a){const n=e-1,u=new ke(new Float32Array(s.length*4*5),20);u.setUsage($);const m=new E,g=new E,d=new E,l=new E,x=new E,k=new E,M=new E,i=["motorOrigin","motorAcross","motorNormal","leftFoot","rightFoot"],A=[];function I(o){i.forEach((h,y)=>o.geometry.setAttribute(h,new Ae(u,4,y*4))),A.push(o)}const F=(o,h,y,c)=>{const G=de(y)*n,T=Math.min(n-1,Math.floor(G)),w=(h*e+T)*4;return c.fromArray(o,w).lerp(d.fromArray(o,w+4),G-T),o[w+3]+(G-T)*(o[w+7]-o[w+3])};function P(o,h){const y=F(p,o,h,l);return F(p,o,h+.0045,m),F(p,o,h-.0045,g),M.subVectors(m,g).normalize(),F(r,o,h,g),x.subVectors(l,g).cross(M).normalize(),k.crossVectors(M,x).normalize(),y}const N=new E,_=new E,O=new E,R=new E,Z=new E;function W(o,h){const y=o.dot(Z),c=h.dot(Z);return y*c>0||Math.abs(y-c)<1e-12||(d.lerpVectors(o,h,y/(y-c)),d.dot(R)<=0)?!1:(l.add(d),!0)}function v(o,h,y,c,G,T){const{p:w,start:X}=a[o],L=n*h,V=Math.min(Math.floor(L),n-1),C=X+V*9,j=L-V,S=(.096+.061*T)*c,B=Math.sqrt(Math.max(1e-5,(y+.115*c)**2-S*S));R.copy(k).multiplyScalar(B).addScaledVector(x,G*S).normalize(),Z.crossVectors(R,M),N.fromBufferAttribute(w,C).lerp(d.fromBufferAttribute(w,C+9),j).sub(l);for(let D=C;D<C+8&&(_.fromBufferAttribute(w,D).lerp(d.fromBufferAttribute(w,D+10),j).sub(l),O.fromBufferAttribute(w,D+1).lerp(d.fromBufferAttribute(w,D+10),j).sub(l),!(W(N,_)||W(_,O)));D++)N.copy(O);l.addScaledVector(R,.116*c).addScaledVector(k,.267*c*T)}const f=s.map(([o,h,y,c])=>{const G=.264+.146*c;let T=0;const w=[0];for(let C=0;C<n;C++){const j=(o*e+C)*4;T+=m.fromArray(p,j).distanceTo(g.fromArray(p,j+4)),w.push(T)}const X=Math.ceil(T/(1.181*G)),L=T/X;return{lane:o,start:h,speed:y,seed:c,size:G,stride:L,distances:w,inArc:C=>{const j=de(C,0,T);let S=0,B=n;for(;B>S+1;){const D=S+B>>1;w[D]<j?S=D:B=D}return(S+(j-w[S])/(w[S+1]-w[S]))/n}}}),b=(o,h,y)=>{const c=o*4;h.toArray(u.array,c),u.array[c+3]=y};function z(o,h){let y=0;for(const{lane:c,start:G,speed:T,seed:w,size:X,stride:L,distances:V,inArc:C}of f){const j=K(G+T*(o.time-31.82)+.044*Math.sin(o.loop)),S=q(0,.058,j)*(1-q(.934,1,j));if(S<1e-5)continue;const B=P(c,j);if(!h.contains(l.x,l.y,l.z,2.24))continue;const D=X*S,H=Math.floor(j*n),re=V[H]+(V[H+1]-V[H])*(j*n-H),se=re/L+w,J=y++*5;b(J,l.addScaledVector(k,B*.96),D),b(J+1,x,w),b(J+2,k,K(se));for(let Y=0;Y<2;Y++){const me=Y*2-1,ve=se+Y*.5,ae=K(ve),ie=q(.541,1,ae),ge=re+L*(.2705+ie-ae),ce=C(ge),he=P(c,ce),le=Math.sin(Math.PI*ie);v(c,ce,he,D,me,le),b(J+3+Y,l,le)}}u.needsUpdate=!0;for(const c of A)c.count=y}return{bind:I,advance:z}}const ue=`uniform float seconds,kind,progress,phase,advance;
uniform int pulseCount;
uniform vec4 pulseOrigins[6];
uniform float pulseStrength[6];
// The same wave displaces the skin, the cargo and the light around it.
// Each origin stays attached to the point that was touched.
float activation(vec3 p){
 float total=0.;
 for(int i=0;i<6;i++){
    if(i>=pulseCount)break;
    vec4 source=pulseOrigins[i];
    vec3 delta=(p-source.xyz)*vec3(1.,.63,.93);
    float distanceToFront=length(delta)-source.w*10.5;
    total+=exp(-.14*distanceToFront*distanceToFront)*pulseStrength[i];
 }
 if(total<=1.)return total;
 return 1.+.24*(1.-exp((1.-total)/.24));
}
`,$e=`attribute vec2 patina;
#ifdef PORTER
attribute vec4 motorOrigin,motorAcross,motorNormal,leftFoot,rightFoot;
#elif defined(USE_INSTANCING)
attribute vec4 tint;
#endif
#if defined(CARGO) && !defined(PORTER)
uniform sampler2D paths;
vec4 node(float u,int lane){
   float x=132.*clamp(u,.00001,.99999);
   int i=int(floor(x));
   return mix(texelFetch(paths,ivec2(i,lane),0),texelFetch(paths,ivec2(i+1,lane),0),fract(x));
}
#endif
varying vec3 wp;
varying vec3 normalWorld;
varying vec3 object;
varying vec2 coords;
varying vec3 properties;
varying vec3 rest;
void main(){
  vec3 p=position,n=normal;
  object=p;coords=uv;
  properties=vec3(patina,1.);
  float t=seconds;
  #if defined(CARGO)
   #ifdef PORTER
   float size=motorOrigin.w;
   vec3 a=motorAcross.xyz,b=motorNormal.xyz,d=cross(a,b);
   mat3 basis=mat3(a,b,d);
   float seed=motorAcross.w,tick=6.2831853*motorNormal.w;
   float side=sign(patina.y-.5);
   vec4 foot=side>0.?rightFoot:leftFoot;
   float role=floor(patina.x*8.+.5);
   float leg=role==1.?1.:role==2.?1.-smoothstep(.205,1.028,p.y):0.;
   if(kind>10.5)leg=0.;
   if(kind==10.&&(role==4.||role==6.||role==7.)){
      float roll=seed*15.+(.26+.16*seed)*seconds+.17*sin(.713*seconds+seed*7.8);
      mat2 spin=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
      p.xy=spin*(p.xy-vec2(0.,1.918))+vec2(0.,1.918);
      n.xy=spin*n.xy;
   }
   vec3 root=vec3(.116*side,.104,side*.137);
   vec3 drift=foot.xyz-motorOrigin.xyz-basis*root*size;
   float upper=smoothstep(.243,2.14,p.y);
   p.x*=1.+(.065*cos(seed*13.)+.023*sin(2.71*p.z+.75*t))*upper;
   p.z*=1.+(.143*sin(seed*13.)+.025*sin(4.13*p.y+.61*t))*upper;
   p.z+=.063*sin(2.81*t+seed*7.7)*upper;
   p.x+=(.132*sin(t*1.89+seed*54.)+.022*cos(tick))*upper;
   p.y+=.031*cos(tick*2.)*upper;
   p=motorOrigin.xyz+basis*p*size+drift*leg;
   n=normalize(basis*n);
   properties=vec3(patina,seed);
   #else
   int lane=int(tint.x);
   float offset=fract(tint.x*.619044);
   float speed=(.022+.039*offset);
   float u=fract(tint.y+speed*(seconds+advance)-.0037*tint.w+.015*sin(seconds*.83+tint.y*15.)+.114*sin(phase));
   if(offset<.46)u=1.-u;
   vec4 field=node(u,lane);
   vec3 d=normalize(node(u+.0045,lane).xyz-node(u-.0045,lane).xyz);
   vec3 b=normalize(cross(d,vec3(.3,1.,.005)));
   vec3 a=cross(b,d);
   float alive=smoothstep(.0,.058,u)*(1.-smoothstep(.934,1.,u));
   float sz=(.016+field.a*.69)*tint.z*alive*(1.0-.165*tint.a);
   mat3 axes=mat3(a,b,d);
   float drift=seconds*1.81+9.5*offset;
   vec3 route=cos(drift)*a+sin(drift)*b;
   p=field.xyz+route*(.018+field.a)+axes*(p*vec3(.926,.892,1.57))*sz;
   n=normalize(axes*(n*vec3(1.08,1.12,.636)));
   properties=vec3(.96,offset,tint.w*.5);
   #endif
  #elif defined(USE_INSTANCING)
   p.x+=.143*sin(3.22*p.y+9.*tint.r+seconds*1.41)*p.z;
   vec3 waves=sin(p*vec3(4.11,5.89,3.7)+t*.55+tint.a*31.);
   p*=1.+.063*waves.x*waves.y+.049*waves.z;
   // Variable pinching and lobe size distinguish free and bound vesicles.
   float split=smoothstep(.21,.89,tint.b);
   float waist=exp(-7.*p.z*p.z);
   float pinch=.294*split;
   p.xy*=1.-waist*pinch;
   n.z-=14.*pinch*waist*p.z*dot(n.xy,p.xy);
   p.z*=.925+.381*split;
   n.z/=.925+.381*split;
   p.y*=.894+.188*tint.a;
   p.y+=.13*sin(2.79*p.z+5.*tint.b+t*.32);
   p=(instanceMatrix*vec4(p,1.)).xyz;
   mat3 pose=mat3(instanceMatrix);
   vec3 axis=vec3(dot(pose[0],pose[0]),dot(pose[1],pose[1]),dot(pose[2],pose[2]));
   n=normalize(pose*(n/max(axis,vec3(1.e-8))));
   float turn=5.7*tint.a+t*.752;
   p+=vec3(.102*sin(turn),.132*cos(turn*.5),.093*sin(turn+1.3));
   properties=vec3(.88,tint.r,tint.b);
  #endif
  rest=p;
  if(kind>0.){
    float q=sin(t*.88+p.z*.324+p.x*.21);
    float h=sin(t*.47+p.y*.49+p.z*.56);
    vec3 dp=vec3(h,sin(.441*t+p.x*.36+q),cos(.755*t+p.y*.25));
    p+=dp*(.22+.068*q)+vec3(q*.18,h*.15,-.1*h);
    n.y+=.062*cos(.441*t+p.x*.36+q);
    n.x+=.04*cos(t*.47+p.y*.49+p.z*.56);
  }
  float outward=smoothstep(.773,1.166,progress);
  p.xy*=1.+smoothstep(9.,21.,-p.z)*outward*2.1;
  p.z-=max(0.,-19.4-p.z)*outward*outward*9.5;
  if(pulseCount>0&&kind>0.){
    float q=activation(p);
    p+=q*vec3(.073*sin(p.z),.141+.081*cos(p.x),.118*sin(p.y));
  }
  wp=p;normalWorld=normalize(n);
  gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,Qe=`uniform sampler2D enzyme;
uniform highp sampler3D attenuation;
uniform sampler2D backgroundMap,backgroundZ;
uniform vec2 frameSize;
uniform float through;
varying vec3 wp;
varying vec3 normalWorld;
varying vec3 object;
varying vec2 coords;
varying vec3 properties;
varying vec3 rest;
const vec3 bone=vec3(1.,.811,.51);
const vec3 apricot=vec3(1.,.341,.091);
const vec3 blood=vec3(.536,.068,.029);
const vec3 amber=vec3(1.,.47,.092);
const vec3 porcelain=vec3(.297,.87,1.);
const vec3 aquatic=vec3(.028,.362,.512);
const vec3 night=vec3(.00068,.0026,.0081);
const vec3 lamp=vec3(-5,10,9);
const vec3 reflectedLamp=vec3(9,-6,-9);
float sat(float x){return clamp(x,0.,1.);}
float pow4(float x){x*=x;return x*x;}
float pow8(float x){x=pow4(x);return x*x;}
vec3 volumeUV(vec3 p){return (p-vec3(0.,0.,5.))/72.+.5;}
vec4 sampleLight(vec3 p){
  vec3 uvw=volumeUV(p);
  vec3 v=abs(uvw-.5);
  float weight=1.-smoothstep(.41,.497,max(max(v.x,v.y),v.z));
  return mix(vec4(.31,.26,.88,0.),texture(attenuation,uvw),weight);
}
vec3 phaseShift(float x){
  return .5+.5*cos(6.283185*(vec3(.023,.257,.544)+vec3(1.,1.046,1.13)*x));
}
vec3 scatter(vec3 initial,vec3 ray,float dist){
  vec3 d=-ray;
  float radiance=sat(dot(normalize(vec3(-.57,.62,-.41)),d));
  float light=pow8(radiance);
  float dark=smoothstep(.53,.91,progress);
  vec3 glow=night+aquatic*(.017+.035*sat(d.y+.21));
  glow+=vec3(.112,.045,.021)*(.26+light*1.35)*smoothstep(-.91,.66,d.y-d.x*.42);
  vec2 tex=d.xy*vec2(.26,.092)+vec2(.002*seconds,.11)+cameraPosition.xy*.002;
  vec3 mask=texture2D(enzyme,tex).rgb;
  glow+=apricot*light*smoothstep(.27,.71,mask.b)*.089;
  vec3 src=lamp-cameraPosition;
  vec3 cold=reflectedLamp-cameraPosition;
  float warmLobe=pow4(sat(dot(d,normalize(src))));
  float coldLobe=pow4(sat(dot(d,normalize(cold))));
  // An integral of the visible fraction of each light in the liquid.
  // The rear layers get separate amber and cyan contributions.
  vec3 beam=vec3(0.);
  if(progress>-.28&&progress<.92){
    float extent=min(dist,42.);
    vec3 stride=d*extent/5.;
    vec3 x=cameraPosition+.58*stride;
    for(int j=0;j<5;j++){
       vec4 v=texture(attenuation,volumeUV(x));
       vec3 l=x-lamp,b=x-reflectedLamp;
       float a=v.x/(1.+dot(l,l)*.038),r=v.y/(1.+dot(b,b)*.044);
       beam+=vec3(1.,.478,.139)*a*(.63+1.35*warmLobe)+vec3(.132,.491,.713)*r*(.64+1.18*coldLobe);
       x+=stride;
    }
    beam*=.0157*extent*smoothstep(-.28,-.03,progress);
  }
  glow+=beam;
  glow=mix(glow,vec3(.003,.007,.021)+vec3(.056,.037,.066)*light,dark);
  vec3 weight=exp(-vec3(1.03,1.23,1.13)*max(0.,dist-2.)*(.046+.032*dark));
  return mix(glow,initial,weight);
}
void main(){
 vec3 v=normalize(cameraPosition-wp);
 float d=length(cameraPosition-wp)-max(0.,length(cameraPosition)-51.4);
 vec3 gn=normalize(normalWorld);
 if(dot(gn,v)<0.)gn*=-1.;
 // Follow rest position, with a little secondary fluid slip. The second
 // basis breaks the planar stretch of the sheet's almost vertical folds.
 vec2 coords3=(rest.xy*vec2(.047,.071)+rest.z*vec2(.038,.061));
 vec2 coords4=(rest.zy*vec2(.042,-.129)+rest.x*vec2(.061,.015));
 vec4 dye=texture2D(enzyme,coords3*.269+.017*sin(rest.zy*.8+seconds*.18));
 vec2 fluid=.018*vec2(sin(seconds*.611+rest.y*1.1),cos(seconds*.423+rest.x*1.21));
 vec2 domain=coords3+fluid+.154*dye.ba+vec2(.003*seconds,.001*seconds);
 vec4 body=texture2D(enzyme,domain);
 vec4 channels=texture2D(enzyme,coords4*.46-.092*body.bb+fluid*.36);
 vec4 cells=texture2D(enzyme,coords4*3.61+domain*.66);
 float fold=smoothstep(.091,.619,body.r);
 vec3 tangent=normalize(cross(gn,vec3(.112,1.,.13)));
 vec3 n=normalize(gn+(.174*(cells.b-.5)+.089*(channels.g-.61))*tangent+.048*(body.r-.27)*cross(tangent,gn));
 float joint=0.,shell=0.;
 if(kind==5.||kind==6.){
    // Staggered rows of lobes travel in the same coordinates as the sweep.
    // Fade the relief independently along each axis as the strand recedes.
    vec2 h=vec2(coords.x*7.+coords.y*1.25,coords.y*163.+coords.x*2.)+vec2(.51*properties.y,.174*body.b);
    vec2 fade=1.-smoothstep(vec2(.17),vec2(.71),fwidth(h));
    vec2 wave=cos(6.2831853*h),slope=sin(6.2831853*h);
    float bumps=(.52+.48*wave.x)*(.52+.48*wave.y);
    joint=(bumps-.27)*fade.x*fade.y;
    shell=wave.x*.5*fade.x;
    vec3 dx=dFdx(wp),dy=dFdy(wp);
    vec3 turn=dx*dFdy(coords.y)-dy*dFdx(coords.y);
    vec3 lat=normalize(turn+vec3(1.e-12));
    lat*=sign(dFdx(coords.x)*dFdy(coords.y)-dFdy(coords.x)*dFdx(coords.y));
    vec3 along=cross(gn,lat);
    vec2 relief=slope*fade*(.67+.33*wave.yx);
    n=normalize(n+.352*relief.x*lat+.316*relief.y*along);
 }
 float nEye=sat(dot(n,v)),edge=1.-nEye,rim=pow4(edge);
 vec3 reflected=reflect(-v,n);
 vec3 key=normalize(lamp-wp);
 vec3 kicker=normalize(reflectedLamp-wp);
 vec3 pearl=normalize(vec3(-.6,.57,-.37));
 float grazing=sat(.51+.49*dot(n,key));
 float sky=sat(.49+.51*dot(n,kicker));
 float back=sat(dot(n,pearl)*-.8+.2);
 vec4 field=sampleLight(rest+.23*gn);
 float direct=.08+.92*sqrt(field.x);
 float bounce=.04+.96*sqrt(field.y);
 float shine=pow(sat(dot(reflected,key)),45.)*3.1*direct+pow(sat(dot(reflected,pearl)),94.)*1.3*field.z;
 float foil=pow(sat(dot(reflected,kicker)),65.)*bounce;
 float penumbra=sat(1.-length(wp-lamp)/29.);
 float blue=sat(1.-length(wp-reflectedLamp)/29.);
 float occlusion=properties.x*field.z;
 vec3 radiance=night;
 float w=smoothstep(.52,.97,progress);
 vec3 spect=phaseShift(.26*dye.b+1.3*nEye+.11*channels.b+.09*body.g);
 float density=sat(.29+.51*body.g+.28*channels.b+.37*field.a);
 float transmission=0.,opacity=1.;
 if(kind==0.){
   radiance=mix(vec3(.019,.008,.027),vec3(.081,.014,.001),channels.r);
   radiance*=.22+.88*body.r;
   radiance+=aquatic*channels.r*.136;
 }else if(kind==1.||kind==2.){
   float tissue=smoothstep(.29,.85,properties.y);
   float spectral=sin(1.36*wp.x+.71*wp.y+.63*wp.z+.734*seconds);
   vec3 cells1=mix(vec3(.145,.007,.025),vec3(.72,.154,.032),.21+.34*dye.g+.164*fold+channels.r*.188);
   vec3 cells2=mix(vec3(.007,.016,.052),vec3(.041,.258,.296),.27+.26*dye.g+.132*fold+channels.r*.181);
   vec3 base=mix(cells1,cells2,tissue);
   base*=.37+.37*body.g+.38*channels.b+.33*cells.b;
   float translucency=.52+.32*channels.g+.19*spectral;
   float vein=(body.r*.47+.53*channels.r)*(.51+.41*cells.r);
   vec3 filterTint=mix(apricot,porcelain,tissue);
   float backlit=smoothstep(.15,.86,sat(dot(-v,key)));
   vec3 scatterIn=filterTint*translucency*(.077*back+.78*direct*backlit*(.6+.4*vein));
   radiance=base*(.081+direct*(.76*grazing*grazing+.51*back)+bounce*.57*sky);
   radiance+=scatterIn+filterTint*vein*(.013+.08*edge);
   radiance+=base*(.12+.86*penumbra*penumbra*(.35+grazing))*direct;
   radiance+=blue*blue*porcelain*(sky*.38+.56*foil)*bounce;
   radiance*=mix(.14,1.12,occlusion*occlusion);
   radiance+=bone*shine*.144+porcelain*.063*foil;
   radiance+=spect*(.042+.21*rim)*(.27+.96*edge)*field.z;
   radiance+=filterTint*edge*edge*(.083+.45*direct*penumbra+.23*blue*bounce);
   transmission=sat(.131+.53*(1.-density)+.119*dye.b+.126*vein)*(.27+.73*nEye);
 }else if(kind==3.||kind==8.){
   float pulse=pow8(.5+.5*cos(coords.y*39.+properties.y*3.+seconds*.72));
   float tint=smoothstep(.26,.76,properties.y);
   vec3 dyeColor=mix(vec3(.875,.25,.079),vec3(.071,.46,.62),tint);
   radiance=dyeColor*(.045+.52*grazing*direct+.27*sky*bounce+.17*pulse+.37*rim);
   radiance+=bone*(.041+shine*.41+edge*.094);
   radiance*=field.z*(kind==8.?.76:.97)*(.62+.51*body.b);
 }else if(kind==4.||kind==5.||kind==6.){
   float cool=smoothstep(.034,.82,properties.y);
   vec3 strand=mix(vec3(.865,.396,.046),vec3(.13,.676,.76),cool);
   float pulse=pow8(sat(.5+.5*cos(25.13*coords.y-1.81*seconds+2.9*properties.y)));
   float constriction=.897+.12*sin(coords.y*447.+.47*seconds+properties.y*54.);
   float stripe=.6+.4*sin(coords.y*180.+coords.x*12.56+6.*properties.y);
   float resin=constriction*(.58+.21*stripe+.37*cells.b+.34*joint+.22*shell);
   radiance=strand*(.018+.29*rim+.46*direct*grazing*grazing+.11*shine+.39*foil)*resin;
   radiance+=bone*(.17*shine+pow4(pulse)*.13);
   radiance+=spect*edge*edge*.167;
   radiance+=mix(bone,strand,.55)*(joint+.26)*(.066+.095*direct*edge);
   if(kind==6.)radiance+=mix(bone,porcelain,.36)*(.014+1.27*pulse*pulse*(.67+.33*nEye))*resin;
   if(kind==4.)radiance*=.78;
   radiance*=.46+.61*field.z;
 }else if(kind==10.||kind==11.){
   // The bundled mesh and moving membrane share a deforming material
   // coordinate. The rotating coil has a second, finer grain in its own frame.
   vec3 local=object-vec3(0.,1.918,0.);
   vec2 skin=local.xy*vec2(.206,.187)+local.z*vec2(.129,-.098)+properties.z;
   vec4 marks=texture2D(enzyme,skin+.008*sin(local.yz*4.731+seconds*.33));
   vec4 oil=texture2D(enzyme,skin*3.57+.024*marks.rg);
   float fleck=smoothstep(.371,.82,oil.r);
   vec3 h=normalize(n+tangent*(.074*marks.g-.073*oil.g)+cross(gn,tangent)*.072*(marks.b-.5));
   vec3 r=reflect(-v,h);
   float eye=sat(dot(v,h));
   float fresnel=pow4(1.-eye);
   float band=pow4(sat(1.-abs(.74*r.x+1.07*r.y+.51*r.z-.34)));
   float strip=pow8(sat(1.-abs(.73*r.y-.49*r.z-.41)));
   float upper=pow(sat(dot(r,normalize(vec3(.67,.82,.34)))),54.);
   vec3 reflection=porcelain*band*band*.612+bone*(strip*strip*.543+upper*2.24);
   reflection+=bone*shine+porcelain*.97*foil;
   float role=floor(properties.x*8.+.5);
   float pulse=pow4(.5+.5*cos(seconds*2.46+properties.z*33.+object.y*6.77));
   vec3 opal=mix(porcelain,bone,.13+.393*marks.b+.237*properties.z);
   float side=sat(.44+.562*dot(h,normalize(vec3(-.5,.86,.41))));
   if(kind==11.){
      float interference=1.13*eye+.16*marks.b+.086*oil.g+.13*sin(11.6*local.z+.6*seconds);
      vec3 hue=phaseShift(interference);
      float crack=pow4(sat(1.-8.*abs(marks.r+.049*oil.b-.45)));
      float rimLight=.15+fresnel+edge*.413;
      radiance=opal*(.026+.061*direct*grazing+.13*fleck+.594*rimLight);
      radiance+=reflection*(.636+.337*rimLight)+hue*(.083+.42*edge+.27*crack);
      radiance+=porcelain*(.192*crack+.081*marks.g+.22*fleck);
      radiance*=.41+.74*field.z;
      opacity=sat(.092+.537*edge*edge+.12*marks.g+.15*crack+.17*fleck+
                   .46*shine+.36*foil+.206*strip+.218*band*band);
      transmission=.392*(.41+.59*eye);
   }else{
      vec3 pigment=mix(vec3(.381,.119,.025),vec3(.965,.651,.294),.25+.39*side+.25*marks.g);
      float gloss=.28;
      float innerGlow=.025+.057*pulse;
      if(role<=3.){
        float rib=pow4(.5+.5*sin(6.283185*(coords.x*9.+coords.y*.8)+1.71*marks.g));
        rib*=1.-smoothstep(.021,.071,fwidth(coords.x));
        float seam=pow8(.5+.5*cos(6.283185*coords.y*5.+3.27*oil.b));
        pigment=mix(vec3(.154,.061,.023),vec3(.718,.42,.154),.18+.42*marks.g+.28*side);
        pigment*=.66+.46*oil.b+.22*rib+.13*seam;
        gloss=.53;
        innerGlow=.05+.14*pulse+.18*seam*fleck;
      }else if(role==4.){
        pigment=mix(vec3(.206,.011,.024),vec3(.933,.24,.048),.17+.54*marks.g+.193*pulse);
        pigment*=.46+.37*oil.b+.293*oil.g+.271*fleck;
        gloss=.397;
        innerGlow=.061+.12*pulse;
      }else if(role==5.){
        pigment=mix(aquatic,opal,.61);
        gloss=.88;
        innerGlow=.41;
      }else if(role==6.){
        pigment=mix(amber,bone,.32+.361*oil.b);
        innerGlow=.38+pulse*.873;
        gloss=.64;
      }else if(role==7.){
        pigment=mix(vec3(.038,.142,.154),vec3(.192,.672,.82),.19+.42*marks.b);
        innerGlow=.137+.31*pulse;
        gloss=.61;
      }
      float light=.031+.773*side*side+.54*grazing*grazing*direct+.214*sky*bounce;
      radiance=pigment*(innerGlow+light*(.72+.48*oil.b));
      radiance+=gloss*reflection+fresnel*(opal*.46+spect*.11)+bone*edge*.046;
      if(role==4.)radiance+=pow4(1.-eye)*apricot*(.239+.14*pulse);
      if(role==1.){
         float contact=1.-smoothstep(-.01,.094,object.y);
         radiance*=.326+.674*smoothstep(-.019,.148,object.y);
         radiance+=porcelain*(.074*edge+.132*contact*pulse);
      }
      radiance*=.43+.68*field.z;
   }
 }else if(kind==7.){
   vec3 p=mix(mix(blood,amber,.21+.68*properties.z),mix(aquatic,porcelain,.24*properties.z),smoothstep(.49,.78,properties.y));
   vec2 sampleAt=object.zy*.217+object.x*.131+vec2(.17*properties.z,.32*properties.y);
   vec4 granules=texture2D(enzyme,sampleAt+.008*sin(.89*seconds+object.zy*3.06));
   vec2 organ=object.xy*.65+object.z*.43;
   float ring=pow4(.5+.5*sin(10.*length(organ)+1.6*channels.r+.51*seconds));
   float spike=pow4(.51+.49*sin(.93*seconds+wp.x*1.44+.62*wp.z));
   float internal=pow4(sat(dot(v,normalize(object+vec3(.06,-.12,.21)))));
   radiance=p*(.021+.105*body.g+.062*grazing+.194*rim+.21*spike);
   radiance+=p*(.274+.156*dye.b+.188*ring)*internal;
   radiance+=pow8(sat(dot(v,-key)))*.184*p+bone*(.043*ring+.058)*edge;
   radiance*=.68+.31*granules.b+.39*granules.g;
   radiance+=mix(p,bone,.5)*granules.r*(.19+.36*edge)*(.21+.79*pow4(nEye));
   radiance+=bone*shine*.68+porcelain*(.52*foil+.117*edge)+spect*rim*.29;
   radiance*=.23+.83*field.z;
 }else{
   vec3 cargo=mix(vec3(1.,.45,.11),vec3(.23,.735,.916),smoothstep(.44,.62,properties.y));
   float pulse=.86+.14*cos(seconds*2.813+properties.y*46.);
   vec4 specks=texture2D(enzyme,object.xy*.275+object.zy*vec2(.128,.136)+vec2(.084*seconds,properties.y));
   float centre=pow8(nEye)*(.31+.68*specks.b);
   float fringe=pow4(sat(1.-abs(nEye-.41)*2.46));
   float flare=.4+.7*pow8(.5+.5*cos(seconds*3.1+properties.y*21.7+properties.z*2.14));
   radiance=cargo*pulse*(.093+.407*grazing+.314*specks.r+1.14*rim+.468*fringe+.31*centre);
   radiance+=bone*(shine*.68+.243*fringe+.84*centre*flare)+porcelain*(.431*foil+.141*edge);
   radiance*=1.21-.674*properties.z;
 }
 if(pulseCount>0){
   // Translucent lamellae pick up a much softer reflection of the signal.
   float wave=activation(wp);
   float cable=float(kind>=4.&&kind<=6.);
   float vesicle=float(kind==7.||kind>9.);
   vec3 emitted=mix(porcelain,bone,vesicle);
   radiance+=emitted*wave*(.168+cable*(1.58+rim)+vesicle*(.791+.53*rim)+.35*rim);
   radiance*=1.+1.82*wave;
 }
 radiance*=.61+.29*sat(wp.y*.12+.5)+.47*penumbra;
 radiance*=1.-w*.86;
 vec3 color=scatter(radiance,v,d);
 if(through>.001&&transmission>.001){
   vec2 uv=gl_FragCoord.xy/frameSize;
   vec2 slope=(viewMatrix*vec4(n,0.)).xy;
   vec2 bend=slope*vec2(frameSize.y/frameSize.x,1.)*(.004+.029*density)*(.991-.54*nEye);
   if(kind==11.)bend*=.37;
   vec2 ray=uv+bend;
   float behind=texture2D(backgroundZ,ray).r;
   float visible=step(gl_FragCoord.z+.000002,behind);
   float outside=1.-smoothstep(.45,.50,max(abs(ray.x-.5),abs(ray.y-.5)));
   vec3 back=texture2D(backgroundMap,ray).rgb;
   vec3 absorb=mix(vec3(.913,.566,.31),vec3(.351,.762,.861),properties.y);
   vec3 passed=back*mix(vec3(1.),absorb,density*.89)+color*.43;
   if(kind==11.)passed=color*.81+back*vec3(.667,.769,.816);
   color=mix(color,passed,transmission*visible*outside*through);
 }
 gl_FragColor=vec4(color,opacity);
}
`,te=ue+`
`+$e,oe=ue+`
`+Qe;function en(p,r,e){const t=p.filter(v=>v.name==="sinew"||v.name==="neon"),n=t.reduce((v,f)=>v+f.geometry.getAttribute("position").count/9/133,0);if(!Number.isInteger(n))throw Error("Unexpected transport section dimensions");const u=new Float32Array(133*n*4);let m=0;for(const v of t){const f=v.geometry.getAttribute("position");for(let b=0;b<f.count;b+=9){let z=0,o=0,h=0;for(let c=b;c<b+9-1;c++)z+=f.getX(c),o+=f.getY(c),h+=f.getZ(c);z/=8,o/=8,h/=8;let y=0;for(let c=b;c<b+9-1;c++)y+=Math.hypot(f.getX(c)-z,f.getY(c)-o,f.getZ(c)-h);y/=8,u.set([z,o,h,y],m),m+=4}}const g=new Me(u,133,n,je,Fe);g.needsUpdate=!0;const d=pe(2124),l=e<2?n*5:n*9,x=new Te(1,e<2?9:14,e<2?6:9);x.setAttribute("patina",new Se(new Uint8Array(x.attributes.position.count*2),2,!0));const k=new Float32Array(l*4);let M=d();for(let v=0;v<l;v++){const f=v%3,b=Math.floor(v/3)%n;f||(M=d()),k.set([b,M,.75+d()*.55,f],v*4)}x.setAttribute("tint",new De(k,4));const i=new Q({uniforms:{...r,paths:{value:g},kind:{value:9}},defines:{CARGO:1},vertexShader:te,fragmentShader:oe,side:ee}),A=new ne(x,i,l);A.name="Carriers",A.frustumCulled=!1,A.renderOrder=1;const I=new Ce;I.add(A);const F=[14,12,18,7,15,12,10,11],P=new Float32Array(u.length);let N=t[0].name==="neon"?0:t[0].geometry.getAttribute("position").count/1197,_=t[0].name==="sinew"?0:t[0].geometry.getAttribute("position").count/1197;if(F.reduce((v,f)=>v+f)!==n)throw Error("Unexpected number of transport strands");for(const v of F){const f=Array.from({length:v},(b,z)=>z%5===0?N++:_++);for(let b=0;b<133;b++){let z=0,o=0,h=0;for(const y of f){const c=(y*133+b)*4;z+=u[c],o+=u[c+1],h+=u[c+2]}for(const y of f)P.set([z/v,o/v,h/v,1],(y*133+b)*4)}}const O=[[43,41/132,.018,.72],[54,50/132,.021,.84],[71,60.6/132,.016,.57],[70,89/132,.022,.681],[19,38/132,.019,.721],[44,56/132,.015,.423]],R=pe(57431);for(let v=0;v<(e<2?11:26);v++){const f=(v*37+2)%n;let b=R(),z=.011+.014*R();f===76&&(z=.0087,b=.508837-z*(51.5-31.82)),f===75&&(z=.0095,b=.528995-z*(55.7-31.82)),O.push([f,b,z,R()])}const Z=t.flatMap(v=>{const f=v.geometry.getAttribute("position");return Array.from({length:f.count/1197},(b,z)=>({p:f,start:z*133*9}))}),W=Ke(u,P,133,O,Z);for(const v of["porter","sac"]){const f=v==="sac",b=p.find(h=>h.name===v).geometry,z=new Q({uniforms:{...r,kind:{value:f?11:10}},defines:{CARGO:1,PORTER:1},vertexShader:te,fragmentShader:oe,side:f?ee:fe,transparent:f,depthWrite:!f}),o=new ne(b,z,O.length);o.name=f?"Carrier membrane":"Transport motors",o.frustumCulled=!1,o.userData.routes=O,W.bind(o),o.renderOrder=f?6:1,I.add(o)}return{group:I,update:W.advance}}async function nn(p){const r=await We(p.asset("cell/attenuation.wnz")),e=new DataView(r).getUint32(0,!0);if(e*e*e*4+4!==r.byteLength)throw Error("Damaged lamp data");const s=new Ie(new Uint8Array(r,4),e,e,e);return s.minFilter=s.magFilter=Le,s.needsUpdate=!0,s}function tn(p,r){const e=p.renderer,s=e.extensions.has("EXT_color_buffer_float")?Ee:Ue,a=new qe(1,1,{type:s,depthBuffer:!0});a.depthTexture=new Ge(1,1,Oe);const t={backgroundMap:{value:null},backgroundZ:{value:null},frameSize:{value:new Re},through:{value:0}},n=[];return{uniforms:t,sheets:n,project:m=>{const g=q(-.217,-.08,m.u)*(1-q(.61,.739,m.u));if(t.frameSize.value.set(m.width,m.height),t.through.value=0,t.backgroundMap.value=t.backgroundZ.value=null,m.quality===0||g===0)return;const d=[0,.3,.42,.5,.625,.75][m.quality];a.setSize(Math.max(1,Math.round(m.width*d)),Math.max(1,Math.round(m.height*d)));const l=e.getRenderTarget();try{for(const x of n)x.visible=!1;e.setRenderTarget(a),e.clear(),e.render(r,m.camera)}finally{e.setRenderTarget(l);for(const x of n)x.visible=!0}t.through.value=g,t.backgroundMap.value=a.texture,t.backgroundZ.value=a.depthTexture},dispose:()=>a.dispose()}}const U=(p,r,e,s,a,t,n,u,m,g=0,d=.132)=>({u:p,eye:r,aim:e,fov:s,near:a,far:t,focus:n,pupil:u,roam:m,roll:g,bloom:d}),on=Be([U(-.045,[.37,-.2,65],[-.55,1,-17],53,.121,3100,29.28,.144,2.88,0,.085),U(0,[0,0,48],[0,1.968,-27.84],54,.096,2976,29.28,.144,2.88,0,.085),U(.061,[-.91,.56,38.1],[-3.1,1.681,-11],54,.073,204,17,.13,2.36,.026),U(.136,[-2.42,1.06,29.45],[-3.56,1.584,13],53,.066,136,11.7,.11,2.31,.071),U(.263,[-3.23,1.928,20.97],[-.926,1.84,5.1],48,.058,123,9.8,.118,1.88,.123),U(.41,[-1.31,2.35,10.62],[3,.31,-7.8],52,.044,112,11.75,.14,1.72,.009),U(.549,[2.49,.72,-1.34],[1.52,-2.01,-16.7],51,.051,118,11.95,.105,1.79,-.112),U(.68,[1.12,-.82,-9.27],[-1.74,.41,-22],48,.023,114,8.67,.098,1.325,-.078),U(.788,[-.59,-.41,-14.42],[.19,.14,-23.28],45,.018,112,7.16,.062,.84,-.039),U(.91,[-.48,.21,-18.294],[.23,-.26,-24.74],47,.021,115,4.92,.031,.71,-.011),U(1,[0,0,-20.61],[0,.089,-25],51,.012,106,3.11,.018,.47,0,.128),U(1.045,[.205,-.109,-21.42],[-.12,.12,-24.91],52,.011,104,2.8,.014,.359)]),rn={envelope:0,velvet:1,lamella:2,edge:3,fibers:4,sinew:5,neon:6,vesicle:7,globule:7,nearBody:7,vessels:8},vn=async p=>{const r=new Ve,e=tn(p,r),s=new Ye,a=[],t=p.asset(p.quality<2?"cell/lamina-lite.wnz":"cell/lamina.wnz"),[n,u,m]=await Promise.all([Pe(t,"cell"),Ne(p,"cell/enzyme.png"),nn(p)]),g=n.map(i=>({..._e(i),boxes:"boxes"in i?i.boxes:void 0})),d=ye(()=>"transport"),l=d.fronts("transport",.08,1.18,2.86),x={...l.uniforms,advance:{value:0},...e.uniforms,attenuation:{value:m},enzyme:{value:u},seconds:{value:0},phase:{value:0},progress:{value:0}};for(const i of g){if(i.name==="porter"||i.name==="sac")continue;const A=rn[i.name],I=new Q({vertexShader:te,fragmentShader:oe,side:A===0?ee:fe,uniforms:{...x,kind:{value:A}}}),F=Ze(i,I);A===0&&(F.renderOrder=9),i.boxes&&a.push(Je(F,i.boxes)),A===7&&F instanceof ne&&a.push(He(i,F)),(A===1||A===2||A===3||A===8)&&e.sheets.push(F),r.add(F)}const k=Xe({count:48177,origin:[0,0,3],box:[50,50,54],size:.0265,drift:.42,fog:37,glow:1.9,colors:[[1,.576,.241],[1,.826,.618]]}),M=en(g,x,p.quality);return r.add(k.cloud,M.group),{scene:r,shot:on,tap:d.tap,dispose:e.dispose,update(i){d.time(i),l.update(),x.advance.value=1.21*d.power("transport",.76,.79,3.86),x.seconds.value=i.time,x.progress.value=i.u,x.phase.value=i.loop,k.cloud.material.uniforms.power.value=1.9*(1-q(.81,1.161,i.u)),k.update(i.time,i.height,i.quality),s.update(i);for(const A of a)A(s);M.update(x.advance.value?{...i,time:i.time+x.advance.value}:i,s),e.project(i)}}};export{vn as makeCell};
