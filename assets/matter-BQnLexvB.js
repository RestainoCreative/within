import{_ as ee}from"./index-BPYpZsyI.js";import{r as te}from"./Discovery-CBiMkXV2.js";import{$ as ne,W as ae,Y as ie,Z as oe,V as P,a1 as se,X as J,a as x,af as re,a2 as le,D as L,M as V,J as ce,aj as fe,a8 as pe,a9 as _,P as de,s as O,B as j,a3 as I,A as u,K,a0 as me}from"./worlds-BB8JB546.js";import{b as W,r as he}from"./Atlas-t8wJR2cw.js";import"./Binary-CJeZ7UXi.js";import"./transfer-GwCC2Sys.js";import"./geometry-C7WEjjrc.js";import"./Images-CqdEYnQ4.js";const Y=`uniform int pulseCount;
uniform vec4 pulseOrigins[6];
uniform float pulseStrength[6];
uniform float t,progress,turn,facet;
attribute vec2 patina;
#ifdef USE_INSTANCING
attribute vec4 tint;
#endif
varying vec3 wp,wn;
varying vec2 fibre,weighted;
varying float shift;
varying vec3 rest;
void main(){
  vec3 p=position,n=normal;
  float seed=patina.y*3.61;
  #ifdef USE_INSTANCING
    mat3 ins=mat3(instanceMatrix);
    vec3 scale=vec3(length(ins[0]),length(ins[1]),length(ins[2]));
    if(facet>5.5){
      float a=3.14159265*tint.x,cs=cos(a),sn=sin(a);
      mat3 tilt=mat3(1.,0.,0.,0.,cs,sn,0.,-sn,cs);
      mat3 rot=mat3(ins[0]/scale.x,ins[1]/scale.y,ins[2]/scale.z)*tilt;
      p=rot*(p*scale)+instanceMatrix[3].xyz;
      n=normalize(rot*(n/scale));
      seed=tint.y*189.;
    }else{
      p=(instanceMatrix*vec4(position,1.)).xyz;
      n=normalize(ins*(n/(scale*scale)));
      seed=tint.x*43.;
    }
  #endif
  rest=p;
  shift=seed;
  fibre=uv;
  weighted=patina;
  float field=sin(dot(p,vec3(.33,.41,.22))+.57*t+turn*.62);
  float beat=sin(p.y*.57+t*1.29+field);
  if(facet<5.){ // Double strand, always in spatial registration.
    p.xy+=vec2(sin(p.y*.181+t*.48),cos(p.y*.13+t*.29+1.338))*.281;
    p.xz*=1.+.008*beat+.0038*sin(p.y*1.14+t*3.);
    if(pulseCount>0){
      // Two counter-propagating torsion waves. Rotate the ladder, both
      // strands and the material normals together about the curved axis.
      float twist=0.;
      for(int i=0;i<6;i++){
        if(i>=pulseCount)break;
        vec4 tap=pulseOrigins[i];
        float d=abs(p.y-tap.y)-30.*tap.w;
        twist+=.805*pulseStrength[i]*exp(-.0048*d*d)*cos(.135*d);
      }
      twist=clamp(twist,-1.26,1.26);
      mat2 wave=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
      vec2 axis=vec2(.29*p.y+.63*sin(.31*p.y),.52*sin(.38*p.y));
      p.xz=axis+wave*(p.xz-axis);
      n.xz=wave*n.xz;
    }
    p*=.003+.997*smoothstep(-.58,-.33,progress);
  }else{
    p.y+=.113*field;
    p.z+=.135*beat;
    p.x+=.06*(field+beat);
    n+=.017*vec3(beat,field,sin(beat+field));
    float pull=smoothstep(.62,1.185,progress);
    vec3 q=p+vec3(0.,0.,82.);
    float jiggle=sin(dot(q,vec3(.33,.12,.196))+.49*t);
    p+=pull*q*(.43+.25*jiggle);
    p.y+=pull*7.26*jiggle;
  }
  wp=p;
  wn=normalize(n);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,ge=`uniform float t,facet,progress,turn;
uniform sampler2D incident;
uniform vec2 resolution;
uniform mat4 projectionMatrix;
varying vec3 rest;
varying vec3 wp,wn;
varying vec2 fibre,weighted;
varying float shift;
const vec3 black=vec3(.0007,.0018,.007);
const vec3 gold=vec3(1.,.426,.094),sun=vec3(1.0,.737,.458);
const vec3 pearl=vec3(.716,.897,1.);
const vec3 aqua=vec3(.077,.596,.737);
const vec3 cobalt=vec3(.052,.156,.485);
const vec3 shell=vec3(.312,.079,.052);
const vec3 mauve=vec3(.138,.068,.162);
float sat(float x){return clamp(x,0.,1.);}
float pow4(float b){b*=b;return b*b;}
float pow8(float b){b=pow4(b);return b*b;}
/*Distant material*/
vec3 lightBox(vec3 r,vec3 p) {
  float overhead=smoothstep(.075,.85,r.y);
  vec3 base=mix(black,vec3(.028,.093,.164),overhead);
  float stripe=smoothstep(.24,.94,abs(sin(r.x*7.+r.z*4.+.046*p.z+.059*p.y)));
  float arch=pow4(sat(.5+.5*cos(r.x*8.+r.z*6.+p.z*.113)));
  float surface=smoothstep(.23,.41,abs(r.y));
  base+=aqua*(.072+.135*stripe)*arch;
  base+=sun*(.053+.2*stripe)*pow4(1.-abs(r.x*.64-r.y*.36));
  vec3 source=normalize(vec3(-.47,.63,-.38));
  float light=pow8(max(dot(source,r),0.));
  base+=sun*(light*light)*4.2;
  float cool=pow8(max(dot(r,normalize(vec3(.46,.31,.58))),0.));
  base+=pearl*cool*cool*2.3;
  base+=vec3(1.,.86,.623)*pow4(1.-abs(r.z*.54+r.y*.39-.062))*surface*stripe*.63;
  return base;
}
float gyroid(vec3 p){
  return dot(cos(p),sin(p.yzx));
}
vec3 lighting(vec3 N,vec3 V,vec3 light,vec3 tint,float power){
  vec3 d=light-wp;
  vec3 L=normalize(d);
  float r=sat(dot(reflect(-V,N),L));
  float forward=sat(dot(-V,L));
  float fres=sat(dot(N,L));
  float back=sat(-dot(N,L));
  return tint*power*(.098*fres+.21*back+.083*pow4(forward)+pow8(r)*(.36+.88*pow8(r)))/(1.+dot(d,d)*.008);
}
uniform int pulseCount;
uniform vec4 pulseOrigins[6];
uniform float pulseStrength[6];
void main(){
  vec3 view=cameraPosition-wp;
  float dist=length(view);
  vec3 V=view/dist;
  vec3 N=normalize(wn);
  if(dot(N,V)<0.)N=-N;
  vec3 hex=rest*vec3(.661,.924,.48);
  float g=gyroid(hex+turn);
  float shade=gyroid(3.1*hex+.15*g);
  float diff=gyroid(8.7*hex+.23*shade);
  vec3 n=normalize(N+vec3(g*.038,.018*shade,.011*diff));
  float eye=sat(dot(V,n));
  float edge=pow4(1.-eye);
  vec3 R=reflect(-V,n);
  vec3 B=refract(-V,n,.698);
  vec3 colorReflect=lightBox(R,wp);
  vec3 colorTransmit=lightBox(B,wp);
  float spectral=sat(.5+.5*cos(11.*eye+4.21*g+t*.66+turn));
  float film=sat(.5+.5*sin(shade*3.+eye*5.+t*.21));
  vec3 tint=mix(aqua,mauve,spectral);
  vec3 halo=mix(pearl,sun,film);
  float distanceToCore=length(wp+vec3(0.,0.,82.));
  float wave=cos(.72*wp.z+.22*wp.y+2.61*t+g*.16);
  float pulse=pow8(.5+.5*wave);
  vec3 illumination=lighting(n,V,vec3(-10.,8.,-11.),sun,3.4)
             +lighting(n,V,vec3(8.,-7.,3.),aqua,2.1)+lighting(n,V,vec3(0.,3.,16.),pearl,.46);
  vec3 c=black;
  float opacity=1.;
  if(facet<5.){
    float time=-t*.24+turn;
    float band=fibre.y*42.+.43*fibre.x+time;
    float lines=.43+.57*cos(6.28*band);
    float rib=pow8(.5+.5*cos(fibre.x*6.28*21.+.13*g+time*.021));
    float noise=sin(560.*fibre.y+1.4*shade);
    float blaze=pow8(.5+.5*sin(fibre.y*44.-time*6.+shift));
    vec3 b=mix(shell,tint,.63+.35*noise);
    if(facet<-.5){
      float tether=sin(4.812*rest.y+.821*rest.x+.617*rest.z-3.91*t+turn);
      float gleam=.5+.5*tether;
      float glimmer=pow8(gleam)*pow4(gleam);
      float under=sat(dot(n,normalize(vec3(.582,-.573,.407))));
      float strength=.053+.327*under+.63*edge+.181*film;
      vec3 coolMetal=mix(vec3(.011,.055,.127),vec3(.055,.392,.582),weighted.x);
      vec3 hotMetal=mix(vec3(.371,.073,.008),vec3(.908,.431,.102),weighted.x);
      float temperature=.5+.5*sin(3.79*rest.x+.373*rest.z+1.5*weighted.y+.91*turn);
      vec3 material=mix(coolMetal,hotMetal,smoothstep(.19,.79,temperature));
      vec3 pulseColor=mix(vec3(.186,.707,.95),vec3(1.,.582,.184),temperature);
      if(facet< -1.5){
        c=material*(.243+.76*edge+.61*glimmer)+illumination*.36;
        c+=.22*colorReflect+mix(sun,pulseColor,.71)*(.123+1.41*glimmer+.25*blaze);
        c+=pearl*edge*.22;
      }else{
        float channel=1.-smoothstep(.022,.136+fwidth(fibre.y),min(fibre.y,1.-fibre.y));
        // Average fine striations as the projected facets become subpixel.
        float narrow=1.-smoothstep(.17,.72,12.*fwidth(fibre.x));
        float seams=mix(.19638,pow8(.5+.5*cos(75.39822*fibre.x)),narrow);
        float face=smoothstep(.16,.42,fibre.y)*(1.-smoothstep(.64,.86,fibre.y));
        c=material*strength*(.071+.551*face);
        c+=material*(illumination*.165+colorReflect*(.52+.633*edge));
        c+=mix(material,halo,.29)*(.049*seams+.227*channel+.025*face);
        c+=pulseColor*(1.32*glimmer*seams+.239*glimmer*face);
        c+=.063*pearl*edge+.395*material*glimmer;
      }
    }else if(facet<.5){
      c=b*(.061+.16*lines+.14*edge+.016*noise);
      c+=colorReflect*(.12+.34*edge+.19*weighted.y)+colorTransmit*(.05+.069*film);
      c+=sun*(.041*pow8(lines)+.16*edge+.27*blaze*pow8(lines));
      c+=(.13+.33*weighted.x)*illumination+.099*b*blaze;
      c+=halo*edge*.29+pearl*(.021+.053*film)*rib;
      // The near face resolves into a fine, interlaced optical film.
      vec2 u=vec2(fibre.x*39.,fibre.y*539.);
      float hair=sin(6.2831853*u.x+2.71*g);
      float stepWidth=fwidth(u.y);
      float reveal=1.-smoothstep(.175,.64,max(fwidth(u.x),stepWidth));
      float glint=pow8(.5+.5*cos(6.283185*u.y+.87*hair+.115*shade));
      float chroma=.5+.5*cos(4.31*eye+1.67*g+.48*shade+.24*diff);
      vec3 diffract=mix(vec3(.13,.449,.672),vec3(.936,.589,.288),chroma);
      diffract+=vec3(.061,.035,.081)*cos(vec3(.094,2.32,4.24)+5.2*chroma);
      float bond=pow8(sat(.49+.51*cos(78.*fibre.y-59.*fibre.x+shift)));
      c*=1.-.225*reveal*(.86+.24*hair);
      c+=reveal*(.015+.047*glint+.094*glint*hair*hair)*mix(halo,diffract,.63);
      c+=reveal*(.044+.106*blaze)*bond*diffract;
      if(progress>-.229){
        // View the small folded plates below the surface through a
        // dispersive thickness. Edge reflection replaces transmission.
        vec2 uv=gl_FragCoord.xy/resolution;
        vec2 scale=vec2(resolution.y/resolution.x,1.);
        vec2 drift=(viewMatrix*vec4(B+V,0.)).xy*scale;
        vec2 sampleAt=uv+drift*.034/max(2.4,dist);
        vec2 spread=drift*.0014;
        vec3 inside;
        inside.r=textureLod(incident,sampleAt-spread,0.).r;
        inside.g=textureLod(incident,sampleAt,0.).g;
        inside.b=textureLod(incident,sampleAt+spread,0.).b;
        float aperture=smoothstep(-.229,.025,progress)*smoothstep(.09,.563,eye);
        float clear=smoothstep(.26,.94,abs(sin(6.283185*fibre.x)));
        vec3 glass=inside*mix(pearl,sun,.12+.29*chroma)*.806;
        glass+=.041*diffract*glint+.055*colorReflect+.004*halo+.172*pearl*edge;
        c=mix(c,glass,aperture*(.69+.26*clear));
      }
    }else if(facet<1.5){
      c=gold*.226+colorReflect*(gold+.04)*1.15+sun*(.127+edge*.77+.77*blaze)+illumination*1.08;
    }else if(facet<2.5){
      c=pearl*(.196+.58*edge+2.32*blaze)+sun*.212+illumination*.41;
    }else if(facet<3.5){
      c=gold*(.12+.72*pow8(lines))+.44*pearl*edge+.13*illumination;
    }else if(facet<4.25){
      c=pearl*(.24+colorReflect*2.3+edge)+gold*pow8(.5+.5*cos(shift+t*1.44))*2.1;
    }else{
      float pulse=pow8(.5+.5*cos(18.84956*fibre.y+shift*3.9-3.28*t));
      vec3 pigment=mix(mauve,aqua,.42+.37*cos(shift+t*.29));
      c=(.18+.53*edge)*pigment+.58*colorReflect*(.51+.48*edge);
      c+=mix(sun,pearl,spectral)*(.078+.68*pulse)*(.21+.84*weighted.x);
      c+=halo*(.106+.35*blaze)*weighted.x+illumination*.245;
    }
    float near=exp(-.005*max(dist-19.,0.));
    c*=near*smoothstep(-.541,-.357,progress);
    float inner=smoothstep(.244,.457,progress);
    c*=1.-.87*inner;
  }else{
    float ao=.078+.92*weighted.x*weighted.x;
    float thickness=weighted.y;
    float radiance=sat(1.-distanceToCore*.013);
    float crest=pow8(1.-abs(g)*.495);
    float centre=1.-sat(abs(g)*7.);
    float flint=pow4(sat(.5+.5*shade));
    float b=sin(g*6.2+3.4*shade);
    vec3 spectrum=mix(mauve,cobalt,film)*.28+.28*mix(sun,aqua,spectral);
    float sepia=pow4(sat((-wp.x+wp.y*.37)*.15+.34));
    vec3 glaze=mix(spectrum,sun,sepia);
    float sheen=.45+.5*eye;
    float trans=(1.-.87*thickness);
    c=.093*spectrum*ao;
    c+=glaze*(.072+.084*shade+.042*b+edge*.24)*trans;
    c+=spectrum*.168*edge+halo*(.089*pow4(edge)+.086*crest)*ao;
    c+=aqua*(.023+.156*flint)*trans;
    c+=colorReflect*(.116+edge*.86+.034*g)*ao;
    c+=colorTransmit*aqua*trans*ao*.31;
    c+=gold*((.21+.86*pulse)*crest*flint+.45*centre*pulse);
    vec3 lit=lighting(n,V,vec3(3.,4.,-28.),vec3(.172,.627,1.),2.3)
             +lighting(n,V,vec3(-3.,-2.,-48.),vec3(1.,.6,.281),2.96)
             +lighting(n,V,vec3(.5,.5,-82.),vec3(.31,.65,1.),3.62);
    illumination+=lit;
    c+=illumination*(.52*ao+.29*trans);
    c=mix(c,c*gold*1.79,sepia*.29);
    // Concentric growth steps in the crystal. Their direction bends with the
    // surface and several neighbouring contours catch the same moving light.
    // The transverse diameter of a pixel ray, projected onto the
    // tangent plane. Bounded at grazing angles and under contraction.
    float footprint=2./(gl_FragCoord.w*resolution.y*projectionMatrix[1][1]);
    float pixelSpan=footprint*sqrt(.56+.44/max(.028,eye*eye));
    float stitch=gyroid(wp*.23+vec3(.18*g,.33*shade,.02*diff))+.33*gyroid(wp*.64);
    float gc=stitch+.108*shade+.024*diff;
    float ramp=abs(fract(gc*4.2+.045*t)-.5);
    float vein=1.-smoothstep(.021,.048+pixelSpan*4.1,ramp);
    float mainVein=pow8(1.-sat(abs(gc)*.91));
    float shine=sat(cos(.77*wp.z+wp.x*.84+gc-.9*t)*.52+.48);
    float tracer=pow8(shine);
    vec3 metallic=mix(sun,aqua,.5+.45*sin(gc*2.47+.42*shade+film));
    c*=.47+.29*ao+.15*g-.12*thickness;
    c+=metallic*(vein*(.018+.158*tracer+.26*mainVein)+.129*mainVein+.147*edge*film*film);
    c+=sun*((.19+.33*tracer)*pow8(mainVein)+.27*flint*crest*edge);
    vec3 scatter=mix(vec3(.019,.071,.115),vec3(.032,.046,.094),radiance);
    float shaft=sat(dot(-V,normalize(vec3(-.42,.64,-.77))));
    scatter+=vec3(1.,.681,.536)*(.054+.39*pow8(shaft))*sat(-V.y+.57);
    float fog=exp(-.026*max(0.,dist-6.));
    // Light within the translucent solid samples channels a short distance
    // behind the face. Their relative motion comes from refraction.
    if(facet<5.5) {
      vec3 under=hex+(B*.77+.087*n)*(.318+thickness*.36);
      float filigree=gyroid(under*3.67+.34*g);
      float lace=gyroid(under*11.01+vec3(.13*g,.22*shade,.11*filigree));
      float cover=pixelSpan/(1.+.44*smoothstep(.62,1.185,progress));
      float thin=3.86*cover;
      float ridge=(1.-smoothstep(.032,.13+thin,abs(filigree-.18)))*(1.-smoothstep(.14,.8,thin));
      float pearls=pow8(sat(.5+.49*cos(lace*4.+pulse+t*.17)));
      float hairline=pow8(sat(.5+.5*cos(lace*6.+g*1.3)));
      float bands=pow8(sat(.5+.5*cos(14.*filigree+g-t*.26)));
      float flicker=pow8(sat(.5+.5*sin(3.1*filigree+1.94*shade+t*1.2)));
      float bright=sat(dot(n,normalize(vec3(-.37,.581,.61))));
      vec3 inclusions=mix(vec3(.151,.48,.567),sun,.42+.42*sin(.63*g+.52*filigree));
      float opt=sat((.23+.74*ao)*(.62+.76*bright-.31*thickness));
      float clear=1.-smoothstep(.41,1.4,11.71*cover);
      vec3 warmRay=vec3(-3.8,6.1,-28.6)-rest;
      vec3 coldRay=vec3(3.42,-5.1,-53.713)-rest;
      float warmMass=fibre.x*fibre.x*1.65/(1.+.026*dot(warmRay,warmRay));
      float coldMass=fibre.y*fibre.y*1.78/(1.+.019*dot(coldRay,coldRay));
      float strata=.52+.48*sat(dot(n,normalize(warmRay))*.7+.46);
      float pearlLayer=.33+.26*sat(1.-abs(gyroid(B*.49+hex*.46)));
      vec3 biLight=vec3(1.,.427,.096)*warmMass*strata+vec3(.038,.42,.681)*coldMass*(1.17-.7*strata);
      c*=.358+.343*ao+.049*lace+.147*max(fibre.x,fibre.y);
      c+=biLight*(.12+.76*pearlLayer+.23*filigree+.24*edge);
      c+=.35*biLight*(pow8(sat(dot(R,normalize(warmRay))))+pow8(sat(dot(R,normalize(coldRay)))));
      c+=vec3(.054,.141,.19)*edge*(.4+fibre.x*.6);
      c+=inclusions*ridge*(.051+.288*pearls+.178*bands)*opt;
      c+=inclusions*(.037+.059*flicker)*hairline*clear*opt;
      c+=sun*(.114+.33*flicker)*ridge*pearls*clear*opt;
      c+=colorReflect*edge*.102+mix(aqua,sun,sepia)*pow8(abs(dot(B,n)))*.011;
      // Contact and transmitted light from the two native rib families.
      // These coordinates precede the shared displacement in coil.vert.
      vec3 p=rest;
      vec2 planes=vec2(p.z+.19*p.x-.26*p.y+1.83*sin(.193*p.x+.221*p.y)+.46*cos(.32*p.z)+1.322,
                      .82*p.x+.62*p.y+.17*p.z+1.27*sin(.211*p.z+.32*p.y)+.52);
      vec2 pitch=vec2(5.92,6.12);
      vec2 w=abs(fract(planes/pitch+.5)-.5)*pitch;
      vec2 width=vec2(.481,.266)+.48*vec2(1.71,1.38)*cover;
      vec2 contact=1.-smoothstep(vec2(.032),width,w);
      vec2 lane=vec2(4.7*sin((p.z+2.)*.098)-1.3*cos(p.z*.19)+.7,3.6*sin(p.z*.13+1.34)-.4);
      float radius=length(p.xy-lane*smoothstep(-78.,-55.,p.z));
      float range=(1.-smoothstep(10.5,16.,radius))*smoothstep(-84.,-62.,p.z)*(1.-smoothstep(-3.8,-1.51,p.z))*smoothstep(3.61,4.81,radius);
      c*=1.-.52*range*max(contact.x,contact.y);
      c+=range*mix(sun,aqua,.59)*(.012+.05*pulse)*pow4(contact.x+contact.y*.26);
    }else if(facet<6.5) {
      // An actual render of the chamber sits behind each prism. Expose
      // its different wavelengths through the sloping growth planes.
      float ice=sat(.46+.48*sin(shift));
      vec3 oxide=mix(vec3(.63,.877,1.),vec3(1.,.769,.467),ice*ice);
      float line=fibre.y+.044*sin(shift+fibre.x*.7);
      float terrace=pow8(.5+.5*cos(line*86.+shift));
      float streak=sat(.5+.5*cos(62.*fibre.x+line*3.3+.45*sin(shift)+.4*sin(fibre.x*235.)));
      float incl=pow8(.5+.5*cos(line*34.+shift*.35));
      vec2 filmUV=gl_FragCoord.xy/resolution;
      vec3 tangent=(viewMatrix*vec4(B+V,0.)).xyz;
      vec2 guide=tangent.xy*vec2(resolution.y/resolution.x,1.)/max(.62,dist*.64);
      guide*=.34+.32*sin(shift+weighted.x);
      vec3 seen;
      seen.r=textureLod(incident,filmUV+.951*guide,.0).r;
      seen.g=textureLod(incident,filmUV+guide,.0).g;
      seen.b=textureLod(incident,filmUV+1.048*guide,.0).b;
      float polished=.027+.086*terrace+.064*streak;
      vec3 edgeNormal=normalize(n+vec3(streak,terrace,-streak)*polished*.31);
      vec3 spark=lightBox(reflect(-V,edgeNormal),wp)*(.076+.96*edge);
      float prism=sat((fibre.y-.16)*1.43);
      float crack=1.-smoothstep(.007,.021+fwidth(fibre.x),min(fibre.x,1.-fibre.x));
      float facetGlow=pow8(sat(dot(edgeNormal,normalize(vec3(-.61,.48,.632)))));
      c=oxide*(seen*(.57+.33*prism)+spark+illumination*.167);
      c+=sun*(.104*incl*.35+.21*crack+.06*terrace+.63*facetGlow*prism+.069*pulse);
      c+=pearl*edge*(.244+streak*.044)+oxide*pow8(.5+.5*sin(shift+1.43*t))*prism*edge*.53;
      c=mix(c,scatter,.76*(1.-fog));
    }else if(facet>7.5){
       float arc=fibre.y*256.;
       float longLine=step(.69,weighted.y);
       float rail=step(.3,weighted.y)*(1.-longLine);
       float current=arc*1.12-2.96*t+weighted.x*23.;
       float flare=pow8(.5+.5*cos(current*.541+1.27*weighted.y));
       float beat=pow8(.5+.5*sin(current*1.67+.35*sin(current)));
       float fringe=pow8(.5+.5*cos(6.283185*fibre.x*5.));
       float groove=pow4(.5+.5*cos(10.32*arc+weighted.x*9.6));
       vec3 metal=mix(vec3(.782,.376,.125),vec3(.256,.495,.605),longLine);
       metal=mix(metal,sun,.346*rail);
       c=metal*(.12+.23*edge+.31*illumination+.79*colorReflect)+halo*.029;
       c+=pearl*(.015+.18*fringe)*edge;
       c+=mix(sun,pearl,longLine)*(.083+.84*flare+.127*groove)*fringe;
       c+=mix(metal,pearl,.34)*beat*(.048+1.29*flare+.26*rail);
       c+=sun*(.365*groove+.204*beat)*edge;
       c+=halo*(.35*flare+.039)*(.32+.77*groove);
    }else{
       float flow=pow8(.5+.5*cos(12.566*fibre.y+6.28*weighted.x-t*2.61));
       float bead=pow8(.5+.5*cos(271.4*fibre.y+4.5*fibre.x));
       vec3 wireTint=mix(vec3(.102,.366,.496),vec3(1.,.476,.116),.5+.5*cos(6.28*weighted.x));
       c=colorReflect*wireTint*(.46+.38*flow)+sun*.074+wireTint*(.083+.55*flow);
       c+=pearl*(.11*bead+.64*bead*flow+.14*edge);
       c=mix(scatter,c,fog);
    }
    c=mix(scatter,c,fog);
    c+=.061*pow4(1.-eye)*aqua;
    if(facet<5.5)c*=.75;
    #ifdef CHAMBER
      // The outermost cells hand off to the longer, transmitted ray.
      // Account for the contracting field in rest coordinates so no
      // planar boundary can become visible as the chamber opens.
      float edgeOfMesh=max(abs(rest.x)/51.,max(abs(rest.y)/57.,-rest.z/116.));
      if(edgeOfMesh>.73){
        float depth=smoothstep(.73,.978,edgeOfMesh)*smoothstep(-.03,.156,progress);
        c=mix(c,remote(-V),depth);
      }
    #endif
    float exit=smoothstep(.715,1.17,progress);
    c*=1.-exit;
    float r=length(wp.xy*vec2(1.,.24));
    float enter=smoothstep(-.268,.159,progress);
    float swell=7.3+65.*enter;
    float cut=smoothstep(.039,.18,progress);
    opacity=mix(smoothstep(.54*swell,swell,swell*1.46-r)*enter,1.,cut);
    if(facet>5.5)opacity*=1.-smoothstep(.82,1.161,progress);
    #ifndef CHAMBER
      if(opacity<.001)discard;
    #endif
  }
  if(pulseCount>0){
    vec3 glints=vec3(0.);
    float energy=0.;
    for(int i=0;i<6;i++){
      if(i>=pulseCount)break;
      vec4 tap=pulseOrigins[i];
      if(facet<5.){
        float front=abs(rest.y-tap.y)-30.*tap.w;
        float band=exp(-.011*front*front)*pulseStrength[i];
        vec3 dye=mix(vec3(.282,.758,1.),vec3(1.,.621,.217),smoothstep(-3.,3.,rest.y-tap.y));
        glints+=band*(.354*dye+c*1.21);
        energy+=band;
      }else{
        float k=length(wp-tap.xyz)-11.46*tap.w;
        float band=pulseStrength[i]*exp(-.056*k*k);
        glints+=vec3(.17,.61,.86)*band*(.16+2.7*c);
        energy+=band;
      }
    }
    c+=glints/max(1.,energy/1.36);
  }
  gl_FragColor=vec4(max(c,vec3(0.)),opacity);
}
`,Z=`
// A more distant generation of the same periodic surface, seen only
// through the openings in the solid foreground. Integrate across a shell
// of the material so the opposite side is visible through its near wall.
vec3 remote(vec3 dir){
  vec3 offset=cameraPosition+vec3(0.,0.,49.);
  float b=dot(offset,dir);
  float start=sqrt(max(0.,76.*76.-dot(offset,offset)+b*b))-b;
  vec3 p=offset+dir*start;
  vec3 sky=vec3(.008,.024,.053);
  float amount=0.;
  vec3 emission=vec3(0.);
  #ifdef LOW
    const int steps=8;
  #else
    const int steps=17;
  #endif
  float travel=0.;
  for(int j=0;j<steps;j++){
    vec3 q=(p+dir*travel)*vec3(.146,.102,.138)+.06*vec3(sin(t*.23),cos(t*.31+turn),sin(t*.43));
    vec3 co=cos(q),si=sin(q);
    float density=dot(co,si.yzx)-.33;
    vec3 gradient=co*co.zxy-si*si.yzx;
    vec3 n=gradient*inversesqrt(.018+dot(gradient,gradient));
    float edge=1.-abs(dot(n,dir));
    float skin=1.-smoothstep(.047,.246,abs(density));
    float light=max(0.,dot(n,vec3(-.52,.823,-.222)));
    light*=light;
    float amber=.5+.5*sin(q.z*.747-q.x*.47+2.3);
    vec3 tint=mix(vec3(.052,.14,.24),vec3(.53,.237,.064),amber*amber);
    vec3 mineral=(.046+.5*light+.39*pow(edge,3.))*tint;
    float arc=1.-smoothstep(.018,.046,abs(dot(co,si.zxy)));
    mineral+=mix(vec3(.38,.61,.76),vec3(.81,.609,.36),amber)*(.065+.73*light)*arc;
    float alpha=skin*.49*smoothstep(.0,4.5,travel)*(1.-amount);
    emission+=mineral*alpha;
    amount+=alpha;
    travel+=.78+abs(density)*3.18;
  }
  float north=max(0.,dot(dir,normalize(vec3(-.62,.48,-.57))));
  vec3 distant=emission*.62+sky*(1.-.55*amount)+vec3(.256,.142,.048)*pow(north,6.)*(1.-.67*amount);
  return distant*(1.-.26*smoothstep(.49,.85,progress));
}

`,D=`uniform vec4 twist,fieldHits[6];
uniform vec2 dilation;
uniform int fieldCount;
uniform float flare;
uniform float t,progress,turn,height,density;
#ifdef RIBBONS
  attribute vec3 axis;
  attribute vec4 stroke;
  varying float gain;
  varying float edge,run;
#else
  attribute float charge;
#endif
#ifdef SHEETS
  attribute vec4 st;
  varying vec3 arc,lobe;
  varying float transmit;
#endif
varying vec3 tint;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 warp(vec3 p,float phase,float local,out float w){
  w=sin(p.y*.89+phase*.72)+.835*sin(p.z*.72+phase*1.14);
  // A rotating 4D section: carry a fourth coordinate through the twist and
  // project it into R3. The fourth component is coherent along a sheet.
  vec4 X=vec4(p,w+.23*sin(1.4*p.x+.65*phase));
  X.xw=rot(.15*phase+.33*local+.25*w)*X.xw;
  X.zw=rot(.17*sin(phase*.21)+.11*w)*X.zw;
  p=X.xyz*7.4/max(3.56,7.4+.61*X.w);
  p.yz=rot(.648+sin(.43*phase)*.19+local*.92)*p.yz;
  p.xz=rot(.39*phase+1.05*local)*p.xz;
  p.xy=rot(.64+phase*.063+.84*local)*p.xy;
  p+=.103*sin(2.17*p.zxy+phase)+.052*sin(1.71*p.yzx+phase*1.52);
  if(flare>.0001){
    float a=length(p)*.513;
    vec2 phaseShift=vec2(sin(a),cos(a));
    float rotation=.79*twist.x+.563*dot(phaseShift,twist.zw);
    p.xy=rot(clamp(rotation,-2.,2.))*p.xy;
    p.xz=rot(clamp(twist.y,-1.25,1.25))*p.xz;
    p*=1.+.167*clamp(dot(phaseShift.yx,dilation),-1.61,1.61);
  }
  return p;
}
vec4 refractField(vec3 p,float emerge,float leave,float local){
  p*=mix(.015,1.,emerge);
  p*=1.+leave*3.3;
  vec3 center=vec3(0.,0.,-82.);
  vec4 eye=viewMatrix*vec4(center+p,1.);
  float depth=max(-eye.z,.04);
  vec4 C=viewMatrix*vec4(center,1.);
  vec2 offset=eye.xy/(depth)-C.xy/max(.01,-C.z);
  float d2=dot(offset,offset);
  // Soft gravitational deflection around the caustic, with a finite core.
  eye.xy+=offset*(.0033*depth*emerge*clamp(.5+local,0.,1.)/(.022+d2));
  return eye;
}
void main(){
  vec3 p=position;
  float phase=t*.245+turn*.418;
  float local=progress-1.;
  float emerge=smoothstep(.51,1.047,progress);
  float leave=smoothstep(.48,.902,local);
  float w;
  float r0=length(p);
  p=warp(p,phase,local,w);
  #ifdef RIBBONS
    float charge=stroke.w;
  #endif
  float r=length(p);
  float cusp=cos(.97*p.x-p.z*.31+p.y*.63+phase*.82);
  float crest=pow(max(0.,sin(6.19*r0+3.1*w+.88*t)),8.);
  float fine=.34+.45*crest+.93*pow(.5+.5*cos(p.z*3.11+1.15*w+phase),3.);
  float wake=.56+.44*cos(2.43*p.x+1.61*p.y+p.z*.47+phase);
  float field=1.27*(.69+1.62*pow(charge*.686,3.))*fine;
  float gold=smoothstep(-.46,.88,.648*cusp+w*.35+.13*charge+.34*crest);
  tint=mix(vec3(.052,.34,.96),vec3(1.,.296,.064),gold);
  tint=mix(tint,vec3(.982,.962,.941),.113+.18*wake);
  tint*=field;
  vec4 eye=refractField(p,emerge,leave,local);
  float depth=max(-eye.z,.04);
  gl_Position=projectionMatrix*eye;
  #ifdef RIBBONS
    // A displaced neighbour follows the same 4D rotation and deflection.
    // Its projection supplies a tangent on the final image, in pixels.
    float old;
    vec3 next=warp(position+axis*.008,phase,local,old);
    vec4 ep=refractField(next,emerge,leave,local);
    vec2 d=ep.xy*eye.z-eye.xy*ep.z;
    vec2 normal=vec2(-d.y,d.x)/max(.0000003,length(d));
    vec2 screenRatio=vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.);
    float width=.81+clamp(height*.00192*projectionMatrix[1][1]/depth,.04,1.03);
    gl_Position.xy+=normal*screenRatio*sign(stroke.x)*(2.*width/height)*gl_Position.w;
    float span=stroke.y;
    float fades=smoothstep(.736,1.126,progress)*(1.-smoothstep(1.451,1.732,progress));
    float ends=smoothstep(0.,.19,min(span,1.-span));
    edge=sign(stroke.x);
    run=stroke.z*.957+stroke.w*16.47-1.26*t;
    float veil=fades*fades*ends*smoothstep(1.07,4.2,depth);
    float shade=pow(.5+.5*cos(4.23*w+.611*r+.926*phase),3.);
    gain=veil*abs(stroke.x)*(.08+.417*shade+.237*crest);
    tint=mix(vec3(.052,.39,.834),vec3(.96,.436,.114),gold);
    tint=mix(tint,vec3(.978,.891,.76),.13+.25*crest);
    tint*=.42+.69*fine+.36*wake;
  #elif defined(SHEETS)
    arc=st.xyz;
    lobe=p;
    float eclipse=1.-smoothstep(1.461,1.694,progress);
    float appear=smoothstep(.739,1.123,progress);
    float mask=smoothstep(.42,2.91,depth);
    tint=mix(vec3(.077,.364,.878),vec3(.921,.365,.11),gold);
    transmit=eclipse*eclipse*appear*mask*st.w*(.29+.46*fine+.34*crest+.28*wake);
  #else
  float width=.016*height*projectionMatrix[1][1]/depth;
  gl_PointSize=clamp(1.07+width*(.53+.45*wake+.38*charge),1.,min(9.,height*.012+1.));
  float distanceFade=smoothstep(.16,2.3,depth);
  float veil=smoothstep(.52,.94,progress)*(1.-leave);
  tint*=mix(.088,.037/(.92+.11*min(3.9,density)),smoothstep(.771,1.13,progress))*density*veil*veil*distanceFade*clamp(.38+.027*depth,.29,1.3)*(.31+.69*emerge);
  tint*=.49+.51*smoothstep(.2,3.4,r);
  tint*=min(1.,.15+height*.00112);
  tint*=.48+.52*smoothstep(.67,1.18,progress);
  #endif
  if(flare>.0001){
    float k=0.,rad=length(p)*1.12;
    for(int i=0;i<fieldCount;i++)k+=fieldHits[i].z*pow(.5+.5*cos(rad-5.9*fieldHits[i].w),3.);
    tint=tint*(vec3(.76,1.27,1.43)*flare+1.)*(1.+.95*min(1.57,k));
  }
}
`,H=`varying vec3 tint;
#ifdef RIBBONS
  varying float gain,edge,run;
#endif
#ifdef SHEETS
  varying vec3 arc,lobe;
  varying float transmit;
  uniform float t;
  float peak(float v){v*=v;v*=v;return v*v;}
#endif
void main(){
  #ifdef RIBBONS
    float medial=max(0.,1.-edge*edge);
    float flare=pow(.5+.5*cos(run*1.92+.39*sin(run)),7.);
    float arc=pow(.5+.5*sin(run*.73),3.);
    float streak=.53+.47*cos(13.2*run+.43*sin(run*3.04));
    float light=gain*medial*medial*(.079+.244*arc+.674*flare)*(.33+.67*streak);
    gl_FragColor=vec4(tint*light,1.);
  #elif defined(SHEETS)
    vec3 p=lobe;
    float depth=arc.y;
    float trim=smoothstep(0.,.064,min(depth,1.-depth));
    float azimuth=arc.x;
    float warp=sin(4.*azimuth+5.1*depth+.18*t)+.56*sin(9.*azimuth+.43*arc.z+13.3*depth);
    float pressure=4.83*depth+sin(1.4*p.x-.87*p.y+.013*t)+.47*cos(p.z+warp);
    float field=6.*azimuth+warp+.53*pressure+.43*sin(t*.72+p.x+2.2*depth);
    float fold=peak(.5+.5*cos(2.*field+arc.z));
    float envelope=.5+.5*cos(pressure-.513*t+arc.z);
    float phase=3.72*pressure+warp+sin(.83333333333*field)+.84*t;
    float interference=peak(.5+.5*sin(phase*2.11));
    float hair=peak(.5+.5*sin(field*9.+phase));
    float sharp=1.-smoothstep(.57,1.67,fwidth(field*9.+phase));
    float luster=.0045+.017*envelope+.017*fold;
    luster+=.081*interference*(.21+.79*fold)+.056*hair*sharp*envelope;
    luster*=transmit*trim;
    vec3 col=mix(tint,vec3(.94,.861,.79),.121+.33*fold);
    gl_FragColor=vec4(col*luster,1.);
  #else
    vec2 p=gl_PointCoord*2.-1.;
    float f=max(0.,1.-dot(p,p));
    gl_FragColor=vec4(tint*f*f,1.);
  #endif
}
`,ve=`varying vec2 positionOnFilm;
uniform vec2 panel;
uniform float radius;
void main(){
  vec4 center=projectionMatrix*viewMatrix*vec4(0.,0.,-82.,1.);
  positionOnFilm=position.xy;
  center.xy+=position.xy*radius*panel.y/panel*center.w;
  gl_Position=center;
}
`,ue=`uniform float flare;
uniform vec4 fieldHits[6];
uniform int fieldCount;
uniform float t,progress,radius;
uniform vec2 panel;
varying vec2 positionOnFilm;
void main(){
  vec2 q=positionOnFilm;
  float d=length(q);
  float activeField=smoothstep(.319,.72,progress);
  float vanish=smoothstep(1.519,1.926,progress);
  float pulse=.78+.15*sin(t*2.169)+.09*cos(t*.7);
  float g=.0072+.025*smoothstep(.53,1.213,progress);
  float spill=(1.-vanish)*(1.-vanish);
  float core=max(g*(1.-vanish),.74/(radius*panel.y));
  float filament=pow(1.-smoothstep(0.,g*1.1,abs(q.y)),4.)*exp(-abs(q.x)*6.);
  float glimmer=exp(-5.*d)*g/(.013+d);
  float edge=exp(-.29*d/max(.0001,g))*.41;
  float sun=exp(-d*d/(.51*core*core));
  vec3 aura=mix(vec3(.556,.795,1.),vec3(1.,.766,.398),smoothstep(.95,1.61,progress));
  vec3 col=vec3(1.,.946,.833)*sun*9.7+aura*(edge+filament*.187+glimmer*.94)*spill;
  col*=pulse*activeField*(1.-smoothstep(.87,1.,d));
  if(flare>.001){
    float rings=0.;
    for(int i=0;i<fieldCount;i++){
      float age=fieldHits[i].w;
      float front=(d-.014-.16*age)/(.008+.035*age);
      rings+=fieldHits[i].z*exp(-front*front);
    }
    float ghost=min(1.57,rings)*(1.-smoothstep(.2,.77,d));
    col+=vec3(.41,.71,1.)*ghost*.116+flare*(glimmer*.71+aura*filament);
  }
  gl_FragColor=vec4(col,1.);
}
`,y=[0,0,-82],n=(a,l,g,r,w,i,c,b,p,s=.134,d=250)=>({u:a,eye:l,aim:g,fov:r,near:w,far:d,focus:i,pupil:c,roam:b,roll:p,bloom:s}),we=me([n(-.09,[-4.32,1.89,51.354],[2.07,-2.34,-6.66],47,.189,44.28,.279,6.39,-.011,.132,1035),n(0,[0,0,30.51],[0,.801,-9],51,.108,27.99,.162,4.23,0,.128,954),n(.083,[2.67,-1.13,17.96],[-.26,1.92,-7.144],53,.082,17,.159,2.91,.038,.131,568),n(.168,[1.75,1.05,7.94],[-2.1,1.33,-8.054],55,.062,11.36,.088,1.452,.102),n(.272,[-.225,2.35,-3.36],[-3.1,-.51,-16.2],59,.072,12.38,.095,1.84,.118),n(.353,[-2.32,-1.1,-13.54],[-3.26,-3.48,-28.76],54,.06,12.44,.127,2.009,.052),n(.45,[-3.14,-3.52,-25.11],[1.46,1.78,-43.01],51,.062,13.7,.103,1.92,-.111),n(.55,[1.93,1.28,-38.06],[7.86,2.22,-54.8],55,.061,12.6,.076,1.92,-.183),n(.643,[6.27,2.96,-49.58],[.53,-2.462,-70.12],59,.091,14.84,.057,2,-.084),n(.743,[3.49,-.31,-58.63],[-1.87,-.45,-78.9],55,.081,21.31,.052,2.4,.106,.168),n(.893,[-.87,-1.38,-64.42],[-.06,.05,-81.87],51,.078,17.68,.035,2.36,.191,.186),n(1,[-3.1,-.641,-66.71],y,52,.063,15.7,.024,2.16,.14,.176),n(1.174,[-5.16,2.68,-71.01],y,56,.051,12.1,0,1.92,-.016,.164),n(1.344,[-2.17,3.34,-74.22],y,61,.047,8.8,0,1.72,-.239,.16),n(1.531,[1.13,1.252,-77.55],y,59,.021,4.81,0,1.026,-.328,.173),n(1.692,[.36,-.17,-80.232],y,51,.009,1.817,0,.422,-.23,.146),n(1.846,[-.018,-.022,-81.54],y,48,.003,.46,0,.06,-.061,.063),n(2,[0,0,-81.94],y,47,.001,.06,0,0,0,0)]),Q=[188416,327680,491520,786432,1048576,1409024],xe={inclusions:-1,veins:-2,ribbon:0,wire:1,weld:2,corona:3,crystal:4,pleats:4.5,vault:5,inlay:6,traces:7,spandrel:8};async function ye(a){const l=new URLSearchParams(location.search).has("noCompute");let g;try{const r=g=new Worker(new URL(""+new URL("field.worker-DVq0E-Gp.js",import.meta.url).href,import.meta.url),{type:"module"});return await new Promise((w,i)=>{r.onmessage=c=>c.data?w(c.data):i(Error("Field unavailable")),r.onerror=c=>{c.preventDefault(),i(new Error(c.message))},r.onmessageerror=()=>i(Error("Invalid field buffers")),r.postMessage({count:a,fallback:l})})}catch{return(await ee(async()=>{const{buildField:r}=await import("./prepare-CX411CwY.js");return{buildField:r}},[],import.meta.url)).buildField(a,l,!0)}finally{g?.terminate()}}async function be(a){const{backend:l,result:g,path:r,index:w,slices:i,cells:c,ms:b}=await ye(a),p=new j,s=new I(new Float32Array(g),4);p.setAttribute("position",new u(s,3,0)),p.setAttribute("charge",new u(s,1,3));const d=new j,z=new I(new Float32Array(r),10);d.setAttribute("position",new u(z,3,0)),d.setAttribute("axis",new u(z,3,3)),d.setAttribute("stroke",new u(z,4,6)),d.setIndex(new K(new Uint32Array(w),1));const f=new j,o=new I(new Float32Array(i),8);return f.setAttribute("position",new u(o,3,0)),f.setAttribute("charge",new u(o,1,3)),f.setAttribute("st",new u(o,4,4)),f.setIndex(new K(new Uint32Array(c),1)),{backend:l,g:p,arcs:d,veil:f,ms:b,count:s.count}}const Be=async a=>{const l=new ne,g=Q[a.quality],[r,w,i,c]=await Promise.all([W(a,"matter/helix"),W(a,a.quality>=3?"matter/space":"matter/space-lite"),be(g),W(a,a.quality>=3?"matter/ribs":"matter/ribs-lite")]);l.userData.fieldMs=i.ms,l.userData.field=i.backend+" · "+i.count.toLocaleString("en-US")+" particles";const b=a.quality>=3?new ae(1,1,{depthBuffer:!1,type:a.renderer.extensions.has("EXT_color_buffer_float")?ie:oe}):void 0,p={layer:2,capture:b,incident:{value:null},active:!1},s=te(e=>e.u<.215?"helix":e.u<.69?"crystal":e.u<1.882?"field":void 0),d=s.fronts("helix",.148,.92,2.81,60),z=s.fronts("crystal",.112,.87,2.67,60),f=s.pulses(["field"],3.31,(e,t)=>{e.set(t.screen.x<0?-1:1,t.screen.y,s.envelope(t,.211,.98,3.31),t.age)}),o={fieldHits:f.waves,fieldCount:f.count,twist:{value:new se},dilation:{value:new P},flare:{value:0},incident:p.incident,resolution:{value:new P},t:{value:0},turn:{value:0},progress:{value:0}},E=new J,q=new J;for(const e of[...r,...w,...c]){const t=xe[e.name],F=ge.replace("/*Distant material*/",t===5?Z:""),S=new x({vertexShader:Y,fragmentShader:F,side:L,defines:t===5?{CHAMBER:1,...a.quality<2?{LOW:1}:{}}:{},uniforms:{...o,...(t<5?d:z).uniforms,facet:{value:t}},transparent:t>=5,depthWrite:t!==5,depthFunc:t===5?re:le});S.forceSinglePass=!0;const h=he(e,S);if(t===5){const T=new x({vertexShader:Y,uniforms:S.uniforms,colorWrite:!1,transparent:!0,depthWrite:!0,side:L,fragmentShader:`uniform float progress;varying vec3 wp;
          void main(){
            if(progress<.043){
              float enter=smoothstep(-.268,.159,progress);
              float swell=7.3+65.*enter;
              float r=length(wp.xy*vec2(1.,.24));
              float cut=smoothstep(.039,.18,progress);
              if(mix(smoothstep(.54*swell,swell,swell*1.46-r)*enter,1.,cut)<.001)discard;
            }
            gl_FragColor=vec4(0.);
          }`});T.forceSinglePass=!0;const M=new V(h.geometry,T);M.name="First visible fold",M.renderOrder=4.5,q.add(M)}(t===0||t===6)&&h.layers.set(p.layer),t<5?E.add(h):(h.renderOrder=t===8?6.8:t,q.add(h))}const R=new V(new ce(119,32,24),new x({vertexShader:"varying vec3 ray;void main(){ray=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,progress,turn;
      varying vec3 ray;
      ${Z}
      void main(){
        vec3 dir=normalize(ray-cameraPosition);
        vec3 c=remote(dir);
        gl_FragColor=vec4(c*(1.-smoothstep(.716,1.18,progress)),smoothstep(-.017,.159,progress));
      }`,defines:a.quality<2?{LOW:1}:{},side:fe,transparent:!0,depthWrite:!1,uniforms:o}));R.position.z=-34,R.renderOrder=-5;const m=new pe(i.g,new x({vertexShader:D,fragmentShader:H,transparent:!0,depthWrite:!1,depthTest:!1,blending:_,uniforms:{...o,height:{value:640},density:{value:1}}}));m.frustumCulled=!1,m.renderOrder=8;const U=new x({vertexShader:D,fragmentShader:H,defines:{RIBBONS:1},side:L,transparent:!0,depthWrite:!1,depthTest:!1,blending:_,uniforms:m.material.uniforms});U.forceSinglePass=!0;const C=new V(i.arcs,U);C.frustumCulled=!1,C.renderOrder=8.5;const G=new x({vertexShader:D,fragmentShader:H,defines:{SHEETS:1},side:L,transparent:!0,depthWrite:!1,depthTest:!1,blending:_,uniforms:m.material.uniforms});G.forceSinglePass=!0;const B=new V(i.veil,G);B.frustumCulled=!1,B.renderOrder=8.2;const k=new V(new de(2,2),new x({vertexShader:ve,fragmentShader:ue,transparent:!0,depthWrite:!1,depthTest:!1,blending:_,uniforms:{...o,radius:{value:1},panel:{value:new P}}}));return k.frustumCulled=!1,k.renderOrder=9,l.add(R,E,q,m,B,C,k),{scene:l,transmission:p,tap:s.tap,dispose(){b?.dispose()},shot(e){const t=we(e);return t.point=O(1.718,1.841,e),e>1.881&&(t.seed=1),t},update(e){s.time(e),d.update(),z.update(),f.update();const t=o.twist.value.set(0,0,0,0),F=o.dilation.value.set(0,0),S=1-O(1.823,1.882,e.u);o.flare.value=s.power("field",.211,.98,3.31)*S;for(let N=0;N<f.count.value;N++){const v=f.waves.value[N];v.z*=S;const A=v.z,X=Math.cos(2.93*v.w)*A,$=Math.sin(2.93*v.w)*A;t.x+=v.x*A,t.y+=(.18+v.y*.614)*A,t.z+=v.x*X,t.w-=v.x*$,F.x+=X,F.y+=$}o.resolution.value.set(e.width,e.height),p.active=e.u<1.175,o.t.value=e.time,o.progress.value=e.u,o.turn.value=e.loop,R.visible=e.u>-.018&&e.u<1.19,R.renderOrder=e.u>.185?4.75:-5,E.visible=e.u<.57,q.visible=e.u>-.269&&e.u<1.21,m.visible=e.u>.519&&e.u<1.91,C.visible=e.u>.733&&e.u<1.84,B.visible=C.visible,k.visible=e.u>.318&&e.u<1.888,m.material.uniforms.height.value=e.height;const h=Math.min(i.count,Q[e.quality]),T=.006+.994*O(.522,.988,e.u)**2,M=Math.round(h*T);m.geometry.setDrawRange(0,M),m.material.uniforms.density.value=(64e4/h)**.81*h/M,k.material.uniforms.panel.value.set(e.width,e.height),k.material.uniforms.radius.value=.246+.94*O(.62,1.425,e.u)}}};export{Be as makeMatter};
