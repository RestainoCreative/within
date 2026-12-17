import{b as N,a1 as ie,B as we,F as I,a as R,a2 as Ee,M as L,s as T,K as oe,a3 as Re,w as Fe,y as le,A as W,N as X,v as se,h as H,G as Ge,R as Ke,a4 as je,Z as ce,L as U,u as ge,t as K,x as re,D as Y,a0 as Ye,_ as fe,a5 as We,a6 as He,$ as De,W as ke,Y as ze,V as xe,d as Ne,a7 as Xe,r as qe,a8 as Qe,X as Le,a9 as Ve,aa as Ze,ab as $e}from"./worlds-BB8JB546.js";import{i as Z}from"./Images-CqdEYnQ4.js";import{g as Je}from"./geometry-C7WEjjrc.js";import{a as J}from"./transfer-GwCC2Sys.js";import{o as en,d as nn,a as tn,s as an}from"./Loom-spzv3iKu.js";import{f as on}from"./Filament-2S_QXcx9.js";import{b as sn,r as rn}from"./Atlas-t8wJR2cw.js";import{r as ln}from"./Discovery-CBiMkXV2.js";import"./index-BPYpZsyI.js";import"./Binary-CJeZ7UXi.js";function cn(i,o){const e=1-T(.018,.196,i),t=T(.241,.448,i),n=T(.484,.702,i),s=T(.253,.406,i)*(1-T(.553,.694,i));return o.set(e,t,s,n)}const ee=`
uniform float cityTime;
uniform float cityCycle;
uniform float cityFogScale;
uniform vec4 hour;
uniform vec3 solarDisk;
const vec3 citySun = normalize(vec3(-.345,.074,-.941));
const vec3 daySun = normalize(vec3(-.416,.312,-.941));
const vec3 ember = vec3(1.,.273,.052);
// Sodium, ice blue, rose and sea green. The choice stays with the
// building, so neighbouring floors and the reflection read as a group.
vec3 frontage(float x){
  return x<.29?vec3(1.,.235,.042):x<.53?vec3(.074,.492,1.):
    x<.74?vec3(.972,.046,.284):x<.884?vec3(.58,.15,1.):vec3(.03,.892,.67);
}
vec3 cityKey(){
  return mix(vec3(5.03,1.793,.376),vec3(4.13,2.89,1.63),hour.x)*(1.-hour.y);
}
vec3 exterior(vec3 c){
  vec3 day=c*vec3(1.25,1.52,1.85);
  vec3 after=c*vec3(.16,.23,.457)+vec3(.002,.004,.009);
  after+=hour.z*c*vec3(.43,.455,.63);
  return mix(mix(c,day,hour.x),after,hour.y);
}
vec3 cityMist(vec3 d) {
  float angle = max(0., dot(d,solarDisk));
  float rim = exp(-6.3*abs(d.y+.019));
  float warm = .37*angle*angle+.63*pow(angle,9.);
  vec3 zenith=mix(vec3(.035,.065,.156), vec3(.02,.047,.102),smoothstep(.14,.94,d.y));
  vec3 afterglow=mix(vec3(.206,.116,.163),vec3(.42,.166,.12),warm);
  vec3 air=mix(zenith,afterglow,rim*(.57+.43*warm));
  air+=vec3(.148,.073,.046)*pow(angle,6.);
  air+=vec3(1.,.328,.057)*(.228*pow(angle,19.)+.631*pow(angle,94.));
  vec3 noon=mix(vec3(.036,.179,.471),vec3(.643,.876,1.139),pow(rim,1.094));
  noon+=vec3(.633,.618,.521)*pow(angle,24.);
  vec3 blue=mix(vec3(.004,.012,.036),vec3(.015,.033,.078),rim);
  blue+=vec3(.061,.051,.143)*hour.z*rim;
  blue+=vec3(.147,.045,.036)*(1.-hour.w)*pow(angle,7.)*rim;
  return mix(mix(air,noon,hour.x),blue,hour.y)*(1.+cityCycle*.044);
}
float cityOpticalDepth(vec3 p,vec3 eye) {
  vec3 dp = p - eye;
  // Integral of exp(-altitude/H) along the sightline, with a clear upper stratum.
  vec2 e = max(vec2(eye.y,p.y),vec2(0.)) * .005;
  float h = max(abs(e.x-e.y),.001);
  float mass = exp(-min(e.x,e.y)) * (1.-exp(-h))/h;
  float reach=length(dp);
  float distanceLayer=.00058*smoothstep(1610.,3360.,reach);
  return (reach * (.000149 + .000634 * mass + distanceLayer)) * cityFogScale * (1.+cityCycle*.18);
}
float cityVNoise(vec2 p);
#ifdef CITY_LAYERS
uniform sampler2D airLayers;
uniform highp sampler3D westLight;
vec3 courtyard(vec3 p,vec3 n,vec3 sky){
  // Sample just outside the surface. RGBA is diffuse radiance plus
  // visibility of the sky. Keep the primary specular lobe independent.
  vec3 q=(p+3.18*n+vec3(160.,0.,144.))/vec3(320.,320.,672.);
  float bound=max(abs(q.x-.5),max(abs(q.z-.5),q.y-.5));
  if(bound>=.5)return sky;
  vec4 bounce=textureLod(westLight,q,0.);
  float hemi=clamp(n.y*.47+.75,.27,1.);
  vec3 reflected=bounce.rgb*(hemi/2.85)*vec3(1.46,1.09,.99);
  reflected*=mix(mix(vec3(1.),vec3(1.03,1.58,2.2),hour.x),
                 vec3(.108,.197,.42)+hour.z*vec3(.162,.206,.243),hour.y);
  vec3 fill=sky*(.33+.27*bounce.a)+reflected*.827;
  return mix(fill,sky,smoothstep(.395,.5,bound));
}
uniform float airStrength;
uniform vec2 airFrame,airBorder;
vec4 layerAt(vec2 uv,float k){
  vec2 tile=vec2(mod(k,4.),floor(k*.25));
  return texture2D(airLayers,.25*(uv+tile));
}
vec3 cityLayerLight(vec3 c,float reach){
  if(airStrength<.0001)return c;
  vec2 uv=clamp(gl_FragCoord.xy*airFrame,airBorder,1.-airBorder);
  float k=min(14.9999,2.*log2(1.+reach/14.));
  vec4 nearLight=layerAt(uv,floor(k));
  vec4 farLight=layerAt(uv,floor(k)+1.);
  vec4 field=mix(nearLight,farLight,fract(k))*airStrength;
  return c*(1.-field.a)+field.rgb;
}
#endif
vec3 cityAir(vec3 radiance,vec3 p) {
  vec3 d = normalize(p-cameraPosition);
  float optical = cityOpticalDepth(p,cameraPosition);
  vec3 transmission = exp(-vec3(.831,1.,1.283) * optical);
  // A view across the basin travels through a much darker layer than a
  // view of the luminous sky. Converge on the same air as the foothills.
  float reach=length(p-cameraPosition);
  float deep=smoothstep(1470.,3920.,reach);
  float facing=max(0.,dot(d,solarDisk));
  vec3 lowSky=mix(vec3(.167,.094,.126),vec3(.116,.203,.344),hour.x);
  vec3 amber=mix(vec3(.398,.158,.052),vec3(.138,.112,.064),hour.x);
  lowSky+=amber*pow(facing,12.)*(1.-.75*deep);
  vec3 mist=mix(lowSky,cityMist(d),hour.y);
  transmission*=1.-.75*smoothstep(2870.,4820.,reach)*(1.-hour.y);
  vec3 c=mix(mist,radiance,transmission);
  // Integrate a drifting condensation layer only where a sightline actually
  // crosses it. Every surface and every carrier shares the same world wind.
  float h=max(p.y,cameraPosition.y),low=min(p.y,cameraPosition.y);
  float analytic=1.;
  #ifdef CITY_LAYERS
    analytic-=airStrength;
  #endif
  if(analytic>.001&&h>134.&&low<494.){
    float dz=p.y-cameraPosition.y;
    float mid=.5;
    if(abs(dz)>.001)mid=clamp((305.-cameraPosition.y)/dz,0.,1.);
    float u=mix(.5,mid,smoothstep(67.,225.,abs(dz)));
    vec3 pierce=mix(cameraPosition,p,u);
    vec2 q=(pierce.xz-vec2(5.1,1.23)*cityTime)*vec2(.00324,.0045);
    vec2 wind=(p.xz-cameraPosition.xz)*.000378;
    float f=cityVNoise(q)*.51+cityVNoise(q*2.231+wind)*.27+cityVNoise(q*6.39)*.22;
    float bound=1.-smoothstep(41.,166.,abs(pierce.y-305.));
    float k=smoothstep(.454,.795,f)*bound*min(1.,length(p-cameraPosition)*.0022);
    k*=1.-smoothstep(1640.,2830.,length(p-cameraPosition));
    c=mix(c,mist+mix(vec3(.152,.063,.047),vec3(.25,.31,.375),hour.x)*(1.-hour.y),k*analytic*(.071+.025*cityCycle));
  }
  #ifdef CITY_LAYERS
  return cityLayerLight(c,length(p-cameraPosition));
  #else
  return c;
  #endif
}
float cityRand2(vec2 p){
  vec3 t=fract(p.xyx * vec3(.1031,.11369,.13787));
  t+=dot(t,t.yzx+19.19); return fract((t.x+t.y)*t.z);
}
float cityVNoise(vec2 p){
  vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(cityRand2(i), cityRand2(i+vec2(1.,0.)),f.x),
             mix(cityRand2(i+vec2(0.,1.)),cityRand2(i+1.),f.x), f.y);
}
// Two wind-sheared decks catch the last sun at different heights. Sample
// the same world coordinates through a building and through a gap in the roofs.
float cirrus(vec2 q){
  mat2 rot=mat2(1.944,.528,-.528,1.944);
  float sum=0.,a=.53;
  for(int j=0;j<6;j++){
    sum+=a*cityVNoise(q);q=rot*q+vec2(6.9,4.11);a*=.488;
  }
  return sum;
}
vec3 citySky(vec3 direction) {
  vec3 d=normalize(direction);
  vec2 az=normalize(d.xz+vec2(.000001));
  float sunCos=max(0.,dot(d,solarDisk));
  float core=max(.0,1.-sunCos);
  float glow=pow(sunCos,12.);
  vec3 sky=cityMist(d);
  // The low sun carries amber through the dry air. Keep a blue gradient
  // above it so the divide still silhouettes against a clear sky.
  vec3 blue=mix(vec3(1.272,.696,.328),vec3(.014,.214,.525),smoothstep(.043,.208,d.y));
  blue+=vec3(.713,.381,.116)*pow(sunCos,24.);
  sky=mix(sky,blue,hour.x);
  // A descending warm belt with a cool upper sky. The air reflected in
  // the windows is less intense than the strip of directly visible sky.
  float belt=exp(-10.6*abs(d.y-.138));
  vec3 fire=mix(vec3(1.89,.364,.036),vec3(3.36,.925,.104),glow);
  vec3 peach=mix(vec3(.448,.098,.176),vec3(1.391,.277,.095),glow);
  vec3 overhead=mix(vec3(.034,.109,.265),vec3(.015,.031,.11),smoothstep(.32,.66,d.y));
  vec3 evening=mix(fire,peach,smoothstep(.117,.266,d.y));
  evening=mix(evening,overhead,smoothstep(.192,.402,d.y));
  evening+=vec3(.843,.217,.032)*belt;
  sky=mix(sky,evening,(1.-hour.x)*(1.-hour.y));
  float drift=cityTime*.00118+cityCycle*.166;
  vec2 skyCoord=cameraPosition.xz*.000167+d.xz*(1.-cameraPosition.y*.000167)/max(.069,d.y+.118);
  vec2 wind=vec2(-drift+.048*hour.x-.128*hour.y,.003);
  vec2 c=skyCoord*vec2(.853,2.31)+wind;
  float front=cirrus(c+vec2(5.84,-.422));
  float bank=cirrus(c*vec2(1.71,1.62)+.37*front+vec2(.91,-5.32));
  float edge=cirrus((c+vec2(-.016,.042))*vec2(1.71,1.62)+.37*front+vec2(.91,-5.32));
  float line=cityVNoise(vec2(41.,143.)*skyCoord+vec2(41.,9.));
  // A denser bank breaking up just above the divide. A low, warm
  // underside and a blue cap keep the two decks distinct at sunset.
  float billow=cityVNoise(c*vec2(2.817,1.32)+vec2(3.4,1.69));
  float vapor=.564*bank+.321*front+.043*line+.138*billow;
  float veil=smoothstep(.462+.017*hour.x,.653+.024*hour.x,vapor)*smoothstep(.069,.139,d.y);
  float hot=smoothstep(-.081,.154,bank-edge+.021);
  vec3 burn=mix(vec3(.874,.104,.079),vec3(2.78,.533,.115),glow);
  vec3 top=mix(vec3(.334,.088,.146),vec3(.051,.035,.123),smoothstep(.162,.382,d.y));
  vec3 cloud=mix(burn,top,smoothstep(.449,.661,vapor-.061*hot));
  cloud+=vec3(1.46,.451,.074)*hot*glow*(1.-smoothstep(.416,.622,vapor));
  vec3 pearl=mix(vec3(1.86,1.058,.487),vec3(.123,.172,.243),smoothstep(.446,.687,vapor-.104*hot));
  cloud=mix(cloud,pearl,hour.x);
  cloud=mix(cloud,vec3(.014,.026,.063)+vec3(.066,.033,.089)*(1.-hour.w)*hot,hour.y);
  sky=mix(sky,cloud,veil*.976);
  float sunbeam=(1.-.92*veil)*(1.-hour.y);
  sky+=sunbeam*mix(vec3(1.),vec3(.69,1.16,2.84),hour.x)*(vec3(1.482,.412,.096)*exp(-core*172.)+
               vec3(6.21,2.34,.39)*exp(-core*1250.)+
               vec3(9.,6.,2.77)*exp(-core*5700.));
  // Resolve the disc with its own edge, separate from the optical glow.
  float disc=length((d-solarDisk)*vec3(1.,1.039,1.));
  sky+=vec3(21.6,17.2,10.3)*(1.-smoothstep(.0151,.0168,disc))*sunbeam;
  // Below the skyline a distant view resolves into the same air mass as
  // the slopes. The visible horizon comes from actual terrain depth.
  float horizon=1.-smoothstep(-.18,-.054,d.y+cameraPosition.y*.00004);
  sky=mix(sky,cityMist(d),horizon);
  return sky;
}`;function fn(){const i={cityTime:{value:0},cityCycle:{value:0},cityFogScale:{value:1},hour:{value:new ie},solarDisk:{value:new N}},o=new we;o.setAttribute("position",new I([-1,-1,0,3,-1,0,-1,3,0],3));const e=new R({uniforms:i,depthWrite:!1,depthTest:!0,depthFunc:Ee,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=vec3((position.xy+projectionMatrix[2].xy) /
           vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.) * mat3(viewMatrix);
        gl_Position=vec4(position.xy,1.,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      ${ee}
      void main(){
        vec3 sky=citySky(ray);
        #ifdef CITY_LAYERS
          sky=cityLayerLight(sky,2560.);
        #endif
        gl_FragColor=vec4(sky,1.);
      }`}),t=new L(o,e);t.name="Day to midnight over the western foothills",t.frustumCulled=!1,t.renderOrder=12001;function n(s,r,a){const u=cn(a,i.hour.value);i.solarDisk.value.set(-.196-.22*u.x+.047*u.y,.182+.13*u.x-.154*T(.155,.312,a)-.26*u.y,-.941).normalize(),i.cityFogScale.value=.317-.091*u.x+.272*u.y,i.cityTime.value=s,i.cityCycle.value=Math.sin(r*2.39996323)}return{sky:t,uniforms:i,update:n}}function ye({bytes:i,channels:o,width:e,height:t}){const n=o===4?Ke:je,s=new Ge(i,e,t,n,ce);return s.magFilter=s.minFilter=U,s.generateMipmaps=!1,s.needsUpdate=!0,s}async function pn(i){const o=await Je(i.asset("city/district.bin"),"district",i.quality),e=o.models.map(r=>({vertex:new Re(r.vertex,12),index:new oe(r.index,1)})),t=r=>{const{vertex:a,index:u}=e[r],m=new H;return m.setIndex(u),m.setAttribute("position",new W(a,3,0)),m.setAttribute("normal",new W(a,3,3)),m.setAttribute("edge",new W(a,4,6)),m.setAttribute("part",new W(a,2,10)),m},n=e.slice(20,24).map((r,a)=>t(20+a));return{batches:o.batches.map(({form:r,band:a,level:u,a:m,b:y,lo:f,hi:c,count:p})=>{const l=new Fe(new N().fromArray(f),new N().fromArray(c)),d=t(r),h=new le(m,8);d.setAttribute("anchor",new W(h,3,0)),d.setAttribute("extent",new W(h,3,3)),d.setAttribute("angles",new W(h,2,6)),d.setAttribute("style",new X(y,4,!1)),d.instanceCount=p,r>=24&&r<=27&&l.expandByVector(new N(1.9,2.1,1.9)),r===18&&l.expandByVector(new N(.9,.15,30.91)),(r===9||r===19)&&l.expandByVector(new N(28,.8,28)),d.boundingBox=l,d.boundingSphere=l.getBoundingSphere(new se);const g=new L(d);return Array.isArray(g.material)||g.material.dispose(),g.frustumCulled=a!==5,g.name="District · "+r+"/"+a+"/"+u,g.renderOrder=-Math.min(a,4),{mesh:g,form:r,band:a,level:u}}),coachwork:n,vents:o.vents,height:ye(o.height),shade:ye(o.shade),close:ye(o.close)}}function dn({mesh:i,form:o}){const e=i.geometry,t=e.getAttribute("anchor").data.array,n=e.getAttribute("style").array,s=e.instanceCount,r=new Uint32Array(n.buffer,n.byteOffset,s),a=new Float32Array(s);for(let p=0;p<s;p++){const l=8*p;let d=Math.hypot(t[l+3],t[l+4],t[l+5])*.5+.03;(o===5||o>=24)&&(d=d*1.79+1.34),(o===9||o===19)&&(d+=n[4*p+3]+2.2),o===18&&(d+=31.83),a[p]=d}const u=new se;function m(p){const l=new Float32Array(t),d=new Uint8Array(n),h=new Uint32Array(d.buffer,d.byteOffset,s),g=new le(l,8),b=new X(d,4,!1);p.setAttribute("anchor",new W(g,3,0)),p.setAttribute("extent",new W(g,3,3)),p.setAttribute("angles",new W(g,2,6)),p.setAttribute("style",b),g.setUsage(re),b.setUsage(re);const x=Uint32Array.from({length:s},(k,z)=>z);return k=>{let z=0,q=s,S=0;for(let A=0;A<s;A++){const M=A*8;if(u.center.set(t[M],t[M+1],t[M+2]),u.radius=a[A],!k.intersectsSphere(u))continue;const P=z++;if(x[P]===A)continue;x[P]=A,q=Math.min(q,P),S=P+1,h[P]=r[A];const j=P*8;for(let F=0;F<8;F++)l[j+F]=t[M+F]}if(p.instanceCount=z,q<S){const A=g.updateRanges[0];A&&(q=Math.min(q,A.start/8),S=Math.max(S,(A.start+A.count)/8)),g.clearUpdateRanges(),g.addUpdateRange(8*q,8*(S-q)),b.clearUpdateRanges(),b.addUpdateRange(4*q,4*(S-q)),g.needsUpdate=b.needsUpdate=!0}}}const y=m(e);let f,c;return{main(p){i.geometry=e,y(p)},reflect(p){if(i.visible){if(!f){f=new H,f.setIndex(e.index);for(const l of["position","normal","edge","part"])f.setAttribute(l,e.getAttribute(l));f.boundingBox=e.boundingBox,f.boundingSphere=e.boundingSphere,c=m(f)}i.geometry=f,c(p)}},dispose(){f?.dispose()}}}function vn(i){const o=new ge,e=new ge,t=new K,n=i.filter(({form:s,mesh:r})=>r.geometry.instanceCount>=18&&(s<=5||s===38||s===9||s===18||s===19||s>=24&&s<=27)).map(dn);return{primary:o,update(s,r){return o.setFromProjectionMatrix(t.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),r?e.setFromProjectionMatrix(t.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)):null},draw(s,r){try{if(s){for(const a of n)a.reflect(s);r()}}finally{for(const a of n)a.main(o)}},dispose(){for(const s of n)s.dispose()}}}function mn(i,o){const e=new H,t=[],n=[],s=[];function r(p,l,d,h){return t.push(p,l,d,h),t.length/4-1}let a=-1;for(const[p,l,d,h]of[[.249,.002,.035,.004],[.177,.039,.039,.036],[.092,.054,.005,.052],[-.029,.061,-.003,.053],[-.146,.023,.009,.018]]){const g=t.length/4;for(let b=0;b<7;b++){const x=Math.PI*2*b/7;if(r(Math.sin(x)*l,d+Math.cos(x)*h,p,p>.2?.6:.89),a>=0){const k=(b+1)%7;n.push(g+b,a+b,a+k,g+b,a+k,g+k)}}a=g}const u=r(0,.01,-.079,.73);for(const p of[-1,1]){n.push(u,r(.088*p,.028,-.244,.49),r(0,.024,-.259,.72));let l=-1,d=-1;for(const[h,g,b,x,k]of[[.026,.02,.095,-.096,.95],[.156,.051,.11,-.083,.78],[.28,.053,.07,-.086,.69],[.4,.028,-.011,-.124,.41],[.51,.004,-.176,-.184,.12]]){const z=r(p*h,g,b,k),q=r(p*h,g-.02,x,k*.77);l>=0&&n.push(l,d,z,z,q,d),l=z,d=q}}const m=new Re(new Float32Array(t),4);e.setAttribute("position",new W(m,3,0)),e.setAttribute("tint",new W(m,1,3)),e.setIndex(n);const y=33;for(let p=0;p<y;p++){const l=p<16?0:1,d=p-l*16;s.push(d-7.5,Math.sin(d*59.72),Math.cos(1.8+d*12.793),l)}e.setAttribute("flight",new X(new Float32Array(s),4)),e.instanceCount=y;const f=new R({uniforms:i,side:Y,vertexShader:`
      attribute vec4 flight;
      attribute float tint;
      uniform float cityTime,lay;
      uniform int windowCount;
      uniform vec4 windowSignal[6];
      varying vec3 world;
      varying float shade;
      mat2 turn(float k){float a=cos(k),b=sin(k);return mat2(a,b,-b,a);}
      void main(){
        float row=flight.x,q=flight.y,seed=flight.z;
        bool river=flight.w>.5;
        float phase=(cityTime-(river?18.32:17.12))*(river?.232:.146)+.021*row;
        vec2 pivot=river?vec2(-50.,541.):vec2(-168.,777.);
        vec2 radii=river?vec2(56.,25.):vec2(96.,38.);
        mat2 axis=turn(river?.63:.93);
        vec2 dir=axis*normalize(radii*vec2(cos(phase),-sin(phase)));
        vec2 side=vec2(-dir.y,dir.x);
        vec2 pos=pivot+axis*(radii*vec2(sin(phase),cos(phase)));
        float beat=cityTime*(22.42+2.8*q)+row*17.;
        float t=cityTime*.97+.3*row+q;
        float rise=0.;
        for(int i=0;i<windowCount;i++){
          float age=windowSignal[i].w-.29-.022*row-.07*q;
          float hop=smoothstep(0.,.91,age)*(1.-smoothstep(1.22,3.6,age));
          float r=distance(windowSignal[i].xz,pivot);
          rise+=hop*(.34+.66*(1.-smoothstep(50.,291.,r)));
        }
        rise=1.45*(1.-exp(-1.32*rise));
        pos+=dir*(row*1.12+q*2.28+2.6*sin(t*.54)+rise*7.*seed);
        pos+=side*(q*5.24+seed*3.38+1.42*sin(t)+rise*q*9.5);
        float h=(river?55.2:130.9)+2.3*sin(t*.81)+3.13*q+2.4*seed;
        h+=rise*(7.+3.7*q)+.057*cos(beat);
        // The primary feathers lag the wrist on each downstroke. Alternate
        // active flight with gliding and roll into the tighter turn.
        float flap=smoothstep(-.34,.51,sin(t*1.67)+rise);
        float a=.16+flap*(.89*sin(beat)+.05);
        float b=.09+flap*(1.03*sin(beat-.74)-.13);
        vec3 p=position;
        float span=abs(p.x);
        float arm=clamp(span-.042,.0,.204),tip=max(.0,span-.246);
        p.x=sign(p.x)*(min(span,.042)+cos(a)*arm+cos(b)*tip);
        p.y+=arm*sin(a)+tip*sin(b);
        p.xy=turn(-.049-.49*pow(abs(sin(phase)),4.)+.11*sin(t*1.38)+rise*.58*seed)*p.xy;
        p*=((river?1.14:1.305)+.185*seed)*smoothstep(-.085,.091,lay);
        pos+=p.x*side+p.z*dir;
        world=vec3(pos.x,h+p.y,pos.y);
        shade=tint*(.943+.114*q);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:o+`
      varying vec3 world;
      varying float shade;
      void main(){
        vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
        float warm=max(.0,dot(normal,solarDisk));
        vec3 ambient=mix(vec3(.079,.106,.168),vec3(.405,.463,.51),hour.x)*(.6+.52*normal.y);
        vec3 c=(ambient+cityKey()*(.028+.34*warm))*shade;
        gl_FragColor=vec4(cityAir(c,world),1.);
      }`}),c=new L(e,f);return c.name="Gulls above the river",c.frustumCulled=!1,c}async function hn(i){const o=await J(i.asset("city/divide.wnz"));if(!o.ok||!o.body)throw Error("Missing western divide");const e=await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=2048,n=[8,12,16,32],s=t+1,r=n.reduce((d,h)=>d+s*(h+1),0);if(e.byteLength!==10*r)throw Error("Truncated mountain survey");const a=new we;a.setAttribute("position",new oe(new Int16Array(e,0,3*r),3)),a.setAttribute("exposureMap",new oe(new Uint8Array(e,6*r,4*r),4,!0));const u=i.quality<2,m=[u?4:2,u?4:2,2,i.quality===0?2:1],y=[u?4:2,u?4:2,u?2:1,1],f=n.reduce((d,h,g)=>d+6*t*h/(m[g]*y[g]),0),c=new Uint32Array(f);let p=0,l=0;for(let d=0;d<4;d++){const h=y[d],g=m[d];for(let b=0;b<n[d];b+=g)for(let x=0;x<t;x+=h){const k=p+b*s+x,z=k+h,q=k+g*s,S=q+h;c[l++]=k,c[l++]=z,c[l++]=q,c[l++]=z,c[l++]=S,c[l++]=q}p+=s*(1+n[d])}return a.setIndex(new oe(c,1)),a}function un(i,o,e){const t=new R({uniforms:{...o.uniforms,...e},vertexShader:`
   attribute vec4 exposureMap;
   varying vec3 w;
   varying vec4 relief;
   void main(){
     w=position;
     relief=exposureMap;
     gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
   }`,fragmentShader:`#define CITY_LAYERS
`+ee+`
   varying vec3 w;
   varying vec4 relief;
   void main(){
     vec3 ray=w-cameraPosition;
     float dist=length(ray);
     vec3 d=ray/dist;
     float pitch=w.y/length(w.xz);
     float far=relief.w;
     float sky=relief.y;
     float sun=relief.x;
     float scatter=pow(max(.0,dot(solarDisk,d)),18.);
     // Broken ribs of dark rock run from the shoulders to the valley.
     // Evaluate strata in the slope's angular frame, so their widths and
     // the snow line are independent of the survey's radial spacing.
     float az=w.x/length(w.xz);
     vec2 reliefUV=vec2(az,pitch);
     vec2 large=vec2(az-.39*pitch,pitch+.08*az);
     float basin=cityVNoise(large*vec2(28.2,37.8));
     float divide=.21+.58*basin;
     // Keep the warping smaller than the width of a gully. Multiplying
     // drift by elevation folds the texture back onto itself at the peaks.
     float lead=az-.51*pitch+.015*(basin-.5);
     vec2 bedrock=vec2(lead,pitch+.096*az)*vec2(138.,62.);
     float bed=cityVNoise(bedrock);
     float scar=cityVNoise(vec2(az+.82*pitch,pitch-az*.326)*131.+.63*bed);
     float seam=cityVNoise(bedrock*vec2(2.72,1.91)+vec2(.73*scar,.51*basin));
     float cut=1.-abs(2.*seam-1.);
     float grain=cityVNoise(reliefUV*616.+vec2(scar,bed));
     float stone=(bed-.5)*.56+(cut-.62)*.34+(grain-.5)*.31+(scar-.5)*.32;
     float iceLine=smoothstep(.083,.135,pitch+.022*(divide-.45));
     float iceCover=.59*relief.z+iceLine*(.356+stone*1.09+(scar-.5)*.376);
     float snow=smoothstep(.375,.656,iceCover)*iceLine;
     vec3 duskBase=mix(vec3(.014,.023,.049),vec3(.053,.064,.119),far);
     vec3 dayBase=mix(vec3(.012,.042,.067),vec3(.025,.069,.142),far);
     vec3 rock=mix(duskBase,dayBase,hour.x)*(.386+.68*sky+.76*stone);
     float ridge=smoothstep(.061,.173,pitch);
     float slope=clamp(.85*sun+.25*bed-.14*scar-.042,.0,1.);
     rock+=vec3(.153,.093,.056)*slope*ridge*(1.+1.29*stone);
     vec3 ice=mix(vec3(.115,.139,.193),vec3(.242,.383,.51),hour.x);
     ice*=.47+.67*sky+.36*stone;
     vec3 glow=mix(vec3(1.54,.423,.093),vec3(1.65,1.201,.834),hour.x);
     ice+=glow*(.63+.51*stone)*slope;
     vec3 ground=mix(rock,ice,snow);
     float foot=exp(-max(.0,pitch)*32.);
     vec3 air=mix(vec3(.278,.123,.139),vec3(.179,.276,.437),hour.x);
     float thickness=.093+.227*far+.27*foot;
     vec3 light=mix(ground,air,thickness);
     light+=mix(vec3(.152,.059,.036),vec3(.096,.063,.034),hour.x)*scatter*(.61+.28*ridge);
     light=mix(light,vec3(.003,.009,.024)+.092*ground+vec3(.006,.011,.018)*far,hour.y);
     // Scattered lights strung along contour roads below the tree line.
     if(pitch<.048){
       float edge=1.-smoothstep(.003,.037,pitch);
       // Project metre-scale lights onto the sloped ground, filtering
       // the tiny distant ones to their average energy before they alias.
       vec2 q=vec2(w.x*.077+w.z*.018,w.y*.146+w.z*.028);
       vec2 id=floor(q);
       vec2 seed=vec2(cityRand2(id),cityRand2(id+94.73));
       vec2 dd=fract(q)-.5+(seed-.5)*.53;
       float sigma=min(.3,.103+.000016*dist);
       float point=exp(-.5*dot(dd,dd)/(sigma*sigma));
       float grid=cityVNoise(w.xz*.0037);
       float lane=1.-smoothstep(.052,.317,abs(fract(w.y*.012+grid*.61)-.5));
       float lamps=smoothstep(.61,.82,seed.y)*point*(.025/(sigma*sigma));
       float lit=mix(lamps,.032,smoothstep(4780.,8700.,dist))*(.11+.94*lane)*edge;
       vec3 air=mix(vec3(.192,.125,.158),vec3(.184,.281,.419),hour.x);
       light=mix(light,mix(air,vec3(.029,.037,.079),hour.y),.58*edge);
       light+=vec3(.83,.314,.099)*lit*(1.-hour.x)*(1.-hour.w);
     }
     gl_FragColor=vec4(cityLayerLight(light,dist),1.);
   }`}),n=new L(i,t);return n.name="Western divide · four mountain ranges",n.frustumCulled=!1,n.renderOrder=11998,n}const yn=[[0,en,nn,tn,2,85,0],[.052,[-323,193,1308],[-25,111,89],33.25,2,61,.036,.005],[.111,[-288,172,1164],[-28,101,55],34.8,1.7,42,.079,.009],[.168,[-239,151,1056],[-21,86,62],37.1,1.5,28,.09,.004],[.21,[-216,137,935],[-18,74,104],40.4,1.21,19,.096,-.003],[.256,[-152,106,803],[-23,63,151],46.8,1.05,15,.107,-.012],[.304,[-75,76,667],[-30,43,225],55,.89,11,.12,-.016],[.356,[-19,83,479],[-2,68,172],62,.62,6,.12,-.009],[.43,[-4,107,328],[1,56,135],64,.31,5.9,.1,-.021],[.51,[-8,69,223],[1,26,122],63,.24,5,.063,.017],[.59,[1,37,142],[1,25,45],61,.16,4.48,.053,.032],[.66,[5,25,86],[2,29,0],60,.16,6,.05,.008],[.73,[2,32,45],[0,42.65,0],58,.12,4,.052,-.014],[.79,[-.75,40.7,23],[0,43.5,-.6],54,.11,3,.048,-.009],[.86,[.19,43.4,8],[0,43.48,-2.25],51,.045,1.42,.041],[.9,[.085,43.55,3.6],[0,43.45,-3.25],50,.027,.74,.022],[.94,[0,43.55,1.4],[0,43.45,-4],51,.015,.41,.012,0,1400],[.96,[0,43.55,.58],[0,43.45,-4],52,.011,.29,.005,0,600],[.98,[0,43.55,.12],[0,43.45,-4],52,.01,.18,0,0,160],[1,[0,43.55,0],[0,43.45,-4],52,.01,.16,0,0,100]],Te=Ye(yn.map(([i,o,e,t,n,s,r,a=0,u=28700])=>({u:i,eye:o,aim:e,fov:t,near:n,far:u,roam:s,pupil:r,roll:a,exposure:1,bloom:.128}))),gn=`precision highp sampler3D;
uniform sampler3D winds;
uniform sampler3D solarVisibility;
uniform float quality;
uniform mat4 rayTransform;
varying vec2 uvFog;
const vec3 along=normalize(cross(citySun,vec3(0.,1.,0.)));
const vec3 across=cross(along,citySun);
float visibility(vec3 p){
  vec2 uv=(vec2(dot(p,along),dot(p,across))+vec2(1120.,400.))/vec2(2240.,1120.);
  float depth=.5+dot(p,citySun)/4096.;
  float sun=textureLod(solarVisibility,vec3(uv,depth),0.).r;
  float known=1.-smoothstep(.457,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
  // The higher cloud receives a large diffuse contribution. Reserve
  // the darker shafts for particles between buildings at street level.
  float diffuse=.16+.49*smoothstep(58.,348.,p.y);
  return mix(.93,sun+(1.-sun)*diffuse,known);
}
void main(){
  // Each tile records the integral to one logarithmic distance. Surfaces
  // interpolate neighbouring records at their own true distance.
  vec2 cell=floor(uvFog*4.);
  vec2 xy=fract(uvFog*4.)*2.-1.;
  float slice=cell.x+4.*cell.y;
  if(slice<.5){gl_FragColor=vec4(.0);return;}
  float farPoint=14.*(exp2(slice*.5)-1.);
  vec3 d=normalize((rayTransform*vec4(xy,1.,1.)).xyz);
  float toward=max(.0,dot(d,solarDisk));
  float phase=.169/pow(1.51-1.432*toward,1.31);
  float reach=d.y<-.0001?min(farPoint,max(.0,(cameraPosition.y+1.)/-d.y)):farPoint;
  float density=quality<1.5?.521:quality<2.5?.672:quality>3.5?1.37:1.;
  float count=ceil(density*(5.+slice*1.14));
  float stepLength=reach/count;
  vec3 accumulated=vec3(.0);
  float T=1.;
  vec3 drift=vec3(-4.18,.017,-1.29)*cityTime+cityCycle*vec3(39.,1.,-72.);
  vec3 dusk=vec3(1.,.254,.049);
  vec3 cover=vec3(.049,.064,.135);
  float exposure=.872+.211*cityCycle;
  for(int i=0;i<32;i++){
    if(float(i)>=count||T<.014)break;
    // Resolve nearby scattering first, even when integrating all the
    // way to the sky. A uniform 2.5 km march skips the first roofs.
    float u=(float(i)+.5)/count;
    float t=reach*u*(.247+.753*u);
    float dt=stepLength*(.247+1.506*u);
    vec3 p=cameraPosition+d*t;
    if(p.y>523.)continue;
    vec3 uv=(p+drift)*vec3(.00078,.00218,.000631);
    vec2 field=texture(winds,uv).rg;
    float h=p.y-302.-52.*(field.y-.5);
    float altitude=1.-smoothstep(29.,176.,abs(h));
    float wet=.0;
    if(altitude>.0){
      vec2 fine=texture(winds,uv*2.793+.039*field.r+vec3(.12,.47,.16)).rg;
      float f=.721*field.x+.231*field.y+.21*(fine.x-.39)+.124*(fine.y-.49);
      wet=smoothstep(.453,.739,f)*altitude;
    }
    float low=1.-smoothstep(19.,264.,p.y);
    float sun=visibility(p);
    float fog=.00046*wet;
    float street=(.000089+.000112*field.y)*low;
    float extinction=(fog+street*exposure)*dt*(1.-.724*hour.x);
    if(extinction<.00001)continue;
    float transmit=exp(-extinction);
    vec3 bank=mix(vec3(.097,.083,.159),vec3(.305,.121,.163),sun);
    bank+=sun*dusk*(.18+.424*phase);
    vec3 suspended=cover+sun*(vec3(.126,.062,.081)+dusk*(.127+.591*phase));
    vec3 source=mix(suspended,bank,fog/max(.000001,fog+street*exposure));
    vec3 noon=vec3(.228,.342,.467)+vec3(.511,.462,.373)*sun*(.479+phase*.31);
    vec3 neon=vec3(.023,.036,.078)+vec3(.096,.052,.145)*hour.z;
    source=mix(mix(source,noon,hour.x),neon,hour.y);
    accumulated+=T*(1.-transmit)*source;
    T*=transmit;
  }
  gl_FragColor=vec4(accumulated,1.-T);
}

`;async function xn(i){const o=await J(i.asset("city/evening.wnz"));if(!o.ok||!o.body)throw Error("No sunset field for the district");const e=o.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==6400*168*4)throw Error("Truncated sunset light field");const n=new fe(t,80,80,168);return n.minFilter=n.magFilter=U,n.name="Light between buildings · two bounces",n.needsUpdate=!0,n}async function bn(i){const o=await J(i.asset("city/garden.wnz"));if(!o.ok||!o.body)throw Error("No light field for the courtyards");const e=o.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==28672*48*4)throw Error("Truncated park lighting");const n=new fe(t,128,224,48);return n.minFilter=n.magFilter=U,n.name="City · light between the branches",n.needsUpdate=!0,n}async function wn(i){const o=await J(i.asset("city/air.wnz"));if(!o.ok||!o.body)throw Error("Could not read the city wind field");const e=o.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.byteLength!==2304*48*2)throw Error("Truncated city wind field");const n=new fe(t,48,48,48);return n.format=je,n.minFilter=n.magFilter=U,n.wrapS=n.wrapT=n.wrapR=We,n.needsUpdate=!0,n.name="City · condensation spectra",n}async function kn(i){const o=await J(i.asset("city/sunlight.wnz"));if(!o.ok||!o.body)throw Error("Missing aerial sunlight field");const e=o.body.pipeThrough(new DecompressionStream("gzip")),t=new Uint8Array(await new Response(e).arrayBuffer());if(t.length!==256*128*64)throw Error("Truncated aerial sunlight field");const n=new fe(t,256,128,64);return n.format=He,n.minFilter=n.magFilter=U,n.name="City · light through the mist",n.needsUpdate=!0,n}function zn(i,o,e,t,n){const s=i.renderer,r=new De,a=new ke(1,1,{type:s.extensions.has("EXT_color_buffer_float")?ze:ce,minFilter:U,magFilter:U,depthBuffer:!1,generateMipmaps:!1});a.texture.name="Avenue · integrated sunlight";const u={value:0},m={value:new xe},y={value:new xe},f={value:new K},c={value:i.quality},p={airStrength:u,airFrame:m,airBorder:y,airLayers:{value:a.texture}},l=new R({uniforms:{...e.uniforms,rayTransform:f,quality:c,solarVisibility:{value:t},winds:{value:n}},vertexShader:`
      varying vec2 uvFog;
      void main(){uvFog=.5+.5*position.xy;gl_Position=vec4(position.xy,.0,1.);}`,fragmentShader:ee+gn,depthTest:!1,depthWrite:!1}),d=new L(e.sky.geometry,l);d.frustumCulled=!1,r.add(d);const h=new L(d.geometry,l);h.name="Avenue · air preflight",h.visible=!1,o.add(h);function g(x){const k=x.quality,z=T(-.123,.089,x.u)*(1-T(.609,.767,x.u));if(u.value=z,u.value<=1e-4)return;c.value=k;const q=x.live?Math.min(.097,Math.sqrt((5e3+2200*k)/(x.width*x.height))):[.039,.05,.071,.116,.153,.198][k],S=Math.max(1,Math.ceil(x.width*q)),A=Math.max(1,Math.ceil(x.height*q));a.setSize(S*4,A*4),m.value.set(1/x.width,1/x.height),y.value.set(.5/S,.5/A),f.value.extractRotation(x.camera.matrixWorld).multiply(x.camera.projectionMatrixInverse);const M=s.getRenderTarget();try{s.setRenderTarget(a),s.render(r,x.camera)}finally{s.setRenderTarget(M)}}function b(){a.dispose(),r.clear()}return{uniforms:p,update:g,dispose:b}}function qn(i,o){const e=i.renderer,t=new ke(1,1,{type:e.extensions.has("EXT_color_buffer_float")?ze:ce,minFilter:U,magFilter:U,generateMipmaps:!1});t.texture.name="Glass · reverse view down the avenue";const n={value:null},s={value:0},r=new K,a=new Ne,u=.0455,m=new K().makeScale(1,1,-1);m.elements[14]=2*u;const y=new K().makeScale(-1,1,1),f=new Xe,c=new ie,p=new ie,l=new K,d={glassImage:n,glassWeight:s,glassVP:{value:l}};let h=0;function g(x){const k=x.camera;if(n.value=null,s.value=0,x.quality<2||x.u<.639||k.position.z<u+.024||(h=(1-T(29,65,k.position.z))*T(.081,.344,k.position.z),h*=1-T(.667,.701,x.u)+T(.763,.836,x.u),h<=(x.live?.001:1e-4)))return;r.multiplyMatrices(m,k.matrixWorld).multiply(y),r.decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld(),a.far=k.far,a.near=k.near;const z=a.projectionMatrix.copy(k.projectionMatrix),q=z.elements;q[8]=-q[8],l.multiplyMatrices(z,a.matrixWorldInverse),f.setComponents(0,0,1,-.084).applyMatrix4(a.matrixWorldInverse),c.set(f.normal.x,f.normal.y,f.normal.z,f.constant),p.set(Math.sign(c.x)||1,Math.sign(c.y)||1,1,1).applyMatrix4(a.projectionMatrixInverse.copy(z).invert());const S=c.dot(p);if(S<=1e-4)return;c.multiplyScalar(2/S),q[2]=c.x,q[6]=c.y,q[10]=c.z+1,q[14]=c.w,a.projectionMatrixInverse.copy(z).invert();const A=x.live?Math.min(.34,550/Math.max(x.width,x.height)):[0,0,.267,.394,.53,.644][x.quality];return t.setSize(Math.max(1,Math.round(x.width*A)),Math.max(1,Math.round(x.height*A))),a}function b(){const x=e.getRenderTarget();try{e.setRenderTarget(t),e.clear(),e.render(o,a)}finally{e.setRenderTarget(x)}n.value=t.texture,s.value=h}return{uniforms:d,prepare:g,render:b,dispose:()=>t.dispose()}}function Pe(i,o){const e=new H;e.setAttribute("position",new I([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);const t=new le(i,o);return e.setAttribute("origin",new W(t,3,0)),e.setAttribute("variety",new W(t,o-3,3)),e.instanceCount=i.length/o,e}const Sn=`
attribute vec3 origin,variety;
uniform float cityTime;
uniform float cityCycle;
uniform float steamFade;
varying vec2 uvw;
varying vec4 shade;
void main(){
  float t=fract(variety.x+cityTime*(.053+.054*variety.y));
  float age=t*(.84+.45*variety.y);
  float seed=variety.z*87.;
  float width=.84+(5.1+4.73*variety.y)*age;
  vec3 p=origin;
  p.y+=.46+age*(13.8+8.68*variety.z);
  p.x+=age*age*(12.+cityCycle*3.)+age*2.17*sin(6.*t+seed);
  p.z+=2.954*age*sin(1.41*age+seed);
  vec4 eye=viewMatrix*vec4(p,1.);
  eye.xy+=position.xy*width;
  float theta=t*1.47+seed;
  uvw=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*position.xy;
  float fade=smoothstep(0.,.13,t)*(1.-smoothstep(.39,1.,t))*smoothstep(2.,29.,-eye.z);
  fade*=1.-smoothstep(590.,1110.,-eye.z);
  shade=vec4(mix(vec3(.214,.176,.283),vec3(.86,.382,.177),variety.y),.119*fade*steamFade);
  gl_Position=projectionMatrix*eye;
}`,An=`
varying vec2 uvw;
varying vec4 shade;
void main(){
  vec2 p=uvw*2.86+cityTime*.173;
  float n=cityVNoise(p)*.514+cityVNoise(p*2.917)*.342+cityVNoise(p*7.22)*.144;
  float a=(1.-smoothstep(.031,.991,dot(uvw,uvw)))*smoothstep(.18,.823,n);
  gl_FragColor=vec4(mix(shade.rgb,vec3(.062,.092,.174),hour.y),a*shade.a);
}`,Tn=`
attribute vec3 origin;
attribute vec2 variety;
uniform float cityTime;
uniform float cityCycle;
uniform float density;
uniform float screen;
varying float alpha;
varying vec2 brush;
void main(){
  brush=position.xy;
  vec3 speed=vec3(.85+variety.y*.56,-7.9-4.2*variety.x,.56);
  vec3 cloud=vec3(58.,38.,61.);
  vec3 d=mod(origin*cloud+cityTime*speed-cameraPosition+.5*cloud,cloud)-.5*cloud;
  vec3 p=cameraPosition+d;
  vec4 view=viewMatrix*vec4(p,1.);
  vec3 velocity=mat3(viewMatrix)*speed;
  vec2 side=normalize(vec2(-velocity.y,velocity.x));
  view.xy+=position.y*velocity.xy*(.0053+.003*variety.x)+side*(position.x*max(.002,-view.z*.51/screen));
  float range=length(d);
  alpha=smoothstep(1.,5.1,range)*(1.-smoothstep(14.,28.,range))*density;
  alpha*=smoothstep(.04,1.04,p.z)*(.079+.114*variety.x);
  gl_Position=projectionMatrix*view;
}`,Pn=`
varying float alpha;
varying vec2 brush;
void main(){
  float density=(1.-smoothstep(.06,1.,abs(brush.x)))*(1.-smoothstep(.31,.99,abs(brush.y)));
  gl_FragColor=vec4(.629,.717,.783,alpha*density);
}`;function Mn(i,o,e){const t=qe(1035691950),n=[],s=(f,c,p)=>{for(let l=0;l<14;l++)n.push(f,c,p,l/14,t(),t())};for(let f=0;f<e.length;f+=3)s(e[f],e[f+1],e[f+2]);s(-28,94,211),s(38,20.4,116),s(15,110,-14),s(-28,100,491);const r={value:0},a=new L(Pe(new Float32Array(n),6),new R({vertexShader:Sn,fragmentShader:ee+An,uniforms:{...o.uniforms,steamFade:r},transparent:!0,depthWrite:!1})),u=Float32Array.from({length:16100*5},()=>t()),m={...o.uniforms,density:{value:1},screen:{value:720}},y=new L(Pe(u,5),new R({vertexShader:Tn,fragmentShader:Pn,uniforms:m,transparent:!0,depthWrite:!1,side:Y,forceSinglePass:!0}));return a.name="Stacks · condensing vapour",y.name="Leeward rain",y.frustumCulled=a.frustumCulled=!1,a.renderOrder=12,y.renderOrder=13,i.add(a,y),f=>{r.value=T(.003,.116,f.u)*(1-T(.782,.912,f.u)),a.visible=r.value>1e-4,y.geometry.instanceCount=[2500,6100,9e3,11400,14300,16100][f.quality];const c=T(.18,.33,f.u)*(1-T(.79,.918,f.u))*(.521+.383*o.uniforms.cityCycle.value);y.visible=c>.001,m.density.value=c,m.screen.value=f.height}}function Cn(i,o,e){const t=[],n=[],s=qe(53529);for(const{form:y,mesh:f}of o){if(y!==3)continue;const c=f.geometry,p=c.getAttribute("anchor"),l=c.getAttribute("extent"),d=c.getAttribute("style");for(let h=0;h<c.instanceCount;h++)if(!(d.getX(h)!==33||l.getX(h)<6||Math.abs(p.getX(h))>51||p.getZ(h)<57||p.getZ(h)>139))for(let g=0;g<13;g++){const b=g===12?223:105;for(let x=0;x<b;x++)t.push(p.getX(h),p.getY(h)+l.getY(h)*.5,p.getZ(h)),n.push(g,(x+s())/b,s(),s())}}if(!t.length)return;const r=new we;r.setAttribute("position",new I(t,3)),r.setAttribute("spray",new I(n,4)),r.computeBoundingSphere(),r.boundingSphere.radius+=4;const a={value:1080},u=new R({uniforms:{...e.uniforms,height:a},depthWrite:!1,transparent:!0,toneMapped:!1,vertexShader:`
      attribute vec4 spray;
      uniform float cityTime,cityCycle,height;
      varying vec4 colour;
      void main(){
        float a=(spray.x+.5)*.5235987756;
        bool centre=spray.x>11.5;
        vec2 dir=vec2(sin(a),cos(a));
        float seed=position.z*.149+cityCycle;
        float time=cityTime+seed;
        float span=centre?1.62:1.18;
        float t=fract(spray.y+time/span)*span;
        float pulse=sin((time-t)*1.73+.16*spray.x);
        float velocity=(centre?5.383:3.813)+.456*pulse+.129*(spray.w-.5);
        float h=(centre?.319:.061)+t*(velocity-4.905*t);
        vec3 p=position;
        float flutter=spray.z*6.2831853;
        if(!centre)p.xz+=dir*(1.822-t*(1.51+.094*pulse));
        p.y+=h;
        p.xz+=vec2(.094,.031)*t*t+vec2(cos(flutter),sin(flutter))*(.008+t*t*(.018+.155*spray.w));
        vec4 eye=modelViewMatrix*vec4(p,1.);
        float extent=height*projectionMatrix[1][1]*.5/max(1.,-eye.z);
        float size=(.024+spray.w*.023)*extent;
        gl_PointSize=clamp(size,1.,13.);
        float alpha=(1.-smoothstep(85.,220.,length(cameraPosition-p)))*smoothstep(.0,.061,h)*min(1.,size);
        float scatter=.54+.453*spray.w+.24*pulse;
        float sun=pow(max(0.,cos(a+flutter+time*6.)),10.);
        colour=vec4(vec3(.626,.732,.763)*scatter+vec3(1.89,1.22,.54)*sun,.71*alpha);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec4 colour;
      void main(){
        vec2 corner=gl_PointCoord*2.-1.;
        float fade=1.-smoothstep(.08,1.,dot(corner,corner));
        gl_FragColor=vec4(colour.rgb,colour.a*fade);
      }`}),m=new Qe(r,u);return m.renderOrder=9,m.name="Jets in the two central fountains",i.add(m),(y,f)=>{a.value=y,m.visible=f}}const Rn=`attribute vec4 strand;
uniform float lay;
varying vec3 pos,silkNormal,axis;
varying vec4 filament;
varying vec3 lightPhase;

// The rolling front of the weave travels from the far blocks towards
// the eye. The transverse threads pass under alternate longitudinal runs.
float transition(float z,float row){
  float seat=smoothstep(-.219,.053,lay-.017*abs(row)*.096+.022*(strand.z-.5));
  float landing=87.+seat*2950.+91.*sin(row*.631+strand.z);
  return max(z-landing,0.);
}
vec3 center(float lengthwise){
  float row=strand.x,phase=6.2831853*strand.y;
  float phase0=strand.z*16.36+row*.318;
  float i=lengthwise;
  #ifdef CROSS_PICK
    float z=row*94.+51.;
    float x=i;
    float knot=transition(z,row);
    float slack=smoothstep(0.,835.,knot);
    float interlace=sin(x*.0334212+row*3.141593);
    float lift=.148*(length(vec2(knot,327.))-327.);
    float y=2.16+.64*interlace+lift;
    y+=slack*(8.*interlace+22.*sin(x*.00384+phase0)+7.*cos(.011*x+row));
    z+=slack*(14.*sin(.004*x+phase0)+7.*cos(x*.0018+row));
    z+=sin(phase+slack*(.026*x+phase0))*(3.23+3.81*slack);
    y+=(1.02+slack*5.3)*cos(phase+.026*x*slack);
    return vec3(x,y,z);
  #else
    float z=i;
    float knot=transition(z,row);
    float slack=smoothstep(0.,744.,knot);
    // A catenary-like bend keeps the tangent below the sightline.
    // From the approaching eye each fibre points into its own avenue.
    float lift=.148*(length(vec2(knot,327.))-327.);
    float approach=smoothstep(511.,2420.,z)*slack;
    float twirl=.0083*z+phase0+.148*sin(.008*z+row);
    float interlace=sin((z-51.)*.0334212+row*3.141593+1.571);
    float y=2.17+lift+.66*interlace;
    float x=94.*row*(1.-.395*approach);
    x+=slack*(48.*sin(.00291*z+.049*row)+16.*sin(.00284*z+phase0)+4.*sin(.006*z+row));
    y+=slack*(34.*sin(.0031*z+.31*row)+14.*sin(.00471*z+phase0)+3.6*cos(.0071*z+phase0));
    float thread=phase+slack*twirl;
    float fray=smoothstep(.627,.972,strand.w);
    float wind=sin(z*.00295+phase*3.);
    float size=3.81+slack*(4.94+1.43*wind+fray*(8.93+5.61*sin(phase0+z*.006)));
    x+=size*sin(thread);
    y+=(size-2.64)*cos(thread);
    return vec3(x,y,z);
  #endif
}

void main(){
  #ifdef CROSS_PICK
    float a=position.y*4520.;
    float road=strand.x*94.+51.;
  #else
    float a=position.y*5080.+606.;
    float road=a;
  #endif
  float t=transition(road,strand.x);
  vec3 c=center(a);
  axis=normalize(center(a+5.)-center(a-5.));
  #ifdef CROSS_PICK
    vec3 side=normalize(cross(axis,vec3(0.,0.,1.)));
    float birth=smoothstep(-.249,-.147,lay-.041*abs(a)/2260.+.015*strand.z);
    float gauge=.447+smoothstep(0.,471.,t)*1.171;
  #else
    vec3 side=normalize(cross(axis,vec3(1.,0.,0.)));
    float birth=smoothstep(-.344,-.252,lay-.016*strand.w);
    float gauge=.631+smoothstep(0.,566.,t)*(2.82-1.347*strand.w);
  #endif
  vec3 B=cross(side,axis);
  silkNormal=position.x*side+position.z*B;
  float away=smoothstep(-.106,.052,lay-.041*strand.z+.04*sin(strand.x*.82));
  float turn=smoothstep(.0,279.,t);
  float radius=gauge*birth*(1.-.156*strand.w);
  pos=c+radius*silkNormal;
  pos.y=mix(.719+(pos.y-2.)*.413,pos.y,turn)-away*(3.6+.074*max(road-2710.,0.));
  float sun=dot(silkNormal,normalize(vec3(-.59,.68,-.42)));
  filament=vec4(uv.x,a,strand.y,strand.w);
  float amber=fract(strand.z*3.5+.061*strand.w);
  lightPhase=vec3(amber,sun,t);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}

`,Fn=`varying vec3 pos,silkNormal,axis;
varying vec4 filament;
varying vec3 lightPhase;
uniform float lay,threadTimes[6];
uniform int threadCount;
void main(){
  vec3 V=normalize(cameraPosition-pos);
  vec3 N=normalize(silkNormal),T=normalize(axis);
  vec3 L=normalize(vec3(-.49,.61,-.532));
  vec3 H=normalize(L+V);
  float angle=filament.x*11.+filament.y*.0081+.17*sin(.046*filament.y);
  float resolve=1.-smoothstep(.16,.65,fwidth(angle));
  float crest=sin(6.283*angle)*resolve;
  float side=cos(6.283*angle)*resolve;
  N=normalize(N+cross(N,T)*.38*crest);
  float rim=pow(max(0.,1.-abs(dot(N,V))),2.17);
  float hot=pow(max(0.,dot(N,H)),31.);
  float flash=pow(max(0.,1.-abs(dot(T,H))),10.);
  float glint=hot*1.74+.13*flash;
  float sun=max(0.,dot(N,L));
  vec3 rose=vec3(.524,.137,.028);
  vec3 silver=vec3(.074,.181,.354);
  float amber=smoothstep(.213,.659,lightPhase.x);
  vec3 yarn=mix(silver,rose,amber);
  vec3 glaze=mix(vec3(.388,.648,1.067),vec3(1.305,.598,.221),amber);
  vec3 light=yarn*(.096+.81*sun+.11*lightPhase.y+.21*rim);
  light+=glaze*(.863*glint+.082*rim+.306*pow(rim,4.));
  light*=.78+.283*filament.w+.16*side;
  // A last glint where the ply touches the road. This travels with
  // the same curve as the geometry, including each lateral avenue.
  float x=(lightPhase.z-236.)/146.;
  float lightRun=.32*pow(.5+.5*cos(filament.y*.0187+17.*filament.z),9.);
  light+=glaze*exp(-x*x)*(.61+lightRun);
  float burn=pow(max(0.,dot(N,normalize(V+normalize(vec3(.064,.19,-1.))))),76.);
  light+=vec3(2.412,1.321,.636)*burn*(.27+filament.w);
  // The far plies rest between tire tracks and separate into narrower
  // dashes of reflected brake light and headlamp along the real streets.
  float pathNoise=cityVNoise(pos.xz*.08);
  float farSide=1.-smoothstep(5.,79.,pos.y);
  float evening=cityVNoise(pos.xz*.0017+filament.ww);
  vec3 streetLight=mix(vec3(.022,.042,.064),vec3(.612,.141,.037),.198+.707*amber);
  float line=pow(smoothstep(.37,.73,pathNoise),3.);
  float afterglow=1.-smoothstep(-.14,-.017,lay);
  float high=.017+(.294+1.94*line)*smoothstep(.114,.664,evening)+afterglow*(.183+line);
  light=mix(light,streetLight*high+light*.17,farSide);
  light*=.72+.28*pathNoise;
  float gleam=0.;
  for(int i=0;i<threadCount;i++){
    float pulse=(threadTimes[i]*3363.-3198.+pos.z)*.0047;
    gleam+=exp(-pulse*pulse);
  }
  light+=glaze*min(4.2,2.6*gleam);
  gl_FragColor=vec4(cityAir(light,pos),1.);
}

`;function jn(i,o,e,t){const n=new Le,s=qe(7348381),r=o<2;for(const a of[!1,!0]){const y=on(a||r?5:8,a?r?114:184:r?181:331),f=[],c=a?r?2:3:r?4:7;for(let l=a?-24:-22;l<=(a?23:22);l++){const d=s(),h=Math.abs(l)<=9||a?c:3;for(let g=0;g<h;g++)f.push(l,(g+.036*s())/h,d,s())}y.instanceCount=f.length/4,y.setAttribute("strand",new X(new Float32Array(f),4));const p=new L(y,new R({uniforms:t,defines:a?{CROSS_PICK:1}:{},vertexShader:Rn,fragmentShader:e+Fn,side:Y}));p.name=a?"Cross streets":"Warp to avenue",p.frustumCulled=!1,n.add(p)}return i.add(n),a=>{n.visible=a>-.344&&a<.156,n.children[1].visible=a>-.264}}const $=`attribute vec4 edge;
attribute vec2 part;
attribute vec3 anchor,extent;
attribute vec2 angles;
attribute vec4 style;
uniform float cityTime,lay;
varying float completion;
uniform float cityCycle;
varying vec3 pWorld;
flat varying vec3 nWorld;
varying vec4 coord;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec3 localPoint;
flat varying vec3 structureSize;

mat3 localFrame(vec2 a){
  vec2 c=cos(a),s=sin(a);
  return mat3(c.x*c.y,s.y,-s.x*c.y,
             -c.x*s.y,c.y,s.x*s.y,
              s.x,0.,c.x);
}
void main(){
  mat3 basis=localFrame(angles);
  vec3 o=anchor;
  vec3 p=position*extent;
  if(style.x==15.){
    float sway=.032*sin(cityTime*1.7+style.z*.38+anchor.x*.18+anchor.z*.11);
    #ifdef GARDEN
      float crown=smoothstep(-.442,.529,position.y);
      p.x+=extent.y*crown*sway*.427;
      float flutter=.023*sin(4.32*cityTime+anchor.z*.43+style.z+part.x*7.184);
      float load=step(1.5,part.y)*edge.y*flutter*min(1.,extent.y*.32);
      p+=vec3(load*.863,load*.231,load*.521);
    #else
      p.x+=extent.y*max(position.y+.12,0.)*sway;
    #endif
  }
  #ifdef GARDEN
    if(style.x==55.){
      float gust=.5+.5*sin(.377*o.z+o.x*.479+cityTime*.917);
      p.x+=smoothstep(-.43,.45,position.y)*(.019+.037*gust)*sin(cityTime*3.03+o.x+o.z*.31);
    }
  #endif
  if(style.x==57.){
    float swing=sin(1.782*cityTime+o.x*.43+o.z*.712+style.z*.033);
    float tip=mix(smoothstep(-.497,.442,position.y),1.-smoothstep(-.497,.391,position.y),style.w);
    p+=vec3(.024,.004,.013)*extent.y*tip*swing;
  }
  pWorld=o+basis*p;
  completion=1.;
  if(lay<.129&&pWorld.y>.423){
    // One physical block at a time. Derive the wave from world position,
    // so the same roofline is used by adjacent pieces and their reflections.
    float distanceToWarp=length((pWorld.xz-vec2(0.,262.))*vec2(.716,.524));
    float tier=.000027*distanceToWarp+.012*cos(.006*pWorld.z)+.013*sin(pWorld.x*.009);
    float rising=smoothstep(-.289,-.056,lay-tier);
    float nearby=1.-smoothstep(255.,697.,distanceToWarp);
    completion=mix(1.,rising,nearby);
    pWorld.y=.423+(pWorld.y-.423)*(.14+.86*completion);
  }
  nWorld=normalize(basis*(normal/extent));
  coord=vec4(edge.xy,length(edge.zw*extent.xz),extent.y);
  paint=style;
  surface=part;
  localPoint=position;
  structureSize=extent;
  gl_Position=projectionMatrix*viewMatrix*vec4(pWorld,1.);
}
`,Wn=`uniform vec3 tints[32];
varying vec3 pWorld;
flat varying vec3 nWorld;
varying vec4 coord;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec3 localPoint;
void main(){
  vec3 n=normalize(gl_FrontFacing?nWorld:-nWorld);
  vec3 p=pWorld-vec3(23.79,19.763,109.38);
  vec3 v=normalize(cameraPosition-pWorld);
  vec3 dye=tints[int(paint.y+.5)];
  float seed=paint.z;
  float change=cityRand2(vec2(surface.x,seed));
  float rim=1.-abs(dot(n,v));
  float skin=clamp(.59+.41*n.y,.1,1.);
  vec3 roof=vec3(.127,.175,.23)*(.426+.574*skin);
  vec3 light=roof;
  vec3 gleam=vec3(0.);
  // The two festoons meet over the back corner of the kitchen. Each
  // nearest point gives a diffuse wash and a small edge glint.
  for(int j=0;j<2;j++){
    float a=j==0?clamp(p.x/3.552,-.84,.84):clamp(p.z/3.884,-.84,.84);
    vec3 source=j==0?vec3(3.552*a,2.78+.533*a*a,-3.884):vec3(3.552,3.163+.148*a*a,3.884*a);
    vec3 d=source-p;
    float r2=.313+dot(d,d);
    vec3 beam=d*inversesqrt(r2);
    vec3 flux=vec3(1.82,.972,.344)/(r2+.37);
    light+=flux*(.221+.434*max(.0,dot(n,beam))+.333*abs(dot(n,beam)));
    gleam+=flux*pow(clamp(dot(normalize(v+beam),n),0.,1.),19.)*.149;
  }
  if(paint.x==58.){
    vec3 q=localPoint;
    float weave=.91+.171*cityVNoise(q.xz*213.+q.y*171.);
    vec3 cloth=dye*(.87+.21*cityRand2(paint.yz))*weave;
    if(surface.y==1.)cloth=mix(cloth,vec3(.68,.46,.213),.36);
    if(paint.w==1.){
      float warp=.5+.5*sin((q.z*.92+q.x*.574)*53.);
      cloth+=vec3(.074,.056,.036)*smoothstep(.66,.99,warp);
    }
    float occlusion=.331+.669*smoothstep(.479,.842,p.y);
    vec3 c=(cloth*light+pow(rim,4.)*roof*.39+gleam*.21)*occlusion;
    gl_FragColor=vec4(cityAir(mix(c,exterior(c),hour.w),pWorld),1.);
  } else {
    float bloom=.583+.417*smoothstep(.057,.611,p.y);
    vec3 green=mix(vec3(.024,.087,.014),vec3(.19,.338,.042),change*change);
    green*=.734+.447*cityRand2(paint.zy);
    if(surface.y==0.)green=vec3(.079,.051,.018);
    if(surface.y==2.)green=dye*(.792+.427*change);
    if(surface.y==3.)green=vec3(.952,.451,.035);
    float base=smoothstep(-.49,.314,localPoint.y);
    vec3 c=green*light*(.539+.735*base)*bloom+gleam*(.44+.38*base);
    c+=roof*pow(rim,3.)*.147*base;
    gl_FragColor=vec4(cityAir(mix(c,exterior(c),hour.w),pWorld),1.);
  }
}
`,Dn=`// A thin wall with Fresnel reflection from the terrace lights. For these
// distant glasses we let the background show through directly. The liquid
// and the lit interior of the base remain separate from the moving rim.
uniform vec3 tints[32];
varying vec3 pWorld;
flat varying vec3 nWorld;
varying vec4 coord;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec3 localPoint;
void main(){
   vec3 p=pWorld-vec3(23.79,19.763,109.38);
   vec3 v=normalize(cameraPosition-pWorld);
   vec3 n=gl_FrontFacing?nWorld:-nWorld;
   float g=clamp(abs(dot(n,v)),.0,1.);
   float f=.047+.953*pow(1.-g,4.91);
   vec3 r=reflect(-v,n);
   vec3 c=mix(vec3(.762,.471,.202),vec3(.232,.382,.492),smoothstep(-.021,.191,r.y));
   vec3 key=normalize(vec3(.0,1.234,.0)-p);
   float bulb=pow(max(.0,dot(r,key)),34.);
   vec3 reflection=vec3(3.62,2.07,.91)*bulb;
   for(int j=0;j<2;j++){
      vec3 source=j==0?vec3(clamp(p.x+3.61*r.x,-3.1,3.12),2.962,-3.884):vec3(3.552,3.17,clamp(p.z+3.6*r.z,-3.46,3.48));
      vec3 light=normalize(source-p);
      float bright=pow(max(.0,dot(r,light)),51.);
      reflection+=vec3(6.131,4.981,3.338)*bright;
   }
   reflection*=mix(.107,.781,smoothstep(-.46,-.28,localPoint.y));
   c=mix(c,vec3(.047,.076,.131),.364+.334*f);
   float alpha=clamp(f*.84+surface.y*.241+.082+reflection.r*.167,.081,.863);
   if(paint.x==62.){
     vec3 drink=paint.y==9.?vec3(.122,.013,.015):vec3(.527,.201,.036);
     c=drink*(.35+.99*g+.431*n.y)+.16*c*f;
     reflection*=.093;
     alpha=.874;
   }
   gl_FragColor=vec4(cityAir(c+reflection,pWorld),alpha);
}
`,Nn=`uniform sampler2D topo,bitumen;
uniform sampler2D roofLight,parkMap;
uniform sampler2D glassImage;
uniform mat4 glassVP;
uniform float glassWeight,windowRadius[6];
uniform vec4 windowSignal[6];
uniform int windowCount;
uniform sampler2D sunAtlas;
uniform sampler2D innerAtlas;
uniform vec3 tints[32];
uniform float quality;
varying float completion;
varying vec3 pWorld;
flat varying vec3 nWorld;
varying vec4 coord;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec3 localPoint;
flat varying vec3 structureSize;

float sat(float x){return clamp(x,0.,1.);}
float power5(float x){float a=x*x;return a*a*x;}
float rnd(vec2 p){return cityRand2(p);}
float hgt(sampler2D map,vec2 uv){
  return dot(texture2D(map,uv).xy,vec2(255.,65280.));
}
float skyline(vec2 p){
  return hgt(topo,(p+vec2(1152.,1584.))/vec2(2304.,2688.))/64.;
}
// Filter visibility, not blocker distance. Averaging packed depths across
// two roofs first puts a false wall in the gap. Correct each tap to the
// receiving plane so a shallow evening sun still grazes flat roofs.
float shadowCoverage(sampler2D map,vec2 uv,float z,float softness,vec2 gradient,bool day){
  ivec2 size=textureSize(map,0);
  vec2 cell=uv*vec2(size);
  ivec2 centre=ivec2(floor(cell));
  vec2 f=fract(cell)-.5;
  vec2 a=.5*(.5-f)*(.5-f),b=.75-f*f,c=.5*(.5+f)*(.5+f);
  vec3 wx=vec3(a.x,b.x,c.x),wy=vec3(a.y,b.y,c.y);
  vec2 dz=gradient/vec2(size);
  float light=0.;
  for(int y=0;y<3;y++)for(int x=0;x<3;x++){
    ivec2 delta=ivec2(x-1,y-1);
    ivec2 tap=clamp(centre+delta,ivec2(0),size-1);
    vec4 depths=texelFetch(map,tap,0);
    float blocker=dot(day?depths.ba:depths.rg,vec2(255.,65280.));
    float receiver=z+dot(vec2(delta)-f,dz);
    light+=wx[x]*wy[y]*smoothstep(-softness,softness,receiver-blocker);
  }
  return light;
}
float lateSun(vec3 p,vec3 n){
  vec3 side=normalize(cross(citySun,vec3(0.,1.,0.)));
  vec3 up=cross(side,citySun);
  vec2 atlas=vec2(dot(p,side),dot(p,up));
  float z=dot(p,citySun);
  vec2 uv=(atlas+vec2(1120.,400.))/vec2(2240.,1120.);
  vec2 detail=(atlas+vec2(130.,6.))/260.;
  float fade=smoothstep(.435,.494,max(abs(detail.x-.5),abs(detail.y-.5)));
  vec2 slope=-vec2(dot(n,side),dot(n,up))/max(.072,dot(n,citySun));
  float nearSun=1.;
  if(fade<1.){
    nearSun=shadowCoverage(innerAtlas,detail,(z+256.)*80.+8.,7.,slope*260.*80.,false);
  }
  if(fade==0.)return nearSun;
  float farSun=shadowCoverage(sunAtlas,uv,(z+2048.)*16.+6.,5.,slope*vec2(2240.,1120.)*16.,false);
  float boundary=smoothstep(.459,.495,max(abs(uv.x-.5),abs(uv.y-.5)));
  return mix(nearSun,mix(farSun,.89,boundary),fade);
}
float sunlit(vec3 p,vec3 n){
  float morning=smoothstep(.045,.94,hour.x);
  if(morning==0.)return lateSun(p,n);
  vec3 side=normalize(cross(daySun,vec3(0.,1.,0.)));
  vec3 up=cross(side,daySun);
  vec2 uv=(vec2(dot(p,side),dot(p,up))+vec2(1120.,400.))/vec2(2240.,1120.);
  vec2 slope=-vec2(dot(n,side),dot(n,up))/max(.072,dot(n,daySun));
  float depth=(dot(p,daySun)+2048.)*16.+5.1;
  float high=shadowCoverage(sunAtlas,uv,depth,5.,slope*vec2(2240.,1120.)*16.,true);
  float boundary=smoothstep(.452,.492,max(abs(uv.x-.5),abs(uv.y-.5)));
  high=mix(high,.75,boundary);
  if(morning==1.)return high;
  return mix(lateSun(p,n),high,morning);
}
// A horizontal street has no preferred side. Sample both kerbs and the
// two approaches to the junction in metres, independent of face angle.
// Use base-level samples so a fragment on a tile edge reads the same sky.
float streetSky(vec3 p,float distance){
  vec2 uv=(p.xz+vec2(1152.,1584.))/vec2(2304.,2688.);
  vec2 k=vec2(.004775,.004092);
  vec2 decode=vec2(255.,65280.)/64.;
  vec4 h=vec4(dot(textureLod(topo,uv+k,0.).rg,decode),dot(textureLod(topo,uv-k,0.).rg,decode),
              dot(textureLod(topo,uv+vec2(k.x,-k.y),0.).rg,decode),
              dot(textureLod(topo,uv+vec2(-k.x,k.y),0.).rg,decode));
  vec4 cover=max(vec4(.0),h-p.y);
  float sky=1.-dot(cover/(cover+13.2),vec4(.151));
  return mix(sky,.719,smoothstep(623.,1493.,distance));
}
float masonryAO(vec3 p,vec3 n,float distance){
  vec2 dir=n.xz;
  float h0=skyline(p.xz+dir*3.7);
  vec2 d=normalize(dir+vec2(.00001,.00003));
  vec2 q=vec2(-d.y,d.x);
  float h1=skyline(p.xz+d*13.+q*9.);
  float h2=skyline(p.xz+d*22.-q*16.);
  float a=sat((h0-p.y)/4.);
  float b=sat((h1-p.y)/26.);
  float c=sat((h2-p.y)/33.);
  float detail=1.-.348*a-.223*b-.23*c;
  return mix(detail,.69+.255*sat(p.y/195.),smoothstep(460.,1390.,distance));
}
float seams(float uv,float width,float aa){
  float d=abs(fract(uv)-.5);
  float a=max(aa,.000013)*.5;
  float k=smoothstep(.5-width-a,.5-width+a,d);
  return mix(k,width*2.,smoothstep(.23,.92,aa));
}
float box2(vec2 uv,vec2 scale,float blur){
  vec2 b=abs(uv)-scale;
  return 1.-smoothstep(-blur,blur,max(b.x,b.y));
}
/* BLOCKS */
vec3 wetSky(vec3 p,vec3 n,vec3 ray,float rough,float distance){
  vec3 r=reflect(-ray,n);
  float lobe=max(0.,dot(r,solarDisk));
  float side=smoothstep(-.19,.08,r.y);
  vec3 light=mix(vec3(.03,.04,.086),cityMist(r),side);
  light+=cityKey()*pow(lobe,mix(126.,12.,rough))*.345;
  float openness=smoothstep(-.2,.85,r.y+p.y*.0017);
  light*=mix(.49,1.,openness);
  if(distance>780.||quality<.5)return light;
  float t=6.;
  float visibility=1.;vec3 reflected=vec3(0.);
  for(int j=0;j<8;j++){
    vec3 q=p+n*1.6+r*t;
    float h=skyline(q.xz);
    float hit=smoothstep(-1.2-t*.028,1.4+t*.031,h-q.y);
    if(hit>.001){
      float tint=.5+.5*sin(h*.08+q.y*.02);
      vec3 base=mix(vec3(.014,.024,.046),vec3(.082,.084,.128),tint);
      vec2 window=vec2((q.x+q.z)*.297,q.y*.262);
      float cell=rnd(floor(window));
      float fire=smoothstep(.72,.82,cell)*(1.-seams(window.y,.143,t*.004));
      vec3 neon=frontage(fract(.079*h));
      base=exterior(base)+mix(vec3(1.31,.479,.113),neon*2.14,.67*hour.z)*
        fire*(1.-rough)*(.88-.77*hour.x)*(1.-hour.w);
      base=mix(base,light,sat(t*.0021));
      reflected+=base*visibility*hit;
      visibility*=1.-hit;
      if(visibility<.05)break;
    }
    t*=1.725;
  }
  vec3 result=reflected+visibility*light;
  return mix(result,light,smoothstep(490.,780.,distance));
}
vec3 lampColor(float seed){
  return mix(vec3(1.,.368,.087),vec3(.601,.743,.97),smoothstep(.67,.91,seed));
}
// A finite room, viewed obliquely through the curtain wall. The ray first
// hits a side wall, ceiling, floor or back wall. Furnishings, pendant lights
// and the blind live at different depths to preserve parallax.
vec3 interior(vec2 cell,vec2 size,vec3 ray,vec3 n,float occupied,float tint,float seed,float distance){
  vec2 uv=fract(cell)-.5;
  vec2 screen=uv*size;
  vec2 slope=-vec2(dot(ray,vec3(n.z,0.,-n.x)),ray.y)/max(.048,dot(n,ray));
  vec2 reach=(sign(slope)*size*.5-screen)/(slope+vec2(.00001));
  float far=1.87+tint*2.36;
  float depth=max(.0,min(min(reach.x,reach.y),far));
  vec2 wall=(screen+slope*depth)/size;
  float room=fract(seed*43.722+tint*5.1);
  float side=seed<.48?-1.:1.;
  float glow=.24+.14*tint;
  float cord=fract(room*13.476);
  float shine=0.;
  float blur=clamp(distance*.00041,.003,.046);
  if(depth==far){
    glow=.647-.311*length(wall)+.05*sin(wall.x*8.+seed);
    vec2 art=wall-vec2(.32-seed*.48,.106);
    if(room>.47)glow*=1.-.66*box2(art,vec2(.082+.096*tint,.096),blur);
    if(room<.69){
      float library=box2(wall-vec2(-.29*side,-.084),vec2(.164,.317),blur);
      float books=seams(wall.x*29.,.084,blur*20.)+seams(wall.y*7.,.12,blur*7.);
      glow*=1.-min(.861,.43+.221*books)*library;
    }
    glow*=1.-.511*box2(wall-vec2(-.053,-.362),vec2(.45,.132),blur);
  }else if(reach.y<reach.x){
    if(wall.y>.02){
      glow=.306;
      if(room<.35){
        float rows=seams(depth*.371,.032,.017+distance*.0003);
        shine+=rows*1.9*box2(wall.x*vec2(1.,0.),vec2(.36,.6),.03);
      }else glow+=.40*exp(-14.*dot(wall-vec2(.02,.47),wall-vec2(.02,.47)));
    }else glow=.093+seed*.119;
  }else{
    glow=.221+seed*.157+.028*sin(depth*7.75);
    if(seed<.58)glow*=1.-.71*box2(vec2(depth/far,wall.y)-vec2(.54,.069),vec2(.26,.127),blur);
  }
  float shade=0.;
  float nearDepth=.57+seed*.65;
  vec2 near=uv+slope*nearDepth/size;
  near.x=near.x*side+.087-.19*cord;
  if(room<.284){
    // Desk, task screen and a seated silhouette.
    shade=box2(near-vec2(.052,-.251),vec2(.305,.019),blur);
    shade+=box2(near-vec2(-.083,-.149),vec2(.099,.067),blur);
    shade+=box2(near-vec2(-.082,-.222),vec2(.014,.031),blur);
    shade+=box2(near-vec2(.24,-.368),vec2(.023,.129),blur);
    float person=fract(tint*9.865);
    if(person>.43){
      vec2 head=near-vec2(.146+.014*sin(cityTime*.483+seed*5.),-.045);
      shade+=1.-smoothstep(.041-blur,.041+blur,length(head*vec2(1.35,1.)));
      shade+=box2(near-vec2(.17,-.171),vec2(.071,.089),blur*2.);
    }
  }else if(room<.568){
    // Low sofa and a floor lamp.
    shade=box2(near-vec2(-.107,-.319),vec2(.243,.088),blur);
    shade+=box2(near-vec2(.124,-.369),vec2(.046,.074),blur);
    shade+=box2(near-vec2(.239,-.134),vec2(.006,.307),blur);
    float lamp=box2(near-vec2(.24,.133),vec2(.039,.062),blur);
    shine+=lamp*1.641+.64*exp(-length(near-vec2(.24,.133))*12.);
  }else if(room<.792){
    // Sill, ceramics and a tall plant.
    shade=box2(near-vec2(.31,-.292),vec2(.212,.019),blur);
    shade+=box2(near-vec2(.243,-.22),vec2(.047,.063),blur);
    vec2 leaf=near-vec2(.247,-.13);
    float canopy=length(leaf*vec2(1.45,.751));
    shade+=smoothstep(.016,.048,cityVNoise(leaf*53.)*.163-canopy+.024);
  }else{
    shade=.718*box2(near-vec2(.086,-.328),vec2(.39,.136),blur);
  }
  shade*=smoothstep(nearDepth-.08,nearDepth+.09,depth);
  if(room>.812&&distance<131.){
    // Behind a few office panes, a person crosses the lit corridor.
    // Travel and the alternating legs share one stride clock.
    vec2 x=(uv+slope*1.41/size)*size;
    float along=fract(.087*cityTime+seed*28.718);
    float walking=(along-.5)*(size.x+1.43);
    float stride=walking*6.91;
    x.x-=walking*side;
    x.y+=size.y*.5-.051*abs(cos(stride));
    float aa=blur*size.y;
    float head=1.-smoothstep(.097-aa,.121+aa,length((x-vec2(.027,1.581))*vec2(1.124,.937)));
    float torso=box2(x-vec2(-.019,1.127),vec2(.166,.341),aa);
    float foot=abs(.802-x.y)*.397*sin(stride);
    float legs=box2(vec2(abs(x.x)-abs(foot),x.y-.437),vec2(.078,.412),aa);
    float visible=smoothstep(1.26,1.49,depth)*(1.-smoothstep(91.,131.,distance));
    shade+=max(head,max(torso,legs))*visible;
  }
  if(room>.39&&room<.87&&depth>1.26+seed*.49){
    vec2 pendant=uv+slope*(1.26+seed*.49)/size;
    pendant.x-=.227-cord*.4;
    pendant.y-=.071+tint*.195;
    float bulb=length(pendant*vec2(1.17,1.));
    shine+=3.14*(1.-smoothstep(.03-blur,.035+blur,bulb))+.411*exp(-11.*bulb);
    shade+=box2(pendant-vec2(0.,.308),vec2(.003,.281),blur*.471);
  }
  glow*=mix(1.,.111,sat(shade));
  glow+=shine;
  vec2 curtainUV=uv+slope*.192/size;
  float curtain=smoothstep(.487-.315*seed,.499-.315*seed,abs(curtainUV.x));
  float pleats=.73+.24*sin(curtainUV.x*107.)+.12*sin(curtainUV.x*56.);
  glow=mix(glow,.318*pleats,curtain);
  float slats=smoothstep(.505-.627*max(0.,cord-.25),.52-.627*max(0.,cord-.25),curtainUV.y);
  glow=mix(glow,.128+.135*seams(curtainUV.y*34.,.076,blur*28.),slats);
  return lampColor(tint)*glow*(.012+occupied*1.032);
}

vec3 avenueGlass(vec3 p,vec3 r,float seed,float scale) {
  // Analytical local reflection probe for the pair of opposite street walls.
  // The avenue is open along Z, so a vertical reflected ray sees the loft sky.
  float side=sign(r.x);
  float reach=(side*20.811-p.x)/(r.x+sign(r.x)*.00001);
  float t=max(1.,min(420.,reach));
  vec3 q=p+r*t;
  float tower=floor((q.z-51.)/47.);
  float h=31.+cityRand2(vec2(tower,side))*161.;
  if(q.z<149.)h=side<0.?9.:18.61;
  float wall=(1.-smoothstep(h-3.,h+3.,q.y))*(1.-smoothstep(250.,420.,t));
  vec2 uv=vec2(q.z*.272,q.y*.249);
  float lit=cityRand2(floor(uv*.71));
  float line=seams(uv.y,.106,.079+t*.0013);
  float pane=smoothstep(.609,.765,lit)*max(0.,(.86-line));
  vec3 color=mix(vec3(.017,.031,.049),vec3(.049,.078,.095),lit);
  color=exterior(color)+vec3(.361,.212,.092)*pane*(1.-hour.w);
  float bright=pow(max(0.,dot(r,solarDisk)),11.);
  vec3 ambient=cityMist(r)*(.624+.281*max(.0,r.y))+vec3(.184,.126,.082)*bright*(1.-hour.y);
  float ground=1.-smoothstep(-.21,.061,r.y);
  vec3 skyline=mix(ambient,color,wall);
  return mix(skyline,exterior(vec3(.028,.037,.041)),ground);
}
// Isolated beads and the thinner film left as a drop runs down a pane.
// Each streak belongs to one patch of glass, independent of camera motion.
vec3 windowRain(vec2 point,float seed,float range){
  vec2 uv=point*vec2(12.3,2.69)+vec2(seed*23.17,seed*93.1);
  vec2 id=floor(uv);
  float birth=rnd(id);
  float speed=rnd(id+.391);
  float t=fract(cityTime*(.053+.081*speed)+birth*14.269);
  float x=(birth-.5)*.79;
  float weight=smoothstep(.0,.21,t)*(1.-smoothstep(.79,1.,t));
  float move=smoothstep(.533,.982,birth);
  float y=mix(.613*speed+.146,.821-.731*smoothstep(.19,.77,t),move);
  vec2 f=fract(uv)-vec2(.5+x,y);
  f.x+=.032*sin(17.*f.y+speed);
  vec2 q=f*vec2(1.,3.74);
  float aa=clamp(range*.006,.015,.097);
  float radius=.041+.054*speed;
  float bead=1.-smoothstep(radius-aa,radius+aa,length(q));
  float trail=(1.-smoothstep(.0,.018+aa,abs(f.x)))*smoothstep(.0,.07,f.y);
  trail*=1.-smoothstep(.071,.287,.824-y<f.y?1.:f.y);
  float wet=weight*(.77+.33*cityCycle)*(1.-smoothstep(11.,31.,range));
  return vec3(q*bead*wet,wet*(.378*bead+.146*trail*move));
}
/* OFFICE */
/* FRONTAGE */
vec3 glazing(vec3 p,vec3 n,vec3 view,vec2 faceUV,vec2 dx,float distance,
             int kind,vec3 body,vec3 base,float seed,float access){
  float height=max(1.,paint.w);
  float pitch=kind==2?3.68:(kind==40?1.52:(kind==30?3.85:2.24));
  bool historic=kind>=63;
  if(historic)pitch=kind==63?3.16:kind==65?2.214:kind==74?4.01:3.27;
  float bays=max(1.,floor(coord.z/pitch+.5));
  if(kind==45){height=1.;bays=1.;}
  if(kind==28){height=max(1.,floor(coord.w*.15));bays=max(1.,floor(coord.z*.19));}
  vec2 dims=vec2(bays,height);
  vec2 cells=faceUV*dims, aa=dx*dims;
  vec2 id=floor(cells);
  // A conference room spans several panes with a continuous floor and
  // one set of furnishings. Structural mullions still follow the facade.
  float module=kind==1||kind==40?2.+floor(2.97*seed):kind==65?2.+step(.61,seed):kind==30?2.:1.;
  float start=module*floor(id.x/module);
  float roomWidth=max(1.,min(module,bays-start));
  vec2 room=vec2(floor(id.x/module),id.y);
  vec2 key=room+vec2(seed*97.,surface.x*3.12+seed*81.);
  float tenant=rnd(key), tint=rnd(key+vec2(13.65,71.4)),lamp=rnd(key-8.84);
  float pulse=sin(tenant*119.+cityTime*(.041+.09*tint));
  // Conference rooms share a switch. Households stay up later than
  // offices. Work with discrete room keys, never noisy screen coordinates.
  float closing=rnd(key+vec2(9.87,-3.56));
  float officeTime=kind==40||kind==1||kind==65?.76:1.;
  float off=officeTime*(.038+.912*closing);
  float awake=1.-smoothstep(off,off+.037,hour.w);
  float arrival=1.-smoothstep(.1+.83*tenant,.167+.83*tenant,hour.x);
  float family=rnd(vec2(seed*7.+surface.x,floor(id.y)));
  float level=smoothstep(.639,.692,.79*tenant+.21*family+.013*pulse+.159*hour.z+.05*family);
  if(kind==45)level=smoothstep(.506,.55,tenant+.012*pulse+.139*hour.z);
  // An office floor keeps the same hours across connected suites. A few
  // north-facing rooms need artificial light well before the rest of town.
  float offices=kind==1||kind==40||kind==65?1.:.0;
  float department=rnd(vec2(seed*77.13+floor(id.y*.5),floor(id.x*.147)+surface.x*19.5));
  if(offices>.0){
    // Floors that share a tenant leave whole rows on together.
    float lease=.49*department+.36*family+.15*tenant;
    level=mix(level,smoothstep(.478,.607,lease+.089*hour.z),.68);
    awake*=.11+.89*(1.-smoothstep(.21*family+.325,.589+.216*family,hour.w));
  }
  float working=offices*smoothstep(.68,.89,department)*smoothstep(.16,.51,tenant);
  float occupancy=awake*arrival*level*(.24+1.13*lamp)*(.82+.21*hour.z);
  occupancy+=awake*working*(.13+.42*hour.x)*(.24+.56*lamp)*(1.-hour.y);
  vec2 q=fract(cells);
  float hline=kind==40?.054:(kind==2?.153:kind==34?.223:kind==45?.011:.089);
  float vline=kind==2?.109:(kind==34?.164:kind==28?.19:kind==45?.011:.027);
  float a=seams(cells.y,hline,aa.y);
  float b=seams(cells.x,vline,aa.x);
  float beam=max(a,b);
  float blind=smoothstep(.48,.5,lamp)*smoothstep(.72-tint*.29,.83-tint*.29,q.y);
  float frame=max(seams(cells.x,vline+.022,aa.x),seams(cells.y,hline+.023,aa.y));
  vec3 filtered=lampColor(tint)*(.006+occupancy*.539);
  if(awake>.001&&distance<141.&&max(aa.x,aa.y)<.6){
    vec2 size=coord.zw/dims*vec2(roomWidth,1.);
    vec2 joined=vec2((cells.x-start)/roomWidth,cells.y);
    vec3 inner=interior(joined,size,view,n,occupancy,tint,lamp,distance);
    filtered=mix(inner,filtered,max(smoothstep(85.,141.,distance),smoothstep(.02,.245,max(aa.x,aa.y))));
  }
  filtered*=1.-.54*blind;
  if(offices>.0){
    // Recessed ceiling strips and partly lowered blinds behind a curtain
    // wall. Filter the thin strips to an energy average at distance.
    float floorTone=family*.57+department*.43;
    float back=clamp((q.y-.12)/(.778+aa.y),.0,1.);
    float lampLine=seams(cells.y+.286,.033,aa.y);
    float desk=1.-smoothstep(.292-aa.y,.351+aa.y,q.y+.151*family);
    float slats=seams(8.*cells.y,.24,aa.y*8.)-.48;
    float drawn=smoothstep(.42,.61,tint+family*.22);
    filtered*=.37+.66*back-.28*desk+.39*lampLine+.136*floorTone;
    filtered*=1.-drawn*(.28+.39*slats);
    filtered+=occupancy*lampColor(tint)*(.316*lampLine+.057*back)*(.49+.81*floorTone);
  }
  bool studio=kind==45&&abs(p.x+4.6)<2.015&&abs(p.y-47.09)<1.481&&n.z>.9;
  if(studio&&distance<101.&&(hour.w<.954||officeWeight>.0)){
    vec3 office=aquarium(filtered,p,view,distance);
    filtered=mix(office,filtered,max(smoothstep(58.,101.,distance),smoothstep(.897,.953,hour.w)*(1.-officeWeight)));
  }
  // The concealed aquarium goes dark with its own apartment. A tap can
  // still send a small reflection down the unlit curtain wall.
  filtered*=1.-.964*hour.w*(studio?1.-officeWeight:1.);
  vec3 sign=frontage(fract(seed*9.618));
  float floorId=rnd(vec2(id.y,seed*37.91));
  float bar=step(.857,floorId)*hour.z*(historic?.21:1.);
  float film=sin(2.7*cityTime+.319*id.x+seed*47.);
  filtered+=sign*(.62+.123*film)*bar*(.08+occupancy*.69);
  vec3 paneN=normalize(n+vec3(n.z,0.,-n.x)*(.0115*(tint-.5)+.018*(q.x-.5)*(.32+tint))+
                  vec3(0.,.014*(q.y-.5)*(.31+lamp),0.));
  float nv=max(0.,dot(view,paneN));
  vec3 env=kind==45?avenueGlass(p,reflect(-view,paneN),seed,distance):wetSky(p,paneN,view,.24,distance);
  vec3 beads=vec3(.0);
  if(kind==45&&distance<31.&&quality>=2.)beads=windowRain(p.xy,seed,distance);
  if(kind==45&&glassWeight>.0){
    vec4 projected=glassVP*vec4(p,1.);
    vec2 at=.5+.5*projected.xy/max(.0001,projected.w);
    vec2 bend=vec2(.0023*(tint-.5)+.0031*(q.x-.5),.0046*(q.y-.5)*(.31+lamp));
    bend+=.042*beads.xy;
    vec2 mirrorUV=at+bend;
    vec2 edge=abs(mirrorUV-.5);
    float coverage=1.-smoothstep(.469,.5,max(edge.x,edge.y));
    vec3 image=texture2D(glassImage,mirrorUV).rgb;
    env=mix(env,image,coverage*glassWeight);
  }
  float blend=mix(.217,.459,hour.x)+.54*power5(1.-nv);
  // A second, broad solar image in the protective outer pane. A slight
  // warp across each lite bends the reflection without swimming in screen space.
  vec3 returned=reflect(-view,paneN);
  float skyGap=smoothstep(-.08,.06,returned.y);
  float streak=pow(max(0.,dot(returned,solarDisk)),87.);
  float sunward=smoothstep(.0,.54,dot(n,solarDisk));
  float mullion=(1.-a)*(1.-b)*access;
  env+=cityKey()*skyGap*(.445*streak*mullion+.102*sunward*(.42+.67*tint)*access);
  if(kind==45){
    // The lit rooms are transmissive. Much darker unoccupied panes
    // primarily reflect the opposite bank of the avenue.
    blend*=mix(studio?.317:1.-.38*level,1.09,hour.w*(studio?1.-officeWeight:1.));
    float gasket=length(max(abs(q-.5)-vec2(.443,.426),vec2(.0)));
    env*=1.-.34*smoothstep(.0,.056,gasket);
    env*=vec3(.943,.983,1.);
  }
  // The skyline across the street occludes the lower glass. Sample
  // its actual height field in the reflected direction, then carry the
  // bronze, neutral or blue coating continuously up that elevation.
  if(distance>212.&&hour.y<1.&&kind!=45){
    float blocked=.0;
    for(int j=0;j<4;j++){
      float t=34.+float(j)*(43.+28.*float(j));
      vec3 loc=p+returned*t+paneN*2.;
      float h=skyline(loc.xz);
      blocked=max(blocked,smoothstep(-4.,7.+.057*t,h-loc.y)*exp(-.0022*t));
    }
    float clear=smoothstep(-.031,.218,returned.y)+.32*smoothstep(49.,154.,p.y);
    float heightBand=clamp(clear+.24-.83*blocked,.0,1.);
    float tintKey=fract(seed*7.183);
    vec3 coat=mix(vec3(.394,.684,.872),vec3(.94,.653,.413),smoothstep(.437,.661,tintKey));
    vec3 shadow=mix(vec3(.011,.014,.031),vec3(.012,.031,.058),hour.x);
    vec3 reflection=mix(shadow,env*coat,heightBand);
    float glimmer=sunward*smoothstep(22.,148.,p.y)*(1.-.58*blocked);
    float western=max(.0,-n.x);
    float facing=smoothstep(.12,.33,returned.y+.18);
    float ribbon=smoothstep(62.,158.,p.y)*(1.-.761*blocked);
    float skyglass=.11+.89*offices;
    reflection+=vec3(.049,.133,.238)*ribbon*skyglass*(.48+facing)*hour.x;
    reflection+=mix(vec3(1.31,.483,.092),vec3(1.14,.663,.293),hour.x)*western*
        ribbon*(.74+.42*family)*skyglass;
    reflection+=mix(vec3(.66,.168,.037),vec3(.516,.214,.058),hour.x)*glimmer*(.53+.76*tint);
    float response=(.57+.39*offices)*smoothstep(212.,496.,distance)*(1.-hour.y);
    env=mix(env,reflection,response);
    blend=mix(blend,.466+.182*hour.x,response*offices);
  }
  vec3 glass=mix(filtered*1.08,env,blend)+exterior(base*vec3(.081,.124,.19))*access;
  glass+=vec3(.172,.204,.217)*(beads.z-.78*beads.y);
  float fresnel=1.-abs(dot(n,view));
  float glint=pow(max(dot(reflect(-view,paneN),solarDisk),0.),290.);
  glass+=cityKey()*1.35*glint*access;
  glass*=.93+.12*tint;
  float stripe=seams(cells.y+.146,.016,aa.y)*(1.-b);
  glass+=vec3(.28,.213,.175)*stripe*occupancy*(1.-fresnel);
  // Model the reveal, curtain track and spandrel in the bays that grow
  // large enough to read from the avenue. Stay in facade coordinates so
  // the blinds move behind the mullions when looking in from the side.
  if(!historic&&distance<453.&&max(aa.x,aa.y)<.33){
    vec2 along=vec2(view.x*n.z-view.z*n.x,view.y)/max(nv,.28);
    vec2 size=max(vec2(.1),coord.zw/dims);
    vec2 behind=q-.175*along/size;
    float lip=max(.002,aa.y*.8);
    float revealed=(1.-smoothstep(195.,453.,distance))*(1.-smoothstep(.11,.33,max(aa.x,aa.y)));
    float edgeWall=max(abs(behind.x-.5)+vline,abs(behind.y-.5)+hline);
    float jamb=smoothstep(.469-lip,.506+lip,edgeWall);
    glass*=1.-.274*jamb*revealed;
    if(kind==1||kind==40||kind==30){
      float height=.147+.068*family;
      float upper=smoothstep(1.-height-lip,1.-height+lip,q.y);
      float strip=seams(cells.y+height,.012,aa.y);
      float line=seams(cells.x*2.,.015,aa.x*2.)*(1.-b);
      vec3 enamel=body*vec3(.45,.49,.58)+env*.187;
      glass=mix(glass,enamel,.68*upper*revealed);
      glass+=vec3(.382,.268,.162)*strip*occupancy*(.32+.68*family)*revealed;
      glass=mix(glass,body*.51,(.73*line+.32*strip)*revealed);
      // Some floors are still occupied. A continuous desk lamp or
      // strip of screens is visible across the neighbouring panes.
      float activity=step(.429,lamp);
      float counter=(1.-smoothstep(.018,.032+lip,abs(behind.y-.329)))*activity;
      float monitor=seams((behind.x+id.x)*2.+.239*tint,.193,aa.x*2.);
      float screens=smoothstep(.334-lip,.34+lip,behind.y)*(1.-smoothstep(.447,.456+lip,behind.y))*monitor;
      glass+=occupancy*revealed*(vec3(.206,.132,.068)*counter+vec3(.049,.119,.215)*screens*activity);
    }else if(kind==45&&!studio){
      // A fraction of the ambient sky still reaches the fabric behind
      // sleeping windows. Nothing here emits light after curfew.
      float open=.04+.44*tenant;
      float gather=smoothstep(open-aa.x,open+.04+aa.x,abs(behind.x-.5+tint*.21-.105));
      float fold=.5+.5*cos(behind.x*112.+3.*sin(behind.x*14.+lamp*6.1));
      fold=mix(fold,.5,smoothstep(.008,.056,aa.x));
      float lowered=smoothstep(.047+.78*lamp,.093+.78*lamp+lip,behind.y);
      float slat=seams(behind.y*33.,.131,aa.y*33.);
      float cloth=tint>.31?gather*(.37+.58*fold):lowered*(.581+.28*slat);
      vec3 drape=mix(vec3(.014,.018,.027),vec3(.029,.027,.032),lamp);
      glass+=drape*cloth*hour.w*revealed*(.41+.59*behind.y);
      glass*=1.-.24*cloth*hour.w*revealed;
    }
  }
  if(kind!=45){
    float setback=abs(q.y-.5);
    float lip=1.-smoothstep(.004,.014+aa.y,abs(setback-(.5-hline-.032)));
    vec3 metal=mix(vec3(.153,.189,.218),vec3(.311,.244,.116),seed);
    glass+=exterior(metal)*lip*(.123+.127*access)*(1.-b);
    glass*=1.-.18*seams(cells.x,vline+.048,aa.x);
    glass+=vec3(.149,.132,.094)*occupancy*
      box2(vec2(q.x-.5,q.y-.213),vec2(.376,.018),.016+aa.y);
  }
  if(kind==45){
    // The studio has its own pane. Its neighbours stay quiet.
    float closeRoom=1.-smoothstep(3.4,14.,length(p.xy-vec2(0.,43.55)));
    glass*=1.-.47*closeRoom;
  }
  for(int i=0;i<windowCount;i++){
    // Each office bay has its own clock. Floor by floor the lights
    // wake, like the weave opening along the warp and the weft.
    vec3 column=floor(p/vec3(3.4,3.64,3.4))*vec3(3.4,3.64,3.4)+vec3(1.7,1.82,1.7);
    vec3 drift=(column-windowSignal[i].xyz)/windowRadius[i];
    float distanceToTap=length(drift*vec3(.76,1.01,.76));
    float arrived=windowSignal[i].w-.83*distanceToTap-tint*.14;
    float bulb=smoothstep(.0,.137,arrived)*(1.-smoothstep(.31,1.214,arrived));
    bulb*=(1.-smoothstep(1.36,2.91,distanceToTap))*(.61+.39*step(.16,tenant));
    bulb*=1.-.962*hour.w;
    glass+=mix(vec3(.241,.56,.914),vec3(1.77,.683,.139),smoothstep(.19,.41,tint))*bulb*(1.-blind*.731);
    glass+=vec3(1.61,.866,.291)*exp(-15.1*distanceToTap)*bulb;
  }
  glass=mix(glass,body*.35,frame);
  glass=mix(glass,body,beam);
  if(hour.z>.0&&kind!=45&&!historic){
    // Narrow strips on the actual reveals. One or two accents per tower,
    // with a broader luminous return on the surrounding material.
    float edge=min(faceUV.x,1.-faceUV.x)*coord.z;
    float frameTop=abs(1.-faceUV.y)*coord.w;
    float band=min(frameTop,edge+step(.45,seed)*90.);
    float px=max(.075,dx.x*coord.z);
    float strip=(1.-smoothstep(.085,.176+px,band))*min(1.,.41/px);
    float fascia=bar*(1.-smoothstep(.052,.092+aa.y,abs(q.y-.906)))*(1.-b);
    glass+=sign*hour.z*(.74*fascia+step(.682,seed)*(.843*strip+.096*exp(-band*.97)));
  }
  if(historic)glass=oldTown(glass,body,p,n,cells,aa,kind,seed,access);
  float blur=smoothstep(.52,1.923,max(aa.x,aa.y));
  return mix(glass,body*.44+env*.203+vec3(.033,.014,.009)*(1.-hour.w),blur*.95);
}
float roadArrow(vec2 p,float aa){
  float stalk=box2(p-vec2(.0,-.842),vec2(.127,1.577),aa);
  vec2 head=vec2((abs(p.x)-.441)*.87-(1.134-p.y)*.484,
                 (abs(p.x)-.441)*.484+(1.134-p.y)*.87);
  return max(stalk,box2(head,vec2(.131,1.037),aa));
}
vec3 highway(vec3 p,vec3 n,vec3 v,float distance,float access,float shine){
  vec2 road=mod(p.xz-vec2(0.,51.)+47.,94.)-47.;
  bool avenue=abs(p.x)<47.;
  float size=avenue?16.5:7.59;
  float xmain=abs(road.x),zmain=abs(road.y);
  float along=xmain/size<zmain/8.3?1.:0.;
  float across=mix(zmain,xmain,along);
  float drive=mix(p.x,p.z,along);
  float turn=mix(xmain,zmain,along);
  float bound=mix(size,8.4,along);
  float margin=mix(8.2,size,along);
  float lane=3.5;
  float aa=clamp(max(fwidth(p.x),fwidth(p.z))*.468,.008,.79);
  bool central=avenue&&along>.5;
  float shoulder=central?10.714:margin-.49;
  float center=1.-smoothstep(.061,.061+aa,abs(across-.139));
  float gap=1.-smoothstep(.27,.281+aa/6.1,abs(fract(drive/6.1)-.5));
  float dashed=seams(across/lane,.018,aa/lane)*gap*step(across,shoulder-.5);
  float edge=1.-smoothstep(.092,.092+aa,abs(across-shoulder));
  float roadspace=smoothstep(bound+3.62,bound+3.97,turn);
  float mark=max(edge,center+dashed)*roadspace;
  float zebra=seams(across*.96,.257,aa)*(1.-smoothstep(margin-.39,margin-.18,across));
  mark=max(mark,zebra*(1.-smoothstep(1.433,1.49+aa,abs(turn-bound-1.91))));
  float stop=mix(-1.,1.,step(.0,road.x*road.y));
  float approach=step(.0,mix(-stop,stop,along));
  float halt=1.-smoothstep(.173,.213+aa,abs(turn-bound-4.18));
  mark=max(mark,halt*approach*step(across,shoulder));
  float track=.0;
  if(central){
    float line=1.-smoothstep(.073,.073+aa,abs(abs(across-13.71)-1.553));
    mark=max(mark,line*roadspace);
    track=(1.-smoothstep(1.471,1.601,abs(across-13.71)))*roadspace;
    if(distance<296.){
      float divider=step(10.79,across)*step(across,11.659)*roadspace;
      float slash=seams((drive+.91*across)*.478,.074,aa*.49);
      mark=max(mark,divider*slash);
      vec2 arrow=vec2(mod(across,3.5)-1.75,bound+16.13-turn);
      float stencil=roadArrow(arrow,aa)*approach*step(across,10.53);
      mark=max(mark,stencil*(1.-smoothstep(126.,296.,distance)));
    }
  }
  vec2 faced=mix(p.zx,p.xz,along);
  float closeUp=1.-smoothstep(95.,283.,distance);
  // The large texture controls standing water. A second, smaller sample
  // breaks the road paint into islands and catches grit in the clearcoat.
  // At grazing angles a single pixel covers several metres of road.
  // Keep the water pattern in street coordinates. Integrate unresolved
  // gravel to the material average before its reflections can twinkle.
  vec2 gx=dFdx(p.xz),gy=dFdy(p.xz);
  float footprint=max(length(gx),length(gy));
  float resolved=1.-smoothstep(.152,.721,footprint);
  vec4 rough=textureLod(bitumen,vec2(.5),10.);
  vec4 small=rough,grooves=rough;
  rough.g+=.337*(cityVNoise(p.xz*.174)-.5);
  if(resolved>.0){
    mat2 r=mat2(.9659,.2588,-.2588,.9659);
    vec2 angle=vec2(.512,.053);
    vec4 coarse=textureGrad(bitumen,p.xz*.061,gx*.061,gy*.061);
    vec4 grit=textureGrad(bitumen,(r*p.xz)*.283+.39,(r*gx)*.283,(r*gy)*.283);
    vec4 stones=textureGrad(bitumen,faced*angle+.23,mix(gx.yx,gx,along)*angle,mix(gy.yx,gy,along)*angle);
    rough=mix(rough,coarse,resolved);
    small=mix(small,grit,resolved);
    grooves=mix(grooves,stones,resolved);
  }
  float grit=.54*small.r+.31*rough.r+.15*grooves.a;
  float seal=1.-smoothstep(.03,.079+aa,abs(fract(drive*.081+.37)-.513)*12.34);
  float tyre=abs(abs(mod(across,3.5)-1.75)-.773);
  float rut=1.-smoothstep(.058,.349,tyre);
  float polish=rut*(.293+.674*roadspace)*step(across,shoulder-.36);
  float aggregate=mix(.5,.53*grit+.29*grooves.g+.18*rough.a,closeUp);
  float breakage=rough.b+.346*small.b;
  float puddle=smoothstep(.242,.768,1.-rough.g-.165*small.g+.154*polish+.091*cityCycle);
  vec2 agitate=vec2(grit-.47,rough.r-.47);
  float rings=0.;
  if(distance<108.&&quality>1.){
    vec2 pos=p.xz*1.619;
    vec2 tile=floor(pos);
    float t=fract(.874*cityTime+cityRand2(tile));
    vec2 dt=fract(pos)-.21-.58*vec2(cityRand2(tile+29.),cityRand2(tile+101.));
    float r=length(dt);
    float pulse=(r-.31*t)*97.;
    rings=sin(pulse)*exp(-abs(pulse)*.35)*(1.-t)*smoothstep(.0,.09,t)*puddle*
       (1.-smoothstep(.201,.281,r))*(1.-smoothstep(54.,108.,distance));
    agitate+=rings*dt/(.02+r)*.786;
  }
  vec2 slope=agitate*(.231-.212*puddle)*closeUp;
  vec3 normal=normalize(n+vec3(slope.x,.0,slope.y));
  vec3 reflection=wetSky(p,normal,v,.251-.124*puddle,distance);
  float masked=1.-smoothstep(11.,18.,abs(p.x));
  reflection=mix(reflection,cityMist(reflect(-v,normal))*.48,.332*(1.-masked));
  float f=.062+.69*power5(1.-sat(dot(v,normal)));
  vec3 albedo=mix(vec3(.025,.032,.036),vec3(.024,.105,.089),track);
  float thin=smoothstep(.28,.674,.372*rough.a+.349*small.a+.237*grit+.152*grooves.g-.105*polish);
  float white=sat(mark)*mix(.854,(.473+.55*thin)*(1.-.287*polish),closeUp);
  albedo=mix(albedo,vec3(.497,.486,.451),white);
  float mixout=1.-.297*polish-.79*sat(breakage)*closeUp-.381*seal*closeUp*roadspace;
  vec3 asphalt=albedo*(.468+.872*aggregate+.369*grit-.194*puddle)*mixout;
  // Recessed ironwork. Set access ports between wheel tracks and drains
  // along the gutter. A thin wet rim catches light from the uphill sky.
  if(closeUp>.001){
    float radius=length(vec2(abs(across-5.23),abs(turn-bound-9.46)));
    float lid=1.-smoothstep(.368-aa,.368+aa,radius);
    float diamond=seams((p.x+p.z)*11.,.178,aa*11.)*seams((p.x-p.z)*11.,.178,aa*11.);
    float ridge=box2(vec2(abs(radius-.324),0.),vec2(.018,1.),aa);
    float drain=box2(vec2(across-margin+.506,mod(turn+1.71,11.74)-5.87),vec2(.204,.461),aa)*roadspace;
    float grate=seams(turn*9.967,.221,aa*7.);
    asphalt=mix(asphalt,vec3(.034,.041,.045)*(.36+diamond+ridge*2.31),lid*closeUp);
    asphalt=mix(asphalt,vec3(.012,.017,.019)*(.16+grate*2.7),drain*closeUp);
  }
  vec3 indirect=courtyard(p,normal,vec3(.121,.153,.215));
  asphalt*=access*(exterior(vec3(.211,.241,.305))+1.65*indirect)+shine*cityKey()*.378;
  float reflectance=min(.912,f*(.372+.826*puddle+polish*.119));
  vec3 light=mix(asphalt,reflection,reflectance);
  if(hour.z>.0){
    // Film of rain extends the street lighting along the viewing ray.
    float reflected=abs(across-12.3+1.27*(aggregate-.5)+.4*(grit-.5));
    float lamps=.712+.288*cos(turn*.417);
    vec3 tint=frontage(cityRand2(floor(p.xz/vec2(38.,91.))));
    light+=tint*hour.z*lamps*(.21+.79*puddle)*(.038+.48*exp(-reflected*.84))*(.389+.52*aggregate);
  }
  light+=vec3(.017,.025,.034)*max(.0,rings);
  if(avenue&&distance<177.&&zmain<17.){
    float row=floor((p.z-51.)/94.+.5);
    float phase=mod(cityTime-row*24./27.,24.);
    vec3 lamp=phase>=11.?vec3(.49,.022,.006):phase>=9.?vec3(.389,.167,.036):vec3(.017,.263,.094);
    float x=abs(road.x);
    float side=sign(road.x);
    float glow=exp(-.27*abs(road.y-side*9.29));
    glow*=exp(-1.91*min(abs(x-4.556),abs(x-11.646)));
    light+=(1.-hour.w)*lamp*glow*(.355+.434*aggregate)*(1.-smoothstep(104.,177.,distance))*step(-.1,side*v.z);
  }
  return light;
}
void main(){
  vec3 p=pWorld, n=normalize(nWorld);
  vec3 v=cameraPosition-p;
  float d=length(v);v/=max(.001,d);
  float ndv=max(.01,dot(n,v));
  int kind=int(paint.x+.5);
  vec3 albedo=tints[int(paint.y+.5)];
  float seed=paint.z/255.;
  vec2 uv=coord.xy;
  vec2 dx=fwidth(uv);
  // Adjacent fragments can sit on opposite sides of the rising wave.
  // Take the edge footprint before they branch to keep the glint stable.
  float stitchEdge=abs(min(abs(localPoint.x),abs(localPoint.z))-.5);
  float stitchWidth=fwidth(stitchEdge);
  vec2 planar=abs(n.y)>.74?p.xz:vec2(dot(p,vec3(n.z,0.,-n.x)),p.y);
  float aa=max(.001,d*.0013);
  float stain=cityVNoise(planar*.34+seed*23.)-.5;
  float pores=cityVNoise(planar*13.7+seed*37.)-.5;
  float course=seams(planar.y*.65,.011,aa*.65);
  float grout=max(seams(planar.x*.422,.011,aa*.422),course);
  albedo*=.87+seed*.225+.114*stain+.071*pores;
  int roof=int(abs(n.y)>.71);
  bool metal=kind==3||kind==6||kind==9||kind==25||kind==32||kind==49;
  float rough=metal?.316:kind==7?.62:.768;
  if(n.y>.94&&d>319.)rough=mix(rough,.774,smoothstep(319.,748.,d));
  float key=max(.0,dot(n,solarDisk));
  float shine=key>.001&&hour.y<1.?sunlit(p,n):0.;
  float access=kind==12&&n.y>.99?streetSky(p,d):masonryAO(p,n,d);
  if(kind==7&&paint.z==57.&&p.y<.0){
    gl_FragColor=vec4(cityAir(outerStreet(p,d,shine,access),p),1.);
    return;
  }
  float roots=1.;
  if(p.y<.511&&p.x>-63.&&p.x<33.&&p.z>48.&&p.z<144.&&n.y>.86){
    vec2 uvGarden=(p.xz+vec2(63.,-48.))/96.;
    float gate=1.-smoothstep(.428,.49,max(abs(uvGarden.x-.5),abs(uvGarden.y-.5)));
    vec3 garden=texture2D(parkMap,uvGarden).rgb;
    float breeze=.00074*sin(cityTime*1.27+p.z*.54)+.00026*sin(1.854*cityTime+p.x*.76);
    float green=texture2D(parkMap,uvGarden+vec2(breeze,breeze*.33)).b;
    float sun=garden.r*(1.-.878*green);
    shine=mix(shine,sun,gate);
    roots=mix(1.,garden.g,gate);
    access*=roots;
  }
  float aperture=clamp(.63+.32*n.y+.116*n.z-.138*n.x,.12,1.);
  vec3 hemi=mix(vec3(.026,.018,.032),vec3(.114,.148,.258),aperture)*access;
  hemi+=vec3(.086,.031,.013)*(1.-aperture)*(.61+.39*seed);
  hemi=mix(hemi,vec3(.293,.413,.568)*(.44+.76*aperture)*access,hour.x);
  hemi=mix(hemi,vec3(.034,.060,.126)*(.52+.48*aperture)*access,hour.y);
  hemi+=hour.z*(.12+.071*cos(p.y*.097))*frontage(fract(seed*9.618))*(1.-smoothstep(10.,138.,p.y));
  hemi=courtyard(p,n,hemi)*(.62+.38*access);
  // West-facing stone gets a long warm grazing return. The frontages
  // opposite the sun reflect their neighbours and the cooler open sky.
  float dusk=(1.-hour.x)*(1.-hour.y);
  float crown=smoothstep(21.,131.,p.y);
  hemi+=vec3(.078,.051,.043)*dusk*(.37+.63*crown)*access;
  vec3 direct=cityKey()*key*shine;
  // The low afternoon sun finds the upper floors first. Warm reflected
  // light reaches the opposing masonry without flattening the lower bays.
  float western=clamp(-n.x*.819+n.z*.179,0.,1.);
  float uphill=smoothstep(.0,.36,p.y*.0036+.067*seed);
  hemi+=vec3(.162,.071,.031)*(1.-hour.y)*western*uphill*access;
  direct+=vec3(1.482,.491,.071)*max(.0,-n.x)*shine*dusk*(.54+.46*crown);
  // Raking afternoon sun on upper cornices and the west-facing returns.
  direct+=vec3(1.131,.546,.211)*max(.0,-n.x)*shine*hour.x*(.36+.64*crown);
  vec3 specN=normalize(solarDisk+v);
  float nH=clamp(dot(n,specN),0.,1.);
  float r2=rough*rough; r2*=r2;
  float ggx=r2/(3.14159*pow(nH*nH*(r2-1.)+1.,2.));
  float shadowing=1./(4.*max(.195,ndv)*max(.31,key));
  vec3 f0=metal?albedo*.65:vec3(.045);
  vec3 fresnel=mix(f0,vec3(1.),power5(1.-max(0.,dot(v,specN))));
  vec3 sheen=cityMist(reflect(-v,n))*access*(.019+.13*power5(1.-ndv));
  vec3 base=albedo*(direct+hemi)+ggx*shadowing*direct*fresnel+sheen;
  if(metal)base+=albedo*cityMist(reflect(-v,n))*(.21+.24*access);
  if(kind==4||kind==0||kind==31){
    vec2 sockets=fract(planar*vec2(1.26,1.95))-.5;
    float plug=1.-smoothstep(.026,.052+aa*.46,length(sockets));
    float wear=cityVNoise(planar*vec2(3.62,.422)+seed*231.);
    base*=(1.-.274*grout)*(.817+.33*wear)*(1.-.313*plug*(1.-smoothstep(38.,91.,d)));
  }
  if(kind==25||kind==3){
    float machining=cityVNoise(planar*vec2(96.,.814));
    float seam=seams(planar.x*.216,.009,aa*.216);
    base*=mix(1.11,.891,machining)-.36*seam;
  }
  if(kind==6)base*=.53+.468*seams(planar.y*3.7,.17,aa*3.7);
  if(kind==0&&roof==0)base*=.86+.138*seams(planar.x*.64,.427,aa*.64);
  vec3 shade=base;
  bool upper=(kind==73&&paint.y!=2.)||kind==1||kind==2||kind==6||kind==7||kind==28||kind==30||kind==34||
             kind==40||kind==63||kind==64||kind==65||kind==66||kind==74;
  if(upper&&n.y>.97&&p.y>2.4&&min(structureSize.x,structureSize.z)>6.2){
    shade=flatRoof(p,v,seed,aa,hemi,direct,access);
  }else if(kind==27){
    float patches=cityVNoise(p.xz*.51+vec2(cityCycle*3.,0.));
    float blades=texture2D(bitumen,p.xz*.519).r;
    float stems=cityVNoise(p.xz*3.77);
    vec3 turf=mix(vec3(.029,.067,.022),vec3(.143,.21,.057),patches+.19*cityCycle);
    turf*=.43+.69*stems+.44*blades;
    turf+=vec3(.104,.076,.019)*smoothstep(.64,.91,stems)*blades;
    float lines=smoothstep(.001,.073,abs(fract(p.z*.421+p.x*.209)-.5));
    float clover=texture2D(bitumen,p.zx*.169).a;
    turf*=.661+.452*clover+.157*lines;
    shade=turf*(hemi+direct*(.85+.54*blades))*mix(roots,1.,.25);
  }else if(kind==54){
    float woodGrain=texture2D(bitumen,p.xz*vec2(.36,3.9)+seed*.74).g;
    shade=vec3(.319,.143,.061)*(.66+.46*seed+.328*woodGrain)*(hemi+direct);
    shade+=.119*wetSky(p,n,v,.21,d);
  }else if(kind==12)shade=highway(p,n,v,d,access,shine);
  else if(kind==50){
    float phase=mod(cityTime-paint.z*24./27.,24.);
    float enabledLamp=paint.w==0.?step(11.,phase):(paint.w==1.?step(9.,phase)-step(11.,phase):1.-step(9.,phase));
    // The mirrored avenue must go dark on the same clock as the street.
    enabledLamp*=1.-hour.w;
    vec3 channel=paint.w==2.?vec3(.081,1.,.448):albedo;
    float radial=length(uv-.5);
    float profile=1.-smoothstep(.413,.481+aa*.33,radial);
    shade=vec3(.007,.011,.012)+channel*profile*(.052+9.29*enabledLamp);
    shade+=vec3(.147,.191,.113)*profile*enabledLamp*(.51+.49*cos(uv.y*61.));
  } else if(kind==14||kind==10||kind==23) {
    float energy=kind==14?2.64:kind==23?5.9:.731;
    if(kind==14&&paint.y==10.)energy*=.47+1.87*smoothstep(.86,1.,sin(cityTime*3.5+seed*2.));
    shade=mix(albedo*(energy*(.83+.391*seed)),base,hour.w+.72*hour.x);
  } else if(kind==15){
    if(surface.y<1.5)shade=vec3(.047,.035,.024)*access;
    else {
      float leaf=cityVNoise(planar*7.3+vec2(seed,cityTime*.125));
      shade*=.54+.9*leaf;
      shade+=vec3(.078,.091,.025)*sat(dot(-n,citySun))*power5(1.-ndv);
    }
  } else if(kind==21){
    shade=mix(base*.67,wetSky(p,n,v,.31,d),.22);
    shade*=.358+.746*seams(uv.x*coord.z*5.4,.127,dx.x*coord.z*5.4);
  } else if(kind==33) {
    vec2 q=localPoint.xz;
    float r=length(q);
    float wave=cos(134.*r-8.2*cityTime+2.1*pores)+.6*sin(276.*r-cityTime*11.7);
    vec3 vWave=normalize(vec3(.049*q.x*wave+.023*pores,n.y,.049*q.y*wave));
    vec3 refl=wetSky(p,vWave,v,.15,d);
    vec3 tile=vec3(.031,.117,.119)*(.67+.44*stain+.147*wave);
    float f=.091+.679*power5(1.-sat(dot(vWave,v)));
    shade=mix(tile,clamp(refl,vec3(.0),vec3(1.4)),f)*(.51+.39*access+.38*shine);
    float rings=1.-smoothstep(.005,.027+aa*.41,abs(r-.298));
    shade+=vec3(.02,.063,.069)*rings*(.74+.33*wave);
    if(d<184.&&n.y>.74&&p.y<.81){
      float gloss=texture2D(bitumen,p.xz*.378).r;
      float clock=cityTime+cityCycle+p.z*.149;
      float radius=r+.0097*gloss+.0021*sin(q.y*38.+clock);
      float wavelet=sin(591.*radius-12.1*clock+cos(8.*clock+q.x*46.));
      float hit=exp(-61.*abs(radius-.117))*smoothstep(-.24,.91,wavelet);
      float phase=atan(q.x,q.y)*1.909859317;
      float jet=length(vec2(abs(fract(phase)-.5)*.156,r-.299));
      float thread=exp(-jet*60.)*(1.+.33*sin(clock*14.7+23.*phase));
      vec3 rim=vec3(.513,.337,.182)*(hit+thread)*.786;
      vec2 paving=q*47.;
      float joints=max(seams(paving.x,.057,.067),seams(paving.y,.057,.067));
      vec3 pool=shade*(.89+.183*gloss-.146*joints)+rim+vec3(.04,.077,.056)*(.791+.187*wavelet);
      shade=mix(pool,shade,smoothstep(135.,184.,d));
    }
  } else if(kind==56){
    vec2 tile=vec2(planar.x/.237,(p.y-19.556)*11.31);
    tile.x+=.5*mod(floor(tile.y),2.);
    vec2 line=min(fract(tile),1.-fract(tile));
    vec2 width=vec2(.017,.038)+min(fwidth(tile)*.5,.22);
    vec2 face=smoothstep(vec2(.0),width,line);
    float tint=.684+.494*cityRand2(floor(tile));
    vec2 tc=planar*.531;
    vec4 salt=texture2D(bitumen,tc);
    vec3 red=mix(vec3(.274,.105,.056),vec3(.184,.058,.028),salt.r)*tint*(.631+.78*salt.g);
    vec3 brick=mix(vec3(.274,.234,.189),red,face.x*face.y);
    float skirt=.372+.628*smoothstep(19.551,19.666,p.y);
    shade=brick*(direct+hemi)*skirt+sheen*.718;
  } else if(kind==60){
    // Shingle laps catch thin strips of reflected sky. Puddles follow
    // the low, rough seams of the roof membrane and fade under equipment.
    vec2 roofQ=p.xz-vec2(23.79,109.38);
    vec4 aggregate=texture2D(bitumen,roofQ*.16);
    vec4 fine=texture2D(bitumen,roofQ.yx*.483);
    vec2 row=roofQ/vec2(1.077,2.64);
    row.y+=fract(floor(row.x)*.6018);
    float lap=max(seams(row.x,.012,aa*.346),seams(row.y,.0034,aa*.147));
    float pale=.46+.62*aggregate.g+.337*fine.a+.113*cityRand2(floor(row));
    float water=smoothstep(.527,.648,aggregate.r+.29*(fine.r-.436)-.143*lap);
    vec3 tar=vec3(.104,.119,.131)*pale;
    vec2 side=abs(roofQ-vec2(7.807,10.076))-vec2(12.848,15.389);
    vec2 pad=max(abs(roofQ)-vec2(4.642,4.97),0.);
    vec2 plant=max(abs(roofQ-vec2(10.8,7.67))-vec2(4.99,4.661),0.);
    float verge=min(-max(side.x,side.y),min(length(pad),length(plant)));
    float block=.191+.809*smoothstep(.0,.566,verge);
    block*=.488+.512*smoothstep(.0,.331,abs(roofQ.x+4.39));
    vec3 wet=wetSky(p,n,v,.41,d);
    float gloss=(.052+.32*power5(1.-ndv))*mix(.372,1.31,water);
    shade=(tar*(hemi+direct)*(.84-.421*lap-.45*water)+wet*gloss)*block;
    shade+=vec3(.092,.055,.026)*exp(-1.264*length(pad))*water*block;
  } else if(kind==48){
    vec2 q=localPoint.xz*2.;
    float radius=length(q);
    float a=atan(q.y,q.x)+cityTime*(1.5+seed);
    float fan=smoothstep(.04,.51,sin(a*7.+radius*2.));
    shade*=.44+.89*fan;
    shade+=vec3(.052,.071,.075)*(1.-step(.036,abs(radius-.791)));
    shade+=vec3(.055)*step(radius,.151);
  } else if(roof>0&&kind<63){
    float seam=max(seams(planar.x*.31,.018,aa*.31),seams(planar.y*.31,.018,aa*.31));
    float weather=cityVNoise(planar*.154);
    shade*=.87+.149*weather-.239*seam;
    if(kind==32){
      float fan=length(uv-.5);
      shade*=.47+.35*smoothstep(.36,.39,fan)+.18*sin(fan*81.);
    }
  } else if(kind==69){
    shade=riverLight(p,v,d,access,hemi,direct);
  } else if(kind==1||kind==2||kind==30||kind==34||kind==40||kind==45||kind==28||
            ((kind==63||kind==64||kind==65||kind==70||kind==74)&&roof==0)){
    shade=glazing(p,n,v,uv,dx,d,kind,base,albedo,seed,access);
  } else if(kind>=63) {
    shade=depot(kind,p,n,v,base,d,hemi+direct,seed,planar,aa);
  } else if(kind==5||kind==39){
    shade=mix(base,wetSky(p,n,v,.21,d),.73);
  }
  vec3 bulb=vec3(23.79,22.251,109.38)-p;
  float fill=max(.0,1.-.046*dot(bulb,bulb));
  shade+=vec3(1.02,.451,.153)*albedo*fill*fill*max(.0,dot(n,normalize(bulb)));
  // The roof shares the moving sky reflection with the avenue. Direct
  // light is integrated offline from the actual twenty-two lanterns.
  if(abs(bulb.x)<4.68&&abs(bulb.z)<5.02&&abs(bulb.y-2.488)<.195&&n.y>.67){
      vec2 q=-bulb.xz;
      vec3 roof=texture2D(roofLight,q*.1+.5).rgb;
      float board=floor(q.x/.292);
      float grain=.37+roof.b*.74+.2*cityVNoise(vec2(board*137.71,1.79));
      float cut=abs(fract(q.y/3.07+fract(71.682*board))-.5);
      float edge=abs(fract(q.x/.292)-.5);
      float groove=1.-smoothstep(.43,.491,edge);
      float joint=1.-smoothstep(.0,.005+aa*.13,cut);
      float gap=1.-.622*joint-.39*(1.-groove);
      vec3 plank=vec3(.238,.128,.067)*vec3(grain,grain*grain,grain*grain)*gap;
      vec3 candle=vec3(1.61,.728,.291)*roof.g;
      vec3 skylight=vec3(.111,.153,.201)*(.67+.38*access);
      vec3 puddle=vec3(.042,.066,.103)*(.63+.37*roof.b)*(.48+.55*power5(1.-ndv));
      vec2 beam=q-v.xz*(2.89/max(.01,v.y));
      float side=length(beam-vec2(3.552,clamp(beam.y,-3.7,3.7)));
      float back=length(beam-vec2(clamp(beam.x,-3.38,3.38),-3.884));
      float halo=.123*exp(-1.29*min(side,back))*(.27+roof.b)*groove;
      float entry=.17*exp(-1.76*abs(3.14-q.x)-abs(q.y)*1.29);
      vec3 deck=(skylight+candle)*plank+puddle*.77+vec3(1.,.533,.238)*(halo+entry);
      shade=deck*pow(roof.r,1.28);
      if(kind==25)shade*=.42;
  }
  // The solid table, its lantern and the ceramic plates share the same
  // centre. The local light bake follows the silhouettes of every dish.
  vec3 table=p-vec3(23.79,19.763,109.38);
  float radius=length(table.xz);
  if(radius<1.259&&table.y>.912&&table.y<1.433){
      float cloth=texture2D(roofLight,.5+table.xz/2.56).a;
      float incident=max(.0,cloth-.058)/max(.097,1.001-cloth);
      float delta=abs(1.041-table.y);
      vec3 opal=vec3(1.493,.848,.403);
      vec3 sparkle=opal*pow(max(0.,dot(n,normalize(v+normalize(vec3(.03,1.31,.01)-table)))),28.);
      if(delta<.0018&&n.y>.89){
        float threads=.852+.238*texture2D(bitumen,table.xz*.733).g;
        float braid=abs(radius-1.174);
        float stitch=1.-smoothstep(.006,.013+aa*.12,braid);
        float border=1.-smoothstep(.002,.005+aa*.23,abs(braid-.029));
        vec3 linen=mix(vec3(.812,.724,.551),vec3(.212,.221,.193),stitch*.74+border*.413);
        shade=linen*threads*(vec3(.091,.092,.103)+opal*min(incident,3.78))*(.541+.459*smoothstep(.0,.337,cloth));
        shade+=sparkle*.026;
      } else if(kind!=14){
        vec3 l=normalize(vec3(.0,1.26,.0)-table);
        float tangent=max(.0,dot(l,n));
        float watt=.21+.39*max(.0,n.y)+(.04+.19*tangent)/(.134+radius*radius);
        float occlusion=.39+.61*smoothstep(1.036,1.112,table.y);
        if(table.y<1.041)occlusion=.71;
        vec3 reflected=kind==5?vec3(.052,.064,.081)+sparkle*.43:sparkle*.124;
        if(kind==3)reflected+=vec3(.24,.193,.102)*pow(1.-ndv,3.);
        if(kind==59){
          albedo=surface.y==2.?vec3(.054,.168,.206):surface.y==1.?vec3(.591,.322,.113):vec3(.723,.714,.656);
          occlusion=mix(.367,1.,smoothstep(1.039,1.068,table.y));
          reflected+=vec3(.453,.353,.241)*pow(1.-ndv,2.)+sparkle*.141;
        }
        shade=(albedo*(watt*opal+vec3(.102,.115,.131))+reflected)*occlusion;
      }
  }
  // Warm light reaches the metal jambs and the lower surface of the
  // concrete reveal. The room supplies the reflective pane within the frame.
  if(p.z>-.54&&p.z<1.41&&abs(p.x)<3.2&&abs(p.y-43.58)<2.38){
    vec3 nearest=vec3(clamp(p.x,-1.89,1.89),clamp(p.y,42.194,44.987),-.321);
    vec3 from=nearest-p;
    float soft=exp(-2.16*length(from));
    shade+=vec3(3.15,1.088,.215)*albedo*soft*(.13+.87*max(.0,dot(n,normalize(from))));
    shade+=vec3(.128,.048,.008)*soft*hour.w;
  }
  if(completion<1.&&p.y>.495){
    vec3 f=abs(localPoint);
    float rib=max(f.z,f.x);
    float edge=1.-smoothstep(.015,.083+stitchWidth,stitchEdge);
    float weft=pow(.5+.5*cos(p.y*1.287),8.)*step(.46,rib);
    float light=sin(completion*3.14159);
    shade+=vec3(1.056,.359,.109)*light*(edge*.731+weft*.12+.046);
  }
  gl_FragColor=vec4(cityAir(max(vec3(.0),shade),p),1.);
}
`,Ln=`// Full geometry at the window. At a distance the room resolves to a
// layered proxy with the same warm reading lamp and cooler tank.
uniform sampler2D office;
uniform float officeWeight;
uniform vec4 officeRegion;
vec3 aquarium(vec3 room,vec3 p,vec3 v,float d){
  vec3 detail=vec3(0.);
  if(officeWeight>.0){
    vec2 uv=(p.xy-vec2(-4.6,47.09))/vec2(4.014,2.945)+.5;
    vec2 at=clamp(uv*officeRegion.xy,officeRegion.zw,officeRegion.xy-officeRegion.zw);
    detail=texture2D(office,at).rgb;
    if(officeWeight>.9999)return detail;
  }
  vec2 slope=v.xy/max(v.z,.05);
  vec2 ray=p.xy-vec2(-4.84,46.904);
  vec2 front=ray-.96*slope,back=ray-1.62*slope;
  float aa=.0011+d*.00073;
  vec3 c=room*.47;
  float desk=box2(front-vec2(.022,-.574),vec2(1.48,.059),aa);
  c=mix(c,vec3(.138,.076,.034),desk);
  float feet=box2(vec2(abs(front.x)-1.113,front.y+1.),vec2(.051,.37),aa);
  c=mix(c,vec3(.026,.014,.01),feet);
  vec2 lamp=back-vec2(1.368,.48);
  c+=vec3(.43,.188,.057)*exp(-3.85*length(lamp));
  c+=vec3(1.1,.663,.224)*box2(lamp,vec2(.184,.113),aa);
  c*=1.-.81*box2(lamp-vec2(0.,-.455),vec2(.017,.442),aa);
  float frame=box2(front,vec2(1.221,.512),aa);
  float pane=box2(front,vec2(1.179,.431),aa);
  c=mix(c,vec3(.017,.024,.021),frame);
  if(pane>.001){
    float surface=smoothstep(-.46,.44,front.y);
    float refractY=.0042*sin(front.x*27.+cityTime*.841);
    back.y+=refractY;
    float ripple=cityVNoise(back*vec2(6.1,2.6)+cityTime*.175);
    float caustic=.5+.5*sin(16.*back.x+2.*ripple+back.y*3.68+cityTime*.491);
    vec3 water=mix(vec3(.002,.089,.104),vec3(.05,.74,.762),surface*surface);
    water*=.63+.21*caustic+.26*ripple;
    vec2 plants=back+vec2(.017*sin(back.y*9.13+cityTime*1.81),0.);
    float fern=cityVNoise(plants*vec2(4.22,1.17))*.36+cityVNoise(plants*vec2(36.78,1.47))*.28;
    water=mix(water,vec3(.018,.131,.084),1.-smoothstep(fern-.66,fern-.598,plants.y));
    water+=vec3(.022,.17,.13)*(1.-smoothstep(.012,.052,abs(front.y+.367+refractY)));
    for(int j=0;j<9;j++){
      float k=float(j);
      float depth=1.523-k*.06;
      float time=cityTime*(.18+.060*mod(k,4.))+k*2.74;
      vec2 center=vec2(sin(time)*(.884+.107*cos(k)),.124*sin(.654*time+3.*k)+.117*sin(3.17*k));
      vec2 fish=ray-slope*depth-center;
      float size=.083+.036*sin(k*7.63);
      fish.x*=sign(cos(time));
      fish.y+=.006*sin(24.*fish.x+cityTime*7.+k*37.);
      float profile=length(fish*vec2(1.02,2.41));
      float body=1.-smoothstep(size-aa,size+aa,profile);
      float fin=1.-smoothstep(.002,.011+aa,abs(fish.y)-.38*(-fish.x-size*.53));
      fin*=smoothstep(-1.49*size-aa,-1.49*size+aa,fish.x);
      vec3 scales=mix(vec3(.974,.284,.05),vec3(.97,.796,.422),.52+.47*cos(k*17.5));
      scales*=.47+.48*smoothstep(-.037,.027,fish.y);
      scales*=1.-.87*(1.-smoothstep(.005,.01+aa,length(fish-vec2(size*.58,.005))));
      water=mix(water,scales,max(body,fin*.839));
    }
    water+=vec3(.18,.65,.58)*exp(-12.*max(.0,.436-front.y));
    c=mix(c,water,pane);
  }
  float shade=box2(ray-vec2(0.,1.033),vec2(2.,.423),aa);
  vec3 distant=mix(c,vec3(.063,.048,.031)*(.77+.4*sin(ray.y*77.)),shade);
  return mix(distant,detail,officeWeight);
}
`,Vn=`// Masons' courses are in metres. Panes, stone lintels and their occlusion
// share the same floor number even on a setback or an angled return.
vec3 brickFace(vec3 body,vec2 metres,float seed,float span,bool brick) {
  vec2 q=metres*(brick?vec2(3.82,11.3):vec2(.83,1.92));
  q.x+=.5*mod(floor(q.y),2.);
  float brickID=rnd(floor(q)+seed);
  float u=span*(brick?4.:.83);
  float course=seams(q.y,brick?.046:.017,u*2.6);
  float mortar=max(seams(q.x,brick?.019:.012,u),course);
  float streak=cityVNoise(metres*vec2(1.22,.089)+seed*15.);
  float wear=.88+streak*.2;
  float grain=1.-smoothstep(.23,.96,u);
  vec3 stone=body*wear*(1.+(brickID-.5)*grain*(brick?.54:.21));
  vec3 joint=brick?body*vec3(1.27,1.54,1.59)+vec3(.012,.016,.019):body*.69;
  return mix(stone,joint,mortar);
}
vec3 oldTown(vec3 glass,vec3 body,vec3 p,vec3 n,vec2 cells,vec2 aa,int kind,float seed,float access){
  bool brick=kind==63;
  bool shop=kind==74;
  vec2 metres=vec2(p.x*n.z-p.z*n.x,p.y);
  float px=max(.0002,max(aa.y,aa.x));
  vec3 wall=brickFace(body,metres,seed,length(p-cameraPosition)*.00114,brick);
  vec2 q=fract(cells)-.5;
  float course=1.-seams(cells.y,.047,aa.y);
  float late=(1.-hour.x)*(1.-hour.w);
  float west=(1.-hour.x)*(1.-hour.y);
  wall+=access*west*(.67+.33*n.z)*(brick?vec3(.073,.023,.013):vec3(.081,.061,.054));
  wall*=brick?.97:1.243;
  glass*=brick?.891:.824;
  float grit=rnd(floor(cells)+seed*99.);
  if(kind==65){
    float reveal=seams(cells.y,.173,aa.y);
    float uprights=seams(cells.x,.104,aa.x);
    float joints=seams(cells.x*.333333,.027,aa.x*.33333);
    float lintel=seams(cells.y+.17,.018,aa.y);
    vec3 band=body*(.71+.23*grit)+vec3(.011,.017,.022)*access;
    band+=access*west*(paint.y==11.?vec3(.085,.023,.008):vec3(.009,.016,.018));
    return mix(glass,band,max(max(reveal,uprights),joints))*(1.-.33*lintel);
  }
  float radius=shop?.451:(brick?.316:.35);
  float h=shop?.454:(brick?.341:.316);
  float arch=brick?.143:shop?.093:0.;
  // A precisely circular spring line on the upper part of each opening.
  float top=h-arch+arch*sqrt(max(.0,1.-q.x*q.x/(radius*radius)));
  float sd=max(max(abs(q.x)-radius,q.y-top),-q.y-h);
  float edge=max(.005,.47*px);
  float frame=1.-smoothstep(-edge,edge,sd+.003);
  float surround=1.-smoothstep(-edge,edge,sd-.035);
  float shutters=max(seams(cells.x*2.,.023,aa.x*2.),seams(cells.y-.14,.019,aa.y));
  float lightwell=seams(cells.y+.168,.047,aa.y)*seams(cells.x+.5,.14,aa.x);
  float occlusion=smoothstep(-edge-.076,edge,-sd);
  float flats=.57+.43*occlusion;
  vec3 stone=mix(wall,wall*1.13+vec3(.071,.059,.052)*access,brick?.74:.56);
  vec3 trim=mix(wall*.45,stone,.36+step(.175,q.y)*.64);
  float sill=box2(q-vec2(.0,-h-.035),vec2(radius+.038,.023),edge);
  vec3 facade=mix(wall,trim,surround);
  facade=mix(facade,stone*1.22,sill);
  facade*=.81+.19*course;
  float lip=box2(q-vec2(.0,-h-.079),vec2(radius+.035,.028),edge);
  facade*=1.-.45*lip;
  vec3 pane=glass*flats*(1.-.68*shutters);
  if(shop){
    float lights=seams(cells.y-.764,.014,aa.y);
    float openShop=smoothstep(.19,.233,rnd(vec2(floor(cells.x*.476)+seed,seed*73.)));
    float feature=exp(-4.5*abs(q.y+.03))*(.27+.83*lightwell);
    pane+=mix(vec3(1.24,.548,.172),vec3(.286,.44,.756),step(.81,grit))*
          openShop*late*(.063+lights*.72+feature*.579)*(1.-shutters);
    facade+=late*vec3(.14,.052,.021)*openShop;
  }
  vec3 lit=mix(facade,pane,frame);
  float lower=1.-smoothstep(3.,13.,p.y);
  lit+=vec3(.23,.088,.021)*late*lower*(.18+.82*abs(2.*q.x))*(1.-frame);
  return mix(lit,mix(wall,glass,shop?.74:.41),smoothstep(.31,.77,px));
}

// Under the three bridges, wave slopes bend the reflected skyline. The
// height field is the same one used by the buildings and their windows.
vec3 riverLight(vec3 p,vec3 v,float d,float access,vec3 sky,vec3 sun) {
  if(surface.y!=4.){
    float bank=step(1.,surface.y)-step(8.,surface.y);
    float grit=texture2D(bitumen,p.xz*.213).g;
    vec3 dirt=mix(vec3(.079,.135,.041),vec3(.233,.202,.167),bank);
    return dirt*(.47+grit)*(sky+sun)*(.37+.63*smoothstep(-3.68,.04,p.y));
  }
  float time=cityTime;
  vec2 x=p.xz;
  vec2 a=x*vec2(.14,.48)-vec2(time*.379,.037*time);
  vec2 ripple=texture2D(bitumen,a*.143).rg-.5;
  vec2 b=x*vec2(.55,1.62)+vec2(-time*.61,time*.219)+ripple;
  vec2 wave=vec2(cityVNoise(a),cityVNoise(b))-.5;
  vec2 slope=.031*ripple+.032*wave;
  for(int j=0;j<windowCount;j++){
    vec2 flow=x-windowSignal[j].xz;
    float radius=length(flow);
    float k=radius-13.*windowSignal[j].w;
    slope+=.097*flow/max(.1,radius)*sin(k*4.1)*exp(-.35*abs(k)-.023*radius);
  }
  vec3 n=normalize(vec3(slope.x,1.,slope.y));
  // Trace out of the channel first. A height of zero on this map is
  // open ground, not an occluder over the submerged surface.
  vec3 R=reflect(-v,n);
  float sunset=(1.-hour.x)*(1.-hour.y);
  vec3 vault=cityMist(R)+sunset*vec3(.36,.19,.119)+vec3(.092,.127,.161)*(1.-hour.y);
  vec3 ref=vault;
  float through=1.;
  float ray=16.;
  for(int j=0;j<9;j++){
    vec3 q=p+R*ray;
    float h=skyline(q.xz);
    float shadow=smoothstep(q.y-1.2,q.y+2.4,h)*smoothstep(.46,1.81,h);
    vec3 concrete=vec3(.041,.066,.089)*(.81+.42*wave.y)+.118*vault;
    float windows=cityRand2(floor(vec2(q.x+q.z,q.y)*.243));
    concrete+=vec3(1.,.428,.113)*(.47+.63*hour.y)*(1.-hour.x)*(1.-hour.w)*smoothstep(.786,.964,windows);
    ref+=through*shadow*(concrete-vault);
    through*=1.-shadow;
    if(through<.035)break;
    ray*=1.5;
  }
  float fresnel=power5(1.-sat(dot(v,n)));
  float reach=abs(p.x-94.*floor(.5+p.x/94.));
  float rail=abs(p.x)<47.?18.4:9.15;
  float shade=smoothstep(rail-.8,rail+5.4,reach);
  float reflected=exp(-.67*abs(reach-rail-1.8+5.*wave.x));
  float pebbles=cityVNoise(x*vec2(1.9,7.6)-.6*time);
  vec3 deep=vec3(.027,.103,.154)*(.67+.36*pebbles);
  vec3 c=mix(deep,ref*(.852+.34*pebbles),.63+.36*fresnel);
  float spark=pow(max(.0,dot(solarDisk,R)),132.);
  c+=vec3(.9,.527,.17)*spark*sunset;
  float footlights=abs(fract((p.x+wave.x*2.9)/10.73+.5)-.5);
  float bank=exp(-13.*footlights)*(.42+.57*pebbles);
  c+=vec3(1.59,.61,.112)*(reflected+bank*.74)*(.19+.758*pebbles)*(1.-hour.x)*(1.-hour.w);
  return c*(.39+.61*shade)*(.77+.23*access);
}
vec3 depot(int kind,vec3 p,vec3 n,vec3 v,vec3 body,float d,vec3 light,float seed,vec2 plane,float aa) {
  float glow=(1.-.923*hour.x)*(1.-hour.w);
  vec2 q=localPoint.xy;
  vec3 gold=vec3(1.,.47,.122);
  if(kind==68){
    vec2 face=localPoint.zx*2.;
    float r=length(face);
    float t=atan(face.x,face.y)/6.2831853;
    float ticks=seams(t*12.,.062,.041+aa*.32)*smoothstep(.656,.697,r);
    float minutes=seams(t*60.,.082,.05+aa)*smoothstep(.752,.814,r);
    ticks=max(ticks,minutes*(1.-smoothstep(25.,116.,d)));
    // The hands trace the passage from afternoon to midnight on scroll.
    float hourHand=.519-.271*hour.x+.231*hour.y+.245*hour.w;
    // A tap on the clock, gable or entrance sends the minute hand once
    // around its dial. One whole turn leaves no discontinuity at the end.
    float spin=0.,lightUp=0.;
    for(int k=0;k<windowCount;k++){
      float radius=length(windowSignal[k].xyz-vec3(-51.65,13.86,497.86));
      if(radius>22.)continue;
      float a=windowSignal[k].w;
      spin+=smoothstep(.0,1.87,a);
      lightUp+=smoothstep(.0,.23,a)*(1.-smoothstep(.34,1.7,a));
    }
    glow+=.286*min(1.5,lightUp)*(1.-hour.w);
    float minutesAngle=hourHand*75.3982+spin*6.283185;
    vec2 dir=vec2(sin(hourHand*6.28319),cos(hourHand*6.28319));
    vec2 m=vec2(sin(minutesAngle),cos(minutesAngle));
    float hand=min(length(face-dir*clamp(dot(dir,face),.0,.504)),length(face-m*clamp(dot(m,face),.0,.68)));
    float ink=max(ticks,1.-smoothstep(.031,.049+aa*.184,min(hand,r-.045)));
    float trim=exp(-abs(r-.94)*38.);
    vec3 bezel=body*.547+gold*(.068+.49*glow)*trim;
    vec3 lit=gold*(.058+1.673*glow)*(1.-.982*ink)*(.928+.065*face.y);
    return mix(bezel,lit,1.-smoothstep(.846,.885+aa*.16,r));
  }
  if(kind==75&&abs(n.z)>.84){
    vec2 portal=q*coord.zw;
    float r=length(vec2(portal.x,max(.0,portal.y)));
    vec2 lattice=portal*vec2(.763,.388);
    float bars=max(seams(lattice.x,.054,aa*.663),seams(lattice.y,.061,aa*.344));
    float rays=seams(atan(portal.y,portal.x)*5.411,.067,aa*.784);
    bars=max(bars,rays*smoothstep(.0,1.,portal.y));
    vec3 hall=vec3(.024,.036,.051)+gold*(.24+1.03*cityVNoise(floor(lattice)))*glow;
    float depotFloor=smoothstep(-8.46,-6.69,portal.y);
    float rails=seams(portal.x*.787,.084,aa)*smoothstep(4.3,8.77,-portal.y);
    hall*=1.-.812*max(bars,rails);
    hall*=.55+.45*depotFloor;
    return mix(body+gold*glow*(.071+.25*exp(-1.41*abs(r-10.))),hall,1.-smoothstep(8.71,9.31,r));
  }
  if(kind==67||kind==72||kind==73||kind==71){
    bool glass=kind==71;
    bool dome=kind==67&&paint.y==13.;
    float cook=cityVNoise(plane*.212);
    float ridge=dome?atan(localPoint.x,localPoint.z)*5.72958:plane.x*(glass?.621:1.114);
    float line=seams(ridge,.037,aa*.743);
    float joint=seams(plane.y*(glass?.531:.317),.036,aa*.38);
    float rib=max(line,joint);
    float spec=pow(max(.0,dot(solarDisk,reflect(-v,n))),54.);
    vec3 env=cityMist(reflect(-v,n));
    if(glass){
      vec3 bevel=env*vec3(.134,.212,.253)+vec3(.048,.067,.083)+spec*cityKey()*.7;
      float end=abs(n.z);
      float arch=seams(atan(n.x,n.y)*5.72958,.049,aa*.62);
      float truss=max(arch,seams(p.z*.307,.036,aa*.4));
      float roof=mix(1.-.7*truss,1.-.83*rib,step(.56,end));
      bevel+=mix(vec3(1.,.693,.428),gold,end)*glow*(.076+.182*cook+.082*end);
      bevel+=vec3(.064,.091,.121)*smoothstep(.5,.99,n.y);
      return mix(body*.42,bevel,roof);
    }
    if(dome&&paint.z==28.&&p.z>437.){
      float line=seams((p.x+51.65)*.636,.052,aa*.674);
      return (body+vec3(.041,.069,.079)*(.83+.47*cook)+env*.11)*(.723+.78*line);
    }
    if(dome){
      float oxide=smoothstep(.388,.812,cook)*(.096+.17*(1.-n.y));
      vec3 brass=gold*(.071+light*.84+env*.29+spec*cityKey()*1.27+glow*.126);
      float facet=.5+.5*cos(6.283185*ridge);
      brass*=.812+.456*line+.174*facet-.117*joint;
      return mix(brass,vec3(.041,.157,.139)*(light+.19),oxide);
    }
    if(kind==73) {
      float edge=.51+.49*smoothstep(.0,.082,.5-max(abs(localPoint.x),abs(localPoint.z)));
      vec3 tar=mix(body,vec3(.127,.132,.153)*light,.38)*(.843+.312*cook-.264*rib);
      return (tar+env*(.047+.14*smoothstep(.57,.699,cook))+spec*cityKey()*.26)*edge;
    }
    return body*(.79+.32*cook-.18*line)+env*.089;
  }
  if(kind==76){
    // Weathered brick and cut stone on the studio frontage. Both pick
    // up the same cold sky as the glass, with a warm bounce at the jambs.
    if(paint.w==2.){
      vec2 plaza=p.xz-vec2(-51.65,497.);
      float pools=0.;
      for(int j=0;j<5;j++){
        vec2 light=vec2(8.29+4.57*float(j),5.051);
        vec2 delta=vec2(abs(plaza.x),plaza.y)-light;
        pools+=1./(1.+.197*dot(delta,delta));
        delta.y-=8.51;
        pools+=.49*exp(-1.88*dot(delta,delta));
      }
      float door=exp(-.31*max(plaza.y-1.,0.))*(1.-smoothstep(5.,10.,abs(plaza.x)));
      float wet=cityVNoise(plane*vec2(.737,1.28));
      float joints=max(seams(plane.x*.66,.016,aa*.72),seams(plane.y*1.09,.021,aa));
      vec3 c=body+vec3(.041,.055,.067);
      c+=glow*gold*(.6*door+.196*pools)*(.46+.812*wet);
      return c*(1.-.483*joints);
    }
    bool stone=paint.w>.5;
    float run=cityVNoise(plane*vec2(3.1,.157)+seed);
    float cap=clamp(.5+.53*n.z+.39*n.y-.22*n.x,.07,1.);
    float noise=.74+.34*run;
    float wet=pow(1.-max(.0,dot(n,v)),3.)*.43+.11*smoothstep(.57,.78,run);
    vec3 brick=brickFace(body,plane,seed,aa,!stone);
    float sill=mod(p.y+7.,3.5);
    float eaves=.74+.26*smoothstep(.14,.71,3.5-sill);
    vec3 blue=stone?vec3(.014,.021,.029):vec3(.016,.008,.006);
    vec3 sky=blue*hour.y*cap*noise;
    float rim=pow(max(.0,dot(normalize(vec3(-.41,.77,.32)),n)),1.6);
    vec3 glaze=vec3(.018,.029,.057)*hour.y*wet*(rim+.27);
    return (brick*(stone?.918:1.18)+sky)*eaves+glaze;
  }
  if(kind==66){
    vec3 ashlar=brickFace(body,plane,seed,aa,paint.y==11.);
    float lip=seams(plane.y*2.6,.074,aa*2.6);
    return ashlar*(1.-.22*lip);
  }
  return body;
}
`,_n=`attribute vec2 part;
attribute vec3 anchor,extent;
attribute vec2 angles;
attribute vec4 style;
uniform float cityTime;
varying vec3 place,normalW,local;
flat varying vec4 person;
flat varying vec2 piece;
mat2 turn(float a){
    float c=cos(a),s=sin(a);return mat2(c,s,-s,c);
}
void main(){
    vec3 p=position,n=normal;
    float bone=part.x;
    float index=style.z-11.;
    float beat=cityTime*(.91+.08*cos(2.74*index))+index*2.337;
    float breath=sin(beat*1.819);
    float glance=sin(.63*beat+sin(.961*beat));
    float attention=smoothstep(-.2,.6,cos(beat*.553+style.z));
    float shift=sin(.872*beat+.52*index);
    bool dress=style.w==1.;
    if(bone<6.){
        if(bone==1.){
            // Individual silhouettes are bound to each head. Keep the
            // eye line and neck pivot common across the three outfits.
            float crown=smoothstep(1.627,1.723,p.y);
            if(part.y==2.){
                float locks=smoothstep(.018,.086,p.z);
                float curl=sin(72.*p.x+41.*p.y)*cos(98.*p.z);
                float wave=sin(31.*p.y+20.*p.z+2.19*index);
                p.y+=crown*(.012+.016*sin(3.37*index)+.013*curl);
                p.x+=.017*crown*wave;
                if(index==0.||index==7.){
                    p.y-=locks*(index==0.?.163:.078);
                    p.z+=.042*locks;
                    p.x+=locks*(index==0.?-.042:.028);
                }
                if(index==3.)p.y=1.623+(p.y-1.623)*.873;
                if(index==6.)p.xz*=1.+.093*crown;
                if(index==8.)p.x+=.039*crown;
                n=normalize(n+.18*vec3(wave,curl,wave*curl)*crown);
            }
            p.x*=1.+.073*cos(1.816*index);
            float bob=.06+.067*glance+.042*attention*sin(beat*5.92);
            p.yz=vec2(1.487,0.)+turn(-bob)*(p.yz-vec2(1.487,0.));
            n.yz=turn(-bob)*n.yz;
            mat2 gaze=turn(.327*glance-.134*attention);
            p.xz=gaze*p.xz;
            n.xz=gaze*n.xz;
        }else if(bone>=2.){
            float side=mod(bone,2.)*2.-1.;
            bool drink=dress?side<0.:side>0.;
            float lift=pow(.5+.5*sin((.494+.082*sin(4.166*index))*beat+.891*index),12.);
            float pause=smoothstep(-.32,.53,cos(.37*beat+index));
            float hold=(.298+.513*pause)*(.5+.5*sin(1.68*index+beat*.273))*(1.-lift);
            if(index==1.||index==6.)lift*=.62;
            float tell=attention*smoothstep(.09,.923,sin(1.704*beat+side));
            float bend=drink?1.224+1.056*lift+.043*shift-.99*hold:.161+1.337*tell+.044*glance;
            float swing=drink?.177+.073*breath+.518*lift-.13*hold:.037+.18*tell+.071*breath;
            float angle=side*(drink?.063-.107*lift+.058*hold:.083+.17*tell);
            if(bone>=4.){
                if(part.y>=10.){
                    // Keep the drink level until the last part of the lift.
                    vec3 centre=vec3(((dress?.215:.249)-.042)*side,.756,-.044);
                    mat2 correction=turn(-swing-bend+.227*lift);
                    p.yz=centre.yz+correction*(p.yz-centre.yz);
                    n.yz=correction*n.yz;
                }
                p.yz=vec2(1.093,0.)+turn(bend)*(p.yz-vec2(1.093,0.));
                n.yz=turn(bend)*n.yz;
                float crossBody=-side*(drink?.262+.37*lift:-.124*tell);
                vec2 elbow=vec2((dress?.215:.249)*side,0.);
                p.xz=elbow+turn(crossBody)*(p.xz-elbow);
                n.xz=turn(crossBody)*n.xz;
            }
            vec2 shoulder=vec2((dress?.192:.211)*side,1.374);
            p.xy=shoulder+turn(angle)*(p.xy-shoulder);
            n.xy=turn(angle)*n.xy;
            p.yz=vec2(1.374,0.)+turn(swing)*(p.yz-vec2(1.374,0.));
            n.yz=turn(swing)*n.yz;
        }
        float weight=smoothstep(.822,1.347,position.y);
        if(bone>=2.)weight=1.;
        float lean=weight*(.043+.051*attention+.014*breath);
        mat2 tilt=turn(-lean);
        p.yz=vec2(.962,0.)+tilt*(p.yz-vec2(.962,0.));
        n.yz=tilt*n.yz;
        p.x+=weight*(.024*shift+.018*glance);
        p.y+=.0041*weight*breath;
        mat2 face=turn(weight*(.161*glance+.034*shift));
        p.xz=face*p.xz;
        n.xz=face*n.xz;
    }
    p*=extent;
    n/=extent;
    p.xz=turn(-angles.x)*p.xz;
    n.xz=turn(-angles.x)*n.xz;
    place=anchor+p;
    normalW=normalize(n);
    person=style;
    piece=part;
    local=position;
    gl_Position=projectionMatrix*viewMatrix*vec4(place,1.);
}
`,Un=`uniform vec3 tints[32];
varying vec3 place,normalW,local;
flat varying vec4 person;
flat varying vec2 piece;
void main(){
    float index=person.z-11.,part=piece.y;
    vec3 n=normalize(normalW);
    vec3 view=normalize(cameraPosition-place);
    float cosV=max(.0,dot(view,n));
    float silk=pow(1.-cosV,3.1);
    float melanin=fract(.372+index*.718);
    vec3 skin=mix(vec3(.135,.057,.028),vec3(.761,.438,.279),melanin);
    vec3 hair=mix(vec3(.017,.008,.006),vec3(.324,.188,.087),pow(fract(.837*index+.226),2.31));
    vec3 tint=tints[int(person.y)];
    float spec=.012;
    float rough=31.;
    float structure=1.;
    if(part==1.||part==14.){
        tint=skin;
        structure=.63+.37*smoothstep(1.498,1.561,local.y);
        if(piece.x>1.)structure=.91;
        if(piece.x==1.){
           vec2 a=(vec2(abs(local.x),local.y)-vec2(.035,1.607))*vec2(39.,75.);
           float brow=exp(-dot(a,a))*smoothstep(.066,.097,-local.z);
           structure*=1.-.41*brow;
           if(index==4.||index==6.||index==8.){
              float stubble=smoothstep(.0,.026,1.566+abs(local.x)*.411-local.y);
              stubble*=smoothstep(-.048,.016,-local.z)*smoothstep(1.498,1.522,local.y);
              tint=mix(tint,hair*.73,stubble*(index==4.?.73:.46));
           }
        }
        spec=.038;
    }else if(part==2.){
        tint=hair*(.77+.12*sin(202.*local.x+2.3*cos(19.*local.y)+1.8*sin(49.*local.z)));
        spec=.078;
        rough=19.;
    }else if(part==13.)tint=skin*vec3(.351,.153,.094);
    else if(part==9.){tint=vec3(.151,.081,.023);spec=.47;}
    else if(part==3.){
        tint=mix(vec3(.022,.026,.037),vec3(.135,.174,.239),fract(index*.476));
    }else if(part==4.||part==8.){
        tint=mix(vec3(.021,.013,.011),vec3(.133,.059,.029),fract(index*.324));
        spec=.071;
    }else if(part==5.){
        tint=person.w==2.?tint*.73:vec3(.79,.692,.523);
    }else if(part==6.)tint=vec3(.008,.006,.003);
    else if(part==7.)tint=mod(index,3.)==1.?vec3(.372):vec3(.024);
    else if(part==10.||part==11.){
        vec3 enamel=(index==1.||index==5.||index==0.)?vec3(.872,.751,.551):
            (index==2.||index==6.||index==4.)?vec3(.042,.129,.143):vec3(.431,.131,.046);
        tint=part==10.?mix(enamel,vec3(.51,.281,.079),smoothstep(.805,.812,local.y)):vec3(.072,.017,.002);
        spec=.56;
        rough=48.;
    }else{
        if(part==12.)tint*=vec3(.257,.342,.466);
        float crease=.956+.057*sin((local.y+.057*cos(16.*local.x))*49.);
        float fold=local.y*27.+.76*local.z*16.+sin(local.x*24.);
        float yarn=.901+.133*cityVNoise(vec2(local.x+local.z,local.y)*142.);
        float wrinkle=sin(fold)*sin(41.*local.x+local.y*7.3);
        tint*=crease*yarn*(.951+.175*wrinkle);
        n=normalize(n+vec3(.147*wrinkle,.083*cos(fold*1.73),.097*sin(41.*local.x)));
        if(piece.x<1.)structure*=.62+.38*(1.-smoothstep(1.264,1.459,local.y));
        if(piece.x>=2.&&piece.x<6.){
            float cuff=1.-smoothstep(.011,.021,abs(local.y-(person.w==1.?.991:.836)));
            tint=mix(tint,vec3(.71,.654,.521),cuff*.7);
        }
        if(index==2.||index==6.||index==3.){
            float ribbon=smoothstep(.31,.97,cos(98.*local.y+12.*local.x));
            tint=mix(tint,vec3(.68,.518,.34),ribbon*(index==2.?.22:.075));
        }
        if(person.w==0.&&piece.x==0.&&local.z>.052){
            float tailoring=abs(local.x)+.005*sin(17.*local.y);
            tint*=.74+.26*smoothstep(.0,.009,tailoring);
            float split=abs(local.y-1.294-.13*abs(local.x));
            tint*=.8+.2*smoothstep(.0,.01,split);
        }
        if(part==0.&&person.w==0.&&piece.x==0.&&local.z<-.069){
            float fold=abs(local.x)-.318*(local.y-1.127);
            float shirt=1.-smoothstep(-.01,.013,fold+.015);
            tint=mix(tint,vec3(.763,.662,.58),shirt);
            tint*=.75+.25*smoothstep(.0,.037,abs(fold-.033));
        }
    }
    vec3 lamp=vec3(23.79,22.47,109.38)-place;
    float k=max(.0,dot(n,normalize(lamp)));
    float falloff=3.79/(1.+dot(lamp,lamp));
    vec3 amber=vec3(1.42,.716,.339);
    vec3 light=vec3(.169,.228,.281)*(.64+.39*n.y);
    light+=amber*falloff*(.127+.773*k);
    vec3 opal=vec3(23.79,20.985,109.38)-place;
    light+=vec3(1.266,.635,.242)*(.073+max(.0,dot(n,normalize(opal))))/(.421+dot(opal,opal));
    vec3 q=place-vec3(23.79,19.763,109.38);
    vec3 edgeA=vec3(3.552,3.14,clamp(q.z,-3.3,3.3))-q;
    vec3 edgeB=vec3(clamp(q.x,-3.,3.),2.89,-3.884)-q;
    vec3 lampEdge=dot(edgeA,edgeA)<dot(edgeB,edgeB)?edgeA:edgeB;
    vec3 source=normalize(lampEdge);
    float amount=2.28/(.62+dot(lampEdge,lampEdge));
    light+=amber*amount*(.128+max(.0,dot(n,source))*.893);
    vec3 direction=normalize(vec3(-.84,.34,.438));
    vec3 reflected=vec3(.172,.239,.327)*(.22+max(.0,dot(n,direction)))*silk;
    vec3 c=light*tint*structure;
    c+=reflected*(part==2.?.38:.172);
    c+=silk*vec3(1.24,.689,.317)*max(.0,dot(n,source))*amount*(part==2.?.53:.211);
    c+=spec*amber*pow(max(.0,dot(normalize(view+normalize(lamp)),n)),rough);
    c*=.41+.59*smoothstep(.0,.459,local.y);
    gl_FragColor=vec4(cityAir(c,place),1.);
}
`,In=`attribute vec4 edge;
attribute vec2 part;
attribute vec3 anchor,extent;
attribute vec2 angles;
attribute vec4 style;
uniform float cityTime;
varying vec3 pWorld;
flat varying vec3 nWorld;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec3 localPoint;
varying vec3 localNorm;
varying float brake;
#ifdef POOL
  varying vec3 bounceRay;
  flat varying vec2 sunOffset;
#endif

/* TRAFFIC */
mat2 pivot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
  float yaw=angles.x;
  vec3 center=anchor;
  vec3 p=position*extent;
  vec3 normalLocal=normal;
  vec3 heading=vec3(-sin(yaw),0.,-cos(yaw));
  bool across=abs(heading.x)>.5;
  float timer=cityTime;
  brake=0.;
  if(style.x==17.){
    drive(center,heading,across,timer);
    #ifndef POOL
      // Alternate the familiar curved fastback with a squared wagon and
      // short urban roof. The four tyre contact patches stay fixed.
      float cabin=smoothstep(.036,.412,position.y);
      float model=mod(style.z,5.);
      if(part.y<=2.&&extent.y<2.){
        float rear=smoothstep(.07,.247,position.z);
        p.z+=cabin*extent.z*(model==1.?.109*rear:(model==2.?-.073*rear:.0));
        p.y+=cabin*extent.y*(model==1.?.073:model==3.?-.091:.0);
      }
    #endif
  }else if(style.x==51.){
    float travel=pedal(center,heading,timer);
    #ifndef POOL
      float crank=travel*1.471+style.z*.572;
      float bikePart=part.y;
      if(bikePart==63.){
        vec2 axle=vec2(.352,sign(position.z)*.537);
        p.yz=axle+pivot(-travel/.35)*(p.yz-axle);
      }
      if(bikePart>=66.&&bikePart<70.){
        float sway=.036*sin(crank);
        p.x+=sway*smoothstep(.94,1.49,p.y);
        if(bikePart==67.||bikePart==68.)p.z+=.024*cos(.492*crank);
      }else if(bikePart>=70.){
        float phase=crank+3.141593*mod(bikePart,2.);
        vec2 hip=vec2(.943,.164);
        vec2 foot=vec2(.293,.022)+.164*vec2(cos(phase),-sin(phase));
        vec2 d=foot-hip;
        vec2 knee=.5*(hip+foot)+normalize(vec2(-d.y,d.x))*sqrt(max(.0001,.449*.449-.25*dot(d,d)));
        if(bikePart>=74.)p.yz+=foot;
        else{
          vec2 a=bikePart<72.?knee:foot,b=bikePart<72.?hip:knee;
          vec2 tangent=normalize(b-a),side=vec2(-tangent.y,tangent.x);
          p.yz=mix(a,b,p.y+.5)+p.z*side;
          normalLocal.yz=mat2(tangent,side)*normal.yz;
        }
      }
    #endif
  }else if(style.x==18.){
    float speed=style.y==1.?22.86:26.55;
    if(across)center.x=mod(center.x+sign(heading.x)*timer*speed+1105.,2210.)-1105.;
    else center.z=mod(center.z+sign(heading.z)*timer*speed+1105.,2210.)-1335.;
  }else{
    float stride=(1.014+.00275*style.z);
    float phase=timer*stride/max(1.,style.w)+style.z*2.718;
    float segment=part.y;
    float side=1.-2.*mod(segment,2.);
    bool walking=style.w>0.;
    float sway=sin(phase)*style.w*5.6+style.z*.125;
    float gait=sin(sway)*abs(cos(phase));
    float hip=.447*gait*side;
    float talk=sin(timer*(1.247+.0017*style.z)+style.z*.284);
    float breathe=sin(.971*timer+style.z*1.74);
    if(style.x==52.){
      // A complete circuit has two straight runs and a semicircle at
      // each end. The derivative sets the yaw without reversing the walk.
      const float halfRun=30.;
      const float r=.442;
      const float bend=3.14159265*r;
      float loopLength=4.*halfRun+2.*bend;
      float rate=1.032+.0096*style.w;
      float s=mod(timer*rate+style.z*(loopLength/256.),loopLength);
      if(s<2.*halfRun){
        center.xz+=vec2(r,s-halfRun);yaw=3.14159265;
      }else if(s<2.*halfRun+bend){
        float t=(s-2.*halfRun)/r;
        center.xz+=vec2(r*cos(t),halfRun+r*sin(t));yaw=3.14159265-t;
      }else if(s<4.*halfRun+bend){
        center.xz+=vec2(-r,3.*halfRun+bend-s);yaw=0.;
      }else{
        float t=(s-4.*halfRun-bend)/r;
        center.xz-=vec2(r*cos(t),halfRun+r*sin(t));yaw=-t;
      }
      gait=sin(timer*rate*4.78+style.z*6.71);
      hip=.412*gait*side;
    }else if(walking){
      center+=heading*(style.w*sin(phase))+vec3(-heading.z,0.,heading.x)*(.47*cos(phase));
      yaw+=atan(.47*sin(phase),style.w*cos(phase));
    }else{
      yaw+=.127*talk;
      hip=(.019+.021*breathe)*side;
    }
    bool lower=segment==13.||segment==14.||segment==9.||segment==10.;
    bool arm=(segment>=3.&&segment<=6.)||segment==11.||segment==12.;
    float h=extent.y;
    if(style.x==53.&&segment>=15.){
      // The ferrule and hand share a shaft. The crown leans gently in
      // the same wind field as the street trees.
      float flutter=.061*breathe-.044;
      vec2 pivotPoint=vec2(.467*extent.x,.024*h);
      p.xy=pivotPoint+pivot(flutter)*(p.xy-pivotPoint);
      normalLocal.xy=pivot(flutter)*normalLocal.xy;
      p.xz=pivot(-.132*gait+.049*breathe)*p.xz;
    }else if(segment<=2.||arm){
      if(segment==1.||segment==2.){
        vec2 neck=vec2(.296*h,-.007);
        p.yz=neck+pivot(.071*breathe-.061)*(p.yz-neck);
        p.xz=pivot((walking?.083:.391)*talk)*p.xz;
      }
      if(arm){
        float bend=.252+.291*abs(gait),swing=-.671*hip;
        if(!walking){
          float beat=sin(timer*(.83+.0011*style.z)+.174*style.z+side);
          float gesture=smoothstep(.036,.862,beat);
          bend=.283+1.196*gesture+.141*talk;
          swing=.129+.167*gesture+.071*breathe;
          p.x+=side*gesture*.061*smoothstep(.011,.146,.254-position.y);
        }
        if(style.x==53.&&side>0.){
          swing=.076; bend=.623;
          if(segment==6.||segment==12.)p.z+=.039;
        }
        if(segment>4.){
          vec2 elbow=vec2(.069*h,-.023);
          p.yz=elbow+pivot(bend)*(p.yz-elbow);
        }
        vec2 shoulder=vec2(.228*h,.0);
        p.yz=shoulder+pivot(swing)*(p.yz-shoulder);
      }
      p.xz=pivot(-.132*gait+.049*breathe)*p.xz;
      p.x+=.028*position.y*(walking?gait:talk);
      p.y+=.0035*breathe;
    }else{
      if(lower){
        vec2 knee=vec2(-.251*h,.005);
        float recover=max(.0,cos(sway)*side*sign(cos(phase)));
        float bend=walking?-.066-.648*recover*recover:-.03;
        p.yz=knee+pivot(bend)*(p.yz-knee);
      }
      vec2 pelvis=vec2(-.043*h,0.);
      p.yz=pelvis+pivot(hip)*(p.yz-pelvis);
    }
    if(walking)p.y+=h*(.009-.033*abs(gait));
  }
  float c=cos(yaw),s=sin(yaw);
  mat3 basis=mat3(c,0.,-s,0.,1.,0.,s,0.,c);
  #ifdef POOL
    if(style.x==19.||style.x==53.){
      p.xz=position.xz*vec2(.921,1.13);
      p.y=.009-.5*extent.y;
    }else{
      p.xz*=style.x==51.?vec2(1.2,4.8):vec2(3.612,3.6);
      p.y=.011-center.y;
    }
  #endif
  pWorld=center+basis*p;
  #ifdef POOL
    bounceRay=((cameraPosition-pWorld)*basis)/extent;
    vec3 solar=vec3(-.345,.074,-.941)*basis;
    sunOffset=solar.xz*extent.y/(solar.y*extent.xz);
  #endif
  nWorld=normalize(basis*(normalLocal/extent));
  paint=style;
  surface=part;
  localPoint=position;
  localNorm=normal;
  gl_Position=projectionMatrix*viewMatrix*vec4(pWorld,1.);
}
`,On=`attribute vec4 edge;
attribute vec2 part;
attribute vec3 anchor,extent;
attribute vec2 angles;
attribute vec4 style;
uniform float cityTime;
varying vec3 pWorld,nWorld,localPoint;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec2 section;
varying vec3 localRay;
varying float brake;
/* TRAFFIC */
void main(){
  float c=cos(angles.x),s=sin(angles.x);
  mat3 basis=mat3(c,0.,-s,0.,1.,0.,s,0.,c);
  vec3 center=anchor;
  float travel=drive(center,-basis[2],abs(s)>.5,cityTime);
  vec3 p=position*extent;
  vec3 n=normal/extent;
  bool bus=part.x==3.;
  float ratio=bus?.38666667:.317;
  float r=ratio*extent.z;
  if(part.y>=84.&&part.y<=86.){
    float radius=extent.z*(bus?.058:.071325);
    float angle=-travel/radius;
    float cs=cos(angle),sn=sin(angle);
    mat2 spin=mat2(cs,sn,-sn,cs);
    vec2 hub=vec2(-.5*extent.y+radius,sign(position.z)*(bus?.313:.304)*extent.z);
    p.y=-.5*extent.y+(position.y+.5)*r;
    p.yz=hub+spin*(p.yz-hub);
    // A five millimetre contact patch keeps the faceted rolling circle
    // planted between adjacent tread vertices.
    p.y=max(-.5*extent.y,p.y-.0053);
    n.y=normal.y/r;
    n.yz=spin*n.yz;
  }else if(part.y==82.||part.y==83.){
    // Match the aspect correction on the arch. Ease it out at the waist.
    float b=1.-smoothstep(-.222,.006,position.y);
    p.y+=b*(position.y+.5)*(r-extent.y);
  }
  p.y-=.0429;
  pWorld=center+basis*p;
  nWorld=normalize(basis*n);
  paint=style;
  surface=part;
  section=edge.xy;
  localPoint=vec3(position.xy,part.y>=80.&&part.y<=83.?edge.z:position.z);
  localRay=((pWorld-cameraPosition)*basis)/extent;
  gl_Position=projectionMatrix*viewMatrix*vec4(pWorld,1.);
}
`,Bn=`uniform sampler2D topo,sunAtlas,innerAtlas;
uniform vec3 tints[32];
uniform float quality;
uniform vec2 cityPixels;
uniform mat4 projectionMatrix;
varying vec3 pWorld,nWorld,localPoint;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec2 section;
varying vec3 localRay;
varying float brake;

float box(vec2 p,vec2 size,float aa){
  vec2 d=abs(p)-size;
  return 1.-smoothstep(-aa,aa,max(d.x,d.y));
}
float band(float p,float radius,float k){return 1.-smoothstep(radius-k,radius+k,abs(p));}
float field(sampler2D atlas,vec2 uv){
  return dot(texture2D(atlas,uv).rg,vec2(255.,65280.));
}
float clearSky(vec3 p){
  vec3 h=normalize(cross(citySun,vec3(0.,1.,0.)));
  vec2 a=vec2(dot(p,h),dot(p,cross(h,citySun)));
  vec2 u=(a+vec2(130.,6.))/260.;
  if(max(abs(u.x-.5),abs(u.y-.5))<.499)
    return smoothstep(-.26,.26,dot(p,citySun)+256.+.16-field(innerAtlas,u)/80.);
  vec2 v=(a+vec2(1120.,400.))/vec2(2240.,1120.);
  return smoothstep(-.51,.51,dot(p,citySun)+2048.+.48-field(sunAtlas,v)/16.);
}

// Reflect the district height map. Once the ray meets a facade, resolve
// the spacing of warm rooms and dark uprights on that plane.
vec3 district(vec3 p,vec3 r,float gloss){
  float autumn=pow(max(0.,dot(r,citySun)),9.);
  vec3 sky=vec3(.26,.339,.431)*(.65+.54*r.y)+vec3(.59,.34,.17)*autumn;
  float seen=0.;
  if(r.y>.01){
    float d=9.;
    for(int i=0;i<6;i++){
      vec3 q=p+d*r;
      float y=field(topo,(q.xz+vec2(1152.,1584.))/vec2(2304.,2688.))/64.;
      float shadow=smoothstep(-2.,1.9,y-q.y)*(1.-seen);
      vec2 cell=vec2(.49*(q.x+q.z),q.y*.303);
      float glow=step(.838,cityRand2(floor(cell)));
      vec2 uv=abs(fract(cell)-.5);
      float gap=box(uv,vec2(.411,.326),.095);
      vec3 wall=vec3(.023,.034,.043)*(.46+.62*gap);
      wall+=vec3(.237,.138,.071)*glow*gap*gloss;
      sky=mix(sky,wall,shadow*.928);
      seen+=shadow;
      if(seen>.969||i>=3&&quality<2.)break;
      d*=1.74;
    }
  }
  vec3 ground=vec3(.024,.029,.034)*(.57+.43*max(0.,1.+r.y));
  return mix(ground,sky,smoothstep(-.03,.19,r.y));
}
// A dark dashboard, seat backs, pillars and silhouettes are behind
// the glass. They shift relative to the screen as the viewing angle changes.
float ellipsoid(vec3 q,vec3 d,vec3 radii){
  vec3 p=q/radii,v=normalize(d/radii);
  vec3 shortest=p+v*max(0.,-dot(v,p));
  return 1.-smoothstep(.69,1.31,dot(shortest,shortest));
}
vec3 inner(vec3 p,vec3 d,float random,float bus){
  vec3 q=p-vec3(0.,.072,mix(-.077,-.312,bus));
  vec3 r=vec3(.113,.209,.042);
  float seat=ellipsoid(q+vec3(.221,0.,.0),d,r)+ellipsoid(q-vec3(.221,.0,.0),d,r);
  float driver=ellipsoid(q-vec3(.207,.136,-.059),d,vec3(.058,.081,.028));
  driver+=ellipsoid(q-vec3(.212,.005,-.047),d,vec3(.128,.133,.034));
  float side=ellipsoid(q-vec3(-.211,.121,-.06),d,vec3(.064,.089,.037))*step(.59,random);
  vec3 through=p+d*max(.0,(-.093-p.y)/min(-.001,d.y));
  float dash=(1.-smoothstep(.015,.058,through.z+.204+.253*bus));
  vec3 back=mix(vec3(.018,.034,.04),vec3(.056,.051,.039),random);
  back*=.44+.56*clamp(.94-abs(through.x),0.,1.);
  vec3 inside=mix(back,vec3(.005,.009,.013)+vec3(.009,.014,.022)*fract(random*23.),clamp(max(dash,seat),0.,1.));
  return mix(inside,vec3(.002,.004,.006),clamp(side+driver,0.,1.));
}
void main(){
  vec3 p=localPoint,a=abs(p),q=pWorld;
  vec3 n=normalize(nWorld),v=normalize(cameraPosition-q);
  float N=clamp(dot(n,v),0.,1.);
  float edge=pow(1.-N,5.);
  float k=clamp(length(fwidth(p))*.53,.002,.056);
  float w=surface.x,part=surface.y;
  float sun=clearSky(q)*(1.-hour.y);
  // The thin lamp return and centre stop strip become subpixel before
  // the main housings. Carry unresolved energy on the paired lights.
  float pitch=2.*length(q-cameraPosition)/(projectionMatrix[1][1]*cityPixels.y);
  float resolve=1.-smoothstep(.018,.117,pitch);
  float lamps=(.24+.76*hour.z)*(1.-hour.w);
  float rnd=cityRand2(vec2(paint.z,paint.y)+.879);
  float contact=mix(.314,1.,smoothstep(.07,.71,q.y));
  vec3 natural=courtyard(q,n,vec3(.105,.132,.223)*(.692+.347*n.y))*contact;
  vec3 key=mix(vec3(3.14,.961,.241),vec3(2.78,2.54,2.23),hour.x)*max(0.,dot(n,citySun))*sun;
  vec3 light=natural+key;
  vec3 R=reflect(-v,n);
  vec3 mirror=district(q,R,.85);
  float solar=max(0.,dot(R,citySun));
  float spread=1.+min(35.,19.*dot(fwidth(R),fwidth(R)));
  mirror+=vec3(8.94,3.18,.67)*sun*(pow(solar,94./spread)/spread+.088*pow(solar,9.));
  vec3 base=tints[int(paint.y+.5)];
  base*=.61+.55*rnd;
  // The clearcoat rides over a thin coloured metallic layer.
  vec3 metal=base*light*(.91+.19*rnd)+mirror*(.065+.41*edge+.23*base);
  vec3 glass=vec3(.0027,.0058,.0081)+mirror*vec3(.57,.659,.707)*(.124+.116*rnd+.56*edge);
  if(part==80.||part==81.)glass+=inner(p,normalize(localRay),rnd,step(2.5,w))*(.782-.48*edge);
  vec3 alloy=vec3(.17,.19,.206)*light+mirror*.64;
  vec3 trim=vec3(.021,.024,.029)*light+.041*mirror;
  vec3 tint=metal;
  bool ute=w==1.,van=w==3.,sport=w==0.;
  float front=van?-.482:ute?-.285:sport?-.279:-.258;
  float back=van?.489:ute?.455:sport?.39:.339;
  float slope=van?.117:ute?.177:sport?.196:.176;
  float tail=van?.043:ute?.119:sport?.249:.164;
  if(part==80.){
    float bonnet=p.z-front,lid=back-p.z;
    float z=bonnet<lid?bonnet/slope:lid/tail;
    float width=van?.427:.365+.047*(1.-z);
    float screen=box(vec2(a.x,z-.514),vec2(width,.403),k*1.9);
    float rubber=box(vec2(a.x,z-.514),vec2(width+.018,.449),k*1.7);
    float moon=box(vec2(a.x,p.z-.013),vec2(.268,.093),k);
    // Rear defroster, wipers and two panel seams are seen edge-on.
    if(p.z>0.)glass+=.027*band(fract(z*11.)-.5,.04,.14)*mirror;
    if(p.z<0.){
      glass*=1.-.638*band(z-.198-fract((p.x+.37)*2.98)*.113,.016,.016+k*1.3);
      float visor=smoothstep(.644,.867,z);
      glass*=1.-.51*visor;
      glass*=1.-.764*box(vec2(a.x,z-.772),vec2(.052,.032),k*1.74);
    }
    if(rnd<.512&&!van&&z>.986){screen=max(screen,moon);rubber=max(rubber,moon);}
    float groove=band(a.x-.323-.068*abs(p.z),.0042,k)*(1.-smoothstep(-.31,-.27,p.z));
    tint=mix(mix(metal,trim,max(rubber,groove)),glass,screen);
    tint+=band(a.x-.278,.029,.03)*vec3(.23,.21,.195)*mirror*step(p.z,front);
    if(p.z>back-.018)tint+=vec3(3.91,.051,.027)*brake*lamps*(.042+.958*resolve)*box(vec2(a.x,p.z-back+.009),vec2(.148,.006),k);
  }else if(part==81.){
    float window=box(vec2(p.z-.5*(front+back),section.x-.475),vec2((back-front)*.5-.048,.447),k*2.);
    float frame=band(p.z-.026,.017,k);
    if(van)frame=max(frame,band(fract((p.z+.05)*4.)-.5,.052,k*5.));
    if(ute)frame=max(frame,band(p.z-.235,.019,k));
    float chrome=band(section.x-.917,.048,k*3.);
    tint=mix(metal,mix(glass,trim,frame),window);
    tint+=alloy*chrome*window*.63;
  }else if(part==82.){
    float panel=band(p.z-.025,.0039,k)+band(p.z+.204,.0039,k)+band(p.z-.253,.0042,k);
    float guards=band(section.x-.875,.051,.059);
    float latch=box(vec2(abs(p.z-.116)-.108,p.y+.009),vec2(.022,.008),k);
    float border=(1.-smoothstep(-.331,-.24,p.y))*band(p.z,.229,k);
    tint=mix(metal,trim,clamp(.83*panel+.63*guards+.764*border,0.,1.));
    tint+=latch*alloy;
    float wheel=length(vec2((a.z-(van?.313:.304))/(van?.069:.082),(p.y+(van?.35:.275))/(van?.179:.254)));
    tint+=smoothstep(.71,1.,wheel)*band(wheel-1.03,.043,k*6.)*mirror*.31;
    float wrap=smoothstep(.438,.483,a.z)*band(p.y+(p.z<0.?.112:.066),.024,k*1.4);
    tint+=lamps*wrap*(.061+.939*resolve)*(p.z<0.?vec3(2.33,1.86,1.37):vec3(2.74,.061,.026)*(.26+.74*brake));
  }else if(part==83.||part==90.){
    tint=vec3(.002,.0024,.0025);
  }else if(part==84.){
    tint=trim*mix(.38,.77,section.x);
  }else if(part==85.){
    tint=alloy*(.8+.41*brake);
  }else if(part==86.){
    float spokes=rnd<.45?7.:12.;
    float blade=band(fract(section.y*spokes+.19*section.x)-.5,.126,.132+k*5.);
    tint=mix(trim,alloy,clamp(blade+smoothstep(.56,.77,section.x),0.,1.));
  }else if(part==87.){
    bool ahead=p.z<0.;
    float high=ahead?-.111:-.079;
    float line=p.y-high-(a.x-.351)*(ahead?.21:.057);
    float socket=box(vec2(a.x-.338,line),vec2(.114,.051),k);
    float filament=box(vec2(a.x-.341,line),vec2(.083,.022),k);
    float accent=box(vec2(a.x-.411,line+.026),vec2(.016,.042),k);
    float bridge=box(vec2(a.x,line),vec2(.264,.009),k);
    float grille=box(vec2(a.x,p.y+.231),vec2(ahead?.294:.213,.093),k*1.42);
    vec3 slats=trim+alloy*.158*band(fract(p.x*28.)-.5,.091,.108);
    float plate=box(vec2(a.x,p.y+.25),vec2(.101,.041),k);
    float mould=band(p.y+.343,.021,k);
    vec3 bulb=ahead?vec3(10.79,9.44,8.27):vec3(9.36,.137,.048)*(.236+.804*brake);
    tint=mix(metal,slats,grille*(ahead?.988:.411));
    tint=mix(tint,trim,max(socket,mould));
    tint=mix(tint,light*vec3(.957,.913,.796),plate);
    tint+=lamps*bulb*(.013+.815*resolve)*(filament+.626*accent+.071*socket+bridge*(ahead?(sport?.073:.008):.302));
    tint+=vec3(.821,.219,.023)*resolve*box(vec2(a.x-.402,line-.031),vec2(.048,.008),k);
  }else if(part==88.){
    tint=mix(metal,alloy,step(.26,R.y));
  }else{
    tint=alloy*.56;
    if(part==7.)tint*=.62+.38*step(.5,fract(a.z*63.));
  }
  vec3 parked=exterior(min(tint,vec3(.057,.061,.073)));
  gl_FragColor=vec4(cityAir(mix(tint,parked,smoothstep(.162,1.,hour.w)),q),1.);
}
`,be=`// The same analytic motion is used on the paint, light pool and distant hull.
float drive(inout vec3 center,vec3 heading,bool across,float timer){
    // 24 s signal cycle, opposing green phases with an all-red interval.
    // The analytic solution keeps queued vehicles stable on reverse scrubs.
    vec2 waves=vec2(24./23.,24./27.);
    vec2 street=floor((anchor.xz-vec2(0.,51.)+heading.xz*((across?23.54:15.861)+7.63*style.w))/94.+.5);
    float period=24.+dot(heading.xz,waves);
    float sideDelay=fract(abs(across?anchor.z:anchor.x)*.4213)*.83;
    float tick=timer+(across?12.:0.)-.282*style.w-dot(street,waves)-sideDelay-style.z*.00079;
    float partway=clamp(mod(tick,period)/10.217,0.,1.);
    float travel=94.*(floor(tick/period)+partway*partway*(3.-2.*partway));
    travel+=.85*sin(style.z*.91);
    brake=smoothstep(.584,.779,partway)+(.93-.93*smoothstep(.0,.053,partway));
    if(across)center.x=mod(center.x+sign(heading.x)*travel+1081.,2162.)-1081.;
    else center.z=mod(center.z+sign(heading.z)*travel+1500.,2538.)-1500.;
    return travel;
}

float pedal(inout vec3 center,vec3 heading,float timer){
    // The green wave runs through both cycle tracks. A small lateral
    // difference between pairs lets the second rider follow the first.
    float row=floor((anchor.z-51.)/94.+.5);
    float period=24.+heading.z*(24./27.);
    float t=(timer-row*(24./27.)-1.57*style.w+style.z*.0019-.276+.636*sin(row*4.22+heading.z*5.1))/period;
    float f=fract(t);
    float travel=94.*(floor(t)+mix(f,f*f*(3.-2.*f),.148));
    center.z=mod(center.z+sign(heading.z)*travel+1500.,2538.)-1500.;
    center.x+=.089*sin(.142*travel+style.z);
    return travel;
}
`,En=`uniform float clock,circuit;
attribute vec2 patina;
#ifdef USE_INSTANCING
attribute vec4 tint;
#endif
varying vec3 world,facing,local;
varying vec2 tex;
flat varying float tag,variation;
varying vec3 variety;
mat2 twist(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
  float t=clock;
  tag=floor(255.*patina.x+.5);
  variation=patina.y;
  vec3 p=position,n=normal;
  local=p;tex=uv;
  variety=vec3(.0);
  #ifdef USE_INSTANCING
    // A closed three-dimensional school. The three lanes have their own
    // heights, stroke phases and speeds. Tangents orient the full animal
    // even at the narrow ends of a turn.
    float lane=floor(tint.y*2.+.5);
    float heading=lane==1.?-1.:1.;
    float phase=6.2831853*tint.x;
    float root=t*(.236+lane*.047)+lane*1.98+.08*sin(t*.528+lane)+circuit*.37;
    float a=heading*root+phase;
    float roll=.062*sin(t*2.78+phase);
    float w=.914-.037*lane;
    vec3 home=vec3(-.179+w*sin(a),-.321+.182*lane+.027*sin(t*1.127+phase+lane),
                  -1.298+.189*cos(a));
    vec3 dir=normalize(vec3(w*cos(a),0.,-.189*sin(a))*heading);
    mat3 turn=mat3(dir,vec3(0.,1.,0.),cross(dir,vec3(0.,1.,0.)));
    float beat=t*(9.37+tint.z*2.8)+tint.w*19.+.39*sin(t*1.77);
    float g=smoothstep(.09,.598,-p.x+.132);
    float wave=.53*g*sin(beat+5.32*p.x);
    if(tag==36.){
      float press=.423*sin(beat*.67+1.21)+.162;
      p.yz=twist(sign(p.z)*press)*p.yz;
      n.yz=twist(sign(p.z)*press)*n.yz;
    }
    p.xz=twist(wave)*(p.xz-vec2(.048,0.))+vec2(.048,0.);
    n.xz=twist(wave)*n.xz;
    p.yz=twist(roll)*p.yz;n.yz=twist(roll)*n.yz;
    float size=instanceMatrix[0][0];
    p=home+turn*p*size;
    n=turn*n;
    variety=tint.zwy;
  #else
    if(tag==13.)p.x+=.037*sin(p.y*6.+t*1.722+variation*5.31)*uv.y*uv.y;
    if(tag==41.){
      float u=fract(uv.x+t*(.294+.071*variation));
      p.y=p.y-uv.x-.538+.789*u;
      p.x+=.018*sin(t*3.+u*10.+8.6*variation);
    }
    if(tag==43.)p.y+=.006*sin(13.*p.x+t*5.3)+.003*cos(73.*p.z+t*8.2);
  #endif
  world=p;
  facing=n;
  if((tag>=11.&&tag<=13.)||(tag>=31.&&tag<=41.)){
    // Approximate the apparent depth through a planar air-water boundary.
    vec2 slope=(cameraPosition.xy-p.xy)/max(.001,cameraPosition.z-p.z);
    float index2=1.333*1.333;
    float reach=inversesqrt(index2+(index2-1.)*dot(slope,slope));
    p.z=-.917+(p.z+.917)*reach;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Gn=`uniform float clock,circuit;
varying vec3 world,facing,local;
varying vec2 tex;
flat varying float tag,variation;
varying vec3 variety;
float random(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.11369,.15731,.17135));
  p3+=dot(p3,p3.yzx+19.19);
  return fract((p3.x+p3.y)*p3.z);
}
float flecks(vec2 q){
  vec2 i=floor(q),f=fract(q);
  f=f*f*(3.-2.*f);
  return mix(mix(random(i),random(i+vec2(1,0)),f.x),mix(random(i+vec2(0,1)),random(i+1.),f.x),f.y);
}
float ripple(vec2 q,float time){
  float a=sin(q.x*17.3+time*1.709+cos(q.y*11.+time));
  float b=sin(q.y*25.6+time*.83+sin(q.x*9.7-time));
  float c=sin((q.x+q.y)*15.8+.86*time);
  return pow(max(.0,1.-abs(a+b+c)*.7),3.);
}
vec3 lamp(vec3 p,vec3 n){
  vec3 d=vec3(1.486,.05,-1.19)-p;
  return vec3(.752,.338,.127)*(.143+max(dot(n,normalize(d)),.0))/(.36+dot(d,d)*2.24);
}
void main(){
  vec3 p=world,n=normalize(facing),view=normalize(cameraPosition-p);
  if(!gl_FrontFacing)n=-n;
  float t=clock;
  float edge=pow(1.-clamp(dot(n,view),0.,1.),3.);
  vec3 r=reflect(-view,n);
  float u=clamp((p.y+.601)/.904,0.,1.);
  float caustic=ripple(p.xz+vec2(-.17,.094)*p.y,t);
  vec3 colour=vec3(.0);
  float alpha=1.;
  if(tag>=31.&&tag<=37.){
    // Colour islands cross several rows of overlapping reflective scales.
    float brush=flecks(local.xy*vec2(5.,8.)+variety.xy*23.);
    float motley=smoothstep(.273,.481,brush+.21*variety.x);
    vec3 persimmon=mix(vec3(1.,.115,.017),vec3(1.,.489,.052),variety.y);
    vec3 ivory=vec3(.974,.844,.621);
    vec3 pigment=mix(ivory,persimmon,motley);
    if(variety.z<.1)pigment=mix(pigment,ivory,.47);
    if(variety.x<.19)pigment*=mix(vec3(.057,.167,.176),vec3(1.),smoothstep(.215,.492,brush));
    float belly=1.-smoothstep(-.117,-.014,local.y);
    pigment=mix(pigment,ivory,belly*.39);
    vec2 uv=local.xy*vec2(26.,33.);
    uv.x+=.5*mod(floor(uv.y),2.);
    vec2 flake=fract(uv)-.5;
    float lip=exp(-57.*abs(flake.x+flake.y*flake.y*.921-.04));
    float scale=lip*(1.-smoothstep(.109,.21,local.x));
    if(tag==32.)pigment=vec3(.832,.523,.194);
    if(tag==33.||tag==34.)pigment=vec3(.004,.007,.009);
    if(tag>=35.){
      float vein=pow(max(.0,cos(tex.x*41.+tex.y*1.74)),6.);
      pigment=mix(pigment,persimmon,.28)*(.812+.291*vein);
      if(tag==37.)pigment=mix(pigment,ivory,.26*tex.y);
    }
    float shine=pow(max(.0,dot(r,normalize(vec3(-.61,.823,.293)))),25.);
    float key=.631+.42*max(.0,n.y)+.117*u+.324*caustic;
    colour=pigment*key*vec3(1.16,1.05,.922);
    colour+=vec3(.923,.974,1.)*(shine*(tag==33.?2.11:.32)+.076*edge+.074*scale);
    colour=mix(colour,vec3(.018,.252,.264),clamp((-p.z-.947)*.359,.0,.269));
  }else if(tag==41.){
    colour=vec3(.524,1.02,.91)*(.33+.667*edge+.859*pow(max(.0,r.y),4.));
    alpha=clamp(.131+.574*edge,.0,.676);
  }else if(tag==42.){
    float line=.26+.006*sin(p.x*13.+t*5.3)+.003*cos(73.*p.z+t*8.2);
    float film=exp(-146.*abs(line-p.y));
    float border=1.-smoothstep(.001,.025,min(tex.x,1.-tex.x));
    colour=vec3(.179,.661,.631)*(.581+.483*u)+lamp(p,n);
    alpha=.036+.076*edge+.23*border+.327*film;
  }else if(tag==43.){
    colour=vec3(.239,.744,.764)*(.989+.738*ripple(p.xz,t));
    alpha=.334;
  }else if(tag>=11.&&tag<=13.||tag==15.||tag==16.){
    if(tag==11.||tag==12.){
      float gravel=flecks(p.xz*183.);
      vec3 pebble=mix(vec3(.044,.051,.049),vec3(.444,.322,.189),variation);
      if(tag==12.)pebble=vec3(.14,.139,.096);
      colour=pebble*vec3(.537,1.048,1.078)*(.536+.47*gravel)*(.67+.431*n.y+.557*caustic);
    }else if(tag==13.){
      float vein=exp(-94.*abs(tex.x-.5));
      vec3 emerald=mix(vec3(.009,.094,.048),vec3(.164,.391,.069),variation);
      colour=emerald*(.067+.924*tex.y)*(.57+.347*abs(n.y)+.42*caustic+.33*vein);
      colour+=vec3(.018,.048,.038);
    }else{
      float wave=ripple(vec2(p.x,p.z+p.y*.164),t);
      float shafts=flecks(vec2(p.x*7.+p.y*.947+t*.116,p.y*1.297));
      float halo=exp(-8.11*max(.0,.293-p.y));
      vec3 deep=vec3(.0037,.053,.061);
      colour=mix(deep,vec3(.022,.49,.516),u*u)*(.423+.728*shafts+.059*wave);
      colour+=vec3(.323,.827,.722)*halo*(.426+.514*wave);
      if(tag==15.)colour*=.86+.18*edge;
    }
  }else{
    float dust=variation*.26+.56+flecks(p.xy*23.)*.18;
    float grain=flecks(vec2(3.19*p.x+.21*tanh(p.z),79.*p.y+42.*p.z));
    vec3 albedo=vec3(.055,.041,.034);
    if(tag==1.)albedo=vec3(.281,.131,.069)*(.583+.523*grain+.127*dust);
    if(tag==2.)albedo=vec3(.396,.296,.217);
    if(tag==5.)albedo=mix(vec3(.143,.081,.058),vec3(.68,.583,.431),variation);
    if(tag==6.)albedo=vec3(.486,.34,.273)*dust;
    if(tag==14.)albedo=vec3(.054,.064,.073);
    if(tag==14.&&p.y>.274&&n.y<-.5){
      float streak=exp(-8.*abs(p.z+1.331))+exp(-24.*abs(p.z+1.056));
      albedo=vec3(.127,.33,.346)*(.27+.76*streak);
    }
    if(tag==18.)albedo=vec3(.319,.281,.242);
    vec3 fill=vec3(.156,.109,.078)*(.54+.47*max(.0,n.y));
    float spill=exp(-3.67*max(.0,abs(p.x+.179)-1.26)-2.217*abs(p.z+1.28));
    fill+=vec3(.042,.273,.297)*spill*(.23+.29*grain);
    colour=albedo*(lamp(p,n)+fill);
    if(tag==8.)colour=vec3(2.37,1.201,.499)*(.891+.113*grain+.12*edge);
    if(tag==9.)colour=vec3(.56,1.41,1.294);
    if(tag==10.)colour=vec3(.2,.87,.49)*(.2+variation);
    if(tag==14.&&p.y>.274&&n.y<-.5)
       colour+=vec3(.017,.18,.174)*(.83+.71*ripple(p.xz,t));
    if(tag==2.||tag==14.)colour+=vec3(.118,.188,.199)*(.09+edge*.84+.324*max(.0,r.y));
    if(tag==18.)colour+=vec3(.108,.075,.053)*(.67+.33*n.y);
  }
  gl_FragColor=vec4(colour,alpha);
}
`;async function Kn(i,o){const e=i.renderer,t=new Le,n=new Ne,s={value:0},r={value:0},a=new N(-4.6,47.09,.0455),u=new N(2.007,1.4725,.013),m=new Fe(a.clone().sub(u),a.clone().add(u)),y=new K,f=new ge,c=new N,p={value:null},l={value:0},d={value:new ie},h=[368,592,928,1216,1616,2112][i.quality],g=Math.ceil(h*u.y/u.x),b=new ke(h,g,{type:e.extensions.has("EXT_color_buffer_float")?ze:ce,minFilter:U,magFilter:U,generateMipmaps:!1});b.texture.name="The office beyond the glass",b.scissorTest=!0,t.name="After hours";for(const k of await sn(i,"city/aquarium")){const z=k.name==="vitreous",q=new R({uniforms:{clock:s,circuit:r},vertexShader:En,fragmentShader:Gn,side:Y,transparent:z,forceSinglePass:!0,depthWrite:!z}),S=rn(k,q);S.frustumCulled=!1,t.add(S)}t.visible=!1,o.add(t);function x(k){p.value=null,l.value=0;const z=k.camera,q=n.position.copy(z.position).sub(a);if(q.z<.013||q.length()>=62)return;const S=T(1.18,1.91,z.zoom)*T(.89,.972,-z.getWorldDirection(c).dot(q)/q.length()),A=1-T(.627,.68,k.u)*(1-S);if(A<.001||(y.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),!f.setFromProjectionMatrix(y).intersectsBox(m)))return;const M=q.length(),P=1-T(32,62,M);if(P<1e-4)return;const j=Math.abs(k.height*z.projectionMatrix.elements[5])*u.x/M,F=Math.min(h,Math.max(154,Math.ceil(j*1.37))),O=Math.min(g,Math.ceil(F*u.y/u.x));b.viewport.set(0,0,F,O),b.scissor.set(0,0,F,O),d.value.set(F/h,O/g,.5/h,.5/g),n.near=q.z,n.far=q.z+8,n.projectionMatrix.makePerspective(-u.x-q.x,u.x-q.x,u.y-q.y,-u.y-q.y,n.near,n.far),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.updateMatrixWorld(),s.value=k.time,r.value=Math.sin(k.loop*2.39996323);const Q=e.getRenderTarget();try{t.visible=!0,e.setRenderTarget(b),e.clear(),e.render(t,n)}finally{t.visible=!1,e.setRenderTarget(Q)}p.value=b.texture,l.value=P*A}return{update:x,uniforms:{office:p,officeWeight:l,officeRegion:d},dispose:()=>b.dispose()}}function Me(i,o){const e=new le(new Float32Array(o*8),8),t=new X(new Uint8Array(o*4),4,!1);e.setUsage(re),t.setUsage(re),i.setAttribute("anchor",new W(e,3,0)),i.setAttribute("extent",new W(e,3,3)),i.setAttribute("angles",new W(e,2,6)),i.setAttribute("style",t),i.instanceCount=0;let n=0;const s=e.array,r=t.array;return{put(a,u){const m=n++;for(let y=0;y<8;y++)s[m*8+y]=a.a[u*8+y];for(let y=0;y<4;y++)r[m*4+y]=a.b[u*4+y]},finish(){i.instanceCount=n,n&&(e.clearUpdateRanges(),e.addUpdateRange(0,8*n),t.clearUpdateRanges(),t.addUpdateRange(0,4*n),e.needsUpdate=!0,t.needsUpdate=!0),n=0}}}function Yn(i,o,e){const t=[0,0,0,0],n=o.batches.filter(m=>m.form===6||m.form===7||m.form===10).map(({mesh:m,form:y})=>{const f=m.geometry,c=f.getAttribute("anchor").data.array,p=f.getAttribute("style").array,l=f.instanceCount,d={form:y,a:c,b:p,count:l},h=Me(f,l),g=Array.from({length:l},(b,x)=>{const k=c[8*x],z=c[8*x+2],q=c[8*x+6],S=Math.abs(Math.sin(q))>.5,A=(S?Math.sin(q):Math.cos(q))>0?-1:1,M=p[4*x+2],P=p[4*x+3],j=y===7?3:M%5===1?1:M%5===2?2:0;y!==10&&t[j]++;const F=A*((S?23.54:15.861)+7.63*P),O=Math.round((k+(S?F:0))/94),Q=Math.round((z-51+(S?0:F))/94),pe=Math.abs(S?z:k)*.4213%1,de=(S?12:0)-P*.282-O*(24/23)-Q*(24/27)-pe*.83-M*79e-5,ne=24+A*24/(S?23:27),ve=.85*Math.sin(M*.91);return{x:k,z,sign:A,across:S,phase:de,period:ne,shift:ve,shape:j}});return{source:d,distant:h,lines:g}});if(o.coachwork.length!==4)throw Error("Regenerate the city with the current coachwork");const s=o.coachwork.map((m,y)=>{const f=Me(m,t[y]),c=new L(m,e);return c.frustumCulled=!1,c.renderOrder=-4,c.name=["Fastback","Estate","Saloon","Minibus"][y],i.add(c),{car:c,group:f}}),r=new se,a=new se;r.radius=4.25;function u(m,y,f,c,p){a.radius=9.5+Math.abs(m.time)*27e-6;const l=m.camera.position,d=[73,91,107,128,164,190][m.quality],h=d*d-l.y*l.y;for(const{source:g,distant:b,lines:x}of n){for(let k=0;k<x.length;k++){const z=x[k],q=m.time+z.phase,S=Math.floor(q/z.period),A=Math.min(1,(q-S*z.period)/10.217),M=z.sign*(94*(S+A*A*(3-2*A))+z.shift);let P=z.x,j=z.z;z.across?(P+=M,P-=2162*Math.floor((P+1081)/2162)):(j+=M,j-=2538*Math.floor((j+1500)/2538));const F=(P-l.x)**2+(j-l.z)**2;if(c&&p&&(F>59536||g.form===10))continue;if(r.center.set(P,1,j),!c&&g.form!==10&&F<h&&y.intersectsSphere(r)){s[z.shape].group.put(g,k);continue}a.center.copy(r.center),((z.across?1081-Math.abs(P)<a.radius:Math.min(1038-j,j+1500)<a.radius)||!c&&y.intersectsSphere(a)||f&&(!p||F<59536)&&f.intersectsSphere(a))&&b.put(g,k)}b.finish()}for(const{group:g,car:b}of s)g.finish(),b.visible=b.geometry.instanceCount>0}return{update:u,hide(){for(const{car:m}of s)m.visible=!1}}}function Hn(i,o){const e=[];for(const{mesh:r,form:a}of i){if(a!==0)continue;const u=r.geometry,m=u.getAttribute("style"),y=u.getAttribute("anchor"),f=u.getAttribute("extent");for(let c=0;c<u.instanceCount;c++){const p=m.getX(c);if(p!==14&&p!==23)continue;const l=y.getX(c),d=y.getY(c),h=y.getZ(c);if(Math.abs(l)>890||h<-455||h>1050)continue;const g=Math.max(f.getX(c),f.getY(c),f.getZ(c)),b=m.getY(c),x=m.getW(c)===6&&d<12,k=b===24||b===10,z=m.getW(c)===2&&b===20&&d>23&&h>490&&h<502;!x&&!k&&!z&&(d>14||g<.27||g>3.6)||e.push(l,d,h,x?0:k?1:z?2:3)}}const t=new H;t.setAttribute("position",new I([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),t.setAttribute("source",new X(new Float32Array(e),4)),t.instanceCount=e.length/4;const n=new R({uniforms:o,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ve,vertexShader:`
      attribute vec4 source;
      uniform vec2 cityPixels;
      uniform vec4 hour;
      uniform float cityTime;
      varying vec2 cell;
      varying vec3 tint;
      void main(){
        vec4 p=viewMatrix*vec4(source.xyz,1.);
        float range=length(p.xyz);
        bool beacon=source.w==1.;
        float district=smoothstep(.07,.83,1.-hour.x)*(1.-smoothstep(.03,.95,hour.w));
        float spread=smoothstep(14.,48.,range)*(1.-smoothstep(758.,1620.,range));
        if(p.z>=-.01||spread*district<.0001){
          gl_Position=vec4(2.,2.,2.,1.);return;
        }
        float ppm=.5*cityPixels.y*projectionMatrix[1][1]/max(1.,-p.z);
        float size=clamp(.83*ppm,.91,5.9);
        float spot=source.w==0.?1.28:beacon?.51:source.w==2.?.13:.52;
        float dim=(.62+.38*smoothstep(.0,.27,ppm))*(1.-.77*smoothstep(4.,17.,ppm));
        tint=(beacon?vec3(1.,.056,.012):vec3(1.,.341,.073))*spot*dim*district*spread;
        if(beacon)tint*=.49+.67*smoothstep(.436,.961,sin(2.13*cityTime+source.x*.66));
        cell=position.xy*6.;
        // Bring the footprint just outside its own housing, retaining
        // depth occlusion from trees, neighbouring blocks and vehicles.
        p.xyz*=1.-min(1.4,.26+.49/ppm)/range;
        gl_Position=projectionMatrix*p;
        gl_Position.xy+=cell*(2.*size)*gl_Position.w/cityPixels;
      }`,fragmentShader:`
      varying vec2 cell;
      varying vec3 tint;
      void main(){
        float r=dot(cell,cell);
        float glareKernel=exp(-1.51*r)+.237*exp(-.296*r)+.042*exp(-.095*r);
        gl_FragColor=vec4(tint*glareKernel,1.);
      }`}),s=new L(t,n);return s.name="Promenade lamps and rooftop beacons",s.frustumCulled=!1,s.renderOrder=3,s}function Xn(i,o,e=!1){const t=new H;for(const m of["anchor","extent","angles","style"])t.setAttribute(m,i.getAttribute(m));const n=[],s=[],r=[];for(const m of[-1,1])for(const y of e?[0]:[-1,1]){const f=s.length;for(const[c,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.push(c,p,y),s.push(m);r.push(f,f+1,f+2,f,f+2,f+3)}t.setAttribute("position",new I(n,3)),t.setAttribute("end",new I(s,1)),t.setIndex(r),t.instanceCount=i.instanceCount;const a=new R({uniforms:o,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ve,vertexShader:`
      attribute vec3 anchor,extent;
      attribute vec4 style;
      attribute vec2 angles;
      attribute float end;
      uniform vec2 cityPixels;
      uniform float cityTime;
      uniform vec4 hour;
      varying vec2 cell;
      varying vec3 energy;
      float brake;
      ${be}
      void main(){
        vec3 heading=vec3(-sin(angles.x),0.,-cos(angles.x));
        vec3 origin=anchor;
        bool cycle=style.x==51.;
        brake=1.;
        if(cycle)pedal(origin,heading,cityTime);
        else drive(origin,heading,abs(heading.x)>.5,cityTime);
        vec3 facing=-end*heading;
        vec3 eye=cameraPosition-origin;
        float range=length(eye);
        float axial=dot(eye,facing)/max(.01,range);
        if(axial<.014||range>903.||(!cycle&&style.x!=17.)){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec3 lateral=vec3(-heading.z,0.,heading.x);
        float lampY=end<0.?-.109:-.08;
        vec3 centre=origin+facing*(extent.z*.503)+lateral*(.341*position.z*extent.x)+vec3(0.,lampY*extent.y,0.);
        if(cycle)centre=origin+facing*(end<0.?.507:.271)+vec3(0.,end<0.?.963:.807,0.);
        // Only a few centimetres of clearance over the curved nose.
        vec4 p=viewMatrix*vec4(centre+normalize(eye)*.082,1.);
        float ppm=.5*cityPixels.y*projectionMatrix[1][1]/max(.1,-p.z);
        float facingTerm=smoothstep(.014,.412,axial)*(.31+.69*axial);
        float area=ppm*ppm*(cycle?.0067:.017+.003*extent.x)*facingTerm;
        float distant=smoothstep(.029,.407,range/465.);
        float strength=smoothstep(.07,.74,1.-hour.x)*(.85+.44*hour.z)*(1.-hour.w)*(.61+1.14*distant);
        strength*=1.-smoothstep(465.,903.,range);
        // Integrate continuous Gaussian point spread across a minimum
        // of a few samples while keeping the total flux proportional to area.
        vec2 sigma=sqrt(vec2(.57,.47)+ppm*ppm*(cycle?vec2(.0016):vec2(.0081,.0025)));
        float intensity=min(2.83,area/(sigma.x*sigma.y)*.691);
        intensity=max(intensity,(cycle?.032:.128)*distant*facingTerm);
        energy=strength*intensity*(end<0.?vec3(1.,.909,.771):vec3(.91,.047,.011)*(.34+.66*brake));
        cell=position.xy*3.7;
        // Keep screen coverage constant when a subpixel lens straddles
        // its own bumper. The small bias follows the lens footprint.
        p.xyz*=1.-min(.42,.39/max(.1,ppm))/max(.65,-p.z);
        gl_Position=projectionMatrix*p;
        gl_Position.xy+=2.*gl_Position.w*cell*sigma/cityPixels;
      }`,fragmentShader:`
      varying vec2 cell;
      varying vec3 energy;
      void main(){
        float r=dot(cell,cell);
        float aperture=exp(-.5*r)+.057*exp(-.183*r);
        gl_FragColor=vec4(energy*aperture,1.);
      }`}),u=new L(t,a);return u.name=e?"Cycle lights":"Paired running lights",u.renderOrder=2,u.frustumCulled=!1,u}const Qn=`uniform sampler2D innerAtlas,canopy;
uniform highp sampler3D sunlight;
uniform vec3 tints[32];
varying vec3 pWorld;
flat varying vec3 nWorld;
varying vec4 coord;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec3 localPoint;

float sunAt(vec3 p){
  vec3 side=normalize(cross(citySun,vec3(0.,1.,0.)));
  vec2 uv=(vec2(dot(p,side),dot(p,cross(side,citySun)))+vec2(130.,6.))/260.;
  float z=dot(texture2D(innerAtlas,uv).rg,vec2(255.,65280.))/80.-256.;
  return smoothstep(-.56,.413,dot(p,citySun)-z+.189);
}
void main(){
  float tag=max(0.,surface.y-2.);
  vec2 uv=(vec2(mod(tag,2.),floor(tag*.5))+mix(vec2(.003),vec2(.997),coord.xy))*.5;
  vec4 leaf=texture2D(canopy,uv);
  bool herb=paint.x==55.;
  bool bark=surface.y<=1.||herb;
  // Shrink the alpha threshold for sub-pixel leaflets at a distance.
  float d=length(pWorld-cameraPosition);
  float test=.354-.149*smoothstep(51.,260.,d);
  if(!bark&&leaf.a<test)discard;
  leaf.rgb=clamp(leaf.rgb/max(leaf.a,.067),.0,1.);
  vec3 p=pWorld;
  vec3 densityUV=(p.xzy+vec3(60.,-56.,0.))/vec3(48.,84.,18.);
  vec4 lit=texture(sunlight,densityUV);
  vec3 n=gl_FrontFacing?nWorld:-nWorld;
  vec3 v=normalize(cameraPosition-p);
  float shade=clamp(lit.g,.0,1.);
  float transmission=lit.r*sunAt(p);
  float key=dot(n,citySun);
  float blade=leaf.x;
  float branch=bark?1.:leaf.z;
  float season=.5+.5*cityCycle;
  float variant=cityRand2(paint.zy);
  float flicker=cityRand2(vec2(surface.x,paint.z));
  float gold=smoothstep(.407,.838,variant+.171*season);
  float angle=pow(max(.0,dot(-v,citySun)),3.);
  vec3 tint=tints[int(paint.y+.5)];
  vec3 green=mix(tint,vec3(.091,.172,.028),.369)*vec3(.843,.966,.779);
  vec3 ochre=mix(tint,vec3(.269,.191,.024),.549);
  vec3 plant=mix(green,ochre,gold*smoothstep(.01,.86,season)*.92);
  if(paint.w>=142.)plant*=vec3(.867,.828,.968);
  plant*=.319+.891*blade+.181*leaf.g+.341*flicker;
  vec3 b=p*vec3(4.181,.238,5.611);
  float ridge=.62+cityVNoise(vec2(b.x+b.z,b.y)*5.7)*.783;
  vec3 trunk=vec3(.143,.097,.06)*ridge*(.73+.36*variant);
  vec3 albedo=mix(plant,trunk,branch);
  vec3 sky=vec3(.113,.162,.232)*(.328+.919*shade)*(.778+.27*n.y);
  vec3 bounced=lit.b*vec3(.098,.114,.052)*(.814-.45*n.y);
  float soft=.318+.377*abs(key)+.431*blade;
  float face=mix(soft,max(.0,key),branch);
  vec3 sun=vec3(3.11,.967,.212)*face*transmission;
  vec3 luminous=albedo*(sky+bounced+sun);
  float rim=pow(1.-abs(dot(n,v)),3.);
  luminous+=vec3(.117,.092,.021)*transmission*(.25+angle)*(.34+.66*rim)*(1.-branch);
  if(herb){
    vec3 flower=paint.y==12.?vec3(.324,.247,.574):vec3(.898,.789,.504);
    vec3 grass=mix(vec3(.019,.061,.018),vec3(.186,.257,.038),flicker);
    vec3 bud=surface.y==2.&&paint.w!=0.?flower:grass;
    bud*=.272+.728*smoothstep(-.46,.18,localPoint.y);
    luminous=bud*(sky+bounced+vec3(1.42,.89,.379)*transmission*(.37+.53*abs(key)));
  }
  luminous*=1.-.196*lit.a;
  gl_FragColor=vec4(cityAir(exterior(luminous),p),1.);
}
`,Zn=`uniform sampler2D sunAtlas;
uniform sampler2D canopy;
uniform vec3 tints[32];
varying vec3 pWorld;
flat varying vec3 nWorld;
varying vec4 coord;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec3 localPoint;
void main(){
  float tag=max(0.,surface.y-2.);
  float wood=1.-step(1.5,surface.y);
  vec2 uv=(vec2(mod(tag,2.),floor(tag*.5))+mix(vec2(.002),vec2(.998),coord.xy))*.5;
  vec4 leaf=texture2D(canopy,uv);
  if(leaf.w<.391&&wood<.5)discard;
  leaf.xyz/=max(leaf.w,.24);
  vec3 p=pWorld;
  vec3 side=normalize(cross(citySun,vec3(0.,1.,0.)));
  vec2 st=(vec2(dot(p,side),dot(p,cross(side,citySun)))+vec2(1120.,400.))/vec2(2240.,1120.);
  float depth=dot(texture2D(sunAtlas,st).rg,vec2(255.,65280.))/16.-2048.;
  float light=smoothstep(-1.,1.3,dot(p,citySun)-depth+1.1);
  if(hour.x>.0){
    vec3 right=normalize(cross(daySun,vec3(0.,1.,0.)));
    vec2 sampleUV=(vec2(dot(p,right),dot(p,cross(right,daySun)))+vec2(1120.,400.))/vec2(2240.,1120.);
    float high=dot(textureLod(sunAtlas,sampleUV,0.).ba,vec2(255.,65280.))/16.-2048.;
    light=mix(light,smoothstep(-1.3,1.4,dot(p,daySun)-high+1.12),hour.x);
  }
  float twigs=max(wood,leaf.z);
  float season=.5+.5*cityCycle;
  float sway=.71+.28*abs(dot(citySun,nWorld));
  float access=.61+.73*(localPoint.y+.27);
  if(paint.w>=142.){
    access*=.49+.65*smoothstep(-.141,.397,localPoint.y);
    light*=.58+.41*smoothstep(.04,.37,localPoint.y);
  }
  vec3 species=tints[int(paint.y+.5)]*mix(vec3(.716,1.13,.974),vec3(1.48,.96,.574),season);
  vec3 tint=species*(.44+1.43*leaf.x+.34*leaf.y);
  tint=mix(tint,vec3(.079,.054,.032),twigs);
  float shade=smoothstep(-.271,.429,localPoint.y);
  float cool=.63+.37*shade;
  tint*=mix(vec3(.416,.586,.496),vec3(.642,.717,.584),shade);
  vec3 sun=cityKey()*(light*mix(.431,.918,shade)*sway+.081*max(.0,localPoint.y));
  vec3 fill=mix(vec3(.172,.281,.333),vec3(.331,.513,.551),hour.x)*access*cool;
  float lamp=exp(-.206*max(p.y,0.))*(1.-hour.x)*(1.-hour.w);
  fill+=vec3(1.16,.613,.137)*lamp;
  vec3 v=normalize(cameraPosition-p);
  vec3 scatter=vec3(.033,.023,.005)*shade*pow(max(.0,dot(-v,citySun)),4.)*light;
  gl_FragColor=vec4(cityAir(exterior(tint*(sun+fill)+scatter),p),1.);
}
`,Ce=`uniform sampler2D sunAtlas;
uniform float roadFade;
#ifdef POOL
uniform sampler2D bitumen;
uniform float quality;
// The lights of a passing vehicle have two footprints. One is cast down
// its lane. The other is a reflection and moves towards the viewer.
float lantern(vec2 q,vec2 axis,float width,float along){
  float a=dot(q,axis),b=dot(q,vec2(-axis.y,axis.x));
  return exp(-a*a/(along*along)-b*b/(width*width));
}
#endif
uniform vec3 tints[32];
varying vec3 pWorld;
flat varying vec3 nWorld;
flat varying vec4 paint;
flat varying vec2 surface;
varying vec3 localPoint;
varying vec3 localNorm;
varying float brake;
#ifdef POOL
  varying vec3 bounceRay;
  flat varying vec2 sunOffset;
#endif
float rect(vec2 p,vec2 radius,float aa){
  vec2 d=abs(p)-radius;
  return 1.-smoothstep(-aa,aa,max(d.x,d.y));
}
void main(){
  vec3 p=localPoint,q=pWorld;
  float distance=length(q-cameraPosition);
  float seed=paint.z/255.;
  vec3 n=nWorld;
  vec3 v=normalize(cameraPosition-q);
  vec3 albedo=tints[int(paint.y+.5)];
  vec3 side=normalize(cross(citySun,vec3(0.,1.,0.)));
  vec2 atlas=vec2(dot(q,side),dot(q,cross(side,citySun)));
  vec2 uv=(atlas+vec2(1120.,400.))/vec2(2240.,1120.);
  float shadow=dot(texture2D(sunAtlas,uv).rg,vec2(255.,65280.))/16.-2048.;
  float sun=smoothstep(-.516,.516,dot(q,citySun)-shadow+.83)*(1.-hour.y);
  vec3 lighting=courtyard(q,n,vec3(.121,.139,.236)*(.56+n.y*.43))+mix(vec3(2.87,.947,.231),vec3(2.78,2.54,2.23),hour.x)*sun*max(0.,dot(n,citySun));
  float fresnel=pow(1.-max(.01,dot(v,n)),4.);
  vec3 glass=cityMist(reflect(-v,n))*(.217+.41*fresnel);
  vec3 paintwork=albedo*lighting+glass*.127;
  vec3 color=paintwork;
  #ifdef POOL
    vec2 u=vec2(abs(p.x),-p.z);
    if(paint.x==19.||paint.x==53.){
      float distance2=dot(p.xz,p.xz);
      float shadow=(.48*exp(-24.*distance2)+.27*exp(-10.*distance2))*(1.-smoothstep(53.,186.,distance));
      gl_FragColor=vec4(.005,.006,.007,shadow*roadFade);
      return;
    }
    if(paint.x==51.){
      float mark=rect(p.xz,vec2(.114,.169),.114);
      float head=rect(vec2(p.x,p.z+.241),vec2(.06,.109),.136);
      float rear=rect(vec2(p.x,p.z-.201),vec2(.05,.142),.123);
      float fade=1.-smoothstep(73.,193.,distance);
      gl_FragColor=vec4(vec3(.64,.53,.409)*head+vec3(.492,.047,.012)*rear,
                        max(mark*.531,(head+rear)*.317)*fade*roadFade*(1.-hour.w));
      return;
    }
    vec2 plane=p.xz*vec2(3.612,3.6);
    vec2 at=vec2(abs(plane.x),-plane.y);
    vec4 grit=texture2D(bitumen,q.xz*.061);
    float wet=smoothstep(.22,.755,1.-grit.g+.091*cityCycle);
    float beamDepth=max(.0,at.y-.471),rearDepth=max(.0,-at.y-.48);
    float red=exp(-rearDepth*4.03)*smoothstep(.39,.526,-at.y)*
      exp(-pow(abs(at.x-.338)/(.11+rearDepth*.343),2.));
    float shade=rect(plane,vec2(.481,.485),.102)*.57;
    float contacts=rect(abs(plane)-vec2(.44,.301),vec2(.124,.043),.082)*.615;
    float veil=rect(plane+.31*sunOffset,vec2(.529,.525),.136)*.417*sun;
    float cover=min(.88,max(veil,shade+contacts));
    float chips=.77+.224*grit.r-.216*grit.b;
    // Integrate the beam's footprint across the projected road texel.
    float footprint=.32*length(fwidth(plane));
    float spread=.126+beamDepth*.465;
    float aperture=sqrt(spread*spread+footprint*footprint);
    float lamp=exp(-beamDepth*2.271)*smoothstep(.37,.541,at.y)*spread/aperture*
         exp(-pow(abs(at.x-.338)/aperture,2.));
    vec3 head=vec3(1.,.853,.726),tail=vec3(.989,.074,.012)*(.266+.734*brake);
    vec3 glow=(head*lamp*.446+tail*red*.338)*chips;
    vec3 sheen=vec3(.0);
    float silhouette=0.;
    if(quality>.5&&distance<171.){
      vec2 ray=bounceRay.xz/max(.01,bounceRay.y);
      float reach=length(ray);
      vec2 dir=ray/max(reach,.0001);
      vec2 pos=plane+.043*(grit.rr-.5);
      float width=sqrt(pow(.088-.036*wet,2.)+.139*dot(fwidth(plane),fwidth(plane)));
      float wide=width*(1.22+2.43*reach);
      float a=0.,b=0.;
      for(int i=0;i<2;i++){
        float x=i==0?-.342:.342;
        a+=lantern(pos-.384*ray-vec2(x,-.485),dir,width,wide);
        b+=lantern(pos-.421*ray-vec2(x, .486),dir,width,wide*.91);
      }
      a*=smoothstep(.02,.49,-ray.y);
      b*=smoothstep(.02,.49,ray.y);
      float clear=1.-smoothstep(96.,171.,distance);
      glow+=clear*chips*(.061+.894*wet)*(head*a*1.126+tail*b*.962);
      float blur=.18-.082*wet+.025*reach;
      float low=rect(pos-.29*ray,vec2(.469,.474),blur);
      float high=rect(pos-.688*ray-vec2(.0,.026),vec2(.407,.255),blur);
      silhouette=max(low,high)*(.104+.257*wet)*clear;
      sheen=(albedo*low*vec3(.133,.141,.157)+vec3(.006,.012,.019))*(1.-.73*high);
    }
    // Blend coloured radiance over the contact shadow in a single pass.
    float fade=roadFade*(1.-smoothstep(157.,328.,distance))*(1.-smoothstep(.417,.5,max(abs(p.x),abs(p.z))));
    float lightness=clamp(max(glow.r,glow.g)*.662,0.,.34);
    float alpha=max(cover,max(silhouette,lightness));
    vec3 light=(glow+vec3(.0019,.0027,.0031)*cover+sheen*silhouette*(1.-cover))/max(.001,alpha);
    gl_FragColor=vec4(light*(1.+.46*hour.z),alpha*fade*(1.-hour.w));
    return;
  #endif
  if(paint.x==17.){
    vec3 a=abs(p);
    float part=surface.y,aa=clamp(distance*.00031,.004,.107);
    bool front=p.z<0.;
    float panel=abs(localNorm.z);
    float rnd=cityRand2(vec2(paint.z,paint.y));
    vec3 ray=reflect(-v,n);
    vec3 film=cityMist(ray)*(.31+.52*fresnel)+vec3(.03,.048,.062);
    float horizon=smoothstep(-.31,.55,ray.y);
    film*=.391+.61*horizon;
    float highlight=pow(max(.0,dot(ray,citySun)),61.)*sun;
    film+=vec3(1.79,1.25,.67)*highlight;
    vec3 enamel=paintwork+film*(.092+.19*horizon);
    vec3 gasket=vec3(.006,.009,.012);
    vec3 glazing=gasket+film*(.431+.25*fresnel);
    if(part==1.||part==6.){
      // Body-coloured rear uprights and a narrow mirror-polished reveal.
      float edge=smoothstep(.029,.089,p.y)*(1.-smoothstep(.361,.413,p.y));
      if(panel<.39){
        float pillar=1.-smoothstep(.018,.031+aa,abs(p.z-.028));
        float quarter=1.-smoothstep(.0,.027+aa,abs(p.z-.233));
        glazing=mix(glazing,gasket,max(pillar,quarter));
        if(part==6.)glazing=mix(glazing,enamel,step(.087,p.z));
      }else if(surface.x==1.||surface.x==7.)edge*=.33;
      color=mix(enamel,glazing,edge);
      color+=vec3(.109,.151,.16)*rect(vec2(.0,p.y-.069),vec2(1.,.015),aa);
    }else if(part==3.){
      color=vec3(.006,.007,.009);
      if(abs(localNorm.x)>.81){
        float wheel=length(vec2((a.z-.316)/.079,(p.y+.276)/.224));
        float rim=1.-smoothstep(.527,.681,wheel);
        color+=vec3(.069,.082,.091)*rim;
        color+=vec3(.175,.173,.158)*rect(vec2(wheel-.532,.0),vec2(.051,1.),aa);
      }
    }else if(part==7.){
      float cooling=smoothstep(.31,.55,fract(p.z*46.));
      color=vec3(.041,.049,.057)+vec3(.052,.055,.057)*cooling+glass*.45;
    }else if(part==2.){
      color=enamel+film*.179;
      float moon=rect(vec2(p.x,p.z-.036),vec2(.304,.131),aa);
      if(rnd<.289&&n.y>.61)color=mix(color,glazing,moon);
      color*=.82+.18*smoothstep(.007,.021+aa,abs(a.x-.312));
    }else{
      color=enamel;
      if(panel>.33){
        vec3 lamp=front?vec3(8.46,7.39,6.21):vec3(9.04,.288,.063)*(.216+.784*brake);
        float high=front?-.103:-.081;
        float beam1=rect(vec2(a.x-.339,p.y-high-.167*(a.x-.3)),vec2(.132,.041),aa);
        float beam2=rect(vec2(a.x-.423,p.y-high+.056),vec2(.031,.052),aa);
        float bar=rect(vec2(p.x,p.y-high),vec2(.226,.013),aa);
        float plate=rect(vec2(p.x,p.y+.266),vec2(.124,.048),aa);
        float grille=rect(vec2(p.x,p.y+.223),vec2(.268,.102),aa);
        color=mix(color,gasket,grille*(front?.836:.31));
        color+=vec3(.316,.295,.218)*plate;
        color+=lamp*.026*(beam1+beam2*.632+bar*(rnd>.714?.18:.046));
        color+=lamp*vec3(.003,.002,.002);
      }else if(abs(localNorm.x)>.81){
        float trim=rect(vec2(.0,p.y+.327),vec2(1.,.018),aa);
        float jamb=rect(vec2(p.z-.026,p.y+.11),vec2(.006,.21),aa);
        float handle=rect(vec2(abs(p.z-.096)-.112,p.y+.037),vec2(.035,.016),aa);
        color*=1.-.58*trim-.314*jamb;
        color+=vec3(.211,.227,.231)*handle;
      }
      if(a.z>.464&&n.y>.396){
        float lens=smoothstep(.183,.329,a.x);
        vec3 glow=front?vec3(.841,.709,.612):vec3(1.347,.036,.014)*(.27+.73*brake);
        color+=glow*(.168+.832*lens)*.083;
      }
    }
  }else if(paint.x==51.){
    float part=surface.y;
    color=paintwork;
    if(part==61.||part>=74.)color=vec3(.007,.008,.011);
    else if(part==62.||part==63.)color=vec3(.139,.167,.201)+glass*.712;
    else if(part==64.)color=tints[2]*lighting+glass*.224;
    else if(part==65.){
      float close=1.-smoothstep(4.,19.,distance);
      color=(p.z<0.?vec3(6.41,5.74,4.196):vec3(6.161,.206,.049))*(.014+.486*close);
    }
    else if(part==67.)color=tints[31]*lighting*(.716+.691*seed);
    else if(part==68.)color=mix(tints[8],albedo,seed)*lighting+glass*.481;
    else if(part==69.)color=vec3(.571,.354,.214)*(lighting+vec3(.052,.039,.031));
    else if(part>=70.)color=tints[30]*lighting*.471;
  }else if(paint.x==18.){
    if(surface.y>=20.){
      color=surface.y==22.?vec3(.144,.053,.021):surface.y==21.?vec3(.214,.154,.096):vec3(.048,.054,.061);
      color*=.278+.629*max(.0,dot(n,citySun))*sun;
      color+=glass*.278;
    }else if(surface.y==5.){
      float curve=abs(p.x);
      color=paintwork+glass*.26;
      if(p.y>-.021&&p.y<.294){
        color=vec3(.009,.023,.031)+glass*.442;
        if(p.z<-.603)color+=vec3(.171,.128,.064)*rect(p.xy-vec2(.0,.187),vec2(.139,.028),.01);
      }
      if(abs(p.y+.073)<.012)color=vec3(1.,.36,.09);
      if(abs(p.y+.168)<.028&&p.z<-.623)color=vec3(6.11,5.47,4.62);
    }else if(surface.y==3.)color=vec3(.013,.019,.021);
    else if(surface.y==4.){
      float grill=smoothstep(.27,.68,abs(cos(p.z*316.)));
      float flank=smoothstep(.141,.162,abs(p.x));
      float fan=length(vec2((fract((p.z+.01)*4.)-.414)*1.31,p.x*1.43));
      color=vec3(.054,.061,.064)+glass*.31+vec3(.041,.043,.051)*grill;
      color=mix(color,paintwork*.281,flank);
      color*=.501+.499*smoothstep(.147,.191,fan);
    }
    else if(abs(localNorm.z)>.91){
      color=mix(paintwork,glass,.814*rect(p.xy-vec2(0.,.1),vec2(.42,.208),.016));
      if(p.z<0.&&paint.w==1.)color+=vec3(9.1,7.75,5.8)*rect(vec2(abs(p.x)-.329,p.y+.136),vec2(.091,.036),.012);
    }else if(n.y<.639){
      vec2 cells=vec2((p.z+.5)*8.,p.y);
      float cell=floor(cells.x);
      float i=cityRand2(vec2(cell,paint.z));
      float aa=.008+distance*.0004;
      vec2 pane=vec2(fract(cells.x)-.5,p.y-.058);
      bool door=cell==1.||cell==6.;
      float w=rect(pane,vec2(door?.334:.418,.151),aa);
      float belt=rect(vec2(.0,p.y-.057),vec2(.5,.193),aa);
      color=mix(paintwork*.77,vec3(.013,.025,.031),belt);
      vec3 interior=mix(vec3(.422,.537,.559),vec3(.837,.571,.321),smoothstep(.127,.413,seed));
      vec3 cabin=glass*.619+interior*(.176+.331*i);
      // Riders at two depths, some standing in the vestibules.
      for(int j=0;j<2;j++){
        float k=float(j);
        float who=cityRand2(vec2(paint.z+17.*k,cell+3.91));
        float height=door?.043+.104*who:-.049+.087*who;
        float lean=.013*sin(cityTime*1.97+who*67.);
        vec2 human=pane-vec2((k-.5)*.369+.218*(who-.5)+lean,height);
        float torso=rect(human+vec2(.0,.127),vec2(.093,.084),aa);
        float head=1.-smoothstep(.021,.041+aa,length(vec2(human.x*.648,human.y)));
        cabin*=1.-max(torso,head)*step(.473,who)*(.681+.16*k);
      }
      cabin+=vec3(1.05,.693,.443)*rect(vec2(pane.x,pane.y-.129),vec2(.40,.02),aa);
      color=mix(color,cabin,w);
      color+=vec3(1.,.434,.127)*rect(vec2(p.y+.19,0.),vec2(.014,.1),aa);
      if(door){
        color*=.92-.61*rect(vec2(pane.x,p.y),vec2(.024,.322),aa);
        color+=vec3(.17,.128,.06)*step(abs(pane.x),.414)*(1.-belt);
      }
      float skirt=1.-smoothstep(-.322,-.237,p.y);
      vec3 route=paint.y==1.?vec3(.146,.263,.244):vec3(.482,.168,.079);
      color=mix(color,route*.37,.973*skirt);
      color+=route*.631*rect(vec2(p.y-.273,.0),vec2(.017,.1),aa);
      color+=vec3(.427,.129,.03)*rect(vec2(pane.x,p.y-.237),vec2(.093,.019),aa)*step(.51,i);
      color*=.84+.16*step(.059,fract(cells.x*.5));
    }else{
      color+=glass*.31;
      color*=.645+.355*smoothstep(.024,.061,abs(abs(p.x)-.294));
      color*=.78+.22*smoothstep(.016,.055,fract(p.z*12.));
    }
  }else{
    float group=fract(seed*13.871);
    vec3 skin=mix(vec3(.214,.117,.074),vec3(.832,.571,.398),group);
    vec3 hair=mix(vec3(.014,.011,.009),vec3(.187,.103,.054),fract(seed*11.291));
    vec3 trouser=mix(vec3(.037,.052,.072),vec3(.148,.193,.239),seed);
    float part=surface.y;
    if(part==1.){
      color=skin*lighting;
      if(localNorm.z>.281&&p.y>.329)color=hair*lighting;
    }
    if(part==2.)color=hair*lighting;
    if(part>=5.&&part<=6.)color=skin*lighting;
    if(part==7.||part==8.||part>=13.)color=trouser*lighting;
    if(part==9.||part==10.)color=vec3(.013,.016,.019);
    if(part==0.||part==3.||part==4.||part==11.||part==12.){
      float fold=.87+.16*abs(sin(p.y*68.+p.x*4.71+seed));
      color*=fold;
      if(p.y>.19&&localNorm.z<-.49)color+=vec3(.05,.043,.032)*step(abs(p.x),.08);
    }
    if(paint.x==52.&&part==1.){
      if(p.y>.416)color=hair*lighting;
    }
    if(paint.x==53.){
      if(part==15.||part==16.){
        float pick=fract(paint.z*.831);
        vec3 dye=pick<.31?vec3(.694,.269,.027):pick<.68?vec3(.037,.118,.183):vec3(.414,.042,.029);
        float panel=mod(surface.x,2.);
        color=dye*(.91+.14*panel)*(lighting+vec3(.081,.102,.118))+glass*.149;
        color*=part==16.?.267:1.;
      }else if(part==17.)color=vec3(.108,.122,.136)*lighting;
      else if(p.y>.09)color*=.689;
    }
    if(q.z>497.&&q.z<513.&&q.x>-82.&&q.x< -21.){
      float lx=abs(q.x+51.65);
      vec2 v=vec2(mod(lx-8.29+2.285,4.57)-2.285,q.z-502.051);
      float pool=1./(1.+.36*dot(v,v));
      float behind=(1.-smoothstep(4.,11.,lx))*exp(-.24*max(.0,q.z-498.));
      float illum=(.511*pool+.97*behind)*(.72-.62*n.z+.21*n.y);
      color+=(1.-hour.x)*illum*vec3(1.,.52,.19)*(albedo+.18);
    }
    // Pools of tungsten light on the terrace after the station.
    vec3 bulb=vec3(23.79,22.251,109.38)-q;
    float strength=max(.0,1.-.119*dot(bulb,bulb));
    color+=vec3(.811,.396,.117)*strength*(.21+.79*max(.0,dot(n,normalize(bulb))))*
      (surface.y==1.?vec3(.55,.36,.251):surface.y>6.?vec3(.132):albedo);
  }
  // Parked vehicles lose their lamps and their pools of reflected
  // light together. At midnight even a telephoto view stays dark.
  vec3 parked=exterior(min(color,vec3(.057,.061,.073)));
  gl_FragColor=vec4(cityAir(mix(color,parked,smoothstep(.162,1.,hour.w)),q),1.);
}
`,$n=`// Outside the centre the road network is still on the 94 metre survey.
// Shade the spaces between parcels instead of leaving a flat mirrored slab.
vec3 outerStreet(vec3 p,float dist,float sun,float access){
  vec2 grid=(p.xz-vec2(0.,51.))/94.;
  vec2 kerb=abs(fract(grid+.5)-.5)*94.;
  float across=min(kerb.x,kerb.y),along=max(kerb.x,kerb.y);
  float px=clamp(.0012*dist,.1,3.71);
  vec2 block=floor(grid);
  float strip=cityRand2(block+7.13);
  float cover=cityVNoise(p.xz*.0236+.271*strip);
  float grain=cityVNoise(p.xz*.166);
  float grass=smoothstep(.412,.703,.33*strip+.48*cover+.19*grain);
  float wall=1.-smoothstep(6.81-px,6.81+px,across);
  float edge=1.-smoothstep(7.86-px,7.86+px,across);
  float paint=seams(across/3.18,.043,px*.4)*seams(along*.18,.183,px*.2);
  float shade=.49+.51*smoothstep(11.,27.,across+cover*6.);
  float open=1.-smoothstep(8.1,22.,across);
  vec3 paving=mix(vec3(.118,.126,.13),vec3(.196,.151,.122),strip);
  vec3 lawn=mix(vec3(.019,.044,.024),vec3(.087,.113,.053),cover);
  vec3 lot=mix(paving,lawn,grass)*(.64+.61*grain)*shade;
  vec3 road=vec3(.029,.032,.042)*(.81+.46*grain)+vec3(.147,.127,.089)*paint;
  vec3 surface=mix(mix(lot,vec3(.18,.173,.16),edge),road,wall);
  float shadow=access*(.61+.22*open+.17*grass);
  vec3 light=exterior(vec3(.196,.238,.32))+cityKey()*(.16*sun+.015);
  vec3 lamps=vec3(.28,.095,.026)*(1.-hour.w)*(1.-hour.x)*edge*pow(cover,4.);
  return surface*light*shadow+lamps;
}

// Gravel, bituminous membrane and pale plant decks have quite different
// reflectance from vertical walls. Drainage runs are in metres, including
// the darker return inside a parapet and traces of rain around each seam.
vec3 flatRoof(vec3 p,vec3 v,float seed,float span,vec3 hemi,vec3 direct,float access){
  vec2 metres=localPoint.xz*structureSize.xz;
  vec2 margin=.5*structureSize.xz-abs(metres);
  float edge=min(margin.x,margin.y);
  // Only flat instance data enters the hash. World-space rounding at a
  // parcel boundary would sparkle when the camera moves by a fraction.
  vec2 key=structureSize.xz*.361+seed*71.;
  float id=cityRand2(key);
  float stone=cityRand2(key+5.34);
  float weather=cityVNoise(.133*p.xz+seed*62.11);
  vec2 q=stone<.5?metres:metres.yx;
  float lap=max(seams(q.y*.26,.021,span*.21),seams(q.x*.115,.013,span*.12));
  float rim=1.-smoothstep(.36-span,.39+span,edge);
  float contact=.48+.52*smoothstep(.11,2.14,edge);
  vec3 dark=mix(vec3(.046,.056,.067),vec3(.182,.19,.198),smoothstep(.11,.69,id));
  vec3 felt=mix(dark,vec3(.286,.263,.227),smoothstep(.74,.91,id));
  felt*=.712+.29*weather+.191*stone-.228*lap;
  felt=mix(felt,vec3(.328,.326,.319),rim*.84);
  vec3 diffuse=felt*(hemi+direct)*contact;
  float smoothness=smoothstep(.27,.86,weather+.174*stone-.11*lap);
  vec3 reflected=reflect(-v,vec3(.0,1.,.0));
  float lobe=pow(max(0.,dot(reflected,solarDisk)),68.);
  vec3 specular=cityMist(reflected)*(.011+.055*power5(1.-v.y))*access;
  specular+=direct*lobe*(.018+.148*smoothness);
  return diffuse+specular*(.16+.84*smoothness)*contact;
}
`,Jn=[5662069,14603709,11367249,10990257,3422531,8424594,3558234,7041391,15985629,7875877,16726552,10380625,14265697,14920289,5727550,8025916,7508132,4031624,8443359,16751173,16760694,16772309,12970495,16291174,12010537,4348983,5526871,12168608,3358507,2631721,4542562,12945508];async function ft(i){const o=new De,[e,t,n,s,r,a,u,m,y,f,c,p]=await Promise.all([pn(i),Z(i.asset("city/canopy.png")),wn(i),Z(i.asset("city/deck.png")),Z(i.asset("city/commons.png")),Z(i.asset("city/bitumen.png")),bn(i),Z(i.asset("city/twig.png")),Kn(i,o),xn(i),kn(i),hn(i)]);i.progress?.(.76),a.wrapS=a.wrapT=We,a.anisotropy=[1,2,4,4,8,8][i.quality],r.flipY=!1,r.anisotropy=4,s.flipY=!1,s.anisotropy=4,t.flipY=!1,t.anisotropy=2;const l=fn();o.name="The Metropolis",o.userData.air=l,o.add(l.sky);const d=qn(i,o);o.userData.glazing=d.uniforms;const h=zn(i,o,l,c,n),g=un(p,l,h.uniforms);o.add(g),l.sky.material.defines.CITY_LAYERS=1,Object.assign(l.sky.material.uniforms,h.uniforms);const b=`#define CITY_LAYERS
`+ee,x={value:new Float32Array(6)},k=ln(v=>{if(!(v.u>.886))return"window"}),z=k.pulses(["window"],4.1,(v,w,C)=>{v.set(w.point.x,w.point.y,w.point.z,w.weight<1?w.age*.73:w.age),x.value[C]=Ze.clamp(w.distance*.49,13,647)}),q={value:new xe(1,1)},S={cityPixels:q,lay:{value:1},threadTimes:{value:new Float32Array(6)},threadCount:{value:0},windowSignal:z.waves,windowCount:z.count,windowRadius:x,...l.uniforms,...h.uniforms,tints:{value:Jn.map(v=>new $e(v))},westLight:{value:f},bitumen:{value:a},topo:{value:e.height},sunAtlas:{value:e.shade},innerAtlas:{value:e.close},quality:{value:i.quality},roadFade:{value:0}},A=Hn(e.batches,S),M=mn(S,b);o.add(A,M);const P=jn(o,i.quality,b,S),j=new R({uniforms:{...S,...d.uniforms,...y.uniforms,roofLight:{value:s},parkMap:{value:r}},vertexShader:$,fragmentShader:b+Nn.replace("/* BLOCKS */",$n).replace("/* OFFICE */",Ln).replace("/* FRONTAGE */",Vn)}),F=new R({uniforms:{...S,canopy:{value:t}},vertexShader:$,fragmentShader:b+Zn,side:Y});m.anisotropy=4;const O=new R({uniforms:{...S,canopy:{value:m},sunlight:{value:u}},defines:{GARDEN:1},vertexShader:$,fragmentShader:b+Qn,side:Y}),Q=new R({uniforms:S,vertexShader:$,fragmentShader:b+Wn,side:Y}),pe=new R({uniforms:S,vertexShader:$,fragmentShader:b+Dn,transparent:!0,depthWrite:!1}),de=new R({uniforms:S,vertexShader:_n,fragmentShader:b+Un}),ne=In.replace("/* TRAFFIC */",be),ve=new R({uniforms:S,vertexShader:On.replace("/* TRAFFIC */",be),fragmentShader:b+Bn}),_e=new R({uniforms:S,vertexShader:ne,fragmentShader:b+Ce}),Ue=new R({uniforms:S,vertexShader:ne,fragmentShader:b+Ce,transparent:!0,defines:{POOL:1},depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:-1.3,polygonOffsetFactor:-.035}),me=[],he=[];for(const{mesh:v,form:w}of e.batches){if(w===38?v.material=F:w>=35?v.material=j:w===33||w===34?(v.material=pe,v.renderOrder=w===33?3:2):w===31||w===32?v.material=j:w>=28?v.material=Q:w>=24?v.material=O:w>=14&&w<=16?v.material=de:w===5?v.material=F:w>=6&&w<=13||w>=18?v.material=_e:v.material=j,o.add(v),w===6||w===7||w===10||w===12){const C=Xn(v.geometry,S,w===12);he.push(C),o.add(C)}if(w===6||w===7||w===12||w===9||w===19){const C=new H,V=v.geometry;for(const G of["anchor","extent","angles","style"])C.setAttribute(G,V.getAttribute(G));C.setAttribute("position",new I([-.5,0,.5,.5,0,.5,.5,0,-.5,-.5,0,-.5],3)),C.setAttribute("normal",new I([0,1,0,0,1,0,0,1,0,0,1,0],3)),C.setAttribute("part",new I([0,0,0,0,0,0,0,0],2)),C.setIndex([0,1,2,0,2,3]),C.instanceCount=V.instanceCount;const E=new L(C,Ue);E.frustumCulled=!1,E.name=w===9||w===19?"Footfall":"Reflected running lights",me.push(E),o.add(E)}}const ue=Yn(o,e,ve),Ie=Mn(o,l,e.vents),Se=Cn(o,e.batches,l),te=vn(e.batches),B=new N;function Oe(v){const w=v.position;if(w.z>28||w.z<0)return!1;for(let C=0;C<4;C++)if(B.set(C%2===0?-1:1,C<2?-1:1,.1).unproject(v).sub(w),B.z>=0||(B.multiplyScalar(-w.z/B.z).add(w),Math.abs(B.x)>19.7||B.y<9.05||B.y>106.5))return!1;return!0}return{scene:o,tap:k.tap,anchors:{clock:new N(-51.65,13.86,497.86),crown:new N(-138.26,148.85,212.51),west:new N(-53.95,99.6,315.18),east:new N(44.6,81.9,315.18),avenue:new N(-8.31,36.27,.1)},preflight(v){const w=Te(0);v.position.fromArray(w.eye),v.near=w.near,v.far=w.far,v.fov=w.fov,v.updateProjectionMatrix(),v.lookAt(...w.aim),v.updateMatrixWorld()},shot:v=>{const w=Te(v);return w.near+=an(v),w.bloom=.128+.065*T(.27,.46,v)-.062*T(.72,.871,v),w.exposure=1+.208*T(.656,.737,v)*(1-T(.826,.929,v)),w},dispose(){te.dispose(),d.dispose(),h.dispose(),y.dispose()},update(v){k.time(v),z.update(),S.lay.value=v.u,q.value.set(v.width,v.height);const w=v.u<0?o.userData.threadAges:void 0;let C=0;for(let D=0;D<6;D++){const _=w?w[D]:k.get("window",D).age;_>=0&&_<1.92&&(S.threadTimes.value[C++]=_)}S.threadCount.value=C,P(v.u),l.update(v.time,v.loop,v.u),Ie(v),S.quality.value=v.quality,S.roadFade.value=T(.169,.286,v.u);const V=Oe(v.camera);h.uniforms.airStrength.value=0,g.visible=v.camera.far>3300;const E=d.prepare(v),G=te.update(v.camera,E),ae=!!E&&v.u>.763&&v.quality<5;if(G){for(const{mesh:D,form:_}of e.batches)D.visible=!ae||_<=8||_===11||_===24||_===25||_>=35;for(const D of me)D.visible=!ae;Se?.(v.height,!ae)}!V||G?ue.update(v,te.primary,G,V,ae):ue.hide(),y.update(v),M.visible=v.u>-.084&&v.u<.408,A.visible=!1;for(const D of he)D.visible=!1;te.draw(G,d.render),h.update(v),V&&ue.hide();const Be=v.quality===0;Se?.(v.height,!V);for(const{mesh:D,band:_,form:Ae}of e.batches)D.visible=(!V||_===1)&&(!Be||Ae!==10&&Ae!==18);A.visible=!V&&v.u>.068&&v.u<.702;for(const D of he)D.visible=!V&&v.u>.068&&v.u<.702;for(const D of me)D.visible=!V&&v.u>.169}}}export{ft as makeCity};
