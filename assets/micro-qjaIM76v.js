import{r as U}from"./Discovery-CBiMkXV2.js";import{b as _,s as I,r as V}from"./Atlas-t8wJR2cw.js";import{d as O,m as E}from"./Fields-B1MeEwm3.js";import{y as N,x as T,h as B,J as K,A as M,a as w,a9 as W,M as L,$ as G,b,V as R,t as J,D as S,E as X,s as F,_ as Y,a6 as Z,ao as $,L as H,a0 as Q,g as ee}from"./worlds-BB8JB546.js";import{a as ne}from"./transfer-GwCC2Sys.js";import{u as ie}from"./Binary-CJeZ7UXi.js";import"./geometry-C7WEjjrc.js";import"./index-BPYpZsyI.js";import"./Images-CqdEYnQ4.js";async function ae(r,t){const o=await(await ne(r.asset("micro/drift.wasm"))).arrayBuffer(),{instance:s}=await WebAssembly.instantiate(o),y=s.exports,x=[338,600,990,1430,1890,2140][r.quality],v=y.seed(x,20172),u=new N(new Float32Array(y.memory.buffer,v,x*8),8);u.setUsage(T);const d=new B,h=new K(1,8,5);d.index=h.index;for(const l of["normal","position","uv"])d.setAttribute(l,h.getAttribute(l));d.setAttribute("drift",new M(u,4,0)),d.setAttribute("motion",new M(u,4,4)),d.instanceCount=x;const m={seconds:{value:0}},g=new w({uniforms:m,vertexShader:`
    attribute vec4 drift,motion;
    uniform float seconds;
    varying float radianceK,halfLife;
    varying vec3 rgb;
    void main(){
      float phase=motion.w;
      vec3 z=normalize(motion.xyz+.0001);
      vec3 x=normalize(cross(vec3(.2,1.,.07),z)),y=cross(z,x);
      vec3 local=position*vec3(.49,.58,1.37);
      local.xy*=.97+sin(local.z*5.+phase+seconds*4.)*.09;
      local.x+=.173*sin(position.z*3.+phase+seconds*3.6);
      vec3 p=drift.xyz+mat3(x,y,z)*local*drift.w;
      vec4 eye=modelViewMatrix*vec4(p,1.);
      halfLife=smoothstep(.36,1.9,-eye.z)*exp(-.081*max(0.,-eye.z));
      radianceK=.12+.85*abs(dot(normalize(cameraPosition-p),mat3(x,y,z)*normal));
      rgb=mix(vec3(.076,.49,.65),vec3(.94,.532,.118),step(4.78,phase));
      gl_Position=projectionMatrix*eye;
    }`,fragmentShader:`
    varying float radianceK,halfLife;
    varying vec3 rgb;
    void main(){gl_FragColor=vec4(rgb*(.76+.54*radianceK),(.34+.46*radianceK)*halfLife);}`,transparent:!0,depthWrite:!1,blending:W}),i=new L(d,g);return i.frustumCulled=!1,i.renderOrder=15,t.add(i),l=>{y.sample(l.time),u.needsUpdate=!0,m.seconds.value=l.time}}const C=`attribute vec2 patina;
uniform float seconds,excite;
uniform mat4 drift;
uniform float loopValue;
varying vec3 point;
varying vec3 facing;
varying vec3 local;
varying vec2 st;
varying float impulse;
varying float spore;
varying vec2 quality;
mat2 turn(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
void main(){
  float t=seconds;
  float joint=floor(.5+15.*patina.y);
  float kick=t*6.381+.61*sin(1.1*t);
  float sprint=pow(.5+.5*sin(t*1.3512+.141),12.);
  float beat=kick+2.39*sprint+excite*5.74;
  vec3 p=position,n=normal;
  local=position;st=uv;quality=patina;
  if(joint>.5&&joint<6.5){
    float index=joint-1.;
    vec3 root=vec3(-.68+.193*index,-.123+.027*index,sign(p.z)*(.073+.061*sin(.62831853*index)));
    // Power stroke followed by a narrower recovery. Phase lags down the body.
    float a=beat-1.013*index;
    float spread=.24*sin(a);
    float sweep=.5*cos(a)+.13*cos(2.*a-.2);
    float side=sign(position.z);
    vec3 elbow=root+vec3(-.181+.062*index,-.24,side*.275)*(1.14-.098*index);
    // Fold the distal fan gently into the return stroke. Keep the proximal
    // end rooted in the carapace, and the outer fringe on the wrist.
    float fold=(.38*sin(a-.72)-.13*cos(2.*a+.61)-.17)*patina.x;
    p.xy=turn(fold)*(p.xy-elbow.xy)+elbow.xy;
    n.xy=turn(fold)*n.xy;
    float drag=.27*sin(a-2.06)*patina.x*side;
    p.yz=turn(drag)*(p.yz-elbow.yz)+elbow.yz;
    n.yz=turn(drag)*n.yz;
    p-=root;
    p.yz=turn(spread*side)*p.yz;
    n.yz=turn(spread*sign(position.z))*n.yz;
    p.xy=turn(sweep)*p.xy;
    n.xy=turn(sweep)*n.xy;
    p+=root;
  }else if(joint>6.5&&joint<8.5){
    float side=joint<7.5?-1.:1.;
    vec3 root=vec3(-1.171,.152,side*.06);
    p-=root;
    float k=smoothstep(0.,2.7,length(p));
    float bounce=sin(2.239*t+.52*side-2.1*k)*(.102+.117*k);
    float fold=side*(.059*sin(kick*.5-1.72*k)+.203*sprint);
    p.xy=turn(bounce)*p.xy;
    n.xy=turn(bounce)*n.xy;
    p.xz=turn(fold)*p.xz;
    n.xz=turn(fold)*n.xz;
    p+=root;
  }else if(joint>8.5){
    float bite=.18*sin(kick*1.72+sign(p.z));
    p.xy=turn(bite)*(p.xy+vec2(.92,.15))-vec2(.92,.15);
    n.xy=turn(bite)*n.xy;
  }
  // Smooth skinning along the segmented abdomen, with a travelling wave.
  float k=smoothstep(.335,1.95,p.x);
  float angle=((.157+.257*excite)*sin(3.73*t-2.3*p.x+4.78*excite)+.28*sprint)*k;
  p.xy=turn(angle)*(p.xy-vec2(.43,-.03))+vec2(.43,-.03);
  n.xy=turn(angle)*n.xy;
  p.z+=k*(.286*sin(t*2.071-p.x*1.11));
  // The live viewing rig samples the very same transform as the carapace.
  p=(drift*vec4(p,1.)).xyz;
  n=normalize(mat3(drift)*n);
  point=p;facing=n;
  impulse=.5+.5*sin(kick-local.x*1.7);
  spore=.5+.5*loopValue;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,te=`attribute vec2 patina;
#ifdef USE_INSTANCING
attribute vec4 tint;
#endif
uniform float seconds;
uniform int pulseCount;
uniform vec4 pulseOrigins[6];
uniform float pulseStrength[6];
uniform float id;
varying vec3 point;
varying vec3 facing;
varying vec3 local;
varying vec2 st;
varying vec2 quality;
varying float impulse;
varying float spore;
mat2 spin(float x){float s=sin(x),c=cos(x);return mat2(c,s,-s,c);}
void main(){
 vec3 p=position,n=normal;
 local=p;st=uv;quality=patina;
 impulse=.5;spore=.1;
 #ifdef USE_INSTANCING
   float t=seconds*(.182+.172*tint.z)+tint.r*41.;
   float a=sin(t*.65)*.24+tint.b*5.,b=cos(t*.82)*.25+tint.g*8.;
   if(id>3.5&&id<6.5){
     p.y+=sin(p.x*2.67-t*5.+4.*tint.w)*pow(abs(p.x)*.51,1.5)*.133;
   }
   p.xy=spin(a)*p.xy;n.xy=spin(a)*n.xy;
   p.xz=spin(b*.36)*p.xz;n.xz=spin(b*.36)*n.xz;
   p=(instanceMatrix*vec4(p,1.)).xyz;
   mat3 transform=mat3(instanceMatrix);
   n=normalize(transform*(n/vec3(dot(transform[0],transform[0]),dot(transform[1],transform[1]),dot(transform[2],transform[2]))));
   p+=vec3(.469*sin(t),.466*cos(t*.7+2.*tint.x),.47*cos(t*.446+4.51*tint.y));
   spore=tint.a;
   impulse=.52+.46*sin(2.05*t+tint.r*8.);
 #else
   float lobes=.5+.5*sin(seconds*1.37+position.x*2.22);
   float drift=.5+.5*sin(seconds*.823+position.x*.758+position.y*.127);
   float against=smoothstep(1.05,2.4,length(position));
   p.z+=against*(.072*sin(seconds*1.61+p.x*.95)+.076*sin(seconds*.64+p.y*1.9));
   p.y+=against*(.18*sin(seconds*.966+p.x*.47)+position.y*.033*drift);
   p.x+=against*.108*cos(seconds*.556+position.y);
   if(id==8.){
      float phase=seconds*3.27+position.x*3.+patina.y*7.12;
      float lengthFix=.094+.23*smoothstep(4.3,6.9,abs(position.x));
      vec3 beat=vec3(cos(phase),.76*sin(phase*1.05),sin(phase-.72));
      p+=lengthFix*beat*patina.x*against;
   }
   if(id==11.){
     p.xz=spin(.071*sin(seconds*.98))*p.xz;
     p.y+=.16*sin(seconds*.84+p.x*5.);
   }
   spore=drift;
   impulse=lobes;
 #endif
 if(pulseCount>0){
   float offset=0.;
   for(int i=0;i<6;i++){
     if(i>=pulseCount)break;
     vec4 source=pulseOrigins[i];
     float span=clamp(length(source.xyz-cameraPosition)*.54,.32,8.);
     float k=source.w*1.77-length(p-source.xyz)/span;
     offset+=span*exp(-6.*k*k)*sin(8.*k)*pulseStrength[i];
   }
   p+=.023*clamp(offset,-9.,9.)*normalize(p-cameraPosition);
 }
 point=p;
 facing=normalize(n);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,oe=`uniform float id,excite;
uniform int pulseCount;
uniform vec4 pulseOrigins[6];
uniform float pulseStrength[6];
uniform sampler2D incident;
uniform vec2 sampleSize;
vec3 refracted(vec3 v,vec3 n,float eta,float extent,float roughness){
  vec3 shift=mat3(viewMatrix)*(refract(-v,n,eta)+v);
  vec2 uv=gl_FragCoord.xy/sampleSize+shift.xy*vec2(sampleSize.y/sampleSize.x,1.)*extent;
  return textureLod(incident,clamp(uv,.001,.999),roughness).rgb;
}
varying vec3 point;
varying vec3 facing;
varying vec3 local;
varying vec2 st;
varying vec2 quality;
varying float impulse;
varying float spore;
void main(){
  vec3 ray=cameraPosition-point;
  float distance=length(ray);
  vec3 v=ray/distance;
  vec3 n=normalize(facing);
  if(dot(n,v)<0.)n=-n;
  if(id==0.||id==7.||id==13.){
     vec2 uv=local.xy*.389+local.z*vec2(.29,.135);
     vec3 filmNoise=texture2D(veil,uv+seconds*vec2(.001,.0008)).rgb-.46;
     vec3 taper=texture2D(veil,uv*.177-seconds*vec2(.001,.00051)).rgb-.41;
     vec3 irregular=(filmNoise*.37+taper*.61)*(id==13.?.31:id==0.?.23:.39);
     n=normalize(n+irregular-dot(irregular,n)*n);
  }
  float incidence=max(0.,dot(n,v)),rim=1.-incidence;
  float fres=pow4(rim);
  vec3 view=reflect(-v,n);
  float lambert=max(.0,dot(n,key)*.57+.43);
  float outcrop=dot(n,normalize(vec3(.71,-.37,.55)))*.5+.5;
  float top=saturate1(view.y*.68+.43);
  float spec=pow(max(0.,dot(key,view)),34.)+pow(max(0.,dot(normalize(vec3(.58,.4,.78)),view)),74.)*.71;
  float shine=pow(max(0.,dot(normalize(vec3(.831,.54,-.31)),view)),123.);
  vec2 field=local.xy*.423+local.z*vec2(.135,.283);
  vec3 cortex=texture2D(veil,field+vec2(.001*seconds,0.)).rgb;
  vec3 hot=mix(honey,vec3(1.,.246,.147),spore);
  vec3 pale=mix(vec3(.45,.891,1.),vec3(.41,.926,.673),spore);
  vec3 film=iridescence(.369+.52*incidence+.71*cortex.r+.068*impulse);
  float wet=.21+.95*cortex.r;
  float depthInside=smoothstep(-.69,.76,local.z);
  float oblique=dot(n,normalize(vec3(-.68,.67,-.19)));
  float link=.11+max(0.,oblique)*.82;
  vec3 radiance=vec3(0.);
  float opacity=1.;
  if(id==16.){
    float stria=pow4(.5+.5*sin(195.*local.x+3.7*cortex.g));
    float separation=pow4(1.-abs(dot(view,normalize(vec3(-.46,.37,.68)))));
    vec3 tint=mix(vec3(.125,.294,.29),vec3(.272,.383,.261),cortex.g);
    radiance=tint*(.49+.917*lambert)*(.36+cortex.g*.41+stria*.051);
    radiance+=pale*(.318*rim+.637*fres)+film*(.066+.274*rim+.17*separation);
    radiance+=milk*(.16*separation+.96*shine+2.19*spec);
    opacity=.048+rim*.182+fres*.23+.117*separation+.115*stria*cortex.b+.39*spec;
    opacity=min(opacity,.99);
  }else if(id==17.){
    vec3 coral=mix(vec3(.87,.182,.029),vec3(.932,.478,.073),.21+spore*.38+cortex.r*.27);
    float density=.111+.72*cortex.g+.59*cortex.r;
    radiance=coral*(.08+.315*lambert+.192*max(0.,-dot(n,key))+.048*impulse)*density;
    radiance+=coral*(.061+.297*rim+.102*impulse)+milk*(spec*1.41+shine*3.27);
  }else if(id==18.){
    vec3 retina=vec3(.024,.005,.002)*(.26+pow4(lambert));
    vec3 disc=vec3(.051,.162,.19)*(.09+.26*top+.63*rim);
    radiance=retina+disc*(.14+.86*rim)+milk*(.916*spec+2.1*shine);
    radiance+=vec3(1.2)*pow(max(0.,dot(view,normalize(vec3(.33,.791,.52)))),164.)*2.5;
  }else if(id==23.){
    float spot=1.-smoothstep(.11,.495,length(st-.5));
    vec3 jewel=mix(vec3(.081,.024,.017),vec3(.059,.169,.184),quality.x);
    radiance=jewel*(.049+.18*top+.33*spot*lambert+.35*rim);
    radiance+=film*.044*rim+milk*(1.24*spec+2.72*shine);
    radiance+=milk*2.351*pow(max(0.,dot(view,normalize(vec3(.33,.791,.52)))),183.);
  }else if(id==24.){
    float comb=pow4(.5+.5*sin(st.x*18.*3.141593+st.y*.7));
    vec3 gill=mix(honey*.48,pale,.73+.21*rim-.32*impulse);
    radiance=gill*(.11+.33*lambert+.21*rim+.23*comb)+film*.26+milk*(spec*1.7+.64*shine);
    opacity=(.19+.36*rim+.13*comb)*(.87-.64*st.y);
  }else if(id==19.||id==20.||id==21.){
    vec3 amber=mix(vec3(.289,.068,.023),vec3(.53,.28,.104),spore);
    vec3 light=mix(amber,pale,.13+.64*lambert);
    radiance=light*(.131+.51*lambert+.52*rim)+.059*film+.17*spec+.89*shine;
    if(id==19.){
       radiance*=.58+.54*cortex.g;
       radiance+=vec3(.89,.326,.084)*(.073+.069*impulse)*pow4(1.-st.y);
    }
    if(id==20.)opacity=.72*(1.-.57*st.y);
    else if(id==21.)opacity=.38+.28*rim;
  }else if(id==22.){
    float band=.5+.5*sin(31.*point.x-2.3*seconds);
    radiance=mix(honey,cold,.21+.62*spore)*(.168+.17*rim+.173*lambert+.118*band)+milk*(.652*spec+2.93*shine);
  }else if(id<1.5){
    // Silica is warm in transmission and cool on the side facing the sky.
    float forward=pow4(.5+.5*dot(key,-v));
    float through=max(0.,.51-dot(n,key)*.49)*forward;
    vec3 scattering=mix(vec3(.88,.49,.165),vec3(.16,.49,.617),spore);
    float cavity=mix(.31,1.,quality.x*quality.x);
    float speckle=texture2D(veil,field*2.52).g;
    vec3 shell=mix(vec3(.48,.75,.75),vec3(.77,.58,.34),.27*quality.y+.14*speckle);
    radiance=shell*(.021+.43*lambert*lambert+.028*outcrop)*wet*cavity;
    radiance+=scattering*(.335*through+.132*impulse*cortex.g)*cavity;
    radiance+=mix(cold,film,.38)*(.041+.33*fres)*cavity;
    radiance+=vec3(.94,.88,.63)*spec*2.3+pale*shine*3.4;
    radiance+=.167*cold*rim*rim;
    if(id>.5)radiance*=.71+.49*st.y;
    else{
       vec3 through=refracted(v,n,.862,.043/(.22+distance*.211),.25+.79*cortex.g);
       float shineF=.029+.95*fres;
       vec3 backscatter=vec3(.086,.173,.195)*quality.x*(.58+.42*speckle);
       vec3 substrate=through*vec3(.674,.929,.977)*(.62+.44*quality.x)+backscatter;
       radiance=mix(substrate,radiance,shineF)+radiance*(.32+.39*lambert);
       radiance+=pale*pow4(1.-incidence)*.081;
    }
  }else if(id==15.){
    radiance=mix(cold,hot,.61+.22*spore)*(.29+.425*impulse+.82*shine)+.053*film;
    opacity=.532;
  }else if(id==2.||id==4.||id==7.||id==13.){
    float seedBoundary=float(id==13.);
    vec2 surface=st*vec2(2.,1.);
    surface+=vec2(.013*sin(34.*st.y+seconds*.64),-.004*seconds);
    vec4 textureCells=texture2D(veil,surface);
    float cells=textureCells.b;
    float fiber=textureCells.g;
    float currents=sin(12.1*local.x+13.*local.y+7.*textureCells.r+seconds);
    float folds=smoothstep(.43,.94,fiber)*.28+smoothstep(.45,.77,cells)*.47;
    float strip=pow4(1.-abs(dot(view,normalize(vec3(.25,.92,-.4)))));
    float stripe=pow8(1.-abs(dot(view,normalize(vec3(.55,-.36,.77)))));
    float illumination=.33*rim+.64*fres+.27*lambert+.13*top;
    vec3 tint=mix(cold,pale,.17+.45*fiber);
    if(id==4.)tint=mix(tint,hot,.26);
    if(id==13.)tint=mix(vec3(.48,.176,.061),vec3(.94,.502,.157),fiber);
    radiance=tint*(.083+illumination*(.27+folds*.42));
    radiance+=film*(rim*.64+.132+.03*currents)*(.39+fiber*.53);
    radiance+=milk*(.17*strip+.211*stripe*lambert+shine+spec*2.23);
    radiance+=pale*(.13*folds+.17*pow4(fiber));
    opacity=clamp(.052+.31*rim+.48*fres+.46*spec+folds*.23+.133*strip,.035,.94);
    if(id==7.){
      float central=smoothstep(.3,1.65,length(local.xy));
      opacity*=.31+.75*central;
      radiance+=.27*pale*abs(currents)*cells;
    }
    if(seedBoundary>0.){
       float distant=smoothstep(8.,21.,length(cameraPosition));
       // Long paths through charged slurry scatter the light of the core.
       opacity=mix(.28+opacity*.62,1.,distant);
       radiance=mix(radiance,hot*(.29+folds*.3+.16*rim),distant);
    }
    if(distance<.41)opacity*=smoothstep(.006,.41,distance);
  }else if(id==3.||id==6.||id==11.||id==12.){
    vec3 inside=mix(hot*hot,pale*.36,step(.5,spore)*.29);
    float pulse=.5+.5*sin(7.*point.x-1.48*seconds+point.z);
    radiance=inside*(.075+.63*pow4(lambert)+.2*pulse)*(1.-.45*fres)*wet;
    radiance+=hot*(.89*rim+.19*impulse)*(.35+.67*cortex.g);
    radiance+=milk*(spec*2.76+shine*2.14+pow4(1.-gl_FragCoord.w*.04)*.029);
    if(id==11.){radiance*=.55;opacity=.85;}
  }else if(id==5.){
    radiance=pale*(.08+.36*lambert+.19*rim)+film*.14+milk*(spec+.62*shine);
  }else{
    // Slow longitudinal pulses carry material from one end to the other.
    float band=.5+.5*cos(5.6*point.x+point.y*.55-seconds*2.1);
    float spark=pow8(band);
    if(id==8.){
      radiance=pale*(.22+.72*lambert+.68*st.y)+cold*impulse+.52*film;
      opacity=(1.-.83*st.y)*.88;
    }else if(id==9.)radiance=mix(.55*hot,pale,band)*(.67+1.86*spark)+milk*spec;
    else if(id==10.)radiance=mix(hot,pale,.27+.47*impulse)*(.16+.19*lambert+.49*rim+.35*spec);
    else radiance=pale*(.07+.34*lambert+.33*rim)+.11*film+.052*hot+1.32*spec;
    if(id==9.)radiance*=.68+.31*cortex.b;
  }
  float scattered=pow8(saturate1(dot(normalize(vec3(-.56,.52,-.62)),reflect(-v,n))));
  if(id==7.){
    radiance+=pale*scattered*1.44+film*pow8(rim)*.32;
    opacity*=.85;
  }
  if(id>=16.){
    float rig=floor(quality.y*15.+.5);
    float rigid=1.-smoothstep(.43,1.39,local.x);
    if(rig>.5)rigid*=.25*(1.-smoothstep(.3,.9,-local.y));
    vec3 light=internalLight(local,n,v,rigid);
    float direct=light.r;
    float through=light.g;
    float bounce=light.b;
    vec3 localColor=vec3(.262,.647,.83)*(.125+.25*rim)*bounce;
    vec3 scatter=mix(vec3(.79,.151,.037),vec3(.37,.655,.793),float(id==16.));
    scatter*=.034*(1.-direct)*(.4+.6*bounce)*impulse;
    vec3 glow=vec3(1.21,1.012,.87)*direct*(.71+.74*max(dot(n,key),0.));
    if(id==16.){
       radiance*=.51+.48*direct+.214*bounce;
       radiance+=scatter;
    }else{
       vec3 deposit=vec3(.23,.161,.129)+glow+localColor;
       vec3 transmission=mix(vec3(.61,.461,.373),vec3(1.),through);
       radiance=(radiance*deposit+scatter)*transmission;
    }
  }
  radiance*=mix(vec3(.61,.91,.99),vec3(1.07,.963,.916),.27+spore*.74);
  vec3 color=suspension(max(radiance,vec3(.00001)),point);
  if(id==7.||id==13.||id==16.){
    // Image-space Snell displacement through the convex membrane. The gathered
    // view is the current frame with this optical layer excluded.
    bool core=id==13.;
    float degree=(core?.078:id==16.?.121:.174)/(.49+distance*.31);
    float closeUp=smoothstep(.021,.36,distance);
    vec3 seen=refracted(v,n,core?.929:.953,degree*closeUp,cortex.b*.51);
    float transfer=(1.-opacity)*(core?.79:id==16.?.38:.53)*closeUp;
    vec3 absorbed=seen*(core?vec3(1.,.679,.54):vec3(.81,.941,.986));
    color=(color*opacity+absorbed*transfer)/max(.0001,opacity+transfer);
    opacity+=transfer;
  }
  if(pulseCount>0){
    // Sequential scintillation of the cilia, radiating from each contact.
    float flare=0.;
    for(int i=0;i<6;i++){
      if(i>=pulseCount)break;
      vec4 source=pulseOrigins[i];
      float span=clamp(length(source.xyz-cameraPosition)*.54,.32,8.);
      float k=source.w*1.77-length(point-source.xyz)/span;
      flare+=smoothstep(-.23,.04,k)*(1.-smoothstep(.03,1.31,k))*pulseStrength[i];
    }
    flare=min(1.36,flare);
    float granules=pow(.5+.5*cos(9.*local.x+5.*local.y+12.*spore+2.*impulse),4.);
    vec3 light=mix(vec3(.01,.613,.82),vec3(.43,1.72,1.13),granules);
    color+=.556*flare*light*(.125+.63*rim+.42*impulse+granules*.47);
    opacity=mix(opacity,1.,.25*flare);
  }
  if(id>=16.)color+=excite*vec3(.074,.423,.595)*rim*(.21+.78*impulse);
  gl_FragColor=vec4(color,opacity);
}
`,re=`uniform highp sampler3D bodyField;
uniform mat4 drift;

// Face area is deposited in 0.016-unit cells in the rest pose. Cones
// broaden towards the source, using the mips as successively wider beams.
// The second channel skips the surface voxel on the returning view ray.
vec3 internalLight(vec3 p,vec3 n,vec3 v,float weight){
  vec3 uv=.5+(p-vec3(0.,.087,0.))/3.072;
  vec3 bounds=abs(uv-.5);
  weight*=1.-smoothstep(.379,.479,max(bounds.x,max(bounds.y,bounds.z)));
  if(weight<.001)return vec3(1.);
  mat3 inv=transpose(mat3(drift));
  vec3 dir=normalize(inv*key)/192.;
  vec3 eye=normalize(inv*v)/192.;
  vec3 surface=normalize(inv*n)/192.;
  float localOcclusion=textureLod(bodyField,uv+1.5*surface,1.58).r*2.7
                      +textureLod(bodyField,uv+4.3*surface,3.01).r*5.9;
  float incidentMass=0.,viewMass=0.;
  float s=1.36;
  for(int j=0;j<8;j++){
    float spread=.67*float(j);
    float density=textureLod(bodyField,uv+dir*s,spread).r;
    incidentMass+=s*density;
    if(j<7)viewMass+=s*textureLod(bodyField,uv+eye*s,spread*.918).r;
    s*=1.75;
  }
  vec3 response=exp(-vec3(.743*incidentMass,.461*viewMass,1.68*localOcclusion));
  return mix(vec3(1.),response,weight);
}

`,D=`uniform float seconds;
uniform float loopValue;
uniform float progress;
uniform sampler2D veil;
const vec3 cold=vec3(.057,.496,.729);
const vec3 milk=vec3(.96,.867,.651);
const vec3 honey=vec3(1.,.452,.076);
const vec3 key=vec3(-.497702,.763251,-.411709);
float saturate1(float x){return clamp(x,0.,1.);}
float pow4(float x){x*=x;return x*x;}
float pow8(float x){x=pow4(x);return x*x;}
vec3 iridescence(float x){
  return .53+.47*cos(6.283185*(vec3(.022,.252,.57)+vec3(1.,1.026,1.09)*x));
}
vec3 column(vec3 d){
  float keyLight=max(0.,dot(key,d));
  vec3 base=mix(vec3(.00017,.0011,.0035),vec3(.005,.058,.085),smoothstep(-.61,.71,d.y));
  base+=cold*(pow(keyLight,6.)*.077+pow(keyLight,24.)*.14);
  return base*mix(vec3(1.),vec3(1.25,.85,1.13),loopValue*.63);
}
vec3 suspension(vec3 c,vec3 p){
  vec3 dp=p-cameraPosition;
  float h=length(dp);vec3 v=dp/h;
  vec3 scatter=column(v);
  vec3 T=exp(-max(0.,h-3.)*vec3(.088,.075,.067));
  return mix(scatter,c,T);
}
`,se=Q([{u:-.12,eye:[-6,3.2,69],aim:[2,0,19],fov:48,near:.18,far:180,focus:23,pupil:.12,roam:4},{u:0,eye:[-2.91,1.71,58],aim:[1,-.15,32],fov:47,near:.14,far:144,focus:13,pupil:.14,roam:3.2},{u:.14,eye:[.27,.51,49],aim:[1.1,-.9,29],fov:42,near:.089,far:144,focus:5.9,pupil:.1,roam:2.1,roll:.038},{u:.255,eye:[-.93,-.17,40.8],aim:[-2.51,.66,28],fov:43,near:.058,far:134,focus:6.5,pupil:.15,roam:1.64,roll:.045},{u:.316,eye:[-1.04,.33,35.76],aim:[.86,.89,21.41],fov:42,near:.063,far:127,focus:10.62,pupil:.147,roam:1.52,roll:.024},{u:.37,eye:[-1.16,.635,31.66],aim:[3.217,.805,15.346],fov:42,near:.054,far:116,focus:7.604,pupil:.094,roam:1.35,roll:.002},{u:.412,eye:[-1.057,.784,28.46],aim:[2.043,.52,13.46],fov:43,near:.041,far:115,focus:5.94,pupil:.086,roam:.769,roll:-.011},{u:.464,eye:[-.872,.85,24.37],aim:[.259,.06,10.731],fov:42,near:.044,far:111,focus:20.12,pupil:.146,roam:.472,roll:-.032},{u:.51,eye:[-.334,.871,20.98],aim:[-.357,-.33,8.44],fov:41,near:.051,far:110,focus:18.44,pupil:.182,roam:1.286,roll:-.049},{u:.615,eye:[1.43,.81,14.4],aim:[-.21,-.09,.6],fov:38,near:.04,far:110,focus:11.7,pupil:.141,roam:1.64,roll:-.037},{u:.707,eye:[1.13,.49,9.01],aim:[-.53,-.098,0],fov:40,near:.023,far:100,focus:7.09,pupil:.119,roam:1.13,roll:-.006},{u:.784,eye:[.48,.11,5.28],aim:[-.31,-.17,.23],fov:43,near:.016,far:91,focus:3.328,pupil:.056,roam:.72,roll:.024},{u:.865,eye:[.1,-.07,2.84],aim:[0,-.01,0],fov:47,near:.006,far:85,focus:1.62,pupil:.021,roam:.33,roll:.015},{u:.933,eye:[.02,-.012,1.57],aim:[-.022,.016,0],fov:51,near:.0028,far:80,focus:.66,pupil:.0061,roam:.15},{u:1,eye:[0,0,1],aim:[0,.041,-.58],fov:54,near:.002,far:62,focus:.61,pupil:.003,roam:.06},{u:1.07,eye:[-.018,.018,.75],aim:[-.04,.06,-.55],fov:55,near:.002,far:52,focus:.54,pupil:.0026,roam:.07}]),ce=ee([[-.075,0],[-.031,2.75],[0,5.89],[.073,5.11],[.117,2.01],[.161,-.78],[.211,-2.41],[.249,-2.46],[.294,-.18],[.347,1.27],[.379,1.959],[.413,1.21],[.475,0]]),le={test:0,rays:1,calyx:2,kernels:3,rind:4,striae:5,chromatophore:6,cortex:7,silia:8,beads:9,network:10,orbs:11,septa:14,axial:15,seedcoat:13,glasswing:16,lantern:17,eyecup:18,oar:19,fringe:20,suture:21,brood:22,facets:23,fan:24};async function pe(r){const t=await ie(r),o=new DataView(t).getUint32(0,!0);if(o!==192||o*o*o+4!==t.byteLength)throw Error("Damaged optical density grid");const s=new Y(new Uint8Array(t,4),o,o,o);return s.format=Z,s.generateMipmaps=!0,s.minFilter=$,s.magFilter=H,s.needsUpdate=!0,s}const be=async r=>{const t=new G,[o,s,y,x]=await Promise.all([_(r,"micro/pellicle"),I(r,"micro/frustule.png"),ae(r,t),pe(r.asset("micro/transmission.wnz"))]),v={layer:2,incident:{value:null}},u=new X,d=new b(1,1,1).multiplyScalar(1.171),h=new b,m=U(e=>e.u>.218&&e.u<.476&&e.near(h.setFromMatrixPosition(i.drift.value),1.67)?"swimmer":"plasma"),g=m.fronts("plasma",.085,1.14,2.23),i={...g.uniforms,excite:{value:0},bodyField:{value:x},drift:{value:new J},sampleSize:{value:new R(1,1)},incident:v.incident,veil:{value:s},seconds:{value:0},progress:{value:0},loopValue:{value:0}},l=[];for(const e of o){const n=le[e.name];if(n===void 0)throw Error("Unassigned shell material "+e.name);const a=[2,4,7,8,11,13,15,16,20,21,24].includes(n),f=new w({vertexShader:n>=16?C:te,fragmentShader:D+re+oe,uniforms:{...i,id:{value:n}},transparent:a,depthWrite:!a,side:S,forceSinglePass:!1}),p=V(e,f);if(n>=16&&(l.push(p),p.frustumCulled=!1),e.name==="eyecup"&&(p.userData.drift=i.drift.value,p.userData.eye=new b(-.934,.174,.294)),[0,7,13,16].includes(n)&&p.layers.set(v.layer),p.renderOrder=n===7?7:n===8?8:n===13?4:0,t.add(p),n===16){const c=new L(e.geometry,new w({vertexShader:C,fragmentShader:"void main(){gl_FragColor=vec4(0.);}",uniforms:i,side:S,colorWrite:!1,depthWrite:!0,transparent:!0,forceSinglePass:!0}));c.name="corneal-depth",c.frustumCulled=!1,c.layers.set(v.layer),c.renderOrder=100,l.push(c),t.add(c)}}const P=O(D+`
 void main(){
   vec3 d=normalize(ray);
   vec2 p=d.xz/(.83+abs(d.y)*1.65);
   vec2 flow=p*vec2(.4,.011)+cameraPosition.xz*.002+vec2(seconds*.001,0.);
   float g=texture2D(veil,flow).r;
   float w=texture2D(veil,flow*.43+vec2(.14,.071)).g;
   float s=pow(max(0.,dot(key,d)),4.);
   vec3 beam=vec3(.17,.55,.65)*(.3+s*.64)*smoothstep(-.3,1.,d.y);
   gl_FragColor=vec4(column(d)*(.67+w*.43)+beam*g*w*w*.72,1.);
 }`,i);t.add(P);const z=E({count:17930,origin:[0,0,19],box:[49,33,88],size:.023,drift:.53,fog:26,glow:1.33,colors:[[.122,.63,1],[.84,.78,.456]],depth:2});return t.add(z.cloud),{scene:t,transmission:v,tap:m.tap,anchors:{swimmer:()=>h.setFromMatrixPosition(i.drift.value)},shot:e=>{const n=se(e),a=r.renderer.domElement,f=1-F(.48,1.23,a.width/a.height);return n.aim[0]+=f*ce(e),n.aim[1]-=f*.48*(1-F(.02,.24,e)),n.bloom=.085+.053*Math.sin(Math.PI*Math.min(1,Math.max(0,e))),n},update(e){m.time(e),g.update();const n=m.power("swimmer",.19,.55,2.14),a=e.time,f=Math.sin(e.loop*2.3999),p=Math.abs(f)>.58,c=(.5+.5*Math.sin(a*1.3512+.141))**12;i.excite.value=n;const j=.46*n*Math.cos(3*m.phase("swimmer",2.14))-.268+.201*Math.sin(1.16*a)-.092*c,q=-.507+.47*n+.375*Math.sin(.529*a+.788)+.111*f,A=.396+.218*n+.313*Math.sin(.735*a+.174);i.drift.value.makeRotationFromEuler(u.set(A,-q,j,"YZX")).scale(d).setPosition(2.266-.55*n+.384*Math.sin(.862*a)-.217*c,.59+.52*Math.cos(.891*a+.3)+.127*c+.37*n,24.28-.58*n+.504*Math.sin(.492*a));for(const k of l)k.visible=e.u<.64&&(k.name!=="brood"||p);i.sampleSize.value.set(e.width,e.height),i.seconds.value=e.time,i.loopValue.value=f,i.progress.value=e.u,z.update(e.time,e.height,e.quality),y(e)}}};export{be as makeMicro};
