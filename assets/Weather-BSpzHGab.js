const e=`precision highp sampler3D;
uniform sampler3D fft, gradients, clouds;
uniform sampler2D atmosphere, weave;
uniform vec4 field,cloudBox,shear,heights,swell[4];
uniform vec2 halfTexel,shift;
uniform float chop,clockS,depthEye,dusk;
uniform vec3 solar,flare,viewer,lensN,whaleCenter,whaleAxis;
const float dome=1.02;
uniform vec2 wake;
uniform float spray,strike;
uniform vec4 waterContacts[6];
uniform int rippleCount;
const float tau=6.28318530718;
const vec3 upAxis=vec3(0.,1.,0.);
float sat(float x){return clamp(x,0.,1.);}
float sqr(float x){return x*x;}
float glow(float x,float n){return pow(max(0.,x),n);}
vec2 rot(vec2 p,vec2 x){return vec2(dot(p,vec2(x.x,-x.y)),dot(p,x.yx));}
vec2 unrot(vec2 p,vec2 x){return vec2(dot(p,x),dot(p,vec2(-x.y,x.x)));}
vec3 freq(vec2 p,float t){return vec3(p*field.x,t*field.y)+halfTexel.xxy;}
vec3 secondFreq(vec2 p){return freq(rot(p,shear.xy)*shear.z,clockS*sqrt(shear.z))+vec3(shift,0.);}
vec3 displacement(vec2 p,out vec2 grade,out float bubbly,float lod){
    vec3 D=vec3(0.);grade=vec2(0.);
    for(int i=0;i<4;i++){
        vec4 S=swell[i];
        float t=dot(S.xy,p)-S.z*clockS+S.w;
        float A=heights[i],k=sin(t)*A;
        D.xz-=normalize(S.xy)*(k*chop);
        D.y+=cos(t)*A;
        grade+=S.xy*k;
    }
    vec4 a=textureLod(fft,freq(p,clockS),lod);
    vec4 b=textureLod(fft,secondFreq(p),lod+0.4);
    vec3 d0=(a.grb*2.-1.)*field.wzw;
    vec3 d1=(b.grb*2.-1.)*field.wzw;
    d1.xz=unrot(d1.xz,shear.xy);
    bubbly=a.a+.36*b.a;
    return D+d0+d1*shear.w;
}
vec3 cloudUVW(vec3 p){
    vec2 wind=vec2(332.*sin(.026*clockS),137.*sin(.021*clockS+.53));
    return vec3((p.x-wind.x)*cloudBox.x+.5,(p.y-cloudBox.y)*cloudBox.z,(p.z-cloudBox.w-wind.y)*cloudBox.x+.5);
}
// Azimuth warped for high angular density around the hero composition.
const float azimuthScale=.47;
float skyU(vec3 v){
    return atan(v.x,max(.00001,length(v.xz)-v.z)*azimuthScale)*2./tau+.5;
}
vec2 skyUV(vec3 v){return vec2(skyU(v),sqrt(sat(abs(v.y))));}
vec4 skyMap(vec3 v){return texture2D(atmosphere,skyUV(v));}
vec3 horizon(vec3 v){return texture2D(atmosphere,vec2(skyU(v),.023)).rgb;}
float visibility(vec2 p) {
    vec3 c=vec3(p.x,0.,p.y)+solar*((cloudBox.y+80.)/solar.y);
    float a=textureLod(clouds,cloudUVW(c),0.).g;
    float cutoff=textureLod(weave,p*.00125-vec2(.016,.003)*clockS,1.).r;
    return .22+.78*smoothstep(.12,.82,a*(.24+.97*cutoff));
}
// A wet dome retains both halves of the horizon during a split shot.
// Its local normal follows the displaced surface at the camera.
float submersion(vec3 ray){
    if(abs(depthEye)>1.41)return step(0.,depthEye);
    vec3 p=viewer+ray*dome;
    vec4 ripple=textureLod(weave,p.xz*.42-clockS*vec2(.08,.031),1.);
    float wet=depthEye-dot(lensN,ray)*dome+.087*(ripple.r-.5)+.041*(ripple.a-.5);
    return smoothstep(-.038,.038,wet);
}
vec3 meniscus(vec3 above,vec3 below,float wet){
    float edge=4.*wet*(1.-wet);
    vec3 boundary=mix(mix(above,below,.5)*.42,vec3(.45,.83,.98),smoothstep(.62,.91,wet));
    return mix(mix(above,below,wet),boundary,edge*.59);
}
// Wavelength-weighted scattering, plus shafts following the refracted sun.
vec3 column(vec3 ray,vec3 eye,float time) {
    vec3 sunwater=normalize(vec3(-.18,.77,-.615));
    vec3 P=eye+ray*16.;
    float y=sat(.51+.65*ray.y);
    vec2 q=(P.xz-P.y*sunwater.xz/sunwater.y)*.007;
    vec4 a=texture2D(weave,q+vec2(.009,.001)*time);
    vec4 b=texture2D(weave,q*vec2(2.32,3.61)-vec2(.005,.0015)*time);
    float g=sat(dot(ray,sunwater));
    float rays=smoothstep(.21,.72,a.g*.73+b.a*.27);
    float shade=.84+.41*rays;
    vec3 scatter=mix(vec3(.001,.018,.052),vec3(.011,.32,.39),y*y);
    scatter+=vec3(.055,.28,.31)*(.50+1.6*rays)*(glow(g,7.)+.7*glow(g,48.));
    return scatter*shade*exp(min(eye.y,0.)*.057);
}
`,t=`varying vec2 st;
uniform int steps;
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){
    float az=(st.x-.5)*tau*.5;
    float a=2.*atan(sin(az)*azimuthScale,cos(az));
    float y=st.y*st.y;
    float flatLen=sqrt(max(.00001,1.-y*y));
    vec3 rd=vec3(sin(a)*flatLen,y,-cos(a)*flatLen);
    vec3 eye=viewer;
    float g=sat(dot(rd,solar));
    float haze=glow(1.-y,4.);
    float mu=glow(g,6.);
    vec3 clear=mix(vec3(.025,.081,.175),vec3(.29,.43,.52),haze);
    clear=mix(clear,vec3(.94,.59,.29),mu*haze*.8);
    clear+=flare*(.069*mu+.163*glow(g,21.)+.89*glow(g,193.));
    // Fast high cirrus drifts above the 3D storm. A lower, distant bank
    // contributes blue-gray shapes where the sky meets the open ocean.
    vec2 high=rd.xz/max(.072,rd.y)*.071-vec2(.0034,.0007)*clockS;
    high=vec2(high.x+.54*high.y,.32*high.y);
    vec4 cirrus=textureLod(weave,high,.54);
    vec4 wisps=textureLod(weave,high*3.6,.93);
    float highMask=smoothstep(.37,.73,cirrus.r*.69+wisps.a*.31)*smoothstep(.005,.18,y);
    clear+=vec3(.12,.13,.14)*highMask*(.7+mu);
    vec2 bankUv=vec2(a*.34-.001*clockS,y*1.7+.15);
    vec4 billow=textureLod(weave,bankUv,.24);
    vec4 drift=textureLod(weave,bankUv*4.7,.61);
    float ridge=.014+billow.g*.059+drift.r*.034;
    float summit=ridge-y;
    float inscatter=smoothstep(-.001,.024,summit)*smoothstep(.0,.046,y);
    vec3 bank=mix(vec3(.076,.128,.188),vec3(.27,.32,.35),billow.a);
    bank+=flare*(mu*.41+glow(g,17.)*.45)*(.26+.68*drift.g);
    clear=mix(clear,bank,inscatter*.57);
    clear=mix(clear,clear*vec3(1.05,.81,.68),dusk);
    float lo=max(0.,(cloudBox.y-eye.y)/max(y,.0001));
    float hi=min(22600.,lo+1./(cloudBox.z*max(y,.0001)));
    float stepLen=max(0.,hi-lo)/float(steps);
    vec3 light=vec3(0.);
    float tr=1.;
    float phase=.047+.86*glow(g,11.)+1.11*glow(g,95.);
    float jitter=mix(.48,.52,hash(gl_FragCoord.xy));
    // A ray integral through the moving density volume. Stored sun and
    // skylight transmittance avoid nested steps and preserve silver edges.
    if(stepLen>0.){
      for(int i=0;i<56;i++){
        if(i>=steps || tr<.008)break;
        float u=(float(i)+jitter)/float(steps);
        float depth=mix(lo,hi,u*(.11+.89*u));
        float ds=stepLen*(.11+1.78*u);
        vec3 p=eye+rd*depth;
        vec3 c=textureLod(clouds,cloudUVW(p),0.).rgb;
        vec4 erosion=textureLod(weave,p.xz*.00059+p.y*.00071-vec2(.005,.001)*clockS,.61);
        float alpha=sat(c.x-.43*(erosion.a-.29)-.22*(erosion.r-.35));
        alpha*=smoothstep(.005,.11,c.x);
        float absorb=1.-exp(-ds*alpha*.0041);
        vec3 ambient=mix(vec3(.012,.025,.046),vec3(.27,.364,.51),c.z*c.z);
        float rim=(.17+.83*c.y)*c.y;
        float detail=.76+.29*erosion.g+.23*erosion.r;
        vec3 luminance=(ambient+flare*(.42+phase)*rim)*detail;
        float aerial=1.-exp(-depth*.000042);
        luminance=mix(luminance,clear,aerial*.77);
        light+=luminance*absorb*tr;tr*=1.-absorb;
      }
    }
    vec3 sky=light+clear*tr;
    // Light scattering along the clear-air segment below the cloud deck.
    float slit=0.;
    for(int i=0;i<5;i++){
        vec3 m=eye+rd*((float(i)+.4)*min(5700.,lo)*.2);
        vec3 mask=textureLod(clouds,cloudUVW(m+solar*((cloudBox.y-m.y)/solar.y)),0.).rgb;
        slit+=mask.g*.2;
    }
    float scatter=slit*glow(g,17.)*(1.-glow(g,220.));
    vec2 shadeUv=vec2(atan(rd.x-solar.x,max(.026,solar.y-rd.y))*.317+.003*clockS,.46+rd.y*.14);
    vec4 shade=textureLod(weave,shadeUv,.82);
    float shadow=smoothstep(.21,.74,shade.r*.61+shade.a*.39);
    sky+=flare*scatter*(.27+shadow*.52)*(1.-smoothstep(.04,.23,rd.y));
    float veil=glow(1.-y,15.);
    vec2 r=vec2(a*4.31-.94*y-clockS*.0077,y*.23+clockS*.012);
    vec2 streak=textureLod(weave,r,.96).ra*.73+textureLod(weave,r*vec2(3.4,1.3),1.14).ag*.27;
    float curtain=glow(1.-y,4.)*(1.-smoothstep(.067,.145,y))*smoothstep(-.015,.028,y);
    float storm=smoothstep(-.11,.27,rd.x)*(1.-smoothstep(.47,.96,rd.x))*curtain;
    sky=mix(sky,vec3(.065,.112,.169),storm*(.49+.37*streak.x));
    float shafts=(.73+.40*streak.y)*glow(g,27.)*veil;
    sky+=flare*shafts*.11;
    gl_FragColor=vec4(sky,tr);
}
`,a={vertexShader:`
varying vec2 st;
void main(){
  st=position.xy*.5+.5;
  gl_Position=vec4(position.xy,0.,1.);
}`,fragmentShader:e+`
`+t,toneMapped:!1,depthWrite:!1,depthTest:!1};export{e as c,a as s};
