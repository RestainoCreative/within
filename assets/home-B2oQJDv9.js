import{r as Le}from"./Discovery-CBiMkXV2.js";import{V as K,t as ae,M as E,P as je,a as B,$ as Me,d as _e,u as Ve,a1 as Se,D as le,w as we,b as z,W as Ae,Z as Re,ao as Ue,s as y,_ as Ee,a6 as We,L as Be,B as ce,F as ne,v as oe,a8 as Oe,a9 as Ge,ap as He,r as Xe,a0 as Ze,J as Ne,I as $e,ab as be,Q as Ke,O as Ye,h as Qe,N as se,a5 as ze,K as Q,aq as Je,ar as et}from"./worlds-BB8JB546.js";import{u as tt}from"./Binary-CJeZ7UXi.js";import{a as re,d as de,c as qe,f as nt}from"./program-Db96Dl_0.js";import{i as at}from"./Images-CqdEYnQ4.js";import{g as Te}from"./geometry-C7WEjjrc.js";import"./index-BPYpZsyI.js";import"./transfer-GwCC2Sys.js";const ot=`uniform sampler2D incident,reverseView;
uniform mat4 reflected;
uniform vec2 film;
uniform float strength,time;
varying vec3 p;
vec3 rand(vec2 a){
   vec3 r=fract(a.xyx*vec3(.1031,.1121,.0947));
   r+=dot(r,r.yzx+34.41);
   return fract((r.xxy+r.yzz)*r.zyx);
}
// Rain lives in metres on the glass. The last few beads follow a
// meandering channel. Their lens offsets refract the desk, not the sky.
vec4 moisture(vec2 m,float freq,float fall){
    vec2 grid=m*freq;
    grid.x+=fall*.017*sin(7.6*grid.y);
    float drift=fall*(.4+.6*rand(vec2(floor(grid.x),37.)).x);
    grid.y+=drift*(.54*time+.048*sin(time*5.5+floor(grid.x)));
    vec3 seed=rand(floor(grid));
    vec2 q=fract(grid)-.5-(seed.xy-.5)*.54;
    q.y*=1.-.29*fall;
    float radius=(.027+.116*seed.z*seed.z)*(1.+.21*fall);
    float px=max(.00001,length(fwidth(m))*freq*.52);
    float d=length(q);
    float coverage=(1.-smoothstep(radius-px,radius+px,d))*smoothstep(.17,.87,radius/px);
    coverage*=smoothstep(.446+.222*fall,.694+.215*fall,seed.z);
    vec2 n=q/max(.02,radius);
    // Convolve the small glint with the projected pixel footprint.
    // A bead too small to resolve should tint a pixel without bending
    // it several millimetres from one frame to the next.
    float sharp=1./(1.+3.92*px*px/(radius*radius));
    vec2 offset=n-vec2(-.37,.41);
    float glint=sharp*exp(-14.*sharp*dot(offset,offset));
    return vec4(n*coverage*sqrt(sharp),coverage,glint*coverage);
}
void main(){
   vec3 view=normalize(cameraPosition-p);
   float dist=cameraPosition.z-.0455;
   float presence=smoothstep(.024,.246,dist)*(1.-smoothstep(25.,41.8,dist));
   vec2 edge=vec2(2.007,1.456)-abs(p.xy-vec2(0.,1.598));
   float seal=min(edge.x,edge.y);
   float perimeter=exp(-6.3*max(.0,seal));
   vec2 uv=gl_FragCoord.xy/film;
   vec4 drops=moisture(p.xy,39.,0.)+.86*moisture(p.xy+3.15,18.,1.)+.59*moisture(p.xy,85.,0.);
   float water=clamp(drops.z,0.,1.);
   vec2 waves=sin(p.xy*5.2+.8*cos(p.yx*8.1))*.00136;
   vec4 clip=reflected*vec4(p+vec3(0.,42.,0.),1.);
   vec2 at=.5+.5*clip.xy/max(.0001,clip.w);
   at+=waves+.067*drops.xy;
   vec2 framed=abs(at-.5);
   float cover=strength*(1.-smoothstep(.431,.5,max(framed.x,framed.y)));
   vec3 facing=reflect(-view,vec3(0.,0.,1.));
   vec3 ray=vec3(.015,.034,.074)*(.48+.62*smoothstep(-.28,.41,facing.y));
   if(cover>.001){
      vec3 city=texture2D(reverseView,clamp(at,.0,1.)).rgb;
      // Mirror only the cool unlit exterior. A second warm room here
      // would undermine the single light on the building.
      ray=mix(ray,min(city*vec3(1.94,2.37,2.86),vec3(.194,.31,.482)),cover);
   }
   float fresnel=.084+.88*pow(1.-max(0.,view.z),5.);
   float bevel=exp(-abs(seal-.024)*253.);
   float frost=(.072+.051*cos(118.*p.x+1.32*sin(30.*p.y)))*perimeter;
   float alpha=.059+fresnel+.157*perimeter+frost;
   vec3 reflectedLight=ray*(.68+1.48*fresnel)+vec3(.023,.048,.068)*(.114+.25*perimeter);
   reflectedLight+=vec3(.091,.139,.186)*bevel*.537+vec3(.006,.014,.021)*perimeter;
   // The laminated second surface returns a displaced, much weaker image.
   vec2 distortion=.0145*drops.xy+waves*.12;
   vec3 sampleLight=texture2D(incident,clamp(uv+distortion,.001,.999)).rgb;
   float bead=clamp(water*.87+.216*perimeter,0.,.965);
   reflectedLight+=sampleLight*vec3(.82,.938,.987)*bead*(1.-alpha);
   reflectedLight+=vec3(.463,.584,.67)*drops.w+vec3(.025,.052,.083)*water;
   alpha+=bead*(1.-alpha);
   gl_FragColor=presence*vec4(reflectedLight,clamp(alpha,0.,1.));
}
`;function rt(t,r){const n={incident:r.incident,reverseView:{value:null},reflected:{value:new ae},film:{value:new K},strength:{value:0},time:{value:0}},e=new E(new je(4.018,2.916),new B({uniforms:n,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
      varying vec3 p;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:ot}));return e.position.set(0,1.598,.0455),e.layers.set(r.layer),e.name="Studio / rain on the outer pane",e.renderOrder=100,t.add(e),a=>{const i=t.userData.avenue;e.visible=!!i&&a.u<0&&a.camera.position.z>.069&&a.camera.position.z<42,n.reverseView.value=e.visible?i.glassImage.value:null,e.visible&&(n.reflected.value.copy(i.glassVP.value),n.film.value.set(a.width,a.height),n.strength.value=i.glassWeight.value,n.time.value=a.time,r.active=!0)}}const it=`// Low resolution transport for the varnish. Main-view normal and
// roughness maps supply the fine features when sampling this pyramid.
uniform sampler2D outside,indirect,visibility,prints;
uniform float plane;
centroid varying vec3 pt,nor;
centroid varying vec3 dye;
centroid varying vec4 light;
centroid varying vec2 tex;
centroid varying float kind;
const vec3 sun=normalize(vec3(-1.,.079,.40));
void main(){
    if(pt.y-plane<=.00015)discard;
    float id=mod(floor(kind+.5),128.);
    vec3 V=normalize(cameraPosition-pt);
    vec3 c;
    if(id==19.){
        vec2 uv=vec2(atan(-V.x,V.z)*.15915494,asin(clamp(-V.y,-1.,1.))*.318309886)+.5;
        vec3 sky=textureLod(outside,uv,1.66).rgb;
        c=sky*sky*vec3(.056,.156,.377)+vec3(.006,.009,.023);
    }else{
        vec4 lux=light;
        if(kind>127.5)lux=vec4(texture2D(indirect,light.rg).rgb,texture2D(visibility,light.rg).r);
        vec3 n=normalize(nor);
        if(dot(n,V)<0.)n=-n;
        float nl=max(dot(n,sun),.0);
        vec3 tint=pow(dye,vec3(2.2));
        if(id>=30.&&id<40.)tint=vec3(.178,.094,.051);
        if(id==43.)tint=.023*vec3(1.);
        vec3 lamp=vec3(-.405,2.245,-4.119)-pt;
        c=tint*(lux.rgb*lux.rgb*vec3(.59,.698,1.07)+nl*lux.a*vec3(.31,.516,.923)
             +vec3(3.296,1.514,.644)*max(0.,dot(n,normalize(lamp)))/(1.+dot(lamp,lamp)));
        if(id==13.)c+=vec3(.576,.536,.478);
        if(id==11.)c+=vec3(1.289,.916,.414);
        if(id==12.)c+=.136*tint+vec3(.018,.031,.011);
        if(id==14.)c=pow(texture2D(prints,(vec2(1.)+vec2(tex.x,1.-tex.y))/3.).rgb,vec3(2.2))*.711;
        if(id==17.)c=vec3(4.,2.,.95);
    }
    gl_FragColor=vec4(c/(1.+.25*c)*.25,1.);
}
`;function st(t,r,n,e){const a=t.renderer,i=new Me,s=new _e;s.matrixAutoUpdate=s.matrixWorldAutoUpdate=!1;const f=new Ve,l=new ae,m=()=>new Ae(1,1,{generateMipmaps:!0,minFilter:Ue,type:Re,depthBuffer:!0}),c=m(),p=m(),u={value:0};c.texture.name="Morning / polished floor",p.texture.name="Morning / oiled oak";const x={boards:{value:null},topcoat:{value:null},roomPixel:{value:new K},reflectance:{value:new Se}},w=new B({vertexShader:n.material.vertexShader,fragmentShader:it,uniforms:{...n.material.uniforms,plane:u},side:le}),b=new E(n.geometry,w);b.frustumCulled=!1,i.add(b,new E(e,w));const D=new E(n.geometry,w);D.name="Morning / reflection preflight",D.visible=!1,r.add(D);const S=new we(new z(-1.589,.754,-4.751),new z(1.511,.761,-3.451)),v=new we(new z(-4.49,0,-10.98),new z(4.49,.003,.001));function P(d,R,N){const U=d.live?Math.min(.298,568/d.width):[.195,.21,.258,.34,.43,.515][d.quality],j=Math.max(4,Math.ceil(d.width*U)),L=Math.max(4,Math.ceil(d.height*U));R.setSize(j,L),u.value=N,s.near=d.camera.near,s.far=d.camera.far,s.projectionMatrix.copy(d.camera.projectionMatrix),s.projectionMatrixInverse.copy(d.camera.projectionMatrixInverse);const A=s.matrixWorld.copy(d.camera.matrixWorld).elements;return A[1]*=-1,A[5]*=-1,A[9]*=-1,A[13]=2*N-A[13],s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.position.setFromMatrixPosition(s.matrixWorld),a.setRenderTarget(R),a.clear(),a.render(i,s),Math.log2(L/256)}const h=[n.geometry,e].map(d=>({g:d,start:0,count:0,ranges:d.userData.approach}));function C(d){const R=x.reflectance.value;R.set(0,0,0,0),x.boards.value=x.topcoat.value=null;const N=y(-.172,-.032,d.u);if(!N||d.u>=.826)return;const U=a.getRenderTarget();l.multiplyMatrices(d.camera.projectionMatrix,d.camera.matrixWorldInverse),f.setFromProjectionMatrix(l),x.roomPixel.value.set(1/d.width,1/d.height);const j=d.quality===5?0:1;for(const L of h){const{g:A}=L;L.start=A.drawRange.start,L.count=A.drawRange.count;const O=L.ranges[j];O.count<L.count&&A.setDrawRange(O.start,O.count)}try{d.u<.624&&f.intersectsBox(v)&&(R.x=N*(1-y(.482,.624,d.u)),R.z=P(d,c,0),x.boards.value=c.texture),f.intersectsBox(S)&&d.camera.position.y>.756&&(R.y=N*(1-y(.673,.826,d.u))*y(.757,.863,d.camera.position.y),R.w=P(d,p,.757),x.topcoat.value=p.texture)}finally{for(const{g:L,start:A,count:O}of h)L.setDrawRange(A,O);a.setRenderTarget(U)}}return{uniforms:x,update:C,dispose(){c.dispose(),p.dispose(),i.clear()}}}async function lt(t){const r=new Uint8Array(await tt(t.asset("home/air.wnz")));if(r.length!==1024*288*24)throw Error("Invalid apartment transmission volume");const n=t.renderer.getContext(),e=n.getParameter(n.MAX_3D_TEXTURE_SIZE),a=e<512?4:e<1024||t.quality===0?2:1,i=1024/a,s=288/a,f=a===1?r:new Uint8Array(i*s*24);if(a>1)for(let m=0;m<s*24;m++)for(let c=0;c<i;c++){const p=(m*1024+c)*a;let u=0;for(let x=0;x<a;x++)for(let w=0;w<a;w++)u+=r[p+x*1024+w];f[i*m+c]=Math.round(u/(a*a))}const l=new Ee(f,i,s,24);return l.format=We,l.minFilter=l.magFilter=Be,l.name="Apartment / oblique sunlight",l.needsUpdate=!0,l}function ct(t,r,n,e){const a=t.renderer,i=new Ae(1,1,{type:Re,depthBuffer:!1,generateMipmaps:!1});i.texture.name="Apartment / radiance in air";const s={value:new ae},f={value:new K},l={value:0},m={rayMatrix:s,time:e,daylightVolume:{value:n}},c=new ce().setAttribute("position",new ne([-1,-1,0,3,-1,0,-1,3,0],3)),p=new B({uniforms:m,depthWrite:!1,depthTest:!1,defines:{TRACE_AIR:1,AIR_STEPS:t.live?32:[28,36,56,72,96,128][t.quality]},vertexShader:`varying vec2 uvAir;
        void main(){uvAir=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:re}),u=new E(c,p);u.name="Apartment / sunlight preflight",u.visible=!1,r.add(u);const x=new E(c,p);x.frustumCulled=!1;function w(b){if(l.value=y(.749,.939,b.u)*(1-y(.9,1.297,b.u)),l.value===0)return;const D=b.quality,S=b.live?.2:[.171,.19,.227,.276,.344,.428][D],v=Math.max(1,Math.ceil(b.width*S)),P=Math.max(1,Math.ceil(b.height*S));i.setSize(v,P),s.value.extractRotation(b.camera.matrixWorld).multiply(b.camera.projectionMatrixInverse),f.value.set(1/b.width,1/b.height);const h=a.getRenderTarget();try{a.setRenderTarget(i),a.render(x,b.camera)}finally{a.setRenderTarget(h)}}return{update:w,uniforms:{scatterAmount:l,airPixel:f,beamLight:{value:i.texture}},dispose(){i.dispose()}}}const dt=`uniform sampler2D camera,leather;
uniform float shutter;
centroid varying vec3 pt,nor;
centroid varying vec4 light;
centroid varying vec2 tex;
centroid varying float kind;
void main(){
    float id=floor(kind+.5)-48.;
    vec3 V=normalize(cameraPosition-pt),N=normalize(nor);
    if(dot(V,N)<0.)N=-N;
    vec3 ambient=2.*light.rgb*light.rgb*vec3(.81,.831,.917);
    vec3 R=reflect(-V,N);
    vec3 color;
    if(id==2.){
        vec3 sky=ibl(R,.081);
        float edge=1.-sat(dot(N,V));
        vec3 coating=.096*vec3(.291,.668,.914)+.081*vec3(.973,.435,.19)*sq(sin(7.36*edge));
        float returnLight=.058+.835*pow(edge,5.);
        // Set the iris behind the convex front element. Its edge slides
        // relative to the bezel when the eye passes the rangefinder.
        vec3 d=pt-vec3(.109,.75646527,-4.237);
        vec3 axis=vec3(-.369991,.0,.929035);
        vec3 east=vec3(axis.z,0.,-axis.x);
        vec2 uv=vec2(dot(d,east),d.y)-vec2(.00992,.03381);
        vec2 through=uv-.00932*vec2(dot(V,east),V.y)/max(.454,dot(axis,V));
        float h=length(through);
        float field=1.-smoothstep(.0172,.0183,length(uv));
        float a=atan(through.x,through.y);
        float iris=h*cos(mod(a+.48*shutter,.69813)-.349)*(1.+shutter*7.91);
        float pupil=1.-smoothstep(.0065,.00682,iris);
        float ring=exp(-sq((iris-.00668)/.00039));
        vec3 interior=(vec3(.019,.016,.013)+.005*sin(a*9.+h*142.))*(1.-.98*pupil);
        interior+=vec3(.043,.031,.012)*ring;
        vec3 coatingLight=vec3(.11,.231,.253)*exp(-sq((h-.0131)/.0012));
        color=coating*.19+sky*(returnLight+.676*coating)*(.299+.701*light.a);
        color+=field*(interior+.094*coatingLight+vec3(3.987,3.01,1.99)*shutter*shutter*exp(-sq(h*52.)));
        color+=vec3(.272,.377,.103)*pow(sat(dot(R,sun)),69.);
    }else{
        vec2 uv=(clamp(tex,.0013,.9987)+vec2(mod(id,2.),floor(id*.5)))*.5;
        vec3 base=texture2D(camera,uv).rgb;
        vec4 micro=texture2D(leather,uv);
        vec2 x=dFdx(uv),y=dFdy(uv);
        vec3 U=cross(dFdy(pt),N),W=cross(N,dFdx(pt));
        vec3 dp=U*x.x+W*y.x,dq=U*x.y+W*y.y;
        float normalizer=inversesqrt(max(1.e-29,max(dot(dp,dp),dot(dq,dq))));
        N=normalize(N+((micro.r-.50196)*dp+(micro.g-.50196)*dq)*normalizer*1.667);
        vec3 tint=pow(max(vec3(.001),base),vec3(2.2));
        vec3 f0=mix(vec3(.044),tint,micro.a);
        float rough=clamp(micro.b,.13,.921);
        float nv=sat(dot(N,V));
        vec3 F=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.);
        vec3 spec=ggx(f0,N,V,sun,max(.02,nv),rough)*light.a*daylight;
        R=reflect(-V,N);
        vec3 reflection=ibl(R,rough);
        // A small patch of window light survives on the exposed fluting.
        float opening=smoothstep(.2,.7,-R.x)*smoothstep(-.13,.03,R.y)*(1.-smoothstep(.21,.47,R.y));
        reflection=mix(reflection,vec3(1.46,1.427,1.326),opening*.731);
        float occlusion=.286+.714*sat(dot(ambient,vec3(.86,1.2,.41))+.42*light.a);
        spec+=reflection*F*(.987-.41*rough)*occlusion;
        color=(ambient+light.a*daylight*sat(dot(N,sun)))*tint*(1.-micro.a)+spec;
        color+=vec3(.0056,.0062,.0078)+tint*vec3(.071,.053,.033);
    }
    gl_FragColor=vec4(daylightAir(color,-V,length(cameraPosition-pt),sun),1.);
}
`,mt=`// Interface traversal shared by the apartment and study. The host
// supplies dimensions in millimetres and local reflection and exit light.
float wallTime(vec3 p,vec3 d,vec2 taper,float which){
    float r=taper.x+taper.y*p.y;
    float k=taper.y*d.y;
    float a=dot(d.xz,d.xz)-k*k;
    float b=dot(p.xz,d.xz)-k*r;
    float c=dot(p.xz,p.xz)-r*r;
    float det=b*b-a*c;
    if(det<0.)return 1000.;
    float t=(-b+which*sqrt(max(0.,det)))/(abs(a)<.0000003?.0000003:a);
    return t>.007?t:1000.;
}
float planeTime(vec3 p,vec3 d,float y){
    float den=abs(d.y)<.000001?.000001:d.y;
    float t=(y-p.y)/den;
    return t>.007?t:1000.;
}
float schlick(float a,float b,float c){
    float f=sq((a-b)/(a+b));
    return f+(1.-f)*pow(sat(1.-c),5.);
}
// The first intersection comes from the rasterised, rolled profile.
// Continue across the two tapered walls, the waterline and the flat
// bottom. Full internal reflection changes direction without changing
// the medium. The other branch uses the room as a reflection probe.
vec3 travelGlass(vec3 p,vec3 d,vec3 n,int medium){
    vec3 light=vec3(0.),weight=vec3(1.);
    float eta=airIOR;
    bool heel=false;
    for(int k=0;k<8;k++){
        float dest=medium==1?glassIOR:medium==2?waterIOR:airIOR;
        vec3 dir=refract(d,n,eta/dest);
        vec3 ref=reflect(d,n);
        if(dot(dir,dir)<.1){
            d=ref;
            medium=eta==glassIOR?1:eta==waterIOR?2:3;
        }else{
            float f=schlick(eta,dest,min(sat(dot(-d,n)),sat(dot(-dir,n))));
            if(f>.002){
                vec3 reflected=k<2?windowLight(ref):nearEnv(ref,1.913);
                if(abs(p.y-liquid)<1.8&&abs(n.y)>.21){
                    reflected=liquidGlint(reflected,ref);
                }
                light+=weight*(f*reflected);
            }
            weight*=1.-f;
            d=dir;
            if(medium==0){
                vec3 outgoing=emerge(p,d);
                return light+weight*outgoing;
            }
            eta=dest;
        }
        p+=d*.015;
        float t;
        if(medium==1){
            // Outer wall or base. A path through the heel can meet
            // the flat bottom of the cavity before reaching its side.
            float side=wallTime(p,d,shell,1.);
            float inner=wallTime(p,d,cavity,-1.);
            float cap=planeTime(p,d,d.y>0.?rim:0.);
            float floorT=planeTime(p,d,floorGlass);
            float y=p.y+inner*d.y;
            if(y<floorGlass||y>rim)inner=1000.;
            if(d.y<0.||length(p.xz+floorT*d.xz)>footRadius)floorT=1000.;
            t=min(min(side,inner),min(cap,floorT));
            p+=d*t;
            weight*=exp(-vec3(.0026,.00098,.00131)*t);
            if(!heel&&p.y<heelHeight){
                heel=true;
                float edge=exp(-sq((length(p.xz)-footBand)/2.8));
                light+=weight*vec3(.174,.154,.088)*(.152+.967*edge);
            }
            if(t==cap||t==floorT)n=vec3(0.,-sign(d.y),0.);
            else n=normalize(vec3(p.x,-(t==inner?cavity.y:shell.y)*length(p.xz),p.z));
            if(t==inner||t==floorT)medium=p.y<liquid?2:3;
            else medium=0;
        }else{
            float side=wallTime(p,d,cavity,1.);
            float level=medium==2?(d.y<0.?floorGlass:liquid):(d.y<0.?liquid:rim);
            float cap=planeTime(p,d,level);
            t=min(side,cap);
            p+=d*t;
            if(medium==2)weight*=exp(-vec3(.00136,.00053,.00043)*t);
            if(t==side){
                n=normalize(vec3(p.x,-cavity.y*length(p.xz),p.z));
                medium=1;
            }else{
                if(level==rim)return light+weight*emerge(p,d);
                n=vec3(0.,-sign(d.y),0.);
                if(level==liquid){
                    float r=length(p.xz);
                    n=normalize(n-.351*sign(n.y)*smoothstep(waterEdge.x,waterEdge.y,r)*vec3(p.x,0.,p.z)/max(1.,r));
                    medium=medium==2?3:2;
                }else medium=1;
            }
        }
        if(dot(d,n)>0.)n=-n;
        if(t>232.)break;
    }
    return light+weight*(vec3(.019,.023,.027)+.732*nearEnv(d,3.19));
}

`,vt=`uniform sampler2D incident,grain;
uniform mat4 projectionMatrix;
uniform float time,wet;
varying vec3 local,N;
const vec3 tumblerOrigin=vec3(.47,.76024,-4.084);
const float floorGlass=9.,liquid=86.6,rim=144.;
const float airIOR=1.,waterIOR=1.333,glassIOR=1.517;
const vec2 shell=vec2(31.864,.035714);
const vec2 cavity=vec2(29.743,.03478);
const float footRadius=30.056,footBand=27.1,heelHeight=11.;
const vec2 waterEdge=vec2(28.4,32.78);
vec3 nearEnv(vec3 v,float lod){return ibl(v,lod*.1);}
vec3 windowLight(vec3 r){
    vec3 c=ibl(r,.218);
    vec3 q=tumblerOrigin+local;
    // Two large casements and their glazing bars reflect in both walls.
    vec3 side=q+(-4.466-q.x)/min(-.0007,r.x)*r;
    float u=(side.z+9.641)/1.348;
    float v=(side.y-.391)/.638;
    float sideLit=smoothstep(.31,.38,side.y)*(1.-smoothstep(2.87,2.98,side.y))
                 *smoothstep(-9.84,-9.72,side.z)*(1.-smoothstep(-1.31,-1.23,side.z))*smoothstep(.03,.12,-r.x);
    float a=smoothstep(.014,.046,abs(fract(u+.5)-.5))*smoothstep(.008,.027,abs(fract(v+.5)-.5));
    vec3 window=vec3(1.93,1.94,1.89)*(.127+.763*a);
    c=mix(c,window,sideLit*.519);
    float co=sat(dot(sun,r));
    c+=sideLit*a*vec3(1.,.714,.378)*(2.41*pow(co,97.)+24.*pow(co,2736.));
    return c;
}
vec3 liquidGlint(vec3 c,vec3 ref){
    float lamp=pow(sat(dot(ref,normalize(vec3(-.57,1.,-.28)))),36.);
    return c*.89+vec3(1.,.756,.47)*lamp*1.56;
}
// Test the transmitted ray against the view before the glass was drawn.
// Its alpha channel contains the camera-space depth of the first opaque
// surface. Use analytic oak and the room probe beyond the frustum.
vec3 emerge(vec3 p,vec3 d){
    vec3 q=tumblerOrigin+.001*p;
    float limit=clamp((q.y-.757)/max(.0001,-d.y),.00013,3.94);
    vec3 base=q+limit*d;
    vec2 top=base.xz-tumblerOrigin.xz;
    float radius=length(top);
    vec3 env=windowLight(d);
    if(d.y<-.00001&&base.y<.758&&abs(base.x+.039)<1.55&&abs(base.z+4.101)<.651){
        float value=textureLod(grain,base.xz*vec2(1.37,9.7),1.74).r;
        vec3 cork=vec3(.311,.187,.095)*(.653+.157*cos(2183.*radius)+value*.724);
        vec3 oak=vec3(.216,.084,.033)*(.31+1.24*value);
        env=mix(cork,oak,smoothstep(.051,.058,radius));
    }
    vec4 o=viewMatrix*vec4(q,1.),ray=viewMatrix*vec4(d,0.);
    vec4 c=projectionMatrix*o,v=projectionMatrix*ray;
    float nearT=.0,t=min(limit,.008),fade=.0;
    vec2 uv=vec2(.5);
    bool hit=false;
    for(int i=0;i<15;i++){
        vec4 point=c+v*t;
        if(point.w<.003)break;
        uv=.5+.5*point.xy/point.w;
        vec2 border=abs(uv-.5);
        fade=1.-smoothstep(.382,.498,max(border.x,border.y));
        if(fade==0.)break;
        float a=textureLod(incident,uv,0.).a;
        if(a>.99996){t=min(limit,.582);break;}
        float z=a/max(.000001,1.-a);
        float gap=z-point.w;
        if(gap<.00074){
            hit=gap>-.13;
            if(hit){
                float hi=t;
                for(int j=0;j<4;j++){
                    float m=(nearT+hi)*.5;
                    vec4 mid=c+v*m;
                    vec2 midUV=.5+.5*mid.xy/mid.w;
                    float f=textureLod(incident,midUV,0.).a;
                    if(f>mid.w/(1.+mid.w))nearT=m;
                    else hi=m;
                }
                t=hi;
            }
            break;
        }
        if(t>=limit)break;
        nearT=t;
        t=min(limit,t+max(.012,min(.014+.92*t,gap*.78+.004)));
    }
    vec4 target=c+v*t;
    uv=.5+.5*target.xy/max(.0001,target.w);
    vec3 outgoing=textureLod(incident,clamp(uv,.001,.999),.253).rgb;
    float weight=hit||t>=limit-.003||t==.582?1.:1.-smoothstep(.19,1.14,t);
    vec3 color=mix(env,outgoing,fade*weight*step(.001,target.w));
    if(q.y<.773&&d.y<0.){
        float r=length(p.xz+d.xz*(max(p.y,0.)/max(.001,-d.y)));
        color*=.817-.43*exp(-sq((r-28.29)/1.086));
        color+=vec3(.16,.114,.071)*exp(-sq((r-26.3)/1.13));
    }
    return color;
}
// TUMBLER
void main(){
    vec3 pos=tumblerOrigin+local;
    vec3 V=normalize(cameraPosition-pos);
    vec3 p=local*1000.;
    float r=length(p.xz);
    float face=dot(p.xz,V.xz)/max(.001,r);
    vec3 normal=normalize(N);
    float dust=texture2D(grain,(local.xy+.41*local.z)*3.71).r;
    if(wet<.5){
        if(p.y>4.02&&p.y<140.99){
            float slope=face>0.?shell.y:cavity.y;
            normal=normalize(vec3(p.x,-slope*r,p.z));
        }
        float aberration=sin(p.y*.291+sin(.391*p.x+.079*p.z));
        normal=normalize(normal+vec3(-.00141,.00167,-.0033)*(dust-.42)+vec3(.00016,.00068,.00014)*aberration);
    }else{
        vec2 phase=vec2(local.x*57.-time*.913,local.z*29.+time*1.369);
        normal=normalize(normal-vec3(.03363*cos(phase.x)*sin(phase.y),0.,.01711*sin(phase.x)*cos(phase.y)));
    }
    if(dot(V,normal)<0.)normal=-normal;
    vec3 color=travelGlass(p,-V,normal,wet>.5?2:1);
    float fill=1.-smoothstep(liquid-.29,liquid+.57,p.y);
    color=mix(color,color*vec3(.872,.949,.977)+vec3(.004,.007,.012),fill);
    float lip=smoothstep(142.03,144.024,p.y);
    float meniscus=wet>.5?smoothstep(29.1,32.73,r):exp(-sq((p.y-liquid)/.571));
    float foot=exp(-sq((p.y-floorGlass)/.941))+.72*exp(-sq((p.y-1.252)/1.1));
    float boundary=exp(-sq((p.y-liquid-.423)/1.017));
    float edge=1.-smoothstep(.002,.152,abs(face));
    vec3 R=reflect(-V,normal);
    color+=vec3(.219,.214,.171)*(.691*lip+.481*meniscus+.24*foot+.19*boundary);
    color+=vec3(.216,.261,.253)*(.217*edge+.19*lip+.083*foot+.04*dust);
    color+=vec3(.029,.061,.081)*(.58*boundary+.493*(1.-smoothstep(6.31,11.,p.y)));
    color+=vec3(1.,.812,.49)*pow(sat(dot(R,sun)),317.)*3.19;
    gl_FragColor=vec4(daylightAir(color,-V,length(cameraPosition-pos),sun),1.);
}
`,pt=`
uniform float time,wet;
varying vec3 local,N;
void main(){
    local=position;
    local.y+=wet*.00059*sin(position.z*29.+time*1.369)*sin(position.x*57.-time*.913);
    N=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
}`;function ft(t,r,n){const e=[],a=[];for(let p=0;p<5;p++)for(let u=0;u<=61;u++)for(let x=0;x<=16;x++){const w=e.length/3;e.push(x/16,u/61,p),x&&u&&a.push(w-16-2,w-1,w-16-1,w-16-1,w-1,w)}const f=new ce;f.setAttribute("position",new ne(e,3)),f.setIndex(a),f.boundingSphere=new oe(new z(-.161,.956,-3.866),.223);const l={value:0},m={value:0},c=new E(f,new B({uniforms:{clock:r,weight:l,heat:m,noiseMap:{value:n}},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float clock,heat;
      varying vec3 radial,view,flow;
      varying vec3 phase;
      vec3 filament(float t,float id){
          float seed=id*2.39996;
          float length0=.186+.047*sin(2.77*id+clock*.74);
          float travel=t*7.773-clock*2.039+seed;
          float broad=t*6.47-clock*1.48+seed*.27;
          vec2 start=vec2(cos(seed),sin(seed))*(.0073+.0029*id);
          vec2 coil=vec2(sin(travel),cos(.84*travel))*(.0054+.0168*t);
          vec2 turn=vec2(cos(3.77*travel),sin(2.73*travel))*(.0008+.00236*t);
          vec2 offset=start+coil+turn+vec2(.072,.0062)*t*t;
          offset+=vec2(.027*sin(broad),.017*cos(.94*broad))*t;
          offset+=heat*vec2(.041*cos(11.*t-3.9*clock)-.138*t,.036*sin(10.*t-5.*clock))*t;
          length0*=1.+heat*.863;
          return vec3(-.191+offset.x,.8503+length0*t,-3.866+offset.y);
      }
      void main(){
          float u=position.x,t=position.y,id=position.z;
          vec3 center=filament(t,id);
          flow=normalize(filament(t+.003,id)-filament(t-.003,id));
          vec3 x=normalize(cross(flow,vec3(0.,0.,1.))),z=cross(x,flow);
          float a=u*6.2831853;
          radial=x*cos(a)+z*sin(a);
          float curl=t*17.3-clock*4.53+id*2.333;
          float size=mix(.0063,.0241,t)*(.943+.182*sin(curl))*(id<.5?1.94:1.);
          vec3 p=center+radial*size;
          view=cameraPosition-p;
          phase=vec3(u,t,id);
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform sampler2D noiseMap;
      uniform float clock,weight;
      varying vec3 radial,view,flow;
      varying vec3 phase;
      void main(){
          vec3 V=normalize(view);
          float alignment=dot(V,normalize(flow));
          float crossing=sqrt(max(.073,1.-alignment*alignment));
          float r=clamp(dot(V,normalize(radial))/crossing,0.,1.);
          float mass=r*r*r*r;
          float t=phase.y,id=phase.z;
          float a=phase.x*6.2831853;
          float drift=clock*(.438+.014*id);
          vec2 q=vec2(.053*sin(a)+id*.23,(t-drift)*.293+.017*cos(a));
          float knots=texture2D(noiseMap,q).r;
          float breakup=texture2D(noiseMap,q*vec2(2.7,3.89)).r;
          float density=clamp(.329+1.94*(knots-.417)+.84*(breakup-.436),.031,1.13);
          float falloff=smoothstep(.0,.123,t)*(1.-smoothstep(.273,.991,t));
          float body=(id<.5?.057:.124)*density*mass;
          float depth=body*falloff/min(1.,.13+.87*crossing);
          gl_FragColor=vec4(vec3(.962,.817,.668),weight*depth);
      }`}));return c.name="Evaporation / stoneware cup",c.renderOrder=5,t.add(c),(p,u)=>{m.value=u,l.value=(1+u*2.83)*(1-y(.794,.919,p.u)),c.visible=l.value>0&&p.camera.position.z<8}}const ut=`
attribute vec3 seed;
uniform float time, height, fade;
varying vec3 radiance;
void main(){
    vec3 p=position;
    p.x+=.158*sin(.32*time+seed.z*6.+position.y);
    p.z+=.138*cos(.22*time+seed.y*4.+position.y);
    p.y+=.053*sin(.513*time+seed.x*7.+position.x);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    float d=max(.088,-mv.z);
    float px=height*projectionMatrix[1][1]*.5/d;
    float diameter=.000833+.0023*seed.x;
    float s=diameter*px;
    gl_PointSize=clamp(s,1.,5.);
    float y=p.y+.079*(p.x+4.46);
    float z=p.z+.40*(p.x+4.46);
    float sun=(1.-smoothstep(2.84,3.24,y))*smoothstep(-9.91,-9.426,z)*(1.-smoothstep(-2.89,-1.71,z));
    float glint=pow(.5+.5*sin(seed.z*32.+time*.97+seed.y*8.),3.);
    float intensity=(.037+sun*.387)*(.344+1.57*glint)*min(1.,s)*smoothstep(.13,.394,d);
    radiance=vec3(1.,.869,.621)*intensity*fade;
    gl_Position=projectionMatrix*mv;
}`,ht=`
varying vec3 radiance;
void main(){
    vec2 d=gl_PointCoord*2.-1.;
    float a=(1.-smoothstep(0.,1.,dot(d,d)));
    gl_FragColor=vec4(radiance*a,1.);
}`;function gt(t,r,n){const e={value:0},a={layer:6,depth:!0,active:!0,incident:{value:null}},i=re+de+vt.replace("// TUMBLER",mt),s=new z(.47,.76024,-4.084),f=new oe(s.clone().add(new z(0,.072,0)),.082),l=new Ve,m=new ae,c=(v,P)=>{const h=new He(v.map(([R,N])=>new K(R,N)),128),C=new B({uniforms:{time:e,wet:{value:P?1:0},interior:{value:r.breakfast},grain:{value:r.grain},incident:a.incident,...n},vertexShader:pt,fragmentShader:i}),d=new E(h,C);d.position.copy(s),d.layers.set(a.layer),d.name=P?"Meniscus":"Hand-blown tumbler",t.add(d)};c([[0,0],[.0288,0],[.0301,31e-5],[.0312,.0011],[.03183,.00237],[.032,.004],[.0324,.015],[.0369,.141],[.03698,.1428],[.03685,.14349],[.03648,.14386],[.03597,.144],[.03532,.14391],[.03494,.1436],[.03473,.14312],[.0347,.1425],[.0303,.016],[.03011,.0107],[.02977,.0097],[.029,.009],[0,.009]],!1),c([[.0328,.08815],[.03237,.08754],[.0318,.08708],[.0301,.08673],[.0289,.0866],[.026,.0866],[.022,.0866],[.018,.0866],[.014,.0866],[.01,.0866],[.006,.0866],[.003,.0866],[0,.0866]],!0);const p=Xe(34861),u=[],x=[];for(let v=0;v<1640;v++)u.push(p()*6.6-4.03,.29+2.54*p(),-1.09-p()*7.39),x.push(p(),p(),p());const w=ft(t,e,r.grain),b=new ce;b.setAttribute("position",new ne(u,3)),b.setAttribute("seed",new ne(x,3));const D={time:e,height:{value:512},fade:{value:1}},S=new Oe(b,new B({uniforms:D,vertexShader:ut,fragmentShader:ht,transparent:!0,depthWrite:!1,blending:Ge}));return S.renderOrder=4,S.name="Morning dust",t.add(S),{transmission:a,update(v,P=0){e.value=v.time,w(v,P),D.height.value=v.height,D.fade.value=1-y(.849,1.35,v.u),S.visible=v.u<1.35&&v.camera.position.z<9,a.active=(!v.live||v.camera.position.z<43)&&v.u<1.71&&l.setFromProjectionMatrix(m.multiplyMatrices(v.camera.projectionMatrix,v.camera.matrixWorldInverse)).intersectsSphere(f)}}}const $=[-.42,1.232,-4.08],yt=.00342;function V(t,r,n){return[$[0]+t,$[1]+r,$[2]+n]}const Fe=t=>[38e-5*Math.sin(.85*t)+91e-6*Math.cos(2.38*t),21e-5*Math.cos(.79*t)+61e-6*Math.sin(2.18*t),17e-5*Math.cos(.61*t+.676)],xt=Ze([{u:0,eye:[0,1.55,0],aim:[0,1.45,-4],fov:52,near:.025,far:28,focus:4.2,pupil:0,roam:.29},{u:.06,eye:[.002,1.548,-.36],aim:[-.015,1.421,-4.02],fov:52,near:.025,far:28,focus:3.88,pupil:.005,roam:.46},{u:.182,eye:[-.132,1.502,-1.241],aim:[.563,1.354,-5.222],fov:51,near:.025,far:28,focus:4.863,pupil:.009,roam:.61},{u:.268,eye:[-.026,1.416,-2.121],aim:[.35,1.121,-4.421],fov:49,near:.018,far:28,focus:2.366,pupil:.011,roam:.59},{u:.351,eye:[.082,1.371,-2.956],aim:[.087,.842,-3.936],fov:44,near:.009,far:28,focus:1.074,pupil:.009,roam:.37},{u:.427,eye:[.105,1.294,-3.351],aim:[.139,.785,-3.783],fov:38,near:.006,far:28,focus:.635,pupil:.0041,roam:.181},{u:.512,eye:[.094,1.231,-3.484],aim:[.166,.783,-3.746],fov:34.3,near:.004,far:28,focus:.526,pupil:.0024,roam:.116},{u:.59,eye:[.086,1.195,-3.544],aim:[.185,.785,-3.734],fov:33,near:.003,far:28,focus:.457,pupil:.0021,roam:.101},{u:.632,eye:[.063,1.18,-3.575],aim:[.171,.788,-3.728],fov:34,near:.003,far:28,focus:.437,pupil:.0025,roam:.099},{u:.705,eye:[-.029,1.139,-3.617],aim:[-.09,.879,-3.895],fov:41,near:.003,far:28,focus:.36,pupil:.0052,roam:.129},{u:.768,eye:[-.123,1.17,-3.64],aim:[-.352,1.105,-4.036],fov:43,near:.002,far:28,focus:.465,pupil:.0081,roam:.139},{u:.831,eye:[-.176,1.201,-3.69],aim:[-.426,1.218,-4.075],fov:41,near:.002,far:25,focus:.483,pupil:.009,roam:.124},{u:.93,eye:V(.138,.012,.242),aim:V(-.047,.029,-.017),fov:39,near:.001,far:25,focus:.31,pupil:.006,roam:.082},{u:1,eye:V(.087,.033,.159),aim:V(-.046,.026,-.025),fov:38,near:85e-5,far:23,focus:.223,pupil:.0048,roam:.053},{u:1.135,eye:V(.025,.031,.082),aim:V(-.023,.014,-.012),fov:36,near:53e-5,far:23,focus:.102,pupil:.0024,roam:.028},{u:1.264,eye:V(.0082,.0153,.044),aim:V(-.008,.007,-.003),fov:35,near:31e-5,far:23,focus:.05,pupil:.0013,roam:.012},{u:1.389,eye:V(.0028,.0054,.025),aim:V(-.002,.0029,-.001),fov:34,near:21e-5,far:23,focus:.023,pupil:78e-5,roam:.006},{u:1.482,eye:V(.00144,.00111,.0175),aim:V(-8e-4,.0013,-58e-5),fov:36,near:14e-5,far:23,focus:.0158,pupil:43e-5,roam:.004},{u:1.58,eye:V(78e-5,-34e-5,.013),aim:V(-15e-5,5e-4,-33e-5),fov:38,near:1e-4,far:22,focus:.01017,pupil:31e-5,roam:.002},{u:1.697,eye:V(49e-5,-51e-5,.0097),aim:V(0,9e-5,0),fov:40,near:71e-6,far:21,focus:.0065,pupil:15e-5,roam:85e-5},{u:1.817,eye:V(27e-5,-18e-5,.0063),aim:V(0,0,0),fov:44,near:43e-6,far:21,focus:.0031,pupil:12e-6,roam:0},{u:1.93,eye:V(27e-6,0,.00424),aim:V(0,0,0),fov:47,near:25e-6,far:19,focus:.00122,pupil:0,roam:0},{u:2,eye:V(0,0,.003554),aim:V(0,0,0),fov:47,near:12e-6,far:18,focus:175e-6,pupil:0,roam:0}]);function wt(t,r,n){const e=xt(t),a=y(.006,.171,t)*(1-y(.176,.367,t));e.eye[0]-=.128*a,e.eye[1]+=.034*a,e.aim[0]-=a*(.096+(e.eye[2]-e.aim[2])*.053),e.aim[1]+=a*.047;const i=y(.032,.21,t)*(1-y(.245,.352,t));e.aim[0]+=i*.072,e.aim[1]+=.061*i,e.fov-=5.7*i,e.roll=(e.roll??0)+.013*a,e.exposure=1-.134*y(.03,.39,t)-.119*y(.84,1.279,t)+.253*y(1.633,1.967,t),e.sun=[-1,.079,.4],e.glare=y(.014,.113,t)*(1-y(.706,.87,t)),e.bloom=.085+.029*y(.015,.173,t)*(1-y(.633,1.082,t));const s=y(1.269,1.813,t),f=Fe(r);for(let l=0;l<3;l++)e.eye[l]+=f[l]*s,e.aim[l]+=f[l]*s;return e}const bt=`attribute vec4 style,baked;
uniform float time;
uniform vec3 breeze,leafEye;
centroid varying vec3 leaf,nor,dry;
centroid varying vec2 tex;
centroid varying vec4 cap;
flat varying vec3 dye;
flat varying float id;
void main(){
    tex=uv;
    nor=normal;
    dye=style.rgb/255.;
    id=style.w;
    cap=baked;
    // Keep the tangent frame close to the origin through projection.
    // Wind is evaluated on the stretched sheet, before displacing the lens.
    dry=position-vec3(-.42,1.232,-4.08);
    float t=1.-smoothstep(.004,.197,length(dry));
    vec3 move=vec3(.0038*sin(time*.88+position.y*2.4+position.x*3.4),0.,
                   .0025*sin(time*.71+position.x*2.2+position.z*3.2));
    leaf=dry+mix(move,breeze,t);
    gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(leaf-leafEye),1.);
}
`,zt=`uniform float progress,phase;
uniform vec3 tarsi,leafEye;
uniform sampler2D grain,lamina,stomata,cuticle;
uniform vec4 lenses[32];
centroid varying vec3 leaf,nor,dry;
centroid varying vec2 tex;
centroid varying vec4 cap;
flat varying vec3 dye;
flat varying float id;
const vec3 origin=vec3(-.42,1.232,-4.08);

float fiber(vec2 p){return texture2D(grain,p).r;}
vec3 epidermis(vec2 uv){
    vec3 p=texture2D(lamina,uv).rgb;
    vec3 c=max(vec3(.14),vec3(1.)+(p-.493)*vec3(2.91,2.673,2.37));
    return vec3(.04,.094,.022)*c*c;
}
vec3 crystal(vec3 R){
    // Hold the sunlight in the window frame. The broad ceiling lamp
    // otherwise overwhelms the return from the underside of the drop.
    float shade=smoothstep(.782,.935,R.y);
    vec3 c=ibl(R,.039+.447*shade)*(.857-.664*shade);
    return c/(1.+.129*c);
}
vec3 water(vec3 N,vec3 V){
    vec3 up=normalize(2.*dye-1.);
    vec3 U=normalize(cross(up,vec3(-.865,.144,-.49)));
    vec3 D=normalize(cross(up,U));
    if(U.z>0.){U=-U;D=-D;}
    // The curved underside follows the real mesh. Trace the refracted ray
    // to its local tangent plane using the metric captured on this cap.
    float r=cap.x*.0013,height=r*cap.a;
    vec3 bent=refract(-V,N,.75019);
    vec2 slope=vec2(dot(U,bent),dot(D,bent))*(cap.yz/vec2(.008,.178));
    float path=height/max(.139,dot(-bent,up));
    vec2 q=clamp(tex+slope*path,vec2(.001),vec2(.999));
    vec3 tint=epidermis(q);
    vec3 R=reflect(-V,N);
    float nv=sat(dot(N,V)),edge=1.-nv;
    float head=max(0.,dot(N,up));
    float rim=pow(edge,5.);
    float fresnel=.0204+.9796*rim;
    float glazing=pow(sat(dot(R,normalize(vec3(-.349,.189,-.947)))),4.);
    float rib=1.-smoothstep(.00012,.00036,abs(q.x-.5)*.008/max(.048,cap.y));
    tint+=vec3(.171,.115,.016)*rib;
    float foot=smoothstep(.014,.311,cap.a);
    float column=sq(1.-sat(path*368.));
    float transmitted=.485+.282*head+.512*column;
    vec3 into=dry+bent*path;
    float cells=fiber(into.xz*16.907);
    vec3 body=tint*vec3(1.321,1.677,.919)*transmitted*(.124+1.21*cells);
    vec3 inner=reflect(bent,up);
    float bounce=smoothstep(.13,.86,edge+.147*column);
    body+=crystal(inner)*(.058+.207*bounce);
    body+=crystal(bent)*(.041+.119*smoothstep(.114,.78,edge));
    float arc=exp(-sq((nv-.47)*7.81))*(.229+.954*sat(dot(R,-sun)));
    body+=vec3(.221,.317,.091)*arc;
    vec3 c=mix(body,crystal(R),fresnel);
    c+=crystal(R)*(.038+.185*glazing);
    float band=exp(-sq((nv-.546)*13.21))*(.186+.804*sat(dot(R,normalize(vec3(.61,.423,-.719)))));
    c+=vec3(.273,.309,.234)*band;
    c+=vec3(.419,.607,.321)*exp(-sq((nv-.34)*6.73))*sat(dot(R,normalize(vec3(.617,-.37,-.76))));
    c+=vec3(.12,.138,.091)*sq(1.-abs(dot(normalize(cross(up,N)+vec3(.0001)),sun)))*rim;
    c+=vec3(1.,.798,.506)*(pow(sat(dot(R,sun)),1512.)*14.91+pow(sat(dot(R,sun)),127.)*.89);
    c+=vec3(1.391,1.411,1.486)*pow(sat(dot(R,normalize(vec3(-.453,.795,.254)))),332.)*1.52;
    c+=vec3(.889,.78,.512)*pow(sat(dot(R,normalize(vec3(.658,.173,.761)))),134.)*.353;
    // Inner return at the opposite rim and the contact-line shadow.
    float lower=exp(-sq((cap.a-.245)*8.14));
    c*=.432+.568*foot;
    c+=vec3(.159,.291,.062)*lower*max(.0,dot(R,-sun));
    c+=vec3(.093,.137,.029)*exp(-sq((cap.a-.117)*16.))*sat(dot(R,sun)+.71);
    return c;
}
vec3 capLight(vec3 base,vec3 tint,vec3 normal){
    if(progress<.55)return base;
    float trans=1.,shimmer=0.;
    vec3 d=normalize(sun-normal*dot(normal,sun)+vec3(.000001));
    vec3 side=cross(d,normal);
    // Lenses are fixed to a dry point on the moving leaf. The narrow arc
    // follows the local direction of light rather than the viewing angle.
    for(int i=0;i<32;i++){
        vec4 contact=lenses[i];
        vec3 q=(dry-contact.xyz)*contact.w;
        float rr=dot(q,q);
        if(rr>12.)continue;
        float radius=sqrt(rr);
        float foot=exp(-sq((radius-.972)*5.7));
        float a=dot(q,d),b=dot(q,side);
        float offset=exp(-sq((a+.693)*1.16)-sq(b*1.287));
        trans*=max(.19,1.-.34*foot-.514*offset-.23*exp(-rr*1.369));
        float arc=exp(-sq((a+1.39+.46*b*b)*7.1)-sq(b*1.89));
        shimmer+=.614*arc+.341*exp(-sq((a+1.41)*2.62)-sq(b*1.98));
    }
    vec3 under=(leaf-(tarsi-origin))*1118.;
    vec3 shadow=under+sun*.614;
    trans*=1.-.49*exp(-dot(under,under))-.211*exp(-dot(shadow,shadow));
    return base*trans+shimmer*tint*vec3(2.871,1.449,.38);
}
void main(){
    vec3 ray=leafEye-leaf;
    float dist=length(ray);
    vec3 V=ray/dist,N=normalize(nor);
    N=dot(V,N)<0.?-N:N;
    if(id==29.){
        gl_FragColor=vec4(daylightAir(water(N,V),-V,dist,sun),1.);
        return;
    }
    vec3 geometric=N;
    vec2 tissue=vec2(dot(dry,vec3(.49,.214,-.869)),dot(dry,vec3(.865,-.18,.489)));
    float flakes=fiber(tissue*5.39);
    float dots=fiber(tissue*17.83);
    float chlorophyll=fiber(tissue*1.186+vec2(.32,.817));
    float warm=smoothstep(.19,.759,chlorophyll);
    float rim=pow(1.-sat(dot(V,N)),3.);
    float grazing=pow(sat(-dot(V,sun)),3.);
    float forward=.291+.67*grazing+.078*phase;
    vec3 tint;
    float rough,sap=0.,occlusion=1.;
    if(id==20.){
        vec2 q=tex;
        float margin=smoothstep(.864,1.,abs(q.x*2.-1.));
        vec3 slope=texture2D(stomata,q).rgb-.50196;
        vec3 dx=dFdx(dry),dy=dFdy(dry);
        vec2 tx=dFdx(q),ty=dFdy(q);
        vec3 a=cross(dy,N),b=cross(N,dx);
        vec3 tang=a*tx.x+b*ty.x,bitang=a*tx.y+b*ty.y;
        float gain=sign(dot(dx,a));
        vec3 U=tang*inversesqrt(max(1.e-34,dot(tang,tang)));
        vec3 D=bitang*inversesqrt(max(1.e-34,dot(bitang,bitang)));
        // True metric pores take over when the scan is larger than a pixel.
        vec2 cells=tissue*vec2(37.1,22.3)+vec2(.711,.534);
        float filigree=textureGrad(cuticle,fract(cells)*.998+.001,dFdx(cells),dFdy(cells)).r;
        float thick=filigree*.000032+dots*.000034+flakes*.000043;
        vec3 detail=(a*dFdx(thick)+b*dFdy(thick))/max(1.e-17,abs(dot(dx,a)));
        float weight=1.-smoothstep(.006,.045,max(length(tx),length(ty)));
        N=normalize(N+gain*(weight*.462*(slope.r*U+slope.b*D)-detail));
        tint=epidermis(q);
        tint*=mix(vec3(.632,.803,1.06),vec3(1.531,1.23,.671),warm);
        tint*=mix(vec3(1.),vec3(1.54,1.078,.698),margin*flakes);
        tint*=.15+.526*flakes+.897*filigree+.24*dots;
        float speck=smoothstep(.638,.727,dots)*smoothstep(.49,.733,flakes);
        tint=mix(tint,vec3(.118,.05,.013),speck*.848);
        float bloom=smoothstep(.581,.821,filigree)*smoothstep(.541,.683,flakes);
        tint+=vec3(.082,.074,.029)*bloom;
        rough=.36+.165*slope.g+.211*(dots-.5)+.157*(flakes-.5);
        occlusion=.82+.18*smoothstep(.06,.39,filigree);
    }else if(id==21.){
        float gauge=smoothstep(.414,.802,dye.r);
        float crown=smoothstep(.098,.85,N.y);
        sap=(.212+.725*gauge)*(.37+.63*crown)*(.83+.446*flakes);
        float pattern=fiber(tissue*21.217+flakes*.012);
        tint=mix(vec3(.038,.097,.019),vec3(.171,.238,.061),sap);
        tint*=(.456+.64*flakes+.53*pattern)*mix(vec3(.68,.84,1.02),vec3(1.24,1.08,.76),warm);
        N=normalize(N+vec3(.083,.047,-.055)*(pattern-.5)+vec3(-.041,.063,.077)*(dots-.5));
        rough=.306+.208*pattern;
        occlusion=.76+.24*crown;
    }else{
        vec3 fiberColor=vec3(.302,.311,.126)*(.617+.653*flakes)+(.12+.11*tex.y)*vec3(1.,.766,.372);
        fiberColor+=daylight*(.057+.14*grazing)*(.571+.415*rim)*sat(dot(N,sun));
        gl_FragColor=vec4(daylightAir(fiberColor,-V,dist,sun),1.);
        return;
    }
    float nv=max(.001,dot(N,V)),nl=sat(dot(N,sun)),trans=sat(dot(-N,sun));
    float energy=.244+.066*phase;
    vec3 flux=daylight*energy;
    vec3 c=tint*(vec3(.494,.628,.441)+flux*nl*.589);
    c+=tint*vec3(.969,1.131,.584)*(.288+forward*.716+trans*.831)*(.936-.264*sap);
    c+=tint*vec3(.964,.955,.489)*(.092+.482*smoothstep(.79,1.47,progress));
    c+=vec3(.069,.109,.031)*exp(-dot(dry,dry)*87424.);
    c+=vec3(.062,.041,.012)*sap*(.794+.255*rim);
    rough=clamp(rough,.219,.683);
    // Filter the glossy tail as the exposed area of a microfacet drops
    // below the pixel footprint. Retain isolated highlights near focus.
    vec3 nx=dFdx(N),ny=dFdy(N);
    float variance=dot(nx,nx)+dot(ny,ny);
    rough=pow(min(1.,sq(sq(rough))+.069*variance),.25);
    vec3 F=vec3(.028);
    vec3 wax=ggx(F,N,V,sun,nv,rough)*flux;
    wax+=ibl(reflect(-V,N),rough)*(F+(.348-.271*rough)*pow(1.-nv,5.))*.839;
    c=capLight((c+min(wax,vec3(5.38)))*occlusion,tint,geometric);
    gl_FragColor=vec4(daylightAir(c,-V,dist,sun),1.);
}
`;function qt(t){const r=t.getAttribute("position"),n=t.getAttribute("style"),e=t.getAttribute("baked"),a=[],i=new z(...$),s=new z,f=new z;for(let l=0;l<n.count;l++){if(n.getW(l)!==29)continue;const m=l+435,c=.0013*e.getX(m);s.set(n.getX(l),n.getY(l),n.getZ(l)).multiplyScalar(2/255).subScalar(1).normalize(),f.fromBufferAttribute(r,m).sub(i).addScaledVector(s,-e.getW(m)*c),a.push(new Se(f.x,f.y,f.z,1/c)),l+=463}if(a.length!==32)throw Error("Invalid optical caps");return a}function kt(t,r){const n=new B({vertexShader:bt,fragmentShader:re+de+zt,side:le,uniforms:{...r,lenses:{value:qt(t)}}}),e=new E(t,n);return e.name="Serrate blade / 16 vein pairs and 32 lenses",e}const F=(t=0,r=0,n=0)=>new z(t,r,n);function Mt(t,r,n){const e=r.getAttribute("position"),a=F(),i=F();function s(I,o,q){const g=I*96,k=o*480,T=Math.floor(g),G=Math.floor(k),W=g-T,H=k-G,_=G*97+T;return W+H<=1?q.fromBufferAttribute(e,_).multiplyScalar(1-W-H).addScaledVector(a.fromBufferAttribute(e,_+1),W).addScaledVector(i.fromBufferAttribute(e,_+97),H):q.fromBufferAttribute(e,_+98).multiplyScalar(W+H-1).addScaledVector(a.fromBufferAttribute(e,_+1),1-H).addScaledVector(i.fromBufferAttribute(e,_+97),1-W)}const f=new Ne(1,17,11),l=new B({vertexShader:`
      varying vec3 n,pos,hue,body;
      void main(){
        vec4 loc=instanceMatrix*vec4(position,1.);
        body=loc.xyz;
        pos=(modelMatrix*loc).xyz;
        mat3 m=mat3(instanceMatrix);
        vec3 sq=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
        n=normalize(mat3(modelMatrix)*m*(normal/sq));
        hue=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*loc;
      }
    `,fragmentShader:`
      varying vec3 n,pos,hue,body;
      void main(){
        vec3 sun=normalize(vec3(-1.,.079,.40));
        vec3 N=normalize(n),V=normalize(cameraPosition-pos);
        float nl=clamp(.28+.72*dot(sun,N),0.,1.);
        float rim=pow(1.-max(0.,dot(N,V)),3.);
        float s=pow(max(0.,dot(N,normalize(sun+V))),41.);
        float edge=abs(body.z);
        float stripe=sin(31.4*body.x+3.*edge);
        float dorsal=smoothstep(.42,.79,body.y)*(1.-smoothstep(-.57,.26,body.x));
        float spot=(1.-smoothstep(.023,.097,abs(edge-.204)))*smoothstep(.16,.91,stripe);
        vec3 shell=hue*(1.-dorsal*(.093*stripe+.748*spot));
        vec3 tint=vec3(.37,.408,.237)+vec3(2.211,1.539,.866)*nl;
        vec3 color=shell*tint*mix(.41,1.,smoothstep(.02,.59,body.y));
        color+=vec3(1.,.78,.39)*(s*.824+rim*(.122+nl*.181));
        color+=vec3(.367,.446,.519)*pow(max(0.,dot(reflect(-V,N),normalize(vec3(.33,.62,-.431)))),38.);
        gl_FragColor=vec4(color,1.);
      }
    `}),m=new $e(f,l,47);m.name="Amber aphid",m.setColorAt(0,new be),m.boundingSphere=new oe(F(0,.52,0),2.39),m.matrixAutoUpdate=!1,t.add(m);const c=F(),p=F(),u=F(),x=new ae,w=F(1,0,0),b=new Ke,D=new be;let S=0,v=!0;function P(I){x.compose(p,b,c),m.setMatrixAt(S,x),v&&m.setColorAt(S,D.setHex(I)),S++}function h(I,o,q,g,k,T,G){p.set(I,o,q),c.set(g,k,T),b.identity(),P(G)}function C(I,o,q,g,k,T,G,W){p.set(.5*(I+g),.5*(o+k),.5*(q+T)),u.set(g-I,k-o,T-q),c.set(.56*u.length(),G,G),b.setFromUnitVectors(w,u.normalize()),P(W)}const d=F(),R=F(),N=F(),U=F(),j=F(),L=F(),A=F(),O=F(),J=F(),me=F(...$),ve=F(.001,.001,.001);return(I,o)=>{if(m.visible=!I.live||I.camera.position.z<4.5,!m.visible)return;const q=I.time+.783*I.loop,g=.286*q+.159*Math.sin(q*.764)+.031*Math.cos(q*2.857),k=.267+.079*Math.cos(g),T=.106+.014*Math.sin(g);s(k,T,d),s(k+.002,T,R).sub(s(k-.002,T,A)).multiplyScalar(250),s(k,T+6e-4,N).sub(s(k,T-6e-4,A)).multiplyScalar(1/.0012),j.crossVectors(R,N).normalize(),j.y<0&&j.negate(),U.copy(R).multiplyScalar(-.079*Math.sin(g)).addScaledVector(N,.014*Math.cos(g));const G=1e3*U.length()*2*Math.PI/39;U.normalize(),L.crossVectors(U,j).normalize();const W=R.lengthSq(),H=N.lengthSq(),_=R.dot(N),ee=W*H-_*_;J.set(.0038*Math.sin(I.time*.88+d.y*2.4+d.x*3.4),0,.0025*Math.sin(I.time*.71+d.x*2.2+d.z*3.2)),J.lerp(o,1-y(.004,.197,d.distanceTo(me))),n.copy(d).add(J),m.matrix.makeBasis(U,j,L).scale(ve).setPosition(n),m.matrixWorldNeedsUpdate=!0,S=0;const te=.013*Math.sin(39*g);h(-.324,.516+te,0,.673,.447,.421,13591582),h(.153,.452,0,.438,.323,.337,12543004),h(.492,.428,0,.287,.268,.283,11687190),h(.764,.437,0,.234,.213,.237,9388569);for(const M of[-1,1]){h(.836,.486,M*.196,.083,.081,.071,2103054),C(-.632,.751,M*.232,-.949,.994,M*.361,.061,8405024),C(-.919,.972,M*.348,-1.009,1.036,M*.393,.049,2759951);const X=.163*Math.sin(4.116*q+M*1.731)+.078*Math.sin(9*q);C(.831,.544,M*.088,1.253,.727,M*(.299+X*.36),.026,7615004),C(1.253,.727,M*(.299+X*.36),1.718,.899+X,M*(.547+X),.017,3612692),C(1.718,.899+X,M*(.547+X),1.878,.881+X,M*(.619+1.12*X),.012,2365461);for(let Z=0;Z<3;Z++){const he=39*g/(2*Math.PI)+.5*Z+.25*M,pe=he-Math.floor(he),ge=Math.max(0,(pe-.653)/.347),ye=G*(pe<.653?.3265-pe:-.3265+.653*y(0,1,ge)),ie=.797-.797*Z+ye,De=.512-.274*Z,xe=.713-.601*Z+.48*ye,Y=M*(.62+.112*Z),fe=.147*Math.sin(Math.PI*ge);A.copy(U).multiplyScalar(ie*.001).addScaledVector(L,Y*.001);const Pe=(H*R.dot(A)-_*N.dot(A))/ee,Ce=(W*N.dot(A)-_*R.dot(A))/ee,ue=s(k+Pe,T+Ce,O).sub(d).dot(j)*1e3+fe;C(De,.401,M*.149,xe,.553+fe,Y*.821,.047,11490071),C(xe,.553+fe,Y*.821,ie,ue+.019,Y,.026,7025175),C(ie,ue+.019,Y,ie+.123,ue+.01,Y*1.035,.021,2693645)}}m.count=S,m.instanceMatrix.needsUpdate=!0,v&&m.instanceColor&&(m.instanceColor.needsUpdate=!0,v=!1)}}const Vt=`uniform float time;
uniform vec2 disturbance;
centroid varying vec3 q,normalWater;
centroid varying vec3 eye;
vec3 petal(vec3 d) {
    float y=d.y;
    
    float pendulum=.011*sin(time*2.38)+.0041*sin(time*3.913);
    float weight=1.-.133*y-.237*smoothstep(.36,.99,y);
    float offset=pendulum*(.91-y)+.013*sin(time*.86+d.z*3.1);
    float bulge=.016*sin(time*2.74+1.39*y)+.0071*cos(d.x*3.5+y*2.73-time*3.13);
    vec3 p=vec3(d.x*weight*(1.+bulge)-.094*y*y*smoothstep(.12,.98,y)+offset,
                y*(1.073-.0178*sin(time*2.74))-.0032,
                d.z*weight*(.975-.741*bulge)+.0071*sin(time*2.56+y*3.));
    float t=disturbance.x;
    float wave=sin(15.41*t+.541*y)*exp(-.912*max(0.,t-.241))*disturbance.y;
    float ring=length(d.xy-vec2(-.139,.38));
    float wake=exp(-5.*abs(ring-1.32*t))*cos(27.*ring-28.*t);
    p*=1.+.048*disturbance.y*wake;
    p.y-=.226*(1.-y)*wave;
    p.xz*=1.-.196*wave;
    p.x+=.141*(1.-y)*cos(t*6.61)*disturbance.y;
    return p;
}
void main(){
    vec3 d=normalize(position);
    vec3 a=normalize(cross(abs(d.y)>.93?vec3(0.,0.,1.):vec3(0.,1.,0.),d));
    vec3 b=cross(d,a);
    vec3 x=petal(normalize(d+a*.002))-petal(normalize(d-a*.002));
    vec3 y=petal(normalize(d+b*.002))-petal(normalize(d-b*.002));
    normalWater=normalize(cross(x,y));
    q=petal(d);
    // Three constructs modelViewMatrix with the full camera transform
    // in double precision. Keep the micrometre-scale meniscus in that frame.
    vec4 local=modelViewMatrix*vec4(q,1.);
    eye=-local.xyz*mat3(viewMatrix);
    gl_Position=projectionMatrix*local;
}
`,St=`centroid varying vec3 q,normalWater;
centroid varying vec3 eye;
uniform sampler2D interior,child;
uniform vec2 resolution;
uniform float time,progress,linked;
const vec3 sun=normalize(vec3(-1.,.079,.40));
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
vec2 environment(vec3 d){return vec2(atan(d.x,-d.z)*.15915494,asin(clamp(d.y,-1.,1.))*.318309886)+.5;}
vec3 chamber(vec3 r,float lod){
    vec3 ray=normalize(r);
    // Mellow the broad lantern where the cone of rays crosses the neck.
    float shade=smoothstep(.792,.943,dot(ray,vec3(.0147,.9992,-.0383)));
    vec3 p=textureLod(interior,environment(ray),lod+4.93*shade).rgb;
    return p*p*(5.88-3.8*shade);
}
vec3 transmit(vec3 I,vec3 N,float ior,out float opticalPath) {
    // Snell entry and exit through an ellipsoidal inner approximation.
    vec3 internal=refract(I,N,1./ior);
    vec3 shape=vec3(1.,.936,1.02);
    vec3 d=internal*shape;
    vec3 p=q*shape;
    float t=max(.013,-2.*dot(d,p)/dot(d,d));
    opticalPath=t;
    vec3 back=normalize((q+t*internal)*shape*shape);
    vec3 result=refract(internal,-back,ior);
    if(dot(result,result)<.1)result=reflect(internal,-back);
    return result;
}
// The convex surface compresses the sea toward the rim. Unbend the
// same rays continuously as the camera passes through the meniscus.
vec2 oceanUV(vec3 ray,vec3 incident,vec2 film,float inside){
    float r2=dot(q.xy,q.xy);
    vec2 chart=q.xy*(.72+.28*r2)+.156*(incident-ray).xy;
    float ratio=resolution.y/resolution.x;
    vec2 aperture=vec2(min(.425,.494*ratio),min(.425,.506/max(.73,ratio)));
    vec2 at=vec2(.5,.467)+chart*aperture;
    return clamp(mix(at,film,inside),vec2(.0001),vec2(.9999));
}
float lamp(vec3 ray,vec3 center,float power){
    return pow(max(dot(ray,normalize(center)),.0001),power);
}
vec3 spray(vec2 uv,float seed,float size,float t) {
    mat2 turn=mat2(.749,-.662,.662,.749);
    vec2 drift=turn*(uv*size+vec2(.431*sin(1.27+t*.49),-t*(.408+seed*.129)))+seed*6.71;
    vec2 cells=floor(drift);
    vec2 h=fract(sin(vec2(dot(cells,vec2(39.9,37.82)),dot(cells,vec2(84.91,113.28))))*417.813);
    vec2 local=fract(drift)-.5+(.5-h)*.66;
    float r=length(local);
    float radius=.017+.092*sq(h.x);
    float w=max(.003,size/resolution.y);
    float gate=smoothstep(.55,.91,h.y);
    float a=1.-smoothstep(.0,w*1.8,abs(r-radius));
    float highlight=smoothstep(.27,.82,dot(normalize(local+vec2(.00001)),vec2(-.69,.716)));
    float inside=1.-smoothstep(radius-.018,radius+.018,r);
    return vec3(a*(.072+highlight*.618)*gate,local*inside*gate/size);
}
void main(){
    vec2 uv=gl_FragCoord.xy/resolution;
    if(progress>=1.988&&linked>.5){gl_FragColor=texture2D(child,uv);return;}
    vec3 N=normalize(normalWater);
    vec3 I=-normalize(eye);
    float nv=sat(dot(-I,N));
    vec3 R=reflect(I,N);
    float fresnel=.02037+.97963*pow(1.-nv,5.);
    float path,pr,pb;
    vec3 through=transmit(I,N,1.333,path);
    vec3 red=transmit(I,N,1.3307,pr);
    vec3 blue=transmit(I,N,1.3376,pb);
    float bend=1.-nv;
    float warp=smoothstep(.08,.72,bend);
    vec3 room=chamber(through,.591+warp*.922);
    float ingress=smoothstep(1.493,1.928,progress);
    float finish=smoothstep(1.741,1.988,progress);
    float flash=smoothstep(1.767,1.896,progress)*(1.-smoothstep(1.912,1.972,progress));
    vec3 droplets=vec3(0.);
    if(flash>0.){
        vec2 s=(uv-.5)*vec2(resolution.x/resolution.y,1.)*(1.-(progress-1.824)*3.62);
        droplets=spray(s,1.,7.2,time+progress*6.4)+.471*spray(s,2.,18.,time+progress*5.);
    }
    vec2 film=uv+(1.-finish)*(.023*N.xy+.005*vec2(sin(q.y*9.+time),cos(q.x*6.+time*.713)))+flash*droplets.yz*.663;
    vec3 sea=mix(vec3(.021,.138,.181),vec3(.502,.591,.652),smoothstep(-.04,.09,q.y));
    if(linked>.5){
        vec2 at=oceanUV(through,I,film,ingress);
        vec3 waterView=texture2D(child,at).rgb;
        if(ingress<.99){
          waterView.r=texture2D(child,oceanUV(red,I,film,ingress)).r;
          waterView.b=texture2D(child,oceanUV(blue,I,film,ingress)).b;
        }
        sea=mix(sea,waterView,smoothstep(1.205,1.264,progress));
    }
    float opening=1.-smoothstep(.328,.849,bend+.166*max(0.,q.y-.32)+.085*abs(q.x));
    vec3 attenuation=exp(-vec3(.217,.066,.035)*path*.71);
    vec3 core=mix(room*.206,sea*vec3(.868,1.126,1.198)*1.143,opening)*attenuation;
    vec3 image=mix(core,sea,ingress);
    // Approximate the first centimetre of blade above the contact point.
    vec3 tip=vec3(-.123,1.036,0.);
    vec3 up=normalize(vec3(.053,.991,.274));
    float t=dot(tip-q,up)/max(.001,dot(R,up));
    vec3 onBlade=q+t*R-tip;
    float along=dot(onBlade,vec3(-.865,.18,-.489));
    float across=dot(onBlade,vec3(.49,.214,-.869));
    float width=.229+.944*pow(max(.0,along),.834);
    float green=(1.-smoothstep(.66,1.32,abs(across)/width))*smoothstep(-.219,.095,along)
               *smoothstep(.0,.117,t)*(1.-smoothstep(3.3,7.,t));
    float neck=smoothstep(.283,.776,q.y);
    // The lens is focused on the waves. Resolve reflections sharply
    // only at the steep rim, where the window bends around the drop.
    float peripheral=1.-smoothstep(.47,.872,nv);
    vec3 reflections=chamber(R,.718+.67*neck+4.151*(1.-peripheral))*(.983-.642*neck);
    reflections=mix(reflections,vec3(.38,.745,.097)+vec3(.39,.353,.174)*exp(-sq(across*9.)),green*.934);
    vec3 internal=reflect(refract(I,N,1./1.333),-normalize(q+through*1.826));
    reflections+=chamber(internal,.966+3.9*(1.-peripheral))*(.321+.89*bend)*(1.-.61*neck);
    vec3 water=mix(image,reflections,(.017+.97*fresnel)*mix(.216,1.,peripheral));
    // Very thin return paths below the contact angle brighten the meniscus.
    float arc=exp(-sq((nv-.239)/.071))*(.49+.51*sin(q.x*6.1+q.y*1.96));
    water+=vec3(.83,.878,.737)*arc*(.36+.64*max(.0,-q.y));
    water+=vec3(1.,.879,.632)*(lamp(R,sun,2871.)*43.+lamp(R,sun,147.)*.751);
    water+=vec3(.939,.958,1.)*(lamp(R,vec3(-.49,.77,.28),692.)*3.69+lamp(R,vec3(.32,.66,-.55),1251.)*1.03);
    water+=vec3(.97,.684,.29)*lamp(R,vec3(.729,-.507,.154),2989.)*8.916;
    water+=vec3(.742,.997,.973)*lamp(R,vec3(.14,-.92,-.27),186.)*.891;
    float edge=1.-smoothstep(.034,.411,nv);
    water*=.313+.711*smoothstep(.134,.581,nv);
    water+=vec3(1.242,1.113,.764)*exp(-sq((nv-.657)/.031))*pow(sat(dot(normalize(q.xy),vec2(.789,-.614))),12.);
    water+=edge*vec3(.12,.144,.143);
    float neckArc=neck*exp(-sq((nv-.774)/.074));
    water+=vec3(.14,.21,.099)*neckArc;
    water+=vec3(.239,.328,.138)*neck*green*(.16+.36*bend);
    // Light through the membrane at the tip, including a narrow line
    // from the pale midrib. The neck leaves the aperture before handoff.
    float wetting=exp(-6.48*dot(q-tip,q-tip));
    float ridge=exp(-sq(8.9*dot(q-tip,vec3(.49,.214,-.869))));
    water+=wetting*(vec3(.096,.158,.026)+vec3(.178,.137,.019)*ridge);
    // At the centre the material becomes clear first. The limb retains
    // its Fresnel light while it passes outside the field of view.
    float clear=finish+(1.-finish)*ingress*(1.-fresnel)*.73;
    water=mix(water,image,clear)+flash*vec3(.744,.902,.986)*droplets.x;
    gl_FragColor=vec4(max(water,vec3(0.)),1.);
}
`;function At(t,r){const n={disturbance:{value:new K(-1,0)},time:{value:0},progress:{value:0},resolution:{value:new K},linked:{value:0},interior:{value:r.interior},child:{value:null}},e=new B({uniforms:n,vertexShader:Vt,fragmentShader:St,side:Ye}),a=new E(new Ne(1,176,144),e);return a.name="Suspended drop / paired Snell surfaces",a.position.fromArray($),a.scale.setScalar(yt),a.renderOrder=-1,t.add(a),(i,s,f,l)=>{a.visible=!i.live||i.camera.position.z<12,n.disturbance.value.set(f,l),a.position.fromArray($).add(s),n.time.value=i.time,n.progress.value=i.u,n.linked.value=i.child?1:0,n.child.value=i.child,n.resolution.value.set(i.width,i.height)}}const Rt=`attribute vec3 root;
attribute vec4 pattern,direction,coatLight;
uniform float time,spread,amount;
flat varying vec3 rest;
flat varying vec4 irradiation;
flat varying vec4 strand;
centroid varying vec3 fibre,towardEye,baseNormal;
centroid varying float progress;
vec3 furFrame(vec3 t,bool face){
    if(face){
        t.xy=turnFur(-.217)*t.xy;
        t.yz=turnFur(.093)*t.yz;
        t.xz=turnFur(.4)*t.xz;
    }
    t.xz=turnFur(-.718)*t.xz;
    return t;
}
void main(){
    float part=direction.w;
    vec2 st=pattern.xy;
    rest=root;
    strand=vec4(st,part,pattern.z);
    irradiation=coatLight;
    vec3 p=onCushion(root);
    vec3 h=muzzle(p);
    vec3 n=normalize(direction.xyz+vec3(.00001));
    vec3 comb;
    float size=.00667;
    float width=.000157;
    float tilt=.493;
    bool facial=false;
    // Orientation is defined in the same two frames as the stripe pattern.
    if(part==31.){
        facial=true;
        float cheek=smoothstep(.014,.038,abs(h.x))*(1.-smoothstep(.002,.027,h.y));
        float shortHair=smoothstep(.032,.056,h.z)*(1.-smoothstep(.009,.022,h.y));
        comb=vec3((11.9+21.6*cheek)*h.x,.857-1.147*cheek,-.93);
        size=mix(.00473,.00197,shortHair);
        width=.000124;
        tilt=.517;
        float lid=length((abs(h.xy)-vec2(.024,.002))*vec2(48.,151.));
        float muzzle=smoothstep(.04,.064,h.z);
        size*=mix(1.,.246,(1.-smoothstep(.43,.978,lid))*muzzle);
        if(h.z>.064&&abs(h.x)<.009)size*=.12;
    }else if(part==32.||part==33.){
        facial=true;
        bool ear=part==33.;
        comb=ear?vec3(-22.*h.x,1.23,.91):vec3(.84*sign(h.x),1.27,-.39);
        float tuft=ear?smoothstep(.19,.411,abs(st.x-.5)):0.;
        size=ear?mix(.00091,.00931,tuft):.00361;
        size*=1.-.89*smoothstep(.81,1.,st.y);
        tilt=ear?.697:.368;
        width=.000112;
    }else if(part==37.){
        comb=vec3(9.*p.z,-.263,-9.4*p.x);
        size=.0056;
        tilt=.539;
    }else if(part==34.){
        comb=vec3(-.73,-.42,.31);
        size=.00377;
        width=.000154;
    }else{
        float rear=smoothstep(-.11,.04,p.z);
        comb=vec3(-1.+.73*rear,-.517-.76*p.x,-.347-7.49*p.x+.71*rear);
    }
    float r=pattern.w,a=6.2831853*pattern.z;
    vec3 centre=breathingPose(root,part,st,time);
    float edge=clamp((amount-float(gl_InstanceID))/max(1.,amount*.186),0.,1.);
    float wave=sin(1223.*p.x+648.*p.y+738.*p.z);
    vec3 spin=vec3(cos(a),sin(a),r-.5);
    vec3 v=furFrame(comb,facial)+(.174+.21*r)*spin+.107*wave;
    vec3 t=normalize(v-n*dot(v,n)+spin*.0012);
    tilt*=.694+.67*r;
    size*=spread*edge*(.439+.844*r+.143*wave);
    width*=edge*spread*(.76+.518*r);
    float k=position.y;
    vec3 eye=normalize(cameraPosition-centre);
    vec3 side=cross(n,t);
    float curl=.157*(r-.56)+.041*wave;
    fibre=normalize(t+n*(tilt*(1.71-1.473*k))+2.*curl*k*side);
    vec3 widthDir=normalize(cross(eye,fibre)+.0001*side);
    vec3 q=centre+size*k*(t+n*tilt*(1.71-.7365*k)+curl*k*side);
    q+=widthDir*position.x*(1.-.94*k)*width;
    q-=n*(.00003+.00034*(1.-k));
    progress=k;
    towardEye=cameraPosition-q;
    baseNormal=normalize(n+spin*.141);
    gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
}
`,Nt=`uniform sampler2D grain;
flat varying vec3 rest;
flat varying vec4 irradiation;
flat varying vec4 strand;
centroid varying vec3 fibre,towardEye,baseNormal;
centroid varying float progress;
void main(){
    vec3 N=normalize(baseNormal),T=normalize(fibre),V=normalize(towardEye);
    vec3 tint=tabby(rest,strand.z,strand.xy,grain);
    vec3 ambient=irradiation.rgb*irradiation.rgb*vec3(1.137,1.319,1.678);
    float diffuse=max(0.,dot(N,sun));
    float side=sqrt(max(0.,1.-sq(dot(T,sun))));
    vec3 direct=daylight*irradiation.a*(.793*diffuse+.207*side);
    float facing=sat(dot(V,N));
    float tip=smoothstep(.13,.95,progress);
    float edge=1.-facing;
    float rim=pow(edge,2.93)*(.34+.659*tip);
    float coin=strand.w;
    vec3 shaft=(.774+coin*.601)*(.631+.557*tip)*tint;
    vec3 bounce=vec3(.024,.023,.021);
    if(strand.z==31.){
        vec3 h=muzzle(onCushion(rest));
        bounce+=vec3(.037,.033,.027)*smoothstep(.012,.068,h.z);
    }
    vec3 light=shaft*(ambient+direct+bounce);
    // Sheen along the strand, with separate broad window and sun lobes.
    vec3 window=normalize(vec3(-.721,.534,.083));
    vec3 H=normalize(window+V);
    float gloss=pow(max(0.,1.-sq(dot(H,T)+.066)),19.);
    float white=pow(max(0.,1.-sq(dot(normalize(sun+V),T)-.021)),37.);
    float hair=.49+.512*tip;
    light+=hair*(gloss*.046+.26*white*irradiation.a)*(.26+.74*sat(dot(window,N)))*vec3(.881,.81,.747);
    light+=tint*vec3(1.,.812,.591)*(.071+.188*tip+.316*irradiation.a)*rim;
    light+=vec3(.0047,.0081,.0137);
    gl_FragColor=vec4(daylightAir(light,-V,length(towardEye),sun),1.);
}
`;function Tt(t,r,n){const e=new Qe,{root:a,direction:i,incident:s,pattern:f}=r,l=a.length/3;e.setAttribute("position",new ne([-1,0,0,1,0,0,-1,.49,0,1,.49,0,-1,1,0,1,1,0],3)),e.setIndex([0,1,2,2,1,3,2,3,4,4,3,5]),e.setAttribute("root",new se(a,3)),e.setAttribute("direction",new se(i,4)),e.setAttribute("coatLight",new se(s,4,!0)),e.setAttribute("pattern",new se(f,4,!0));const m=e.boundingSphere=new oe(new z(-.983,.569,-3.194),.248),c={value:1},p={value:l},u=new E(e,new B({uniforms:{...n,spread:c,amount:p},side:le,vertexShader:`#define RESTING_POSE 1
`+qe+Rt,fragmentShader:re+de+qe+Nt}));u.name="Tabby / undercoat and guard hairs",u.renderOrder=1,t.add(u);const x=new z;return w=>{const b=-x.copy(m.center).applyMatrix4(w.camera.matrixWorldInverse).z,D=.43*w.camera.projectionMatrix.elements[5]*w.height*.5/Math.max(.04,b),S=y(51,201,D);c.value=S*(1-y(.602,.81,w.u)),p.value=l*(.065+.935*y(85,578,D)),e.instanceCount=Math.ceil(p.value),u.visible=b>0&&c.value>.003}}async function ke(t,r,n="home"){return Ie(await Te(t.asset(n+"/"+r+".wnz"),n==="home"?"interior":"patches"))}async function Ft(t){const{room:r,groom:n}=await Te(t.asset("home/room.wnz"),"apartment",t.quality);return{room:Ie(r),groom:n}}function Ie({pos:t,normal:r,normalSize:n,uv:e,styles:a,light:i,index:s,minimum:f,extent:l,ranges:m}){const c=new ce;c.setAttribute("position",new Q(t,3)),c.setAttribute("normal",new Q(r,n,!0)),c.setAttribute("uv",new Q(e,2)),c.setAttribute("style",new Q(a,4,!1)),c.setAttribute("baked",new Q(i,4)),c.setIndex(new Q(s,1)),m.length>1&&(c.userData.approach=m,c.setDrawRange(0,m[0].count));const p=new z().fromArray(l);return c.boundingSphere=new oe(new z().fromArray(f).addScaledVector(p,.5),.5*p.length()+.075),c}function It(t){const r=document.createElement("canvas");r.width=r.height=768;const n=r.getContext("2d");return n.drawImage(t.image,0,0,768,768),n.globalCompositeOperation="multiply",n.fillStyle="#f00",n.fillRect(0,0,768,768),n.globalCompositeOperation="lighter",n.translate(48,230.4),n.scale(9.6,9.6),n.fillStyle="#0f0",n.fill(new Path2D(Je),"evenodd"),t.dispose(),new et(r)}async function Dt(t){const r=["grain","oak","indirect","visibility","outside","interior","cuticle","lamina","stomata","prints","keys","pigment","relief","camera","leather","caustic","breakfast"],n={};return await Promise.all(r.map(async e=>{const a=t.quality<=1&&e!=="indirect"&&e!=="visibility"?t.quality===0?1280:2048:1/0,i=await at(t.asset((e==="keys"?"observer/":"home/")+e+".webp"),!1,a),s=e==="grain"?It(i):i;s.name="Home / "+e,s.flipY=!1,(e==="oak"||e==="grain")&&(s.wrapT=s.wrapS=ze),(e==="outside"||e==="interior"||e==="breakfast")&&(s.wrapS=ze),s.anisotropy=Math.min(t.quality<2?2:4,t.renderer.capabilities.getMaxAnisotropy()),n[e]=s})),n}const Bt=async t=>{const r=new Me;r.name="Last light / pattern room";const[{room:n,groom:e},a,i,s,f]=await Promise.all([Ft(t),ke(t,"botany"),Dt(t),lt(t),ke(t,"rangefinder")]),l={value:0},m=ct(t,r,s,l),c=new z(...$),p=new z(-.191,.858,-3.866),u=new z(.108,.789,-4.237),x=new z(-.983,.569,-3.194),w=new z(.168,.785,-3.745),b=new z(0,1,0),D=o=>o<.75?0:o<1.63?1:2,S=o=>{const q=v.sum("fabric",g=>{const k=g.age;return k<0||k>3.47||D(g.point.x)!==o?0:y(0,.117,k)*y(3.47,.23,k)*Math.sin(k*5.83)*Math.exp(-k*.77)});return 1.32*Math.tanh(q/1.32)},v=Le(o=>{if(o.u<.46){const g=o.plane(new z(1.187,1.34,-6.359),new z(-.1445,0,.9895));if(g&&g.x>-.085&&g.x<2.457&&g.y>.938&&g.y<1.864&&(o.depth===void 0||o.point.z<-5.48))return o.point.copy(g),"fabric"}if(o.u<.805&&o.near(x,.214))return"cat";if(o.u<.815&&o.near(u,.119))return"shutter";if(o.u<.906&&o.near(p,.109))return"kettle";if(o.u<.75){const g=o.plane(w,b)?.sub(w).applyAxisAngle(b,.235);if(g&&Math.abs(g.x)<.181&&Math.abs(g.z)<.13)return"sketch"}if(o.u>.923&&o.near(c,.00403))return"dew";const q=o.point;if(o.u>=.731||q.distanceTo(c)<.474)return"leaf";if(o.u<.48&&q.y>1.57)return"sunlight"}),P=v.pulses(["sunlight"],3.473,(o,q)=>{const{x:g,y:k,z:T}=q.point;o.set(g,k,T,v.envelope(q,.486,1.36,3.473))}),h={sway:{value:new z},sketchAge:{value:-1},shutter:{value:0},wakeCat:{value:new K(-1,0)},lightCount:P.count,lightSpots:P.waves,flashOrigin:{value:u},leafEye:{value:new z},time:l,...m.uniforms,phase:{value:0},progress:{value:0},breeze:{value:new z},tarsi:{value:new z},...Object.fromEntries(Object.entries(i).map(([o,q])=>[o,{value:q}]))},C=new B({...nt,uniforms:h}),d=new E(n,C);d.name="Handmade furniture, gallery and atelier";const R=kt(a,h);r.add(d,R);const N=new E(f,new B({vertexShader:C.vertexShader,fragmentShader:re+de+dt,side:le,uniforms:{...h,interior:{value:i.breakfast}}}));N.name="Rangefinder / glass, metal and leather",r.add(N);const U=Tt(r,e,h),j=st(t,r,d,f);Object.assign(C.uniforms,j.uniforms);const L=Mt(r,a,h.tarsi.value),A=At(r,i),O=gt(r,i,m.uniforms),J=rt(r,O.transmission),me=[n,f,a],ve=w.clone().add(new z(.079,0,.042).applyAxisAngle(b,-.235)),I={fabric:new z(1.223,1.465,-6.35),cat:x,shutter:u,kettle:p,sketch:ve,dew:c};return{scene:r,shot:wt,anchors:I,tap:v.tap,transmission:O.transmission,dispose(){m.dispose(),j.dispose()},preflight(o){o.position.set(0,1.53,5),o.lookAt(0,1.45,-4),o.updateMatrixWorld()},update(o){const q=.5*o.height*o.camera.projectionMatrix.elements[5]/Math.max(.01,o.camera.position.z+4.08),g=o.live?q<28?2:q<96?1:0:0;for(const M of me){const{start:X,count:Z}=M.userData.approach[g];M.setDrawRange(X,Z)}v.time(o);const k=v.power("kettle",.257,1.032,2.91),T=v.power("shutter",.094,.18,.497),G=v.power("cat",.13,.76,2.221),W=v.sum("leaf",({age:M})=>y(0,.139,M)*y(2.73,.374,M)*Math.cos(M*7.197)),H=v.power("dew",.11,.22,2.783);P.update();const _=v.get("sketch"),ee=v.phase("sketch",3.1);h.sketchAge.value=_.kind?Math.max(Math.min(2.69,ee+.31*v.sum("sketch",M=>M.age>ee-.001?0:y(0,.41,M.age))),_.age):-1,h.sway.value.set(S(0),S(1),S(2)),h.shutter.value=T,h.wakeCat.value.set(v.phase("cat",2.221),G),h.leafEye.value.copy(o.camera.position).sub(c),h.time.value=o.time,m.update(o),h.progress.value=o.u,h.phase.value=(o.loop%3+3)%3*.5,h.breeze.value.fromArray(Fe(o.time));const te=y(1.456,1.101,o.u)*Math.max(-1.65,Math.min(1.65,W));h.breeze.value.x+=te*.0038,h.breeze.value.y-=te*.0041,h.breeze.value.z+=te*.00148,j.update(o),U(o),L(o,h.breeze.value),A(o,h.breeze.value,v.phase("dew",2.783),H*y(1.91,1.675,o.u)),O.update(o,k),J(o)}}};export{Bt as makeHome};
