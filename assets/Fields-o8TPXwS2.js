import{g as k}from"./geometry-Qu9oMHRn.js";import{t as R,u as A,w as z,b as F,a3 as S,A as u}from"./worlds-DGTKYMYG.js";function q(y){const d={},v=[];return y.traverse(g=>{const r=g;if(!r.isMesh||!r.geometry.index?.count||!r.material.uniforms)return;const n=r.material.uniforms,a=n.radio?"camp":n.rod&&n.rod.value===0?"shell":n.dermis?"face":n.typeID&&n.granite?"rock":n.kind&&n.grain&&n.ember?"gear":n.stretch&&n.kind&&n.kind.value<6?"thread":void 0;if(!a)return;const t=a+"/"+(r.name||r.geometry.name||"surface"),s=(d[t]||0)+1;d[t]=s,v.push({mesh:r,group:a,slot:t+(s>1?"#"+s:"")})}),v}const E=`// All calculations here take place in linear light. Artist exposure and
// SDR / Rec.2020 PQ transforms run once, after scene and lens composition.
const vec3 mantleTint=vec3(1.,.493,.163);
const vec3 snowLight=vec3(.415,.653,1.);
const vec3 moonRay=vec3(.706,.333,-.625);
float u01(float x){return clamp(x,0.,1.);}
float pow5r(float x){return x*x*x*x*x;}
vec3 schlickR(vec3 f0,float h){return f0+(1.-f0)*pow5r(1.-u01(h));}
// Correlated Smith visibility with a finite disc light and GGX slopes.
// Includes pi and the cosine term. Supply incident irradiance at normal incidence.
vec3 microfacet(vec3 n,vec3 l,vec3 v,vec3 f0,float roughness,float aperture){
 float nv=max(.008,dot(n,v)),nl=u01(dot(n,l));
 vec3 h=normalize(l+v);
 float nh=u01(dot(n,h)),vh=u01(dot(h,v));
 float a=clamp(roughness*roughness+.405*aperture,.023,1.);
 float aa=a*a,f=nh*nh*(aa-1.)+1.;
 float gv=nl*sqrt(nv*nv*(1.-aa)+aa);
 float gl=nv*sqrt(nl*nl*(1.-aa)+aa);
 return schlickR(f0,vh)*(aa/max(.00000002,f*f))*(.5*nl/max(.0001,gv+gl));
}
// The last field stores the fire's indirect RGB and finite-source
// visibility. Keep the cosine live so fibres, wet snow and metal can all
// respond to the small movements of the same flame.
uniform vec4 coalSource;
const vec3 fireTint=vec3(1.,.308,.065);
vec4 fireField(vec3 p){
 #ifdef FIRE_SURVEY
   return coalField*coalSource.w;
 #else
   vec3 d=coalSource.xyz-p;
   return vec4(.021,.008,.002,.64/(.123+dot(d,d)))*coalSource.w;
 #endif
}
vec3 fireLight(vec3 p,vec3 n,vec3 v,vec3 base,vec3 f0,float rough){
   vec4 energy=fireField(p);
   vec3 toFlame=coalSource.xyz-p;
   float a=.161/max(.139,length(toFlame));
   vec3 l=normalize(toFlame);
   float cosine=u01(dot(n,l));
   vec3 spec=microfacet(n,l,v,f0,rough,a);
   return base*energy.rgb+fireTint*energy.w*(base*cosine+spec);
}
float wickFlux(float power){return max(0.,power)*2.94;}
vec3 lampFlux(float power){return mantleTint*wickFlux(power);}
float shortAO(){return mix(.26,1.,sightLine.x);}
vec3 insideIndirect(float power){
 return roomHeat.rgb*wickFlux(power)+.40*roomSky.rgb;
}
vec3 openIndirect(float power){
 return roomHeat.rgb*wickFlux(power)+.39*roomSky.rgb;
}
vec3 skyDirect(float cosine){
 return snowLight*(.216*sightLine.y+.321*sightLine.w*u01(cosine));
}
vec3 tentDirect(vec3 n){
 // Blend the integrated solid angle and a higher frequency normal.
 return snowLight*mix(.428*roomSky.w,.178*sightLine.y+.339*sightLine.w*u01(dot(n,moonRay)),.78);
}
float nearLamp(float r2){return .61/max(.075,.039+r2);}
vec3 softDiffuse(vec3 n,vec3 l,float d2,float power){
 float e=nearLamp(d2)*sightLine.z;
 return lampFlux(power)*mix(roomHeat.a,e*u01(dot(n,l)),.68);
}
// Recover a stable surface gradient in tangent space. With no authored
// tangent this respects the sewn panel's individual UV orientation.
vec3 textureSlope(vec3 n,vec3 p,vec2 uv,vec2 slope){
 vec3 x=dFdx(p),y=dFdy(p),a=cross(y,n),b=cross(n,x);
 vec2 du=dFdx(uv),dv=dFdy(uv);
 vec3 t=a*du.x+b*dv.x,bt=a*du.y+b*dv.y;
 float s=inversesqrt(max(1.e-31,max(dot(t,t),dot(bt,bt))));
 return normalize(n+(t*slope.x+bt*slope.y)*s);
}
float grainHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1011,.1031,.1141));
 q+=dot(q,q.yzx+32.17);
 return fract((q.x+q.y)*q.z);
}
float spotLight(vec3 normal,vec3 v,vec3 l,float width){
 float a=1.-u01(dot(reflect(-v,normal),l));
 return exp(-a/(width*width));
}


// Secondary rays from a glossy surface can see either the canopy, the
// open door and ice beyond, or the lamp. The falloff at each silhouette
// integrates a cone sized for the material's specular lobe.
float flyIntercept(vec3 p,vec3 d){
 vec3 q=(p-vec3(.018,.035,0.))/vec3(1.567,1.591,1.48);
 vec3 r=d/vec3(1.567,1.591,1.48);
 float a=dot(r,r),b=dot(q,r),c=dot(q,q)-1.;
 float disc=b*b-a*c;
 if(disc<=0.)return 0.;
 float root=sqrt(disc);
 return max(0.,(c<0.?root-b:-root-b)/a);
}
vec3 enclosure(vec3 p,vec3 d,float rough,float power){
 float t=flyIntercept(p,d);
 vec3 hit=p+d*t;
 vec2 z=(hit.xy-vec2(0.,.68))/vec2(.827,.582);
 float spread=.011+rough*rough*1.465;
 float door=(1.-smoothstep(1.-spread,1.+spread,length(z)))*smoothstep(.018,.91,hit.z);
 float snow=1.-smoothstep(-.087-spread,-.068+spread,d.y);
 vec3 outside=mix(vec3(.148,.261,.476),vec3(.494,.679,.956),snow);
 outside*=.917+.186*max(d.x,0.);
 float ground=1.-smoothstep(-.08-spread,.083+spread,hit.y);
 vec3 toLamp=vec3(-.47,.936,.357)-hit;
 float wall=1./(.32+dot(toLamp,toLamp));
 vec3 tent=lampFlux(power)*vec3(.838,.409,.119)*(.108+.537*wall);
 float taper=1.-.671*ground;
 tent*=taper*(.694+.306*smoothstep(.088,1.24,hit.y));
 if(p.z>1.62){
   // Reflections seen from the fire face the snowfield and the outside
   // of the tent, with a vertical streak from the luminous flame core.
   vec3 ray=coalSource.xyz-p;
   float span=max(.001,dot(d,ray));
   vec3 offset=ray-d*span;
   offset.y-=clamp(offset.y,-.196,.172);
   float radius=.106+rough*rough*span;
   float spec=exp(-dot(offset,offset)/(radius*radius))*.017/(radius*radius);
   vec3 reflected=t>0.?mix(tent*1.97,tent,door):outside;
   return reflected+spec*fireTint*coalSource.w*5.19;
 }
 return mix(tent*.64,outside,door);
}
float bulbRay(vec3 p,vec3 r,float blur){
 vec3 o=vec3(-.47,.936,.357)-p;
 float t=dot(o,r);
 vec3 a=o-r*t;
 a.y-=clamp(a.y,-.054,.054);
 float spread=blur*blur*t+.004;
 float h=.036+spread;
 return (1.-smoothstep(.036-spread,h,length(a)))*smoothstep(.0,.062,t)*.0024/(.0024+spread*spread);
}
vec3 wetMirror(vec3 p,vec3 n,vec3 v,float blur,float power){
 vec3 d=reflect(-v,n);
 return enclosure(p,d,blur,power)+bulbRay(p,d,blur)*vec3(12.,8.37,3.14)*power;
}
vec3 interiorAmbient(vec3 n,float power){
 float door=smoothstep(.221,.973,n.z+.26*n.y)*shortAO();
 float hemisphere=.64+.36*n.y;
 // The entrance is the only cold source. Diffuse light reflected by
 // the snow and nylon is stored separately on the mesh.
 vec3 cool=roomSky.rgb*.747+snowLight*(.51*roomSky.w+.178*door*(.086+1.17*sightLine.y));
 vec3 lamp=roomHeat.rgb*wickFlux(power)*vec3(.961,1.131,1.269);
 return (lamp+cool)*mix(.798,1.,hemisphere);
}

`,I=`
 attribute vec4 skyAccess,lanternLight,skyLightField;
 #ifdef FIRE_SURVEY
   attribute vec4 coalLight;
   centroid varying vec4 coalField;
   #ifdef FOLLOW_ACTOR
     attribute vec4 movedFire;
   #endif
 #endif
 #ifdef FOLLOW_ACTOR
   attribute vec4 movedAccess,movedLamp,movedSky;
   uniform float turnPose;
 #endif
 centroid varying vec4 sightLine,roomHeat,roomSky;
 vec4 restoreRadiance(vec4 c){
   c*=255./254.;c*=c;
   return .24*c/max(1.-c,vec4(.001));
 }
 void readTransport(){
   sightLine=skyAccess*(255./254.);
   roomHeat=restoreRadiance(lanternLight);
   roomSky=restoreRadiance(skyLightField);
   #ifdef FIRE_SURVEY
      coalField=restoreRadiance(coalLight);
   #endif
   #ifdef FOLLOW_ACTOR
      sightLine=mix(sightLine,movedAccess*(255./254.),turnPose);
      roomHeat=mix(roomHeat,restoreRadiance(movedLamp),turnPose);
      roomSky=mix(roomSky,restoreRadiance(movedSky),turnPose);
      #ifdef FIRE_SURVEY
        coalField=mix(coalField,restoreRadiance(movedFire),turnPose);
      #endif
   #endif
 }
`,T=`
 #ifdef FIRE_SURVEY
   centroid varying vec4 coalField;
 #endif
 centroid varying vec4 sightLine,roomHeat,roomSky;
 // x: short-range accessibility, y: sky, z: key visibility,
 // w: cold rim visibility. Bounce fields are linear irradiance.
`;async function _(y,d,v){return{...await k(y.asset("radiance/"+d+".bin"),"radiance"),pose:v}}function B(y,...d){const v=new Set,g=[],r=new R,n=new A;for(const{mesh:a,slot:t,group:s}of q(y)){const i=d.find(e=>e.labels[t]),m=a.geometry.attributes.position.count,p=i&&i.labels[t][1]===m;if(!p)throw Error("Unmatched ray data for "+t);if(p&&i.labels[t].length===8){const e=new z;for(const L of d){const l=L.labels[t];!l||l.length!==8||(e.expandByPoint(new F().fromArray(l,2)),e.expandByPoint(new F().fromArray(l,5)))}const w=s==="face"||s==="gear"?.118:s==="shell"?.081:.049;e.expandByScalar(w),g.push({mesh:a,box:e,foreground:s==="shell"||s==="face"})}const c=p?i.stride:12,x=p?i.data.subarray(i.labels[t][0],i.labels[t][0]+m*c):new Uint8Array(m*c);if(!p){x.set([218,174,232,186,54,40,27,184,53,52,61,160]);for(let e=12;e<x.length;e++)x[e]=x[e-12]}const b=new S(x,c),f=a.geometry;f.setAttribute("skyAccess",new u(b,4,0,!0)),f.setAttribute("lanternLight",new u(b,4,4,!0)),f.setAttribute("skyLightField",new u(b,4,8,!0));const o=a.material;c===16&&(f.setAttribute("coalLight",new u(b,4,12,!0)),o.defines={...o.defines,FIRE_SURVEY:1});const h=d.find(e=>e.pose&&e.labels[t]);if(h){const[e,w]=h.labels[t];if(w!==m||h.stride!==c)throw Error("Unmatched pose for "+t);const L=h.data.subarray(e,e+w*c),l=w===m&&h.stride===c?new S(L,c):b;c===16&&f.setAttribute("movedFire",new u(l,4,12,!0)),f.setAttribute("movedAccess",new u(l,4,0,!0)),f.setAttribute("movedLamp",new u(l,4,4,!0)),f.setAttribute("movedSky",new u(l,4,8,!0)),o.uniforms.turnPose=h.pose,o.defines={...o.defines,FOLLOW_ACTOR:1}}v.has(o)||(v.add(o),o.defines={...o.defines,TRACED_FIELD:1},o.vertexShader=I+o.vertexShader.replace(/void\s+main\s*\(\s*\)\s*\{/,e=>e+"readTransport();"),o.fragmentShader=T+E+`
`+o.fragmentShader,o.needsUpdate=!0)}return(a,t,s=!1)=>{r.makeTranslation(t.x,t.y,t.z),r.premultiply(a.matrixWorldInverse).premultiply(a.projectionMatrix),n.setFromProjectionMatrix(r);for(const{mesh:i,box:m,foreground:p}of g)i.visible=(!s||p)&&n.intersectsBox(m)}}export{B as i,E as o,_ as r};
