import{D as t}from"./worlds-DGTKYMYG.js";const n=`// Rays and positions are in the apartment's metre space. Only integrate
// the segment inside the studio. The same calculation is used by the low
// resolution lighting pass and by the high resolution opaque fragments.
vec2 loftSpan(vec3 o,vec3 d){
    vec3 inv=1./mix(d,vec3(1.e-6),lessThan(abs(d),vec3(1.e-6)));
    vec3 a=(vec3(-4.53,-.01,-11.02)-o)*inv;
    vec3 b=(vec3(4.51,3.205,.005)-o)*inv;
    vec3 lo=min(a,b),hi=max(a,b);
    float begin=max(0.,max(lo.x,max(lo.y,lo.z)));
    float end=min(hi.x,min(hi.y,hi.z));
    return vec2(begin,max(.0001,end-begin));
}
#ifdef TRACE_AIR
precision highp sampler3D;
uniform sampler3D daylightVolume;
uniform mat4 rayMatrix;
uniform float time;
varying vec2 uvAir;
void main(){
    vec3 d=normalize((rayMatrix*vec4(uvAir*2.-1.,.8,1.)).xyz);
    vec2 span=loftSpan(cameraPosition,d);
    vec3 p=cameraPosition+d*span.x;
    vec3 q=p+span.y*d;
    // Oblique coordinates hold the long axis of every shaft parallel
    // to texture Z. The spacing in X and Y is roughly two centimetres.
    vec3 bias=vec3(-.40*.214285714,.079*.818181818,.5);
    vec3 scale=vec3(1./21.,1./5.5,1./9.);
    vec3 origin=vec3(-.40*p.x-p.z,p.y+.079*p.x,p.x)*scale+bias;
    vec3 lengthUV=vec3(-.40*d.x-d.z,d.y+.079*d.x,d.x)*scale*span.y;
    float xi=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec4 sums=vec4(0.);
    for(int i=0;i<AIR_STEPS;i++){
        float t=(float(i)+.167+.666*xi)/float(AIR_STEPS);
        vec3 pos=origin+t*lengthUV;
        float vis=textureLod(daylightVolume,pos,0.).r;
        vec3 s=mix(p,q,t);
        float flutter=sin(s.z*1.647+time*.493+s.x*.85)+sin(s.x*2.372+s.y*2.19-time*.393);
        float density=.803+.101*flutter;
        density*=.679+.486*smoothstep(.441,2.698,s.y);
        float flux=vis*density/float(AIR_STEPS);
        sums+=flux*step(vec4(t),vec4(.25,.5,.75,1.));
    }
    gl_FragColor=sums;
}
#else
uniform vec2 airPixel;
uniform sampler2D beamLight;
uniform float scatterAmount;
vec3 daylightAir(vec3 c,vec3 d,float r,vec3 sun){
    if(scatterAmount<.00001)return c;
    vec2 clip=loftSpan(cameraPosition,d);
    float dist=clamp(r-clip.x,0.,clip.y);
    float u=dist/clip.y;
    vec4 light=texture2D(beamLight,gl_FragCoord.xy*airPixel);
    vec4 w=clamp(4.*u-vec4(0.,1.,2.,3.),0.,1.);
    float sum=dot(light-vec4(0.,light.xyz),w)*clip.y;
    float cosine=clamp(dot(sun,d),0.,1.);
    float mu=1.-cosine;
    float lobe=.063+.176/(.158+mu*1.59)+.0243/(.0069+mu*1.72);
    vec3 extinction=exp(-dist*scatterAmount*vec3(.026,.03,.039));
    vec3 fog=vec3(.034,.062,.12)*(1.-extinction);
    fog+=vec3(.036,.0221,.0089)*(sum*scatterAmount*lobe);
    return c*extinction+fog;
}
#endif
`,o=`uniform sampler2D interior;
const vec3 sun=normalize(vec3(-1.,.079,.40));
const vec3 daylight=vec3(13.71,5.936,2.15);
const float pi=3.14159265359;
float sat(float k){return clamp(k,0.,1.);}
float sq(float k){return k*k;}
vec2 dirUV(vec3 r){
    return vec2(atan(r.x,-r.z)*.15915494,asin(clamp(r.y,-1.,1.))*.318309886)+.5;
}
vec3 ibl(vec3 r,float rough){
    vec3 p=textureLod(interior,dirUV(normalize(r)),clamp(10.*rough,0.,9.8)).rgb;
    return 5.88*p*p;
}
float distribution(float NH,float rough){
    float a2=pow(rough,4.);
    return a2/max(.000001,pi*sq(sq(NH)*(a2-1.)+1.));
}
vec3 ggx(vec3 f0,vec3 N,vec3 V,vec3 L,float NV,float rough){
    vec3 H=normalize(V+L);
    float VH=sat(dot(V,H)),NH=sat(dot(N,H)),NL=sat(dot(N,L));
    float k=sq(rough+1.)*.125;
    float v=1./max(.0001,(NV*(1.-k)+k)*(NL*(1.-k)+k));
    vec3 F=f0+(1.-f0)*pow(1.-VH,5.);
    return .25*F*distribution(NH,rough)*v*NL;
}
`,e=`// Rest coordinates correspond to the cushion and skull in Companion.hpp.
// Pigment stays pinned to the fur while the live pose continues to breathe.
mat2 turnFur(float angle){
    float c=cos(angle),s=sin(angle);
    return mat2(c,s,-s,c);
}
vec3 onCushion(vec3 p){
    p-=vec3(-.983,.478,-3.194);
    p.xz=turnFur(.718)*p.xz;
    return p;
}
vec3 muzzle(vec3 p){
    p-=vec3(.082,.083,.073);
    p.xz=turnFur(-.4)*p.xz;
    p.yz=turnFur(-.093)*p.yz;
    p.xy=turnFur(.217)*p.xy;
    return p;
}
#ifdef RESTING_POSE
uniform vec2 wakeCat;
vec3 breathingPose(vec3 rest,float id,vec2 uv,float t){
    vec3 p=onCushion(rest);
    vec3 move=vec3(0.);
    float breath=.77*sin(t*1.983)+.145*sin(t*1.179)+.085*sin(t*4.112+.9);
    if(id==30.){
        float chest=smoothstep(.014,.15,p.y)*(1.-smoothstep(.041,.176,p.x));
        move=vec3(p.x*.0056,.00263,p.z*.0086)*chest*breath;
    }
    if(id==32.||id==33.){
        float signX=sign(muzzle(p).x);
        float clock=t*(.416+.041*signX)+1.52*signX;
        float flick=exp(-67.*pow(abs(sin(clock)),2.))*cos(t*18.9+signX*1.48);
        move=vec3(signX*.0093,-.0054,-.0073)*flick*smoothstep(.16,.97,uv.y);
    }
    if(id==31.||id==32.||id==33.||id==35.||id==36.||id==38.){
        vec3 h=muzzle(p);
        move+=vec3(-.00031*h.y*17.,.00043,-.000169)*breath;
        if(id==36.){
            float end=smoothstep(.024,.084,abs(h.x));
            float flutter=exp(-43.*pow(abs(sin(.409*t+.427)),2.))*sin(29.*t+17.*h.x);
            move.y+=end*(.00046*sin(t*1.86+37.*h.x)+.00123*flutter);
            move.z+=end*.00052*sin(t*2.871);
        }
    }
    if(id==34.)move.y+=.00029*breath;
    if(id==37.){
        float tip=smoothstep(.78,1.,uv.y)*exp(-27.*pow(abs(sin(.271*t+.61)),2.));
        move=tip*vec3(.0027*sin(3.74*t),.00073,.0029*cos(3.24*t));
    }
    if(wakeCat.y>.001){
      float t=wakeCat.x;
      if(id==32.||id==33.){
        float accent=sin(t*17.13+sign(muzzle(p).x));
        move+=vec3(.019,.008,-.017)*accent*wakeCat.y*smoothstep(.1,.91,uv.y);
      }
      if(id==37.){
        float lift=smoothstep(.41,1.,uv.y)*wakeCat.y;
        move+=lift*vec3(.049*sin(t*4.),.047+.016*cos(t*4.),.025*cos(t*4.));
      }
      if(id!=37.&&id!=34.&&id!=30.)move+=vec3(.003,.009,.005)*wakeCat.y;
    }
    move.xz=turnFur(-.718)*move.xz;
    return rest+move;
}
#else
vec3 tabby(vec3 rest,float id,vec2 uv,sampler2D noiseMap){
    vec3 p=onCushion(rest);
    vec3 field=id==31.?muzzle(p):p;
    vec2 warp=field.xy+field.z*vec2(.647,.529);
    float clump=texture2D(noiseMap,warp*4.8).r-.493;
    // Combs are local to the face. Fine strands open out across the
    // cheeks and draw together along the bridge. On the tail they follow
    // the swept centre line in both colour and texture.
    vec2 coarse=warp;
    float cheekWeight=0.;
    vec2 cheeks=vec2(0.);
    if(id==31.){
        vec3 a=field;
        a.x=abs(a.x);
        cheekWeight=smoothstep(.008,.035,a.x)*(1.-smoothstep(.002,.029,a.y))
            +.38*(1.-smoothstep(-.031,-.003,a.y));
        cheekWeight=clamp(cheekWeight,0.,1.);
        cheeks=vec2((a.y+.253*a.z+.018)*(.072/(a.x+.048)),a.x-.817*a.z);
        float centre=field.x*(.059/max(.014,.072+a.y-.197*a.z));
        coarse=vec2(centre,a.y-.737*a.z);
    }else if(id==37.){
        coarse=vec2(uv.x*.15,uv.y*.592);
    }else if(id==33.||id==32.){
        coarse=uv*vec2(.046,.096);
    }
    coarse.x+=.00097*sin(102.*coarse.y+54.*coarse.x);
    vec2 frequency=vec2(46.3,3.93);
    float comb=texture2D(noiseMap,coarse*vec2(24.6,5.1)+.61).r-.5;
    float hair=texture2D(noiseMap,coarse*frequency).r-.5;
    if(id==31.){
        hair=mix(hair,texture2D(noiseMap,cheeks*frequency).r-.5,cheekWeight);
        comb=mix(comb,texture2D(noiseMap,cheeks*frequency*.46).r-.5,cheekWeight);
    }
    vec3 seal=vec3(.067,.043,.028),brown=vec3(.338,.234,.137);
    vec3 ivory=vec3(.921,.836,.682);
    vec3 fur=brown;
    if(id==30.){
        float back=p.z+.047-2.4*p.x*p.x+.0073*clump;
        float ridge=1.-smoothstep(.003,.032,abs(back));
        float line=p.x*136.+p.y*42.+2.2*sin(22.*p.z+5.*p.x)-2.09*cos(39.*p.x+31.*p.y);
        line+=1.91*clump+.57*sin(94.*p.y);
        float stripe=smoothstep(.061,.714,cos(line)+.38*clump+1.642*comb);
        stripe*=.703+.231*sin(line*.41+p.z*7.+.49*clump);
        float shade=.197+.145*(1.-smoothstep(.026,.119,p.y));
        fur=mix(brown,vec3(.702,.529,.387),shade);
        fur=mix(fur,seal,min(.919,.1+.74*stripe+.398*ridge));
    }else if(id==31.){
        vec3 r=muzzle(p);r.x=abs(r.x);
        vec2 eye=r.xy-vec2(.023,.002);
        float ring=length(eye*vec2(42.,72.));
        float hairline=dot(r.xy,vec2(372.,-41.))+cos(r.y*108.)+1.963*clump+.6*sin(175.*r.x+121.*r.y);
        float brownLine=smoothstep(.23,.753,cos(hairline)+1.76*comb);
        brownLine*=smoothstep(.013,.036,r.y+clump*.016);
        float side=smoothstep(.031,.056,r.x);
        float cheek=cos(r.y*387.+r.x*139.-r.z*169.+4.67*clump);
        brownLine+=side*smoothstep(.12,.767,cheek+2.61*comb);
        brownLine*=.788+.211*clump;
        fur=mix(brown,seal,clamp(brownLine,0.,1.));
        fur=mix(fur,ivory,.71*(1.-smoothstep(.43,1.29,ring+clump))*.828);
        float eyeLid=r.y+.0011-.0052*smoothstep(.012,.042,r.x)+.0029*sin((r.x-.014)*110.);
        float lash=1.-smoothstep(.00078,.0039,abs(eyeLid+.0012*comb));
        fur=mix(fur,seal,lash*(1.-smoothstep(.58,1.248,ring)));
        float pale=1.-smoothstep(-.036,-.009,r.y+r.x*.16+clump*.022);
        pale=max(pale,1.-smoothstep(.012,.035,length(r.xy-vec2(.011,-.026))+.0045*comb));
        float whisker=1.-smoothstep(.016,.031,length((r.xy-vec2(.013,-.024))*vec2(1.12,.821))+.0031*hair);
        fur=mix(fur,ivory,max(pale,whisker));
    }else if(id==32.||id==33.){
        float rim=smoothstep(.186,.39,abs(uv.x-.5)+.258*clump+.281*comb);
        fur=id==32.?mix(brown,seal,.16+.81*uv.y):mix(vec3(.441,.237,.173),ivory,.739*rim);
        fur=mix(fur,seal,.67*smoothstep(.382,.513,abs(uv.x-.5)+.138*clump));
    }else if(id==34.)fur=ivory;
    else if(id==37.){
        float mark=.5+.5*cos(uv.y*51.2+2.8*clump+2.4*comb+.39*sin(uv.x*6.283));
        float bands=smoothstep(.281,.914,mark);
        vec3 sand=mix(brown,ivory,.169);
        fur=mix(sand,seal,max(bands*.844,smoothstep(.897,.974,uv.y)));
    }
    return fur*clamp(.971+.319*clump+.599*comb+1.043*hair,.35,1.58);
}
#endif
`,a=`attribute vec4 style, baked;
uniform float time, phase;
uniform vec3 breeze;
uniform vec3 sway;
// With MSAA, a fragment can cover the edge of a narrow bevel while
// its pixel centre lies outside it. Evaluate at a covered sample so
// interpolated radiance cannot extrapolate across the silhouette.
centroid varying vec3 leaf;
centroid varying vec3 pt,nor;
// Each face uses one tint and finish at all three vertices. Interpolating
// identical values avoids a Metal index conversion for flat attributes
// when the first apartment mesh enters the city view.
centroid varying vec3 dye;
centroid varying vec4 light;
centroid varying vec2 tex;
centroid varying float kind;
void main() {
    pt=position;
    leaf=position;
    nor=normal;
    tex=uv;
    dye=style.rgb/255.;
    kind=style.w;
    light=baked;
    float id=mod(style.w,128.);
    if((id==56.||id==57.||id==59.)&&pt.z< -5.48&&pt.x>-.105){
        if(id!=59.)tex=vec2(leaf.x+.33*leaf.z,leaf.y-.74*leaf.z)*25.;
        float center=pt.x<.75?.32:pt.x<1.63?1.21:2.06;
        float impulse=pt.x<.75?sway.x:pt.x<1.63?sway.y:sway.z;
        float angle=impulse*(1.-smoothstep(.391,.44,abs(center-pt.x)));
        vec3 hinge=vec3(center,1.892,-6.359+.145*(center-1.187));
        vec3 v=pt-hinge;
        float roll=.103*angle,twist=.338*angle;
        mat2 swing=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
        mat2 swivel=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
        v.xy=swing*v.xy;v.xz=swivel*v.xz;
        nor.xy=swing*nor.xy;nor.xz=swivel*nor.xz;
        pt=hinge+v;
    }
    if(id>=30.&&id<40.)pt=breathingPose(position,id,uv,time);
    else if(id==13.) {
        float foot=1.-smoothstep(.05,3.05,position.y);
        float curl=.053*sin(position.z*1.757+position.y*1.117+time*.73)
                  +.033*sin(position.z*2.62+position.y*.428-time*.56);
        if(position.z< -10.)pt.z+=foot*curl;
        else pt.x+=foot*curl;
        pt.y+=foot*.013*sin(time*.84+position.z*2.61);
    } else if(id==12.) {
        float falloff=1.-smoothstep(.01,.24,length(position-vec3(-.42,1.232,-4.08)));
        vec3 move=vec3(.0038*sin(time*.88+position.y*2.4+position.x*3.4),0.,
            .0025*sin(time*.71+position.x*2.2+position.z*3.2));
        if(position.x< -4.513){
            float slack=1.-smoothstep(1.956,3.137,position.y);
            float drift=time*1.393+position.z*1.843+position.y*1.753;
            move+=slack*vec3(.019*cos(drift),.0039*sin(drift+1.),.025*sin(drift));
            nor.z+=slack*.135*cos(drift*2.749);
        }
        pt+=mix(move,breeze,falloff);
        nor.x+=.017*sin(time*.66+position.z*5.2);
    }
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
}
`,i=`uniform float time, phase, progress,shutter,sketchAge;
uniform vec3 flashOrigin;
uniform int lightCount;
uniform vec4 lightSpots[6];
uniform sampler2D grain, oak, indirect, visibility, outside, cuticle, prints, keys;
uniform sampler2D pigment, relief, boards, topcoat, caustic;
uniform vec2 roomPixel;
uniform vec4 reflectance;
centroid varying vec3 leaf;
centroid varying vec3 pt,nor;
centroid varying vec3 dye;
centroid varying vec4 light;
centroid varying vec2 tex;
centroid varying float kind;
float n(vec2 q){return texture2D(grain,q).r;}
vec3 printPanel(vec2 q,float k){
    vec2 o=vec2(mod(k,3.),floor(k/3.));
    vec3 p=texture2D(prints,(o+mix(vec2(.004),vec2(.996),vec2(q.x,1.-q.y)))/3.).rgb;
    return pow(max(p,vec3(0.)),vec3(2.18));
}
vec3 bump(vec3 p,vec3 normal,float h){
    vec3 x=dFdx(p),y=dFdy(p);
    vec3 cx=cross(y,normal),cy=cross(normal,x);
    float det=dot(x,cx);
    vec3 g=(dFdx(h)*cx+dFdy(h)*cy)*sign(det);
    return normalize(normal-g/max(1e-14,abs(det)));
}
// Near the droplet the far wall is many metres beyond the plane of focus.
// Average over the entrance pupil in the measured room radiance, anchored
// in space. Hot returns from the glassware and window mouths form discs.
float aperture(vec3 r,vec3 source,float radius){
    float x=length(r-normalize(source))/radius;
    return (.76+.218*smoothstep(.718,.949,x))*(1.-smoothstep(.861,1.077,x));
}
vec3 nearBokeh(vec3 c,vec3 ray,float range) {
    float scale=smoothstep(.927,1.379,progress);
    float weight=scale*smoothstep(.125,.552,range);
    if(weight<=0.)return c;
    vec3 r=normalize(mix(ray,normalize(pt-vec3(-.42,1.232,-4.08)),.51));
    vec3 u=normalize(cross(r,vec3(.001,1.,.012))),v=cross(r,u);
    float radius=.033+.023*scale+.029*smoothstep(1.405,1.774,progress);
    float lod=.379+.067*scale;
    vec3 hue=ibl(r,lod);
    vec2 k=vec2(.714,.02);
    for(int j=0;j<8;j++){
        vec3 d=r+radius*(k.x*u+k.y*v);
        hue+=ibl(d,lod);
        k=mat2(.707107,.707107,-.707107,.707107)*k;
    }
    hue*=vec3(.078,.088,.096);
    vec3 lens=hue/(1.+.63*hue)+vec3(.007,.006,.004);
    float a=aperture(r,vec3(-3.994,1.827,-6.94),radius*.924)*.698+
           aperture(r,vec3(-3.81,1.535,-6.86),radius*.876)*.533+
           aperture(r,vec3(-2.7,.829,-6.896),radius*.73)*.281+
           aperture(r,vec3(-2.51,.814,-6.906),radius*.66)*.168+
           aperture(r,vec3(1.493,.559,-6.815),radius*.812)*.218+
           aperture(r,vec3(1.917,.632,-6.895),radius*.829)*.171+
           aperture(r,vec3(2.733,.711,-6.795),radius*.907)*.21+
           aperture(r,vec3(3.29,.39,-6.81),radius*.883)*.304+
           aperture(r,vec3(2.651,-.241,-6.71),radius*.64)*.161+
           aperture(r,vec3(-2.983,-.509,-6.81),radius*.534)*.271;
    lens+=vec3(.823,.525,.261)*a;
    return mix(c,lens,weight);
}
// Scanned colour, occlusion, two slopes and roughness share a
// wrapped atlas. Take gradients before wrapping at the edge of a tile.
vec3 sampleSurface(vec2 q,vec2 tile,float gain,inout vec3 N,out float scatter){
    vec2 s=(tile+.015625+fract(q)*.96875)*.5;
    vec2 dx=dFdx(q),dy=dFdy(q);
    vec2 a=dx*.484375,b=dy*.484375;
    vec3 albedo=textureGrad(pigment,s,a,b).rgb;
    vec3 surface=textureGrad(relief,s,a,b).rgb-.50196;
    vec3 du=dFdx(pt),dv=dFdy(pt);
    vec3 ux=cross(dv,N),vx=cross(N,du);
    vec3 x=ux*dx.x+vx*dy.x;
    vec3 y=ux*dx.y+vx*dy.y;
    float scale=inversesqrt(max(1.e-32,max(dot(x,x),dot(y,y))));
    float live=1.-smoothstep(.024,.117,max(length(dx),length(dy)));
    N=normalize(N+gain*(x*surface.r+y*surface.b)*scale*live);
    scatter=surface.g*live;
    return albedo;
}
float kitchenSeed(vec2 p){
    return fract(dot(fract(p*vec2(.314779,.08497)),vec2(117.53,39.19)));
}
float scoring(vec2 p){
    vec2 cell=floor(p);
    float seed=kitchenSeed(cell);
    vec2 dir=normalize(vec2(1.,(seed-.5)*1.166));
    vec2 t=fract(p)-.5;
    float along=dot(t,dir);
    float across=dot(t,vec2(-dir.y,dir.x))+.147*sin(seed*17.);
    float pixel=max(.001,length(fwidth(p)));
    float groove=1.-smoothstep(.0004,.0013+pixel*.61,abs(across));
    float ends=1.-smoothstep(.09,.25+.162*seed,abs(along));
    return groove*ends*seed*min(1.,.004/pixel);
}
vec2 foam(vec2 p){
    vec2 id=floor(p);
    float seed=kitchenSeed(id);
    vec2 local=fract(p)-.5;
    local+=vec2(seed-.5,kitchenSeed(id.yx*13.)-.5)*.394;
    float r=.043+.276*seed*seed;
    float h=length(local);
    float footprint=max(.002,length(fwidth(p)));
    float aa=clamp(.521*footprint,.033,.483);
    float inside=(1.-smoothstep(r-aa,r+aa,h))*min(1.,r/footprint);
    float light=(1.-smoothstep(.022,.041+aa,length(local-vec2(-.382,.469)*r)))*inside;
    return vec2(inside,light);
}
void main(){
    float id=mod(floor(kind+.5),128.);
    vec3 view=cameraPosition-pt;
    vec3 V=normalize(view);
    vec3 N=normalize(nor);
    if(dot(V,N)<0.)N=-N;
    float range=length(view);
    if(progress>=1.379&&range>.553) {
        gl_FragColor=vec4(nearBokeh(vec3(0.),-V,range),1.);
        return;
    }
    // Specular lobe filtering across subpixel bevels. Use the geometric
    // normal before any texture detail and only broaden undersampled lobes.
    vec3 nx=dFdx(N),ny=dFdy(N);
    float variance=clamp(dot(nx,nx)+dot(ny,ny),0.,1.);
    vec3 tint=pow(max(dye,vec3(.0001)),vec3(2.2));
    vec3 transport=light.rgb;
    float visible=light.a;
    if(kind>127.5){
        transport=texture2D(indirect,light.rg).rgb;
        visible=texture2D(visibility,light.rg).r;
    }
    if(id==19.) {
        // Evaluate each pane at its actual depth. A few old runs in
        // the glass break the skyline and catch the light at a low angle.
        bool side=pt.x< -5.035;
        float travel=side?(cameraPosition.x+4.48)/max(.001,V.x):(cameraPosition.z+10.96)/max(.001,V.z);
        vec3 pane=cameraPosition-travel*V;
        vec2 sheet=side?vec2(-pane.z-.827,pane.y-.278):vec2(pane.x+3.78,pane.y-.967);
        vec2 paneSize=side?vec2(.56067,.5385):vec2(.455,.38075);
        vec2 st=sheet/paneSize;
        vec2 edge=min(fract(st),1.-fract(st))*paneSize;
        float seat=min(edge.x,edge.y);
        float narrow=(1.-smoothstep(.006,.058,seat))*(1.-smoothstep(2.39,2.461,pane.y));
        float broad=n(sheet*vec2(.193,.287));
        float channel=n(sheet*vec2(2.74,.223)+.021*broad);
        float pits=n(sheet*vec2(4.29,6.23));
        float glint=smoothstep(.57,.747,pits)*smoothstep(.419,.653,channel);
        float trail=smoothstep(.581,.736,channel)*.312;
        float scale=(.562+.897*pits)*(.23+.893*narrow);
        vec3 warp=vec3(channel-broad,broad-pits,pits-channel);
        vec2 q=dirUV(normalize(-V+cameraPosition*-.0024+.0159*warp));
        vec3 city=texture2D(outside,q).rgb;
        // Blue sky through wet glass and an interior reflection from the
        // actual paper shade. Its virtual image remains behind the pane.
        vec3 sky=vec3(.002,.005,.014)+city*city*vec3(.056,.156,.377);
        vec3 mirror=normalize(reflect(-V,N)+.007*warp);
        sky+=min(vec3(.56),ibl(mirror,.09))*vec3(.089,.071,.053);
        vec3 virtualLamp=vec3(-.405,2.245,-4.119)-pane;
        float dist=length(virtualLamp);
        float sep=dist*length((mirror-normalize(virtualLamp))*vec3(1.,1.56,1.));
        sky+=vec3(1.,.486,.193)*(.129*(1.-smoothstep(.382,.493,sep))+.073*exp(-sep*1.27));
        float thick=scale*(.181+trail+.417*glint)*(.737+broad);
        sky*=vec3(.982,.973,.969)*max(.31,1.-thick*.943);
        sky+=vec3(.136,.171,.221)*(.19*thick+.243*glint);
        sky+=vec3(.11,.154,.16)*sq(1.-sat(dot(N,V)))*(.542+.42*pits);
        sky=daylightAir(sky,-V,range,sun);
        gl_FragColor=vec4(nearBokeh(sky,-V,range),1.);return;
    }
    transport=clamp(transport,0.,1.);
    visible=sat(visible);
    vec3 ambient=2.*transport*transport;
    float loft=1.-smoothstep(.783,1.218,progress);
    ambient*=mix(vec3(.873,.917,.962),vec3(.264,.333,.476),loft);
    ambient*=.988+.012*sin(time*.306+pt.x*.52);
    float dust=n(tex*1.735);
    float micro=n(tex*11.7);
    float h=0.,rough=.66,metal=0.;
    float floorPolish=0.,tablePolish=0.;
    vec3 extra=vec3(0.);
    vec3 beam=vec3(mix(.72,1.,1.-smoothstep(.72,.977,pt.y)));
    if(id>=30.&&id<40.){
        rough=.914;
        if(id==35.)tint=vec3(.022,.011,.006);
        else if(id==38.){
            rough=.316;tint=vec3(.346,.143,.105);
            extra+=tint*vec3(.149,.116,.098)*(.552+.871*dust);
            h=.000023*micro;
        }
        else if(id==36.){rough=.608;extra+=vec3(.137,.084,.04);}
        else {
            tint=tabby(leaf,id,tex,grain);
            if(id==31.){
                vec3 head=muzzle(onCushion(leaf));
                float front=smoothstep(.015,.073,head.z);
                ambient+=vec3(.047,.041,.037)*front;
            }else if(id==33.){
                ambient+=vec3(.114,.069,.033)*smoothstep(.06,.77,tex.y);
            }
            float rim=pow(1.-sat(dot(V,N)),3.13);
            extra+=tint*rim*(.052+.398*visible)*vec3(1.,.786,.527);
        }
    }else if(id==52.){
        // Hand pressed glazed tiles. Each subtle crown catches a different
        // amount of the linear light under the wall cupboards.
        vec2 q=(pt.xy-vec2(.262,.956))*vec2(8.37,4.759);
        vec2 t=fract(q);
        vec2 lip=min(t,1.-t);
        vec2 aa=fwidth(q);
        float s=kitchenSeed(floor(q));
        float run=smoothstep(.003,.017+.41*aa.x,lip.x)*smoothstep(.003,.013+.41*aa.y,lip.y);
        float root=4.*t.x*(1.-t.x)*4.*t.y*(1.-t.y);
        float press=n(pt.xy*.77);
        tint=mix(vec3(.119,.113,.086),tint*(.776+.441*s+.137*press),run);
        h=.00077*run+.0023*root+.00076*press;
        rough=.314-.061*root+.24*(1.-run);
        float coat=exp(-sq((pt.y-1.58+.028*root)/.161));
        extra+=vec3(.42,.218,.064)*tint*coat*(.57+.483*s);
    }else if(id==53.){
        vec2 p=(pt.xy+vec2(-.56,.73)*pt.z)*4.677;
        float pore=n(p);
        float mottle=n(p*.17);
        tint*=vec3(.76+.54*pore,1.08,.69)*(.711+.41*mottle);
        h=.00031*pore;
        rough=.411+.174*pore;
        extra+=tint*vec3(.291,.154,.071)*(.35+.78*mottle);
    }else if(id==46.){
        vec2 q=pt.xy+pt.zz*vec2(.376,1.129);
        float flake=n(q*1.62);
        float oxide=n(q*5.41);
        float pitting=smoothstep(.576,.728,flake*.763+oxide*.341);
        float old=smoothstep(.416,.733,n(q*.312));
        float rubbed=smoothstep(.468,.723,oxide)*(1.-old);
        metal=.33+.39*rubbed;
        rough=clamp(.383+.252*old-.196*rubbed+.082*flake,.174,.793);
        tint=mix(tint*(.796+.441*oxide),vec3(.154,.057,.018),pitting*(.423+.372*old));
        tint+=vec3(.163,.117,.057)*rubbed*old;
        h=.00039*flake-.00037*pitting;
    }else if(id==1.||id==47.){
        // Wood fibers, endgrain, dried finish, rubbed areas and crossgrain scratches.
        bool floorboard=abs(pt.y)<.00079&&N.y>.95;
        vec2 q=tex;
        float seam=0.;
        if(floorboard){
            float board=floor(pt.x/.241);
            vec2 cut=vec2(fract(pt.x/.241),fract((pt.z+sin(board*16.)*3.)/2.142));
            float d=min(min(cut.x,1.-cut.x)*.241,min(cut.y,1.-cut.y)*2.142);
            seam=1.-smoothstep(.0001,max(.0028,fwidth(d)*1.31),d);
            q=pt.zx+vec2(sin(board*8.1)*3.7,board*.119);
            tint*=.777+.24*fract(sin(board*11.31)*341.);
        }
        vec2 grainUV=q*vec2(.526,2.11);
        float wood=texture2D(oak,grainUV).r;
        float detail=texture2D(oak,grainUV*vec2(4.1,3.41)).r;
        float pores=texture2D(oak,grainUV*vec2(1.67,4.52)).r;
        float wear=1.324*(wood-.5)+.591*(detail-.5)+.592*(pores-.5);
        tint*=vec3(.988,.967,.938)+wear*vec3(1.11,1.21,1.36)+.071*(micro-.47);
        tint*=1.-seam*.58;
        rough=clamp(.402-.224*wear-.098*(dust-.46)+.15*seam,.238,.73);
        h=.00051*(wood+.44*detail+.36*pores)-seam*.00036;
        if(id==47.){
            float fault;
            vec3 base=sampleSurface(q*vec2(.616,1.21),vec2(1.,0.),.643,N,fault);
            tint=mix(tint,pow(base,vec3(2.2))*vec3(1.68,2.174,3.53),.557);
            rough+=.107+fault*.269;
        }
        if(floorboard){
            floorPolish=reflectance.x;
            vec2 tile=pt.xz/2.169;
            float pits;
            vec3 scan=sampleSurface(tile,vec2(0.),.903,N,pits);
            vec3 boards=pow(scan,vec3(2.2))*vec3(1.25,1.233,1.172);
            float print=texture2D(grain,pt.xz*.377).r;
            tint=mix(boards,tint,.224)*(.922+.171*print);
            rough=clamp(.294+.094*(print-.453)+pits*.485-.632*wear+.18*seam,.181,.539);
            h*=.486;
        }
        if(pt.y>.739&&pt.y<.758&&abs(pt.x+.04)<1.546&&abs(pt.z+4.10)<.654){
            tablePolish=reflectance.y*smoothstep(.955,.998,N.y);
            float fault;
            vec2 planks=pt.xz*vec2(.859,1.229)+vec2(.232,.831);
            vec3 layer=sampleSurface(planks,vec2(1.,0.),.273,N,fault);
            float rings=dot(layer,vec3(1.99,1.53,.751))-.991;
            tint*=clamp(vec3(1.)+rings*vec3(1.167,1.373,1.426),vec3(.42),vec3(1.953));
            rough=clamp(rough+fault*.381-.049+(.156*rings),.235,.747);
            vec2 edge=vec2(1.54,.64476)-abs(pt.xz-vec2(-.04,-4.1));
            float roll=min(edge.x,edge.y);
            float rub=(1.-smoothstep(.001,.021,roll))*(.62+.6*dust+.23*pores);
            float terraces=abs(fract((pt.z+4.745)/.43)-.5)*2.;
            float seam=smoothstep(.978,.998,terraces)*(.18+.47*detail);
            tint=mix(tint,tint*vec3(.91,1.,1.11)+vec3(.104,.063,.029),rub);
            tint*=1.-.18*seam;
            rough+=.063*seam-.122*rub;
            float knot=length((pt.xz-vec2(.223,-4.01))*vec2(.529,1.31));
            float bark=(1.-smoothstep(.008,.052,knot+.017*(wood-.5)));
            tint*=1.-.36*bark*(.7+.3*cos(1130.*knot+pores*3.));
            if(pt.y>.753){
            vec2 spot=pt.xz-vec2(.47,-4.084);
            vec2 axis=normalize(vec2(1.,-.4));
            vec2 ray=vec2(dot(spot,axis),dot(spot,vec2(-axis.y,axis.x)));
            vec2 a=(ray*1000.+vec2(56.,128.))/vec2(1344.,256.);
            if(a.x>0.&&a.y>0.&&a.x<1.&&a.y<1.){
                float t=time*(.4565*8./(2.*pi));
                vec2 lo=vec2(a.x,(a.y+mod(floor(t),8.))*.125);
                vec2 hi=vec2(a.x,(a.y+mod(floor(t)+1.,8.))*.125);
                vec2 dx=dFdx(ray)*vec2(1000./1344.,.48828125);
                vec2 dy=dFdy(ray)*vec2(1000./1344.,.48828125);
                vec3 before=textureGrad(caustic,lo,dx,dy).rgb*3.984375;
                vec3 after=textureGrad(caustic,hi,dx,dy).rgb*3.984375;
                float coverage=smoothstep(.0,.073,min(min(a.x,1.-a.x),min(a.y,1.-a.y)));
                beam=mix(beam,mix(before*before,after*after,fract(t)),coverage);
            }
            vec2 mark=pt.xz-vec2(-.29,-3.659);
            float broken=n(pt.xz*1.74+.001*pores);
            float stain=1.-smoothstep(.0006,.0042,abs(length(mark)-.0359+.0014*(detail-.5)));
            float wash=1.-smoothstep(.00016,.00131,abs(length(mark+vec2(.002,-.0031))-.0334));
            float oil=(stain+.56*wash)*smoothstep(.32,.62,broken);
            tint*=1.-.247*oil;
            tint+=vec3(.064,.052,.036)*(1.-broken)*stain;
            float drip=1.-smoothstep(.00052,.00212,length(mark-vec2(.0281,.029)));
            drip+=1.-smoothstep(.00038,.00113,length(mark-vec2(.03215,.027)));
            tint*=1.-.31*drip;
            float scratch=scoring(pt.xz*vec2(6.96,8.86))+.6*scoring(pt.zx*vec2(10.7,15.1)+3.613);
            float patina=.5+.5*sin(dot(pt.xz,vec2(74.17,18.63))+.41*pores);
            tint*=1.+scratch*(.081+.194*patina);
            rough+=oil*.128+scratch*.093;
            h-=scratch*.000061;
            }
        }
    }else if(id==41.){
        // The short end faces the cup wall. Near-field clay and the
        // plate below modify the distant radiance on the brass.
        metal=.797;
        vec3 R=reflect(-V,N);
        vec3 cup=vec3(-.191,.803,-3.866)-pt;
        float reach=clamp(dot(cup,R),0.,.128);
        float reflected=length((cup-R*reach)*vec3(1.,.794,1.));
        float clay=1.-smoothstep(.036,.055,reflected);
        float lower=smoothstep(.12,.71,-R.y);
        vec3 warm=vec3(.514,.337,.174);
        extra+=warm*(.295*clay+.174*lower+.016);
        rough=.292+.068*(dust-.474);
        float stripe=(1.-smoothstep(.40,.94,length(fwidth(tex))*38.))*sin(tex.x*421.);
        h=.00000057*stripe;
    }else if(id==42.||id==44.){
        vec2 scratchAxis=vec2(.924,-.384);
        vec2 p=pt.xz-vec2(-.902,-3.868);
        vec2 local=vec2(dot(p,scratchAxis),dot(p,scratchAxis.yx*vec2(-1.,1.)));
        vec2 pat=(local-vec2(.007,.064))*vec2(18.,24.);
        float hand=exp(-dot(pat,pat))*(.21+.56*dust+.49*micro);
        metal=id==42.?.628:.337;
        rough=(id==42.?.432:.497)+.078*(dust-.5)-.138*hand;
        float drag=scoring(local*vec2(13.7,17.8));
        tint*=.914+.114*dust+.055*micro+.252*drag-.072*hand;
        float stripe=local.x*22197.+.82*sin(local.y*133.);
        h=.0000018*sin(stripe)*(1.-smoothstep(1.,3.2,fwidth(stripe)))+.000023*micro;
    }else if(id==43.||id==45.){
        float code=floor(dye.r*255.+.5);
        float ink=0.;
        if(id==43.){
            vec2 tile=vec2(mod(code,16.),floor(code/16.));
            vec2 q=clamp(tex,.026,.974);
            vec2 w=fwidth(tex);
            float r=textureGrad(keys,(tile+q)/vec2(16.,6.),dFdx(tex)/vec2(16.,6.),dFdy(tex)/vec2(16.,6.)).r;
            vec2 mask=1.-smoothstep(vec2(.433),vec2(.52)+min(w*.6,.24),abs(tex-.5));
            ink=clamp((.94-r)*1.16,0.,1.)*mask.x*mask.y;
        }
        float use=1.-smoothstep(.1,.95,length(tex-.5));
        tint=vec3(.019,.018,.017)*(.84+.39*micro)+vec3(.741,.729,.699)*ink;
        extra+=vec3(.179,.179,.172)*ink;
        rough=.568-.089*use+.067*(dust-.5);
    }else if(id==2.||id==3.){
        rough=.294+.13*(dust-.5);
        metal=.85;
        tint*=.91+.222*micro;
    }else if(id==4.){
        vec2 q=vec2(tex.x*5.3,tex.y*3.3);
        if(length(pt.xz-vec2(-.191,-3.866))<.094&&pt.y<.87){
            // Keep speckle spacing proportional to the wheel-thrown
            // stoneware rather than the spacing of the profile rings.
            vec3 clay=(pt-vec3(-.191,.768,-3.866))*17.2;
            q=clay.xz+clay.y*vec2(.371,.847);
            float rings=sin(1431.*pt.y+.17*sin(q.x*41.));
            tint*=.987+.016*rings;
            h=.000023*rings;
            if(pt.y<.782){
                vec2 p=pt.xz-vec2(-.14917,-3.82312);
                vec2 spoon=vec2(dot(p,vec2(.635,.772)),dot(p,vec2(-.772,.635)));
                float basin=length(spoon*vec2(58.,43.));
                float handle=length(vec2(spoon.x,spoon.y-clamp(spoon.y,.014,.116)));
                float shaft=(1.-smoothstep(.0018,.014,handle))*smoothstep(.004,.019,spoon.y);
                float contact=exp(-1.3*basin*basin)+.27*shaft;
                ambient*=1.-.716*contact;
                visible*=1.-.83*contact;
            }
        }
        float speck=n(q),mineral=n(q*6.71);
        float grainy=smoothstep(.626,.752,speck)*smoothstep(.394,.57,mineral);
        tint*=.928+.138*speck+.11*(mineral-.5)-.724*grainy;
        rough=.197+.217*speck+.127*grainy;
        h+=.000067*speck+.000036*mineral;
    }else if(id==5.||id==15.){
        vec2 q=pt.xz+pt.yy*vec2(.63,1.31);
        float m=n(q*.238),k=n(q*1.352);
        float vein=smoothstep(.463,.479,m+.08*k)*(1.-smoothstep(.48,.519,m+.08*k));
        h=.00044*k+.00029*micro;
        tint*=id==5.?(.937+.111*k+.043*(micro-.5)):(.82+.34*m-.147*vein+.091*(micro-.5));
        rough=id==5.?.84:.448;
        if(id==5.){
            bool ceiling=abs(pt.y-3.2)<.001;
            bool oldWall=pt.x>4.36&&abs(N.x)>.9;
            vec2 p=ceiling?pt.xz:abs(N.x)>.7?pt.zy:pt.xy;
            float cavity;
            vec3 chip=sampleSurface(p*vec2(.363,-.363),vec2(0.,1.),oldWall?.837:.227,N,cavity);
            vec3 reveal=mix(vec3(dot(chip,vec3(.451,.441,.108))),chip,oldWall?.941:.367);
            vec3 exposed=pow(reveal,vec3(2.2));
            float flake=1.-smoothstep(.41,.574,chip.g);
            tint=mix(tint,exposed*(oldWall?1.77:1.946),oldWall?.532+.31*flake:ceiling?.141+.07*flake:.264+.116*flake);
            rough+=.23*cavity;
        }
        if(pt.z< -10.88&&pt.x>.34)
            extra+=vec3(.693,.398,.193)*tint*exp(-4.*abs(pt.y-1.778))*smoothstep(.81,.997,pt.y);
    }else if(id==6.||id==7.||id==13.||id==55.){
        float pitch=id==7.?277.:668.;
        vec2 q=tex*pitch;
        vec2 warp=sin(q*6.283)*(1.-smoothstep(vec2(.12),vec2(.67),fwidth(q)));
        float thread=warp.x*warp.y;
        float tuft=n(tex*4.43);
        float fleck=.77+.43*tuft+.121*thread;
        tint*=fleck;
        h=.00082*tuft+.00011*thread;
        rough=.924;
        vec2 wovenUV=tex*(id==13.?vec2(5.3,5.1):id==7.?vec2(2.54,2.68):vec2(4.3));
        float threadSlope;
        vec3 cloth=sampleSurface(wovenUV,vec2(1.),1.27,N,threadSlope);
        tint*=mix(.572,1.421,clamp(1.7*cloth.g-.46,.0,1.));
        rough=clamp(rough+threadSlope*.2,.637,.988);
        if(id==55.){
            vec2 unit=tex/vec2(.455,.46);
            float edge=min(min(unit.x,unit.y),1.-max(unit.x,unit.y));
            float f=exp(-sq((edge-.025)/.0084));
            float mark=fract(198.*(unit.x+unit.y));
            float stitch=exp(-sq((mark-.5)/.29))*f;
            tint*=vec3(.958,.909,.862)*(.931+.193*micro-.51*f+.37*stitch);
            h+=.00023*stitch;
            if(pt.x<-.719&&pt.z> -3.504){
                vec3 p=onCushion(pt);
                float tail=length((p.xz-vec2(-.023,.034))*vec2(5.219,7.186));
                float shade=1.-smoothstep(.694,1.231,tail);
                ambient*=1.-.487*shade;
                visible*=1.-.87*shade;
            }
        }
        if(id==7.){
            vec2 d=min(tex,vec2(4.88,3.87)-tex);
            float edge=min(d.x,d.y);
            vec2 loom=tex+vec2(.005*tuft,.004*micro);
            vec2 q=abs(fract(loom*vec2(4.1,3.1))-.5);
            float diamond=abs(q.x+q.y-.391);
            float chevron=1.-smoothstep(.029,.052+fwidth(diamond),diamond);
            float thread=1.-smoothstep(.003,.011+fwidth(edge),abs(edge-.197));
            float inlay=1.-smoothstep(.0007,.0081,abs(edge-.123));
            float border=1.-smoothstep(.0007,.004,abs(edge-.035));
            float run=step(d.x,d.y)*tex.y+step(d.y,d.x)*tex.x;
            float weave=1.-smoothstep(.004,.008,abs(edge-.065-.012*sin(113.*run)));
            float band=(1.-smoothstep(.052,.068,abs(edge-.085)))*(.77+.228*tuft);
            tint*=.872+.144*tuft;
            tint*=1.-.143*chevron*smoothstep(.222,.281,edge);
            tint=mix(tint,tint*vec3(.192,.268,.271),band);
            tint=mix(tint,vec3(.154,.058,.031),max(inlay,max(thread,border))*(.421+.532*tuft));
            tint+=vec3(.214,.169,.083)*weave;
        }
        if(id==13.){
            float open=.074+.594*abs(nor.x)+.232*abs(nor.z);
            float shadow=1.-smoothstep(2.87,3.25,pt.y);
            float bevel=pow(1.-sat(dot(V,N)),2.);
            float rib=pow(sat(dot(sun,-V)),4.);
            float stitch=1.-smoothstep(.00011,.005+fwidth(tex.y),abs(tex.y-.106));
            float thin=.563+.497*cloth.g+.159*thread;
            float gather=.49+.37*sat(dot(sun,N))+.228*bevel;
            float transmit=shadow*(open+.23+.364*visible)*thin*gather;
            extra+=vec3(.107,.141,.234)*(.13*open+transmit*(.513+rib*.259))*fleck*(1.-.318*stitch);
            tint*=.397;
        }
    }else if(id==8.||id==9.||id==10.||id==14.||id==23.||id==25.){
        if(id==9.||id==25.){
            // The pencil layer is micro-registered to the page. Trace the cut,
            // dimension and handwritten +1" as the camera settles on the book.
            vec2 q=vec2(tex.x,1.-tex.y);
            vec2 cell=id==9.?vec2(2.,1.):vec2(0.,2.);
            vec4 page=texture2D(prints,(cell+.004+.992*q)/3.);
            tint=pow(max(vec3(0.),page.rgb),vec3(2.18));
            float trace=id==9.?smoothstep(.50,.617,progress):0.;
            bool mark=id==25.||q.x<.465;
            float x=q.x*512.,y=q.y*700.;
            float order=y<481.?.64+.34*sat((x-331.)/145.):y>573.?.415+.227*sat((x-286.)/112.):.376*sat((x-293.+.764*(y-489.))/147.);
            if(mark)order=.47+.41*atan(y-(id==25.?524.:515.),x-(id==25.?398.:104.))/pi;
            float amount=mark?0.:trace;
            if(sketchAge>=0.&&sketchAge<3.1){
                float part=mark?(id==25.?0.:.261):.573;
                float pencil=sat((sketchAge*.561-part)/(mark?.27:.427));
                amount=mix(pencil,amount,smoothstep(2.71,3.1,sketchAge));
            }
            float graphite=(1.-page.a)*smoothstep(order-.014,order+.013,amount);
            tint=mix(tint,vec3(.467,.021,.009),graphite);
            float pressure=n(q*371.);
            tint*=.961+.078*pressure;
            h=.000035*pressure+.000009*graphite;
        }
        if(id==23.)tint=printPanel(tex,7.);
        if(id==10.){
            float image=floor(dye.r*255.+.5),reel=floor(phase*2.+.1);
            if(image<4.)tint=printPanel(tex,mod(image+reel,3.));
            else {
                // Two exposures of the same clearing. The original
                // mount remains while the prints change between visits.
                float card=image==4.?(reel==1.?8.:3.):(reel==2.?8.:reel==1.?3.:2.);
                vec2 edge=vec2(.038,.058);
                vec2 q=(tex-edge)/(1.-2.*edge);
                vec2 d=min(q,1.-q),aa=fwidth(q)*.541;
                vec2 valid=smoothstep(-aa,aa,d);
                tint=mix(vec3(.891,.839,.742),printPanel(clamp(q,0.,1.),card),valid.x*valid.y);
                h=.000021*n(tex*vec2(3.2,2.13));
            }
        }
        if(id==14.){extra=printPanel(tex,4.)*.618; tint=vec3(.006);rough=.157;}
        else rough=.689-.314*float(id==10.);
        tint*=.951+.095*micro;
    }else if(id==11.){
        // Washi shade, glued sheets, crescent overlaps and the continuous
        // spiral supporting them. The poleward seams gather more fibres.
        float meridian=tex.y*2.736-1.343;
        float dome=max(.082,cos(meridian));
        vec2 paper=vec2(tex.x*2.81,tex.y*.714);
        float cloud=n(paper*.92);
        float chaff=n(paper*vec2(2.13,7.64));
        float stem=n(paper*vec2(8.79,1.89));
        float pulp=cloud-.524+.34*(chaff-.486)+.21*(stem-.486);
        float mottle=tex.x*12.+.011*(stem-.5)+.005*sin(38.*tex.y);
        float overlap=1.-smoothstep(.006,.027+fwidth(mottle),abs(fract(mottle+.5)-.5));
        float rib=tex.y*30.-tex.x+.036*sin(tex.x*6.*pi)+.038*(cloud-.5);
        float gap=abs(fract(rib+.5)-.5);
        float thread=1.-smoothstep(.006,.032+.46*fwidth(rib),gap);
        float shadow=exp(-sq((gap-.04)/.132));
        float wrap=clamp(.859-.344*thread-.119*shadow-.196*overlap+.641*pulp,.243,1.34);
        float thickness=1.-.427*exp(-sq((dome-.257)*3.14));
        vec3 toLamp=vec3(-.405,2.251,-4.119)-pt;
        float energy=1./(.443+dot(toLamp,toLamp)*2.763);
        float edge=pow(sat(dot(N,V)),.591);
        float glow=(.281+.852*edge)*(.731+.393*energy)*thickness;
        extra+=vec3(2.531,1.236,.361)*glow*wrap;
        tint*=vec3(.301,.341,.382)*(.472+.617*wrap);
        h=.00021*(chaff+stem)+.00092*thread+.000343*shadow;
        rough=.778;
    }else if(id==12.){
        float translucency=.21+.73*pow(sat(dot(-V,sun)),3.)+.113*phase;
        float scatter=.5+.5*abs(dot(sun,N));
        vec2 q=vec2(tex.x,1.-tex.y);
        float veins=texture2D(cuticle,q).r;
        float variation=texture2D(grain,q*vec2(.68,1.59)).r;
        float wet=texture2D(grain,q*vec2(3.71,8.69)).r;
        {
            float curl=abs(q.x*2.-1.);
            float stress=smoothstep(.732,1.,curl)*(.4+.52*variation);
            float tissue=.622+.769*veins+1.06*(variation-.529)+.216*(wet-.5);
            tint*=mix(vec3(.684,.911,.534),vec3(1.526,1.214,.418),stress)*tissue;
            float midrib=1.-smoothstep(.003,.027,abs(q.x-.5));
            tint+=vec3(.094,.127,.027)*midrib;
            h=.00025*(veins+.419*wet+.292*variation);
            rough=.318+.114*wet-.086*veins;
            extra+=tint*vec3(1.015,1.16,.37)*translucency*scatter;
            if(pt.x< -4.511){
                float seam=smoothstep(.0,.42,veins);
                float sunlight=pow(sat(dot(-V,sun)),7.);
                float wax=pow(1.-sat(dot(N,V)),3.);
                ambient*=vec3(.667,.744,.619);
                rough=.42+.27*variation;
                extra+=tint*vec3(3.714,2.167,.394)*(.39+1.19*sunlight)*(.21+.79*seam);
                extra+=vec3(.92,.612,.187)*wax*(.191+.317*sunlight);
            }
        }
    }else if(id==16.){
        vec2 holes=tex*vec2(12.,101.);
        float hole=length(fract(holes)-.5);
        float fade=smoothstep(.23,.84,length(fwidth(holes)));
        tint*=mix(.07+.93*smoothstep(.19,.36,hole),.734,fade);
        rough=.478;metal=.337;
    }else if(id==17.){
        extra=vec3(3.52,1.813,.63);
    }else if(id==18.){
        vec2 q=(pt.xz-vec2(-.191,-3.866))*23.27;
        float edge=length(q);
        vec2 convection=vec2(sin(q.y*4.-time*.28),cos(q.x*2.41-time*.417))*.012;
        float scatter=.236*(n(q*.221+convection)-.5)+.123*(n(q*1.33)-.5);
        float crema=smoothstep(.797,.972,edge+scatter);
        float ring=smoothstep(.744,.885,edge+scatter);
        vec2 drift=q+vec2(-q.y,q.x)*(.143*edge+.011*sin(time*.313));
        float currents=n(drift*vec2(.042,.091)+convection*.262);
        float bean=n(drift*.283-convection*.831);
        float thread=1.-smoothstep(.013,.09,abs(edge-.781+.23*(currents-.48)));
        crema+=thread*(.171+.117*bean);
        crema+=smoothstep(.39,.76,currents)*.214;
        vec2 bubbles=foam(q*16.97+convection)+.493*foam(q*29.91-convection);
        tint=mix(vec3(.023,.01,.004),vec3(.493,.247,.071),crema*(1.-.794*bubbles.x));
        extra+=ring*bubbles.y*vec3(.471,.326,.171);
        h=.000027*n(q*.134+convection)+.000046*ring*bubbles.x;
        rough=.121+.173*crema;
    }else if(id==56.||id==57.||id==59.){
        // A fine ripstop lattice on the three shells and the live swatches.
        vec2 p=vec2(leaf.x+.33*leaf.z,leaf.y-.74*leaf.z)*171.;
        float resolved=1.-smoothstep(.37,1.11,max(length(dFdx(p)),length(dFdy(p))));
        vec2 d=abs(fract(p)-.5);
        float reinforcement=resolved*(1.-smoothstep(.025,.118,min(d.x,d.y)));
        float crinkle=n(p*.47);
        float bias=sin((p.x+p.y)*3.14159)*resolved;
        float nap=pow(1.-abs(dot(V,N)),3.);
        tint*=.924+.097*micro+.056*crinkle-.097*reinforcement+.014*bias;
        h=.000047*(micro+.52*crinkle+.36*reinforcement);
        rough=id==57.?.661:.614+.076*crinkle-.043*reinforcement;
        if(id==59.){
            // The chest panel wraps from -pi to pi across its zipper.
            // Letters bend with the yoke, including the down baffles.
            vec2 label=vec2((6.2831853*(tex.x-.5)-.312)/.348,(.351-tex.y)/.190);
            vec2 scaled=label*vec2(.875,.4)+vec2(.0625,.3);
            vec2 dx=dFdx(scaled),dy=dFdy(scaled);
            vec2 edge=abs(label-.5);
            float ink=textureGrad(grain,clamp(scaled,vec2(.008,.024),vec2(.992,.976)),dx,dy).g;
            ink*=1.-smoothstep(.513,.557,max(edge.x,edge.y));
            float thread=sin(525.*label.x+73.*label.y)*resolved;
            tint=mix(tint,vec3(.924,.887,.816)*(.983+.061*thread),ink);
            rough=mix(rough,.401+.037*thread,ink);
            h+=ink*(.00051+.000065*thread);
        }
        beam*=.364;
        extra+=nap*(.215+.482*visible)*vec3(.208,.142,.114);
    }else if(id==58.){
        tint=printPanel(tex,floor(dye.r*255.+.5));
        tint*=.966+.067*micro;
        rough=.79;
        beam*=.573;
    }else if(id==28.)rough=.17;
    if(abs(h)>0.)N=bump(pt,N,h);
    rough=clamp(rough,.063,.998);
    if(loft>0.)rough=pow(clamp(sq(sq(rough))+loft*.178*variance,.00001,1.),.25);
    float NV=max(.004,dot(N,V));
    float NL=sat(dot(N,sun));
    vec3 R=reflect(-V,N);
    vec3 F0=mix(vec3(.032),tint,metal);
    vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-NV,5.);
    vec3 outsideLight=mix(daylight,vec3(.068,.114,.226),loft);
    vec3 shade=(ambient+beam*visible*outsideLight*NL)*tint*(1.-metal);
    vec3 spec=ggx(F0,N,V,sun,NV,rough)*beam*visible*outsideLight;
    float ao=sat(dot(ambient,vec3(.739,1.11,.467))+.096);
    vec3 reflected=ibl(R,rough);
    reflected*=mix(vec3(1.),vec3(.366,.403,.471),loft);
    if(id==42.||id==44.||id==43.||id==45.){
        float lum=dot(reflected,vec3(.244,.693,.063));
        reflected=mix(reflected,vec3(lum)*vec3(1.01,1.,.969),.923);
    }
    if(floorPolish+tablePolish>0.){
        vec2 q=gl_FragCoord.xy*roomPixel;
        vec2 edge=min(q,1.-q);
        float amount=smoothstep(.001,.044,min(edge.x,edge.y));
        vec2 bend=(viewMatrix*vec4(N.x,0.,N.z,0.)).xy;
        bend*=vec2(roomPixel.x/roomPixel.y,1.);
        float softness=clamp(rough*rough*17.,.46,5.19);
        vec2 s=q+clamp((.119+.156*NV)*bend,vec2(-.042),vec2(.042));
        vec3 sampleLight;
        if(floorPolish>0.)sampleLight=textureLod(boards,s,max(.47,softness+.08+reflectance.z)).rgb;
        else sampleLight=textureLod(topcoat,s,max(.31,softness+.11+reflectance.w)).rgb;
        vec3 mirrorLight=4.*sampleLight/max(vec3(.011),1.-sampleLight);
        reflected=mix(reflected,mirrorLight,amount*(.916*floorPolish+.817*tablePolish));
        ao=mix(ao,1.,amount*(floorPolish+.65*tablePolish));
    }
    spec+=reflected*F*(1.-.45*rough)*ao;
    vec3 lantern=vec3(-.405,2.245,-4.119)-pt;
    float falloff=1./(1.+dot(lantern,lantern));
    // An area source over the worktop and two practicals along the rail.
    // The original indirect survey supplies the crevice and contact mask.
    vec3 lampDir=normalize(lantern);
    float contact=smoothstep(.008,.195,dot(transport,vec3(.31,.52,.17)));
    float underDesk=(1.-smoothstep(.637,.747,pt.y))*
      (1.-smoothstep(.453,.86,abs(pt.z+4.104)))*(1.-smoothstep(1.27,1.707,abs(pt.x)));
    float openness=(.23+.77*contact)*(1.-.92*underDesk);
    float cone=.59+.41*smoothstep(.36,.92,lampDir.y);
    vec3 paperLight=vec3(4.44,2.292,.974)*cone*falloff*openness;
    shade+=tint*mix(vec3(.478,.223,.072)*falloff,paperLight,loft)*sat(.14+.86*dot(N,lampDir));
    spec+=ggx(F0,N,V,lampDir,NV,max(.385,rough))*paperLight*loft;
    vec3 rail=vec3(clamp(pt.x,-.51,2.27),2.68,-6.41)-pt;
    float wash=(.29+.71*sat(dot(N,normalize(rail))))/(.72+dot(rail,rail));
    shade+=tint*vec3(1.612,.867,.454)*wash*openness*loft;
    if(pt.z< -10.284&&pt.x>.27){
        float zone=smoothstep(10.312,10.53,-pt.z);
        float pool=(1.-smoothstep(1.781,1.836,pt.y))*smoothstep(.93,.97,pt.y);
        float power=.21+.843*exp(-3.16*abs(1.63-pt.y));
        float highlight=pow(sat(dot(R,normalize(vec3(.31,.55,.45)))),26.);
        float underShelf=1.-smoothstep(.531,.609,abs(pt.x-2.1055));
        float at=pt.y-1.799;
        float slot=at<.371?.371:at<.713?.713:1.108;
        float niche=underShelf*smoothstep(.012,.044,at)*(1.-smoothstep(1.08,1.122,at));
        float glow=exp(-5.21*abs(slot-at));
        float shelf=(.362+glow*1.634)*niche;
        float side=sat(dot(N,normalize(vec3(-.845,.581,.449))));
        float direct=(pool*power+shelf)*zone;
        shade+=tint*vec3(1.19,.782,.401)*direct*(.229+.681*side+.154*sat(N.z));
        shade+=tint*vec3(.221,.163,.132)*(.147+.67*side)*smoothstep(1.76,2.19,pt.y);
        spec+=vec3(.187,.124,.047)*direct*highlight;
    }
    if(id==18.){
        float depth=max(.0,.863-pt.y);
        vec2 fromWall=pt.xz-vec2(-.191,-3.866)+R.xz*depth/max(.011,R.y);
        float wall=smoothstep(.039,.043,length(fromWall));
        float rim=exp(-sq((length(fromWall)-.0413)*827.));
        float theta=.021+.97*pow(1.-sat(NV),5.);
        float clear=1.-smoothstep(.713,.937,length(pt.xz-vec2(-.191,-3.866))*23.271);
        spec*=vec3(.53,.439,.353)*(1.-.97*wall);
        spec+=vec3(.448,.271,.137)*theta*(.593*wall+rim*1.61)*clear;
        shade+=vec3(.029,.009,.003);
    }
    vec3 color=shade+min(spec,vec3(8.))+extra;
    if(id==36.)color=vec3(.157,.131,.108)+.17*min(color,vec3(.486));
    if(loft>0.){
        float luma=dot(color,vec3(.238,.684,.078));
        float shade=loft*(1.-smoothstep(.013,.249,luma));
        color=mix(color,color*vec3(.907,.976,1.013)+vec3(.0042,.0076,.0133),shade);
    }
    // The camera flash always originates at the lens. A touch on the
    // pendant or ceiling leaves its own pool of light as the iris closes.
    if(lightCount>0||shutter>.0){
        float bounce=0.;
        for(int i=0;i<lightCount;i++){
            vec3 ray=lightSpots[i].xyz-pt;
            float glow=lightSpots[i].w/(.19+6.87*dot(ray,ray));
            bounce+=glow*(.1+.738*sat(dot(N,normalize(ray))));
        }
        vec3 flash=flashOrigin-pt;
        float fill=.73*shutter/(.19+6.87*dot(flash,flash));
        color+=vec3(.851,.477,.157)*min(4.,bounce)
              +vec3(.922,.891,.825)*fill*(.1+.738*sat(dot(N,normalize(flash))));
    }
    color=daylightAir(color,-V,range,sun);
    gl_FragColor=vec4(max(vec3(.0),nearBokeh(color,-V,range)),1.);
}
`,r={vertexShader:`#define RESTING_POSE 1
`+e+a,fragmentShader:n+o+e+i,side:t};export{n as a,e as c,o as d,r as f};
