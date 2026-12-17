import{a5 as n,B as v,F as y,a as m,a2 as f,M as d}from"./worlds-DGTKYMYG.js";const l=`
uniform float valleyTime;
uniform float valleyCycle;
#ifdef STRATUS
uniform sampler2D stratus;
#endif
const vec3 valleySun=normalize(vec3(-.68,.43,-.74));
float valleyHash(vec2 p){
  vec3 t=fract(p.xyx*vec3(.1071,.11369,.13247));
  t+=dot(t,t.yzx+19.19);
  return fract((t.x+t.y)*t.z);
}
float valleyNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(valleyHash(i),valleyHash(i+vec2(1.,0.)),f.x),
    mix(valleyHash(i+vec2(0.,1.)),valleyHash(i+1.),f.x),f.y);
}
float valleyCloud(vec2 p) {
  mat2 m=mat2(1.62,1.22,-1.22,1.62);
  float n=0.;
  float a=.49;
  for(int i=0;i<5;i++){
    n+=a*valleyNoise(p);
    p=m*p+vec2(5.,8.1);
    a*=.507;
  }
  return n;
}
#ifdef STRATUS
// Project along the same sun used on the cliffs and crowns. A location
// in the mist and the tree beneath it share one ray through the cloud.
vec2 solarPlane(vec3 p){
  vec2 footprint=p.xz-p.y*(valleySun.xz/valleySun.y);
  vec2 wind=vec2(1.434,-2.421)*(valleyTime-49.)+vec2(73.,-84.)*valleyCycle;
  return vec2(.18,.2695)+(footprint-wind)/4096.;
}
float cloudVisibility(vec4 field){
  return mix(field.r,field.g,.621);
}
#endif
vec3 valleyMist(vec3 ray){
  float mu=max(0.,dot(ray,valleySun));
  float rim=pow(mu,4.);
  float peach=clamp(.33-.63*ray.x,0.,1.);
  float h=exp(-max(ray.y,0.)*3.5);
  vec3 sky=mix(vec3(.087,.234,.425),vec3(.447,.599,.685),h);
  sky+=vec3(.54,.229,.06)*(h*peach+rim*.716);
  sky+=vec3(1.,.63,.315)*pow(mu,25.)*.926;
  return sky;
}
vec3 valleyAir(vec3 light,vec3 p){
  vec3 v=p-cameraPosition;
  float range=max(.0001,length(v));
  vec2 y=max(vec2(p.y,cameraPosition.y),vec2(0.));
  float delta=max(.012,abs(y.x-y.y));
  vec2 falloff=vec2(.01385,.00042);
  vec2 mass=exp(-min(y.x,y.y)*falloff)*(1.-exp(-delta*falloff))/(delta*falloff);
  float depth=range*(.00136*mass.x+.000173*mass.y+.000022)*(1.+.125*valleyCycle);
  float highAir=smoothstep(105.,592.,cameraPosition.y);
  float middle=1.-smoothstep(7900.,24351.,range);
  depth*=1.-highAir*(.19+.334*middle);
  vec3 trans=exp(-depth*vec3(.82,1.,1.12));
  vec3 ray=v/range;
  vec3 fog=valleyMist(ray);
  vec3 low=mix(vec3(.21,.269,.257),vec3(.707,.513,.261),pow(max(.0,dot(ray,valleySun)),3.4));
  fog=mix(fog,low,.78*mass.x);
  #ifdef STRATUS
  // The bank of lower cloud casts a broken shadow on the valley.
  // Integrate the fraction of illuminated mist along this viewing ray.
  // Mip levels reflect the width of each piece of its footprint.
  float window=smoothstep(14.,54.,cameraPosition.y)*(1.-smoothstep(3310.,8916.,cameraPosition.y));
  window*=1.-smoothstep(1465.,3230.,p.y);
  if(window>.0001){
    vec2 a=solarPlane(p);
    vec2 b=solarPlane(cameraPosition);
    vec2 delta=b-a;
    float span=length(delta)*512.;
    float lod=clamp(log2(max(1.,span*.087))-.34,0.,6.);
    float surface=clamp(log2(max(1.,range*.00032)),.0,5.);
    vec4 direct=textureLod(stratus,a,surface);
    float open=cloudVisibility(direct);
    vec3 key=mix(vec3(.274,.369,.51),vec3(1.327,1.221,1.049),open);
    light*=mix(vec3(1.),key,window);
    vec4 field=textureLod(stratus,a+delta*.119,lod)*.391+
       textureLod(stratus,a+delta*.364,lod)*.289+
       textureLod(stratus,a+delta*.614,lod)*.197+
       textureLod(stratus,a+delta*.881,lod)*.123;
    float path=cloudVisibility(field);
    float vapour=.811+.34*field.b;
    vec3 occluded=vec3(.209,.319,.48);
    float facing=pow(max(.0,dot(ray,valleySun)),2.4);
    vec3 scattered=vec3(1.014,.781,.418)*(.162+.739*facing);
    vec3 slant=(fog*occluded+path*(fog*.45+scattered))*vapour;
    fog=mix(fog,slant,window);
  }
  #endif
  vec3 base=mix(fog,light,trans);
  if(cameraPosition.y<=145.)return base;
  base=mix(base,light,.228*smoothstep(145.,618.,cameraPosition.y));
  float high=smoothstep(490.,3810.,cameraPosition.y);
  if(high<.0001)return base;
  float column=(1.-exp(-max(1.,cameraPosition.y)*.000173))*range/max(520.,cameraPosition.y);
  float beyond=smoothstep(15710.,46521.,range);
  float optical=column*(.178-.063*middle+.132*beyond)+.00000271*range;
  // Less haze lies between two high points than along a ray ending at
  // the river. The last ranges still merge gradually with the horizon.
  optical*=1.-.536*smoothstep(1170.,3436.,p.y)*(1.-.78*beyond);
  vec3 vis=exp(-vec3(.679,1.171,1.762)*optical);
  float rim=pow(max(.0,dot(ray,valleySun)),7.);
  vec3 dusk=mix(vec3(.103,.217,.389),vec3(.897,.657,.421),rim);
  vec3 sky=mix(valleyMist(ray),dusk,smoothstep(1651.,7350.,cameraPosition.y));
  sky=mix(sky,valleyMist(ray),.651*beyond*(1.-smoothstep(7421.,16411.,cameraPosition.y)));
  return mix(base,light*vis+sky*(1.-vis),high);
}
// Matched light between the side valleys and the central basin. Sample
// all the way to the same physical surface on both sides of each ford.
vec3 basinAir(vec3 light,vec3 p){
  vec3 base=valleyAir(light,p);
  if(cameraPosition.y>=145.)return base;
  vec3 v=p-cameraPosition;
  float reach=max(.001,length(v));
  float y=clamp(min(p.y,cameraPosition.y)+abs(v.y)*.37,0.,96.);
  float depth=(.00353+.00376*exp(-.053*y))*reach;
  float facing=pow(max(.0,dot(v/reach,valleySun)),3.81);
  vec3 sky=mix(vec3(.139,.209,.244),vec3(.763,.639,.396),facing*.793);
  return mix(mix(sky,base,exp(-depth)),base,smoothstep(66.,145.,cameraPosition.y));
}
vec3 valleySky(vec3 direction,vec3 sun,float glare,float disk,float below) {
  vec3 ray=normalize(direction);
  float mu=max(.0,dot(ray,sun));
  vec3 c=valleyMist(ray);
  if(ray.y>0.){
    float f=.0;
    // The low overhead deck is only visible from underneath it. The
    // orbital camera sees the same clouds in the curved volume beneath.
    if(below>.0){
      vec2 p=(cameraPosition.xz*.00034+ray.xz*max(.01,1.23-.00034*cameraPosition.y)/max(.04,ray.y));
      vec2 drift=vec2(1.,.28)*valleyTime*.0037;
      float n=valleyCloud(p*vec2(1.15,1.92)+drift);
      #ifdef STRATUS
      vec3 point=cameraPosition+ray*(max(.0,3617.65-cameraPosition.y)/max(.021,ray.y));
      float slant=textureLod(stratus,solarPlane(point),clamp(-1.626*log2(max(.03,ray.y)),.0,5.)).a;
      float shade=smoothstep(14.,54.,cameraPosition.y);
      n=mix(n,mix(n,slant,.67),shade);
      #endif
      f=below*smoothstep(.024,.18,ray.y)*smoothstep(.447,.732,n);
      vec3 cloud=mix(vec3(1.55,1.357,1.06),vec3(.559,.682,.778),smoothstep(.49,.78,n));
      c=mix(c,cloud,f*.913);
    }
    c+=vec3(1.,.648,.318)*(.83*pow(mu,78.)+3.68*pow(mu,830.)+14.*pow(mu,2584.))*(1.-f*.871)*glare;
    c+=vec3(28.,25.,18.)*smoothstep(.999902,.999935,mu)*(1.-f*.78)*disk;
  }
  return c;
}
vec3 valleySky(vec3 direction){
  return valleySky(direction,valleySun,1.,1.,1.-smoothstep(1730.,3620.,cameraPosition.y));
}`,p=`#define STRATUS
`+l;function u(e){e&&(e.wrapS=e.wrapT=n);const a={valleyTime:{value:0},valleyCycle:{value:0},stratus:{value:e??null}},o=new v;o.setAttribute("position",new y([-1,-1,0,3,-1,0,-1,3,0],3));const i=new m({uniforms:a,depthWrite:!1,depthFunc:f,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=vec3((position.xy+projectionMatrix[2].xy) /
           vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.) * mat3(viewMatrix);
        gl_Position=vec4(position.xy,1.,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      ${e?p:l}
      void main(){gl_FragColor=vec4(valleySky(ray),1.);}`}),t=new d(o,i);t.name="Dawn · upper air",t.frustumCulled=!1,t.renderOrder=12001;function r(s,c){a.valleyTime.value=s,a.valleyCycle.value=Math.sin(c*2.39996323)}return{sky:t,uniforms:a,update:r}}export{l as c,u as m,p as v};
