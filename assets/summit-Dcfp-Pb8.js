import{b as q,s as I,f as ft,a0 as pt,X as Q,ar as Ye,a as G,D as ae,K as H,B as oe,F as Z,a8 as xe,r as ie,t as we,u as mt,w as Re,v as Ut,M as se,g as Bt,aa as ve,$ as dt,a1 as pe,V as ee,a9 as Ne,ak as Ve,Y as Ie,Z as Ue,ay as Et,aB as Wt,aw as Ot,_ as Gt,a4 as Ht,L as Xt,ad as $t,a5 as ht,O as Yt,G as Zt,R as Qt,H as Kt,av as Jt,J as Ze,h as vt,N as ut,Q as gt,aC as en,ab as yt,P as Be,E as Qe}from"./worlds-BB8JB546.js";import{d as tn}from"./Discovery-CBiMkXV2.js";import{o as nn,r as Me,i as an}from"./Fields-BM7XJaGS.js";import{h as on,v as sn,b as rn}from"./Treeline-C1DI-zp8.js";import{s as xt}from"./camera-PBMCmnsy.js";import{b as De,r as Fe,s as Ke}from"./Atlas-t8wJR2cw.js";import{u as wt}from"./Binary-CJeZ7UXi.js";import{a as bt}from"./transfer-GwCC2Sys.js";import{s as ln}from"./Scan-CxGd3nLb.js";import{d as cn}from"./Fields-B1MeEwm3.js";import{c as fn}from"./valley-Bmxx1rOc.js";import{i as pn}from"./Images-CqdEYnQ4.js";import"./index-BPYpZsyI.js";import"./geometry-C7WEjjrc.js";const kt=new q(515,-218,1098),zt=(t,e,n)=>new q(n,e,-t).add(kt),mn=[[.081,294,-794,519,.632,.613,58,-.026],[.13,268,-737,476,.712,.61,57,-.021],[.161,175,-623,433,.795,.543,56,-.014],[.192,55,-421,356,.722,.543,56,-.012],[.229,-39,-227,254,.596,.561,55,-.036],[.265,-46,-107,158,.491,.502,55,-.053],[.305,-22.4,-36,65,.452,.431,55,-.059],[.319,-8.6,-10.47,23.7,.475,.367,53,-.056],[.342,-4.33,-4.58,9.94,.502,.301,52,-.047],[.378,-1.94,-2.49,4.03,.486,.262,51,-.036],[.46,-.978,-1.337,2.385,.48,.173,50,-.021],[.535,-.563,-.982,1.756,.407,.121,49,.01],[.61,-.341,-.633,1.313,.469,.109,49,.018],[.67,-.169,-.383,1.019,.473,.119,47,.011],[.734,-.047,-.159,.747,.501,.052,45,-.002],[.787,.018,-.019,.565,.582,-.102,42,-.018],[.841,.115,.138,.465,.56,-.408,43,-.029],[.866,.171,.213,.421,.513,-.496,44,-.036],[.888,.279,.339,.426,.51,-.406,47,-.042],[.922,.682,.704,.573,.684,-.124,54,-.04],[.951,1.95,1.55,.866,.816,-.067,55,-.035],[.974,8.93,3.68,1.96,.955,-.05,55,-.032],[1.01,84,9.67,3.41,1.079,-.068,56,.021],[1.04,191,-1.3,2.88,1.164,-.104,57,.043],[1.075,372,-39,-7,1.246,-.131,57,.054],[1.112,642,-104,-41,1.33,-.16,56,.045],[1.182,730,-158,-84,1.473,-.227,54,.015]],dn=pt(mn.map(([t,e,n,s,a,r,o,i])=>{const m=zt(e,n,s).toArray(),d=[-Math.cos(a)*Math.cos(r),Math.sin(r),-Math.sin(a)*Math.cos(r)],c=I(.574,.756,t),v=Math.max(.14,Math.hypot(s-ft(.269,.122,c),(e-.32)*.72,(n+.397-.296*c)*.71));return{u:t,eye:m,aim:d,fov:o,roll:i,near:Math.min(.591,.054*v),far:89e3,focus:v,roam:v*.043,pupil:.0097*I(.383,.551,t)*I(.957,.817,t)}}));function hn(t,e){const n=I(.082,.182,t)*I(1.168,1.054,t);if(!n)return e;const s=dn(t),a=new q(...e.eye),r=new q(...e.aim).sub(a).normalize().lerp(new q(...s.aim),n).normalize();a.lerp(new q(...s.eye),n),e.eye=a.toArray(),e.aim=a.add(r).toArray();for(const o of["focus","pupil","near","roam","fov","roll"])e[o]=ft(e[o]??0,s[o]??0,n);return e}const ge=`precision highp sampler3D;
uniform sampler3D weather;
uniform float seconds,clockSun,squall,comet;
uniform vec3 sunbeam,keyLight,skyLight,mistLight,moon;
float sat(float a){return clamp(a,0.,1.);}
float dice(vec2 v){
 vec3 p=fract(v.xyx*vec3(.1031,.103,.0973));
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float sq(float x){return x*x;}
float g(float x){return exp(-x*x);}
vec2 turbulence(vec3 q){return textureLod(weather,q,0.).xy;}
float day(){return smoothstep(.04,.94,clockSun);}
float dawn(){return g((clockSun-.56)*3.65);}
float dark(){return 1.-smoothstep(.09,.48,clockSun);}
float phase(float m){return pow(sat(dot(moon,normalize(vec3(m,.24,1.)))),3.);}
vec3 scatter(vec3 dir){
 float ca=sat(.5+.5*dot(dir,sunbeam));
 float y=max(-.28,dir.y);
 vec3 glow=mix(vec3(.008,.023,.067),vec3(.062,.182,.384),day());
 vec3 amber=vec3(1.,.402,.164)*dawn()*(.025+.42*pow(ca,4.));
 vec3 luminance=mix(mistLight,glow, .94*smoothstep(-.047,.492,y));
 vec3 hot=keyLight*(.004+.18*pow(ca,14.)+.31*pow(ca,64.));
 return mix(luminance+.5*amber+hot,mistLight*1.36,squall*.88);
}
vec3 haze(vec3 color,vec3 p){
 vec3 v=p-cameraPosition;
 float d=length(v);
 float bottom=exp(min(2.4,-.00076*(p.y+cameraPosition.y+530.)));
 float measure=d*(.0000084+.000016*bottom+.00071*squall)*(1.+1.19*dark());
 measure+=.166*smoothstep(3400.,11030.,d);
 vec3 attenuation=exp(-vec3(.94,1.17,1.56)*measure);
 vec3 tint=scatter(v/max(.001,d))*(.823-.197*dark());
 return mix(tint,color,attenuation);
}
vec3 incident(vec3 n,float ao,float ds,float dl){
 float lit=mix(dl,ds,smoothstep(.58,.93,clockSun));
 float ambient=(.15+.82*sat(.41+.619*n.y))*ao;
 vec3 sun=keyLight*lit*sat(dot(n,sunbeam));
 vec3 twilight=vec3(.125,.224,.38)*sat(dot(n,moon))*(.42+.58*ds)*dark();
 vec3 bounce=(.09+sat(-n.y)*.67)*mix(vec3(.024,.055,.11),vec3(.161,.183,.207),day());
 bounce+=vec3(.239,.128,.048)*dawn()*sat(-n.y);
 return (sun+twilight)*mix(.21,1.,ao)+ao*bounce+skyLight*ambient;
}

`,vn=`varying vec3 local,point,face;
varying vec2 st;
uniform float seconds,squall,kind;
uniform vec2 whiteout;
void main(){
 local=position;st=uv;
 if(kind<3.||kind==4.||kind==15.){
    float open=4.*st.x*(1.-st.x)*smoothstep(.077,.298,local.y)*smoothstep(.038,.214,abs(length((local.xy-vec2(0.,.68))/vec2(.845,.602))-1.));
    float snap=.0032+.014*squall+.0061*whiteout.x;
    local.x+=open*sin(local.y*7.+seconds*2.37+local.z*31.)*snap;
    local.x+=open*snap*.281*sin(seconds*11.7+local.z*53.-local.x*8.);
    local.z+=open*sin(local.y*27.+seconds*2.81+local.x*8.)*.43*snap;
 }
 point=(modelMatrix*vec4(local,1.)).xyz;
 face=mat3(modelMatrix)*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
}
`,un=`uniform sampler2D scar,stoneDepth,stoneSurface,iceDepth,iceSurface;
vec3 peakWeights(vec3 n){
 vec3 w=n*n;w*=w;
 return w/max(.001,dot(w,vec3(1.)));
}
vec3 planes(sampler2D map,vec3 p,vec3 w,vec3 dx,vec3 dy){
 return textureGrad(map,p.zy,dx.zy,dy.zy).rgb*w.x+textureGrad(map,p.xz,dx.xz,dy.xz).rgb*w.y+textureGrad(map,p.xy,dx.xy,dy.xy).rgb*w.z;
}
// Trace through the scanned crust, measured relative to its mean height.
// Two successive intersections bracket the point where the ray enters ice.
vec2 reliefUV(vec2 uv,vec3 v,float eye,vec2 footprint,out float height){
 float lod=clamp(log2(max(1.,2048.*max(footprint.x,footprint.y))),0.,8.);
 float amount=(1.-smoothstep(4.,13.,eye))*(1.-smoothstep(3.6,6.,lod));
 height=textureLod(iceDepth,uv,lod).r;
 #ifdef FINE_FIRN
 if(amount>.014){
   vec2 travel=vec2(v.x,-v.z)*(.032*amount/max(.155,abs(v.y)));
   vec2 at=uv+.336*travel;
   const float stepH=.048;
   float h=.895;
   float previous=.16;
   for(int i=0;i<18;i++){
      float d=h-textureLod(iceDepth,at,lod).r;
      if(d<=0.){
        float mixBack=stepH*clamp(-d/max(.00001,previous-d),0.,1.);
        at+=travel*mixBack;h+=mixBack;
        break;
      }
      previous=d;
      at-=travel*stepH;h-=stepH;
   }
   height=h;return at;
 }
 #endif
 return uv;
}
float crustShadow(vec2 uv,float h,vec3 l,float eye,vec2 footprint){
 #ifdef FINE_FIRN
 if(eye<12.&&l.y>.01){
    float lod=clamp(log2(max(1.,2048.*max(footprint.x,footprint.y))),0.,7.);
    vec2 travel=vec2(l.x,-l.z)*(.032/max(.121,l.y));
    float occ=0.;
    for(int i=1;i<=6;i++){
      float t=float(i)*.051;
      float excess=textureLod(iceDepth,uv+t*travel,lod).r-(h+t);
      occ=max(occ,excess/(.026+.213*t));
    }
    return 1.-.82*u01(occ)*(1.-smoothstep(5.,12.,eye));
 }
 #endif
 return 1.;
}
// Granite and firn are separate BRDFs. Blue light is partially scattered
// through snow, while crevices in the rock retain near-black interiors.
vec3 saddle(vec3 n,vec3 v,vec3 l,float r2,float power){
 vec3 p=local;
 float eye=distance(cameraPosition,point),range=length(p.xz);
 vec3 w=peakWeights(n);
 vec2 ground=vec2(p.x,-p.z);
 vec3 bend=turbulence(p*vec3(.00561,.0032,.00717)).xyx;
 vec2 detail=vec2(.81*ground.x-.59*ground.y,.59*ground.x+.81*ground.y)*2.917;
 vec2 uv=ground*.572+vec2(.17,.36),dx=dFdx(uv),dy=dFdy(uv);
 vec2 footprint=vec2(length(dx),length(dy));
 float h;
 vec2 at=reliefUV(uv,v,eye,footprint,h);
 vec3 slow=turbulence(vec3(.073*p.x,.076*p.z,.008*p.y)).xyx;
 vec2 erosion=turbulence(p*vec3(.011,.018,.013));
 vec2 arm=textureGrad(iceSurface,at,dx,dy).rg;
 vec2 grit=textureGrad(grain,at,dx,dy).rg-vec2(.576,.577);
 vec2 powder=texture2D(grain,detail).rg-vec2(.576,.577);
 vec2 grainMix=grit*1.65+powder*.673;
 float upper=smoothstep(.14,.91,n.y);
 vec3 ns=normalize(n+vec3(grainMix.x,0.,-grainMix.y)*mix(.63,.966,upper));
 float primary=textureGrad(firn,at,dx,dy).r;
 float fleck=texture2D(firn,detail).r;
 float powderAO=clamp(.902+(arm.r-.549)*3.96,.297,1.068);
 float white=clamp(.899+.745*(primary-.645)+.371*(fleck-.642)+.35*(h-.542),.461,1.05);
 float pack=clamp(.937+(slow.x-.5)*.326+.077*erosion.y,.747,1.04);
 vec3 albedo=vec3(.81,.89,.984)*white*pack;
 float rough=clamp(.411+2.28*(arm.g-.802)+.082*powder.x,.242,.646);
 float micro=crustShadow(at,h,moonRay,eye,footprint);
 float cut=dot(ns,moonRay);
 float other=dot(ns,l);
 float vis=sightLine.w*micro;
 float ao=sightLine.x,openSky=sightLine.y;
 float horizon=smoothstep(-.21,.961,n.y);
 float blue=.058*openSky+.019*roomSky.w+.008*ao*horizon;
 vec3 sky=snowLight*blue+skyLight*openSky*.087;
 // Grazing light produces a soft edge of subsurface return beside hard packed ice.
 vec3 cold=sky+snowLight*vis*(.521*u01(cut)+.043*u01(.56+.44*cut));
 float lit=sightLine.z*nearLamp(r2);
 vec3 warm=lampFlux(power)*(mix(roomHeat.a,lit*u01(other),.81)+.146*lit*u01(.49+other));
 vec3 bounced=roomHeat.rgb*wickFlux(power)*1.727+roomSky.rgb*.279;
 vec3 ice=(cold+1.865*warm+bounced)*albedo*mix(.183,1.,ao*ao)*powderAO;
 if(range<14.62){
   // Retain the grain under direct firelight, with a softer return
   // from the snowpack beneath the faceted surface.
   vec3 fireNormal=normalize(mix(n,ns,.73));
   vec3 warmth=fireLight(p,fireNormal,v,albedo,vec3(.033),rough);
   vec4 flux=fireField(p);
   vec3 softLight=fireTint*(.089*flux.w)*albedo;
   ice+=(.853*warmth+softLight)*mix(.164,1.,ao)*powderAO;
   vec2 ash=vec2(p.x+.71,p.z-2.24);
   ice*=1.-.867*(1.-smoothstep(.249,.432,length(ash)+.024*grit.x));
 }
 // Multiple scattering fills the shadows with a lower frequency version
 // of the sky; shallow glitter remains dependent on the lamp and lens.
 ice+=vec3(.485,.711,1.)*(.006+.029*openSky)*ao*(.23+.77*upper)*white;
 float area=.053/max(.102,sqrt(r2));
 vec3 lampSpark=lampFlux(power)*lit*microfacet(ns,l,v,vec3(.026),rough,area);
 vec3 skySpark=snowLight*.61*vis*microfacet(ns,moonRay,v,vec3(.026),rough,.057);
 float skyScatter=pow(1.-u01(dot(ns,v)),4.)*openSky;
 ice+=(lampSpark+skySpark)*powderAO+snowLight*skyScatter*.042;
 vec2 crystal=ground*487.;
 float frequency=length(fwidth(crystal));
 float glitter=grainHash(floor(crystal));
 vec3 glintNormal=normalize(ns+vec3(powder.x,0.,powder.y)*3.23);
 vec3 sparkle=snowLight*vis*spotLight(glintNormal,v,moonRay,.136)+1.36*lampFlux(power)*lit*spotLight(glintNormal,v,l,.115);
 ice+=sparkle*smoothstep(.763,.989,glitter)*(1.-smoothstep(1.35,5.32,frequency))*1.81;
 float strata=turbulence(p*vec3(1.163,3.844,.746)).x;
 float lip=smoothstep(8.,32.,range);
 float rockShadow=.136*(slow.x-.57)+.178*(bend.y-.43);
 float frost=smoothstep(.449-.133*lip,.845-.177*lip,n.y+.27*(erosion.y-.49)+.41*(strata-.5)+lip*rockShadow);
 float bare=kind==9.?1.:kind==8.?0.:smoothstep(5.03,14.27,range);
 float snow=kind==9.?smoothstep(.581,.881,n.y+(strata-.51)*.641+.38*(h-.56)):mix(1.,frost,bare);
 if(kind==8.)return ice;
 vec3 uvw=p*vec3(.543,.682,.568),split=vec3(p.x,.198*p.x+p.y,p.z)*1.572;
 // Do not interpolate projections. That stretches the scan into
 // concentric streaks on the face just below the camp.
 float shift=smoothstep(3.59,9.37,range);
 // Gradients need both sides of the snow line. Compute them before
 // pixels in the same 2 x 2 group branch into snow and bare rock.
 // Two differently oriented, deformed geological scales in world space.
 // The mineral bands and their normals follow the same fault plane.
 vec3 bias=vec3(p.x+.188*p.y-.422*p.z,p.y-.327*p.x+.431*p.z,p.z-.331*p.x);
 vec2 warp=turbulence(bias*vec3(.0091,.00317,.011));
 vec2 spine=turbulence(bias*vec3(.0441,.00512,.029)+warp.x*.11);
 vec3 a=bias*vec3(.0241,.0147,.0171)+vec3(warp.xy,spine.x)*.527;
 vec3 b=(p+vec3(-.266*p.z,-.117*p.x+.146*p.z,.111*p.x))*.112;
 b+=vec3(.831*warp.x,.632*spine.y,.72*warp.y);
 vec3 Ux=dFdx(uvw),Uy=dFdy(uvw),Sx=dFdx(split),Sy=dFdy(split);
 vec3 Ax=dFdx(a),Ay=dFdy(a),Bx=dFdx(b),By=dFdy(b);
 if(snow>.998)return ice;
 vec3 slab=planes(granite,uvw,w,Ux,Uy),cracks=planes(granite,split,w,Sx,Sy);
 vec2 basalt=planes(stoneSurface,uvw,w,Ux,Uy).xy;
 float depth=planes(stoneDepth,uvw,w,Ux,Uy).r;
 vec3 tint=pow(max(vec3(.03),slab),vec3(2.18))*vec3(.264,.424,.671);
 tint*=.276+1.21*cracks+.384*(strata-.44);
 float joint=clamp(.746+1.33*(depth-.413)+1.736*(basalt.x-.916),.128,1.);
 vec2 x=textureGrad(scar,uvw.zy,Ux.zy,Uy.zy).rg-.5,y=textureGrad(scar,uvw.xz,Ux.xz,Uy.xz).rg-.5,z=textureGrad(scar,uvw.xy,Ux.xy,Uy.xy).rg-.5;
 vec3 slopes=w.x*vec3(0.,x.y,x.x)+w.y*vec3(y.x,0.,y.y)+w.z*vec3(z,0.);
 vec3 nr=normalize(n+2.14*slopes);
 vec3 rock=tint*(sky+snowLight*.466*sightLine.w*u01(dot(nr,moonRay))+bounced+softDiffuse(nr,l,r2,power))*shortAO();
 float rgh=clamp(.527+(basalt.g-.79)*3.34,.286,.77);
 rock+=snowLight*sightLine.w*microfacet(nr,moonRay,v,vec3(.048),rgh,.08)*.46;
 rock+=lampFlux(power)*lit*microfacet(nr,l,v,vec3(.051),rgh,area);
 rock+=.073*sky*pow5r(1.-u01(dot(nr,v)));
 // Light scattered from the sky and the opposing col reaches far
 // beyond the falloff of the lamp. Distinguish the cut rock ribs.
 vec3 scatterFromIce=snowLight*(.024+.049*openSky+.081*u01(dot(nr,normalize(vec3(-.748,.42,.71)))));
 rock+=scatterFromIce*(.374+1.937*tint)*shortAO()*smoothstep(3.5,16.4,range);
 ice+=scatterFromIce*.214*smoothstep(9.,25.,range);
 vec3 graniteNear=rock*(.067+.914*joint);
 if(shift>0.){
    vec3 broad=planes(granite,a,w,Ax,Ay);
    vec3 detail=planes(granite,b,w,Bx,By);
    float chips=planes(stoneDepth,a,w,Ax,Ay).r;
    float cleavage=planes(stoneSurface,b,w,Bx,By).r;
    vec3 mat=vec3(.079,.103,.142)*pow(broad*1.13+.12,vec3(2.36));
    mat*=.337+.673*detail+.829*(spine.x-.31);
    float fractures=smoothstep(.177,.517,chips+.21*(warp.y-.53));
    mat*=.077+.997*fractures*cleavage;
    vec2 ax=textureGrad(scar,a.zy,Ax.zy,Ay.zy).xy-.5;
    vec2 ay=textureGrad(scar,a.xz,Ax.xz,Ay.xz).xy-.5;
    vec2 az=textureGrad(scar,a.xy,Ax.xy,Ay.xy).xy-.5;
    vec3 shape=vec3(0.,ax.y,ax.x)*w.x+vec3(ay.x,.0,ay.y)*w.y+vec3(az,0.)*w.z;
    vec3 crag=normalize(n+2.43*shape+.331*slopes);
    float edge=u01(dot(crag,normalize(vec3(-.886,.421,.324))));
    vec3 returned=sky+snowLight*(.087+.529*sightLine.w*u01(dot(crag,moonRay))+.463*edge);
    vec3 stone=mat*(returned+roomSky.rgb)*shortAO();
    stone+=snowLight*.039*sightLine.w*spotLight(crag,v,moonRay,.358);
    float lee=smoothstep(.245,.613,.79*crag.y+.24*(spine.y-.371)+.211*(.51-warp.y)+.21*fractures);
    float ledge=smoothstep(.613,.891,.361*(1.-ao)+.531*spine.x+.39*warp.y);
    float glaze=lee*(.163+.522*ledge);
    float layer=clamp(u01(dot(crag,moonRay))+.42*edge,.073,1.);
    stone+=vec3(.121,.219,.351)*glaze*layer*(.26+.74*openSky);
    graniteNear=mix(graniteNear,stone,shift);
    ice*=mix(1.,.361+.398*fractures+.537*edge+.318*(warp.y-.5),.8*shift);
    snow=mix(snow,smoothstep(.296,.827,n.y*.813+crag.y*.354+.441*(spine.x-.5)+.385*(warp.x-.55)),shift);
 }
 return mix(graniteNear,ice,snow);
}

`,gn=`varying vec3 local,point,face;
varying vec2 st;
uniform vec3 pigmentation;
uniform float kind,ember,tune;
uniform sampler2D logo,firn,grain,radio,nylon,granite,label;
#include <firn>
float lines(vec2 xy){
 vec2 f=abs(fract(xy)-.5);
 vec2 spread=max(fwidth(xy),vec2(.0001));
 vec2 grid=(1.-smoothstep(.029-.43*spread,.037+.43*spread,f))*(1.-smoothstep(.32,.996,spread));
 return max(grid.x,grid.y);
}
float lcdRack(vec2 uv,float rows){
 float b=uv.y*rows;
 return (1.-smoothstep(.03,.121,abs(fract(b)-.5)))*(1.-smoothstep(.331,1.19,fwidth(b)));
}
vec3 shelter(vec3 n,vec3 v,vec3 l,float d2,float power,bool inside){
 bool tie=kind==3.,edge=kind==4.,hood=kind==15.;
 vec2 sheet=st*vec2(1.142*max(.141,cos(st.y*1.21)),2.335);
 if(tie)sheet=st*vec2(.298,1.94);
 if(edge||hood)sheet=st*vec2(7.9,.374);
 vec2 cloth=sheet+vec2(.023*local.y,.017*local.x);
 vec4 crush=texture2D(nylon,cloth*1.746);
 vec4 ripple=texture2D(nylon,cloth*5.124-.113*crush.rg);
 vec2 slope=.964*(crush.xy-.5)+.289*(ripple.xy-.5);
 float fibre=lines(194.273*sheet+.124*crush.ra);
 vec3 f=textureSlope(n,local,sheet,slope);
 float thickness=clamp(.89+.37*(crush.b-.499)+.247*(ripple.w-.51)-.127*fibre,.481,1.26);
 float selvedge=min(st.x,1.-st.x);
 float seam=1.-smoothstep(.006,.021,selvedge);
 float ground=1.-smoothstep(.01,.334,local.y);
 float cuff=1.-smoothstep(.185,.212,local.y);
 float cord=1.-smoothstep(.001,.0066,abs(local.y-.211));
 if(tie||hood||edge){seam*=.16;cord=0.;cuff*=.231;}
 vec3 base=mix(pigmentation,vec3(.164,.036,.006),.971*cuff);
 base*=1.-.64*seam-.203*cord;
 float blue=sightLine.y;
 float att=.61/(.039+d2);
 float nl=abs(dot(f,l));
 float wrap=.77*nl+.23;
 float trans=mix(roomHeat.a,att*wrap*sightLine.z,.518);
 float see=inside?1.:.667;
 if(tie||hood||edge)see*=.41;
 // Direct transmission and multi-bounce diffuse return are kept separate
 // so the occupant can cast a silhouette without cutting holes in the fly.
 vec3 illumination=lampFlux(power)*trans*see;
 illumination+=wickFlux(power)*roomHeat.rgb*vec3(.86,1.027,1.41)*(inside?1.12:1.06);
 illumination+=roomSky.rgb*.196;
 if(!inside)illumination+=skyDirect(dot(f,moonRay))*.526;
 else illumination+=skyLight*.098;
 float grazing=pow5r(1.-u01(dot(f,v)));
 vec3 c=base*thickness*illumination*mix(.426,1.,shortAO())*(1.-.493*ground);
 float rough=.408+.263*crush.a;
 vec3 reflection=inside?lampFlux(power)*sightLine.z*att*microfacet(f,l,v,vec3(.026),rough,.063/sqrt(d2)):
     .61*snowLight*sightLine.w*microfacet(f,moonRay,v,vec3(.033),rough,.06);
 c+=reflection*(.77+.73*fibre);
 c+=fireLight(local,f,v,base,vec3(.026),rough)*(.73*thickness);
 c+=grazing*(inside?.021*illumination:.046*snowLight*blue);
 // The lowest edge is spattered with spindrift.
 float frost=(1.-smoothstep(.086,.184,local.y+.117*(ripple.b-.51)+.094*(crush.z-.5)))*(.648+.351*ripple.r);
 c=mix(c,(roomSky.rgb+.17*snowLight*blue+.13*illumination)*shortAO(),.736*frost*float(!inside));
 return c;
}
vec3 luggage(vec3 n,vec3 v,vec3 l,float r2,float power){
 bool antenna=kind>=25.;
 bool metal=kind==12.||kind==23.||kind==25.||kind==27.||kind==6.;
 bool rope=kind==17.||kind==21.;
 bool bag=kind==16.||kind==18.;
 bool trim=kind==19.||kind==10.||kind==5.||kind==11.;
 vec2 tex=local.xy+local.z*vec2(.614,-.728);
 vec4 fold=texture2D(nylon,2.992*tex);
 vec4 rubbed=texture2D(nylon,16.54*tex);
 float chips=texture2D(firn,tex*7.19).r;
 vec2 slopes=(fold.xy-.5)*(bag?.99:metal?.039:.37)+(.311*float(!metal)+.041)*(rubbed.xy-.5);
 vec3 q=textureSlope(n,local,tex,slopes);
 float width=clamp(.667+(fold.w-.56)*.31+.13*(chips-.64),.344,.79);
 if(metal)width=.299+.219*rubbed.w;
 vec3 rho=pigmentation;
 if(bag)rho*=clamp(.981+.631*(fold.b-.492)+.463*(rubbed.z-.49),.46,1.37);
 float edge=1.-smoothstep(.041,.113,min(st.x,1.-st.x));
 if(kind==19.){
    float seam=lines(vec2(st.y*143.,st.x*91.));
    rho*=.864+.181*seam+.053*edge;
 }
 if(rope){
   float twist=st.y*178.36-st.x*2.;
   float braid=(.5+.5*cos(twist*6.283))*(1.-smoothstep(.156,1.14,fwidth(twist)));
   rho*=.639+.47*braid+.36*step(.917,fract(13.*st.y));
 }
 if(kind==6.){
   float teeth=st.y*589.;
   float mask=smoothstep(.133,.311,abs(fract(teeth)-.5));
   rho*=mix(.127+.97*mask,.63,smoothstep(.43,.93,fwidth(teeth)));
 }
 if(kind==22.)rho*=.822+.23*cos(36.*st.x);
 if(kind==32.)rho=mix(rho,texture2D(label,st).rgb,.936);
 vec3 lightDir=tentDirect(q)+insideIndirect(power)+softDiffuse(q,l,r2,power);
 float ao=shortAO();
 vec3 albedo=rho*(.716+.581*rubbed.z);
 vec3 color=albedo*lightDir*ao;
 float metalness=metal?.728:.025;
 vec3 f0=mix(vec3(.038),rho,metalness);
 float lit=nearLamp(r2)*sightLine.z;
 float vis=sightLine.w;
 vec3 lobes=lampFlux(power)*lit*microfacet(q,l,v,f0,width,.061/max(.14,sqrt(r2)));
 lobes+=snowLight*.582*vis*microfacet(q,moonRay,v,f0,width,.08);
 // The pale glacier is a broad reflector underneath hard-edged kit.
 vec3 r=reflect(-v,q);
 vec3 horizon=mix(vec3(.063,.137,.236),vec3(.012,.029,.063),smoothstep(-.07,.13,r.y));
 horizon*=sightLine.y+.51*dot(roomSky.rgb,vec3(.6));
 lobes+=schlickR(f0,dot(v,q))*horizon*ao;
 color+=lobes;
 color+=fireLight(local,q,v,albedo,f0,width)*ao;
 color+=.016*vec3(.6,.84,1.)*pow(1.-u01(dot(n,v)),2.)*float(!metal)*ao;
 float top=smoothstep(.45,.911,n.y+.69*(chips-.54)+.15*fold.y);
 float snow=smoothstep(.543,.672,.51*fold.z+.31*rubbed.w+.211*chips)*top;
 if(bag||trim||kind==23.)color=mix(color,vec3(.694,.768,.803)*lightDir,snow*.557);
 if(antenna){
    // Contact light from the LCD, the orange fly behind it and the
    // steep bank of blue snow facing the radio. Fine abrasion on rubber.
    float topRim=pow5r(1.-sat(dot(q,v)));
    vec3 basecamp=normalize(vec3(-.517,.327,-.819));
    vec3 shoulder=normalize(vec3(.766,.323,.563));
    float spill=length((local-vec3(1.313,.347,3.094))*vec3(.861,1.231,.789));
    vec3 dial=vec3(.018,.269,.204)*(.227+.729*tune)*exp(-47.8*spill);
    float block=1.-.267*float(kind==28.);
    float edgeLight=smoothstep(.021,.87,r.y);
    float backing=1.-smoothstep(-.26,.551,r.y);
    float grain=clamp(.73+.327*chips+.31*(rubbed.z-.524)+.417*(fold.x-.561),.502,1.391);
    vec3 alpenglow=lampFlux(power)*vec3(.479,.321,.143);
    color+=albedo*(snowLight*(.131+.317*u01(dot(q,shoulder)))+alpenglow*.281*u01(dot(q,basecamp)))*ao*grain;
    color+=topRim*horizon*.473+lobes*.591;
    color+=alpenglow*microfacet(q,basecamp,v,f0,width,.152)*ao;
    color+=snowLight*.746*microfacet(q,shoulder,v,f0,width,.176)*ao;
    color+=schlickR(f0,dot(v,q))*snowLight*(.079+.134*backing+.043*edgeLight)*ao;
    color+=dial*(.41+.66*u01(dot(-q,v)));
    color+=mix(vec3(.183,.017,.003),vec3(.003,.207,.063),tune)*exp(-108.*length(local-vec3(1.329,.402,3.057)));
    float powder=smoothstep(.644,.731,.62*rubbed.b+.38*chips)*top;
    color=mix(color,(roomSky.rgb+vec3(.104,.154,.257))*ao,powder*.76);
    color*=block;
 }
 if(kind==13.){
    vec3 display=texture2D(radio,st).rgb;
    vec2 edge2=min(st,1.-st);
    float bezel=smoothstep(.002,.128,min(edge2.x,edge2.y));
    float lcd=1.-.22*lcdRack(st,52.);
    float diagonal=st.x+.21*st.y;
    float glassBand=smoothstep(.062,.143,diagonal)*(1.-smoothstep(.191,.376,diagonal));
    vec3 glass=vec3(.143,.241,.382)*(.067+.181*glassBand+.4*pow5r(1.-sat(dot(n,v))))+lobes;
    color=display*(.984+1.963*tune)*(.366+.634*bezel)*lcd+glass;
 }
 if(kind==14.)color=mix(vec3(4.4,.076,.006),vec3(.07,6.83,1.295),tune);
 return color;
}
// Granite at the rim holds snow on its outer edge. The bark checks
// along its fibres and glows deep in the cracks nearest the coal bed.
vec3 firePit(vec3 n,vec3 v,vec3 l,float r2,float power){
 vec3 p=local-vec3(-.71,.082,2.24);
 float d=length(p.xz);
 vec3 uvw=local*4.31;
 vec3 w=peakWeights(n);
 vec3 stone=planes(granite,uvw,w,dFdx(uvw),dFdy(uvw));
 vec2 roughness=texture2D(nylon,local.xy*4.7+local.z*vec2(3.17,-2.926)).xy-.5;
 vec3 normal=normalize(n+.31*vec3(roughness.x,roughness.y,roughness.x-roughness.y));
 vec3 base=pigmentation;float heat=0.;
 if(kind==34.){
   float frost=smoothstep(.362,.426,d+.052*(stone.x-.47))*smoothstep(.368,.91,n.y+roughness.x);
   base*=.24+2.7*stone*stone;
   base=mix(base,vec3(.603,.704,.832),frost);
 }else{
   vec2 grainUV=st*vec2(18.,6.4);
   float radial=length(st.y*vec2(sin(6.283*st.x),cos(6.283*st.x)));
   float knot=texture2D(nylon,st*2.73).z;
   float bark=texture2D(firn,st*vec2(2.63,.389)).r;
   vec2 fractal=turbulence(local*vec3(8.1,16.7,11.3));
   vec2 skew=grainUV+.33*knot+.51*fractal+.283*roughness;
   float cut=abs(fract(skew.x+.1*sin(15.7*skew.y))-.5);
   float width=max(.014,length(fwidth(grainUV)));
   float fissure=(1.-smoothstep(.0,.071+width*.28,cut))*smoothstep(.265,.687,fractal.y)*(.143/(.143+width));
   fissure+=smoothstep(.627,.884,fractal.x+.168*roughness.y)*.618;
   float ring=fract(radial*12.+knot*.406);
   float carbon=smoothstep(.236,.348,d+.138*(bark-.66));
   base=mix(vec3(.021,.014,.011),base*(1.43*bark+.41*knot),carbon);
   float ash=clamp(.068+.797*stone.r+.104*knot-.41*roughness.x,0.,1.);
   base*=kind==36.?.36+.64*ring:1.44*ash;
   float inner=1.-smoothstep(.078,.293,d+.081*roughness.y);
   float coal=kind==37.?1.:0.;
   heat=inner*(.21+.789*knot)*(fissure*1.78+.037+coal*2.17);
   heat+=coal*.68*(1.-smoothstep(.231,.308,d))*(.361+1.63*stone.g);
   heat*=coalSource.w*(.72+.153*sin(9.2*seconds+41.*p.x+13.*p.z)+.221*ash);
 }
 vec3 ambient=tentDirect(normal)+insideIndirect(power)+softDiffuse(normal,l,r2,power);
 vec3 c=base*ambient+fireLight(local,normal,v,base,vec3(.034),.673);
 return c*shortAO()+heat*vec3(1.,.083+.054*heat,.002+.003*heat);
}
void main(){
 if(kind==1.&&local.z>.071&&length((local.xy-vec2(0.,.68))/vec2(.845,.602))<1.002)discard;
 vec3 v=normalize((cameraPosition-vec3(441.,-549.,25.))-local);
 vec3 n=normalize(face);
 bool inside=dot(v,n)<0.;
 if(inside)n=-n;
 vec3 lamp=vec3(-.47,.936,.357)-local;
 float r2=dot(lamp,lamp);
 vec3 l=normalize(lamp);
 float spark=.99+.012*sin(seconds*6.6)+.006*sin(seconds*27.);
 float power=ember*spark;
 vec3 c;
 if(kind<4.5||kind==15.)c=shelter(n,v,l,r2,power,inside);
 else if(kind>=7.&&kind<10.)c=saddle(n,v,l,r2,power);
 else if(kind>=34.)c=firePit(n,v,l,r2,power);
 else c=luggage(n,v,l,r2,power);
 if(tune>0.&&kind>=7.&&kind!=13.&&kind!=14.){
    vec3 toScreen=vec3(1.313,.347,3.094)-local;
    float spill=exp(-33.8*dot(toScreen,toScreen));
    c+=vec3(.028,.156,.112)*spill*tune*(.087+.913*sat(n.y+.11));
 }
 gl_FragColor=vec4(haze(c,point),1.);
}

`,yn={hearth:[.108,.116,.12],firewood:[.104,.062,.037],endgrain:[.143,.078,.032],cinders:[.043,.033,.031],gold:[.918,.391,.064],foil:[.836,.116,.013],front:[1,.586,.067],door:[.884,.546,.251],skirt:[.141,.036,.013],tab:[.022,.027,.031],frame:[.018,.014,.012],seams:[.139,.065,.016],vent:[.789,.109,.013],gather:[.826,.281,.048],zipper:[.116,.117,.105],binding:[.167,.057,.018],rust:[.548,.107,.038],foam:[.027,.057,.066],cord:[.755,.187,.036],webbing:[.031,.036,.039],welt:[.639,.647,.593],poles:[.056,.052,.045],silver:[.692,.682,.599],guy:[.949,.636,.099],pack:[.048,.082,.103],campground:[.823,.921,1.08],bank:[.707,.946,1.064],boulder:[.164,.161,.152],"rx-fastener":[.513,.544,.519],"rx-plaque":[.027,.034,.044],"rx-button":[.743,.149,.014],"rx-print-mark":[.962,.811,.637],"rx-case":[.117,.139,.138],"rx-brass":[1,.521,.053],"rx-grille":[.022,.026,.039],"rx-screen":[.091,.22,.23]},xn=["gold","front","foil","gather","skirt","binding","zipper","campground","bank","boulder","tab","frame","silver","vfo","led","vent","pack","cord","rust","webbing","welt","guy","foam","poles","seams","rx-fastener","rx-case","rx-brass","rx-grille","rx-screen","rx-button","rx-plaque","rx-print","rx-print-mark","hearth","firewood","endgrain","cinders"],K=new q(441,-549,25),ne=(t,e,n)=>new q(t,e,n).add(K),Je=ne(1.313,.347,3.094);function wn(t){const s=t.index;if(t.attributes.position.count!==755*633||s.count!==6*754*632)return;const a=(d,c)=>{const v=[0],g=d-1;for(;v[v.length-1]<g;){const l=v[v.length-1];v.push(Math.min(g,l+(Math.abs(2*l/g-1)>.57?Math.ceil(c*.24):c)))}return v},r=[2,5,16].map(d=>{const c=a(755,d),v=a(633,d),g=new Uint32Array((c.length-1)*(v.length-1)*6);let l=0;for(let f=1;f<v.length;f++)for(let p=1;p<c.length;p++){const h=c[p-1]+755*v[f-1],u=c[p]+755*v[f-1],y=c[p]+755*v[f],k=c[p-1]+755*v[f];g[l++]=h,g[l++]=u,g[l++]=y,g[l++]=h,g[l++]=y,g[l++]=k}return g}),o=new Uint32Array(r.reduce((d,c)=>d+c.length,s.count));o.set(s.array);let i=s.count;const m=[{start:0,count:s.count}];for(const d of r)o.set(d,i),m.push({start:i,count:d.length}),i+=d.length;return t.setIndex(new H(o,1)),t.setDrawRange(0,s.count),(d,c)=>{const v=m[d.live?c>245?3:c>26?2:c>5.4?1:0:0];t.setDrawRange(v.start,v.count)}}async function bn(t,e){const n=new Q;n.position.copy(K);const s=document.createElement("canvas");s.width=512,s.height=284;const a=s.getContext("2d"),r=new Ye(s),o=document.createElement("canvas");o.width=512,o.height=160;const i=o.getContext("2d");i.fillStyle="#070808",i.fillRect(0,0,512,160),i.fillStyle="#cacbc7",i.font="700 86px Helvetica,Arial",i.fillText("VHF",7,87),i.font="600 40px Menlo,monospace",i.fillText("DIGITAL",239,86),i.fillStyle="#f89e29",i.fillRect(11,111,465,10);const m=new Ye(o);m.anisotropy=4;const d={value:.86},c={value:0},v=await De(t,"alpine/camp");let g;const l=[];for(const h of v){if(h.name==="door")continue;const u=yn[h.name]||[.022,.027,.03],y=xn.indexOf(h.name),k=new G({defines:t.quality>=2?{FINE_FIRN:1}:{},vertexShader:vn,fragmentShader:ge+gn.replace("#include <firn>",un),side:ae,uniforms:{...e,pigmentation:{value:new q(...u)},kind:{value:y<0?10:y},radio:{value:r},label:{value:m},ember:d,tune:c}}),A=Fe(h,k);y===7&&(g=wn(h.geometry)),y!==7&&l.push(A),y>=7&&y<10&&(A.renderOrder=y===7?43:41),n.add(A)}let f="";function p(h,u){const y=Math.max(0,1-Math.abs(h-.738)*14),k=Math.round(h*86+4),A=k+"-"+Math.floor(u*9);if(f!==A){f=A,c.value=y,a.fillStyle="#175753",a.fillRect(0,0,s.width,s.height),a.fillStyle="#011113",a.font="bold 32px Menlo, monospace",a.fillText("CAMP III     "+(y>.52?"RX":"SCAN"),20,42),a.fillStyle="#000c14",a.font="bold 126px Menlo, monospace",a.fillText("CH "+String(k).padStart(2,"0"),26,185);for(let b=0;b<37;b++)a.fillStyle=b<h*37?"#051515":"#113d3f",a.fillRect(24+b*12.6,217,8,b%5===0?42:22);a.fillStyle="#041318";for(let b=0;b<6;b++)(1.6+b*8)%7<y*6+Math.sin(u*4.36+b)&&a.fillRect(391+b*16,49-b*7,11,8+b*7);r.needsUpdate=!0}}return p(.18,0),{g:n,ember:d,tune:c,display:p,trim(h){if(h.live&&h.camera.position.distanceToSquared(n.position)>425*425)for(const u of l)u.visible=!1},update(h){const u=h.camera.position.distanceTo(n.position);n.visible=u<2480,g?.(h,u);for(const y of l)y.visible=!0}}}const ye=[.51,.696,3.08],Ee=Math.PI+.777,Y=[-.71,.082,2.24],et=Math.cos(Ee),tt=Math.sin(Ee);function W(t,e,n){return[ye[0]+et*t+tt*n,ye[1]+e,ye[2]-tt*t+et*n]}function Te(t){const{eye:e,aim:n,fov:s,focus:a,near:r,pupil:o,roll:i}=on(xt(1+t));return[t-2,e,n,s,a,r,o,i]}const kn=[Te(-.02),Te(0),Te(.081),[-1.788,[949,-852,742],[800,-701,533],55,1009,.769,0,-.023],[-1.631,[783,-539,635],[558,-363,368],52,841,.752,0,-.013],[-1.481,[649,-258,586],[377,-137,232],51,786,.728,0,.022],[-1.368,[597,-139,568],[281,-127,143],50,744,.534,0,.033],[-1.201,[546,-139,546],[277,-222,57],54,639,.403,0,.058],[-1,[485,-238,467],[348,-331,-42],57,611,.24,0,.057],[-.818,[431,-376,368],[397,-456,-13],54,389,.22,0,.015],[-.634,[358,-465,229],[427,-512,19],51,211,.136,0,-.051],[-.5,[382,-507,127],[441,-541,25],48,118,.106,0,-.066],[-.377,[415,-536,69],[441,-548,25],47,52,.094,0,-.039]],nt=W(.30584,.1382,.0391),he=W(.321098,.0252,.0653376),zn=[[-.184,[-4.59,2.31,14.05],[.01,1.36,.03],48,14.63,.043,.007,-.017],[0,[-.374,1.48,8.372],[.062,1.188,1.914],43,5.81,.026,.008],[.105,[.366,1.308,6.279],[.014,.805,2.409],40,3.544,.021,.006],[.212,[.289,1.276,5.184],[.017,.654,2.787],40,2.212,.014,.009],[.313,[-.083,1.168,4.471],[.145,.779,2.95],36,1.4,.009,.008],[.389,[-.267,1.108,4.023],[.284,.884,3.11],33,.977,.007,.006],[.486,W(.853,.291,-.19),W(.277,.17,.072),30,.592,.004,.004],[.56,W(.632,.223,-.026),W(.291,.144,.065),30,.342,.002,.0024],[.627,W(.493,.184,.023),nt,28,.194,.001,.0016],[.682,W(.451,.169,.031),nt,26,.149,.001,.0011],[.715,W(.443,.142,.044),W(.312,.115,.043),27,.135,.001,87e-5],[.754,W(.432,.092,.067),W(.317,.064,.055),28,.119,87e-5,7e-4],[.791,W(.421,.045,.084),W(.32,.033,.064),25,.104,76e-5,49e-5],[.816,W(.413,.034,.088),he,21,.095,.0041,39e-5],[.86,W(.386,.029,.081),he,10,.067,.0031,196e-6],[.9,W(.371,.0275,.077),he,4.13,.051,.0021,61e-6],[.929,W(.36,.027,.0746),he,3.08,.04,.001,27e-6],[.968,W(.352,.0266,.0728),he,3.22,.032,.001,21e-6],[1,W(.348,.0265,.0717),he,3.37,.028,68e-5,16e-6]],at=([t,e,n])=>[t+K.x,e+K.y,n+K.z],qn=kn.concat(zn.map(([t,e,n,...s])=>[t,at(e),at(n),...s])),Mn=pt(qn.map(([t,e,n,s,a,r,o=0,i=0])=>({u:t,eye:e,aim:n,fov:s,focus:a,near:r,roll:i,pupil:o,far:t<-.148?89e3:t<.791?17500:15,roam:.069*a,bloom:.084,exposure:1}))),Sn=t=>{const e=Mn(t);if(t<-1.788){const r=xt(t+3),o=I(-1.919,-1.788,t);e.roam=(1-o)*(r.roam??0)+o*(e.roam??0),e.bloom=(1-o)*(r.bloom??.085)+o*(e.bloom??.085)}const n=hn(t+2,e),s=I(-.94,-.54,t)*(1-I(.754,.811,t)),a=Math.min(.143+.59*(1-I(.062,.151,t))+.107*I(.17,.32,t),(n.focus??1)*.35);return n.near=Math.max(n.near,s*a),n};function Ln(t){const e=ie(59931),n=new oe,s=[],a=[],r=3184,o=318;for(let c=0;c<r+o;c++)s.push(e(),e(),e()),a.push(c<r?0:1);const i={clock:t.s.seconds,height:{value:1},lift:{value:0},sun:t.s.keyLight,fill:t.s.skyLight};n.setAttribute("position",new Z(s,3)),n.setAttribute("vapour",new Z(a,1));const m=new G({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`
     uniform float clock,height,lift;
     uniform vec3 sun,fill;
     attribute float vapour;
     varying vec4 energy;
     varying vec2 direction;
     varying float diffuse;
     void main(){
        float t=clock,s=position.y,r=position.z;
        vec3 p;
        float radius,weight;
        float angle=6.28318*s;
        float gust=.5+.5*sin(1.61*t+2.*sin(t*.613));
        if(vapour<.5){
           float u=fract(position.x+t*(.556+.311*r));
           float a=t*2.111+13.*u+angle*3.1;
           float drift=.115+.296*gust;
           // The plume is sparse on the windward side. Its fine crystals
           // arc out over open space and descend in the lee of the ridge.
           p=vec3(-2.61+u*6.24,.094+.29*(r-.5),-.35+s*.291);
           p.y+=sin(3.*u)*(.093+r*.328)+drift*.19*cos(a)-u*u*(.846+1.19*s);
           p.z+=sin(3.*u)*(.217+s*.663+drift)+.193*cos(a*.643);
           radius=.00043+.00272*pow(r,6.);
           float speck=.42+.51*pow(.5+.5*sin(17.*t+11.*angle),5.);
           weight=speck*(.18+.42*gust)*smoothstep(0.,.29,u)*(1.-smoothstep(.72,1.,u));
           direction=normalize(vec2(.93,.21+.46*u));
           diffuse=0.;
        }else{
           float life=fract(position.x+t*(.86+.21*s));
           float age=life/(.86+.21*s);
           float pulse=smoothstep(.061,.966,-cos(2.514*(t-age)-.391));
           float width=.014+.229*life;
           float wander=life*8.8-t*2.839+angle;
           p=mix(vec3(-.091,-.697,.092),vec3(.081,-.589,.082),lift);
           p+=vec3(.48*life+.116*sin(life*2.),.097*life,.134*life);
           p+=vec3(cos(angle),.95*sin(angle)+.391*sin(wander),sin(wander))*width*(r-.5);
           radius=.015+.137*life;
           weight=.0167*pulse*smoothstep(.009,.131,life)*(1.-smoothstep(.219,1.,life));
           direction=vec2(cos(wander),sin(wander));
           diffuse=1.;
        }
        vec4 q=modelViewMatrix*vec4(p,1.);
        float span=radius*height*projectionMatrix[1][1]/max(.013,-q.z);
        vec3 color=(fill+.179)*1.29+sun*(.27+.378*s);
        gl_Position=projectionMatrix*q;
        gl_PointSize=clamp(span,1.,178.);
        weight*=smoothstep(.023,.32,-q.z)*smoothstep(.128,1.18,span);
        weight*=1.-smoothstep(mix(9.,198.,diffuse),mix(36.,372.,diffuse),span);
        energy=vec4(color,weight);
     }`,fragmentShader:`
      varying vec4 energy;
      varying vec2 direction;
      varying float diffuse;
      void main(){
        vec2 p=2.*gl_PointCoord-1.;
        float d=dot(p,p),along=dot(p,direction);
        float alpha=exp(-3.76*d-3.26*along*along);
        alpha=mix(alpha,exp(-5.4*d-1.91*along*along),diffuse);
        gl_FragColor=vec4(energy.rgb,alpha*energy.a);
      }`}),d=new xe(n,m);return d.frustumCulled=!1,d.name="Spindrift and cold breath",{wind:d,update(c,v){d.visible=c.u>-1.76&&c.u<-1.01,i.height.value=c.height,i.lift.value=v/5}}}function An(t){const e=ie(3148768),n=2432,s=new Float32Array(n*3),a=new Float32Array(n*4);for(let c=0;c<n;c++){const v=3*c,g=4*c,l=e()*Math.PI*2,f=.023+.069*e(),p=e();s[v]=.354+f*Math.cos(l),s[v+1]=.007+.017*e(),s[v+2]=.041+f*Math.abs(Math.sin(l))*.648,a[g]=(.44+e()*1.02)*Math.cos(l),a[g+1]=.115+.974*e()**2,a[g+2]=.09+1.129*e(),a[g+3]=p}const r=new oe;r.setAttribute("position",new H(s,3)),r.setAttribute("velocity",new H(a,4));const o={height:{value:1},age:{value:99},power:{value:1},keyLight:t.s.keyLight,skyLight:t.s.skyLight},i=new G({uniforms:o,transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
     uniform float age,height,power;
     uniform vec3 keyLight,skyLight;
     attribute vec4 velocity;
     varying vec4 tint;
     varying vec2 orientation;
     varying float mist;
     void main(){
        float seed=velocity.w;
        float when=fract(position.y*923.64);
        float time=age-.226*when*when;
        float t=max(0.,time);
        float fine=smoothstep(.43,.94,seed);
        float drag=1.12+fine*14.16;
        float ease=(1.-exp(-drag*t))/drag;
        vec3 wind=vec3(1.746,.083,.162);
        vec3 p=position+power*velocity.xyz*ease+(wind-vec3(0.,9.81/drag,0.))*(t-ease);
        p.y+=fine*ease*.861*sin(31.*t+seed*59.);
        p.z+=fine*ease*.639*cos(18.*t+seed*114.);
        vec3 q=(modelViewMatrix*vec4(p,1.)).xyz;
        float a=seed*790.+(17.+21.*when)*t;
        orientation=vec2(cos(a),sin(a));
        float shape=step(.872,seed);
        mist=shape;
        float radius=mix(.00059+.00514*pow(1.-seed,3.),.023+.172*t,shape);
        float size=radius*height*projectionMatrix[1][1]/max(.016,-q.z);
        float sparkle=pow(.51+.49*sin(a*3.116),8.);
        vec3 color=skyLight*1.24+keyLight*(.314+.334*when+.472*sparkle);
        float life=step(0.,time)*(1.-smoothstep(.53,1.48,time));
        float alpha=mix(.849,.076*exp(-3.73*t),shape)*life*smoothstep(.01,.27,-q.z)*min(1.,size);
        tint=vec4(color,alpha);
        gl_PointSize=clamp(size,1.,112.);
        gl_Position=projectionMatrix*vec4(q,1.);
     }`,fragmentShader:`
     varying vec4 tint;
     varying vec2 orientation;
     varying float mist;
     void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float m=length(p);
        float side=dot(orientation,p);
        float d=sqrt(m*m+.63*side*side);
        float mask=mix(1.-smoothstep(.52,.986,d),exp(-6.13*m*m),mist);
        gl_FragColor=vec4(tint.rgb,tint.a*mask);
     }`}),m=new Q;m.name="Loose powder",m.frustumCulled=!1;const d=Array.from({length:7},(c,v)=>{const g=v===0?i:i.clone();g.uniforms={...o,age:{value:99},power:{value:1}};const l=new xe(r,g);return l.frustumCulled=!1,m.add(l),l});return{stream:m,update(c,v){o.height.value=c.height;for(let g=0;g<d.length;g++){const l=g?v.get("reach",g-1):null,f=l?l.age-.441:(c.u+1.347)*9.08,p=d[g];p.visible=f>=0&&f<1.711,p.visible&&(p.material.uniforms.age.value=f,p.material.uniforms.power.value=l?l.weight:.84)}}}}function Dn(t){const e=new DataView(t);let n=4;const s=()=>{const f=e.getUint32(n,!0);return n+=4,f},a=6,r=[],o=new q;if(e.getUint32(0,!1)!==1380141105)throw Error("Unexpected ascent format");function i(f){const p=new oe,h=s(),u=s();let y=0;for(let S=0;S<h;S++)y+=6*e.getUint16(n+8*S,!0)*e.getUint16(n+8*S+2,!0);const k=u<65535?new Uint16Array(y):new Uint32Array(y),A=new Uint32Array(u);let b=0,w=0;const z=f?null:new Float32Array(t,n+8*h,u*3);for(let S=0;S<h;S++){const j=e.getUint16(n,!0),D=e.getUint16(n+2,!0),M=(j+1)*(D+1);A.fill(e.getUint32(n+4,!0),b,b+M);const P=f?Math.max(j,D,1):32;for(let x=0;x<j;x+=P)for(let L=0;L<D;L+=P){const T=Math.min(j,x+P),V=Math.min(D,L+P),E=w;for(let B=L;B<V;B++)for(let O=x;O<T;O++){const _=b+B*(j+1)+O,X=_+j+1;k[w++]=_,k[w++]=_+1,k[w++]=X,k[w++]=X,k[w++]=_+1,k[w++]=X+1}if(z){let B=r[r.length-1];(!B||B.count+w-E>6*P*P)&&(B={start:E,count:0,box:new Re},r.push(B)),B.count+=w-E;for(let O=L;O<=V;O++)for(let _=x;_<=T;_++)B.box.expandByPoint(o.fromArray(z,3*(b+O*(j+1)+_)))}}n+=8,b+=M}if(b!==u)throw Error("Damaged ascent topology");if(p.setIndex(new H(k,1)),p.setAttribute("dye",new H(new Uint8Array(A.buffer),4,!0)),!f)p.setAttribute("position",new H(z,3)),n+=12*u,p.setAttribute("axis",new H(new Uint16Array(t,n,u*2),2,!0)),n+=4*u,p.computeBoundingSphere();else{p.setAttribute("uv",new H(new Uint16Array(t,n,u*2),2,!0)),n+=4*u;for(let S=0;S<a;S++){const j=new Uint16Array(t,n,u*4),D=new Uint16Array(u*4);for(let M=0;M<4;M++){let P=0;for(let x=0;x<u;x++)D[4*x+M]=P+=j[M*u+x]}n+=8*u,p.setAttribute("pose"+S,new H(D,4,!0))}p.boundingSphere=new Ut(new q(0,-1.47,.16),2.14)}let F;for(let S=0;S<a;S++){const j=new Uint8Array(t,n,u*4),D=new Uint8Array(u*4);for(let M=0;M<4;M++)for(let P=0;P<u;P++){const x=P*4+M;D[x]=j[M*u+P]+(F?.[x]??0)}p.setAttribute("day"+S,new H(D,4,!0)),F=D,n+=4*u}return p}const m=i(!1),d=i(!0);if(n!==t.byteLength)throw Error("Damaged ascent geometry");for(const f of r)f.box.expandByScalar(.045);const c=new we,v=new mt,g=r.map(()=>({start:0,count:0,materialIndex:0}));m.addGroup(0,m.index.count,0);function l(f,p){c.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).multiply(p),v.setFromProjectionMatrix(c);const h=m.groups;h.length=0;let u;for(const y of r)v.intersectsBox(y.box)&&(u&&u.start+u.count===y.start?u.count+=y.count:(u=g[h.length],u.start=y.start,u.count=y.count,h.push(u)));return h.length>0}return{cliff:m,figure:d,visibleRock:l}}function Fn(t,e,n){const s=Math.min(4,Math.max(0,Math.floor(t))),a=t-s,r=1-a;e.fill(0),n.fill(0),e[Math.max(0,s-1)]+=-.5*a*r*r,e[s]+=r*(1+a-1.5*a*a),e[s+1]+=a*(1+r-1.5*r*r),e[Math.min(5,s+2)]+=-.5*r*a*a,n[s]=r,n[s+1]=a}const ot=`attribute vec4 dye,day0,day1,day2,day3,day4,day5;
uniform float direct[6],motion[6],seconds;
#ifdef ASCENT
attribute vec4 pose0,pose1,pose2,pose3,pose4,pose5;
#else
attribute vec2 axis;
#endif
varying vec3 here,world,face;
varying vec4 cloth,light;
varying vec2 st;
vec3 unpackNormal(float w){
 float bits=floor(w*65535.+.5);
 vec2 p=vec2(mod(bits,256.),floor(bits/256.))/127.5-1.;
 vec3 n=vec3(p,1.-abs(p.x)-abs(p.y));
 n.xy+=mix(vec2(1.),vec2(-1.),step(vec2(0.),n.xy))*max(-n.z,0.);
 return normalize(n);
}
void main(){
 light=day0*direct[0]+day1*direct[1]+day2*direct[2]+day3*direct[3]+day4*direct[4]+day5*direct[5];
 cloth=vec4(dye.rgb*dye.rgb,dye.a*255.);
 #ifdef ASCENT
 st=uv*4.-.5;
 vec3 p=motion[0]*pose0.xyz+motion[1]*pose1.xyz+motion[2]*pose2.xyz+
        motion[3]*pose3.xyz+motion[4]*pose4.xyz+motion[5]*pose5.xyz;
 here=p*4.-vec3(2.,3.25,2.);
 vec3 n=motion[0]*unpackNormal(pose0.w)+motion[1]*unpackNormal(pose1.w)+motion[2]*unpackNormal(pose2.w)+
        motion[3]*unpackNormal(pose3.w)+motion[4]*unpackNormal(pose4.w)+motion[5]*unpackNormal(pose5.w);
 // A breath under the shell, never through the fingertips or fixed boots.
 float air=smoothstep(-1.4,-.95,here.y)*(1.-smoothstep(-.63,-.37,here.y));
 air*=smoothstep(.191,.372,here.z)*(1.-smoothstep(.19,.4,abs(here.x)));
 here.z+=air*(.0073*sin(seconds*2.514)+.0014*cos(17.*here.x-12.*seconds+21.*here.y));
 #else
 st=vec2(0.);
 here=position;
 // The compacted patch stays confined to the actual hold. Lift off
 // slowly when reversing so the snow does not jump away from the glove.
 vec2 q=(here.xz-vec2(.354,-.014))/vec2(.082,.092);
 float contact=direct[5]*(1.-smoothstep(.43,1.31,length(q)))*smoothstep(-.063,.011,here.y);
 here.y-=.0071*contact;
 here.z+=.0039*contact;
 vec3 n=unpackNormal(axis.x);
 #endif
 face=normalize(mat3(modelMatrix)*n);
 world=(modelMatrix*vec4(here,1.)).xyz;
 gl_Position=projectionMatrix*(modelViewMatrix*vec4(here,1.));
}
`,jn=`varying vec3 here,world,face;
varying vec4 cloth,light;
varying vec2 st;
uniform sampler2D granite,scar,firn,grain,stoneDepth,stoneSurface,iceDepth;
uniform sampler2D weave,wear,insignia;

// GGX microfacet term for a finite sun with height-correlated masking.
vec3 glint(vec3 n,vec3 l,vec3 v,vec3 f,float rough){
 vec3 h=normalize(v+l);
 float nv=max(.005,dot(n,v)),nl=sat(dot(n,l)),nh=sat(dot(n,h)),hv=sat(dot(h,v));
 float a2=sq(.009+rough*rough),b=sq(nh)*(a2-1.)+1.;
 float mask=nl*sqrt(sq(nv)*(1.-a2)+a2)+nv*sqrt(sq(nl)*(1.-a2)+a2);
 return (f+(1.-f)*pow(1.-hv,5.))*(a2/max(.000001,b*b))*(.5*nl/max(.00001,mask));
}
vec3 local(vec3 v){return vec3(-v.z,v.y,v.x);}
vec3 tri(sampler2D m,vec3 p,vec3 f){
 return f.x*texture2D(m,p.zy).rgb+f.y*texture2D(m,p.xz).rgb+f.z*texture2D(m,p.xy).rgb;
}
vec3 bump(sampler2D m,vec3 p,vec3 k){
 vec2 a=texture2D(m,p.zy).xy*2.-1.,b=texture2D(m,p.xz).xy*2.-1.,c=texture2D(m,p.xy).xy*2.-1.;
 vec3 d=vec3(0.,a.y,a.x)*k.x+vec3(b.x,0.,b.y)*k.y+vec3(c,0.)*k.z;
 return vec3(d.z,d.y,-d.x);
}
mat3 tangents(vec3 n,vec2 tc){
 vec3 dx=dFdx(here),dy=dFdy(here);
 vec2 u=dFdx(tc),v=dFdy(tc);
 vec3 nu=cross(dy,local(n)),nv=cross(local(n),dx);
 vec3 x=nu*u.x+nv*v.x,y=nu*u.y+nv*v.y;
 float scale=inversesqrt(max(1e-21,max(dot(x,x),dot(y,y))));
 return mat3(vec3(x.z,x.y,-x.x)*scale,vec3(y.z,y.y,-y.x)*scale,n);
}
float maskMark(vec2 t,vec2 size){
 vec2 uv=t/size+.5;
 vec2 d=min(uv,1.-uv);
 float fade=smoothstep(-.001,.004,min(d.x,d.y));
 return texture2D(insignia,vec2(0.,.5)+clamp(uv,.0001,.9999)*vec2(1.,.5)).r*fade;
}
void main(){
 vec3 V=cameraPosition-world;
 float d=length(V);V/=max(.0001,d);
 vec3 N=normalize(face),key=normalize(sunbeam);
 vec3 tint=cloth.rgb,f0=vec3(.039);
 float rough=.582,ice=0.;
 vec3 diffuse=2.*light.rgb*light.rgb;
 float sun=light.a;
 vec3 scatterLight=vec3(0.);
 #ifdef ASCENT
 float transfer=maskMark(st-vec2(.128,.213),vec2(.087,.039));
 float grip=maskMark(st-vec2(.069,.046),vec2(.042,.0191));
 float logo=cloth.a<.5?transfer:abs(cloth.a-22.)<.5?grip*.79:0.;
 vec2 tex=st;
 vec4 crumple=texture2D(wear,tex/.195),fold=texture2D(wear,tex/.049+.387);
 vec4 grainMap=texture2D(weave,tex/.022);
 mat3 frame=tangents(N,tex);
 vec2 slope=(crumple.xy-.5)*2.27+(fold.xy-.5)*1.47+(grainMap.xy-.5)*.976;
 float hard=1.-step(.4,abs(cloth.a-2.));
 float composite=1.-step(.4,abs(cloth.a-16.));
 float webbing=1.-step(.4,abs(cloth.a-7.));
 float leather=max(1.-step(.4,abs(cloth.a-27.)),1.-step(.4,abs(cloth.a-22.)));
 
 slope+=leather*.374*(texture2D(wear,tex/.0093).xy-.5);
 vec2 run=fract(tex*vec2(401.,656.))-.5;
 float knit=(1.-smoothstep(.13,.618,length(fwidth(tex)*560.)))*(1.-hard);
 float picks=sin(6.28318*run.x)*sin(6.28318*run.y);
 slope+=run*.239*knit;
 N=normalize(frame*vec3(slope*(1.-hard*.814-leather*.446-logo*.396-composite*.814),1.));
 rough=clamp(.61+.37*(crumple.w-.487)+.22*(grainMap.w-.5)-.267*hard-.097*composite-.019*leather-.093*logo,.214,.868);
 float occlude=.817+.43*(crumple.b-.5)+.49*(grainMap.b-.743)+.213*(fold.z-.5)+knit*picks*.221;
 float pores=(texture2D(wear,tex/.0127).z-.46);
 occlude+=leather*.31*pores;
 
 tint=pow(max(tint,vec3(.00016)),vec3(1.124))*max(.371,occlude);
 float rib=sin(tex.y*3211.)*cos((tex.x+tex.y)*1570.);
 tint*=1.+.291*webbing*knit*rib;
 vec3 chipResin=vec3(.253,.321,.368)*(1.+.41*pores-.201*(1.-fold.z));
 tint=mix(tint,chipResin,composite);
 tint=mix(tint,vec3(.924,.917,.908),logo*.94);
 f0=mix(vec3(.028+.018*leather),tint,hard);
 tint*=1.-.754*hard;
 // Fine spindrift clings to the tops of the knuckles, shoulder and crown.
 float fleck=turbulence(here*1.361).x;
 float slopeSnow=sat(N.y+.17*(fold.z-.5));
 float grains=texture2D(wear,tex/.029+.316).z;
 ice=smoothstep(.759,.914,.538*slopeSnow+.219*fleck+.291*grains+.237*(grainMap.z-.623));
 ice*=smoothstep(-1.87,-.65,here.y);
 tint=mix(tint,vec3(.64,.724,.827),ice);
 float sheen=.087*sq(1.-abs(dot(frame[0],V)))*(.54+fold.z);
 scatterLight+=(skyLight*.69+vec3(.056,.171,.369)+keyLight*sun*.116*sat(dot(N,key)))*(.057+sheen)*pow(1.-sat(dot(N,V)),1.71)*(1.-hard);
 float lip=sat((here.y+.423)*3.6);
 vec3 halfVec=normalize(V+key);
 float chip=smoothstep(.824,.958,grainMap.a+.137*crumple.b)*smoothstep(.863,.993,dot(N,halfVec));
 scatterLight+=lip*chip*sun*vec3(.219,.184,.169)*(1.-leather);
 diffuse+=vec3(.082,.165,.302)*(.578+.423*N.y);
 scatterLight+=pow(1.-sat(dot(N,V)),3.)*skyLight*.146;
 // The cuff collects loose powder on its upward-facing fold.
 float rime=lip*smoothstep(.239,.904,N.y)*smoothstep(.721,.863,grains+.39*pores+.316*fleck);
 tint=mix(tint,vec3(.57,.645,.701),rime*(1.-logo));
 #else
 vec3 geometric=normalize(cross(dFdx(here),dFdy(here)));
 geometric=vec3(geometric.z,geometric.y,-geometric.x);
 if(dot(N,geometric)<0.)geometric=-geometric;
 float glaze=1.-step(.43,abs(cloth.a-4.));
 float cap=max(glaze,1.-step(.43,abs(cloth.a-5.)));
 N=normalize(mix(N,geometric,mix(.458,.161,cap)));
 vec3 k=local(N);k*=k;k*=k;k/=max(.0001,dot(k,vec3(1)));
 vec3 p=here;
 vec3 r=p+vec3(.293*p.y,-.124*p.z-.072*p.x,.071*p.y);
 vec3 rock=tri(granite,r*.697,k);
 vec3 layer=tri(granite,r*.0576,k);
 // Smaller crystals stretch across the same strike as the modelled
 // plates. Keep them in stone space through the pull towards the hand.
 vec3 strike=vec3(p.x-.243*p.y+.21*p.z,p.y+.273*p.x,p.z+.06*p.x);
 vec3 chips=tri(granite,strike*vec3(3.51,1.71,2.32)+.331,k);
 vec3 match=tri(stoneSurface,r*.697,k);
 float h=tri(stoneDepth,r*.697,k).r;
 
 vec3 relief=bump(scar,r*.697,k)+.439*bump(scar,p*4.82,k)+.463*bump(scar,r*.053,k);
 vec3 normal=normalize(N+relief*.893);
 vec2 wind=turbulence(p*vec3(.179,.029,.21)+.194);
 vec2 bulk=turbulence(p*.0048);
 float flecks=tri(iceDepth,p*1.193,k).r;
 // Dark mineral veins and crumbled grains interrupt the thin powder
 // coating. Scales are in metres so the pattern stays put on a reversal.
 vec2 joint=turbulence(p*vec3(.242,.103,.317)+.083*wind.x);
 float w=joint.y+.15*(h-.416)+.04*relief.x;
 float fissure=1.-smoothstep(.002,.019+.41*fwidth(w),abs(w-.446));
 float scarp=(1.-smoothstep(.324,.592,h))*(1.-smoothstep(.586,.922,match.r));
 vec2 vein=turbulence(strike*vec3(.134,.022,.071)+.028*wind.y);
 float seam=vein.x+.106*(chips.r-.647)+.041*(h-.46)-.483;
 float width=.007+.49*fwidth(seam);
 float split=(1.-smoothstep(.001,width,abs(seam)))*smoothstep(.288,.61,bulk.y+.14*joint.x);
 float quartz=(1.-smoothstep(.0,.014+width,abs(seam-.031)))*smoothstep(.421,.711,vein.y+.147*wind.x);
 float frost=.576*N.y+.298*normal.y+.391*(wind.y-.46)+.416*(bulk.x-.52)+.439*(flecks-.41);
 frost+=.338*(joint.x-.51)+.191*(match.r-.718)-.137*scarp;
 // Broad sheltered shelves retain deeper drifts. Sheer walls only
 // get windblown traces. Use the smoothed slope for snow coverage, so
 // a single triangle cannot turn into a white patch at glancing angles.
 float ledge=smoothstep(-.16,.57,normalize(face).y);
 float strata=turbulence(strike*vec3(.39,.056,.21)).x;
 float line=smoothstep(.311,.624,frost+.143*(strata-.5)-.102*abs(geometric.y-N.y));
 ice=max(cap,line*mix(.051,.91,ledge));
 vec3 ridges=tri(firn,p*.962,k);
 vec3 snow=mix(vec3(.235,.394,.517),vec3(.799,.928,1.019),sat(.471+.522*N.y+.176*wind.x));
 float lipFace=cap*(1.-smoothstep(-.17,.61,N.y));
 float pores=1.-smoothstep(.297,.493,flecks+.18*(ridges.r-.695));
 snow*=.376+.512*ridges.r+.176*flecks-.083*pores;
 snow*=mix(1.,.83+.225*sat(1.51*flecks+.88*(ridges.r-.761)),cap);
 float lines=turbulence(p*vec3(.079,1.267,.117)+vec3(.051*wind.x)).x;
 float bed=smoothstep(.43,.79,lines+.26*(flecks-.49));
 snow*=1.-lipFace*(.243*bed+.149*pores);
 snow*=mix(vec3(1.),vec3(.389,.658,.819),lipFace*(.443+.271*pores+.347*joint.x));
 float lithology=rock.g*.804+layer.g*.241+chips.g*.249;
 tint*=vec3(.313,.584,.859)*pow(max(lithology,.071),3.42)*(.653+.471*wind.x+.244*bulk.y);
 tint*=mix(vec3(.71,.827,.946),vec3(1.181,1.04,.893),joint.x);
 tint*=max(.149,1.-.624*scarp-.391*fissure-.581*split);
 tint+=vec3(.122,.196,.237)*quartz*sat(.39+.64*match.r);
 tint*=clamp(.316+match.r*.582+h*.174,.194,1.141);
 tint=mix(clamp(tint,.013,.401),snow,ice);
 vec3 crust=bump(grain,p*1.283,k)+.39*bump(grain,p*6.27,k);
 N=normalize(mix(normal,N+.93*crust+.213*relief,ice));
 f0=mix(vec3(.041),vec3(.028),ice);
 rough=mix(clamp(match.g+.118*split-.149*quartz,.374,.831),.478+.193*flecks,ice);
 float sparkle=pow(sat(dot(normalize(N+.49*crust),normalize(V+key))),247.);
 scatterLight+=ice*((.028+.598*sparkle)*keyLight*sun+vec3(.028,.088,.144)*(1.-sat(dot(N,key))));
 scatterLight+=vec3(.024,.073,.117)*lipFace*(.373+flecks)*sat(1.-.63*pores);
 if(glaze>.5){
    N=normalize(mix(N,geometric,.54)+.041*relief);
    tint=vec3(.076,.168,.248)*(.617+bed);
    rough=.169+.122*flecks; f0=vec3(.076);
    float grazing=pow(1.-sat(abs(dot(N,V))),3.);
    scatterLight=skyLight*(.193+.818*grazing)+vec3(.096,.191,.361)*(.84-flecks*.53);
    scatterLight+=keyLight*(.189+.389*bed)*sun*sat(dot(N,key));
 }
 if(abs(cloth.a-7.)<.5){
   ice=0.;
   tint=cloth.rgb;
   rough=.64;
   scatterLight=vec3(0.);
 }
 #endif
 float twilight=1.-smoothstep(.174,.476,clockSun);
 vec3 warm=keyLight+.141*twilight*vec3(.27,.44,.79);
 #ifdef ASCENT
 warm*=mix(vec3(.82,.91,1.),vec3(.68,.906,1.27),smoothstep(.021,.211,cloth.r));
 #else
 warm*=mix(vec3(.812,.96,1.22),vec3(1.),ice);
 #endif
 vec3 shade=diffuse*mix(vec3(.094,.247,.388),vec3(1.),smoothstep(.168,.553,clockSun));
 vec3 sum=tint*(shade+warm*sat(dot(N,key))*sun);
 sum+=warm*sun*glint(N,key,V,f0,rough);
 sum+=(skyLight+vec3(.142,.196,.369))*glint(N,normalize(vec3(-.537,.631,-.536)),V,f0,rough)*1.36;
 sum+=scatterLight;
 gl_FragColor=vec4(haze(max(sum,vec3(0)),world),1.);
}
`,Pn=Bt([[.497,0],[.534,.29],[.565,1],[.594,2],[.617,3],[.639,4],[.66,4.87],[.67,5]]);async function Tn(t,e,n){const{figure:s,cliff:a,visibleRock:r}=Dn(await wt(t.asset("reach/reach.wnz"))),o={value:new Float32Array(6)},i={value:new Float32Array(6)},m={...e.s,...e.map,motion:o,direct:i,weave:n.common.grain,wear:n.common.wear,insignia:n.common.insignia},d=ge+jn,c=new se(a,[new G({vertexShader:ot,fragmentShader:d,side:ae,uniforms:m})]);c.frustumCulled=!1;const v=new se(s,new G({vertexShader:ot,fragmentShader:d,side:ae,uniforms:m,defines:{ASCENT:1}}));c.name="Granite lip",v.name="The next hold";const g=An(e),l=Ln(e),f=new Q;return f.name="The extra inch",f.position.copy(kt),f.rotation.y=Math.PI*.5,f.add(c,v,g.stream,l.wind),f.visible=!1,e.world.scene.add(f),{hand:zt(.368,-.064,.13),update(h,u){const y=h.u+2;if(f.visible=y>=-.92&&y<1.53,!f.visible)return;f.updateWorldMatrix(!0,!1),c.visible=r(h.camera,f.matrixWorld);const k=Pn(y),A=u.sum("reach",({age:w})=>{const z=I(0,.231,w)*I(2.52,1.518,w),F=k>4.1?-1.079*(1-I(.27,.548,w)):(5-k)*I(.032,.534,w);return z*F});g.update(h,u);const b=ve.clamp(k+Math.max(-1.39,A),0,5);Fn(b,o.value,i.value),l.update(h,b)}}}function Cn(t){const e=new dt,n=[new q(0,2.244,0),new q(48,-55,-213),new q(-298,284,535),new q],s={projected:{value:n.map(()=>new ee)},strength:{value:new pe(0,0,0,0)},frame:{value:new ee},sky:{value:1},split:{value:-1},meteorCount:{value:0},meteors:{value:Array.from({length:6},()=>new pe)}},a=new q,r=new oe;r.setAttribute("position",new Z([-1,-1,0,3,-1,0,-1,3,0],3));const o=new G({uniforms:s,depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,vertexShader:"varying vec2 uv0;void main(){uv0=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   varying vec2 uv0;
   uniform vec2 projected[4],frame;
   uniform vec4 strength;
   uniform float sky,split;
   uniform int meteorCount;
   uniform vec4 meteors[6];
   float g(float d){return exp(-d*d);}
   vec3 bloom(vec2 q,float amplitude,float broad,vec3 hue){
     float f=length(q),blade=sin(atan(q.y,q.x+.000001)*4.0-.8);
     float width=.00091+.00032*broad+.0006*min(amplitude,4.);
     float white=49.*g(f/width);
     float halo=.061*g(f/.042)+.44*g(f/.012)+.0074*g(f/.092);
     float streak=g(q.y*1110.)*g(q.x*12.7)*.154+g(f*12.1)*g(blade*f*784.)*.16;
     return hue*(white+.0+(halo+streak)*broad)*amplitude;
   }
   void main(){
     vec3 c=vec3(0.);
     vec2 norm=vec2(frame.x/frame.y,1.);
     for(int i=0;i<4;i++){
       if(strength[i]<.0001)continue;
       vec2 p=(uv0-projected[i])*norm;
       vec3 hue=i==3?vec3(.137,1.39,.83):i==1?vec3(.61,.822,1.):vec3(.974,.917,.795);
       c+=bloom(p,strength[i],i==3?.78:1.,hue);
       if(i==0&&split>=0.&&split<1.){
          float r=length(p);
          c+=hue*.156*(1.-split)*g((r-.166*split)*568.);
       }
     }
     for(int i=0;i<meteorCount;i++){
       vec4 hit=meteors[i];
       float comet=hit.z;
       vec2 a=hit.xy+vec2(.193,.088),b=hit.xy-vec2(.251,.124);
       vec2 p=(uv0-mix(a,b,comet))*norm,d=normalize((a-b)*norm);
       float f=dot(p,d),edge=abs(dot(p,vec2(-d.y,d.x)));
       float m=hit.w*smoothstep(0.,.07,comet)*(1.-smoothstep(.65,1.,comet));
       float tail=g(edge*1181.)*g(f*8.14)*smoothstep(.0,.005,f);
       c+=vec3(.687,.853,1.)*m*(tail*2.19+4.2*g(length(p)*538.)+.091*g(length(p)*67.));
     }
     gl_FragColor=vec4(c,1.-sky);
   }`}),i=new se(r,o);i.frustumCulled=!1,i.renderOrder=4,e.add(i);const m=ie(5892),d=8106,c=new Float32Array(d*3);for(let h=0;h<c.length;h++)c[h]=m();const v=new oe().setAttribute("position",new H(c,3)),g={high:{value:0},ember:{value:.776},time:{value:0},wind:{value:0},power:{value:0},sky:{value:new q},frame:s.frame},l=new xe(v,new G({uniforms:g,transparent:!0,depthWrite:!1,blending:Ne,vertexShader:`uniform vec2 frame;
    uniform float time,wind,power,ember,high;
    varying float alpha,ratio,seed,fire,shape;
    varying vec2 trail;
    void main(){
      seed=fract(position.x*343.9+185.13*position.y);
      float clock=time+.107*sin(time*1.19)+.022*sin(time*3.81);
      float speed=.279+.23*seed;
      float t=clock*speed;
      vec3 drift=vec3(1.,-.131-.127*seed,.116+.913*high);
      vec3 w=position+vec3(1.,-.13-.056*seed,.086)*t+
          .033*vec3(sin(3.1*t+seed*21.),sin(5.3*t+seed*100.),cos(3.4*t+seed*34.));
      vec3 extent=vec3(16.,9.8,16.);
      vec3 eye=cameraPosition-vec3(441.,-549.,25.);
      vec3 local=(fract(w-eye/extent)-.5)*extent;
      vec3 at=eye+local;
      float blown=step(.782,fract(17.413*position.z+.231))*(1.-smoothstep(.0,.16,high));
      if(blown>.5){
        // Short, faster hops in the layer of loose powder above the track.
        vec3 edge=fract(w*vec3(1.682,.672,.81))-.5;
        at=vec3(edge.x*14.,.031+.083*seed+(.067+.163*wind)*pow(abs(sin(17.21*edge.x+seed*7.)),2.),2.99+edge.z*3.311);
        at.y+=smoothstep(1.63,4.27,abs(at.x))*.37;
        local=at-eye;
      }
      vec3 p=mat3(viewMatrix)*local;
      // At altitude the camera overtakes entrained flakes. The same
      // parcels stop streaming radially as it banks into camp.
      vec3 incoming=vec3((fract(position.xy+vec2(t*.478,-t*.061))-.5)*11.,-8.+8.*fract(position.z+clock*(.82+.217*seed)));
      p=mix(p,incoming,smoothstep(.0,.25,high));
      float z=max(.033,-p.z);
      float m=clamp(dot(p,p)/63.,0.,1.);
      vec2 tDir=mix((mat3(viewMatrix)*drift).xy,vec2(1.,-.18)+2.717*p.xy,high);
      trail=normalize(tDir+vec2(.0001,.0001));
      float radius=(.0051+wind*.014+pow(seed,4.)*.0139)*mix(1.,.611,blown);
      
      vec3 rel=at-vec3(-.47,.936,.357);
      float source=length(rel);
      float gate=1.-smoothstep(.852,1.212,length(vec2(-.47,.256)+rel.xy*clamp(.829/max(.021,rel.z),0.,1.)));
      fire=gate*ember*1.38/(.143+source*source);
      fire*=smoothstep(1.384,1.741,at.z);
      float flash=pow(.5+.5*sin(seed*692.4+6.11*time+at.z*13.),7.);
      shape=.707+1.731*flash;
      float size=radius*.5*frame.y*projectionMatrix[1][1]/z;
      gl_Position=projectionMatrix*vec4(p,1.);
      ratio=(3.56+wind*4.1)/(1.+2.6*smoothstep(13.,34.,size));
      gl_PointSize=clamp(size*3.114,1.83,56.);
      alpha=power*(.25+seed*.62)*(1.-m)*smoothstep(.16,1.5,size)*smoothstep(.124,.62,z);
      float ring=length(at.xz*vec2(.628,.672));
      float blocked=(1.-smoothstep(.978,1.183,ring))*smoothstep(.0,.129,1.536-at.y);
      float fade=max(high,1.-smoothstep(18.,60.,length(eye)));
      alpha*=(1.-.981*smoothstep(9.,59.,size))*(1.-blocked)*fade;
      alpha*=mix(smoothstep(.009,.116,at.y)*mix(1.,smoothstep(.119,.353,wind),blown)*
          (1.-smoothstep(.403,.494,abs(local.y/extent.y))),.87,high);
    }`,fragmentShader:`uniform vec3 sky;
    varying float alpha,ratio,seed,fire,shape;
    varying vec2 trail;
    void main(){
      vec2 p=(gl_PointCoord-.5)*vec2(2.,-2.);
      vec2 q=vec2(dot(p,trail),dot(p,vec2(trail.y,-trail.x))*ratio);
      vec3 ice=sky*vec3(1.13,1.341,1.641)*shape+vec3(1.14,.604,.214)*fire;
      gl_FragColor=vec4(ice,alpha*exp(-dot(q,q)*2.71));
    }`}));l.frustumCulled=!1;function f(h,u){const{camera:y}=h;s.frame.value.set(u.width,u.height);for(let k=0;k<4;k++)a.copy(n[k]).project(y),s.projected.value[k].set(.5+.5*a.x,a.z<1&&a.z>-1?.5+.5*a.y:7);(s.sky.value<.999||s.strength.value.lengthSq()>1e-5||s.meteorCount.value>0)&&t.renderer.render(e,y),g.power.value>1e-4&&(g.time.value=h.time,v.setDrawRange(0,Math.min(d,Math.floor(5680+4602*g.wind.value))),t.renderer.render(l,y))}function p(){v.dispose(),l.material.dispose(),r.dispose(),o.dispose(),e.clear()}return{u:s,physical:n,render:f,flakes:g,dispose:p,reset(){s.strength.value.set(0,0,0,0),s.sky.value=1,s.split.value=-1,s.meteorCount.value=0,n[0].set(0,2.244,0),g.wind.value=g.power.value=0}}}const Rn=`
precision highp sampler3D;
uniform sampler2D film;
uniform sampler3D weather;
uniform vec2 whiteout;
uniform float seconds;
vec4 reconstruct(){
  vec2 texels=vec2(textureSize(film,0));
  vec2 p=st*texels-.5;
  vec2 f=fract(p),r=1.-f;
  vec2 left=r*r*r/6.,right=f*f*f/6.;
  vec2 a=left+(4.-6.*f*f+3.*f*f*f)/6.;
  vec2 b=1.-a;
  vec2 low=(floor(p)+.5-left/a)/texels;
  vec2 high=(floor(p)+1.5+right/b)/texels;
  return mix(mix(texture2D(film,low),texture2D(film,vec2(high.x,low.y)),b.x),
             mix(texture2D(film,vec2(low.x,high.y)),texture2D(film,high),b.x),b.y);
}
void main(){
  vec4 fog=reconstruct();
  vec3 eye=cameraPosition-vec3(441.,-549.,25.);
  // Break the near gust into finer, wind-aligned strands at full
  // resolution. Carry the same parcels as groundDrift in world space.
  float wind=smoothstep(.08,.88,whiteout.x)*smoothstep(1.48,4.,eye.z)
            *(1.-smoothstep(8.,18.,length(eye)));
  if(wind>0.){
    vec3 p=eye+normalize(ray)*clamp((eye.z-1.4)*.49,.7,3.6);
    float t=seconds+.107*sin(seconds*1.19)+.022*sin(seconds*3.81);
    vec3 q=p*vec3(.104,.612,.234)-vec3(t*.658,seconds*.039,seconds*.082);
    vec2 twist=texture(weather,q).xy-.5;
    vec3 strand=q*vec3(1.64,6.35,1.83)+vec3(.06*twist.y,.38*twist.x,.03*seconds);
    vec2 dust=texture(weather,strand).xy-.5;
    // Perturb extinction, keeping both empty air and dense snow stable.
    float ripple=dot(dust,vec2(.72,.39))+.34*twist.y;
    fog*=1.+wind*(1.-fog.a)*ripple;
  }
  gl_FragColor=fog;
}`;function _n(t,e,n,s=[49e3,81e3,149e3,248e3,386e3,769e3]){const a=t.renderer,r=(l,f)=>new G({fragmentShader:`varying vec3 ray; varying vec2 st;
`+l,uniforms:f,vertexShader:`uniform float startDepth; varying vec3 ray; varying vec2 st;
    void main(){
      st=position.xy*.5+.5;
      ray=vec3((position.xy+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
      gl_Position=vec4(position.xy,startDepth,1.);
    }`,depthTest:!1,depthWrite:!1}),o=Ve(a.extensions.has("EXT_color_buffer_float")?Ie:Ue,!1),i={...n,startDepth:{value:0},clipRange:{value:new ee},distances:{value:null},worldColor:{value:null},level:{value:Number(t.quality)}},m=r(e,i),d=new oe;d.setAttribute("position",new Z([-1,-1,0,3,-1,0,-1,3,0],3));const c=r(Rn,{...n,film:{value:o.texture},startDepth:{value:0}});c.depthTest=!0,c.transparent=!0,c.premultipliedAlpha=!0,c.blending=Et,c.blendSrc=Wt,c.blendDst=Ot;const v=new se(d,m);v.frustumCulled=!1;function g(l,f){const{width:p,height:h}=f,{near:u,far:y}=l.camera;c.uniforms.startDepth.value=l.live&&l.u<-2?1-2*u*(y-218)/(218*(y-u)):-1;const k=[41e3,68e3,101e3,125e3,147e3,17e4][l.quality],A=Math.min(.91,Math.sqrt((l.live?Math.min(k,s[l.quality]):s[l.quality])/(p*h)));o.setSize(Math.max(1,Math.round(p*A)),Math.max(1,Math.round(h*A))),i.clipRange.value.set(l.camera.near,l.camera.far),i.distances.value=f.depthTexture,i.worldColor.value=f.texture,i.level.value=l.live?Math.min(2.5,l.quality):l.quality,v.material=m,a.setRenderTarget(o),a.render(v,l.camera),i.distances.value=null,i.worldColor.value=null,a.setRenderTarget(f),v.material=c,a.render(v,l.camera)}return{render:g,dispose:()=>{o.dispose(),m.dispose(),c.dispose(),d.dispose()}}}const Nn=`uniform sampler2D distances;
uniform vec2 clipRange;
uniform float level;
uniform float bank;
uniform float wick,airAmount;
uniform vec4 coalSource;
uniform vec2 whiteout;
// Spindrift is a volume with its own wind shear. The fastest flakes
// are well above the ground. Warm forward scatter comes from the fire and
// the vestibule and the upper plume catches the cold light of the sky.
vec4 groundDrift(vec3 eye,vec3 dir,float stop){
  float gust=whiteout.x;
  if(gust<.001||eye.z<1.12||eye.y>18.)return vec4(0.);
  float closest=dot(vec3(0.,.86,3.16)-eye,dir);
  // Integrate the same sheet of powder on both sides of a silhouette.
  // Clip only the final interval at the surface. Moving a guyline across
  // a ray must not move the samples between the camera and the line.
  float lo=max(.12,closest-5.3),hi=closest+5.3;
  if(dir.z<-.1){
    lo=max(lo,(8.55-eye.z)/dir.z);
    hi=min(hi,(1.11-eye.z)/dir.z);
  }
  if(min(stop,hi)<=lo)return vec4(0.);
  float count=10.+floor(level*2.4);
  float stepLength=(hi-lo)/count;
  float clock=seconds+.107*sin(seconds*1.19)+.022*sin(seconds*3.81);
  float opacity=0.;
  vec3 radiance=vec3(0.);
  for(int j=0;j<22;j++){
    if(float(j)>=count)break;
    float start=lo+float(j)*stepLength;
    float dx=min(stepLength,stop-start);
    if(dx<=0.)break;
    vec3 p=eye+dir*(start+.5*dx);
    if(p.y<-.47||p.y>3.87||p.z<1.02||p.z>8.55)continue;
    float ground=p.y-.059*max(0.,abs(p.x)-1.63);
    float lift=clamp(ground*.794,0.,1.);
    // A long rolling front breaks up into several finer filaments.
    vec3 a=p*vec3(.0301,.197,.098)-vec3(clock*.166,seconds*.024,seconds*.037);
    vec2 billow=turbulence(a);
    float y=ground+.572*(billow.x-.5)+.11*(billow.y-.5);
    vec3 b=vec3(p.x*.104,y*.612,p.z*.234)-vec3(clock*.658,seconds*.039,seconds*.082);
    vec2 curl=turbulence(b+.092*billow.y);
    float roll=y+.187*(curl.x-.53);
    vec2 fine=turbulence(b*vec3(2.01,2.6,2.15)+.093*curl.x+vec3(-seconds*.113,.0,seconds*.019));
    float layer=exp(-max(0.,roll-.118)*1.42);
    float deck=g((roll-.198)/.213)+.54*g((roll-.661-.263*billow.y)/.219);
    float vein=smoothstep(.263,.799,dot(vec3(.547,.35,.25),vec3(billow.x,curl.y,fine.x))-.029);
    float curtain=.196+.786*g((roll-.921-.304*curl.x)/.662);
    float rho=(.311*layer+.436*deck+.406*curtain*(.139+gust))*vein;
    rho*=.356+.731*curl.x+.386*fine.y;
    rho*=smoothstep(1.11,1.95,p.z)*(1.-smoothstep(4.7,8.55,p.z));
    rho*=smoothstep(-.309,.066,ground)*(1.-smoothstep(1.69,3.61,ground));
    float tau=1.-exp(-rho*gust*dx*1.06);
    vec3 emitter=p-vec3(-.46,.969,.37);
    vec3 col=vec3(.059,.119,.205)*(.631+.511*fine.x+.304*lift);
    vec3 byFire=p-coalSource.xyz;
    col+=vec3(1.,.31,.056)*coalSource.w*.712/(.58+dot(byFire,byFire)*3.78);
    col+=vec3(.896,.323,.079)*wick*exp(-.273*dot(emitter,emitter))*(1.-smoothstep(.534,1.73,abs(p.x)));
    col+=vec3(.083,.137,.193)*deck*smoothstep(.518,.846,fine.x);
    radiance+=col*(1.-opacity)*tau;
    opacity+=(1.-opacity)*tau;
  }
  return vec4(radiance,opacity);
}
// The traverse cuts through a windward cloud bank. Near wisps move
// quickly across the field of view. Distant folds expose the next ridge.
vec4 lenticular(vec3 dir,float stop){
  float cover=whiteout.y;
  if(cover<.0001||stop<=.13)return vec4(0.);
  float farEdge=min(358.,stop);
  float samples=14.+floor(2.*level);
  float sum=0.;
  vec3 light=vec3(0.);
  float phase=pow(sat(.5+.5*dot(dir,sunbeam)),9.);
  vec3 silver=mix(vec3(.089,.146,.241),vec3(.317,.384,.449),day());
  silver+=keyLight*(.063+.249*phase);
  for(int i=0;i<24;i++){
    if(float(i)>=samples||sum>.99)break;
    float t=(float(i)+.5)/samples;
    float depth=.1+t*(.082+.918*t)*farEdge;
    vec3 p=cameraPosition+dir*depth;
    vec3 loc=p*vec3(.00128,.00361,.00173)-seconds*vec3(.016,.0034,.003);
    vec2 broad=turbulence(loc);
    vec2 heart=turbulence(3.291*loc+.057*broad.y);
    vec2 wisp=turbulence(8.901*loc+.19*heart.x-vec3(seconds*.033,.0,.0));
    float strand=.513*broad.x+.273*heart.y+.19*wisp.x+.132*heart.x;
    float density=smoothstep(.519,.738,strand);
    float altitude=p.y+74.*(broad.y-.51)+34.*(heart.x-.46);
    // Leave holes beneath the two banks. The peaks and the lit tent
    // remain legible between the tongues of windblown cloud.
    float layer=g((altitude+207.+.13*(p.z-351.))/67.)+.613*g((altitude+429.+.23*(p.x-393.))/41.);
    float cut=smoothstep(.11,.387,.433*heart.x+.482*broad.y+.178*wisp.y-.163);
    float ribbon=exp(-12.*abs(.453-strand+.064*heart.x));
    float streak=exp(-13.*abs(.511-wisp.y));
    float extinction=(.000226+.0057*density+.0018*ribbon+.0021*streak*density+.0127*layer*(.19+.81*cut))*
                       (.31+.77*cover);
    float opacity=1.-exp(-extinction*cover*farEdge*(.082+1.836*t)/samples);
    vec3 c=silver*(.149+.415*cut+.278*heart.x+.183*streak+.117*ribbon);
    c+=skyLight*(.236+.362*streak)*density;
    c*=mix(.327,1.084,smoothstep(.236,.654,strand));
    light+=c*opacity*(1.-sum);
    sum+=opacity*(1.-sum);
  }
  return vec4(light,sum);
}
// Single-scattering from the lantern through the curved vestibule. The
// lamp is about half a metre off axis and the zipper rim clips its cone.
vec4 suspended(vec3 o,vec3 d,float limit){
 const vec3 source=vec3(-.47,.936,.357);
 float closest=dot(source-o,d);
 float gap=length(o+max(0.,closest)*d-source);
 if(limit<.01||gap>6.4||closest< -3.||length(o)>87.)return vec4(0.);
 float a=max(0.,closest-4.7),b=min(limit,closest+6.4);
 if(a>=b)return vec4(0.);
 float strength=0.,mass=0.;
 float visible=(1.-smoothstep(41.,87.,length(o)))*smoothstep(-.711,.91,o.z);
 float wind=.241*seconds;
 float count=8.+2.*level;
 for(int i=0;i<18;i++){
   float u=(float(i)+.5)/count;
   if(u>=1.)break;
   float dx=(b-a)/count;
   vec3 p=o+d*(a+u*(b-a));
   vec3 off=p-source;
   float r2=dot(off,off);
   float ratio=clamp(.861/max(.012,off.z),.0,1.);
   vec2 aperture=(source.xy+off.xy*ratio-vec2(.0,.68))/vec2(.84,.602);
   float doorway=1.-smoothstep(.824,1.12,length(aperture));
   float f=mix(.871,doorway,smoothstep(1.04,1.47,p.z));
   float curtain=exp(-.409*r2)*smoothstep(.52,1.84,p.z);
   if(p.z<-.9||p.y<-.46||r2>26.)continue;
   vec3 micro=p*vec3(.14,.294,.193)-vec3(wind,.067*seconds,.025*seconds);
   vec2 wisps=turbulence(micro);
   float ground=g((p.y-.21+.09*wisps.x)/.466)*smoothstep(.96,1.73,p.z);
   float particles=.173+.511*wisps.x+.472*smoothstep(.381,.761,wisps.y);
   float density=(.00418+.0102*curtain+.0216*ground)*(.833+4.13*squall)*particles;
   float cosine=dot(d,off)*inversesqrt(r2+.008);
   float phase=.614+.211*sq(cosine)+.787*pow(sat(-cosine),5.);
   strength+=density*phase*dx*f/(.077+r2);
   mass+=density*dx*exp(-.119*r2);
 }
 vec3 scattered=vec3(1.081,.526,.164)*strength*wick*1.761;
 scattered+=mass*vec3(.029,.061,.121);
 return vec4(scattered*visible,clamp(mass*.86*visible,0.,.21));
}
// Aerosol lifted from a summit streams horizontally in the lee. Integrate
// in a short interval near the ridge, clipped at the first opaque wall.
vec4 stream(vec3 pos,vec3 d,float stop,float span,float phase,float jitter){
 vec3 across=normalize(vec3(-.594,.102,-.815));
 vec3 up=normalize(vec3(0.,1.,.125));
 vec3 side=normalize(cross(up,across));
 vec3 center=pos+across*(.316*span);
 vec3 v=center-cameraPosition;
 float t=dot(d,v);
 if(t<1.||t>stop+span*.53||length(d*t-v)>span*.752)return vec4(0.);
 float a=max(0.,t-.533*span),b=min(stop,t+.533*span);
 if(b<=a)return vec4(0.);
 float mass=0.;
 float steps=8.+2.*level;
 for(int j=0;j<18;j++){
   float u=(float(j)+jitter)/steps;
   if(u>=1.)break;
   vec3 q=(cameraPosition-pos+d*mix(a,b,u))/span;
   float x=dot(q,across),y=dot(q,up),z=dot(q,side);
   float h=.031+.069*x;
   if(x<-.162||abs(y)>.39||abs(z)>.51)continue;
   vec3 p=vec3(.981*x,1.336*y,1.164*z);
   vec2 large=turbulence(p-vec3(seconds*.031,seconds*.00386,phase));
   vec2 curl=turbulence(p*vec3(2.17,3.37,2.98)-vec3(seconds*.079,phase*.71,.013*seconds)+.124*large.x);
   float ridge=y+.091*(large.y-.49)+.081*(curl.x-.479)+.016;
   float envelope=exp(-sq(ridge/max(.027,h))-.74*sq(z/(.091+.143*x)));
   float roll=smoothstep(.321,.771,large.x*.461+curl.x*.391+.217*curl.y+.104*large.y);
   mass+=envelope*(.083+roll)*smoothstep(-.067,.031,x)*(1.-smoothstep(.112,.776,x));
 }
 float opacity=1.-exp(-4.16*mass*(b-a)/(steps*span));
 vec3 scatter=keyLight*vec3(.397,.388,.441)+skyLight*1.151+vec3(.09,.184,.291)*dark();
 return vec4(scatter*opacity,opacity);
}
vec4 spray(vec3 dir,float dest,float jitter){
 vec4 fine=stream(vec3(897.,-245.,-1098.),dir,dest,397.,.361,jitter);
 if(cameraPosition.y> -421.){
   vec4 north=stream(vec3(-298.,276.,532.),dir,dest,421.,.421,jitter);
   vec4 crown=stream(vec3(.0,.6,.0),dir,dest,286.,.731,jitter);
   vec4 chip=stream(vec3(55.,-75.,-215.),dir,dest,197.,.128,jitter);
   float weight=smoothstep(-421.,-314.,cameraPosition.y);
   fine+=north*(1.-fine.w)*weight;
   fine+=crown*(1.-fine.w)*weight;
   fine+=chip*(1.-fine.w)*weight;
 }
 return fine;
}
float water(vec3 p,float t){
 vec3 q=p*vec3(.00031,.000413,.000278)-vec3(t*.0027,.0021*t,t*.000717);
 vec2 large=turbulence(q*.386);
 vec2 b=turbulence(q+large.x*.019);
 vec2 c=turbulence(q*2.79+vec3(.005*t,.017*b.y,0.));
 float base=.431*large.x+.303*b.x+.176*c.x+.09*c.y;
 float y=(p.y+725.-bank*485.-squall*411.)/599.;
 float shape=abs(y+(large.x-.48)*.781);
 float mask=.453+.047*shape+.149*shape*shape;
 float at=base-mask+.037*bank+.108*squall;
 if(at<-.058)return 0.;
 float filaments=turbulence(q*7.19+vec3(t*.0006,b.x*.11,c.x*.046)).x-.5;
 return smoothstep(-.032,.137,at+.105*filaments);
}
// A bank of mist sits over the ford below the treeline. Integrate its
// vertical falloff along the ray to each distant face. Near branches
// receive their own short-range scattering in the woodland material.
uniform mat3 localNorth;
vec4 riverMist(vec3 direction,float distanceToFace){
   if(treeEye.y>38.||treeEye.z< -64.)return vec4(0.);
   vec3 rayLocal=localNorth*direction;
   float dx=min(86.,distanceToFace)/14.;
   float mass=0.;
   for(int j=0;j<14;j++){
     vec3 q=treeEye+rayLocal*(dx*(float(j)+.5));
     float height=max(0.,q.y-.928);
     float cool=exp(-.094*height);
     float deck=1.-smoothstep(12.,34.,height);
     float slope=smoothstep(-57.,15.,q.z);
     float bank=smoothstep(13.5,32.,q.z);
     float vapor=.026+.02*turbulence(q*.041+vec3(.013*seconds,.14,.28)).x;
     mass+=dx*deck*(vapor*slope*cool+.872*bank*bank);
   }
   float cover=1.-exp(-mass);
   return vec4(valleySky(rayLocal)*cover,cover);
}
void main(){
 float z=texture2D(distances,st).r;
 float dist=clipRange.x/(1.-z*(1.-clipRange.x/clipRange.y))*length(ray);
 if(treeEye.y<50.&&treeEye.z> -58.&&treeEye.z<64.&&dist<207.){
   gl_FragColor=vec4(0.);return;
 }
 vec3 dir=normalize(ray);
 float dest=min(13900.,dist);
 float highest=202.+bank*528.+squall*765.;
 float top=(highest-cameraPosition.y)/(abs(dir.y)<.00001?.00001:dir.y);
 float bottom=(-2120.-cameraPosition.y)/(abs(dir.y)<.00001?.00001:dir.y);
 float a=max(2.,min(top,bottom)),b=min(dest,max(top,bottom));
 vec4 fog=riverMist(dir,dest);
 if(fog.a>.99997){gl_FragColor=fog;return;}
 vec3 site=cameraPosition-vec3(441.,-549.,25.);
 // Reserve stochastic offsets for the remote cloud deck. In front of
 // the tent the wind field itself supplies all the fine detail.
 float farCloud=smoothstep(87.,216.,length(site))*(1.-smoothstep(.0,.12,whiteout.y));
 float jitter=mix(.5,dice(gl_FragCoord.xy),farCloud);
 fog+=groundDrift(site,dir,dest)*(1.-fog.w);
 fog+=lenticular(dir,dest)*(1.-fog.w);
 fog+=suspended(site,dir,dest)*(1.-fog.w);
 if(dest>96.)fog+=spray(dir,dest,jitter)*(1.-fog.w);
 // There is no visible distant cloud left through dense foreground snow.
 if(a>=b||fog.a>.997){gl_FragColor=airAmount*fog;return;}
 float dt=b-a;
 float num=16.+level*6.+7.*smoothstep(390.,3100.,dt);
 float gap=1./num;
 vec3 sun=sunbeam;
 float glow=pow(sat(dot(dir,sun)),6.);
 float edge=pow(sat(dot(dir,sun)),34.);
 vec3 warm=keyLight*(.062+.311*glow+.334*edge);
 float t=seconds;
 vec3 sum=vec3(0.);
 float through=1.;
 vec3 cool=mix(vec3(.012,.031,.063),skyLight*.783,smoothstep(.03,.45,clockSun));
 vec3 dust=scatter(dir)*mix(.53,.781,smoothstep(.06,.39,clockSun));
 for(int i=0;i<54;i++){
    float u=(float(i)+jitter)*gap;
    if(u>=1.||through<.023)break;
    float r=a+u*(.43+.57*u)*dt;
    vec3 p=cameraPosition+dir*r;
    float rho=water(p,t);
    if(rho<.006)continue;
    float ds=dt*(.43+1.14*u)*gap;
    float front=smoothstep(47.,462.,r);
    float alpha=(1.-exp(-ds*(.001047+.00582*squall)*rho))*front;
    float vis=water(p+sun*(112.+jitter*36.),t);
    float scatter0=exp(-2.21*vis);
    float diff=clamp(.47+.65*(rho-vis),.08,1.);
    float height=smoothstep(-1539.,32.,p.y-365.*bank);
    vec3 lighting=cool*(.214+.83*height+.66*diff)+warm*(.42+.73*height)*(.129+scatter0)*(.27+.73*diff);
    vec3 rgb=mix(dust,lighting,exp(-.000164*r));
    sum+=through*rgb*alpha;
    through*=1.-alpha;
 }
 gl_FragColor=airAmount*(fog+(1.-fog.a)*vec4(sum,1.-through));
}
`,Vn=`varying vec3 point,face;
varying vec4 baked;
uniform sampler2D granite,scar,firn,grain,stoneDepth,stoneSurface;
uniform float typeID,groundPixel;
vec3 stoneMap(sampler2D map,vec3 q,vec3 k){
 return texture2D(map,q.zy).rgb*k.x+texture2D(map,q.xz).rgb*k.y+texture2D(map,q.xy).rgb*k.z;
}
vec3 bumpMap(sampler2D map,vec3 p,vec3 k){
 vec2 a=texture2D(map,p.zy).xy*2.-1.;
 vec2 b=texture2D(map,p.xz).xy*2.-1.;
 vec2 c=texture2D(map,p.xy).xy*2.-1.;
 return vec3(0.,a.y,a.x)*k.x+vec3(b.x,0.,b.y)*k.y+vec3(c,0.)*k.z;
}
void main(){
 vec3 v=cameraPosition-point;
 float d=length(v);v/=max(.001,d);
 vec3 n=normalize(face);
 vec3 geometric=normalize(cross(dFdx(point),dFdy(point)));
 if(dot(n,geometric)<0.)geometric=-geometric;
 float plume=step(1.5,typeID),valley=1.-step(.5,typeID);
 // Limit the face-normal contribution for triangles smaller than one
 // projected pixel. Filter the snow boundary before it reaches the lens.
 float footprint=d*groundPixel;
 float farMask=smoothstep(.39,2.84,footprint);
 float ragged=(valley*.207+.389*(1.-plume))*(1.-.84*farMask);
 n=normalize(mix(n,geometric,ragged));
 vec3 k=n*n;k*=k;k/=dot(k,vec3(1.));
 // Prevailing wind and elevation control the snowline. Vertical ice
 // runnels and intersecting cracks survive down to fingertip distance.
 vec2 macro=texture(weather,point*vec3(.0013,.00061,.0013)).xy;
 vec2 flutes=texture(weather,point*vec3(.013,.00117,.013)+.023*macro.y).xy;
 vec3 strike=point+vec3(.214*point.y,-.337*point.z+.151*point.x,-.179*point.y);
 vec2 rifts=texture(weather,strike*vec3(.031,.0145,.031)+.017*flutes.x).xy;
 float fir=mix(1.,smoothstep(-2570.,-1470.,point.y+360.*(macro.x-.5)),valley);
 float crack=(flutes.y-.5)*.51+(rifts.y-.43)*.41;
 float fracture=smoothstep(.58,.873,crack+.17*macro.x+.35*flutes.x);
 float frost=(macro.x-.5)*.47+.24*(flutes.x-.5)+.19*(rifts.x-.5);
 vec3 r=point+vec3(.12*point.y,.17*point.z-.23*point.x,.043*point.y);
 // Resolve cracks at the size of a rock face, then at the size of
 // a single slab. Avoid fetching metre-scale maps a kilometre away.
 vec3 quarry=r*vec3(.00188,.00124,.00188)+.079*macro.x;
 vec3 strata=strike*vec3(.00823,.00512,.00823)+vec3(.0,-.07*(flutes.y-.51),-.0011*point.y);
 vec3 farColor=stoneMap(granite,quarry,k);
 vec3 midColor=stoneMap(granite,strata,k);
 float mineral=dot(farColor,vec3(.26,.57,.17))*.936+midColor.g*.792;
 vec3 g1=bumpMap(scar,quarry,k);
 vec3 g2=bumpMap(scar,strata,k);
 vec3 bedding=stoneMap(stoneSurface,strata,k);
 float cavity=stoneMap(stoneDepth,strata,k).r;
 float split=1.-smoothstep(.314,.572,cavity+.119*(rifts.x-.46));
 float scarp=1.-smoothstep(.418,.912,bedding.r);
 float fissure=1.-smoothstep(.0,.066+.31*fwidth(flutes.x),abs(flutes.x-.397+.064*(rifts.x-.51)));
 float ledges=smoothstep(.311,.773,rifts.y+.244*(flutes.x-.41));
 vec3 rough=g1*1.127+g2*1.216;
 vec3 cliff=normalize(n+rough*(.733+.27*valley));
 float cloudEdge=valley*.12+smoothstep(-240.,100.,point.y)*.07;
 float angle=n.y-.045*n.x+cliff.y*.37+.28*rough.y+1.61*frost+fracture*.211+cloudEdge;
 float soften=.107*farMask+min(.099,.16*fwidth(angle));
 float at=smoothstep(.712-soften,.84+soften,angle+min(.12,.24*(mineral-1.)));
 float south=smoothstep(-.36,.27,-n.x+macro.y*.18-.086);
 float trail=smoothstep(.723-soften,.836+soften,angle+south*.23+.37*flutes.x+.18*rifts.y+.16*cloudEdge);
 // Ice builds on the ledges and in long dark runnels. Wind strips
 // the projecting ribs. The small occlusions are scanned rock cavities.
 float access=sightLine.x;
 float runout=smoothstep(.503,.712,.913*flutes.x+.258*rifts.y+.324*cliff.y+.19*macro.y-.297);
 float ledge=angle+.177*trail+.131*split+.091*runout+.042*south+.213*(ledges-.523);
 float pack=smoothstep(.486-soften,.738+soften,ledge);
 float snow=mix(max(at,max(pack,.68*runout*trail)),1.,plume)*fir;
 snow*=.901+.099*smoothstep(.04,.31,access);
 float a=sat(baked.z);
 float ao=sat((pow(a,1.817)*.964+.036)*(.78+.39*baked.w));
 float coverLight=mix(.967,1.,macro.x);
 vec3 rock=mix(vec3(.063,.074,.087),vec3(.321,.296,.271),sat((baked.w*.42+.37*macro.x+.54*flutes.x)-.27));
 rock*=pow(max(.02,mineral),2.61)*(.761+.254*rifts.x+.183*flutes.y)*(.55+.45*sat(1.-fracture));
 rock*=mix(.59,1.,fir);
 rock*=max(.113,1.-.519*split-.468*scarp);
 rock*=mix(vec3(.658,.728,.866),vec3(1.,.923,.821),macro.x);
 rock*=1.-.371*fissure-.094*(1.-ledges);
 rock=clamp(rock,.009,.483);
 vec3 frostScale=mix(vec3(.031),vec3(.164),plume);
 vec3 drift=bumpMap(grain,point*frostScale*.516,k)*.512;
 float iceCoeff=stoneMap(firn,point*.023,k).r;
 vec3 frostN=normalize(n+.53*drift+.17*rough);
 vec3 textureSnow=mix(vec3(.219,.431,.551),vec3(.94,.991,1.046),sat(.47+.55*frostN.y+.19*flutes.x));
 textureSnow*=.483+.416*iceCoeff+.088*(rifts.y-.49);
 textureSnow*=mix(vec3(.574,.696,.874),vec3(.944,1.,1.),smoothstep(-.231,.73,frostN.y));
 vec3 normal=normalize(mix(cliff,frostN,snow));
 // Radiance at two solar positions is traced on the full relief. World
 // normals supply detail within each sampled face. The sky and inter-
 // reflection stay in separate channels through the dusk transition.
 float night=1.-smoothstep(.191,.433,clockSun);
 vec3 key=normalize(mix(sunbeam,moon,night));
 vec3 azure=normalize(vec3(-.82,.421,.46));
 float lit=sightLine.z;
 float fill=sightLine.w;
 float sky=sightLine.y;
 float open=.057+.943*access;
 float slope=sat(dot(normal,key));
 float soft=sat(dot(normal,azure));
 float twilight=night*(1.-.83*squall);
 vec3 sun=keyLight+vec3(.311,.569,.898)*twilight;
 vec3 rim=skyLight*vec3(.932,1.073,1.117)+vec3(.073,.142,.254)*twilight;
 vec3 direct=sun*(.789*lit*slope+.211*roomHeat.a/1.32);
 direct*=mix(.816,1.,plume)*(1.-.294*split*(1.-snow));
 float warm=1.-night;
 vec3 bounce=roomHeat.rgb*sun/vec3(1.,.499,.182);
 bounce+=roomSky.rgb*rim/vec3(.43,.653,1.);
 vec3 indirect=skyLight*(sky+.041)*(.51+.519*sat(normal.y+.36));
 indirect+=rim*(.56*fill*soft+.31*max(0.,roomSky.a-.53*sky));
 indirect+=bounce*mix(1.04,.89,plume);
 // Multiple scattering within wind-packed snow fills the shaded side
 // of a cornice with a colder, less directional glow.
 float depth=1.-smoothstep(.36,.833,slope);
 vec3 subsurface=sun*(.037+.059*plume)*lit+vec3(.051,.164,.313)*depth*(.11+.23*sky+.67*roomSky.a);
 subsurface*=vec3(.72,.891,.991)*mix(.55,1.,day());
 vec3 radiance=mix(rock,textureSnow,snow)*(direct+indirect)*coverLight;
 radiance+=subsurface*snow;
 // Roughness and dielectric Fresnel from the rock and crushed ice.
 vec3 h=normalize(v+key);
 float gloss=mix(clamp(bedding.g,.43,.786),.519,snow);
 vec3 reflectance=mix(vec3(.041),vec3(.022),snow);
 radiance+=sun*lit*microfacet(normal,key,v,reflectance,gloss,.029)*.986;
 radiance+=rim*fill*microfacet(normal,azure,v,reflectance,gloss,.071)*.744;
 float glitter=pow(sat(dot(h,normalize(frostN+drift*.42))),293.);
 radiance+=snow*glitter*sun*lit*.173*(1.-farMask);
 radiance*=mix(.361,1.,open)*(.816+.184*ao);
 radiance+=skyLight*vec3(.021,.036,.054)*access;
 if(d<48.&&plume>.5){
   float drop=dot(v,normalize(frostN+drift*.31));
   float rim=pow(sat(1.-drop),4.);
   float ice=stoneMap(firn,point/1.021,k).r;
   radiance*=.611+.481*ice;
   radiance+=rim*(.131*skyLight+.071*lit*keyLight);
   float detail=stoneMap(grain,point/.164,k).r;
   radiance+=pow(sat(detail+.08),14.)*sat(normal.y)*sat(.61+dot(n,sunbeam))*keyLight*.54;
   if(length(point)<13.){
      // Soft contact, oblique shadow and tracks pressed into the last col.
      vec2 loc=point.xz;
      vec2 along=normalize(sunbeam.xz);
      float forward=-dot(along,loc);
      float slide=dot(vec2(along.y,-along.x),loc);
      float penumbra=.133+max(0.,forward)*.052;
      float shade=g(slide/(.204+penumbra))*smoothstep(-.109,.149,forward)*(1.-smoothstep(4.,13.,forward));
      float contact=g(length(loc)/.41)*.67;
      vec2 local=mat2(-.4561,.89,-.89,-.4561)*loc;
      for(int foot=0;foot<2;foot++){
         float j=float(foot)*2.-1.;
         vec2 v=local-vec2(.155*j,.136*j+.05);
         vec2 z=mat2(.976,.216*j,-.216*j,.976)*v;
         float shoe=length(vec2(z.x,max(0.,abs(z.y)-.092)));
         float rim=g((shoe-.09)*102.);
         contact+=.741*g(shoe/.119);
         radiance*=1.-.612*g(shoe/.068)+.172*rim*(.23+detail);
      }
      radiance*=1.-.663*sat(shade*.852+contact*.77);
      if(loc.x<.04){
        float stride=floor((loc.x-.045)/.389);
        float z=loc.y-.139*loc.x-.331*sin(loc.x*.81)+.113*cos(stride*3.14159);
        vec2 sole=vec2(fract((loc.x-.045)/.389)-.5,z/.159);
        float tread=length(vec2(sole.x*1.2,sole.y))+.058*cos(loc.x*221.);
        radiance*=1.+(.091*g((tread-.55)/.071)-.37*(1.-smoothstep(.255,.53,tread)))*(1.-smoothstep(4.,11.,-loc.x));
      }
   }
 }
 gl_FragColor=vec4(haze(radiance,point),1.);
}
`,In=`attribute vec2 patina;
varying vec3 point,face;
varying vec4 baked;
void main(){
 point=(modelMatrix*vec4(position,1.)).xyz;
 face=mat3(modelMatrix)*normal;
 baked=vec4(uv,patina);
 vec4 viewPoint=modelViewMatrix*vec4(position,1.);
 gl_Position=projectionMatrix*viewPoint;
}
`,Un=`// Emissive sheets above the icefield, evaluated along successive vertical
// planes. A magnetic field tilted off the local up axis carries the rays.
uniform vec4 australis; // intensity, drift, echo, phase
vec3 polarLight(vec3 dir){
  float elevation=dir.y/max(.31,length(dir.xz));
  vec2 north=normalize(dir.xz+vec2(.000001));
  const mat2 turn=mat2(.894,.448,-.448,.894);
  vec2 bearing=turn*north;
  float t=australis.y,answer=australis.z,phase=australis.w;
  float S=sin(t*.36+phase);
  float field=dot(bearing,vec2(.47,-.12));
  vec3 sum=vec3(0.);
  // Low emissions are sharp green. Oxygen and nitrogen change the colour
  // higher up the same folds. The two distant bands drift at different speeds.
  for(int j=0;j<2;j++){
    float k=float(j);
    float drift=t*(.071-.107*k);
    vec2 p=bearing*(1.+k*.87)+vec2(-drift*.1,drift*.43);
    vec2 m=turbulence(vec3(p*.094,.031*t+phase));
    float bend=(m.x-.5)*.19+(m.y-.5)*.087;
    float bow=10.4*p.y+4.*p.x+.48*sin(17.*p.x+drift)+drift*1.28;
    bend+=.063*sin(bow)+.016*cos(2.01*bow);
    float base=.17+.123*k+.041*S+.065*sin(5.*p.y+drift+4.*p.x)+bend;
    float wave=g(3.7*(bearing.y+.74*cos(.92*t+phase)));
    float power=(.258+1.15*m.y*m.y+.43*wave)*(1.21-.53*k);
    power*=1.+answer*(.86+1.76*wave);
    float vertical=elevation-base;
    vec2 foot=p+vec2(.028,-.127)*vertical;
    vec2 cut=turbulence(vec3(.457*foot.x,.363*foot.y+t*.014,k*.36+t*.006));
    float offset=vertical+.053*(cut.x-.5);
    float lateral=dot(foot,vec2(.231,.947))+.042*sin(t*.47+10.*p.y)+.018*cut.y;
    float beams=turbulence(vec3(.162*k+.029*t,lateral*.881,.21)).r;
    float hair=turbulence(vec3(lateral*2.713,.019*t,.732)).y;
    float streaks=pow(1.74*max(.15,.53*beams+.47*hair),2.9);
    float luminous=mix(.42+streaks*.715,.94,smoothstep(.049,.343,vertical));
    vec3 emissive=vec3(0.);
    for(int i=0;i<9;i++){
       float f=(float(i)+.5)/9.-.5;
       vec2 q=foot*(1.+f*.21)+vec2(f*.034,0.);
       vec2 glow=turbulence(vec3(q*.518,.471+.03*t+.046*k));
       float wavelet=glow.y-.5+.67*(cut.y-.5);
       float altitude=offset-.068*f+.056*wavelet;
       float z=max(altitude,0.);
       if(altitude<-.071||altitude>.78)continue;
       vec2 ray=turbulence(vec3(1.674*q.x,1.158*q.y+.019*t+.168*wavelet,.049*k+.013*t));
       float veil=pow(clamp(.54*glow.x+.16*ray.y+.61*ray.x,0.,1.3),2.82);
       float raylet=(.2+veil)*smoothstep(-.033,.011,altitude);
       vec3 lower=vec3(.024,1.11,.477)*(1.+.5*k)*exp(-15.5*z);
       vec3 edge=vec3(.124,1.21,.518)*g(altitude*54.)*.58;
       vec3 upper=mix(vec3(.051,.289,.697),vec3(.71,.128,.61),smoothstep(.045,.31,z+k*.069+field*.026));
       emissive+=raylet*(edge+lower+upper*g((z-.077)*5.71)*.64);
    }
    vec3 haze=vec3(.003,.034,.041)*g((vertical-.026)*5.9);
    sum+=(emissive*.052*luminous+haze*.721)*power;
  }
  return sum*smoothstep(.012,.164,elevation)*(1.-smoothstep(.72,1.23,elevation))*australis.x;
}
`,Bn=`float stars(vec2 p,float width,float cut){
 vec2 a=floor(p);
 float chance=dice(a);
 vec2 st=fract(p)-.5-.93*(vec2(dice(a+90.1),dice(a-129.4))-.5);
 float z=width*max(.093,length(fwidth(p)));
 float r=length(st)/min(z,.48);
 return step(cut,chance)*(.49+2.24*pow(dice(a-28.1),6.))*exp(-r*r);
}
void main(){
 vec3 v=normalize(ray);
 float edge=smoothstep(-.086,.513,v.y);
 float solar=dot(v,sunbeam);
 float ca=sat(.5+.5*solar);
 vec3 black=mix(vec3(.021,.043,.077),vec3(.00036,.00117,.0036),min(1.,1.28*edge));
 vec3 color=mix(scatter(v),vec3(.018,.081,.207),.96*sqrt(edge));
 color=mix(color,black,dark());
 color+=vec3(.826,.359,.118)*dawn()*g((v.y-.02)*17.27)*(.148+.721*ca*ca);
 float disc=length(v-sunbeam);
 float glow=dawn();
 color+=keyLight*glow*pow(ca,10.)*(.51*g((v.y+.021)*7.8)+.021);
 color+=keyLight*((.00131/(.000056+disc*disc))+142.*(1.-smoothstep(.0058,.00664,disc)));
 color+=keyLight*(.19+.63*pow(ca,9.))*g((v.y+.023)*16.)*glow;
 // Ice haze over the horizon.
 vec2 az=vec2(atan(v.z,v.x),asin(v.y));
 vec3 z=v/max(v.y+.052,.013);
 vec3 p=z*vec3(.092,.227,.184)+vec3(0.,.105,0.)+vec3(-seconds*.001,0.,seconds*.0007);
 p+=.412*vec3(v.x+.531*v.z,v.y,v.z-.484*v.x);
 vec2 broad=turbulence(.41*p);
 p.xz+=vec2(.06,-.076)*(broad.x-.5);
 vec2 grain=turbulence(p*1.42+.15*broad.x);
 vec2 band=turbulence(p*vec3(3.36,2.3,5.3)+.048*grain.x);
 vec2 high=turbulence(p*vec3(11.77,7.31,15.72)+.071*band.x);
 float density=smoothstep(.491,.784,.561*broad.x+.301*grain.x+.137*band.x+.121*(band.y-.6)+.083*high.y);
 float mask=smoothstep(-.012,.093,v.y)*(1.-smoothstep(.45,1.,v.y));
 vec3 ice=skyLight*(.989+.57*broad.x)+keyLight*(.089+.172*pow(ca,2.)+.69*pow(ca,24.));
 color=mix(color,ice,density*.358*mask*(1.-.736*dark()));
 // Fine stars with a band of dust and an occasional bright meteor.
 float y=abs(dot(normalize(vec3(.513,-.834,-.191)),v));
 vec2 halo=turbulence(v*.97);
 float milky=g(y*13.+halo.y-.5)+.49*g(y*4.1);
 vec2 grains=turbulence(v*4.58+halo.x*.2);
 vec2 galactic=turbulence(v*14.2+.113*grains.x);
 float granular=.554*halo.x+.331*grains.x+.361*galactic.y-.113;
 float dustlane=g(37.*y+.21+1.94*(halo.y-.5)+1.32*(grains.y-.51));
 vec3 trail=mix(vec3(.019,.043,.083),vec3(.047,.046,.048),halo.y)*pow(sat(granular),3.461);
 trail*=1.-.907*dustlane;
 float sparks=stars(az*173.,.691,.987)*.41+stars(az*67.,.677,.982)*1.83;
 sparks+=stars(az*437.,.471,.948)*(.028+.179*milky);
 sparks*=.907+.094*sin(seconds*1.7+124.6*v.x-246.7*v.y);
 float mh=length(v-moon);
 vec3 lunar=vec3(.316,.615,1.1)*(.0031/(.001+mh*mh)+2.31*(1.-smoothstep(.009,.0104,mh)));
 color+=(sparks*mix(vec3(.596,.762,1.),vec3(1.01,.746,.621),pow(dice(floor(az*173.3)),3.6))+trail*milky+lunar)*dark()*smoothstep(-.006,.208,v.y)*(1.-.89*density);
 if(australis.x>.001&&v.y>.004)color+=polarLight(v)*(1.-.83*density*mask);
 float storm=mix(.23,.97,turbulence(p*.25).x);
 color=mix(color,skyLight*(1.11+storm)*(1.-edge*.37),squall);
 if(comet>0.&&comet<1.){
   vec2 q=ray.xy/max(-ray.z,.001);
   color+=vec3(0.);
 }
 gl_FragColor=vec4(color,1.);
}

`;async function En(t){const e=new Uint8Array(await(await bt(t.asset("chalten/vapor.raw"))).arrayBuffer()),n=new Gt(e,112,112,112);return n.format=Ht,n.magFilter=Xt,n.minFilter=$t,n.generateMipmaps=!0,n.wrapR=n.wrapS=n.wrapT=ht,n.needsUpdate=!0,n}const _e=t=>new q(.882,.201+.057*(t-.643),-.438).normalize();function Wn(t=1380,e=23,n=377,s=0,a=-217,r=0,o=41,i=.61,m=0,d=1.24){return{eye:[t,e,n],aim:[s,a,r],near:d,far:95210,fov:o,exposure:.94,bloom:.059,sun:_e(i).toArray(),glare:i*(1-m)*.71}}async function On(t,e){const n=new dt,[s,a,r,o,i,m,d,c,v,g]=await Promise.all([De(t,"chalten/peaks"),En(t),...["rock_boulder_cracked_diff_2","rock_boulder_cracked_nor_gl_2",t.quality<=1?"snow_02_diff_1":"snow_02_diff_2k","snow_02_nor_gl_2","snow_02_disp_2k","rock_boulder_cracked_disp_2k","snow_02_arm_2k","rock_boulder_cracked_arm_2k"].map(x=>ln(t,x))]),l={australis:{value:new pe(0,0,0,0)},seconds:{value:0},clockSun:{value:.53},squall:{value:0},comet:{value:0},coalSource:e.common.coalSource,whiteout:{value:new ee},bank:{value:.3},weather:{value:a},sunbeam:{value:_e(.53)},moon:{value:new q(.717,.338,-.634).normalize()},keyLight:{value:new q},skyLight:{value:new q},mistLight:{value:new q}},f=(x,L)=>{l.australis.value.x=0,l.clockSun.value=x,l.squall.value=L,l.sunbeam.value.copy(_e(x));const T=E=>new q(...E),V=(E,B)=>ve.smoothstep(x,E,B);l.keyLight.value.set(.769,.066,.004).lerp(T([4.13,1.09,.219]),V(.288,.512)).lerp(T([5.417,3.76,2.763]),V(.452,.803)).multiplyScalar(V(.231,.521)*(1-.967*L)),l.skyLight.value.set(.008,.024,.057).lerp(T([.084,.178,.314]),V(.092,.47)).lerp(T([.279,.413,.677]),V(.467,.91)).multiplyScalar(1-.37*L),l.mistLight.value.set(.018,.041,.083).lerp(T([.294,.347,.435]),V(.162,.531)).lerp(T([.633,.74,.952]),V(.435,.863)).multiplyScalar(1-.36*L)},p=new q(.017,.105,.081),h=(x,L,T,V)=>{l.australis.value.set(x,L,T,V);const E=x*(.391+.23*Math.sin(L*.417+V)+T*.573);l.skyLight.value.addScaledVector(p,E),l.mistLight.value.addScaledVector(p,E*.239)},u={granite:{value:r},scar:{value:o},firn:{value:i},grain:{value:m},iceDepth:{value:d},stoneDepth:{value:c},iceSurface:{value:v},stoneSurface:{value:g}},y={value:.001},k=[0,1,2].map(x=>new G({vertexShader:In,fragmentShader:ge+Vn,uniforms:{...l,...u,groundPixel:y,typeID:{value:x}},side:ae})),A=[];for(const x of s){const L=x.name.startsWith("valley"),T=Fe(x,k[L?0:x.name.startsWith("plume")?2:1]);T.renderOrder=L?71:x.name.endsWith("Paso")?64:61,T.geometry.boundingBox||T.geometry.computeBoundingBox(),A.push(T),n.add(T)}n.add(cn(ge+Un+Bn,l));const b=await bn(t,{...l,...u,logo:e.common.insignia,nylon:e.common.wear});n.add(b.g);const w={value:1},z={valleyTime:l.seconds,valleyCycle:{value:0},treeEye:{value:new q},localNorth:{value:rn}},F=`uniform vec3 treeEye;
`+fn.replaceAll("cameraPosition","treeEye"),S=_n(t,ge+F+Nn,{...l,...z,wick:b.ember,airAmount:w}),j=Cn(t),D=new mt,M=new we,P={scene:n,shot:()=>Wn(),update(x){l.seconds.value=x.time,b.update(x);const{camera:L}=x;y.value=2/(x.height*L.projectionMatrix.elements[5]),D.setFromProjectionMatrix(M.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse));const T=L.position.distanceTo(b.g.position)+L.far*Math.hypot(1,1/L.projectionMatrix.elements[0],1/L.projectionMatrix.elements[5])<112;for(const V of A)V.visible=!T&&D.intersectsBox(V.geometry.boundingBox)},composite(x,L){w.value=1-ve.smoothstep(x.u,.313,.399),sn(x.camera.position,z.treeEye.value),z.valleyCycle.value=Math.sin(x.loop*2.39996323),S.render(x,L),j.flakes.sky.value.copy(l.skyLight.value).multiplyScalar(1.6).addScalar(.16),j.render(x,L)},dispose(){S.dispose(),j.dispose()}};return f(.61,0),{world:P,s:l,light:f,polarLight:h,map:u,lights:j,site:b}}const qt=`uniform float clockTime;
uniform vec3 lean,reach;
uniform vec4 impacts[6];
uniform int pressCount;
#ifdef BEADS
attribute vec3 cutId;
#define piece cutId.x
#define side cutId.y
#define arm cutId.z
#define rod 0.
#define track 0.
#else
uniform float piece,side,track,rod,arm;
#endif
uniform vec4 fasten;
uniform vec2 vents,sleeves;
uniform float wind,hood,tension;
uniform mat4 shellPose,inversePose;

// Panel topology is split along each separable edge. The displacement is
// shared by both fabric and the sewing, including each individual tooth.
mat2 spin(float t){float a=cos(t),b=sin(t);return mat2(a,b,-b,a);}
float ramp(float a,float b,float x){return smoothstep(0.,1.,clamp((x-a)/(b-a),0.,1.));}
float slopeOfRamp(float a,float b,float x){
 float k=clamp((x-a)/(b-a),0.,1.);
 return 6.*k*(1.-k)/(b-a);
}
// Rest coordinates of the embroidered upper sleeve, in millimetres.
bool outerSleeve(){return arm>.5&&(piece==5.||piece==6.||piece==23.);}
vec3 pattern(vec3 q){return vec3(133.-q.z,q.y+39.,q.x);}
vec3 motion(vec3 q,inout vec3 normal){
 vec3 p=q;
 float h=500.-q.y,ax=abs(q.x);
 float s=side;
 float mainSide=side;
 if(track>=2.||rod>.5||abs(s)<.5)mainSide=sign(q.x);
 if(piece==13.)mainSide=1.;
 // Hood tension draws the lower cord and brings the brim in. The upper
 // panel over the crown moves less than the free edge of the opening.
 float pull=ramp(281.,143.,h)*ramp(-92.,129.,q.z)*hood;
 p.x*=1.-pull*.118;
 p.y+=clamp(381.-q.y,-44.,44.)*(.29*pull);
 p.z+=10.*pull;
 if(fasten.x>.00001){
   float through=ramp(8.,114.,q.z)*ramp(87.,153.,h);
   float aperture=ramp(fasten.w-4.,min(142.,fasten.w-114.),h);
   float weight=ramp(199.,11.,ax);
   float delta=pow(fasten.x,.643)*aperture*through*weight;
   p.x+=mainSide*delta*(84.-ax*.066);
   p.z+=delta*(19.+33.*sin(ax*.0241))+.65*delta*sin(.045*h);
   p.y+=delta*(h*.041-67.4)*ramp(458.,178.,h);
   normal.xz=spin(-mainSide*delta*.36)*normal.xz;
 }
 // The two small waterproof zippers part along a sewn slit. The bag
 // and its contents remain independent of the fabric lips.
 if(rod<.5&&h>359.&&h<608.&&ax<118.&&q.z>72.){
   float pocket=track==2.?1.:track==3.?-1.:sign(q.x);
   float split=track==2.||track==3.?side:(piece==3.?side:(piece==4.?-side:0.));
   float limit=pocket>0.?fasten.y:fasten.z;
   float t=clamp((h-370.)/227.,0.,1.);
   float u=clamp(t/max(.001,limit),.0,1.);
   float press=pow(max(0.,sin(u*3.14159265)),.812)*limit;
   float fall=ramp(50.,11.,abs(ax-50.));
   if(abs(split)>.5){
     p.x+=split*press*fall*(split*pocket>0.?23.:12.);
     p.z+=press*fall*(11.+8.*split*pocket);
     normal.xz=spin(-press*fall*split*.89)*normal.xz;
   }
 }
 // Shoulder rotation followed by a second hinge at the elbow. The base
 // remains stitched to the coat. Sides are named from the wearer's POV.
 if(abs(arm)>.5){
    float swing=arm>0.?sleeves.x:sleeves.y;
    float localize=ramp(228.,391.,h);
    vec2 axis=vec2(arm*186.,216.);
    float flex=ramp(523.,726.,h)*swing;
    float theta=arm*localize*swing;
    float joint=arm>0.?vents.x:vents.y;
    if(track>3.&&track<6.&&rod<.5){
       float band=clamp((h-469.)/189.,0.,1.);
       float gap=joint*sin(3.14159265*clamp((1.-band)/max(.01,joint),0.,1.));
       p.x+=gap*side*7.;p.z+=gap*side*arm*10.;
    }
    p.yz=spin(-.57*flex)*(p.yz-vec2(-92.,-13.))+vec2(-92.,-13.);
    normal.yz=spin(-.57*flex)*normal.yz;
    p.xy=spin(theta)*(p.xy-axis)+axis;
    normal.xy=spin(theta)*normal.xy;
    // The matching glove uses this same two-axis rest frame in Walker.hpp.
    vec3 elbow=vec3(264.*arm,-83.,-12.);
    float seat=ramp(497.,680.,h);
    float bend=seat*(arm>0.?-1.025:-1.060);
    p-=elbow;
    p.yz=spin(bend)*p.yz;
    p.xz=spin(seat*arm*.306)*p.xz;
    p+=elbow;
    normal.yz=spin(bend)*normal.yz;
    normal.xz=spin(seat*arm*.306)*normal.xz;
 }else{
    float lap=ramp(-91.,-430.,p.y);
    p.y+=lap*(53.+97.*ramp(-30.,80.,p.z));
    p.z+=lap*ramp(0.,60.,p.z)*29.;
    p.y+=lap*7.*cos(.037*p.x);
 }
 // Round the back over the enamel cup and take a little weight on
 // the raised knee. All seams, fasteners and droplets follow this fold.
 float loaded=ramp(112.,229.,ax)*ramp(322.,177.,p.y)*ramp(-247.,-78.,p.y);
 loaded*=1.-ramp(111.,245.,p.z);
 p.x+=loaded*sign(q.x)*(15.7+4.81*sin(.0171*q.y+.022*q.z));
 p.z+=loaded*(31.3+10.8*sign(q.x));
 p.y+=loaded*(13.9*sign(q.x)-6.7);
 float waist=ramp(-324.,-166.,p.y)*(1.-ramp(-164.,-27.,p.y))*ramp(99.,155.,p.z);
 p.z+=waist*(11.7*sin(.076*p.y+.032*p.x)+4.3*cos(.117*p.y-.045*p.x));
 p.x+=waist*7.2*sin(.061*p.y);
 // Slow ventilation on a suspended shell and a separate gust response.
 float front=ramp(-7.,97.,q.z);
 float lung=sin(clockTime*1.947)*tension;
 float bend=(2.9*wind+1.21*tension)*sin(.0127*q.y+clockTime*1.43+q.x*.0023);
 p.z+=front*ramp(180.,458.,h)*(lung*4.9+bend);
 p.x+=ramp(210.,868.,h)*(1.38*tension+wind*7.)*sin(clockTime*1.16+q.y*.00743);
 // The hood sits over a real head. Fold the lip below the chin and let
 // the rear panel sit over the crown while leaving the peak projecting.
 float raise=ramp(344.,447.,q.y);
 p.y+=raise*(93.-69.*ramp(8.,183.,q.z));
 float lip=ramp(209.,329.,q.y)*(1.-ramp(344.,415.,q.y))*ramp(79.,172.,q.z);
 p.y-=103.*lip;
 p.z+=11.*ramp(301.,441.,q.y);
 // Transform the normals by the inverse transpose of the collar fold.
 // The old crown normals would otherwise flip across the specular lobe.
 if(q.y>209.){
    float frontRise=ramp(209.,329.,q.y),backFall=1.-ramp(344.,415.,q.y);
    float dy=1.+slopeOfRamp(344.,447.,q.y)*(93.-69.*ramp(8.,183.,q.z));
    dy-=103.*ramp(79.,172.,q.z)*(backFall*slopeOfRamp(209.,329.,q.y)-frontRise*slopeOfRamp(344.,415.,q.y));
    float dz=-69.*raise*slopeOfRamp(8.,183.,q.z)-103.*frontRise*backFall*slopeOfRamp(79.,172.,q.z);
    float zy=11.*slopeOfRamp(301.,441.,q.y);
    normal=normalize(vec3((dy-dz*zy)*normal.x,normal.y-zy*normal.z,dy*normal.z-dz*normal.y));
 }
 if(outerSleeve())for(int j=0;j<pressCount;j++){
    vec3 patchPoint=pattern(q);
   vec3 impact=impacts[j].xyz;
   float reverberation=impacts[j].w;
    float r=length(patchPoint.xy-impact.xy);
    float w=r-213.*reverberation;
    float impulse=impact.z*ramp(0.,.18,reverberation)*ramp(2.27,1.07,reverberation);
    float envelope=exp(-.00034*w*w)*ramp(220.,262.,q.x)*impulse*3.712;
    p.x+=sin(.073*w)*envelope;
    float dr=envelope*(.073*cos(.073*w)-.00068*w*sin(.073*w));
    vec2 outwards=(patchPoint.xy-impact.xy)/max(.138,r);
    // The broad wave shakes the beads. A second, shorter fold drops
    // back into place under the contact, within a few millimetres.
    float x=r-10.638*reverberation;
    float k=.32*impulse*exp(-.112*x*x-1.974*reverberation)*ramp(220.,262.,q.x);
    p.x-=k;
    dr+=.224*x*k;
    normal=normalize(normal-vec3(0.,outwards.y,-outwards.x)*dr*normal.x);
 }
 // Roll the shoulders forward over the cup. Move every panel,
 // welt, zip and anchored droplet about the same point on the spine.
 float chest=ramp(-116.,142.,p.y);
 vec3 pose=lean*chest;
 p.y+=118.;
 p.yz=spin(pose.x)*p.yz;
 p.xz=spin(-pose.y)*p.xz;
 p.xy=spin(pose.z)*p.xy;
 p.y-=118.;
 normal.yz=spin(pose.x)*normal.yz;
 normal.xz=spin(-pose.y)*normal.xz;
 normal.xy=spin(pose.z)*normal.xy;
 if(abs(arm)>.5){
    // The elbow supports the load. Hinge the forearm up to the wrist,
    // with a small amount of compression in the folds above the cuff.
    float joint=ramp(473.,689.,h);
    float forearm=ramp(5.,276.,p.z);
    float theta=-reach.y/352.*joint;
    float hand=ramp(167.,259.,p.z)*joint;
    vec2 elbow=vec2(-83.,-12.);
    vec2 swung=spin(theta)*(p.yz-elbow)+elbow;
    p.yz=mix(swung,p.yz+reach.yz,hand);
    normal.yz=spin(theta*(1.-hand))*normal.yz;
    p.x+=joint*mix(.19,1.,forearm)*reach.x;
    p.z+=joint*(1.-hand)*(.34+.49*forearm)*reach.z;
    p.y+=joint*(1.-hand)*(.073+.043*arm)*reach.y;
 }
 return p;
}
`,Gn=`uniform sampler2D incident;
uniform vec2 frame;
uniform float ember;
varying vec3 eyeRay,surfaceNormal,substrate,relativeSite;
varying vec4 droplet;
varying vec2 xx;
void main(){
 float r=droplet.x,h=droplet.y,lit=droplet.z;
 vec3 n=normalize(surfaceNormal),base=normalize(substrate);
 vec3 v=normalize(eyeRay);
 float nv=u01(dot(n,v));
 // A ray enters water, then intersects the supporting cloth plane.
 // Reproject the hit in the untouched HDR image of the actual shell.
 vec3 through=refract(-v,n,1./1.333);
 float travel=max(0.,h)/max(.17,-dot(through,base));
 vec3 offset=mat3(viewMatrix)*(through*min(travel,2.76*r));
 vec3 view=mat3(viewMatrix)*v;
 vec2 shift=(offset.xy-view.xy*offset.z/max(.01,view.z))*xx;
 vec2 uv=gl_FragCoord.xy/frame;
 vec3 target=texture2D(incident,clamp(uv+shift,.0001,.9999)).rgb;
 vec3 before=texture2D(incident,uv).rgb;
 vec3 toLamp=vec3(-.47,.936,.357)-relativeSite;
 float caustic=pow(u01(dot(normalize(-toLamp),n)),6.);
 float rim=pow5r(1.-nv);
 float edge=1.-u01(dot(n,base));
 float gather=pow(u01(dot(n,normalize(base+vec3(.63,-.62,.16)))),12.);
 vec3 light=wetMirror(relativeSite,n,v,.071,ember);
 float fresnel=.0204+.9796*rim;
 vec3 opposed=snowLight*spotLight(n,v,normalize(vec3(.51,.61,.97)),.122)*(.933+1.637*edge);
 vec3 bulb=lampFlux(ember)*lit*microfacet(n,normalize(toLamp),v,vec3(.0204),.137,.106);
 float meniscus=1.-smoothstep(.179,.719,nv);
 vec3 away=reflect(-v,n);
 float gap=smoothstep(.384,.726,away.x+.199*away.y)*smoothstep(.101,.573,away.z-.23*away.y);
 float silhouette=pow(u01(dot(away,normalize(vec3(-.221,.69,.21)))),4.);
 vec3 water=target*max(.074,.783-.739*edge+.79*gather+.19*caustic-.306*meniscus)*vec3(.796,.91,1.);
 light+=vec3(1.1,1.97,3.4)*gap;
 water+=light*.061;
 water+=vec3(.381,.64,1.31)*silhouette*meniscus;
 water+=vec3(.553,.774,1.)*pow(1.-nv,9.)*.632;
 water=mix(water,light,fresnel);
 vec3 trace=normalize(coalSource.xyz-relativeSite);
 float glint=spotLight(n,v,trace,.126);
 water+=fireTint*glint*coalSource.w*(1.31+.58*edge);
 float lamp=pow(u01(dot(away,normalize(toLamp))),198.);
 water+=opposed*1.24+bulb*1.184+vec3(6.586,3.864,1.877)*lamp*ember;
 float fringe=exp(-pow(abs(nv-.261)*6.9,2.));
 water+=vec3(.26,.364,.527)*fringe*(.191+gap+silhouette);
 float contact=1.-smoothstep(.001,.329,h/r);
 water*=1.-.45*contact;
 float px=frame.y*xx.y*r;
 water=mix(before,water,smoothstep(.18,.85,px));
 gl_FragColor=vec4(water,1.);
}
`,Hn=`attribute vec3 support,anchor;
attribute vec4 raindrop;
uniform vec2 frame;
varying vec3 eyeRay,surfaceNormal,substrate,relativeSite;
varying vec4 droplet;
varying vec2 xx;
void main(){
 vec3 n=support;
 vec3 rest=anchor;
 vec3 root=motion(rest,n);
 vec3 tangent=normalize(cross(abs(n.y)<.91?vec3(0.,1.,0.):vec3(1.,0.,0.),n));
 vec3 up=cross(n,tangent);
 float r=raindrop.x,variation=raindrop.y;
 float big=raindrop.w;
 float flutter=.021*sin(13.21*variation+1.786*clockTime);
 float lift=0.;
 if(outerSleeve())for(int j=0;j<pressCount;j++){
   vec3 impact=impacts[j].xyz;
   float reverberation=impacts[j].w;
    float d=length(impact.xy-pattern(anchor).xy);
    float t=reverberation-d*.00462;
    float age=max(0.,t);
    float kick=exp(-.0067*d)*impact.z;
    float wave=sin(age*34.82)*exp(-4.93*age);
    flutter+=.406*wave*kick;
    float u=clamp(age/(.271+.189*variation),0.,1.);
    lift+=4.*u*(1.-u)*kick*r*(2.83+6.1*variation);
    root-=up*wave*kick*(1.64+variation)*r;
 }
 float contact=mix(.211+.22*variation,.365,big);
 vec3 scale=vec3(.94+.09*variation-flutter*.38,1.067+.09*variation-flutter*.63,.649+.168*variation+flutter);
 scale=mix(scale,vec3(1.014,.965,.771+flutter),big);
 mat3 basis=mat3(tangent,up,n);
 vec3 axis=position;
 axis.xy*=1.-.076*position.z;
 float skin=.013*sin(3.41*axis.y+5.18*axis.x+6.217*variation);
 vec3 p=root+basis*(axis*scale*r*(1.+skin))+n*(lift+r*contact);
 vec4 pos=modelViewMatrix*vec4(p,1.);
 mat3 room=mat3(modelMatrix);
 surfaceNormal=normalize(room*(basis*(position/scale)));
 substrate=normalize(room*n);
 eyeRay=-pos.xyz*mat3(viewMatrix);
 relativeSite=mat3(modelMatrix)*p+(modelMatrix[3].xyz-vec3(441.,-549.,25.));
 droplet=vec4(r,dot(p-root,n),raindrop.z,variation);
 xx=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*.0005/max(.00001,-pos.z);
 gl_Position=projectionMatrix*pos;
 // Vertex-level subpixel rejection suppresses distant unstable pinlights.
 float sizePx=frame.y*xx.y*r;
 if(sizePx<.172)gl_Position=vec4(2.,2.,2.,1.);
}
`,Ce=()=>({p:[],n:[],id:[],seed:[]});function Mt(t,e,n,s,a,r,o,i,m,d=0){const c=t.material.uniforms;e.p.push(n,s,a),e.n.push(r.x,r.y,r.z),e.id.push(c.piece.value,c.side.value,c.arm.value),e.seed.push(o,i,m,d)}const st=[[-.18,.93,1.286],[-1.359,-1.68,.271*1.286],[-1.78,-1.06,.152*1.286],[2.23,-1.07,.321*1.286],[.878,-2.411,.116*1.286]];function Xn(t,e){const{position:n,normal:s,skyAccess:a}=t.geometry.attributes,r=t.geometry.index.array;for(const[o,i,m]of st){const d=o-.573,c=-i-1.551,v=109.7624+(.875*d+.484*c)*.311/(.817*1.027),g=57+(-.484*d+.875*c)*.311/.817;for(let l=0;l<r.length;l+=3){const f=r[l],p=r[l+1],h=r[l+2];if(n.getX(f)<228)continue;const u=133-n.getZ(f),y=n.getY(f)+39;if(Math.abs(u-v)>14||Math.abs(y-g)>14)continue;const k=133-n.getZ(p)-u,A=n.getY(p)+39-y,b=133-n.getZ(h)-u,w=n.getY(h)+39-y,z=k*w-b*A;if(Math.abs(z)<1e-7)continue;const F=((v-u)*w-(g-y)*b)/z,S=((g-y)*k-(v-u)*A)/z,j=1-F-S;if(j<-1e-4||F<-1e-4||S<-1e-4)continue;const D=P=>new q().fromBufferAttribute(s,P),M=D(f).multiplyScalar(j).addScaledVector(D(p),F).addScaledVector(D(h),S).normalize();Mt(t,e,n.getX(f)*j+n.getX(p)*F+n.getX(h)*S,g-39,133-v,M,m*.311/.817,.163,a.getZ(f),1);break}}if(e.p.length!==st.length*3)throw Error("Weave contact patch is outside its panel")}function $n(t){const s=new Float32Array(688128),a=new Float32Array(384*448).fill(1/0);for(const o of t)for(let i=0;i<o.p.length;i+=3){const m=o.id[i];if(m!==5&&m!==6||o.n[i]<.42||o.p[i]<228)continue;const d=133-o.p[i+2],c=o.p[i+1]+39,v=o.p[i],g=i*4/3,l=o.seed[g],f=d*.75+192,p=c*.75+264,h=Math.ceil(2.34*l+1);for(let u=Math.floor(p)-h;u<=Math.floor(p)+h;u++)if(!(u<0||u>=448))for(let y=Math.floor(f)-h;y<=Math.floor(f)+h;y++){if(y<0||y>=384)continue;const k=y+384*u,A=((u+.5-p)**2+(y+.5-f)**2)/(.29+l)**2;a[k]<=A||(a[k]=A,s.set([d,c,Math.round(v*16)+.99*o.seed[g+1],l],k*4))}}const r=new Zt(s,384,448,Qt,Kt);return r.magFilter=r.minFilter=Jt,r.needsUpdate=!0,r}function Yn(t,e,n){const s=ie(36318),a=Ce(),r=Ce(),o=Ce(),i=new q,m=e.coat.getObjectByName("cuff_l");Xn(m,o);const d=new Set,c=(w,z,F)=>Math.round(w/3.83)+"/"+Math.round(z/3.83)+"/"+Math.round(F/3.83);for(const w of e.coat.children){const z=w;if(!z.isMesh)continue;const{position:F,normal:S,skyAccess:j}=z.geometry.attributes,D=z.material.uniforms.piece.value;if(!(!j||![1,2,3,4,5,6].includes(D)))for(let M=0;M<F.count;M++){const P=s();if(P>.041)continue;const x=F.getX(M),L=F.getY(M),T=F.getZ(M);if(L<-319||Math.abs(x)<12||D<5&&T>68)continue;if(i.fromBufferAttribute(S,M).normalize(),D>=5&&x>228){if(D===6&&Math.abs(T+3)<38&&Math.abs(L-131)<19||Math.hypot(T-23.2376,L-18)<4.37)continue}else if(i.z>.41)continue;const V=.744+.331*Math.sin(.086*x+.047*L)+.218*Math.sin(.103*T-.15*L);if(P>(D===1?.031:D===2?.028:D===3?.021:D===5?.024:.014)*V*(.71+.861*Math.max(0,i.y)))continue;const B=c(x,L,T);if(d.has(B))continue;d.add(B);const O=.181+Math.pow(s(),3.14)*1.691,_=O<.64?a:r;Mt(z,_,x,L,T,i,O,s(),j.getZ(M))}}const v=$n([a,r]);e.common.rainSites.value=v;const g={value:null},l={value:new ee},f=new G({defines:{BEADS:1},uniforms:{...e.common,incident:g,frame:l},vertexShader:qt+Hn,fragmentShader:`vec4 sightLine,roomHeat,roomSky;
`+nn+Gn,side:Yt,transparent:!1,depthWrite:!0}),p=[],h=[],u=e.coat.getWorldPosition(new q);function y(w,z,F,S,j){const D=new Ze(1,z,Math.floor(z*.75)),M=new vt;if(t.live&&z>S){const L=new Ze(1,S,Math.floor(S*.75)),T=D.attributes.position,V=L.attributes.position,E=D.index,B=L.index,O=new Float32Array((T.count+V.count)*3);O.set(T.array),O.set(V.array,T.count*3);const _=new Uint16Array(E.count+B.count);_.set(E.array);for(let X=0;X<B.count;X++)_[E.count+X]=B.getX(X)+T.count;M.setAttribute("position",new H(O,3)),M.setIndex(new H(_,1)),M.userData.fullCount=E.count,M.setDrawRange(0,E.count),h.push(X=>X<j?M.setDrawRange(E.count,B.count):M.setDrawRange(0,E.count))}else M.setAttribute("position",D.attributes.position),M.setIndex(D.index);const P=(L,T=3)=>new ut(new Float32Array(L),T);M.setAttribute("anchor",P(w.p)),M.setAttribute("support",P(w.n)),M.setAttribute("cutId",P(w.id)),M.setAttribute("raindrop",P(w.seed,4)),M.instanceCount=w.p.length/3;const x=new se(M,f);x.layers.set(2),x.frustumCulled=!1,x.name=F,e.coat.add(x),p.push(x)}y(a,t.quality<=1?7:10,"Meltwater",7,3510),y(r,t.quality<=1?12:17,"Shell droplets",9,1670),y(o,t.quality<=1?37:73,"Through the fabric",15,8160);const k=Ve(t.renderer.extensions.has("EXT_color_buffer_float")?Ie:Ue,!1),A=n.dispose;n.dispose=()=>{v.dispose(),k.dispose(),A?.()};const b={incident:g,layer:2,capture:k,active:!1};return n.transmission=b,w=>{l.value.set(w.width,w.height);const z=Math.max(.03,w.camera.position.distanceTo(u)-.407),F=w.live?.5*w.height*w.camera.projectionMatrix.elements[5]/z:1/0;for(const S of h)S(F);e.common.wet.value.set(w.u>.343&&w.u<.792?1:0,w.u>.129&&w.u<.889?1:0),b.active=w.u>.129&&w.u<.889,p[0].visible=w.u>.321&&w.u<.889,p[1].visible=w.u<.889,p[2].visible=w.u>.343&&w.u<.792}}const St=["slide","tongue","lanyard","braid"],Se=new q,Le=new q,Ae=new q,Zn=new q;new q;const Qn=t=>Math.min(.99999,Math.max(0,t));class Kn{constructor(e,n){this.nodes=e,this.number=n,this.group.name=["front","inside","outside","vent-left","vent-right"][n],this.group.scale.setScalar(n===0?1.13:n>2?.904:.925)}nodes;number;group=new Q;frame=new we;position=new q;rotation=new gt;movement=0;point(e,n=new q,s=0){const a=Qn(e)*256,r=Math.floor(a),o=r*12+s*3;return n.fromArray(this.nodes,o).lerp(Zn.fromArray(this.nodes,o+12),a-r)}align(e){this.point(e,this.position),this.point(e,Le,1).normalize(),this.point(e,Se,2).normalize(),Ae.crossVectors(Le,Se).normalize(),Se.crossVectors(Ae,Le).normalize(),this.frame.makeBasis(Le,Se,Ae),this.rotation.setFromRotationMatrix(this.frame)}update(e,n,s=0){this.movement=e;const a=this.number>2,r=this.number===0?.015:.047;this.align(ve.lerp(r,1-r,a?1-e:e)),this.group.position.copy(this.position).addScaledVector(Ae,1.12),this.group.quaternion.copy(this.rotation);const o=.054*(this.number%2?1:-1)+(.019+.087*s)*Math.cos(n*1.611+this.number*1.82);for(const i of this.group.children)i.name!=="slide"&&(i.rotation.x=-(.1+.04*Math.sin(n*1.74+this.number)),i.rotation.z=o)}}async function Jn(t){const e=await(await bt(t.asset("torre/rails.bin"))).arrayBuffer();if(e.byteLength!==257*12*5*4)throw Error("Unreadable zipper profile");return Array.from({length:5},(n,s)=>new Kn(new Float32Array(e,257*12*s*4,257*12),s))}const ea=`attribute vec2 patina;
varying vec3 relativePoint,face,q;
varying vec2 st,light;
void main(){
  st=uv;
  q=position;
  light=patina;
  vec3 n=normal;
  if(rod>.5){
    mat4 relative=inversePose*modelMatrix;
    q=(relative*vec4(position,1.)).xyz;
    n=normalize(mat3(relative)*normal);
  }
  vec3 p=motion(q,n);
  if(outerSleeve())q=pattern(q);
  face=mat3(shellPose)*n;
  // The camp is hundreds of metres from the origin, but at the
  // seam one pixel can be a few microns across. Keep translations
  // out of the thread derivatives and the view vector.
  if(rod>.5)p=(inverse(modelMatrix)*shellPose*vec4(p,1.)).xyz;
  vec4 eye=modelViewMatrix*vec4(p,1.);
  relativePoint=eye.xyz*mat3(viewMatrix);
  gl_Position=projectionMatrix*eye;
}
`,it=`uniform vec3 pigment;
uniform vec4 impacts[6];
uniform int pressCount;
uniform float fabric,piece,side;
uniform sampler2D insignia,rainSites,macroFace;
uniform vec4 panel;
uniform vec2 wet;
uniform sampler2D grain,wear,relief;
uniform float reveal,ember,clockTime,emblem,badgePower;
varying vec3 relativePoint,face,q;
varying vec2 st,light;

float sat(float x){return clamp(x,0.,1.);}
float shine(vec3 r,vec3 ray,float power){return pow(sat(dot(r,normalize(ray))),power);}
float fifth(float x){return x*x*x*x*x;}
float sq(float x){return x*x;}
float stamp(vec2 uv,vec2 at,vec2 span,vec2 offset,vec2 size){
 vec2 t=(uv-at)/span+.5;
 vec2 lt=min(t,1.-t);
 float fade=smoothstep(-.006,.002,min(lt.x,lt.y));
 return texture2D(insignia,offset+clamp(t,.0002,.9998)*size).r*fade;
}
float printAt(){
 if(piece==6.&&side>.5&&q.z>228.)
   return stamp(q.xy,vec2(136.,170.),vec2(69.5,29.8),vec2(0.,.5),vec2(1.,.5));
 if(piece==18.)return stamp(vec2(1.-st.x,1.-st.y),vec2(.5,.5),vec2(.64,.713),vec2(0.,.5),vec2(1.,.5));
 if(piece==5.&&side>.5)
   return stamp(vec2(st.x,-st.y),vec2(.699,-.773),vec2(.198,.182),vec2(.5,0.),vec2(.5));
 return 0.;
}
// The compressed groove, waxed thread and its rim shade separately.
vec3 sewing(vec3 c,float along,float dist,float spec){
 float span=max(fwidth(dist),.051);
 float repeat=along/2.96;
 float cell=fract(repeat+.017*sin(along*1.2))-.5;
 float stitch=1.-smoothstep(.32,.42,abs(cell));
 stitch=mix(stitch,.68,smoothstep(.24,.57,fwidth(repeat)));
 float offset=dist+.039*cos(3.*along)+.154*cell;
 float ridge=exp(-sq(offset/(.221+.473*span)))*stitch;
 float seam=exp(-sq(dist/(.516+.44*span)));
 float rim=exp(-sq((dist+.294)/(.119+.43*span)))*stitch;
 float aa=1.-smoothstep(.84,2.17,span);
 return c*(1.-aa*(.391*seam+.046*exp(-sq(dist/1.48))))+
    aa*(c*(.339*ridge+.131*rim)+vec3(.462,.537,.673)*spec*(.114*ridge+.086*rim));
}
vec2 textile(){
 if(piece==3.)return vec2(side*(51.+st.x*533.),-534.*st.y);
 if(piece==4.)return vec2(side*51.*st.x,-560.*st.y);
 if(piece==1.)return vec2(side*542.*st.x,q.y);
 if(piece==2.||piece==10.)return vec2(side*381.*st.x,st.y*266.);
 if(piece==6.||piece==5.)return vec2(420.*st.x,-st.y*(piece==5.?361.:301.));
 if(piece==7.)return vec2(138.*st.x,-41.*st.y);
 if(piece==17.)return vec2(507.*st.x,-695.*st.y);
 if(piece==18.)return vec2(79.*st.x,-31.*st.y);
 if(piece==13.)return vec2(29.*st.x,-422.*st.y);
 return vec2(153.*st.x,-203.*st.y);
}
// Cotangent frame in screen space respects the bias of each pattern
// piece and movement of individual fibres as the sleeves are flexed.
mat3 tangents(vec3 n,vec2 tex){
 vec3 a=dFdx(relativePoint),b=dFdy(relativePoint);
 vec2 x=dFdx(tex),y=dFdy(tex);
 vec3 s=cross(b,n),t=cross(n,a);
 vec3 axis=s*x.x+t*y.x,up=s*x.y+t*y.y;
 float k=inversesqrt(max(max(dot(axis,axis),dot(up,up)),1e-15));
 return mat3(axis*k,up*k,n);
}
float gloss(vec3 v,vec3 n,vec3 l,float a){
 vec3 h=normalize(v+l);
 float d=sat(dot(n,h)),nv=sat(dot(n,v)),nl=sat(dot(n,l));
 float b=sq(a);
 float factor=b/max(.0001,3.14159*sq(1.+(b-1.)*d*d));
 float vis=nl/max(.11,nl*(1.-a)+a);
 return factor*vis*(.014+.46*fifth(1.-sat(dot(v,h))))/(.17+.83*nv);
}
// The three radial stitch fans catch light in succession, following
// the same hinge point and tangent as the embroidered quarter circles.
float stitchRun(vec2 mm,float t){
 vec2 src=(mm-vec2(101.25,184.9))*vec2(70./69.5,-32./29.8);
 if(src.x<45.86){
    float row=step(10.335,src.y)+step(21.25,src.y);
    float trace=(src.x+.181*src.y)/47.;
    float lag=row*.112+.581*trace;
    return exp(-sq((t-lag)*8.148));
 }
 vec2 radial=vec2(src.x-46.321,23.098-src.y);
 float a=atan(max(.001,radial.x),max(.0,radial.y))*.63662;
 float tail=max(.0,-radial.y);
 float zone=floor(length(vec2(radial.x,max(0.,radial.y)))/8.17);
 float lag=.508+.671*a+.154*zone+.0146*tail;
 float hit=t-lag;
 return exp(-sq(hit*11.19))+.271*exp(-sq((hit-.136)*6.817));
}
// Contact with a water cap removes diffuse skylight and focusses
// lantern light on a small crescent downstream. The shadow broadens
// as the droplet rises and its bright contact line disappears.
vec3 shadowOfWater(vec3 cloth,vec2 anchor,vec2 offset,float radius,float jitter,float occupancy,float pixels){
    if(occupancy<=.0)return cloth;
    float reach=1.-smoothstep(.13,2.14,pixels/max(.001,radius));
    vec2 site=offset/radius;
    if(dot(site,site)>12.25||reach<.006)return cloth;
    float h=0.;
    for(int j=0;j<pressCount;j++){
      vec3 impact=impacts[j].xyz;
      float reverberation=impacts[j].w;
      float range=length(anchor-impact.xy);
      float age=max(0.,reverberation-.00462*range);
      float u=clamp(age/(.271+.189*jitter),0.,1.);
      h+=4.*u*(1.-u)*exp(-.0067*range)*impact.z*(2.83+6.1*jitter);
    }
    float close=exp(-2.81*h);
    float bed=1.-smoothstep(.823,1.232,length(site));
    float seal=exp(-sq((length(site)-.838)/.174));
    vec2 ray=vec2(.82,-.576);
    vec2 along=site-ray*(.746+.211*h);
    float broad=exp(-sq(length(along)/(1.032+.314*h)))*exp(-.31*h);
    float rim=exp(-sq((length(site-.282*ray)-.981)/.213));
    float crescent=rim*sat(.151+.866*dot(site,ray));
    float block=.482*broad+.211*bed*close+.273*seal*close;
    vec3 flare=(vec3(.033,.015,.004)+cloth*vec3(.443,.349,.182))*crescent*close;
    return mix(cloth,cloth*(1.-block)+flare,reach*occupancy);
}
void main(){
 float nylonPixels=length(fwidth(q.xy));
 vec3 v=normalize(-relativePoint);
 vec3 normal=normalize(face);
 if(dot(normal,v)<0.)normal=-normal;
 float interior=float(!gl_FrontFacing&&(piece==2.||piece==1.||piece==3.||piece==4.));
 if(piece==13.){
   vec2 spot=fract(textile()*.326)-.5;
   vec2 uv=abs(st-.5);
   if(length(spot)<.217&&uv.x<.359&&uv.y<.47)discard;
 }
 float mark=printAt();
 vec3 base=mix(pigment,vec3(.163,.192,.206),interior);
 vec3 n=normal;
 vec2 tex=textile();
 float rough=.69;
 float scatter=0.;
 if(piece>.5&&piece!=23.){
   mat3 fiber=tangents(n,tex);
   vec4 large=texture2D(wear,tex/195.);
   vec4 small=texture2D(grain,tex/20.+.0003*(large.zw-.5));
   vec4 trouble=texture2D(wear,tex/56.+.2387);
   // At grazing angles some of the broad crumpling still shows through
   // the heat transfers. Close to camera the yarn direction breaks up
   // individual strips of reflected light.
   float crisp=mix(1.,.369,mark);
   vec2 bumps=(large.xy-.5)*1.842+(trouble.xy-.5)*.938+(small.xy-.5)*.674;
   if(piece<7.){
     float pressure=1.-smoothstep(69.,164.,abs(q.x));
     bumps+=.168*(texture2D(wear,(tex+vec2(.426*q.y,0.))/32.).xy-.5)*(.711+.371*pressure);
   }
   n=normalize(fiber*vec3(bumps*crisp,1.));
   vec3 thread=normalize(fiber[0]+vec3(1e-7));
   float oil=(large.w-.49)*.44+(small.w-.54)*.33+.063*trouble.w;
   float mottled=(large.b-.5)*.327+.223*(trouble.z-.51);
   float colour=1.+mottled+.52*(small.b-.772)+.19*(small.w-.5);
   base*=max(.19,colour);
   rough=clamp(.642+oil,.33,.86);
   scatter=.097*sq(1.-abs(dot(thread,v)))*(.63+trouble.z);
   if(piece==12.||piece==8.||piece==9.){
     vec2 holes=tex*vec2(.83,.731);
     vec2 jitter=fract(holes)-.5;
     float shade=smoothstep(.22,.38,length(jitter));
     base*=mix(.71,.41+shade*.5,1.-smoothstep(.32,.58,fwidth(holes.y)));
   }
 }
 base=mix(base,vec3(.812,.799,.774),mark*.929);
// Incident light at the deformed cloth point, relative to the camp. The
// view-space delta preserves the sub-millimetre detail of the cut panels.
 vec3 at=(cameraPosition-vec3(441.,-549.,25.))+relativePoint;
 vec3 source=vec3(-.47,.936,.357)-at;
 float distance2=dot(source,source);
 vec3 key=normalize(source);
 vec3 soft=normalize(vec3(.78,.649,.21));
 vec3 r=reflect(-v,n);
 float f=fifth(1.-sat(dot(n,v)));
 float nv=sat(dot(n,v));
 float ambient=.27+.73*pow(max(light.x,.001),1.06);
 float fire=.164+1.067*ember;
 vec3 amber=vec3(1.,.443,.146)*fire;
 vec3 c,diffuse;
 float ao=ambient;
 #ifdef TRACED_FIELD
 float open=sightLine.y;
 float room=sightLine.x;
 float facing=sat(dot(soft,n));
 float skyRim=pow(1.-nv,2.71);
 float portal=smoothstep(.18,.91,n.z+.142*n.y);
 float keyCos=sat(dot(key,n));
 float falloff=nearLamp(distance2);
 float softAngle=.061/max(.094,sqrt(distance2));
 float keyVis=sightLine.z;
 float remote=mix(.143,1.,smoothstep(.004,.146,open));
 float weaveUV=texture2D(wear,tex/91.).w;
 float grazing=sat(dot(n,normalize(vec3(-.463,.641,.172))));
 float localAO=mix(.17,1.,room);
 vec3 rayLight=lampFlux(ember);
 vec3 bounced=interiorAmbient(n,ember);
 // Light scattered into the opening by the snow. Its angular extent is
 // broad under the horizon and small at the crown of the hood.
 vec3 skylight=snowLight*(.032+.114*portal*remote+.169*open);
 skylight*=.54+.46*facing;
 vec3 keyIrr=softDiffuse(n,key,distance2,ember);
 float aperture=smoothstep(.014,.683,room);
 vec3 folded=mix(keyIrr,rayLight*falloff*keyVis*keyCos,.341);
 diffuse=bounced*vec3(.844,.982,1.037)+skylight+folded/(1.+.328*folded.r);
 diffuse+=snowLight*(.032+.119*facing)*aperture*remote;
 // Outside the fly, broad snow fill falls away at the waist. The hard
 // moon and the fire still pick out the shoulder and hood separately.
 float rimMoon=sat(dot(n,moonRay));
 float upper=smoothstep(.362,.948,at.y);
 float wall=pow(sat(dot(n,normalize(vec3(.967,.434,-.213)))),3.);
 diffuse*=mix(.501,.836,upper);
 diffuse+=snowLight*rimMoon*sightLine.w*.511;
 ao=mix(.692,1.,ambient)*mix(.293,1.,aperture);
 vec3 satin=vec3(.036,.034,.031);
 vec3 textileBase=base;
 if(piece==23.){
    // Curved, raised embroidery. These spans have the same motion as the
    // sleeve. A fibre's four-filament twist catches moving, narrow highlights.
    vec2 turns=vec2(3.*st.x+st.y*12.7,st.y*7.54);
    float twist=cos(6.283185*turns.x)*(1.-smoothstep(.23,.87,fwidth(turns.x)));
    vec3 yarnTint=vec3(.932,.934,.924)*(.953+.044*twist);
    vec3 sheen=microfacet(n,key,v,vec3(.052),.463,softAngle)*rayLight*falloff*keyVis;
    vec3 lamp=diffuse*vec3(.48,.617,.793);
    vec3 threadLight=lamp+vec3(.492,.576,.717)*(.649+.312*room+.176*nv);
    vec3 ink=threadLight*yarnTint+sheen*.87+vec3(.083,.127,.151)*pow(1.-nv,1.91);
    ink+=.57*fireLight(at,n,v,yarnTint,vec3(.048),.437);
    // The flanks are in contact with adjacent turns. The narrow crest
    // and the return to the needle hole are only resolved in a close view.
    float footprint=length(fwidth(q.xy));
    float visible=1.-smoothstep(.069,.351,footprint);
    float sink=1.-smoothstep(.0,.163,min(st.y,1.-st.y));
    float valley=1.-smoothstep(.18,.884,nv);
    float pick=sin(13.41*q.x+4.013*q.y+3.91*st.y);
    float bell=pow(sat(dot(n,normalize(key+v))),9.);
    ink*=1.-visible*(.442*valley+.259*sink+.043*(1.-pick));
    ink+=visible*(vec3(.237,.151,.054)*bell+.069*room*twist);
    // As several turns converge on a pixel, preserve the average
    // shoulder light instead of sampling a single bright crest.
    float distant=smoothstep(.42,1.41,footprint);
    ink=mix(ink,threadLight*vec3(.961,.972,.982),distant*.64);
    if(badgePower>0.){
      float pulse=badgePower;
      float glint=stitchRun(q.xy,emblem);
      vec3 moonThread=vec3(.841,1.329,1.873);
      ink*=1.-.373*pulse;
      ink+=pulse*moonThread*glint*(2.42+1.21*yarnTint.y+.33*twist);
    }
    gl_FragColor=vec4(ink*mix(.717+.141*distant,1.,room),1.);return;
 }
 bool metal=fabric==3.;
 bool rubber=fabric==4.;
 bool shell=piece>=1.&&piece<=6.;
 bool yellow=piece==3.||piece==4.||piece==5.;
 float alphaR=clamp(.366+.408*rough+.173*(weaveUV-.5),.371,.802);
 if(metal)alphaR=.247;
 if(rubber)alphaR=.492;
 vec3 f0=metal?vec3(.164,.153,.141):rubber?vec3(.023):satin;
 float dry=.52+.48*nv;
 if(shell){
   vec2 weave=texture2D(grain,tex/24.51).zw;
   float dryDye=clamp(.938+.302*weave.x+.164*(weaveUV-.57),.613,1.316);
   textileBase*=dryDye;
   float sleeveDust=smoothstep(.363,.902,normal.y+.27*(weaveUV-.5));
   float ice=texture2D(wear,tex/24.26).z;
   float drift=smoothstep(.587,.771,ice+.61*(weaveUV-.59));
   float lint=texture2D(grain,tex/12.04).a;
   float wet=smoothstep(.541,.739,.624*ice+.376*lint);
   float hold=1.-smoothstep(.748,.95,nv);
   float frost=sleeveDust*drift*(.041+.49*wet)*(.436+.564*hold);
   textileBase=mix(textileBase,vec3(.623,.747,.976),frost*(1.-mark));
   alphaR-=wet*.061;
 }
 vec3 directSpec=rayLight*falloff*keyVis*microfacet(n,key,v,f0,alphaR,softAngle);
 vec3 skySpec=snowLight*microfacet(n,soft,v,f0,.55,.57)*(.168+.743*remote);
 skySpec+=snowLight*.731*sightLine.w*microfacet(n,moonRay,v,f0,alphaR,.098);
 vec3 env=enclosure(at,r,alphaR,ember);
 vec3 canopy=schlickR(f0,nv)*env*mix(.281,.762,room)*(1.-.631*alphaR);
 if(metal){
   canopy*=1.68;
   directSpec+=schlickR(f0,nv)*bulbRay(at,r,.127)*vec3(8.,4.54,1.87)*keyVis;
 }
 // The two yarn directions have different longitudinal roughness.
 vec3 warp=normalize(tangents(normal,tex)[0]+vec3(.00001));
 vec3 weft=normalize(cross(normal,warp)+vec3(.00001));
 vec3 hl=normalize(v+key);
 float a=dot(warp,hl),b=dot(weft,hl);
 float spec=exp(-9.73*a*a-28.61*b*b)+.27*exp(-32.651*a*a-8.54*b*b);
 float sheen=sq(1.-abs(dot(warp,v)))*.0161+.059*skyRim;
 vec3 strands=rayLight*falloff*keyVis*spec*(.014+.039*skyRim)*keyCos;
 strands+=sheen*(.11*diffuse+skylight*.711);
 float tint=yellow?.739:.837;
 if(yellow){
   // Broad reflected light on the snowfield. The fill in the
   // weave keeps the yellow dye legible even where the key is occluded.
   float apertureLight=(.186+.411*portal)*(.163+.817*remote);
   diffuse+=vec3(.096,.142,.241)*apertureLight;
   diffuse+=wall*open*vec3(.214,.451,.876);
   diffuse*=mix(.746,1.014,upper);
 }
 if(shell){
    // Abrasion scatters the lantern into the grain rather than a clear
    // lacquer patch. Narrow, cool fibres pick up the sky on the far side.
    vec2 lint=texture2D(grain,tex/14.28+weaveUV*.0163).zw;
    float shot=clamp(.817+.38*lint.x+.36*(lint.y-.67),.62,1.26);
    float moist=texture2D(wear,tex/36.22+.479).z;
    textileBase*=clamp(.976+.22*(moist-.54)+.184*(lint.x-.572),.821,1.132);
    directSpec*=shot*(.42+.33*moist);
    canopy*=mix(.582,.836,moist);
    strands*=shot;
    diffuse+=snowLight*(.038+.219*facing)*remote*shot;
    if(yellow)diffuse*=vec3(.991,.917,.842);
    else {
       diffuse*=vec3(.784,.876,.951);
       diffuse+=vec3(.123,.163,.211)*portal*aperture;
    }
 }
 c=textileBase*diffuse*tint+directSpec*.624+skySpec*1.193+canopy+(shell?strands:vec3(0.));
 c+=.036*skyRim*vec3(.279,.574,.947)*aperture;
 if(!yellow&&shell){
   float rimward=pow(sat(dot(normalize(vec3(.88,.271,-.46)),n)),2.431);
   c+=vec3(.036,.086,.164)*rimward*(.311+.689*room);
   c+=fireTint*fireField(at).w*(.017+.232*skyRim)*sat(dot(n,normalize(coalSource.xyz-at))+.114);
 }
 c+=fireLight(at,n,v,textileBase,f0,alphaR)*mix(.803,1.112,room);
 if(yellow)c+=snowLight*wall*skyRim*(.083+.119*upper)*open;
 c+=.114*mark*vec3(.864,.917,1.13);
 if(mark>0.)c=mix(c,(.36*diffuse+vec3(.415,.519,.678))*.97+canopy,mark*.814);
 #else
 // The freely pivoting zip pulls follow five different animated rails.
 // Evaluate their metal response at their own position and orientation.
 float keyV=.041+.959*light.y;
 diffuse=amber*(.124+.884*sat(dot(key,n))*keyV)+vec3(.29,.46,.85)*(.113+.813*sat(dot(soft,n)));
 c=base*diffuse+vec3(.269,.413,.632)*(.071*f+.24*shine(r,soft,24.));
 c+=amber*(.018*shine(r,key,8.)+gloss(v,n,key,.526)*1.41)*keyV;
 if(fabric==3.)c+=vec3(.779,.817,.874)*(1.37*shine(r,key,48.)+1.08*shine(r,soft,29.)+.134*f);
 #endif
 if(interior>0.){c*=vec3(.369,.438,.527)*(.41+.61*smoothstep(88.,271.,q.y));ao=.35+.65*ao;}
 if(piece>=17.&&piece!=23.){
   if(piece==17.)c=c*.364+vec3(.004,.006,.009)*(.364+.639*sat(dot(n,key)));
   if(piece==19.)c=c*.407+vec3(.004,.005,.007);
   if(piece==18.)c=(vec3(.021,.022,.025)+mark*vec3(.72))*(.481+.41*sat(dot(n,soft)))*min(1.,length(c)*23.+.044);
   ao=.625+.375*ao;
 }
 if(fabric==4.)c+=vec3(.008,.009,.011)*(.58+.74*sat(dot(n,soft)));
 if(reveal>.0&&piece==3.&&interior<.5){
   vec2 rect=vec2(.5+side*(st.x-1.)*.971,st.y);
   vec3 m=texture2D(relief,clamp(rect,0.,1.)).rgb;
   float hem=smoothstep(.01,.164,rect.y)*(1.-smoothstep(.91,.99,rect.y));
   float cut=1.-smoothstep(.374,.493,abs(rect.x-.5));
   float u=rect.y+1.45*reveal-.231;
   float amount=cut*hem*smoothstep(.81,1.08,u);
   float bright=exp(-sq(8.*(u-1.052)));
   float yarn=.8+.2*sin(5.17*q.y-2.58*q.x);
   c*=1.-.454*m.r*amount;
   c=mix(c,vec3(.0082,.011,.0145)*(.92+.43*diffuse),amount*sat(m.b*1.21));
   c+=amount*(m.g*vec3(1.,.956,.73)*(1.6+2.41*bright)*yarn+m.r*bright*vec3(1.08,.48,.03));
 }
 // Two rows turn the top of the pocket at the colour break. A narrow
 // load-bearing grid runs continuously through the nylon panels.
 if((piece==1.||piece==3.||piece==4.)&&q.z>0.){
    float d=piece==1.?(1.-st.y)*(70.+51.*st.x):st.y*561.;
    float seamSpec=.39+.53*sat(dot(n,soft))+.26*sat(dot(n,key));
    c=sewing(c,q.x,d-(piece==1.?3.33:2.23),seamSpec);
    c=sewing(c,q.y,abs(q.x)-10.4,seamSpec);
    if(piece==3.||piece==4.)c=sewing(c,q.y,abs(abs(q.x)-51.)-8.37,.71*seamSpec);
    c*=1.-.25*exp(-sq(d*.63));
 }
 if(piece==5.||piece==6.){
    float d=piece==6.?(1.-st.y)*186.:st.y*434.;
    float seamSpec=.41+.49*sat(dot(n,soft))+.32*sat(dot(n,key));
    c=sewing(c,419.*st.x,d-2.44,seamSpec);
    c=sewing(c,419.*st.x+.34,d-4.87,.827*seamSpec);
    c*=1.-.357*exp(-sq(d*.693));
 }
 if(piece==1.||piece==2.||piece==3.||piece==4.||piece==5.||piece==6.){
    vec2 stitchCell=tex/4.67+vec2(.03,-.024)*sin(vec2(tex.y,tex.x)*.27);
    vec2 width=max(fwidth(stitchCell),vec2(.0001));
    vec2 ticks=abs(fract(stitchCell+.5)-.5);
    vec2 grid=1.-smoothstep(vec2(.003),.038+width*.47,ticks);
    grid*=1.-smoothstep(.082,.261,width);
    float reinf=grid.x+grid.y;
    float microDetail=texture2D(wear,tex/21.1).b;
    float nylon=.904+.167*microDetail;
    c*=mix(nylon*(1.-.198*reinf),1.,mark);
    c+=vec3(.006,.006,.008)*reinf*(1.-mark)*(.34+.66*sat(n.y));
 }
 // The sleeve mark sits proud of the cloth. Resolve the stitched edge
 // independently from the parallel satin thread on the lettering.
 if(mark>.003){
    float stitch=q.x*1.52+q.y*.64+.037*sin(q.y*1.34);
    if(piece==6.&&q.z>228.&&q.x>148.){
       vec2 offset=q.xy-vec2(148.,155.);
       stitch=length(offset)*1.697+.034*sin(q.x*1.767);
    }
    float resolved=1.-smoothstep(.18,.864,fwidth(stitch));
    float pair=sin(stitch*6.283185);
    float border=length(vec2(dFdx(mark),dFdy(mark)));
    c+=mark*resolved*pair*vec3(.118,.131,.144);
    c+=vec3(.151,.159,.171)*border;
    c*=1.-.29*resolved*pow(abs(cos(3.14159*stitch)),7.);
 }
 if(piece==6.&&side>.5&&q.z>228.){
    vec2 center=vec2(136.,170.),size=vec2(69.5,29.8);
    vec2 off=vec2(.357,-.418);
    float nw=stamp(q.xy-off,center,size,vec2(0.,.5),vec2(1.,.5));
    float se=stamp(q.xy+off,center,size,vec2(0.,.5),vec2(1.,.5));
    float inset=1.-smoothstep(.38,1.71,length(fwidth(q.xy)));
    c*=1.-inset*.41*nw*(1.-mark);
    c+=inset*mark*(.18*se-.16*nw);
 }
 if(piece==5.&&side>0.&&q.z>228.){
    // Match the 0.817-unit spacing and three-ply pattern of the physical
    // yarn. Continue the warp at the camera's angle of incidence as the
    // analytic weave resolves into individual three-dimensional filaments.
    vec2 weave=mat2(.875,.484,-.484,.875)*((q.xy-vec2(109.7624,57.))*vec2(1.027,1.)/.311)+vec2(.70135,1.8984);
    vec3 coating=vec3(0.);float inset=0.;
    // As the sleeve fills the field, match exposure to the warm light
    // carried by the three-dimensional weave. Both surfaces share it.
    vec3 illumination=mix(vec3(2.65,2.2,1.13),vec3(1.),smoothstep(.042,.082,length(relativePoint)));
    if(panel.x>0.){
       // Register real yarn in the coordinates of this cut piece. As the
       // sightline reaches the normal, its footprint becomes a sensor texel.
       vec2 chip=gl_FragCoord.xy/vec2(textureSize(macroFace,0));
       vec2 dims=vec2(textureSize(macroFace,0));
       vec2 delta=(q.xy-vec2(109.7624,57.))*vec2(1.027,1.)*(.817/.311);
       vec2 scale=panel.w*vec2(dims.x/dims.y,1.);
       vec2 cutPoint=mix(delta,(chip-.5)*scale,panel.z);
       vec2 sampleAt=cutPoint/panel.xy+.5;
       // The centre of the water lens resolves first. The radius of the
       // footprint increases as the lens gets close enough to see fibres
       // beyond the meniscus. All distances here are on the cut piece.
       vec2 threadSpace=mat2(.875,.484,-.484,.875)*cutPoint;
       float selvage=min(9.673-abs(threadSpace.x),9.136-abs(threadSpace.y));
       float edge=min(9.648-abs(cutPoint.x),8.612-abs(cutPoint.y));
       float hem=min(edge,selvage)+.141*cos(6.28*weave.x)*cos(6.28*weave.y);
       float mm=1000.*length(relativePoint);
       // An ultrawide sensor can resolve one or two more picks at the
       // edge. Continue that border past its corners before crossing it.
       hem+=(3.61+max(.0,.5*scale.x-8.62))*(1.-smoothstep(42.,51.,mm));
       float radius=3.82*(1.-smoothstep(84.,129.,mm))+12.17*(1.-smoothstep(56.,85.,mm));
       radius+=max(0.,.5*scale.x-9.)*(1.-smoothstep(42.,51.,mm));
       vec2 origin=threadSpace+vec2(.753,2.481);
       // As one bundle resolves, follow its neighbours along the warp
       // and weft. An irregular selvage stays in the fabric's coordinates.
       vec2 pick=floor(weave+.5);
       float ends=.32*sin(2.38*pick.y)+.34*cos(1.89*pick.x);
       float reach=length(origin*vec2(.93,.991));
       float edgeWidth=min(5.96,1.03+.55*radius);
       inset=smoothstep(.09,3.96,hem)*smoothstep(0.,edgeWidth,radius+.67*smoothstep(4.,8.,radius)+ends*smoothstep(.51,3.,radius)-reach);
       vec2 dx=dFdx(sampleAt),dy=dFdy(sampleAt);
       if(inset>0.&&all(lessThanEqual(abs(sampleAt-.5),vec2(.5)))){
         vec3 thread=texture2D(macroFace,sampleAt).rgb;
         // A single pixel on the sleeve can cover a bundle of a dozen
         // fibres. Integrate its footprint over the live sample.
         if(mm>61.){
           vec2 a=.341*dx+.198*dy,b=.341*dy-.198*dx;
           vec3 total=texture2D(macroFace,sampleAt+a).rgb+texture2D(macroFace,sampleAt-a).rgb
                     +texture2D(macroFace,sampleAt+b).rgb+texture2D(macroFace,sampleAt-b).rgb;
           thread=mix(thread,(thread+total)*.2,smoothstep(61.,71.,mm));
         }
         // Conserve average albedo as the filament bundles become visible.
         // These are the measured mean RGB values across the three zones
         // of the lit 3D sample, in the renderer's linear working space.
         float k=smoothstep(-5.87,1.27,cutPoint.x);
         float cool=smoothstep(2.41,7.94,cutPoint.x);
         vec3 mean=mix(vec3(.548,.169,.021),vec3(.244,.099,.032),k);
         mean=mix(mean,vec3(.278,.12,.052),cool);
         vec3 source=mix(vec3(.139,.056,.022),vec3(.087,.042,.022),k);
         source=mix(source,vec3(.069,.048,.052),cool);
         source=mix(source,vec3(.146,.051,.007),smoothstep(64.,82.,mm));
         source*=illumination;
         thread*=mix(vec3(1.),source/mean,smoothstep(42.,61.,mm));
         for(int j=0;j<pressCount;j++){
           vec3 impact=impacts[j].xyz;
           float reverberation=impacts[j].w;
           float front=length(q.xy-impact.xy)-reverberation*8.31;
           thread+=vec3(.978,.264,.058)*impact.z*exp(-sq(front*2.7)-2.73*reverberation);
         }
         coating=thread;
         if(inset>=1.){gl_FragColor=vec4(thread,1.);return;}
       }else inset=0.;
    }
    vec2 cell=floor(weave+.5);
    vec2 tile=weave-cell;
    float dir=mod(cell.x+cell.y,2.);
    float across=mix(tile.x,tile.y,dir);
    float along=mix(tile.y,tile.x,dir);
    float span=3.241*across+.041*sin(along*2.3+cell.x+cell.y);
    float wave=fract(span+.5)-.5;
    float wide=max(fwidth(weave.x),fwidth(weave.y));
    float resolve=1.-smoothstep(.22,.68,wide);
    float fine=1.-smoothstep(.09,.27,wide);
    float ridge=sqrt(max(.0,1.-wave*wave*4.));
    float occlusion=(1.-.57*pow(2.*abs(along),2.))*(1.-.78*smoothstep(.394,.493,abs(across)));
    float band=1.-smoothstep(.0,.83,min(abs(mod(cell.x+3.5,7.)-3.5),abs(mod(cell.y+3.5,7.)-3.5)));
    float bright=exp(-sq((wave+mix(.13,-.066,dir))*9.41));
    vec3 yarn=c*(1.-.18*band)*(.296+.51*occlusion)*(.947+.12*dir);
    yarn*=1.+fine*(.79*ridge-.823);
    float staple=wave*8.232+along*.632+.132*sin(3.371*along+floor(weave.x*3.241));
    float hair=1.-smoothstep(.017,.053,wide);
    float angle=cos(6.28318*staple);
    float root=cos(13.15*staple+.83*sin(4.527*staple));
    float pore=1.-hair*(.261*sq(1.-ridge)+.438*pow(.5-.5*angle,2.3));
    float moire=smoothstep(.12,.47,abs(across));
    yarn*=pore*(1.+hair*(.109*root+.095*angle-.16*moire));
    if(fine>0.){
       // Loose fibrils turn with each yarn. Filter their shadows at
       // subpixel scale so the edge of the magnified area stays quiet.
       vec2 track=vec2(mix(weave.x,weave.y,dir),mix(weave.y,weave.x,dir));
       float slope=.09*sin(3.1*track.y+cell.x+.57*cell.y);
       vec2 brush=vec2(track.x*.073+track.y*.006+slope*.014,track.y*.016);
       float nap=textureGrad(grain,brush,vec2(.073*wide,0.),vec2(0.,.016*wide)).z;
       float glint=sin((span+.043*along)*24.67+2.87*slope);
       yarn*=1.+fine*(.46*(nap-.5)+.119*glint*(1.-smoothstep(.021,.102,wide)));
    }
    yarn+=mix(vec3(.063,.128,.203),vec3(.269,.188,.105),dir)*bright*occlusion*fine;
    vec2 below=weave*.817;
    vec2 bead=(below-vec2(-.18,-.93))/1.286;
    float shadow=1.-smoothstep(.81,1.157,length(bead-vec2(.148,.094)));
    float trough=below.x*.668+below.y*.282+sin(-.871*below.y+.153*below.x)*.407;
    float warmFold=1.-.716*smoothstep(-2.94,2.892,trough);
    float ice=smoothstep(-.43,4.39,below.x-.536*below.y);
    vec3 cooled=vec3(.017,.047,.108)*ice;
    vec3 finish=yarn*(vec3(.171,.196,.246)+vec3(.812,.764,.739)*warmFold);
    finish+=cooled*(.492+.164*angle*hair+.241*bright);
    finish*=1.-shadow*.173;
    float field=1.-smoothstep(.049,.086,length(relativePoint));
    float joined=field*(1.-smoothstep(8.127,49.371,length(below-vec2(.573,1.551))));
    c=mix(c,mix(yarn,finish,joined),resolve);
    c*=illumination;
    if(inset>0.){
       c=mix(c,coating/max(.12,ao),inset);
    }
    if(wet.x>.0&&abs(q.x-109.)<3.&&abs(q.y-57.)<3.){
       // Contact sites shared with the five geometry anchors in Dew.ts.
       vec2 mm=(q.xy-vec2(109.7624,57.))*vec2(1.027,1.);
       for(int i=0;i<5;i++){
          vec3 site=i==0?vec3(-.18,.93,1.286):i==1?vec3(-1.359,-1.68,.348506):
             i==2?vec3(-1.78,-1.06,.195472):i==3?vec3(2.23,-1.07,.412806):vec3(.878,-2.411,.149176);
          vec2 beadPoint=mat2(.875,-.484,.484,.875)*(vec2(site.x,-site.y)-vec2(.573,1.551))*(.311/.817);
          vec2 anchor=vec2(109.7624,57.)+beadPoint/vec2(1.027,1.);
          c=shadowOfWater(c,anchor,mm-beadPoint,site.z*(.311/.817),.163,wet.x,nylonPixels);
       }
    }
 }
 if(wet.y>.0&&side>.5&&q.z>228.&&(piece==5.||piece==6.)){
    vec2 uv=(q.xy*.75+vec2(192.,264.))/vec2(384.,448.);
    vec4 site=texture2D(rainSites,uv);
    if(site.w>.0&&abs(q.z-floor(site.z)*.0625)<3.19*site.w+.35)
        c=shadowOfWater(c,site.xy,q.xy-site.xy,site.w,fract(site.z)/.99,wet.y,nylonPixels);
 }
 float shade=(1.-smoothstep(31.,129.,q.z))*smoothstep(213.,273.,q.y)*(1.-smoothstep(308.,471.,q.y));
 c*=1.-shade*.91;
 c+=amber*pow(sat(dot(n,normalize(vec3(-.88,.138,-.52)))),3.67)*.031;
 c*=.56+.44*smoothstep(-.42,.14,.001*q.y);
 if(side>.5&&q.z>228.&&(piece==5.||piece==6.))for(int j=0;j<pressCount;j++){
   vec3 impact=impacts[j].xyz;
   float reverberation=impacts[j].w;
    float t=reverberation;
    float envelope=smoothstep(0.,.09,t)*(1.-smoothstep(1.36,2.844,t))*impact.z;
    float r=length(q.xy-impact.xy);
    float arc=exp(-sq((r-213.*t)/23.));
    float travel=exp(-sq((q.y-213.+317.*max(.0,t-.356))*.041));
    float current=exp(-sq((r-28.*t)*.21));
    float field=exp(-sq((r-9.*t)*.69));
    float stitch=.65+.35*sin(21.8*q.y+q.x*.764);
    float contour=smoothstep(.971,.998,cos(.981*q.x+.176*q.y));

    float tracing=arc*(.043+.221*contour)+.121*current+field*.181;
    c+=vec3(1.41,.673,.151)*envelope*(tracing*stitch+travel*.046);
    // A fingertip leaves a hollow in the ripstop. Its shallow wall
    // catches the cold light at the doorway on the exposed twists only.
    vec2 delta=q.xy-impact.xy;
    float scale=length(fwidth(delta));
    float resolve=1.-smoothstep(.182,.87,scale);
    vec2 axis=delta/max(.089,r);
    float age=t-r*.094;
    float tension=exp(-sq((age-.049)*3.93))*(1.-smoothstep(.273,1.264,t));
    float front=.46+.54*dot(axis,vec2(-.838,.546));
    vec2 grid=mat2(.875,.484,-.484,.875)*((q.xy-vec2(109.7624,57.))*vec2(1.027,1.)/.311)+vec2(.70135,1.8984);
    vec2 tile=fract(grid+.5)-.5;
    float face=mod(floor(grid.x+.5)+floor(grid.y+.5),2.);
    float groove=mix(tile.x,tile.y,face);
    float core=fract(groove*3.241+.5+.09*sin(grid.x+grid.y))-.5;
    float spark=exp(-sq((core+.081)*7.18))*(1.-smoothstep(.26,.47,abs(groove)));
    float filament=mix(.283,spark,1.-smoothstep(.029,.111,scale));
    float local=envelope*resolve;
    float dimple=exp(-sq(r/(1.472+1.521*t)))*exp(-2.97*t);
    c*=1.-local*(.319*dimple+.213*tension*(1.-front));
    c+=local*vec3(.391,.518,.791)*tension*front*(.103+1.068*filament);
 }
 if(badgePower>0.&&q.z>0.){
    float litMark=mark*badgePower;
    c*=1.-.216*litMark;
    c+=vec3(.78,1.05,1.373)*litMark*stitchRun(q.xy,emblem)*3.03;
 }
 gl_FragColor=vec4(c*ao,1.);
}
`,rt=qt+ea,ta=t=>t.replace(/_[lr]$/,"");function na(t){const e=ta(t),n=/^(slide|chain|grommet|stop)/.test(e),s=/^(tape|border|guard|hook|pouch|rubber|lock|tongue|braid|lanyard|toggle)/.test(e),a=e==="satin"?[.827,.812,.772]:n?[.042,.043,.046]:s?[.0085,.0087,.0091]:["join","face","bib","cuff","selvedge","strap","edge","gusset"].includes(e)?[.892,.337,.0044]:["lining","opening"].includes(e)?[.027,.021,.012]:["collar","peak","toggle","fastener","hook"].includes(e)?[.0052,.0057,.0064]:[.0148,.0174,.0227],r=1+["mantle","cowl","face","bib","cuff","shoulder","strap","pouchB","pouchC","collar","peak","hook","guard","lining","opening","gusset","tricot","tag","tolerance","duct","tabsew","keeper","satin"].indexOf(e),o=t.endsWith("_l")?1:t.endsWith("_r")?-1:0,i=e.match(/^(?:tape|border|rubber|lock|chain|stop)([A-E])$/),m=i?i[1].charCodeAt(0)-64:0,d=m>3?m===4?1:-1:/^(shoulder|cuff|strap|hook|gusset|armfold|opening|selvedge|duct|satin)$/.test(e)?o:0;return{track:{value:m},arm:{value:d},rod:{value:St.includes(t)?1:0},piece:{value:r},side:{value:o},pigment:{value:new q(...a)},fabric:{value:e==="mantle"?1:e==="cowl"?2:n?3:s?4:0}}}async function aa(t){const e=new Q,[n,s,a,r]=await Promise.all([De(t,"torre/garment"),Jn(t),Ke(t,"torre/twill.wtx",8),Ke(t,"torre/crush.wtx",8)]);for(const m of s)e.add(m.group);const o={coalSource:{value:new pe},lean:{value:new q},reach:{value:new q},macroFace:{value:null},panel:{value:new pe},rainSites:{value:null},wet:{value:new ee},emblem:{value:-100},badgePower:{value:0},ember:{value:.83},impacts:{value:[]},pressCount:{value:0},relief:{value:a},reveal:{value:0},sleeves:{value:new ee},vents:{value:new ee},wind:{value:0},hood:{value:0},tension:{value:.61},clockTime:{value:0},fasten:{value:new pe},shellPose:{value:e.matrixWorld},inversePose:{value:new we},insignia:{value:en()},grain:{value:a},wear:{value:r}};for(const m of n){const d=new G({side:ae,uniforms:{...o,...na(m.name)},vertexShader:rt,fragmentShader:it}),c=Fe(m,d);if(c.frustumCulled=!1,St.includes(m.name))for(const v of s){const g=c.clone();g.material=new G({vertexShader:rt,fragmentShader:it,side:ae,uniforms:{...d.uniforms,arm:{value:v.number===3?1:v.number===4?-1:0},track:{value:v.number+1}}}),v.group.add(g)}else e.add(c)}function i(m){o.clockTime.value=m,e.updateWorldMatrix(!0,!0),o.inversePose.value.copy(e.matrixWorld).invert();for(const d of s)d.update(d.movement,m,o.wind.value);o.fasten.value.set(s[0].movement,s[1].movement,s[2].movement,500-s[0].position.y),o.vents.value.set(s[3].movement,s[4].movement)}return{coat:e,common:o,lines:s,update:i}}function oa(t,e){const{widthSegments:n,heightSegments:s}=t.parameters,a=t.getAttribute("position"),r=t.getAttribute("normal"),o=ie(e?32904:98941),i=[],m=[],d=[],c=[],v=[],g=new q,l=new q,f=new q;function p(w,z){const F=n*w,S=(1-z)*s,j=Math.floor(F),D=Math.min(s-1,Math.floor(S)),M=F-j,P=S-D;g.setScalar(0),l.setScalar(0);for(let x=0;x<4;x++){const L=(D+(x>>1))*(n+1)+j+(x&1),T=(x&1?M:1-M)*(x>=2?P:1-P);g.addScaledVector(f.fromBufferAttribute(a,L),T),l.addScaledVector(f.fromBufferAttribute(r,L),T)}g.x*l.x+g.z*l.z<0&&l.negate(),l.normalize()}const h=new q,u=new q,y=new q,k=new q;function A(w,z,F,S){const j=[],D=[],M=[],P=F<.14;for(let x=0;x<=w;x++){const L=S(x/w);p(L[0],Math.max(0,Math.min(1,L[1]))),j.push(g.clone().addScaledVector(l,L[2])),D.push(l.clone()),M.push(L)}for(let x=0;x<=w;x++){h.subVectors(j[Math.min(x+1,w)],j[Math.max(0,x-1)]).normalize(),u.crossVectors(h,D[x]).normalize(),y.crossVectors(u,h);const L=F*(.121+.879*Math.pow(Math.sin(Math.PI*x/w),.35)),T=i.length/3;for(let V=0;V<z;V++){const E=Math.PI*2*V/z+.371;k.copy(u).multiplyScalar(Math.sin(E)).addScaledVector(y,Math.cos(E));const B=g.copy(j[x]).addScaledVector(k,L);if(i.push(B.x,B.y,B.z),m.push(k.x,k.y,k.z),d.push(M[x][0],M[x][1]),c.push(.84+.14*Math.sin(Math.PI*x/w),P?.11:.369),x){const O=T+V,_=T+(V+1)%z;v.push(O-z,_-z,O,_-z,_,O)}}}}if(e)for(let w=29;w<89;w++)for(let z=0;z<16;z++){const F=(w+.5)*Math.PI,S=o(),j=(w+.5+.048*Math.cos(6.13*w+3.13*z))/118;for(const D of[-1,1]){const M=.368+.256*S+.198*Math.sin(F)+.18*o(),P=.31+.166*o();A(7,5,P,x=>{const L=.109+.187*x+.052*Math.sin(x*4.2+.19);return[j+D*L/118,(z+.042+.97*x+.071*Math.sin(w*.6+z*.314))/16,-.391+M*Math.sin(Math.PI*x)+.112*Math.cos(x*5.32+S)]})}}for(let w=0;w<(e?1102:637);w++){const z=.5+.54*(o()-.5),F=e?o()<.47?.08+.81*o():.034+o()**2*.063:.938-.18*o()**3,S=o()*6.283,j=1.17+o()**2*3.67,D=.511+o()**2*2.63,M=o()-.5;A(6,3,.034+o()*.052,P=>{const x=D*Math.sin(P*Math.PI);return[z+(P*j*Math.sin(S)+x*M)/639,F+(P*j*Math.cos(S)-x*M)/(e?42:136),-.067+x-.123*P]})}const b=new oe;return b.setAttribute("position",new Z(i,3)),b.setAttribute("normal",new Z(m,3)),b.setAttribute("uv",new Z(d,2)),b.setAttribute("patina",new Z(c,2)),b.setIndex(v),b}async function lt(t,e,n=2048,s=!1){const a=t.quality<=1?1024:t.quality>=4?n:Math.min(n,2048),r=await pn(t.asset("approach/"+e),!0,a);return r.anisotropy=Math.min(4,t.renderer.capabilities.getMaxAnisotropy()),s&&(r.wrapS=r.wrapT=ht),{value:r}}const Lt=`uniform vec3 pigment,reach;
uniform float kind,ember,clock;
uniform sampler2D grain,wear,hide,hideArm;
varying vec3 V,q,N,atCampSite;
varying vec2 st,ao;

float fadeFrequency(float x){
 return 1.-smoothstep(.31,1.03,abs(fwidth(x)));
}
float th(float x){return exp(-x*x);}
float knitThread(vec2 p){
 float x=fract(p.x)-.5;
 float k=abs(x)-.247-.129*cos(6.283185*p.y+.913);
 float strand=th(k/.141);
 float y=fract(p.y+1.382*abs(x))-.5;
 float stitch=th(y/.266);
 return .47*strand+.24*stitch+.29*strand*stitch;
}
vec3 knit(vec3 n,vec3 v,vec3 l,float d2){
 bool cap=kind>9.5;
 vec2 dimensions=vec2(cap?118.:163.,kind==11.?16.:cap?41.:69.);
 vec2 p=st*dimensions;
 p+=.071*(texture2D(wear,st*vec2(4.31,1.06)).rg-.5);
 vec2 yarnUv=vec2(p.x*.136,p.y*.107);
 vec4 nap=texture2D(grain,yarnUv);
 float fine=fadeFrequency(p.x)*fadeFrequency(p.y);
 float k=knitThread(p);
 float rib=.5+.5*cos(p.x*3.14159+.173*sin(p.y*.43+p.x*.673));
 vec2 slope=vec2(knitThread(p-vec2(.128,0.))-knitThread(p+vec2(.128,0.)),
                 knitThread(p-vec2(0.,.18))-knitThread(p+vec2(0.,.18)));
 slope*=.773*fine;slope+=.364*(nap.rg-.5);
 slope.x+=.292*fadeFrequency(p.x*.5)*sin(3.14159*p.x);
 vec3 ns=textureSlope(n,q,st,slope);
 float cavity=mix(1.,.513+.641*k+.291*rib,fine);
 float motes=grainHash(floor(yarnUv*471.));
 float frost=smoothstep(.67,.994,motes)*smoothstep(.868,.983,nap.z)*fadeFrequency(p.x*.5);
 float wool=clamp(.863+1.04*(nap.z-.546)+.413*(nap.w-.54),.413,1.372);
 vec3 felt=pigment*wool*cavity*.867+vec3(.081,.123,.179)*frost;
 float nv=u01(dot(v,ns)),fuzz=pow(1.-nv,2.051);
 vec3 indirect=interiorAmbient(ns,ember);
 vec3 key=softDiffuse(ns,l,d2,ember);
 vec3 bright=lampFlux(ember)*nearLamp(d2);
 float direct=sightLine.z;
 float rim=pow(1.-u01(dot(n,v)),3.31);
 // Wool picks up the glow of the surrounding fly at glancing angles.
 vec3 incident=key+indirect;
 vec3 cream=incident*felt*.994;
 cream+=(.016*fuzz+.0011)*incident*cavity+.021*rim*(snowLight*sightLine.y+bright*direct);
 cream+=.241*microfacet(ns,l,v,vec3(.021),.747,.131)*direct*bright;
 float reflectSky=smoothstep(-.1,.85,ns.z+.2*ns.y);
 cream+=snowLight*(.006+.012*reflectSky)*shortAO()*wool*cavity;
 float loop=cos(45.2*p.x+nap.r*3.641+6.912*sin(2.71*p.y));
 float napLight=.19*loop*fadeFrequency(p.x*7.19);
 cream*=.98+napLight+.177*(nap.a-.517);
 float hoar=smoothstep(.633,.847,texture2D(wear,q.xy*.053).z);
 float lint=hoar*smoothstep(.734,.982,motes)*fadeFrequency(.83*p.x);
 cream+=vec3(.038,.073,.128)*lint*(.34+.57*sightLine.x)*(.41+.591*k);
 if(ao.y<.7){
    float edge=pow(1.-u01(dot(n,v)),2.13);
    float filament=1.-smoothstep(.14,.29,ao.y);
    float heat=.43+direct*1.18+.22*edge;
    cream=cream*(1.+.22*filament)+vec3(.138,.089,.053)*heat*(.073+.124*filament);
    cream+=snowLight*(.057+.182*filament)*edge*shortAO();
 }
 return cream*mix(.28,1.,sightLine.x);
}
void main(){
 vec3 n=normalize(N),v=normalize(V);
 if(dot(n,v)<0.)n=-n;
 vec3 p=atCampSite;
 vec3 d=vec3(-.47,.936,.357)-p;
 vec3 l=normalize(d);
 float r2=dot(d,d);
 if(kind==1.){
   vec2 bevel=min(st,1.-st);
   float tube=.63+.31*pow(u01(dot(n,v)),.563);
   float diffuser=.886+.149*smoothstep(.02,.293,bevel.y)-.18*th((bevel.y-.079)/.044);
   float grooves=cos(st.x*401.924)*fadeFrequency(st.x*64.);
   float frost=texture2D(wear,q.xy*.027).b;
   float ends=1.-smoothstep(.06,.38,bevel.y);
   float rim=th((bevel.y-.109)*39.)+.71*th((bevel.y-.146)*71.);
   float pattern=cos(46.12*st.y)*fadeFrequency(st.y*7.34);
   vec3 temp=mix(vec3(12.14,6.783,2.617),vec3(5.14,1.67,.238),ends);
   vec3 porcelain=vec3(.048,.082,.141)*(.34+.66*max(0.,n.z))*(.44+.56*sightLine.x);
   vec3 c=(porcelain+temp*(1.35*ember))*tube*diffuser*(.861+.283*frost+.102*grooves);
   c*=1.-.436*rim+.119*pattern;
   gl_FragColor=vec4(c,1.);return;
 }
 if(kind>=9.&&kind<=11.){
   gl_FragColor=vec4(knit(n,v,l,r2),1.);return;
 }
 bool metal=kind==2.||kind==3.||kind==31.;
 bool ceramic=kind==4.||kind==15.;
 bool cord=kind==5.||kind==6.||kind==18.;
 bool textile=kind>=33.||kind==16.||kind==17.||kind==19.||kind==22.||kind==23.||kind==8.;
 bool leather=kind==7.||kind==12.||kind==13.;
 bool black=kind==20.||kind==28.||kind==24.;
 bool coffee=kind==14.;
 vec2 map=q.xy+q.z*vec2(.716,-.581);
 vec2 textileUV=map/195.31;
 vec4 creases=texture2D(wear,textileUV);
 vec4 speckle=texture2D(wear,map/54.12+vec2(.37,.96));
 vec4 fleck=texture2D(grain,map/26.51);
 float rough=.5;
 vec3 base=pigment;
 vec3 f0=vec3(.034);
 float freq=fadeFrequency(map.x*1.18);
 vec2 slope=.152*(fleck.xy-.5)+.276*(speckle.xy-.5);
 float dust=.878+.306*speckle.a;
 if(leather){
    vec2 uv=(q.xy+q.z*vec2(.437,-.574))/164.;
    vec3 fineNormal=texture2D(hide,uv).rgb;
    vec3 surface=texture2D(hideArm,uv).rgb;
    slope=.481*(creases.xy-.5)+.563*(speckle.xy-.5)+1.341*(fineNormal.xy-.5);
    vec3 grainA=texture2D(hide,uv*2.51).rgb;
    slope+=.386*(grainA.xy-.5);
    float weariness=.673*speckle.z+.242*creases.z+.21*grainA.r;
    base*=clamp(.997+.81*(weariness-.557)+1.02*(surface.x-.94),.37,1.27)*dust;
    float cold=th((q.y+102.)/39.)*smoothstep(.535,.821,weariness);
    base+=vec3(.079,.054,.027)*cold;
    rough=clamp(.532+.237*(surface.y-.621)+.304*(speckle.b-.51),.293,.727);
    f0=vec3(.026,.024,.021);
 }else if(metal){
    base*=.163;
    slope=.074*(speckle.xy-.5);
    rough=.242+.17*speckle.b;
    f0=pigment*.884;
 }else if(ceramic){
    float chip=smoothstep(.632,.745,speckle.b)*smoothstep(.733,.796,creases.w);
    float ring=th((q.y+71.3)/1.28);
    float patina=th((q.y+161.3)/4.76);
    float edge=1.-.167*ring-.143*patina;
    base*=vec3(.703,.743,.777)*edge*(1.-.816*chip)*(.92+.168*speckle.z);
    if(kind==4.)base=mix(base,vec3(.039,.072,.082),.674*th((q.y+71.)/1.665));
    // Speckled kiln glaze with a few chips at the rolled steel lip.
    vec2 millimetres=vec2(atan(q.x,q.z-353.)*47.1,q.y);
    vec2 cell=millimetres/.916;
    vec2 place=floor(cell);
    float speck=grainHash(place);
    float peel=grainHash(place+173.1);
    vec2 gap=fract(cell)-vec2(.18+.65*peel,.18+.65*grainHash(place*.7192));
    float aa=length(fwidth(cell));
    float weight=1.-smoothstep(.39,1.61,aa);
    float flecks=(1.-smoothstep(.174,.327,length(gap)))*step(.92,speck)*weight;
    float flaw=smoothstep(.49,.77,speckle.b)*smoothstep(.166,.82,patina);
    base*=1.-.817*flecks-.21*flaw;
    base=mix(base,vec3(.052,.041,.031),chip*.71);
    base+=vec3(.121,.137,.137)*pow(peel,12.)*weight;
    slope=.092*(speckle.xy-.5);
    rough=clamp(.219+.119*creases.a+.158*chip,.171,.516);
    f0=vec3(.058);
 }else if(cord){
    float phase=217.*st.y-5.*st.x;
    float braid=cos(6.283*phase)*fadeFrequency(phase);
    float bias=sin(3.14159*(phase*.37+st.x*8.));
    float wrap=texture2D(grain,st*vec2(.414,3.89)).r;
    base*=.89+.281*braid+.27*(wrap-.42);
    base*=1.-.537*smoothstep(.637,.731,bias)*fadeFrequency(phase*.351);
    slope+=vec2(.23*braid,.164*(wrap-.49));
    rough=.652;
 }else if(textile){
    float weight=kind==8.?.82:1.16;
    slope=weight*((creases.rg-.5)*1.047+.448*(speckle.rg-.5))+.263*(fleck.rg-.5);
    float twill=clamp(.86+.46*(fleck.b-.498)+.62*(speckle.b-.471)+.22*(creases.z-.441),.521,1.29);
    base*=twill*1.18;
    rough=.469+.364*creases.a;
    f0=vec3(.019);
    if(kind==17.)base*=.638;
    if(kind==34.||kind==35.){
       // Wool weft and herringbone break. The coarser coloured stripes
       // wrap the folds. Stop evaluating the individual picks at distance.
       float warp=q.x+.129*q.z+1.85*(speckle.b-.52);
       float off=abs(mod(warp+143.,246.)-123.);
       float navy=(1.-smoothstep(11.,13.,off))+.8*(1.-smoothstep(1.6,3.6,abs(off-26.)));
       float red=(1.-smoothstep(6.,9.,abs(off-43.)))+.85*(1.-smoothstep(1.1,3.,abs(off-57.)));
       vec3 wool=mix(vec3(.686,.559,.413),vec3(.015,.051,.087),navy);
       wool=mix(wool,vec3(.411,.061,.024),red);
       wool=mix(wool,vec3(.159,.067,.047),.34*smoothstep(92.,94.,off));
       float split=fract(warp/13.);
       float herring=(q.y+.872*q.z)*.441+5.32*abs(split-.5);
       float yarn=sin(6.283*herring)*fadeFrequency(herring);
       float knit=cos(warp*3.14159)*fadeFrequency(warp*.5);
       slope+=vec2(.193*knit,.22*yarn);
       base=(kind==34.?wool:vec3(.43,.301,.18))*twill*(.98+.171*yarn+.116*knit);
       f0=vec3(.022);
       rough=.788;
    }else if(kind==16.||kind==17.||kind==33.||kind==36.){
       vec2 check=map/6.17;
       float lines=max(th((fract(check.x)-.51)*10.)*fadeFrequency(check.x),
                       th((fract(check.y)-.51)*10.)*fadeFrequency(check.y));
       slope+=.117*lines;
       base*=1.-.218*lines;
       if(kind==33.){
          float seam=fract(10.2*st.y+.109*cos(12.566*st.x)+.061*sin(18.85*st.x+3.*st.y));
          base*=1.-.429*th((seam-.5)/.082);
          rough=.416+.22*speckle.z;
       }
    }
 }else if(black){
    rough=.622+.168*speckle.z;
    slope*=.317;
 }else if(coffee){
    slope*=.032;
    f0=vec3(.026);
    rough=.108;
 }
 vec3 nf=textureSlope(n,q,map,slope);
 if(coffee){
    // Gravity levels the surface as the cup rises. Capillary waves ride
    // over the slower slosh and compress against the rolled enamel lip.
    vec2 r=q.xz-vec2(0.,353.);
    float edge=length(r);
    float raised=smoothstep(34.,78.,reach.y);
    vec2 radial=r/max(.01,edge);
    vec2 axis=vec2(.39,.921);
    vec2 ripple=axis*(sin(dot(r,axis)*.116-clock*7.83)*(.014+.066*raised));
    ripple+=radial*(cos(edge*.623-clock*11.7)*(.009+.022*raised)-.218*smoothstep(40.,44.,edge));
    nf=normalize(nf+vec3(ripple.x,0.,ripple.y));
 }
 float cavity=shortAO()*mix(.717,1.,ao.x);
 float nv=u01(dot(nf,v));
 vec3 r=reflect(-v,nf);
 vec3 key=lampFlux(ember)*nearLamp(r2);
 float a=.06/max(.106,sqrt(r2));
 vec3 incoming=interiorAmbient(nf,ember)+softDiffuse(nf,l,r2,ember);
 float turn=u01(.44+.58*dot(nf,normalize(vec3(.49,.249,.99))));
 float fill=(.021+.166*turn+.089*pow5r(1.-nv))*sightLine.x;
 vec3 sky=snowLight*fill*(.364+1.38*sightLine.y);
 vec3 c=base*(incoming+sky)*mix(.283,1.,cavity);
 vec3 env=enclosure(p,r,rough,ember);
 if(kind>=33.){
    // Broad blue fill off the snow at the opening and grazing wool nap.
    float lip=u01(.462+.53*n.z+.326*n.y);
    c+=snowLight*(.11*lip*base+.013*lip*pow(1.-nv,1.84))*cavity;
    if(kind==34.||kind==35.)c+=.049*(incoming+sky)*pow(1.-nv,1.49)*cavity;
 }
 float occlusion=clamp(.123+.921*sightLine.x,.134,1.);
 float bounce=metal?.887:ceramic?.852:black?.162:leather?.468:.38;
 vec3 spec=env*schlickR(f0,nv)*(1.-.681*rough)*bounce*occlusion;
 spec+=key*sightLine.z*microfacet(nf,l,v,f0,rough,a);
 if(coffee||ceramic||metal){
    vec3 reflection=wetMirror(p,nf,v,rough*.712,ember);
    float lit=pow(u01(sightLine.z),.28);
    spec+=schlickR(f0,nv)*max(vec3(0.),reflection-env)*lit;
    if(coffee){
       float fresnel=.022+.246*pow5r(1.-nv);
       spec=fresnel*reflection*.721+vec3(.003,.004,.006)*smoothstep(.82,.99,st.y);
       c=vec3(.016,.006,.001)*incoming*(.436+.564*st.y);
       vec2 spot=q.xz-vec2(0.,353.);
       float tea=length(spot);
       float line=th((tea-43.05)/.892);
       float bubbles=grainHash(floor(spot*.673))*grainHash(floor(spot*1.76+.46));
       c+=vec3(.09,.047,.013)*line*(.407+.738*bubbles);
       c+=vec3(.352,.221,.089)*smoothstep(.614,.918,bubbles)*smoothstep(39.,45.,tea);
       spec+=vec3(.247,.136,.064)*line*th((spot.x+26.)/13.16);
    }
 }
 if(cord||textile||leather)c+=(.011+.093*pow5r(1.-nv))*.67*(incoming+sky)*cavity;
 c+=fireLight(p,nf,v,base,f0,rough)*occlusion;
 c+=spec*(leather?.73:textile?.67:1.);
 // Narrow sheen along the nap of the knuckles and the rounded knees.
 float veiling=.046*pow5r(1.-u01(dot(n,v)))*turn;
 c+=snowLight*veiling*occlusion*(.417+.537*sightLine.y);
 gl_FragColor=vec4(max(vec3(.000026),c),1.);
}

`,sa=["","lamp","cleat","steel","enamel","cord","core","glove","floor","Merino neck gaiter","Wool cap","Folded rib","grip","boot","coffee","inside","puffer","flap","lace","bed","frame","strap","trouser","gaiter","rubber","web","welt","thread","sole","orange","pad","zip","yellow","quilt","wool","felt","canvas"],ia={quilt:3701126,wool:13212518,felt:14140845,canvas:3631474,zip:2435122,web:14055723,welt:4344919,rubber:1645859,grip:4604736,flap:8799521,frame:2105638,strap:2106672,inside:1118998,coffee:2299407,lamp:16757622,steel:11253182,cleat:9016213,trouser:3225925,pad:2172460,gaiter:1382944,thread:4405553,glove:3355447,sole:1119256,yellow:16757017,boot:8736809,orange:16604425,lace:13528870,floor:3621455,bed:4482676,enamel:15918795,puffer:2447466,cord:12010263,core:15503906},At=`
 attribute vec2 patina;
 uniform vec3 reach;
 uniform float held;
 varying vec3 q,N,V,atCampSite;
 varying vec2 st,ao;
 void main(){
   q=position;
   // These parts share a closed grip around the cup. The selected
   // components are disconnected from the rest of the atlas.
   vec3 placed=position;
   if(held>.5&&abs(q.x)<205.&&q.y> -204.&&q.y<0.&&q.z>185.&&q.z<440.)placed+=reach;
   // Plant each heel on its own slope. The two ankles are staggered by
   // 84 mm. Ease the adjustment up the gaiters, leaving the knees fixed.
   if(held>=0. && q.y < -323. && q.z>235.){
      float along=q.z-(q.x>0.?84.:0.);
      float heel=1.-smoothstep(475.,673.,along);
      placed.y-=(8.+34.*heel)*(1.-smoothstep(-515.,-323.,q.y));
   }
   atCampSite=mat3(modelMatrix)*placed+(modelMatrix[3].xyz-vec3(441.,-549.,25.));
   st=uv;
   ao=patina;
   vec4 v=modelViewMatrix*vec4(placed,1.);
   gl_Position=projectionMatrix*v;
   N=mat3(modelMatrix)*normal;
   V=(-v.xyz)*mat3(viewMatrix);
 }`;async function ra(t,e,n,s,a,r,o){const[i,m,d]=await Promise.all([De(t,"alpine/walker"),lt(t,"leather_nor_gl.jpg",2048,!0),lt(t,"leather_arm.jpg",2048,!0)]),c=new Q;c.scale.setScalar(.001);for(const v of i){const g=v.name.replace(/^fixed-/,""),l=Math.max(0,sa.indexOf(g)),f=/^(glove|grip|welt|strap|cleat|tab|sole|thread|coffee|enamel|inside|steel)$/.test(v.name),p=new G({uniforms:{coalSource:o,ember:e,grain:n,hide:m,hideArm:d,wear:s,reach:a,clock:r,held:{value:v.name.startsWith("fixed-")?-1:f?1:0},pigment:{value:new yt(ia[g]||2503990)},kind:{value:l}},side:ae,vertexShader:At,fragmentShader:Lt});c.add(Fe(v,p))}return c}function la(t,e,n){const s=new Q;s.scale.setScalar(.001);for(let a=0;a<3;a++){const r=a===2?492:236,o=a===0?84:a===1?41:63,i=new Be(1,1,r,o),m=i.attributes.position;for(let g=0;g<=o;g++)for(let l=0;l<=r;l++){const f=(l/r-.5)*2*Math.PI,p=1-g/o,h=Math.sin(f),u=Math.cos(f),y=Math.sin(p*Math.PI);let k,A,b;if(a===0){const w=5.1*Math.sin(p*16.17+h*3.12+u*4.8)+3.21*Math.cos(37*p+6.7*h),z=19*(1-p)+9*y+4*p+3.47*Math.cos(9*f+.71*p)+w;k=(84+z+3.81*p)*h,A=-185+p*(207+41*u+4*h)+10*y*Math.sin(f*3+p)+w*.44,b=(103+z)*u+12*(1-p)+3.9*Math.sin(f*3.1)*y,b-=Math.max(0,u)*84*(1-p)**1.39;const F=Math.max(0,u)**5,S=Math.sin(16.1*p+3.34*h)+.61*Math.cos(26.56*p+4.182*h);b+=F*(-7.2+4.11*S)*Math.sin(1.46*p),b+=(4.6+2.41*h)*Math.sin(8.2*p+3.2*f)*p*F,A+=4.16*Math.sin(2.36*f+.74)*p+2.84*S*(1-p)*F,k+=3.26*S*h*Math.sin(p*Math.PI),b+=F*12*y}else{const w=a===1?Math.cos(1.54*p):1,z=Math.min(1,Math.min(p,1-p)*19),F=a===2?2.1*Math.sin(Math.PI*z)-2.41*(1-z):0,S=(.834+.426*y)*(Math.cos(3*f+7*h)+.76*Math.sin(59*f+.214*y)+.193*Math.sin(118*f))+F+1.324*Math.sin(f*8-.263*p)+.659*Math.sin(18*f+p*3.63);k=(a===1?95:101+4*y)*h*w+h*S,b=(a===1?111:115+4*y)*u*w-10+u*S,A=-24+Math.max(-.51,u)*53+h*2+(a===1?100*Math.sin(p*1.57)+24:42*p),A+=1.7*Math.sin(f*4+p*.73)+1.46*Math.cos(f*7+.27*p),A+=h*(1-p)*3.16+.34*Math.sin(35*f+.29)*Math.pow(1-p,3)}m.setXYZ(g*(r+1)+l,k,A,b)}i.computeVertexNormals();const d=new Z(new Float32Array(m.count*2).fill(1),2);i.setAttribute("patina",d);const c=new G({vertexShader:At,fragmentShader:Lt,uniforms:{coalSource:n,ember:t,grain:e,held:{value:0},clock:{value:0},reach:{value:new q},hide:e,hideArm:e,wear:e,kind:{value:9+a},pigment:{value:new yt(a?4867656:3159102)}},side:ae}),v=new se(i,c);if(v.name=["Merino neck gaiter","Wool cap","Folded rib"][a],s.add(v),a!==1){const g=new se(oa(i,a===2),c);g.name=a===2?"Folded rib stitches":"Merino fibres",s.add(g)}}return s}function ca(t){const e=ie(785511),n=new oe,s=1967,a=new Float32Array(3*s),r=new Float32Array(2*s);for(let l=0;l<s;l++)a[3*l]=e(),a[3*l+1]=e(),a[3*l+2]=e(),r[2*l]=e()**2*.476,r[2*l+1]=e();n.setAttribute("position",new H(a,3)),n.setAttribute("birth",new H(r,2));const o={ember:t,age:{value:0},level:{value:0},height:{value:0},lamp:{value:new q}},i=new G({uniforms:o,depthTest:!0,depthWrite:!1,transparent:!0,vertexShader:`
    attribute vec2 birth;
    uniform vec3 lamp;
    uniform float age,level,height,ember;
    varying vec4 color;
    varying vec2 axis;
    varying float soft;
    void main(){
       float t=max(0.,age-birth.x);
       float angle=position.x*6.283185;
       float k=position.z;
       float fine=step(.69,k);
       float rise=(.317+2.541*position.y)*(.563+.491*birth.y);
       float source=pow(birth.y,.623)*.368;
       float vt=1.87+.872*k;
       float dt=(1.-exp(-vt*t))/vt;
       float spread=source+dt*(.21+1.313*k);
       float drift=2.731*(t-dt);
       float lift=rise*dt-3.637*(t-dt);
       float swirl=(.073+.49*position.y)*sin(5.12*t+angle*.71);
       vec3 center=vec3(spread*cos(angle)+drift,.014+lift,spread*sin(angle)*.717);
       center.y=mix(center.y,.026+.691*rise*dt+.114*swirl-.118*t,fine);
       center+=vec3(.38,.11,.36)*swirl*dt;
       vec3 light=lamp-center;
       float fall=1./(.113+dot(light,light));
       vec3 p=(modelViewMatrix*vec4(center,1.)).xyz;
       gl_Position=projectionMatrix*vec4(p,1.);
       float physical=mix(.003+.013*position.y,.041+.192*t,fine);
       float pixels=.5*physical*projectionMatrix[1][1]*height/max(.01,-p.z);
       float turn=angle+t*(.981+k*4.261);
       float glint=pow(.5+.5*sin(turn*5.),8.);
       gl_PointSize=clamp(pixels,1.14,94.);
       float life=mix(.84,1.93,fine);
       float fade=1.-smoothstep(life*.216,life,t);
       float alpha=smoothstep(.0,.031,t)*fade*smoothstep(-.039,.079,center.y);
       alpha*=min(1.,pixels*.853)*level;
       vec3 blue=vec3(.119,.241,.476)*(.784+glint*4.93);
       vec3 amber=vec3(1.231,.526,.135)*fall*(.527+glint*1.21);
       color=vec4(blue+amber*(ember*1.295),alpha*mix(.876,.071,fine));
       soft=fine;axis=vec2(cos(turn),sin(turn));
    }`,fragmentShader:`
    varying vec4 color;
    varying vec2 axis;
    varying float soft;
    void main(){
       vec2 p=2.*gl_PointCoord-1.;
       vec2 q=vec2(dot(p,axis),dot(p,vec2(-axis.y,axis.x)));
       q.y*=mix(1.62,1.,soft);
       float radius=dot(q,q);
       float disc=mix(1.-smoothstep(.086,.836,radius),exp(-radius*4.71),soft);
       gl_FragColor=vec4(color.rgb,color.a*disc);
    }`}),m=new Q;m.name="Wind-blown powder";const d=()=>new xe(n,i),c=[],v=new q(-.47,.936,.357);return{cloud:m,update:(l,f)=>{let p=0;for(let h=0;h<6&&f.u<.28;h++){const u=l.get("gust",h);if(u.age<0||u.age>=2.47||u.point.distanceToSquared(K)>8.9**2||u.point.y>K.y+1.1)continue;if(p===c.length){const A=d();p>0&&(A.material=i.clone()),A.material.uniforms.ember=t,A.frustumCulled=!1,c.push(A),m.add(A)}const y=c[p++],k=y.material.uniforms;y.visible=!0,y.position.copy(u.point).sub(K),k.lamp.value.copy(v).sub(y.position),k.age.value=u.age,k.height.value=f.height,k.level.value=u.weight}for(let h=p;h<c.length;h++)c[h].visible=!1}}}const fa=`precision highp sampler3D;
uniform sampler3D weather;
uniform sampler2D solid;
uniform vec4 crop;
uniform vec3 hearth;
uniform vec2 clipRange;
uniform float seconds,wind,flare;
uniform int samples;
varying vec2 pos;
varying vec3 beam;

// Integrate hot gas along the camera ray only as far as the first solid
// surface. The crossed logs cut into the base of the fire from any angle.
vec2 eddy(vec3 q){return textureLod(weather,q,0.).rg-vec2(.478,.534);}
float sq(float x){return x*x;}
float column(vec2 a,float radius){
  return 1.-length(a)/radius;
}
void main(){
 vec2 lens=crop.xy+pos*crop.zw;
 float depth=texture2D(solid,lens*.5+.5).r;
 float maxT=length(beam)*clipRange.x*clipRange.y/mix(clipRange.y,clipRange.x,depth);
 vec3 ray=normalize(beam);
 vec3 eye=(cameraPosition-vec3(441.,-549.,25.))-hearth;
 vec3 a=(vec3(-.382,.023,-.348)-eye)/ray;
 vec3 b=(vec3(.854,1.443,.348)-eye)/ray;
 vec3 lo=min(a,b),hi=max(a,b);
 float start=max(max(lo.x,lo.y),max(lo.z,.001));
 float finish=min(min(hi.x,hi.y),min(hi.z,maxT));
 if(start>=finish){gl_FragColor=vec4(0.);return;}
 float stepSize=clamp((finish-start)/float(samples),.0054,.055);
 float t=seconds;
 float breath=.041*sin(8.72*t)+.023*cos(15.36*t);
 float draft=.113+.324*wind+.073*sin(4.13*t)+.059*cos(6.349*t);
 float power=.706+.463*flare+breath;
 vec3 emission=vec3(0.);
 float freePath=1.;
 for(int i=0;i<48;i++){
    float from=start+stepSize*float(i);
    float dx=min(finish-from,stepSize);
    if(dx<=0.||freePath<.018||i==samples)break;
    vec3 p=eye+ray*(from+.5*dx);
    float y=max(.0,p.y-.081);
    float h=y/power;
    float rising=smoothstep(.014,.507,y);
    // Crosswind accelerates above the shelter of the stones. The coals
    // stay anchored as the upper plume curls away downwind.
    vec2 q=p.xz;
    q.x-=y*draft*(.32+.68*rising);
    q+=rising*vec2(.034*sin(14.*h-7.52*t),.042*sin(11.6*h-5.07*t));
    float radius=.286+.029*flare;
    if(dot(q,q)>sq(radius+.064))continue;
    vec3 flow=vec3(q.x*1.1,h*.53-t*.517,q.y*1.13);
    vec2 curl=eddy(flow*.702+vec3(.157*t,.172,.17));
    vec2 ripple=eddy(flow*1.524+vec3(.141*curl.y,.169*curl.x,.072*t));
    vec2 w=q+(.104+.26*rising)*curl+.119*ripple;
    float extent=smoothstep(.03,.152,p.y)*(1.-smoothstep(1.03,1.42,p.y));
    float skirt=1.-smoothstep(.234,.317,length(q));
    float height=clamp(h,0.,.74);
    // Separate tongues start in the gaps between the billets. Wind
    // shear and entrainment narrow, split and lift the tips.
    float center=column(w+vec2(.017,-.001),.174-.139*height);
    float right=column(w-vec2(.136-.072*height,.051),.105-.097*height)-.142;
    float left=column(w+vec2(.146-.084*height,.063),.092-.066*height)-.246;
    float tip=column(w+vec2(.064,-.121+.115*height),.074-.059*height)-.285;
    float body=max(max(center,right),max(left,tip));
    vec2 wrinkle=eddy(flow*vec3(3.73,2.51,3.88)+vec3(.159*curl.x,.132*ripple.y,.092*t));
    float heat=body-.97*h+.81*curl.x+.716*ripple.x+.426*wrinkle.x+.103*wrinkle.y;
    float fuel=smoothstep(-.213,.092,heat)*(1.-smoothstep(.625,.876,h))*skirt*extent;
    float hot=smoothstep(-.09,.732,heat+.071-.186*h);
    float sheet=smoothstep(-.183,.06,heat)*(1.-smoothstep(.069,.361,heat));
    // Integrate in linear HDR. A luminous translucent envelope wraps
    // around white-hot cores with an amber rim and cooler blue roots.
    vec3 col=mix(vec3(3.31,.226,.009),vec3(7.1,2.69,.27),smoothstep(.017,.562,hot));
    col=mix(col,vec3(12.31,7.47,2.26),smoothstep(.543,1.,hot));
    col+=vec3(2.71,.337,.092)*sheet;
    col+=vec3(.061,.231,.439)*(1.-smoothstep(.033,.194,y))*(1.-hot);
    float soot=smoothstep(.288,.673,h)*(1.-smoothstep(.791,1.242,h));
    float smoke=soot*skirt*extent*smoothstep(-.54,.823,body+.841*curl.y+.682*ripple.x+.281*wrinkle.x);
    float gas=(8.47+9.18*hot)*fuel;
    float ash=smoke*1.024;
    float optical=gas+ash;
    vec3 glow=vec3(.32,.124,.058)*exp(-sq(3.13*(y-.239)))+vec3(.063,.078,.101);
    float absorbed=1.-exp(-optical*dx);
    emission+=freePath*absorbed*(gas*col+ash*glow)/max(.0001,optical);
    freePath*=1.-absorbed;
 }
 gl_FragColor=vec4(emission,1.-freePath);
}
`,pa=`attribute vec4 style;
uniform vec4 bursts[6];
uniform float seconds,wind,pixels;
varying vec2 streak;
varying float fuel;
vec3 flight(float age,vec2 dir,float pitch,float lift,float phase){
 float sway=.064*sin(phase*9.+age*11.31);
 float draft=(.253+.84*wind)*age*(1.-exp(-3.1*age));
 float travel=.127+pitch*(1.-exp(-2.7*age));
 return vec3(dir.x*travel+draft+sway*age,
      .147+lift*(1.-exp(-1.52*age))-.143*age*age,
      dir.y*travel+.078*sin(phase*5.+age*9.)*age);
}
void main(){
 float a=style.x*6.283185;
 float span=.763+style.z*.921;
 float t=fract(seconds/span+style.y)*span;
 float strength=.497;
 if(style.w>=0.){
    vec4 hit=bursts[int(style.w)];
    t=hit.x-style.z*.29;
    a+=5.81*hit.z;
    strength=hit.y;
    span+=.379;
    if(t<0.||t>span){gl_Position=vec4(3.,3.,3.,1.);return;}
 }
 vec2 dir=vec2(cos(a),sin(a));
 float added=step(0.,style.w);
 float lift=.393+style.y*.799+.567*added*strength;
 float phase=a+style.y;
 float spread=.083+style.z*(.116+.31*added);
 vec3 p=flight(t,dir,spread,lift,phase);
 vec3 prev=flight(max(0.,t-.023),dir,spread,lift,phase);
 vec4 head=modelViewMatrix*vec4(p,1.);
 vec4 tail=modelViewMatrix*vec4(prev,1.);
 vec2 along=normalize(head.xy-tail.xy+vec2(.0,.00001));
 vec2 normal=vec2(along.y,-along.x);
 float pixel=-head.z*pixels/projectionMatrix[1][1];
 float radius=.00119+.00111*style.x;
 float size=max(pixel*1.43,radius);
 vec4 pt=mix(tail,head,position.y);
 pt.xy+=size*(normal*position.x+along*(2.*position.y-1.));
 streak=position.xy;
 float fade=smoothstep(.06,.327,t)*(1.-smoothstep(.291,1.,t/span));
 fuel=strength*fade*min(1.,radius/size)*(.53+.47*sin(24.*t+phase));
 gl_Position=projectionMatrix*pt;
}
`;function ma(t){const e=t.pulses(["fire"],2.52,(m,d)=>m.set(d.age,d.weight,d.start,0)),n=new vt,s=ie(94313),a=[];for(let m=0;m<144;m++)a.push(s(),s(),s(),m<48?-1:Math.floor((m-48)/16));n.setAttribute("position",new Z([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),n.setIndex([0,1,2,2,1,3]),n.setAttribute("style",new ut(new Float32Array(a),4));const r={bursts:e.waves,seconds:{value:0},wind:{value:0},pixels:{value:1}},o=new G({uniforms:r,vertexShader:pa,transparent:!0,blending:Ne,depthTest:!0,depthWrite:!1,side:ae,forceSinglePass:!0,fragmentShader:`varying vec2 streak;
    varying float fuel;
    void main(){
      float r=streak.x*streak.x+pow(abs(streak.y-.561)*2.,4.);
      float hot=exp(-r*5.63)+.123*exp(-r*1.69);
      gl_FragColor=vec4(vec3(8.49,1.49,.173)*hot*fuel,1.);
    }`}),i=new se(n,o);return i.position.fromArray(Y).add(K),i.frustumCulled=!1,i.name="Cinders on the wind",{sparks:i,update(m,d,c){e.update(),n.instanceCount=48+16*e.count.value,r.seconds.value=m,r.wind.value=d,r.pixels.value=2/c},dispose(){n.dispose(),o.dispose()}}}function da(t,e,n){const s=t.renderer,a=Ve(s.extensions.has("EXT_color_buffer_float")?Ie:Ue,!1),r=[142,174,220,296,384,492][t.quality]*(t.live?1:1.5);a.setSize(r,r);const o={crop:{value:new pe},clipRange:{value:new ee},seconds:{value:0},hearth:{value:new q(...Y)},wind:{value:0},flare:{value:0},weather:e,solid:{value:null},samples:{value:30}},i=new G({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`uniform vec4 crop;varying vec2 pos;varying vec3 beam;
      void main(){
        pos=uv;
        vec2 lens=crop.xy+uv*crop.zw;
        beam=vec3((lens+projectionMatrix[2].xy)/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:fa}),m={value:new ee},d=new G({uniforms:{combustion:{value:a.texture},crop:o.crop,scale:m},depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,vertexShader:`uniform vec4 crop;varying vec2 pos;
     void main(){pos=uv;gl_Position=vec4(crop.xy+crop.zw*uv,0.,1.);}`,fragmentShader:`varying vec2 pos;uniform vec2 scale;uniform sampler2D combustion;
     void main(){vec2 edge=.5/vec2(textureSize(combustion,0));
       gl_FragColor=texture2D(combustion,clamp(pos*scale,edge,scale-edge));}`}),c=new Be(2,2),v=new se(c,i);v.frustumCulled=!1;const g=ma(n),l=new Re(ne(Y[0]-.383,Y[1]+.022,Y[2]-.349),ne(Y[0]+.855,Y[1]+1.444,Y[2]+.349)),f=new we,p=new Re;return{render(h,u,y,k){const A=h.camera;if(h.u<-.39)return;f.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),p.copy(l).applyMatrix4(f);const{width:b,height:w}=u,z=Math.max(0,Math.floor((p.min.x+1)*.5*b)),F=Math.max(0,Math.floor((p.min.y+1)*.5*w)),S=Math.min(b,Math.ceil((p.max.x+1)*.5*b)),j=Math.min(w,Math.ceil((p.max.y+1)*.5*w));if(p.min.z>1||z>=S||F>=j)return;const D=Math.min(S-z,r),M=Math.min(j-F,r);o.crop.value.set(z*2/b-1,F*2/w-1,(S-z)*2/b,(j-F)*2/w),o.clipRange.value.set(A.near,A.far),o.solid.value=u.depthTexture,o.samples.value=(h.live?[13,16,19,23,27,33]:[18,22,27,32,38,48])[h.quality],o.seconds.value=h.time,o.wind.value=y,o.flare.value=k,a.viewport.set(0,0,D,M),m.value.set(D/r,M/r),v.material=i,s.setRenderTarget(a),s.render(v,A),o.solid.value=null,v.material=d,s.setRenderTarget(u),s.render(v,A),g.update(h.time,y,w),s.render(g.sparks,A)},dispose(){g.dispose(),a.dispose(),i.dispose(),d.dispose(),c.dispose()}}}function ha(){const t={t:{value:0},air:{value:0},ember:{value:0},height:{value:0},forward:{value:new q},origin:{value:new q}},e=ie(67109);function n(r,o){const i=new oe,m=[];for(let v=0;v<o;v++)m.push((v+e())/o,e(),e());i.setAttribute("position",new Z(m,3));const d=new G({transparent:!0,depthTest:!0,depthWrite:!1,uniforms:t,blending:Ne,defines:r?{EXHALE:1}:{},vertexShader:`
    uniform float t,air,ember,height;
    uniform vec3 forward,origin;
    varying float density,rotate,cold;
    void main(){
      float seed=position.y;
      float lane=step(.49,seed)*2.-1.;
      float scatter=position.z-.5;
      float disc=seed*12.5664;
      float life,swirl,width,size;
      vec3 p;
      #ifdef EXHALE
        life=fract(position.x+t*(.771+.14*seed));
        float age=life/(.771+.14*seed);
        float pulse=smoothstep(-.12,.922,-cos(1.947*(t-age)-.312));
        float travel=1.-exp(-3.25*life);
        swirl=16.*life-t*3.413+lane*1.16;
        width=.009+.12*life;
        p=origin+forward*(.189*travel);
        p.x+=lane*(.008+.014*travel)+.022*life*sin(swirl);
        p.y-=.064*travel-life*life*.129;
        p.z+=.016*life*cos(swirl);
        size=(.024+.135*life)*(.89+.26*position.z);
        // A short pulse, with the tail advecting after the next inhale.
        density=.121*pulse*smoothstep(0.,.179,life)*(1.-smoothstep(.26,1.,life));
        cold=.77;
      #else
        life=fract(position.x+t*(.392+.066*seed));
        swirl=13.82*life-2.736*t+lane*(1.22+.11*sin(t));
        width=.012+.034*life;
        p=vec3(lane*(.014+.01*sin(.78*t)),life*(.242+.117*air),.009*lane);
        p.x+=.014*sin(swirl)+.013*life*sin(2.7*swirl+life*.7);
        p.z+=.012*cos(swirl)+.045*life*sin(7.76*life-2.1*t+lane);
        size=(.013+.057*life+.012*air)*(.79+.38*position.z);
        density=(.363+.203*air)*smoothstep(.004,.113,life)*(1.-smoothstep(.27,.989,life));
        cold=.18+.331*life;
      #endif
      p+=vec3(cos(disc),sin(swirl+disc)*.616,sin(disc))*width*scatter;
      p.x-=life*life*(.142+.061*air-.043*sin(.784*t));
      vec4 cam=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*cam;
      float span=size*height*.5*projectionMatrix[1][1]/max(.005,-cam.z);
      gl_PointSize=clamp(span,1.,238.);
      density*=(.618+.32*ember)*smoothstep(.033,.23,-cam.z)*(1.-smoothstep(201.,413.,span));
      rotate=.21*disc+.438*swirl+t*.78;
    }`,fragmentShader:`
    varying float density,rotate,cold;
    void main(){
      vec2 q=(gl_PointCoord-.5)*2.;
      vec2 p=mat2(cos(rotate),sin(rotate),-sin(rotate),cos(rotate))*q;
      p.x+=.14*(p.y*p.y-.12);
      vec2 g=p*vec2(2.59,1.673);
      float alpha=exp(-dot(g,g))*density*(1.-smoothstep(.54,1.,length(q)));
      gl_FragColor=vec4(mix(vec3(.223,.178,.123),vec3(.149,.192,.269),cold),.261*alpha);
    }`}),c=new xe(i,d);return c.frustumCulled=!1,c.name=r?"Cold breath":"Tea steam",c}const s=n(!1,248),a=n(!0,172);return{u:t,cloud:s,breath:a}}function va(t){return t.live?Promise.all(["torre/garment","alpine/walker"].map(e=>wt(t.asset(e+"-far.bin")))):void 0}function Dt(t,e,n){const s=t.index.array,a=s.length+e.length+n.length,r=s instanceof Uint16Array?new Uint16Array(a):new Uint32Array(a);return r.set(s),r.set(e,s.length),r.set(n,s.length+e.length),t.setIndex(new H(r,1)),t.userData.fullCount=s.length,t.setDrawRange(0,s.length),o=>{o===2&&n.length?t.setDrawRange(s.length+e.length,n.length):o&&e.length?t.setDrawRange(s.length,e.length):t.setDrawRange(0,s.length)}}function ct(t,e){const n=new Map;e.traverse(i=>{const m=i.geometry;m?.name&&n.set(m.name,m)});const s=[],a=new TextDecoder,r=(i,m)=>a.decode(new Uint8Array(t,i,m)).split("\0")[0];if(r(0,4)!=="LOD2")throw Error("Invalid camp detail index");const o=new Uint32Array(t);for(let i=1;i<o.length;){let m=function(p){const h=o.subarray(i,i+p);let u=0;for(let y=0;y<p;y++){const k=h[y];if(u+=k>>>1^-(k&1),u<0||u>=v)throw Error("Invalid distant vertex in "+d);h[y]=u}return i+=p,h};const d=r(i*4,32),c=n.get(d),v=o[i+8],g=o[i+9],l=o[i+10],f=o[i+11];if(i+=12,c?.attributes.position.count!==v||c.index?.count!==g||l%3||f%3||i+l+f>o.length)throw Error("Camp detail and light survey disagree on "+d);s.push(Dt(c,m(l),m(f)))}return s}function ua(t,e,n,s){if(!s)return;const a=[...ct(s[0],e),...ct(s[1],n)],r=[];t.traverse(i=>{["Merino fibres","Folded rib stitches"].includes(i.name)&&r.push(i);const m=i.geometry;if(!(m instanceof Be)||!["Merino neck gaiter","Wool cap","Folded rib"].includes(i.name))return;const{widthSegments:d,heightSegments:c}=m.parameters,v=[];for(let g=0;g<c;g+=4)for(let l=0;l<d;l+=4){const f=g*(d+1)+l,p=Math.min(c,g+4)*(d+1)+l,h=Math.min(4,d-l);v.push(f,p,f+h,p,p+h,f+h)}a.push(Dt(m,new Uint32Array(v),new Uint32Array(0)))});const o=t.getWorldPosition(new q);return({camera:i,height:m,width:d,live:c})=>{const v=Math.max(.01,i.position.distanceTo(o)-.59),g=.5*m*i.projectionMatrix.elements[5]/v,l=Math.min(d,m),f=c?g<Math.min(425,.54*l)?2:g<Math.min(887,1.22*l)?1:0:0;for(const p of a)p(f);if(f)for(const p of r)p.visible=!1}}const ja=async t=>{const e={value:0},n={value:1},s=Promise.all([Me(t,"base"),Me(t,"rock"),Me(t,"night",n),Me(t,"look",e)]),a=await aa(t);t.progress?.(.17);const r=await On(t,a);t.progress?.(.58);const{world:o,site:i,lights:m}=r,d=ha(),c=ca(i.ember),[v,g]=await Promise.all([ra(t,i.ember,a.common.grain,a.common.wear,a.common.reach,d.u.t,a.common.coalSource),va(t)]);t.progress?.(.77);const l=new Q;l.add(la(i.ember,a.common.grain,a.common.coalSource)),o.scene.name="Torre Egger";const f=new Q;f.name="By the fire",f.position.fromArray(ye),f.rotation.y=Ee,f.add(a.coat,l,v,d.cloud,d.breath),a.coat.scale.setScalar(.001),i.g.add(f,c.cloud);const p=ua(f,a.coat,v,g),h=new Q;h.name="Shelter",h.scale.copy(v.scale),h.position.set(0,.69,.011),h.rotation.y=-.015;for(const R of[...v.children])R.name.startsWith("fixed-")&&h.add(R);i.g.add(h);const u=an(o.scene,...await s);t.progress?.(.86);const y=await Tn(t,r,a),k=Yn(t,a,o);o.scene.userData.panel=a.common.panel.value;const A=t.camp??{lit:!0};let b=A.lit?1:0;const w=ne(-.465,.938,.364),z=new q,F=ne(...Y).add(new q(0,.282,0));o.scene.userData.hearth=F;const S=F.clone().add(new q(.092,.328,0)),j=ne(...W(0,.37,.09)),D=ne(...W(.3058,.138,.039)),M=ne(...ye),P=new q,x=new gt,L=new Qe(0,0,0,"ZYX"),T=m.physical.map(R=>R.clone()),V=new Qe(0,0,0,"ZYX"),E=ne(1.329,.402,3.057),B=new q(365.96,-486.68,-556.89),O=new q(786.4,-301.74,-1689.3);o.anchors={radio:Je,fire:F,lamp:w,kettle:z,climber:j,logo:D,reach:y.hand};const _=tn(o,(R,U)=>{const{u:C}=R;if(C>-1.655&&C<-1.073&&(R.near(y.hand,.197,12)||Math.abs(R.point.z-y.hand.z)<.92&&Math.abs(R.point.x-y.hand.x)<.61&&Math.abs(R.point.y-y.hand.y+.737)<.942))return"reach";if(C<-.365)return R.y>.21||!R.depth?"sky":"summit";if(C<.31&&R.near(Je,.194,14))return"radio";if(C<.59&&(R.near(F,.351,14)||R.near(S,.19,10)))return"fire";if(R.near(w,.115,12)&&R.camera.position.z>w.z-.045)return U||(A.lit=!A.lit),"lamp";if(C<.54&&R.near(j,.132,13))return"climber";if(C>.19&&R.near(D,.043,11))return"logo";if(R.near(z,.086,10)&&C>.135&&C<.59)return"kettle";const N=f.worldToLocal(R.point.clone());if(C<.51&&N.x>.21&&N.y<.035&&N.y>-.274&&N.z>.086&&N.z<.35)return"zipper";if(C>.51||N.x>.2&&Math.abs(N.y)<.24&&Math.abs(N.z)<.198)return"fabric";if(R.near(M,.369,15))return"climber";const $=R.point.clone().sub(K);if(C<.279&&$.z>1.78&&$.y<1.01)return"gust";if(C<.241&&(R.y>.36||!R.depth||Math.abs($.x)>1.61||$.y>1.63))return R.y>-.029?"sky":"gust";if($.y>.16&&$.y<1.64&&Math.abs($.x)<1.7||C<.27)return"gust"}),X=_.pulses(["fabric"],2.844,(R,U)=>{f.worldToLocal(P.copy(U.point)).multiplyScalar(1e3);const C=I(-116,142,P.y),N=a.common.lean.value;L.set(N.x*C,N.y*C,N.z*C),P.y+=118,P.applyQuaternion(x.setFromEuler(L).invert()),R.set(133-P.z+42.1,P.y-118-7.2+39,U.weight,U.age)});a.common.impacts.value=X.waves.value;const je=_.pulses(["sky"],1/.82,(R,U)=>{const C=ve.clamp(.5+.5*U.screen.x,.26,.793),N=ve.clamp(.5+.5*U.screen.y,.736,.906);R.set(C,N,U.age*.82,U.weight)});m.u.meteors.value=je.waves.value;let be=0;const We=da(t,r.s.weather,_),Ft=o.update,jt=o.composite,Pt=o.dispose;return o.dispose=()=>{We.dispose(),Pt?.()},o.shot=R=>Sn(R),o.update=R=>{const U={...R,time:R.time+(o.scene.userData.idle||0)},{u:C,time:N}=U;_.time(U);const $=le=>_.power(le,.387,1.403,2.872),me=$("gust"),Oe=$("lamp"),Tt=$("radio"),Pe=_.power("sky",1.12,4.146,7.23),ue=_.power("summit",.218,1.835,3.165),J=Math.min(1.03,$("climber")+.79*Tt+.32*Oe);e.value=Math.min(1,J);const Ct=_.power("zipper",.432,.941,1.862),ke=_.get("radio");Ft(U),y.update(U,_),c.update(_,U),a.common.macroFace.value=U.child,U.child||a.common.panel.value.set(0,0,0,0),k(U),u(U.camera,K,C>.832&&U.camera.aspect<2.61),p?.(U),i.trim(U);const Ge=.166+.477*(1-I(-1.729,-.444,C));n.value=1-I(.191,.433,Ge);const de=I(-1.078,-.963,C)*I(-.291,-.717,C),Rt=I(-.56,-.216,C)*I(.305,.104,C),_t=.5+.34*Math.cos(N*1.42-.31)+.16*Math.cos(3.83*N+.97),re=Rt*(.174+.986*_t+.693*me);r.s.whiteout.value.set(re,de),be=_.power("fire",.176,.749,2.68);const He=.079*Math.sin(N*12.61)+.112*Math.sin(N*5.91+.18)+.043*Math.cos(N*27.471),Xe=a.common.coalSource.value;Xe.set(Y[0]+.027+.041*re+.028*Math.sin(N*6.12),Y[1]+.378+.146*be+.253*He,Y[2]+.035*Math.cos(N*4.31),1.246+He+1.347*be),o.scene.userData.heat=Xe.w,o.scene.userData.squall=re+de+me,r.light(Ge,.023+.087*re+.217*me+.155*de),r.s.bank.value=.183+.42*(1-I(-1.658,-.491,C)),(Pe||ue)&&r.polarLight(1.217*Pe+.356*ue,(Pe?_.phase("sky",7.23):_.phase("summit",3.165))+2.21,.832,1.247),je.update(),m.u.meteorCount.value=je.count.value;const $e=m.u.strength.value;if(ke.kind&&ke.age<3.25){const le=I(-.186,-.043,C)*(1-I(.018,.077,C)),ce=te=>Math.min(1.48,_.sum("radio",({age:fe})=>I(te,te+.245,fe)*(1-I(te+.513,te+1.127,fe))));m.physical[0].copy(B),m.physical[1].copy(O),m.physical[3].copy(E),$e.set(2.482*le*ce(.617),2.128*le*ce(1.309),0,(.843*ce(.006)+.497*ce(1.914))*(1-I(.088,.166,C)))}else m.physical[0].copy(T[0]),m.physical[1].copy(T[1]),$e.set(ue*2.14,ue*1.1,ue*2.5,0);m.flakes.wind.value=.051+.439*re+.514*de+.273*me,m.flakes.power.value=(.451+.813*re+.561*me)*I(.299,.138,C)*I(-.548,-.246,C)+.596*de,m.flakes.high.value=de;const ze=A.lit?1:0,Nt=_.get("lamp").kind?1-Math.exp(-Math.max(0,U.dt)*(ze?16:27)):1;if(b+=(ze-b)*Nt,Math.abs(b-ze)<5e-4&&(b=ze),i.ember.value=b*(.771+.012*Math.cos(4.54*N)+.009*Math.sin(2.21*N)),m.flakes.ember.value=i.ember.value,ke.kind&&ke.age<3.25?i.display(.184+.554*$("radio"),N):i.tune.value>.01&&i.display(.18,N),f.visible=C>-.383,f.visible){const le=1-I(.54,.731,C),ce=1-I(.392,.626,C),te=_.power("kettle",.879,2.03,3.472),fe=Math.sin(1.947*N-.312)+.198*Math.cos(.74*N-.11),qe=a.common.lean.value.set(.217+.018*fe-.079*J+.042*te,-.081+.014*Math.sin(N*.56)-.013*Oe+.062*J,.061+.012*Math.sin(.81*N)-.043*J).multiplyScalar(ce),Vt=42+5.17*fe+8.43*Math.sin(N*.827)+64.3*te-8.76*J,It=a.common.reach.value.set(-16.4+4.1*Math.cos(.841*N)+10.12*J,Vt,-16.41-3.28*fe-22.13*te).multiplyScalar(ce);V.set(qe.x,qe.y,qe.z),l.position.set(0,.481,.01).applyEuler(V),l.position.y-=.118,d.cloud.position.copy(It).multiplyScalar(.001),d.cloud.position.y-=.052,d.cloud.position.z+=.353,f.localToWorld(z.copy(d.cloud.position)),z.y-=.061,a.common.ember.value=i.ember.value,a.common.tension.value=(.51+.516*J)*le,a.common.wind.value=(.013+.055*re+.391*me)*le,X.update(),a.common.pressCount.value=X.count.value,a.common.emblem.value=_.phase("logo",2.844),a.common.badgePower.value=_.power("logo",.09,1.36,2.844),a.lines[0].movement=.084,a.lines[3].movement=.067+.294*Ct,a.update(N),l.rotation.set(.171+.025*fe+.11*te-.083*J,.094+.16*J,-.041+qe.z),D.set(.306,.1382+.118,.0391).applyEuler(V),D.y-=.118,f.localToWorld(D),d.u.origin.value.set(0,-.072,.112).applyQuaternion(l.quaternion).add(l.position),d.u.forward.value.set(0,-.076,1).applyQuaternion(l.quaternion),d.breath.visible=C<.686,d.cloud.visible=C<.617,d.u.t.value=N,d.u.height.value=U.height,d.u.air.value=$("kettle")+.527*J,d.u.ember.value=i.ember.value}},o.composite=(R,U)=>{if(R.u>.61)return;const C={...R,time:R.time+(o.scene.userData.idle||0)};We.render(C,U,r.s.whiteout.value.x,be),R.u<.399&&jt(C,U)},o};export{ja as makeSummit};
