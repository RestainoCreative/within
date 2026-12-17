import{r as Ve}from"./Discovery-CBiMkXV2.js";import{s as S,f as C,a0 as Ce,g as Te,G as ye,R as we,_ as _e,a6 as Ie,a5 as be,ad as Be,L as oe,b as j,t as H,B as G,F as Me,M as _,X as ae,$ as Ae,I as se,x as Z,W as Ne,o as Ue,q as Le,av as Oe,au as We,n as Ye,D as Pe,v as le,u as Fe,a as He,aw as Xe,ax as Ee,ay as Ge,Y as $e,Z as Ze,V as Se,a8 as pe,an as ie,az as Ke,O as Qe,a9 as je,N as Je,at as et,m as Y,z as re,a3 as ve,A as X,r as qe,aA as tt,K as W,Q as ne}from"./worlds-BB8JB546.js";import{r as nt,b as ot}from"./Atlas-t8wJR2cw.js";import{u as ce}from"./Binary-CJeZ7UXi.js";import{i as ke}from"./Images-CqdEYnQ4.js";import"./index-BPYpZsyI.js";import"./geometry-C7WEjjrc.js";import"./transfer-GwCC2Sys.js";const K=.011,T=(e,a,t,l,r,d,c,o=0)=>({u:e,eye:a,aim:t,fov:l,roll:r,roam:d,focus:c,pupil:o,near:e<=.1?.028:.016,far:e<=.24?7e3:190,exposure:1,bloom:e===0?.085:.094}),at=Ce([T(0,[0,-4,0],[0,-8,-12],58,0,1.35,12.65),T(.074,[0,-6.51,-2.67],[.1,-11.68,-14.5],58,-.011,1.6,10.8),T(.18,[.36,-9.47,-7.25],[1.22,-11.51,-15.6],55,-.036,1.42,8.5),T(.3,[1.24,-10.68,-11.56],[.6,-10.38,-18.7],55,.009,1.07,6.6,.008),T(.43,[.6,-10.97,-15.56],[-.71,-10.13,-22.06],51,.021,.9,5.4,.007),T(.54,[-.24,-10.48,-18.89],[-.51,-9.94,-23.74],47,.017,.78,4.3,.013),T(.65,[-.37,-10.03,-21.05],[-.336,-9.89,-23.82],43,-.02,.44,2.46,.011),T(.739,[.108,-10.01,-22.27],[.252,-10,-23.62],44,-.031,.19,1.18,.012),T(.805,[.351,-10.03,-22.94],[.397,-10.03,-23.45],44,0,.051,.48,.012)]),st=Te([[.62,2.97],[.7,1.63],[.74,1.16],[.81,.426],[.87,.118],[.92,.036],[.961,.0171],[.988,.01192],[1,.011095]].map(([e,a])=>[e,Math.log(a)])),{sin:Q,cos:J}=Math,ee=e=>[-.512+.117*Q(e*.5),-9.926+.109*Q(e*.88+.84),-23.86+.11*J(.48*e)],me=e=>{const a=ee(e);return[a[0]+1.024+.033*J(e*1.02),a[1]-.1+.027*Q(1.7*e),a[2]+.405+.036*J(1.48*e)]};function it(e,a){const t=at(e);if(e<.412)return t;const l=ee(a),r=me(a),d=S(.412,.655,e),c=[l[0]+.512,l[1]+9.926,l[2]+23.86],o=S(.683,.803,e),f=S(.749,.98,e),n=Math.exp(st(e)),p=C(-.228,0,S(.71,.956,e)),v=[Q(p),.036*(1-f),J(p)];for(let k=0;k<3;k++)t.eye[k]=C(t.eye[k]+c[k]*d*.76,r[k]+n*v[k],o),t.aim[k]=C(t.aim[k]+c[k]*d,r[k],o);t.near=Math.min(t.near,Math.max(23e-7,(n-K)*.146));const i=Math.hypot(l[0]-t.eye[0],l[1]-t.eye[1],l[2]-t.eye[2])-.58;return t.focus=C(C(t.focus??1,i,S(.42,.57,e)),Math.max(3e-5,n-K),o),t.fov=C(t.fov,47,f),t.roam=C(t.roam??0,n*.128,o)*(1-S(.84,.93,e)),t.bloom=C(t.bloom??.094,.085,S(.87,1,e)),t.pupil=C(t.pupil??0,n*.032,o)*(1-S(.893,.974,e)),t}function fe(e){if(e<=-.108)return 0;const a=S(-.108,.085,e);return Math.min(95,5.27*(a+.071)/Math.max(1e-4,.18*(1-a)**3))}const ze=`precision highp sampler3D;
uniform sampler2D grains,depthPrint;
uniform sampler3D focusMap;
uniform vec3 light;
uniform mat4 toLight;
uniform float now,progress,season,penumbra;
uniform int pulseCount;
uniform vec4 pulseOrigins[6];
uniform float pulseStrength[6];
uniform float bellAge;
uniform vec2 reply;
const float tau=6.28318531;
float sat(float v){return clamp(v,0.,1.);}
float sqr(float v){return v*v;}
float peak(float x,float n){return pow(sat(x),n);}
vec2 waterPlane(vec3 p){return p.xz-(light.xz/light.y)*p.y;}
float shafts(vec3 ray){
    vec2 a=waterPlane(cameraPosition)*.021+vec2(-.0037,.0011)*now;
    vec2 b=waterPlane(ray)*.021;
    vec4 s=texture2D(grains,a+b*16.);
    vec4 u=texture2D(grains,a+b*8.);
    vec4 t=texture2D(grains,(a+b*24.)*1.57+now*.009);
    return smoothstep(.31,.68,.39*s.g+.23*u.g+.16*t.a+.22*t.g);
}
vec3 column(vec3 d){
    float h=sat(.51+.71*d.y);
    float beam=shafts(d);
    float f=dot(d,light);
    vec3 deep=vec3(.00034,.008,.028),shallow=vec3(.008,.357,.63);
    vec3 water=mix(deep,shallow,peak(h,1.89));
    water+=vec3(.065,.31,.416)*(peak(f,3.)+1.23*peak(f,31.))*(.31+beam);
    water*=mix(.76,1.39,beam*sat(h+.12));
    return water*exp(.038*min(0.,cameraPosition.y));
}
vec3 absorption(float d){
    return exp(-vec3(.164,.078,.055)*d);
}
float turbidity(){
    // Rapid multiple scattering just after breaking through the surface.
    // As the entrained air clears, the near rocks resolve before the far wall.
    float clarity=smoothstep(-.108,.085,progress);
    return .18*sqr(1.-clarity)*(1.-clarity)/(clarity+.071);
}
vec3 water(vec3 incident,vec3 p){
    vec3 r=p-cameraPosition;
    float d=length(r);
    vec3 c=column(r/max(d,.00001));
    vec3 t=absorption(d)*exp(-d*turbidity());
    return incident*t+c*(1.-t);
}
float shadow(vec3 world,vec3 N){
    vec3 p=(toLight*vec4(world+N*.022+light*.015,1.)).xyz*.5+.5;
    if(max(abs(p.x-.5),abs(p.y-.5))>.496)return 1.;
    vec2 cell=p.xy/penumbra-.5;
    vec2 q=(floor(cell)+.5)*penumbra;
    vec2 dx=vec2(penumbra,0.);
    vec2 t=fract(cell);
    vec4 z=vec4(texture2D(depthPrint,q).r,texture2D(depthPrint,q+dx).r,
                texture2D(depthPrint,q+dx.yx).r,texture2D(depthPrint,q+dx.xx).r);
    vec4 blocked=smoothstep(vec4(-.00029),vec4(.00013),z-p.z);
    return mix(mix(blocked.x,blocked.y,t.x),mix(blocked.z,blocked.w,t.x),t.y);
}
float caustic(vec3 p){
    vec2 q=waterPlane(p);
    vec3 a=vec3(q*.093-vec2(.008,.003)*now,now/11.9);
    float primary=texture(focusMap,a).r;
    float interference=texture(focusMap,vec3(q.yx*.155+vec2(.004,.006)*now,now/8.9)).r;
    return clamp(.095+primary*3.39+interference*.82,.17,3.33);
}
float reveal(vec3 p){
    float d=length(cameraPosition-p);
    return (1.-smoothstep(1.21,5.13,d*turbidity()))*(1.-smoothstep(57.,95.,d));
}
`,rt=`uniform int species;
attribute vec2 patina;
#ifdef USE_INSTANCING
attribute vec4 tint;
#endif
varying vec2 tile,wear;
varying vec3 world,nrm;
varying vec4 genes;
void main(){
    vec3 p=position;
    nrm=normal;
    genes=vec4(.5);
    #ifdef USE_INSTANCING
      genes=tint;
      float phase=now*.83+instanceMatrix[3].x*.67+instanceMatrix[3].z*.42;
      float current=sin(phase)+.28*sin(1.99*phase+genes.a*8.);
      float flex=max(0.,position.y);
      if(species==7||species==8){
        // A colony opens and contracts over a longer cycle than the surge.
        float contract=species==8?.33*pow(.5+.5*sin(.48*now+genes.y*8.),7.):0.;
        float swish=species==7?.26:.39;
        p.y*=1.-contract;
        p.xz*=1.-contract*.62;
        p.x+=swish*flex*flex*current;
        p.z+=swish*.45*flex*sin(phase*1.6+genes.x);
      }else if(species==6){
        p.z+=.11*flex*flex*current;
      }else if(species==11){
        float pace=sin(now*.47+genes.g*tau);
        float move=smoothstep(.16,.91,abs(pace));
        p.x+=.088*(smoothstep(-.39,.39,pace)-.5);
        p.z+=.031*cos(now*.74+genes.g*tau);
        p.y+=.019*step(.14,abs(position.x))*(1.-move)*sin(now*13.+position.z*61.);
        p.y+=.021*step(.076,position.z)*move*sin(now*2.6+genes.r);
      }else if(species==2||species==12){
        p.x+=(species==12?.046:.009)*current*flex;
      }
      world=(instanceMatrix*vec4(p,1.)).xyz;
      mat3 R=mat3(instanceMatrix);
      vec3 scale2=vec3(dot(R[0],R[0]),dot(R[1],R[1]),dot(R[2],R[2]));
      nrm=normalize(R*(normal/scale2));
    #else
      world=p;
    #endif
    tile=uv;
    wear=patina;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,ct=`uniform int species;
uniform float cutoff;
uniform sampler2D facets;
varying vec2 tile,wear;
varying vec3 world,nrm;
varying vec4 genes;
vec3 branch(float t){
    if(t<.18)return vec3(.51,.122,.061);
    if(t<.35)return vec3(.68,.324,.137);
    if(t<.56)return vec3(.391,.178,.27);
    if(t<.71)return vec3(.155,.29,.236);
    if(t<.93)return vec3(.52,.412,.273);
    return vec3(.245,.134,.32);
}
// A height derivative in world coordinates. At grazing incidence, clamp the
// perturbation to avoid turning the water-facing surface through the tangent.
vec3 relief(vec3 n,float height){
    vec3 x=dFdx(world),y=dFdy(world);
    vec3 u=cross(y,n),v=cross(n,x);
    float determinant=dot(x,u);
    vec3 grade=(u*dFdx(height)+v*dFdy(height))*sign(determinant)/max(1e-9,abs(determinant));
    return normalize(n-.49*grade*inversesqrt(1.+dot(grade,grade)));
}
vec4 projectRock(vec3 p,vec3 n){
    vec3 v=n*n;
    v*=v;
    v/=max(.001,dot(v,vec3(1.)));
    return texture2D(grains,p.yz+.23)*v.x+texture2D(grains,p.xz-.07)*v.y+texture2D(grains,p.xy+.51)*v.z;
}
vec3 facetSlope(vec3 p,vec3 n,bool fine){
    vec3 weight=n*n;
    weight*=weight;
    weight/=max(.001,dot(weight,vec3(1.)));
    vec4 a=texture2D(facets,p.yz+.23)*2.-1.;
    vec4 b=texture2D(facets,p.xz-.07)*2.-1.;
    vec4 c=texture2D(facets,p.xy+.51)*2.-1.;
    vec2 yz=fine?a.ba:a.rg;
    vec2 xz=fine?b.ba:b.rg;
    vec2 xy=fine?c.ba:c.rg;
    return vec3(0.,yz)*weight.x+vec3(xz.x,0.,xz.y)*weight.y+vec3(xy,0.)*weight.z;
}
void main(){
    float coverage=reveal(world)*(1.-smoothstep(.74*cutoff,cutoff,distance(world,cameraPosition)));
    if(coverage<.005)discard;
    vec3 N=normalize(nrm),V=normalize(cameraPosition-world);
    vec2 uv0=world.xz+world.y*vec2(.53,.71);
    vec4 noise=texture2D(grains,uv0*.22);
    vec4 micro=texture2D(grains,uv0*2.33);
    vec3 base=vec3(.2),slope=vec3(0.);
    float ao=wear.r,tip=wear.g;
    float hue=fract(genes.r+.08*season);
    float soft=0.,height=0.;
    float sheen=.035;
    vec3 emission=vec3(0.);
    if(species==0||species==1){
        vec4 stone=projectRock(world*.32,N);
        vec4 pores=projectRock(world*1.88,N);
        float sediment=species==0?(1.-wear.g)*smoothstep(.57,.94,N.y):0.;
        vec3 rock=mix(vec3(.029,.031,.027),vec3(.334,.258,.171),smoothstep(.22,.83,stone.g));
        // Lithophytic algae, bare limestone and orange encrusting sponge.
        rock=mix(rock,vec3(.131,.164,.06),smoothstep(.43,.71,stone.a));
        rock=mix(rock,vec3(.376,.083,.032),smoothstep(.64,.74,stone.g+.37*(pores.b-.5)));
        rock=mix(rock,vec3(.23,.105,.14),smoothstep(.65,.81,stone.a+.31*(pores.g-.45)));
        rock*=(.34+.79*pores.a+.41*pores.b)*(.42+.36*stone.b+.87*stone.g);
        float ripple=sin(world.x*16.+3.7*noise.g+sin(world.z*1.84));
        vec3 sand=vec3(.597,.534,.407)*(.60+.35*noise.g+.33*micro.a+.091*ripple);
        base=mix(rock,sand,sediment);
        vec3 coarse=facetSlope(world*.32,N,false);
        vec3 fine=facetSlope(world*1.88,N,true);
        slope=mix(.91*coarse+.63*fine,.091*fine,sediment);
        height=sediment*.018*ripple;
        ao*=mix(.81+.22*stone.b+.14*pores.a,1.,sediment);
        sheen=.009;
        // In the recess, a strip of reflected sky catches the surface
        // behind the cleaner. The resting eel occludes the shelf below it.
        if(species==1&&distance(world,vec3(-1.32,-12.29,-14.76))<.94){
            float cove=1.-smoothstep(.67,.94,distance(world,vec3(-1.32,-12.29,-14.76)));
            vec4 pocks=projectRock(world*5.83,N);
            float mineral=pow(sat(.312*pocks.b+pocks.a),4.);
            base*=1.+cove*(.94*(pocks.g-.5)+1.33*(pocks.a-.5));
            base+=cove*vec3(.041,.031,.017)*mineral;
            slope+=cove*facetSlope(world*5.83,N,true)*.98;
            vec3 side=(world-vec3(-1.157,-12.259,-15.021))*vec3(2.38,2.65,13.);
            float window=exp(-dot(side,side));
            float scatter=sat(.48+.52*dot(N,normalize(vec3(1.,.72,.4))));
            vec2 diff=world.xy-vec2(-1.164,-12.329);
            float shade=exp(-sqr(33.*dot(diff,vec2(.62,.78)))-sqr(13.*dot(diff,vec2(-.78,.62))));
            emission+=window*scatter*(1.-.79*shade)*(base*vec3(.39,.47,.544)+vec3(.0033,.0097,.014));
            vec3 snout=world-vec3(-1.756+.084*sin(now*.47),-12.356+.037*sin(now*.69),-14.437+.049*cos(now*.63));
            float bite=1.-smoothstep(.065,.29,abs(.368*snout.x+.93*snout.z));
            bite*=(1.-smoothstep(.282,.53,snout.x))*(1.-smoothstep(.05,.24,abs(snout.y)));
            ao*=1.-.79*cove*bite;
        }
    }else if(species==2){
        vec3 color=branch(hue);
        base=mix(color*.47,color*1.05,smoothstep(.16,.77,tip));
        base=mix(base,vec3(.85,.751,.64),.71*smoothstep(.63,.94,tip));
        base*=.53+.88*micro.b;
        height=.011*micro.b;
        soft=.25;
    }else if(species==3||species==12){
        float scroll=step(11.5,float(species));
        float grooves=sin(tile.x*tau*32.+.8*noise.g);
        vec3 skin=mix(vec3(.237,.102,.062),vec3(.54,.28,.111),noise.g);
        base=mix(skin,branch(hue),.67);
        base*=.59+.61*micro.b+.092*grooves;
        base=mix(base,vec3(.78,.618,.487),.72*smoothstep(.923,.998,tip));
        height=.011*micro.b+.002*grooves;
        soft=.26+.11*scroll;
    }else if(species==4){
        vec4 surface=projectRock(world*.67,N);
        float line=smoothstep(.086,.92,surface.r);
        vec3 pore=mix(vec3(.281,.252,.121),vec3(.391,.174,.082),hue);
        vec3 lip=mix(vec3(.231,.309,.127),vec3(.533,.334,.121),hue);
        base=mix(pore*.49,mix(lip*.43,lip*1.38,line),tip);
        base*=.63+.41*micro.g+.246*micro.b;
        height=.027*line+.007*micro.b+.014*surface.g;
        soft=.16;
    }else if(species==5){
        base=mix(vec3(.816,.237,.028),vec3(.359,.107,.271),smoothstep(.37,.76,hue));
        float osculum=smoothstep(.44,.65,micro.b);
        base*=(.41+.67*tip+.41*micro.b)*mix(.69,1.04,osculum);
        base*=.54+.53*smoothstep(.03,.33,tip);
        height=.009*micro.b;
        soft=.28;
    }else if(species==6){
        base=mix(vec3(.711,.091,.052),vec3(.444,.081,.226),hue)*(.49+.91*tip);
        soft=.52;
    }else if(species==7){
        base=mix(vec3(.023,.082,.024),vec3(.192,.28,.053),hue);
        base*=.53+.54*tip+.22*micro.b;
        soft=.64;
    }else if(species==8){
        base=mix(vec3(.231,.144,.054),vec3(.715,.219,.097),hue);
        base=mix(base,vec3(.548,.76,.553),smoothstep(.54,.91,tip));
        soft=.63;sheen=.073;emission=vec3(.022,.094,.071)*smoothstep(.77,.987,tip);
    }else if(species==9){
        base=vec3(.027,.017,.038)*(.63+tip);sheen=.061;
    }else if(species==10){
        base=mix(vec3(.591,.093,.023),vec3(.962,.486,.133),smoothstep(.51,.96,tip));
        height=.006*micro.b;
    }else if(species==11){
        base=mix(vec3(.015,.014,.014),vec3(.461,.096,.022),smoothstep(.01,.26,tip))*(.59+.65*micro.g);
    }
    ao*=.72+.28*genes.b;
    float key=shadow(world,N)*caustic(world);
    N=relief(N,height);
    N=normalize(N-slope+N*dot(N,slope));
    float edge=peak(1.-abs(dot(N,V)),3.2);
    float diffuse=dot(N,light);
    float facing=sat(.097+.903*diffuse)+soft*sat(-diffuse);
    float spec=peak(dot(reflect(-V,N),light),48.);
    vec3 sun=vec3(1.49,1.32,1.05)*key;
    vec3 bounce=vec3(.28,.375,.425)*(.68+.35*N.y);
    vec3 color=base*(bounce*ao+sun*facing*mix(.18,1.,ao));
    color+=emission+sun*(sheen*spec+.22*soft*edge*base);
    if(reply.y>0.){
      float response=0.;
      for(int i=0;i<6;i++){
        if(i>=pulseCount)break;
        vec4 source=pulseOrigins[i];
        float radial=length(world-source.xyz);
        response+=pulseStrength[i]*exp(-sqr(1.73*(radial-2.34*source.w)));
      }
      color+=vec3(.074,1.49,1.27)*(.183+1.617*base.g)*min(1.34,response);
    }
    gl_FragColor=vec4(water(color,world),coverage);
}
`,lt=`varying vec3 ray;
void main(){
    vec3 d=normalize(ray);
    vec3 c=column(d);
    float angle=smoothstep(.04,.63,d.y);
    if(angle>0.){
        vec3 surface=cameraPosition+d*(-cameraPosition.y/max(.02,d.y));
        // Reconstruct several traveling slopes before evaluating the refracted
        // sky window. Use a finer, faster layer for short ripples near noon.
        vec2 uv=surface.xz*.049+vec2(.009,.004)*now;
        vec4 crest=texture2D(grains,uv);
        vec4 finer=texture2D(grains,uv.yx*3.36-vec2(.021,.009)*now);
        vec4 capillary=texture2D(grains,surface.zx*1.41-now*vec2(.084,.056));
        vec2 p=surface.xz;
        vec2 slope=.49*(crest.ga-.5)+.26*(finer.ag-.5)+.136*(capillary.ga-.5);
        slope+=vec2(.086,.062)*sin(dot(p,vec2(1.64,1.17))-now*3.91);
        slope+=vec2(.037,-.092)*sin(dot(p,vec2(1.16,-2.98))-now*4.5);
        slope+=vec2(.033,.044)*sin(dot(p,vec2(4.37,5.74))-now*6.29);
        vec3 N=normalize(vec3(slope.x,1.,slope.y));
        float incidence=dot(N,d);
        float exitCone=smoothstep(.612,.769,incidence);
        float sun=peak(dot(normalize(d+vec3(slope.x,0.,slope.y)),light),1792.);
        float caustics=caustic(surface);
        float gleam=peak(incidence,5.)*angle;
        c+=vec3(.041,.177,.242)*gleam*(.21+caustics);
        c+=exitCone*angle*(vec3(.37,.521,.61)*(.27+.92*crest.g)+vec3(6.,4.7,3.33)*sun);
        c+=vec3(.076,.174,.198)*exitCone*peak(caustics*.43,4.);
    }
    float strength=smoothstep(-.096,.011,progress-.16*max(0.,d.y));
    gl_FragColor=vec4(c,strength);
}
`,pt={side:Pe,toneMapped:!1,blending:Ge,blendSrc:Ee,blendDst:Xe};function D(e,a,t,l={}){return new He({...pt,uniforms:t,vertexShader:ze+e,fragmentShader:ze+a,...l})}function vt(e){const[a,t,l,r]=new Uint32Array(e,0,4);if(a!==1280658754||e.byteLength!==16+t*t*8+l*l*r)throw Error("Irradiance volume has invalid dimensions");const d=new ye(new Uint8Array(e,16,t*t*4),t,t,we),c=new ye(new Uint8Array(e,16+t*t*4,t*t*4),t,t,we),o=new _e(new Uint8Array(e,16+t*t*8,l*l*r),l,l,r);o.format=Ie,o.wrapR=be;for(const n of[d,c,o])n.minFilter=Be,n.magFilter=oe,n.generateMipmaps=!0,n.wrapS=n.wrapT=be,n.needsUpdate=!0;const f=new j(-.337,.783,-.525).normalize();return{grains:{value:d},facets:{value:c},focusMap:{value:o},light:{value:f},now:{value:0},progress:{value:0},season:{value:0},depthPrint:{value:null},toLight:{value:new H},penumbra:{value:0}}}const mt=`
varying vec3 ray;
void main(){
  vec3 d=vec3(position.x/projectionMatrix[0].x,position.y/projectionMatrix[1].y,-1.);
  ray=(vec4(d,0.)*viewMatrix).xyz;
  gl_Position=vec4(position.xy,1.,1.);
}`;function ft(e,a){const t=new G;t.setAttribute("position",new Me([-1,-1,0,3,-1,0,-1,3,0],3));const l=new _(t,D(mt,lt,a,{depthTest:!1,depthWrite:!1}));return l.frustumCulled=!1,l.renderOrder=-40,l.name="Light at the surface",e.add(l),l}const dt=["lagoon","crag","antler","shelf","maze","tubes","fan","eelgrass","sway","urchin","star","crab","scroll"];async function ht(e,a,t,l){const r=new ae,d=[],c=new Ae;c.add(r);for(const m of t.values()){const g=m.name==="bridge"?1:dt.findIndex(A=>m.name.startsWith(A));if(g===-1)continue;const z=g<2?95:g>=7&&g<12?[12,18,32,45,55,68][a.quality]:[19,25,42,47,58,68][a.quality],s=D(rt,ct,{...l,species:{value:g},cutoff:{value:z}}),y=nt(m,s);if(r.add(y),y instanceof se&&m.instances){y.instanceMatrix.setUsage(Z),y.frustumCulled=!1,y.geometry.computeBoundingSphere();const A=y.geometry.boundingSphere,b=y.geometry.getAttribute("tint");b.setUsage(Z);const M=new Float32Array(m.count*4),N=new H,V=new j,F=g===7||g===8?.29:g===6?.19:g===11?.146:.041;for(let q=0;q<m.count;q++)N.fromArray(m.instances,q*16),V.copy(A.center).applyMatrix4(N).toArray(M,q*4),M[q*4+3]=(A.radius+F)*N.getMaxScaleOnAxis();d.push({mesh:y,hues:b,source:m.instances,tints:new Uint8Array(b.array),centers:M,cutoff:z})}}const o=[768,1024,1536,2048,2560,3072][a.quality],f=new Ne(o,o,{depthBuffer:!0});f.depthTexture=new Ue(o,o,Le),f.depthTexture.minFilter=f.depthTexture.magFilter=Oe;const n=new We(-22,22,22,-22,1,87),p=new j(0,-11.5,-16);n.position.copy(p).addScaledVector(l.light.value,43),n.lookAt(p),n.updateMatrixWorld(),l.toLight.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),l.penumbra.value=1/o;const v=new Ye({side:Pe,colorWrite:!1});c.overrideMaterial=v;const i=a.renderer;if(a.live){const m=i.getRenderTarget(),g=i.info.programs?.length??0,z=new Set;i.setRenderTarget(f);try{for(const b of r.children){if(!(b instanceof _))continue;const M=b instanceof se;if(z.has(M))continue;z.add(M);const N=b.material;b.material=v;try{i.compile(b,n,c)}finally{b.material=N}}}finally{i.setRenderTarget(m)}const s=i.getContext(),y=s.getExtension("KHR_parallel_shader_compile"),A=i.info.programs?.slice(g)??[];for(const b of A){for(;y&&b.program&&!s.isContextLost()&&!s.getProgramParameter(b.program,y.COMPLETION_STATUS_KHR);)await new Promise(M=>setTimeout(M,8));b.program&&!s.isContextLost()&&b.getUniforms()}}const k=i.getRenderTarget();i.setRenderTarget(f);try{i.clear(),i.render(c,n)}finally{i.setRenderTarget(k),v.dispose()}l.depthPrint.value=f.depthTexture,e.add(r);const w=new H,u=new le,h=new Fe;function x(m,g){const z=fe(m.u);if(r.visible=!g&&z>.035,!r.visible)return;h.setFromProjectionMatrix(w.multiplyMatrices(m.camera.projectionMatrix,m.camera.matrixWorldInverse));const s=m.camera.position;for(const{mesh:y,source:A,hues:b,tints:M,centers:N,cutoff:V}of d){let F=0;const q=Math.min(V,z)+.1,I=y.instanceMatrix.array,B=b.array;for(let P=0;P<A.length;P+=16)u.center.fromArray(N,P/4),u.radius=N[P/4+3],!(u.center.distanceToSquared(s)>(q+u.radius)**2||!h.intersectsSphere(u))&&(I.set(A.subarray(P,P+16),F*16),B.set(M.subarray(P/4,P/4+4),F*4),F++);y.count=F,y.visible=F>0,F>0&&(y.instanceMatrix.needsUpdate=!0,b.needsUpdate=!0)}}return{update:x,dispose:()=>f.dispose()}}const ut=`attribute vec2 patina;
uniform vec2 resolution;
uniform int tissue;
varying vec3 world,nrm,rest;
varying vec2 sheet,glow;
varying float coverage;
void main(){
    vec3 p=position;
    float drag=max(0.,-p.y-.145);
    float beat=now*2.02-.96*drag;
    float pulse=.82*sin(beat)+.18*sin(2.*beat-.31);
    pulse+=1.18*reply.x*sin(bellAge*6.02-2.44*drag);
    float mask=smoothstep(.04,.84,length(position.xz));
    float stretch=1.+.084*mask*pulse;
    p.xz*=stretch;
    p.y-=.088*pulse*(.67+position.y);
    // The pulse travels down the trailing arms and the current advects them.
    p.x+=drag*(.061*sin(now*.73+drag*1.44+patina.y*4.)+.073*sin(beat)+.064);
    p.z+=drag*.064*sin(now*1.16+drag*2.22+position.x*4.3);
    p.y+=.036*drag*cos(now*1.31+position.z*3.11);
    nrm=normalize(mat3(modelMatrix)*(normal/vec3(stretch,1.-.088*pulse,stretch)));
    world=(modelMatrix*vec4(p,1.)).xyz;
    coverage=1.;
    if(tissue==5||tissue==1){
        // Preserve projected area when a filament is narrower than a pixel.
        float radius=patina.x*.01;
        float pixel=2.*length(cameraPosition-world)/(resolution.y*projectionMatrix[1].y);
        float visible=max(radius,.69*pixel);
        world+=nrm*(visible-radius);
        coverage=min(1.,radius/visible);
    }
    sheet=uv;
    rest=position;
    glow=patina;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,gt=`uniform sampler2D transmitted;
uniform vec2 resolution;
uniform float distortion;
uniform int tissue;
varying vec3 world,nrm,rest;
varying vec2 sheet,glow;
varying float coverage;
void main(){
    vec3 V=normalize(cameraPosition-world),N=normalize(nrm);
    float angle=abs(dot(N,V));
    float edge=peak(1.-angle,2.2);
    float phase=now*2.02+world.y*4.;
    float pulse=.52+.48*sin(phase);
    float curl=.46+.54*sin(world.y*27.+now*2.);
    vec3 blue=vec3(.057,.604,1.12);
    vec3 gold=vec3(1.026,.32,.101);
    vec3 lilac=vec3(.61,.342,.974);
    vec3 c=blue; float a=.5;
    float transmission=glow.y;
    vec4 spots=texture2D(grains,rest.xz*.87+rest.y*.53);
    float glaze=peak(dot(reflect(-V,N),light),27.);
    float lightSide=dot(N,light)*.5+.5;
    if(tissue==0){
        float radial=peak(.5+.5*sin(sheet.x*32.*tau+.61*sin(sheet.y*7.3)),34.);
        float lace=peak(.5+.5*cos(sheet.y*84.+.68*sin(sheet.x*64.*tau)),16.);
        float rim=smoothstep(.793,.996,sheet.y);
        float pores=smoothstep(.63,.83,.71*spots.b+.29*spots.a);
        vec3 thin=.41+.35*cos(vec3(.0,2.12,4.19)+angle*9.7+spots.g);
        vec3 base=column(-V);
        if(distortion>0.){
          vec2 uv=gl_FragCoord.xy/resolution;
          vec2 bend=N.xy*vec2(.035,.060)*(1.-angle*.61)*distortion;
          vec3 sceneLight=texture2D(transmitted,clamp(uv+bend,.001,.999)).rgb;
          base=mix(base,sceneLight,distortion);
        }
        vec3 pigment=blue*(.052+.074*spots.g)+lilac*(.13*radial+.041*lace)+thin*.095;
        c=base*.73+pigment+blue*(.69*edge+.16*pores)+vec3(1.,.531,.39)*rim*.21;
        c+=vec3(1.29,1.84,2.16)*glaze+vec3(.247,.458,.74)*lightSide*lightSide;
        a=.28+.31*edge+.21*rim+.083*radial+.19*pores;
        a*=gl_FrontFacing?1.:.55;
    }else if(tissue==1){
        c=mix(blue,lilac,.24+.63*transmission)*(.51+.47*pulse)+blue*.19;
        c+=vec3(.712,.655,.921)*(.21*lightSide+.81*glaze);
        a=.21+.26*transmission+.24*edge;
    }else if(tissue==2){
        c=mix(gold,vec3(.826,.113,.307),transmission);
        c*=.33+.19*pulse+.48*lightSide+.17*edge;
        c+=vec3(.59,.194,.103)*peak(.5+.5*cos(sheet.y*26.*3.14159),6.);
        a=.556;
    }else if(tissue==3){
        c=mix(blue,lilac,.21+.51*glow.g)*(.37+.37*curl);
        c+=vec3(.72,.44,.31)*peak(sheet.y,3.9)+.32*glaze;
        a=(.13+.26*edge+.22*sheet.y)*(1.-.53*smoothstep(.76,1.,sheet.y));
    }else if(tissue==4){
        c=mix(vec3(.14,.136,.471),vec3(.57,.386,.399),transmission)*(.48+.69*lightSide);
        c+=blue*(.16+.17*curl+.32*edge)+vec3(.524,.703,.784)*glaze;
        a=(.17+.24*edge+.13*spots.g)*(1.-.47*sheet.y);
    }else{
        c=mix(lilac,blue,transmission)*(.53+.43*curl)+vec3(.081,.174,.231)*pulse;
        a=.37+.29*curl;
    }
    float radial=length(rest.xz);
    float timeAlongBell=bellAge-.85*radial+.49*min(.0,rest.y);
    float flash=reply.x*(.41+.59*pow(.5+.5*cos(timeAlongBell*8.96),4.));
    float filament=.31+.69*pow(.5+.5*sin(18.*atan(rest.z,rest.x)+rest.y*7.1),6.);
    c+=flash*(vec3(.044,2.41,4.74)*filament+vec3(1.89,.192,1.1)*edge);
    a=mix(a,.74,flash*.769);
    float d=distance(world,cameraPosition);
    float visibility=smoothstep(.08,.34,progress)*(1.-smoothstep(.807,.923,progress));
    vec3 color=mix(c*absorption(.48*d),column(-V),1.-exp(-.071*d));
    gl_FragColor=vec4(color,a*visibility*coverage);
}
`,xt=`varying vec3 world,nrm,local;
varying vec2 meridian;
void main(){
    float lobe=cos(8.*tau*uv.x+1.91+.76*sin(tau*uv.y+now*.94));
    float shape=1.-smoothstep(.938,.993,progress);
    float taper=1.+shape*(.092*position.y+.042*lobe*sin(uv.y*3.14159));
    vec3 extent=mix(vec3(1.),vec3(.836,1.245,.93),shape);
    vec3 p=position*extent*vec3(taper,1.,taper);
    p.y+=.047*shape*sin(5.*uv.y+now*.64)*position.x;
    p.x+=.039*shape*position.y*position.y;
    nrm=normalize(mat3(modelMatrix)*(normal/extent));
    world=(modelMatrix*vec4(p,1.)).xyz;
    meridian=uv;
    local=position;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,yt=`uniform sampler2D child;
uniform vec2 resolution;
uniform float linked;
varying vec3 world,nrm,local;
varying vec2 meridian;
void main(){
    vec2 screen=gl_FragCoord.xy/resolution;
    vec3 V=normalize(cameraPosition-world),N=normalize(nrm);
    float finish=smoothstep(.891,1.,progress);
    float edge=peak(1.-abs(dot(N,V)),2.35);
    float stripe=meridian.x*tau*8.+1.91+.76*sin(tau*meridian.y+now*.94);
    float band=peak(.5+.5*cos(stripe),17.);
    float toothed=.5+.5*cos(meridian.y*tau*58.-now*5.81+.42*sin(stripe*3.));
    float comb=peak(toothed,4.);
    vec3 rainbow=.49+.46*cos(vec3(2.04,4.22,.02)+meridian.y*28.+now*1.64+stripe*.13);
    vec4 tissue=texture2D(grains,local.xy*.77+.004*now);
    vec4 flecks=texture2D(grains,local.xy*2.83+local.z*.27+.011*now);
    float vesicle=smoothstep(.637,.876,.63*tissue.b+.37*flecks.a)*smoothstep(.33,.69,tissue.g);
    vec3 membrane=vec3(.021,.187,.358)*(.38+.83*tissue.g)+.141*rainbow;
    membrane+=rainbow*band*(.21+1.91*comb)+vec3(.249,.84,1.25)*edge;
    membrane+=vec3(.47,.994,1.26)*(1.-smoothstep(.774,.866,progress));
    membrane+=vec3(.073,.408,.731)*vesicle;
    membrane+=rainbow*reply.x*(.29+2.73*band+1.23*comb);
    vec3 refracted=refract(-V,N,1./1.42);
    vec2 bent=.5+.53*N.xy+.35*refracted.xy;
    vec2 pupil=mix(bent,screen,finish);
    pupil+=(1.-finish)*(.027*(tissue.ga-.5)+N.xy*.048*band);
    if(linked>.5){
        vec3 inside=texture2D(child,clamp(pupil,.00001,.99999)).rgb;
        float opening=smoothstep(.756,.944,progress-.043*edge);
        float eta=mix(opening*(1.-.87*edge-.24*band-.094*vesicle),1.,finish);
        membrane=mix(membrane,inside,sat(eta));
    }
    gl_FragColor=vec4(membrane,1.);
}
`,wt=`
attribute vec2 patina;
uniform vec2 resolution;
varying float pigment,coverage;
void main(){
    float t=max(0.,-position.y-.73);
    vec3 p=position;
    p.x+=t*.12*sin(.68*now+1.84*t);
    p.z+=t*.16*cos(.83*now+t);
    pigment=patina.y;
    vec4 eye=modelViewMatrix*vec4(p,1.);
    float radius=patina.x<.7?.006-.004*uv.y:.018-.014*uv.y;
    float pixel=2.*abs(eye.z)/(resolution.y*projectionMatrix[1].y*.011);
    float visible=max(radius,.65*pixel);
    coverage=min(1.,radius/visible);
    p+=normal*(visible-radius);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,bt=`
varying float pigment,coverage;
void main(){
    vec3 c=mix(vec3(.071,.617,.706),vec3(.721,.339,.721),pigment);
    float a=smoothstep(.748,.837,progress)*(1.-smoothstep(.941,.973,progress));
    gl_FragColor=vec4(c,.59*a*coverage);
}`,kt=`
uniform vec2 resolution;
void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_PointSize=clamp(.041*resolution.y*projectionMatrix[1].y/max(1e-6,-p.z),5.,154.);
    gl_Position=projectionMatrix*p;
}`,zt=`
void main(){
    vec2 p=2.*gl_PointCoord-1.;
    float a=1.-smoothstep(.77,.856,progress);
    gl_FragColor=vec4(.027,.639,1.,a*(.28+.09*sin(now*3.))*exp(-4.*dot(p,p)));
}`;function Mt(e,a,t,l){const r=t.renderer,d=new Ne(1,1,{type:r.extensions.has("EXT_color_buffer_float")?$e:Ze,minFilter:oe,magFilter:oe,depthBuffer:!0}),c=new ae,o={...l,resolution:{value:new Se},distortion:{value:0},transmitted:{value:d.texture},linked:{value:0},child:{value:null}},f=["medusa","canals","lobes","skirts","frills","cilia"];for(const[u,h]of f.entries()){const x=D(ut,gt,{...o,tissue:{value:u}},{transparent:!0,depthWrite:u===0,blending:ie}),m=new _(a.get(h).geometry,x);m.name="Medusa • "+h,m.renderOrder=[19,17,16,18,15,14][u],m.frustumCulled=!1,c.add(m)}c.name="Moon jelly",e.add(c);const n=new ae,p=new _(a.get("mote").geometry,D(xt,yt,o,{side:Qe,blending:Ke}));p.name="Comb jelly • passage to the microscopic world",p.renderOrder=-1;const v=new _(a.get("tentilla").geometry,D(wt,bt,o,{transparent:!0,blending:ie,depthWrite:!1}));v.name="Retractile tentilla",v.renderOrder=20;const i=new G;i.setAttribute("position",new Me([0,0,0],3));const k=new pe(i,D(kt,zt,o,{transparent:!0,blending:je,depthWrite:!1}));k.name="Bioluminescence",k.renderOrder=21,n.add(p,v,k),n.scale.setScalar(K),e.add(n);function w(u){const{time:h,u:x,width:m,height:g,camera:z}=u;if(o.resolution.value.set(m,g),o.child.value=u.child,o.linked.value=u.child?1:0,c.position.fromArray(ee(h)),c.rotation.set(.474+.092*Math.sin(h*.37),.35+.126*Math.sin(h*.32),.101*Math.sin(h*.51)),n.position.fromArray(me(h)),n.rotation.set(.14*Math.sin(h*.43),.127*Math.sin(h*.32),.18+.13*Math.cos(h*.44)),o.distortion.value=t.quality<2?0:S(.427,.562,x)*(1-S(.762,.853,x)),o.distortion.value>.001){c.visible=n.visible=!1;const s=t.quality>=4?.78:.49;d.setSize(Math.ceil(m*s),Math.ceil(g*s));const y=r.getRenderTarget();r.setRenderTarget(d);try{r.clear(),r.render(e,z)}finally{r.setRenderTarget(y)}}c.visible=x>.08&&x<.923,n.visible=x>.22,v.visible=x>.748&&x<.973,k.visible=x<.856}return{update:w,dispose:()=>d.dispose()}}const At=`attribute vec2 patina;
attribute vec2 pattern;
varying vec2 skin,race;
varying vec3 world,N,localPos,axis;
varying float kind;

void main(){
    skin=uv;
    kind=patina.g;
    race=pattern;
    localPos=position;

    // Retain the phase and amplitude of every swimming cycle. The fin
    // membranes give a little later than the vertebral column.
    float arc=now*1.67+pattern.x*31.;
    float pace=now*(9.72+6.31*pattern.x)+pattern.x*tau+1.88*sin(arc);
    float sweep=.055+.087*smoothstep(-.78,.12,sin(arc+.51));
    float breath=sin(now*(4.7+1.9*pattern.x)+pattern.x*21.);
    float side=sign(position.z);
    vec3 p=position;
    vec3 n=normal;
    if(kind>.08&&kind<.17){
        // Operculum swings out as the mouth closes.
        p.z+=side*.0053*(.56+.44*breath)*sin(uv.y*3.141593)*uv.x*uv.x;
    }else if(kind>.17&&kind<.5){
        float reach=uv.y*uv.y;
        if(kind<.31)p.z+=.035*reach*sin(pace-3.8+uv.x*.72);
        else p.z+=.016*reach*sin(.56*pace+2.2*uv.x-uv.y);
    }else if(kind>.5&&kind<.66){
        float stroke=.61*pace+1.14*side+.94*uv.x-.74*uv.y;
        float fan=uv.y*uv.y*(kind<.6?1.:.17);
        p.z+=side*.062*fan*sin(stroke);
        p.y+=.041*fan*cos(stroke);
        p.x+=.027*fan*sin(stroke);
        n=normalize(n+vec3(.43*side*sin(stroke),.18*cos(stroke),0.)*uv.y);
    }else if(kind>.66&&kind<.74){
        if(kind<.7){
            float spine=smoothstep(.62,.80,pattern.x);
            p.y-=.101*uv.y*(1.-spine);
            p.z+=.016*uv.y*sin(pace*.44);
        }else{
            float flex=uv.y*uv.y;
            p.z+=.103*flex*sin(.37*pace-6.7*uv.y);
            p.y+=.034*flex*cos(.33*pace-5.8*uv.y);
        }
    }else if(kind>.86){
        p.y-=.0029*(.5-.5*breath)*(1.-uv.y)*(1.-sqr(2.*uv.x-1.));
    }

    // A small, opposing movement in the head balances the caudal beat.
    float balance=.015*smoothstep(.067,.458,p.x);
    p.z-=balance*sin(pace-.78);
    float s=sat((p.x+.57)/.73);
    float tail=1.-s*s*(3.-2.*s);
    float slope=-6.*s*(1.-s)/.73;
    float phase=pace+p.x*6.72;
    float a=sin(phase),b=cos(phase);
    p.z+=sweep*tail*tail*a;
    p.x+=.021*tail*b;
    // Inverse transpose of the two travelling offsets. This keeps flank
    // reflections on the moving surface throughout the stroke.
    float dx=1.+.021*(slope*b-6.72*tail*a);
    float dz=sweep*tail*(2.*slope*a+6.72*tail*b);
    n=vec3(n.x-n.z*dz,n.yz*dx);
    axis=normalize(mat3(instanceMatrix)*vec3(dx,0.,dz));
    N=normalize(mat3(instanceMatrix)*n);
    world=(instanceMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,Nt=`uniform int species;
varying vec2 skin,race;
varying vec3 world,N,localPos,axis;
varying float kind;

const vec3 ink=vec3(.0032,.0046,.011);
const vec3 pearl=vec3(.734,.762,.701);
const vec3 gold=vec3(1.,.543,.009);
float stripe(float d,float w,float blur){return 1.-smoothstep(w,w+blur,abs(d));}
float fleck(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1011,.1127,.1259));
    a+=dot(a,a.zyx+21.32);
    return fract((a.x+a.y)*a.z);
}

// Pigmentation is evaluated on the resting flank, across the hinged gill
// covers and into the fins. The optical caustics use the moving world surface.
vec3 markings(vec2 p,float mote,float aa){
    float x=p.x,y=p.y,seed=race.x;
    float warp=.018*mote;
    if(species==0){
        float line=.014+.013*(1.-sqr(2.9*x))+.009*x;
        vec3 c=mix(vec3(.79,.744,.693),vec3(.39,.526,.601),smoothstep(-.084,.028,y));
        c=mix(c,mix(vec3(.042,.111,.141),vec3(.125,.144,.19),seed),smoothstep(line-.005,line+.05,y));
        c=mix(c,vec3(.071,.21,.32),.52*stripe(y-line-.017,.0019,.005+aa));
        c=mix(c,vec3(.899,.533,.059),.94*stripe(y-line+warp*.24,.009,.006+aa));
        c=mix(c,pearl,.66*stripe(y-line+.017,.002,.007+aa));
        return c;
    }
    if(species==1){
        // Blue-dash butterflyfish. Pigmented rows turn up over the shoulder,
        // with a small dark false eye on the narrow caudal peduncle.
        float rowY=y-.051*x-.017*cos(9.*x)+warp*.51;
        vec3 c=mix(vec3(.961,.446,.008),vec3(1.,.781,.014),sat(.78-1.18*y-.47*seed));
        float envelope=smoothstep(-.341,-.179,x)*(1.-smoothstep(.169,.265,x));
        float phase=rowY*mix(41.9,44.27,seed);
        float resolved=1.-smoothstep(.22,.7,aa*82.);
        float bar=stripe(fract(phase)-.5,.043,.164);
        c*=1.-envelope*mix(.069,.281*bar,resolved);
        vec2 dash=vec2((x+.039)*mix(.209,.258,seed),rowY-.068-.112*x);
        float cloud=stripe(length(dash)+.047*mote+.009*bar*resolved,.026,.044+aa)*envelope;
        vec3 cyan=mix(vec3(.013,.078,.178),vec3(.018,.419,.924),.76+.24*seed);
        c=mix(c,cyan*(1.-bar*.44*resolved),cloud*(1.-.22*bar*resolved));
        float mask=x-.339+.386*(y-.055)+1.39*sqr(y-.055)+.486*warp;
        float width=.019+.039*y+.007*seed;
        c=mix(c,vec3(.736,.831,.818),stripe(mask,width+.005,.004+aa));
        c=mix(c,mix(ink,vec3(.111,.043,.006),smoothstep(.045,.127,abs(y-.055))),stripe(mask,width,.003+aa));
        float spot=length((p-vec2(-.318,.007))*vec2(1.,.96))+warp;
        c=mix(c,vec3(.477,.651,.438),stripe(spot,.043,.005+aa));
        c=mix(c,ink,stripe(spot,.038,.004+aa));
        return c;
    }
    if(species==2){
        float male=smoothstep(.62,.8,seed);
        vec3 c=mix(vec3(.95,.126+.109*seed,.005),vec3(.742,.027,.152),male);
        float cheek=smoothstep(.071,.322,x);
        float throat=1.-smoothstep(-.09-.018*cheek,.016+.018*cheek,y);
        c=mix(c,mix(vec3(.934,.361,.056),vec3(.882,.119,.213),male),throat);
        c=mix(c,vec3(.716,.015,.033),.24*smoothstep(.026,.126,y));
        float streak=y-.018-.303*(x-.349)+warp*.9;
        float extent=smoothstep(.124,.208,x)*(1.-smoothstep(.33,.359,x));
        c=mix(c,vec3(.825,.094,.056),extent*stripe(streak+.006,.014,.005+aa));
        c=mix(c,mix(vec3(.649,.193,.764),vec3(.993,.354,.194),male),extent*stripe(streak,.0037,.004+aa));
        return c;
    }
    if(species==3){
        vec3 blue=mix(vec3(.007,.097,.478),vec3(.018,.226,.678),seed);
        vec3 c=mix(vec3(.172,.473,.779),blue,smoothstep(-.169,.036,y));
        float low=-.027+.129*smoothstep(.067,.261,x)-.067*smoothstep(.243,.374,x);
        float high=.168-.889*sqr(x-.071)+warp*.62;
        float field=smoothstep(low-.004-aa,low+.004+aa,y)*(1.-smoothstep(high-.003-aa,high+.003+aa,y));
        float clear=length(vec2(mix(.321,.283,seed)*(x-.049),y-.066-.13*(x-.045)+warp*.29))-.044;
        field*=smoothstep(-.006-aa,.003+aa,clear);
        field*=1.-smoothstep(.354,.389,x);
        c=mix(c,vec3(.005,.006,.021),field);
        float tail=.041-abs(y)-.273*(x+.28)+.47*warp;
        c=mix(c,gold,smoothstep(0.,.006+aa,tail));
        return c;
    }
    float spine=x+.004+.146*y+.246*y*y+.41*warp;
    float center=1.-smoothstep(.048,.171,length(vec2((x-.071)*.93,(y-.05)*.51)));
    vec3 c=mix(pearl,vec3(.968,.703,.074),.92*center);
    c=mix(c,vec3(.915,.542,.011),1.-smoothstep(-.169,-.108,spine));
    float front=x-.215+.076*y-.19*y*y+.413*warp;
    float band=stripe(front,.093+.013*seed,.009+aa);
    c=mix(c,vec3(.683,.767,.819),stripe(spine+.163,.007,.009+aa));
    c=mix(c,ink,max(band,stripe(spine+.091,.066,.009+aa)));
    c=mix(c,pearl,smoothstep(.268,.339,y)*smoothstep(-.174,.01,x));
    float wedge=abs(x-.397-.224*y)-.421*y-.01;
    c=mix(c,ink,(1.-smoothstep(.002,.011+aa,wedge))*smoothstep(-.022,.006,y));
    c=mix(c,vec3(.989,.453,.006),(1.-smoothstep(-.01,-.001+aa,wedge))*smoothstep(-.002,.012,y));
    return c;
}

vec3 lens(vec3 R,float high,float aa,vec3 pigment){
    vec3 ball=species==0?vec3(.345,.018,.029):species==1?vec3(.339,.055,.034):
              species==2?vec3(.351,.046,.039):species==3?vec3(.356,.058,.028):vec3(.296,.099,.027);
    vec2 q=(localPos.xy-ball.xy)/ball.z;
    vec2 gaze=vec2(.054*sin(now*2.8+race.x*15.)+.045,.024*cos(now*3.+race.x*12.));
    vec2 d=q-gaze;
    float r=length(d),w=clamp(aa/ball.z,.015,.35);
    vec2 dir=d/max(r,.0001);
    float fibres=texture2D(grains,dir*.41+q*.035).a;
    vec3 iris=mix(vec3(.14,.075,.021),vec3(.29,.227,.116),race.x);
    if(species==1)iris=mix(ink,vec3(.392,.214,.022),smoothstep(.26,.76,abs(dir.x+.42*dir.y)));
    if(species==2)iris=mix(vec3(.656,.115,.011),vec3(.218,.071,.478),smoothstep(-.33,.51,q.y));
    if(species==3)iris=vec3(.071,.075,.044);
    if(species==4)iris=vec3(.018,.018,.021);
    iris*=.36+1.46*fibres;
    iris*=.611-.428*q.y;
    iris+=vec3(.058,.049,.031)*stripe(r-.622,.008,.034+w);
    iris=mix(iris,ink*.18,1.-smoothstep(.549-w,.605+w,r));
    iris=mix(iris,ink*.79,smoothstep(.781-w,.936+w,length(q)));
    vec3 c=iris*(.381+.619*high);
    float catchlight=length((q-vec2(.281,.314))*vec2(.84,1.18));
    float disc=1.-smoothstep(.682,.898,length(q));
    c+=disc*vec3(.012,.035,.041)*smoothstep(-.11,.738,R.y);
    c+=disc*vec3(.64,.84,.97)*(.52+.47*high)*stripe(catchlight,.023,.03+w*.37);
    c+=disc*vec3(.353,.472,.629)*peak(dot(R,light),107.)*high;
    float rim=smoothstep(.842,.968,length(q));
    return mix(c,pigment*(.234+.105*high),rim);
}

void main(){
    float cover=reveal(world);
    if(cover<.008)discard;
    vec3 V=normalize(cameraPosition-world);
    vec3 n=normalize(N);
    if(kind>.17&&dot(n,V)<0.)n=-n;
    vec3 R=reflect(-V,n);
    float high=caustic(world)*shadow(world,n);
    vec2 p=localPos.xy;
    float aa=.47*max(length(dFdx(p)),length(dFdy(p)));
    vec2 noiseUV=p+race.x*vec2(.47,-.16)+localPos.z*.132;
    vec4 grain=texture2D(grains,noiseUV*2.31);
    vec2 dust=texture2D(grains,noiseUV*6.89).ga-.5;
    float mote=grain.g-.5;
    vec3 c=markings(p,mote,aa);
    if(kind>.75&&kind<.85){
        cover*=1.-smoothstep(.797,.876,skin.y);
        gl_FragColor=vec4(water(lens(R,high,aa,c),world),cover);
        return;
    }
    float metallic=0.,sheen=.19;
    float x=p.x,y=p.y;
    float facing=sat(dot(n,V));
    float rim=peak(1.-facing,3.67);
    float lobe=dot(R,light);
    float through=.0;
    float polish=.0;
    float dim=1.;
    if(kind<.17){
        // Staggered rows of overlapping scales. Filter the relief out as
        // each scale approaches a pixel. The head has finer, unscaled skin.
        vec2 q=vec2(-x+.27*y*y,y+.152*sqr(x-.024)-.012);
        vec2 grid=q*(species==3?vec2(82.,109.):vec2(54.,71.));
        grid+=vec2(mote*.78,dust.x*.157+mote*.52);
        float pixels=max(length(dFdx(grid)),length(dFdy(grid)));
        float body=1.-smoothstep(.149,.243,x);
        float resolved=body*(1.-smoothstep(.143,.776,pixels));
        float column=floor(grid.y);
        float seam=.5+.112*sin(tau*(grid.x+column*.5));
        float row=column+step(seam,fract(grid.y));
        float span=grid.y-row;
        float u=grid.x+.5*row+1.11*span*span-.26*span*y;
        float tilt=fleck(vec2(floor(u),row+race.x));
        float arc=fract(u);
        float edge=smoothstep(.69,.903,arc)*(1.-smoothstep(.918,1.,arc));
        float depth=smoothstep(.63,1.,arc)*.13-(.028+.027*edge);
        c*=1.+resolved*(.214*(tilt-.5)-depth+.058*span);
        c*=1.+.177*mote+.208*dust.y+.108*dust.x;
        // Plate angles differ by a few degrees. Their closely spaced
        // reflections coalesce into a broad glint when viewed at a distance.
        vec3 upright=cross(n,axis)*sign(localPos.z);
        float cant=.028*dust.y+resolved*(.081*(tilt-.5)+.058*edge);
        float rake=.039*mote+resolved*(.047*span-.119*span*edge);
        n=normalize(n+axis*cant+upright*rake);
        R=reflect(-V,n);
        lobe=dot(R,light);
        polish=body*(.084+.231*resolved*tilt);
        dim=mix(.894,1.07,smoothstep(-.116,.158,y));
        float line=y-(species==0?.031:.056)-.027*sin(x*6.5+1.3)+.004*mote;
        c*=1.-body*.137*stripe(line,.0009,.0023+aa);
        c+=body*.0144*stripe(line+.003,.0008,.0012+aa)*vec3(.468,.679,.863);
        float flash=peak(lobe+.057*(tilt-.5),65.)*resolved;
        float spectrum=.5+.5*sin(facing*12.+x*9.+race.x*6.281);
        vec3 irid=mix(vec3(.089,.244,.39),vec3(.319,.111,.18),spectrum);
        c+=irid*(.084*body*(1.-facing)+.053*edge*resolved+flash*.57);
        if(species==2)c+=vec3(.147,.061,.331)*resolved*stripe(arc-.54,.076,.185)*sat(1.-2.46*abs(span))*.426;
        if(species==3){
            float mask=smoothstep(.343,.376,x)*(1.-smoothstep(.023,.055,abs(y+.875*(x-.373)-.031)));
            vec2 field=vec2(x-abs(localPos.z)*.62,y*1.1)*123.;
            field+=vec2(mote,dust.x)*1.31;
            field.x+=.5*floor(field.y);
            float dots=stripe(length(fract(field)-.5),.2,.124+aa*96.);
            float goldFace=(.16+.364*fleck(floor(field)))*mask*(1.-smoothstep(.14,.64,aa*143.));
            c=mix(c,vec3(.348,.214,.092),goldFace*(1.-dots));
        }
        if(species==1){
            float eye=length((p-vec2(.254,.061))*vec2(1.,.65));
            float spots=smoothstep(.551,.651,dust.y+.5);
            c=mix(c,vec3(.183,.407,.338),.329*spots*(1.-smoothstep(.004,.078,eye))*(1.-smoothstep(.277,.307,x)));
        }
        // Small paired nares. Pigment at the lip of each pore scatters
        // slightly more light than the surrounding skin.
        vec2 nose=species==0?vec2(.405,.009):species==1?vec2(.401,.059):
                  species==2?vec2(.414,.041):species==3?vec2(.419,.007):vec2(.364,.052);
        float pore=min(length((p-nose)*vec2(1.,1.22)),length(p-nose+vec2(.014,-.002)));
        c*=1.+.099*stripe(pore-.004,.0011,.0018);
        c*=1.-.497*stripe(pore,.0014,.001+aa)*(1.-smoothstep(.001,.005,aa));
        sheen=species==0?.55:.251;
        metallic=species==0?.134:.033;
        float cheek=species==0?.224:species==1?.205:species==2?.213:species==3?.285:.245;
        float spanY=species==0?.058:species==2?.081:species==3?.096:.117;
        float gill=x-cheek-.061*sqr(y/spanY)-.072*y;
        float root=length(vec2((x-cheek+.068)*.733,y+.039));
        c*=.69+.31*smoothstep(.0,.113,root);
        if(kind<.08){
            c*=1.-.37*(1.-smoothstep(.488,.941,abs(y/spanY)))*stripe(gill+.005,.0013,.011+aa);
        }else{
            c*=1.-.76*smoothstep(.81,.992,skin.x)*sin(skin.y*3.141593);
            c+=c*.069*stripe(skin.x-.731,.033,.184);
        }
    }else if(kind>.85){
        float lip=abs(skin.y-.5);
        c=mix(c,vec3(.211,.096,.068),.091);
        c*=.183+.637*smoothstep(.022,.111,lip);
        c+=vec3(.021,.016,.015)*stripe(lip-.21,.011,.083);
        sheen=.07;
        cover*=1.-smoothstep(.391,.492,abs(skin.x-.5));
    }else{
        float u=skin.x,v=skin.y;
        bool tail=kind<.3;
        bool fan=kind>.48&&kind<.66;
        bool flag=kind>.66;
        float nr=tail?17.:kind<.39?29.:kind<.48?19.:kind<.6?14.:8.;
        float a=nr*u+.153*v+.093*sin(7.*u+v)+.104*mote;
        a+=smoothstep(.312,.714,v)*.094*sin(3.1*a);
        float w=fwidth(a);
        float resolve=1.-smoothstep(.21,.9,w);
        float vein=1.-smoothstep(.04,.164,abs(fract(a+.5)-.5));
        vein+=.48*smoothstep(.36,.849,v)*stripe(fract(2.*a+.5)-.5,.029,.089);
        vein=vein*resolve+.23*(1.-resolve);
        vec3 fin=c;
        float lip=1.-v;
        if(species==0){
            fin=tail?mix(gold,vec3(.798,.627,.271),v):vec3(.147,.249,.277);
            if(tail)fin=mix(fin,ink,.75*smoothstep(.516,.911,v)*smoothstep(.359,.496,abs(u-.5)));
        }else if(species==1){
            fin=mix(vec3(.931,.571,.004),vec3(.733,.368,.011),v*.661);
            if(tail)fin=mix(fin,vec3(.174,.302,.248),1.-smoothstep(.018,.24,lip));
            if(fan)fin=mix(pearl,gold,.71);
            if(!fan&&!tail)fin=mix(fin,vec3(.334,.179,.008),.371*stripe(lip-.081,.019,.081));
        }else if(species==2){
            float male=smoothstep(.62,.8,race.x);
            fin=mix(vec3(.959,.273,.019),vec3(.804,.051,.138),male);
            if(tail)fin=mix(fin,vec3(.889,.534,.126),smoothstep(.246,.477,abs(u-.5)));
            fin=mix(fin,vec3(.302,.178,.405),stripe(lip-.049,.013,.056));
            if(kind>.39&&kind<.48)fin=mix(fin,vec3(.085,.249,.452),male*.73);
        }else if(species==3){
            fin=tail?mix(gold,ink,smoothstep(.329,.429,abs(u-.5))):vec3(.011,.123,.451);
            if(!tail)fin=mix(fin,ink,smoothstep(.689,.922,v+.15*vein));
            if(fan)fin=kind<.6?mix(vec3(.017,.043,.176),gold,smoothstep(.758,.941,v)):vec3(.015,.077,.167);
        }else{
            fin=tail?ink:mix(c,pearl,smoothstep(.26,.353,y));
            if(kind>.39&&!tail)fin=mix(fin,vec3(.646,.809,.838),1.-smoothstep(.008,.026,lip));
            if(tail)fin=mix(fin,vec3(.553,.748,.779),1.-smoothstep(.041,.131,lip));
            if(fan)fin=kind<.6?vec3(.111,.123,.166):ink;
            if(flag)fin=pearl;
            if(kind>.39&&kind<.47){
                fin=mix(fin,ink,(1.-smoothstep(-.177,-.131,x))*(1.-smoothstep(-.229,-.143,y)));
                fin=mix(fin,vec3(.251,.421,.587),1.-smoothstep(.012,.048,lip));
            }
        }
        c=mix(c,fin,flag?1.:fan?smoothstep(.02,.39,v):smoothstep(.137,.477,v));
        c*=.811+.112*vein+.048*v+.173*mote;
        c+=vec3(.014,.017,.023)*vein;
        float thin=fan?(kind<.6?.816:.487):species==0&&!tail?.559:species==2?.364:.133;
        if(flag)thin=.09;
        if(species==1&&tail)thin+=.526*smoothstep(.663,.944,v);
        if(species==2&&tail)thin+=.103*smoothstep(.709,.972,v);
        cover*=1.-thin*(.64+.357*v)*(1.-.461*vein);
        if(fan&&kind<.6)cover*=(.29+.71*smoothstep(.0,.328,v))*(1.-.513*smoothstep(.801,1.,v));
        if(fan&&kind>.6)cover*=1.-.408*smoothstep(.689,1.,v);
        through=(fan?.252:.165)+.055*v;
        sheen=.114;
        dim=.97+.028*v;
        metallic=.018*vein;
    }
    float d=dot(n,light);
    vec3 ambient=mix(vec3(.124,.149,.169),vec3(.437,.539,.549),smoothstep(-.429,.713,n.y));
    float forward=sat(d*.864+.11),back=sat(-d);
    vec3 lit=dim*c*(ambient+vec3(1.179,1.137,1.029)*high*(.078+.868*forward+(.049+through)*back));
    float sky=smoothstep(.126,.946,R.y);
    float window=peak(dot(R,normalize(vec3(-.351,.948,.083))),8.);
    vec3 spectral=mix(vec3(.076,.211,.256),vec3(.27,.497,.713),sky);
    lit+=spectral*polish*(.28*sky+.72*window);
    float film=metallic*peak(R.y,2.88)+high*sheen*peak(lobe,56.);
    lit+=vec3(.431,.641,.768)*(.022*rim+film*smoothstep(.08,.273,facing));
    gl_FragColor=vec4(water(lit,world),cover);
}
`;function Pt(e,a,t,l){const[r,d,c,o]=new Uint32Array(a,0,4);if(r!==1380271430||d!==256)throw Error("Invalid reef school");const f=[[],[],[],[],[]];let n=16;for(let m=0;m<c;m++){const[g,z]=new Uint32Array(a,n,2);n+=8;for(let s=0;s<z;s++){const[y,A]=new Float32Array(a,n,2);n+=8;const b=new Int16Array(a,n,d*3);n+=d*6,f[g].push({scale:y,phase:A,positions:b})}}if(n!==a.byteLength)throw Error("Incomplete schooling solve");const p=f.map((m,g)=>{const z=t.get("fish"+g).geometry,s=new Je(new Float32Array(m.length*2),2).setUsage(Z);z.setAttribute("pattern",s);const y=new se(z,D(At,Nt,{...l,species:{value:g}}),m.length);return y.name=["Fusiliers","Butterflyfish","Anthias","Blue tang","Moorish idols"][g],y.frustumCulled=!1,y.instanceMatrix.setUsage(Z),e.add(y),{school:y,pigment:s}}),v=new et,i=new j,k=new Fe,w=new H,u=new le,h=new j,x=new j;return(m,g,z,s,y)=>{const A=fe(m.u);k.setFromProjectionMatrix(w.multiplyMatrices(m.camera.projectionMatrix,m.camera.matrixWorldInverse));const b=Y(m.time+Y(m.loop,4)*.79,o/1e3)*d/(o/1e3),M=re(b),N=b|0,V=Y(N-1,d)*3,F=N*3,q=(N+1)%d*3,I=(N+2)%d*3;for(const[B,{school:P,pigment:de}]of p.entries()){if(P.visible=!g&&m.u>-.07,!P.visible)continue;let L=0;for(const O of f[B]){const{positions:$}=O;for(let R=0;R<3;R++){const U=$[V+R],E=$[F+R],te=$[q+R],he=$[I+R],ue=te-U,ge=2*U-5*E+4*te-he,xe=he-U+3*(E-te);v.position.setComponent(R,(2*E+M*(ue+M*(ge+M*xe)))/1024),i.setComponent(R,ue+M*(2*ge+M*3*xe))}if(y){x.set(0,0,0);for(let R=0;R<y;R++){const U=z[R];h.set(U.x,U.y,U.z).sub(v.position);const E=s[R]*Math.exp(-h.lengthSq()*.118);x.addScaledVector(h.normalize(),-E)}x.clampLength(0,1.24),v.position.addScaledVector(x,1.44),i.addScaledVector(x,128)}if(u.center.copy(v.position),u.radius=.77*O.scale,u.center.distanceToSquared(m.camera.position)>(A+u.radius+.01)**2||!k.intersectsSphere(u))continue;const Re=Math.atan2(-i.z,i.x),De=Math.atan2(i.y,Math.max(.011,Math.hypot(i.x,i.z)));v.rotation.set(.11*Math.sin(m.time*1.31+O.phase*18),Re,De,"YZX"),v.scale.setScalar(O.scale),v.updateMatrix(),P.setMatrixAt(L,v.matrix),de.setXY(L,O.phase,O.scale),L++}P.count=L,P.visible=L>0,L>0&&(P.instanceMatrix.needsUpdate=!0,de.needsUpdate=!0)}}}const Ft=`
attribute float salt;
uniform float pixels;
varying vec4 color;
void main(){
    vec3 cell=position*16.;
    float seed=cell.z+salt*13.;
    vec3 p=cell+vec3(.51*sin(now*.49+seed),.64*sin(now*.37+seed*1.72),.34*cos(now*.44+seed));
    p.x+=now*(.061+.021*salt);
    p=mod(p-cameraPosition+8.,16.)-8.+cameraPosition;
    vec4 eye=viewMatrix*vec4(p,1.);
    float distanceM=length(eye.xyz);
    float s=salt>.975?.014:.002+.004*salt;
    float size=s*pixels/max(.09,-eye.z);
    float a=(1.-smoothstep(4.,7.8,distanceM))*smoothstep(.043,.46,distanceM);
    a*=smoothstep(.094,.26,progress)*(1.-smoothstep(.76,.923,progress));
    float flash=.61+.39*sin(2.61*now+seed);
    color=vec4(mix(vec3(.23,.59,.68),vec3(.38,1.44,2.1),step(.971,salt)),a*flash*min(1.,size));
    if(pulseCount>0){
       float wave=0.;
       for(int i=0;i<6;i++){
         if(i>=pulseCount)break;
         vec4 source=pulseOrigins[i];
         float m=length(p-source.xyz);
         wave+=pulseStrength[i]*exp(-sqr(1.34*(m-2.34*source.w)));
       }
       wave=min(1.32,wave);
       color.rgb+=mix(vec3(.081,2.13,4.36),vec3(.09,3.7,1.31),salt)*wave;
       color.a+=wave*.91*smoothstep(.06,.741,distanceM);
       size+=wave*5.61;
    }
    gl_PointSize=clamp(size,1.,18.);
    gl_Position=eye.z<0.?projectionMatrix*eye:vec4(2.,2.,2.,1.);
}`,St=`
varying vec4 color;
void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=dot(p,p);
    if(r>1.)discard;
    gl_FragColor=vec4(color.rgb,color.a*(1.-r)*.64);
}`;function jt(e,a,t){const l=[4300,6100,10500,14800,18700,22600][t],r=qe(197),d=new Float32Array(l*4);for(let p=0;p<d.length;p++)d[p]=r();const c=new ve(d,4),o=new G;o.setAttribute("position",new X(c,3,0)),o.setAttribute("salt",new X(c,1,3));const f={value:420},n=new pe(o,D(Ft,St,{...a,pixels:f},{transparent:!0,blending:je,depthWrite:!1}));return n.frustumCulled=!1,n.renderOrder=24,n.name="Marine snow",e.add(n),p=>{n.visible=p.u>.094&&p.u<.923,f.value=.5*p.height*p.camera.projectionMatrix.elements[5]}}const qt=`
attribute vec3 cycle;
uniform float pixels;
varying vec4 color;
void main(){
    float age=fract(now/32.+cycle.x+season*.16)*32.;
    float lifetime=6.1+cycle.y*3.2;
    float phase=cycle.z*tau;
    vec3 p=position;
    p.x+=.048*age+.14*sin(phase+age*.59)*smoothstep(0.,4.,age);
    p.y+=age*(.083+.13*cycle.y);
    p.z+=.062*age*sin(phase+.31*age)+.013*age;
    vec4 eye=viewMatrix*vec4(p,1.);
    float distanceM=length(eye.xyz);
    float diameter=(.006+.012*cycle.y)*pixels/max(.1,-eye.z);
    float a=smoothstep(.09,.52,age)*(1.-smoothstep(lifetime*.71,lifetime,age));
    a*=smoothstep(-.015,.076,progress)*(1.-smoothstep(.55,.75,progress));
    a*=1.-smoothstep(7.,12.,distanceM);
    vec3 tissue=mix(vec3(.91,.145,.073),vec3(.924,.674,.489),cycle.z);
    color=vec4(water(tissue,p),a*sat(diameter));
    gl_PointSize=clamp(diameter,1.15,8.);
    gl_Position=a>.003&&eye.z<-.1?projectionMatrix*eye:vec4(2.,2.,2.,1.);
}`,Rt=`
varying vec4 color;
void main(){
    vec2 p=2.*gl_PointCoord-1.;
    float r=dot(p,p);
    if(r>1.)discard;
    float spec=peak(1.-length(p+vec2(.21,.27)),6.);
    gl_FragColor=vec4(color.rgb*(.88-.42*r)+vec3(.31,.55,.54)*spec,color.a*(1.-smoothstep(.24,1.,r)));
}`;function Dt(e,a,t,l){const r=qe(9371),d=[],c=new j,o=new H;for(const i of a.values()){if(!i.name.startsWith("antler")||!i.instances)continue;const k=i.geometry.getAttribute("position"),w=i.geometry.getAttribute("patina"),u=[];for(let h=0;h<k.count;h++)w.getY(h)>.71&&u.push(h);if(u.length)for(let h=0;h<i.count;h++){if(o.fromArray(i.instances,16*h),Math.abs(o.elements[12])>7.6||o.elements[14]<-27)continue;const x=r(),m=[4,6,10,14,18,20][l];for(let g=0;g<m;g++)c.fromBufferAttribute(k,u[Math.floor(r()*u.length)]).applyMatrix4(o),d.push(c.x,c.y,c.z,x+r()*.031,r(),r())}}const f=new G,n=new ve(new Float32Array(d),6);f.setAttribute("position",new X(n,3,0)),f.setAttribute("cycle",new X(n,3,3));const p={value:420},v=new pe(f,D(qt,Rt,{...t,pixels:p},{transparent:!0,depthWrite:!1,blending:ie}));return v.frustumCulled=!1,v.name="Coral spawn",v.renderOrder=13,e.add(v),i=>{v.visible=i.u>-.015&&i.u<.75,p.value=.5*i.height*i.camera.projectionMatrix.elements[5]}}const Vt=`
attribute vec2 patina;
varying vec3 world,N;
varying float layer;
varying vec2 piece;
void main(){
    vec3 p=position;
    float t=patina.x;
    layer=patina.y;
    piece=uv;
    if(layer>.35&&layer<.47){
        float q=layer>.41?1.:-1.;
        float drift=sin(1.67*now+.413*q-2.83*t)+.43*sin(4.71*now+3.6*t);
        p+=vec3(.021*q,.022*q,.013)*t*t*drift;
        p.z+=.013*t*sin(1.24*now-q+1.57*t);
    }else if(layer>.7){
        float current=sin(now*1.27+position.y*7.34)+.31*sin(now*3.33+position.x*34.);
        p.x+=.0044*t*current;
        p.y+=.0029*t*sin(now*1.98+position.y*22.);
        p.z+=.0029*t*sin(now*.76+position.x*17.);
    }
    N=normal;
    world=p;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Ct=`
varying vec3 world,N;
varying float layer;
varying vec2 piece;
void main(){
    vec3 n=normalize(N);
    vec3 v=normalize(cameraPosition-world);
    if(dot(n,v)<0.)n=-n;
    vec3 lightDir=normalize(vec3(.917,.558,.38));
    float wrap=.41+.59*sat(.43+.57*dot(n,lightDir));
    float rim=peak(1.-dot(v,n),2.7);
    float gloss=peak(dot(normalize(v+lightDir),n),38.);
    vec3 c;
    if(layer>.51){
       float band=sin(piece.x*tau*13.+.56*sin(piece.y*6.2));
       float tint=fract(layer*34.26);
       if(layer<.696){
          c=mix(vec3(.114,.014,.009),vec3(.662,.127,.021),tint);
          c*=(.23+1.11*smoothstep(.12,.77,piece.y))*(.84+.16*band)*(1.-.86*smoothstep(.75,1.,piece.y));
       }else{
          c=mix(vec3(.312,.047,.019),vec3(.827,.359,.074),piece.y);
          c+=vec3(.396,.311,.226)*smoothstep(.78,1.,piece.y);
          c*=.78+.36*tint;
       }
       c*=.37+.58*rim;
    }else{
       vec3 scarlet=vec3(.86,.069,.019);
       vec3 pearl=vec3(.97,.866,.686);
       if(layer<.131){
           float line=smoothstep(.861,.965,sin(tau*piece.x));
           float seam=1.-smoothstep(.83,.983,fract(9.1*piece.y));
           float plate=.5+.5*sin(9.1*tau*piece.y);
           float speck=texture2D(grains,world.xy*4.9).a;
           c=mix(scarlet,pearl,line)*(.67+.26*seam+.07*plate)*(.67+.61*speck);
           c+=vec3(.122,.031,.009)*rim;
       }else if(layer<.217){
           c=mix(scarlet,pearl,smoothstep(.67,.882,piece.y));
       }else if(layer<.299){
           float bands=smoothstep(.321,.433,piece.y)-smoothstep(.727,.813,piece.y);
           c=mix(scarlet,pearl,bands);
       }else if(layer<.35)c=vec3(.0032,.005,.007);
       else c=mix(scarlet,pearl,smoothstep(.02,.09,piece.y));
       c*=layer>.35?.85:.91;
    }
    float l=caustic(world);
    vec3 absorbed=vec3(.84,.823,.739)*(.79+.16*l)*wrap;
    vec3 lit=c*absorbed+vec3(.62,.79,1.)*(.319*gloss+.057*rim);
    gl_FragColor=vec4(water(lit,world),reveal(world));
}`;function Tt(e,a){const t=new _(e.get("station").geometry,D(Vt,Ct,a));return t.name="Cleaner shrimp and cup corals",t}const _t=`
attribute vec2 patina;
varying vec3 world,skin,N;
varying vec2 pigment;
varying float mark;
void main(){
    float breath=.5+.5*sin(now*2.18+.39*sin(now*.41));
    float neck=smoothstep(-.99,-.051,position.x);
    // Rotate each material point around the same mandibular hinge.
    float gape=(.045+.192*breath)*patina.x;
    mat2 hinge=mat2(cos(gape),-sin(gape),sin(gape),cos(gape));
    vec3 p=position;
    vec3 n=normal;
    vec2 pivot=vec2(.008,0.);
    p.xy=pivot+hinge*(p.xy-pivot);
    n.xy=hinge*n.xy;
    p.y+=neck*.037*sin(now*.69);
    p.z+=neck*.049*cos(now*.63+position.x);
    p.x+=neck*.084*sin(now*.47);
    p.z*=1.+.051*breath*exp(-sqr(6.2*(position.x+.117)));
    skin=position;
    pigment=uv;
    mark=patina.y;
    N=normalize(mat3(modelMatrix)*n);
    world=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,It=`
varying vec3 world,skin,N;
varying vec2 pigment;
varying float mark;
vec3 seedCell(vec3 p){
    p=fract(p*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yxz+19.19);
    return fract((p.xxy+p.yxx)*p.zyx);
}
// Random radii on the eight nearest lattice corners. The radius and
// displacement fit within the cell, so a spot survives a change of face.
float islands(vec3 p){
    vec3 i=floor(p),f=fract(p);
    float dist=2.;
    for(int a=0;a<2;a++)for(int b=0;b<2;b++)for(int c=0;c<2;c++){
        vec3 h=vec3(float(a),float(b),float(c));
        vec3 d=seedCell(h+i);
        vec3 k=h-f+.606*(d-.5);
        float r=.208+.246*fract(dot(d,vec3(3.416,1.987,5.137)));
        dist=min(dist,length(k*vec3(1.,.91,1.13))-r);
    }
    return dist;
}
vec3 oil(vec3 n,vec3 H,vec3 V,float wet){
    float glint=peak(dot(n,H),59.);
    float edge=peak(1.-sat(dot(n,V)),3.21);
    vec3 R=reflect(-V,n);
    float opening=smoothstep(-.19,.81,dot(R,normalize(vec3(.86,.3,.48))));
    return vec3(.52,.811,.962)*(.026+.162*edge)*opening*wet+
       vec3(.69,.894,1.)*(.163*glint+.373*glint*glint*glint+.079*edge)*wet;
}
vec3 eye(vec3 Nn,vec3 H,vec3 V){
    vec2 v=2.*pigment-1.;
    float r=length(v);
    vec2 pupil=v-vec2(.062,.039)+.034*vec2(V.y,V.x);
    float k=length(pupil*vec2(1.13,.947));
    float a=atan(v.y,v.x);
    // Radial fibres, a very dark corneal margin and a small reflected
    // image of the open water above the entrance.
    float fibre=.5+.5*sin(118.*a+2.7*sin(32.*a)+5.*r);
    float fil=.5+.5*sin(61.*a-4.0*r+sin(11.*a));
    float rim=exp(-sqr(29.*(k-.466)));
    vec3 iris=mix(vec3(.082,.036,.014),vec3(.626,.342,.086),sat(.42+.26*fil+.21*fibre-.42*v.y));
    iris+=vec3(.51,.315,.119)*rim;
    iris*=.18+.82*(1.-smoothstep(.741,.917,r));
    vec3 c=mix(vec3(.0017,.0037,.0047),iris,smoothstep(.374,.443,k));
    c*=.61+.18*(1.-v.y);
    vec3 vr=reflect(-V,Nn);
    float shine=.15*peak(sat(vr.y),6.)+.227*peak(dot(Nn,H),24.);
    vec2 d=v-vec2(.253,.357)-vec2(.129*V.y,.177*V.z);
    shine+=1.79*exp(-dot(d,d)*161.)+.32*exp(-dot(d+.251,d+.251)*87.);
    return c+vec3(.64,.89,1.01)*shine+.069*vec3(.27,.53,.695)*sqr(1.-sat(dot(Nn,V)));
}
void main(){
    vec3 n=normalize(N),V=normalize(cameraPosition-world);
    if(dot(n,V)<0.)n=-n;
    vec3 opening=normalize(vec3(.83,.397,.462));
    vec3 H=normalize(V+opening);
    vec2 uv=vec2(skin.x+.27*skin.z,skin.y-.484*abs(skin.z));
    vec4 tissue=texture2D(grains,uv*.927);
    vec4 pores=texture2D(grains,uv*5.97);
    vec4 fold=texture2D(grains,uv*2.91+vec2(.32,.61));
    vec3 bump=vec3(pores.a,fold.a,pores.g)-vec3(.5);
    vec3 wetN=normalize(n+bump*.093);
    float seasonTone=.5+.5*cos(season*2.33);
    float granule=pores.a*.34+fold.g*.31+tissue.a*.35;
    vec3 local=skin*vec3(9.3,10.87,11.87)+.72*(tissue.gba-.5)+.291*(fold.gba-.5)+.113*(pores.gab-.5);
    float d=islands(local+3.217);
    float small=islands(2.674*local+1.831);
    float ring=exp(-sqr((d-.062)*16.3));
    float rim=exp(-sqr((small-.031)*19.));
    float ocelli=1.-smoothstep(-.147,.048,small);
    float skinShade=smoothstep(-.102,.089,d);
    vec3 ground=mix(vec3(.204,.285,.206),vec3(.371,.213,.087),seasonTone);
    vec3 c=mix(vec3(.029,.014,.008),ground,skinShade);
    c*=1.+.87*(granule-.5)+.32*(tissue.g-.51);
    c+=vec3(.067,.045,.012)*ring+vec3(.046,.032,.017)*rim;
    c*=1.-(.312+.4*skinShade)*ocelli;
    // Light lower jaw, uneven freckling and dark contact in gill slit.
    float jaw=1.-smoothstep(-.135,.008,skin.y);
    c=mix(c,vec3(.398,.318,.19)*(.61+.77*granule),jaw*.44);
    c*=.92+.16*pores.a;
    float wet=1.;
    if(mark>.753){c=vec3(.004,.003,.002);wet=.097;}
    else if(mark>.591){
        gl_FragColor=vec4(water(eye(n,H,V),world),reveal(world));return;
    }else if(mark>.423){
        c=mix(vec3(.184,.091,.047),vec3(.551,.421,.242),smoothstep(0.,.743,pigment.y));
        wet=.422;
    }else if(mark>.318){
        c=vec3(.043,.008,.007)*(.51+.38*tissue.a+.39*fold.g);
        wet=.098;
    }else if(mark>.243){
        c=vec3(.17,.071,.046)*(.653+.73*pores.g);
        wet=.461;
    }else if(mark>.177)c=mix(c,vec3(.394,.269,.153)*(.618+.61*granule),.58);
    else if(mark>.104)c*=.744;
    float sun=caustic(world);
    float cavity=smoothstep(-.432,.284,skin.x);
    float front=sat(.237+.763*dot(wetN,opening));
    float sky=sat(.37+.63*wetN.y);
    vec3 bounce=vec3(.176,.204,.172)*(.69+.31*front);
    vec3 fill=vec3(.417,.642,.775)*front;
    vec3 shaft=vec3(.082,.316,.439)*(.416+sun*.49)*sky*sky;
    vec3 reflection=oil(wetN,H,V,wet);
    vec3 lit=(c*(bounce+fill+shaft)+reflection)*mix(.062,1.,cavity);
    gl_FragColor=vec4(water(lit,world),reveal(world));
}`,Bt=`
attribute vec2 patina;
varying vec3 world,skin,N;
varying float mark;
void main(){
    vec3 p=position;
    p.z+=.154*sin(17.72*now+6.21*p.x)*sqr(1.-smoothstep(-.55,.12,p.x));
    skin=position;
    mark=patina.y;
    world=(modelMatrix*vec4(p,1.)).xyz;
    N=normalize(mat3(modelMatrix)*normal);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Ut=`
varying vec3 world,skin,N;
varying float mark;
void main(){
    float stripe=smoothstep(.031,.047,abs(skin.y-.016));
    vec3 c=mix(vec3(.011,.024,.043),vec3(.089,.691,1.32),stripe);
    if(mark>.62)c=vec3(.01);
    gl_FragColor=vec4(water(c*(.84+.34*normalize(N).y),world),reveal(world));
}`;function Lt(e,a,t){const l=new _(a.get("moray").geometry,D(_t,It,t));l.name="Spotted moray",l.position.set(-1.756,-12.243,-14.437),l.rotation.y=.377;const r=new _(a.get("fish0").geometry,D(Bt,Ut,t));r.name="Cleaner wrasse",r.scale.set(.184,.154,.146);const d=Tt(a,t);return e.add(l,r,d),c=>{d.visible=l.visible=c.u>-.065,r.visible=l.visible&&t.season.value!==0;const o=c.time*1.04;r.position.set(-1.157+.099*Math.cos(o),-12.204+.11*Math.sin(2*o+.41),-14.39+.213*Math.sin(o)),r.rotation.set(.041*Math.sin(o*3),Math.atan2(-.213*Math.cos(o),-.099*Math.sin(o)),.28*Math.sin(2*o),"YZX")}}const Ot=`uniform sampler2D pigment,relief;
varying vec3 world,N,skin;
varying vec4 T;
varying vec2 coat;
varying float zone,fin;

float soft(float r){return exp(-r*r);}
vec3 cornea(vec3 n,vec3 V){
    vec2 p=2.*coat-1.;
    float r=length(p);
    float a=atan(p.y,p.x);
    float threads=sin(67.*a+.96*sin(93.*a)+1.57*r);
    float tint=.138*threads+.109*sin(41.*a+4.33*r)+.43-.34*p.y;
    vec3 ring=mix(vec3(.013,.007,.003),vec3(.132,.083,.041),sat(tint));
    float pupil=length((p-vec2(.071,.038))*vec2(.94,1.05));
    vec3 c=mix(vec3(.0013,.0032,.0049),ring,smoothstep(.594,.637,pupil)*(1.-smoothstep(.744,.879,r)));
    vec3 R=reflect(-V,n);
    float sun=peak(dot(R,light),89.);
    float sky=peak(R.y,5.);
    float bright=soft(length(p-vec2(.269,.311))*13.);
    float boundary=soft((R.y-.67)*16.)*peak(sat(R.z*.38+.62),1.9);
    return c+vec3(.61,.919,1.13)*(sun*.81+.092*sky+.527*bright+.039*peak(1.-dot(n,V),3.41)+.049*boundary);
}
vec3 randomCentre(vec3 p){
    p=fract(p*vec3(.1091,.11973,.10061));
    p+=dot(p,p.yzx+19.18);
    return fract((p.xxy+p.yxx)*p.zyx);
}
// The pale edges of the scales wrap around the skin in bind space.
// The second closest cell marks a suture, the closest selects its colour.
vec2 scales(vec3 p){
    vec3 cell=floor(p),f=fract(p);
    float a=3.,b=3.,shade=0.;
    for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){
        vec3 c=vec3(float(x),float(y),float(z));
        vec3 r=randomCentre(cell+c);
        vec3 d=f-c-.5-.69*(r-.5);
        float s=dot(d,d);
        b=min(b,max(s,a));
        if(s<a){a=s;shade=r.x;}
    }
    return vec2(sqrt(b)-sqrt(a),shade);
}
void main(){
    float show=reveal(world);
    if(show<.008)discard;
    vec3 V=normalize(cameraPosition-world);
    vec3 n=normalize(N);
    if(dot(n,V)<0.)n=-n;
    if(zone>.21&&zone<.61){
        gl_FragColor=vec4(water(cornea(n,V),world),show);
        return;
    }
    vec3 t=normalize(T.xyz-dot(T.xyz,n)*n);
    vec3 b=sign(T.w)*cross(n,t);
    vec3 texel=texture2D(pigment,coat).rgb;
    vec3 micro=texture2D(relief,coat).rgb;
    vec2 p=skin.xz+skin.y*vec2(.38,-.43);
    vec4 mottles=texture2D(grains,p*1.11);
    vec4 flecks=texture2D(grains,p*4.96+.031*mottles.gb);
    vec4 grain=texture2D(grains,p*11.32+.019*flecks.ra);
    float growth=.43*mottles.g+.392*flecks.g+.178*grain.a;
    float x=abs(skin.x),y=skin.y,z=skin.z;
    float footprint=length(fwidth(skin));
    float carapace=smoothstep(-.076,.034,y)*(1.-smoothstep(.409,.592,z))*(1.-smoothstep(.491,.598,x));
    float limb=smoothstep(.316,.771,fin);
    float neck=smoothstep(.385,.574,z)*(1.-smoothstep(.128,.173,x));
    float head=smoothstep(.575,.728,z)*(1.-smoothstep(.13,.176,x));
    vec2 slope=2.*micro.rg-1.;
    float polish=smoothstep(.13,.41,length(slope));
    float rough=micro.b,depth=0.;
    vec3 c=texel;
    if(zone>.92){
        float ridges=.766+.167*cos(6.*tau*coat.x)+.18*grain.g;
        c=mix(vec3(.139,.083,.028),vec3(.61,.522,.398),smoothstep(.054,.473,coat.y));
        c*=ridges*(1.-.909*smoothstep(.643,.848,coat.y));
        slope=vec2(0.);
        rough=.591;
    }else{
        c*=vec3(1.172,1.109,1.073)*(.76+.56*growth);
        float rings=sin(93.*(length(p*vec2(1.25,.79))+.052*mottles.a)+2.3*flecks.g);
        float scratch=soft((flecks.a-.5)*32.)*smoothstep(.48,.633,mottles.b);
        float patina=.141*rings+.31*(flecks.a-.5)+.11*scratch;
        c*=1.+patina*carapace;
        float lipLine=y+.074+.011*cos(4.*z);
        float margin=soft(lipLine*63.)*smoothstep(.38,.513,x)*(1.-limb);
        c+=vec3(.061,.04,.01)*margin;
        c+=vec3(.056,.033,.013)*soft((y+.014)*31.)*carapace*flecks.g;
        float seam=(1.-smoothstep(.009,.041,texel.r))*smoothstep(.06,.44,length(slope)+.115);
        c+=vec3(.039,.027,.012)*carapace*(polish+.51*scratch)+vec3(.249,.189,.091)*carapace*seam;
        float dust=smoothstep(.57,.726,.51*mottles.a+.292*flecks.g+.198*grain.a);
        c=mix(c,vec3(.121,.095,.043),.42*dust*carapace);
        if(head+limb>.012){
            vec3 v=skin*mix(vec3(21.,26.,21.),vec3(17.,22.,21.),limb);
            v+=.061*vec3(mottles.g-.5,mottles.a-.5,flecks.g-.5)+.052*sin(37.*skin.zxy);
            vec2 cell=vec2(.054,.5);
            if(footprint<.031)cell=scales(v);
            float radius=clamp(footprint*6.52,.029,.206);
            float ridge=smoothstep(.053-radius,.061+radius,cell.x+.018*(grain.g-.5));
            float plate=mix(ridge,.792,smoothstep(.008,.029,footprint));
            float underside=limb*smoothstep(.08,.61,texel.r);
            vec3 top=mix(vec3(.047,.031,.022),vec3(.174,.126,.078),sat(.75*cell.y+.467*growth));
            float fleck=smoothstep(.53,.759,.63*grain.a+.37*flecks.g);
            top+=vec3(.048,.029,.011)*fleck;
            vec3 keratin=mix(vec3(.51,.42,.28),top,plate);
            float orbit=length(vec2((z-.814)*.81,y-.045));
            float socket=soft(31.*orbit);
            keratin*=1.-.477*socket;
            keratin*=.583+.391*flecks.g+.341*grain.a+.091*grain.g;
            c=mix(c,keratin,max(head*.947,limb*.318)*(1.-.81*underside));
            depth=.000227*ridge*max(head,.66*limb)*(1.-smoothstep(.006,.025,footprint));
            if(zone>.61){
                vec3 lids=mix(vec3(.031,.019,.012),vec3(.191,.129,.064),sat(.62*growth+.255*coat.y));
                lids*=.84-.317*soft(14.*(coat.y-.354));
                c=mix(lids,keratin,smoothstep(.43,.77,coat.y));
                slope=vec2(0.);
                rough=.57;
                depth*=smoothstep(.45,.81,coat.y);
            }
        }
        float folds=.5+.5*cos(272.*z+4.7*sin(12.*x-7.31*y)+2.46*mottles.g+1.27*flecks.g);
        float crease=neck*(1.-head)*(1.-smoothstep(.003,.018,footprint));
        float pleat=folds*folds*crease;
        float wrinkles=smoothstep(.011,.764,grain.a)*(.43+.66*flecks.g);
        vec3 neckSkin=mix(vec3(.122,.074,.041),vec3(.324,.234,.138),wrinkles);
        c=mix(c,neckSkin,.762*neck*(1.-head));
        c*=1.-.346*pleat;
        depth-=.000462*pleat;
        slope*=1.-.749*neck;
        float nose=smoothstep(.78,.881,z);
        float mouth=y+.017+.017*smoothstep(.88,.964,z)-.089*x+.0016*sin(z*73.);
        float lip=soft((mouth-.0047)*237.);
        float line=soft(mouth*353.);
        float jaw=1.-smoothstep(-.024,.004,mouth);
        vec2 hole=vec2((x-.023)*1.19,.91*(y-.024)-.71*(z-.944));
        float nostril=1.-smoothstep(.0032,.0075,length(hole));
        vec3 beak=mix(vec3(.108,.061,.035),vec3(.39,.296,.159),jaw);
        float cheek=1.-smoothstep(.008,.042,y);
        float mask=nose*max(cheek,smoothstep(.881,.951,z));
        if(zone<.61)c=mix(c,beak*(.628+.52*growth+.155*grain.a),.948*mask);
        depth*=1.-mask;
        c+=vec3(.134,.096,.062)*nose*lip;
        c*=1.-.93*max(line,nostril)*nose;
        depth-=.000468*nose*max(.48*line,nostril);
        c*=1.-.43*soft(26.*(y+.065))*smoothstep(.17,.37,x)*(1.-smoothstep(.44,.61,x));
    }
    vec2 cut=(.29+.41*carapace)*slope+.084*(grain.ag-.5);
    n=normalize(n+cut.x*t+cut.y*b);
    // Surface gradient of the shallow seams in metres.
    vec3 dx=dFdx(world),dy=dFdy(world);
    vec3 r1=cross(dy,n),r2=cross(n,dx);
    float area=dot(dx,r1);
    n=normalize(n-sign(area)*(r1*dFdx(depth)+r2*dFdy(depth))/max(1.e-9,abs(area)));
    float ambient=.462+.397*sat(.443+.557*n.y);
    float beam=caustic(world)*shadow(world,n);
    float key=sat(.16+.84*dot(n,light));
    float back=sat(dot(-n,light));
    vec3 sky=vec3(.469,.735,.924);
    float edge=peak(1.-abs(dot(V,n)),3.8);
    float gloss=peak(dot(reflect(-V,n),light),mix(112.,18.,rough));
    vec3 incident=c*sky*ambient;
    incident+=vec3(1.127,1.154,1.05)*c*(key*1.29+.24*back*(.42+limb))*beam;
    incident+=sky*((.097+.19*carapace)*gloss*beam+.071*edge+.039*back*limb);
    incident+=vec3(.33,.167,.046)*c*sat(dot(n,normalize(vec3(.758,.326,.619))));
    gl_FragColor=vec4(water(incident,world),show);
}
`,Wt=`
uniform mat4 palette[10];
attribute vec4 joints,weights,along;
attribute float detail;
varying vec3 world,N,skin;
varying vec4 T;
varying vec2 coat;
varying float zone,fin;
void main(){
    mat4 m=weights.x*palette[int(joints.x)]+weights.y*palette[int(joints.y)]
          +weights.z*palette[int(joints.z)]+weights.w*palette[int(joints.w)];
    vec3 p=(m*vec4(position,1.)).xyz;
    mat3 basis=mat3(modelMatrix)*mat3(m);
    N=normalize(basis*normal);
    T=vec4(normalize(basis*along.xyz),along.w);
    zone=detail;
    fin=dot(weights,step(vec4(.51),joints)*(vec4(1.)-step(vec4(6.5),joints)));
    coat=uv;
    skin=position;
    world=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`;function Yt(e){const[a,t,l,r,d,c]=new Uint32Array(e,0,6),o=(d+c)*r*8;if(a!==827479380||r!==10||!d||!c||24+4*o+26*t+2*l!==e.byteLength)throw Error("Invalid turtle rig");const f=new Float32Array(e,24,o),n=new G;let p=24+4*o;const v=y=>{const A=p;return p+=y,A};n.setAttribute("position",new W(new Int16Array(e,v(6*t),3*t),3,!0)),n.setAttribute("uv",new W(new Uint16Array(e,v(4*t),2*t),2,!0));const i=new ve(new Int8Array(e,v(4*t),4*t),4);n.setAttribute("normal",new X(i,3,0,!0)),n.setAttribute("detail",new X(i,1,3,!0)),n.setAttribute("along",new W(new Int8Array(e,v(4*t),4*t),4,!0)),n.setAttribute("joints",new W(new Uint8Array(e,v(4*t),4*t),4)),n.setAttribute("weights",new W(new Uint8Array(e,v(4*t),4*t),4,!0)),n.setIndex(new W(new Uint16Array(e,v(2*l),l),1)),n.boundingSphere=new le(new j,.84);const k=Array.from({length:r},()=>new H),w=new ne,u=new ne,h=new ne,x=new j,m=new j,g=new j,z=new j;function s(y,A,b,M,N,V){const F=Math.floor(M),q=M-F,I=((A+F)*r+y)*8,B=((A+(F+1)%b)*r+y)*8;return N.fromArray(f,I+3).slerp(h.fromArray(f,B+3),q),V.fromArray(f,I).lerp(g.fromArray(f,B),q),C(f[I+7],f[B+7],q)}return{g:n,palette:k,pose:(y,A,b)=>{for(let M=0;M<r;M++){const N=s(M,0,d,re(y)*d,w,x),V=s(M,d,c,re(A)*c,u,m);k[M].compose(x.lerp(m,b),w.slerp(u,b),z.setScalar(C(N,V,b)))}}}}async function Ht(e){const a=[768,1024,1536,2048,2048,2048][e.quality],[t,l,r]=await Promise.all([ce(e.asset("reef/turtle.wnz")).then(Yt),ke(e.asset("reef/turtle-colour.webp"),!1,a),ke(e.asset("reef/turtle-relief.webp"),!1,a)]);return l.colorSpace=tt,l.anisotropy=r.anisotropy=Math.min(4,e.renderer.capabilities.getMaxAnisotropy()),(d,c)=>{const o=D(Wt,Ot,{...c,palette:{value:t.palette},pigment:{value:l},relief:{value:r}}),f=new _(t.g,o);return f.name="Green sea turtle",f.scale.setScalar(1.12),d.add(f),(n,p,v=0)=>{const i=Y(n.time+Y(n.loop,4)*.79,25.6),k=i-24.43,w=2*Math.PI*k/25.6,{cos:u,sin:h}=Math,x=2*w-.674+.3*h(w)+.283*(u(w)-1)-.076*h(3*w),m=-9.247-.184*u(2*x)-.135*h(w)-.097*(u(w)-1);if(f.position.set(.791+1.013*h(x),m,-15.279+1.17*u(x)),f.visible=!p&&f.position.distanceTo(n.camera.position)<fe(n.u)+1,!f.visible)return;const g=2+.3*u(w)-.283*h(w)-.228*u(3*w),z=1.013*u(x)*g,s=-1.17*h(x)*g,y=.368*h(2*x)*g-.135*u(w)+.097*h(w),A=-.529*Math.atan2(y,Math.hypot(z,s))+.028*h(10*w);f.position.y+=.237*v,f.rotation.set(A-.183*v,Math.atan2(z,s)-.327*v,.302+.232*u(x)-.046*h(6*w)+.359*v,"YXZ");const b=.83*S(.02,.96,u(5*w+2.09)),M=S(13.69,15.44,i)*(1-S(15.64,17.04,i));t.pose(k/2.56+.426+.032*h(3*w)+.27*v,k/3.2+.414,C(b,.842,M)*(1-v))}}}function Xt(e,a){if(a>1)return;const t=e.name.replace(/[0-9]+$/,"");if(!["antler","fan","scroll","tubes","crag","maze","shelf","eelgrass","sway","urchin","fish"].includes(t))return;const l=e.geometry,r=l.getAttribute("uv"),d=l.index;if(!d||!r)return;const c=a===0,o=[];for(let f=0;f<d.count;){const n=d.getX(f);if(r.getX(n)!==0||r.getY(n)!==0){for(let h=0;h<6;h++)o.push(d.getX(f++));continue}let p=1;for(;n+p<r.count&&r.getY(n+p)===0;)p++;if(p<2)return;const v=p-1;let i=1;for(;n+i*p<r.count&&r.getY(n+i*p)!==1;)i++;if(n+(i+1)*p>r.count||f+v*i*6>d.count)return;const k=d.getX(f+1)===n+p;let w=v,u=i;switch(t){case"fan":w=v===3?0:c?3:4;break;case"antler":w=c?3:Math.min(v,4),c&&i===3&&(u=2);break;case"scroll":w=c?21:28,u=c?5:6;break;case"shelf":i>1&&(u=c?4:6);break;case"crag":case"maze":w=Math.min(v,c?12:17),u=Math.min(i,c?8:11);break;case"tubes":w=Math.min(v,c?10:13);break;case"eelgrass":u=c?3:4;break;case"urchin":case"sway":w=Math.min(v,c?3:4);break;case"fish":v>9&&(w=Math.round(v*(c?.57:.76)),u=Math.round(i*(c?.68:.81)));break}for(let h=0;h<u;h++){const x=n+Math.round(i*h/u)*p,m=n+Math.round(i*(h+1)/u)*p;for(let g=0;g<w;g++){const z=Math.round(v*g/w),s=Math.round(v*(g+1)/w);k?o.push(x+z,m+z,m+s,x+z,m+s,x+s):o.push(x+z,x+s,m+s,x+z,m+s,m+z)}}f+=v*i*6}o.length&&o.length<d.count&&l.setIndex(o)}async function tn(e){const a=new Ae;a.name="07 · The Living Reef";const[t,l,r,d]=await Promise.all([ot(e,"reef/garden"),ce(e.asset("reef/schools.wnz")),ce(e.asset("reef/irradiance.wnz")),Ht(e)]);if(e.quality<2)for(const s of t)Xt(s,e.quality);const c=new Map(t.map(s=>[s.name,s])),o=Ve(s=>z.visible&&s.near(z.position,.658)?"turtle":s.u>.701||s.u>.314&&s.near(f,1.16)?"jelly":((!s.depth||s.depth>7.3)&&s.ray.at(3.872,s.point),"shoal")),f=new j,n=o.fronts("shoal",.31,.91,2.82),p={...vt(r),...n.uniforms,bellAge:{value:-1},reply:{value:new Se}},v=ft(a,p),i=new j,k=await ht(a,e,c,p),w=Lt(a,c,p),u=d(a,p),h=Pt(a,l,c,p),x=jt(a,p,e.quality),m=Dt(a,c,p,e.quality),g=Mt(a,c,e,p),z=a.getObjectByName("Green sea turtle");return{scene:a,shot:it,tap:o.tap,anchors:{jelly:f,turtle:()=>z.visible?z.position:void 0},update:s=>{o.time(s),n.update(),p.bellAge.value=o.phase("jelly",3.245),f.fromArray(ee(s.time));const y=o.power("shoal",.31,.91,2.82),A=o.power("turtle",.426,1.027,2.837);p.reply.value.set(o.power("jelly",.192,1.374,3.245),y),p.now.value=s.time,p.progress.value=s.u,p.season.value=Y(s.loop,4);let b=!1;if(s.u>.97){i.fromArray(me(s.time));const M=i.distanceTo(s.camera.position),N=s.camera.projectionMatrix.elements,V=Math.hypot(1/N[0],1/N[5]);b=M*V/Math.hypot(1,V)<K*.81}v.visible=!b&&s.u>-.096,k.update(s,b),u(s,b,A),h(s,b,p.pulseOrigins.value,p.pulseStrength.value,p.pulseCount.value),w(s),x(s),m(s),g.update(s)},dispose:()=>{g.dispose(),k.dispose()}}}export{tn as makeReef};
