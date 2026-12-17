import{r as be}from"./Discovery-CBiMkXV2.js";import{G as ke,R as pe,ad as fe,L as Y,a5 as ee,V as ae,a1 as _,b as F,f as U,B as Q,K,s as P,_ as ze,as as de,ac as ge,a3 as we,A as Z,a4 as Me,a0 as Ae,z as ne,M as O,a as I,D as $,F as re,a8 as Se,m as L,g as xe,r as ye,I as De,N as Fe,x as Be,at as Pe,$ as ve,au as Ne,W as Re,Y as Ve,Z as qe,aa as je}from"./worlds-BB8JB546.js";import{c as N,s as Ce}from"./Weather-BSpzHGab.js";import{u as Te}from"./Binary-CJeZ7UXi.js";import"./index-BPYpZsyI.js";import"./transfer-GwCC2Sys.js";function Ee(f){const[i,e,o,s,t,n,c,r]=new Uint32Array(f,0,8);if(i!==1312899919||e!==3||o>512||s>256)throw new Error("Invalid ocean spectral field");const[v,k,g,h,w,m,u,p]=new Float32Array(f,32,8);let a=64;function x(C){const T=new Uint8Array(f,a,C);return a+=C,T}function b(C,T,X,W,ce,oe=!0){const V=new ze(C,T,X,W);return V.format=ce,ce===de&&(V.internalFormat="RGB8"),V.magFilter=Y,V.minFilter=oe?fe:Y,V.wrapS=V.wrapR=ee,V.wrapT=oe?ee:ge,V.generateMipmaps=oe,V.needsUpdate=!0,V}const M=x(o*o*s*4),B=b(M,o,o,s,pe),l=b(x(o*o*s*2),o,o,s,Me),d=new ke(x(r*r*4),r,r,pe);d.minFilter=fe,d.magFilter=Y,d.generateMipmaps=!0,d.wrapS=d.wrapT=ee,d.needsUpdate=!0;const z=b(x(t*n*c*3),t,n,c,de,!1);function S(){const[C,T]=new Uint32Array(f,a,2);a+=8;const X=new we(new Float32Array(f,a,C*7),7);a+=C*28;const W=new Q;return W.setAttribute("position",new Z(X,3,0)),W.setAttribute("normal",new Z(X,3,3)),W.setAttribute("pigment",new Z(X,1,6)),W.setIndex(new K(new Uint16Array(f,a,T),1)),a+=T*2,W}const y=S(),A=S(),D=S(),[j]=new Uint32Array(f,a,1);a+=4;const E=new Float32Array(f,a,j*5);if(a+E.byteLength!==f.byteLength)throw new Error("Mismatched ocean payload");return{sea:B,slopes:l,weave:d,vapor:z,humpback:y,petrel:A,manta:D,low:E,samples:M,n:o,frames:s,length:v,cycle:k,hMax:g,dMax:h,domain:w,base:m,depth:u,z0:p}}const ie=Math.PI*2,te=[[.81,.59,57,.81,.4],[-.41,.912,32.5,.44,.87],[.29,.957,23.1,.29,.22],[.984,-.178,17.7,.16,.73]].map(([f,i,e,o,s])=>{const t=ie/e;return new _(f*t,i*t,Math.sqrt(9.81*t),s*ie).toArray().concat(o)}),We=te.map(f=>new _().fromArray(f)),he=.81,se=new ae(.37,.11),q=[.769,-.639],J=3.41,me=.235,_e=(f,i,e,o,s,t)=>U(U(f,i,s),U(e,o,s),t);class Ue{constructor(i){this.data=i;const{sea:e,slopes:o,weave:s,vapor:t,length:n,cycle:c,hMax:r,dMax:v,n:k,frames:g,domain:h,base:w,depth:m,z0:u}=i;this.uniforms={fft:{value:e},gradients:{value:o},weave:{value:s},clouds:{value:t},field:{value:new _(1/n,1/c,r,v)},halfTexel:{value:new ae(.5/k,.5/g)},cloudBox:{value:new _(1/h,w,1/m,u)},swell:{value:We},heights:{value:new _(...te.map(p=>p[4]))},shear:{value:new _(q[0],q[1],J,me)},shift:{value:se},chop:{value:he}}}data;uniforms;p=new F;sample(i,e,o,s,t=!1){const{length:n,cycle:c,n:r,frames:v,hMax:k,dMax:g,samples:h}=this.data;if(t){const A=(i*q[0]-e*q[1])*J+se.x*n;e=(i*q[1]+e*q[0])*J+se.y*n,i=A,o*=Math.sqrt(J)}const w=ne(i/n)*r,m=ne(e/n)*r,u=ne(o/c)*v,p=w|0,a=m|0,x=u|0,b=(p+1)%r-p,M=((a+1)%r-a)*r,B=((x+1)%v-x)*r*r,l=(x*r+a)*r+p,d=(A,D)=>_e(h[4*A+D],h[4*(A+b)+D],h[4*(A+M)+D],h[4*(A+b+M)+D],w-p,m-a),z=A=>s*(U(d(l,A),d(l+B,A),u-x)*(2/255)-1),S=z(1)*g,y=z(2)*g;this.p.x+=t?S*q[0]+y*q[1]:S,this.p.z+=t?y*q[0]-S*q[1]:y,this.p.y+=z(0)*k}offset(i,e,o){this.p.set(0,0,0);for(const[s,t,n,c,r]of te){const v=i*s+e*t-o*n+c,k=-he*r*Math.sin(v)/Math.hypot(s,t);this.p.x+=k*s,this.p.z+=k*t,this.p.y+=r*Math.cos(v)}return this.sample(i,e,o,1),this.sample(i,e,o,me,!0),this.p}support(i,e,o){const{low:s}=this.data;let t=0;for(const[n,c,r,v,k]of te)t+=k*Math.cos(n*i+c*e-r*o+v)*Math.exp(-3.2*(n*n+c*c));for(let n=0;n<s.length;n+=5)t+=s[n+4]*Math.cos(s[n]*i+s[n+1]*e-s[n+2]*o+s[n+3]);return t}height(i,e,o){let s=i,t=e,n=this.p;for(let c=0;c<6;c++)n=this.offset(s,t,o),s=U(s,i-n.x,.81),t=U(t,e-n.z,.81);return n.y}}const R=(f,i,e,o,s,t,n,c,r,v)=>({u:f,eye:[i,e,o],aim:[s,t,n],fov:c,near:.028,far:7e3,exposure:1,bloom:.103,roll:r,roam:v}),Ie=Ae([R(-.17,-12,42,148,1,15,8,54,-.013,8),R(0,-8,25,114,1,9.5,15,53,0,9),R(.16,-4.3,13,85,3.9,3.1,8,50,.012,7),R(.32,-.2,6.3,65,6.7,2,17,45,.018,4),R(.48,2.5,4.05,48,7.6,2.25,20,40,-.006,3),R(.59,3.2,3.1,36,5.5,1.9,15,42,-.031,2.4),R(.72,2,2.05,20,1.25,1.2,1,51,-.015,1.3),R(.82,.6,1.28,8.7,-.3,.9,-7,55,.009,.6),R(.88,.2,0,4.95,-.1,-.65,-8.25,57,.018,.24),R(.94,.02,-1.96,2.04,0,-4.23,-10,58,.013,.64),R(1,0,-4,0,0,-8,-12,58,0,1.35)]);function Le(f,i,e){const o=Ie(i),[s,,t]=o.eye,n=P(.42,.87,i)*(1-P(.89,.9999,i));if(n>0){const c=f.support(s,t,e);o.eye[1]+=c*n,o.aim[1]+=c*n*.79}return o.roll+=.007*Math.sin(e*.794+i*5)*P(.15,.5,i)*(1-P(.81,.998,i)),o.bloom=U(.103,.085,P(.8,1,i)),o}function Oe(f){const i=[192,248,360,468,584,736][f],e=[113,138,202,252,308,378][f],o=new Q,s=new Float32Array((i+1)*(e+1)*3),t=s.length/3<65536?Uint16Array:Uint32Array,n=new t(i*e*6);let c=0;for(let r=0;r<=e;r++){const v=1.25*(Math.exp(Math.log(4361)*r/e)-1);for(let k=0;k<=i;k++){const g=r*(i+1)+k,h=k%i*ie/i;if(s[g*3]=v*Math.sin(h),s[g*3+2]=-v*Math.cos(h),k===i||r===e)continue;const w=g+i+1;n[c++]=g,n[c++]=g+1,n[c++]=w,n[c++]=w,n[c++]=g+1,n[c++]=w+1}}return o.setAttribute("position",new K(s,3)),o.setIndex(new K(n,1)),o}const le=`// Apply the same articulation to anatomy and to the launch points of spray.
// The input is the phase of this breach, in seconds relative to the apex.
vec3 swim(vec3 p,float tissue,float t,float roll){
    float group=floor(tissue);
    if(group==1.||group==9.){
        vec3 root=vec3(1.91,-.4,1.03);
        float side=sign(p.z);
        vec3 arm=vec3(p.xy,abs(p.z))-root;
        float w=smoothstep(.062,.51,arm.z);
        float section=sat((arm.z+.286)/2.873);
        float flex=section*section;
        float stroke=3.36*t-.84*section+.37*side+.49*roll;
        float open=smoothstep(-.99,-.13,t)*(1.-smoothstep(.36,1.26,t));
        float sweep=w*(-.185+(.311-.061*side)*open+.064*side*sin(2.9*t+.6)+.048*cos(stroke));
        float lift=w*(-.29+.233*open+(.048+.073*flex)*sin(stroke+.37)-.11*side);
        float chord=arm.x+1.926*section+.941*flex-.16*sin(3.14159*section);
        arm.y+=chord*w*(.11*sin(stroke+.39)-.09*open);
        arm.zx=rot(arm.zx,vec2(cos(sweep),sin(sweep)));
        arm.zy=rot(arm.zy,vec2(cos(lift),sin(lift)));
        p=(arm+root)*vec3(1.,1.,side);
    }
    if(group==4.||group==5.){
        // The eyelids narrow before impact. Their outer folds stay fixed.
        float rim=group==4.?1.:1.-smoothstep(.032,.481,fract(tissue));
        float shut=smoothstep(.186,.565,t);
        float mid=-.1474-.071*(p.x-2.5315);
        p.y=mix(p.y,mid,.862*rim*shut);
    }
    // Late kick in the caudal peduncle, followed by flexion of each fluke.
    float turn=3.07*t+.34*p.x+.23*roll;
    float hind=smoothstep(.57,5.79,-p.x);
    float tail=.213*hind*sin(turn+.44);
    if(group==2.){
        float span=sat(abs(p.z)*.3711);
        p.y+=.31*span*span*sin(turn-.65*span)+.171*sin(turn+.85)*(p.x+5.724);
    }
    p.xy=rot(p.xy,vec2(cos(tail),sin(tail)));
    p.z+=.167*hind*hind*sin(turn*.87);
    return p;
}
vec3 posed(vec3 p,vec3 s,vec3 c){
    p.yz=rot(p.yz,vec2(c.x,s.x));
    p.xy=rot(p.xy,vec2(c.z,s.z));
    p.xz=unrot(p.xz,vec2(c.y,s.y));
    return p;
}

// World-space position and initial velocity at the instant a drop leaves.
// Two neighbouring poses recover the linear and angular velocity at the
// contact. A little of that momentum is lost on separation.
vec3 launchPoint(vec3 p,float tissue,float t,vec4 phase,vec3 delta,out vec3 velocity){
    vec3 a=vec3(phase.x,-2.86,phase.y)+delta;
    vec3 b=vec3(phase.z,-2.86,phase.w)+delta;
    vec3 first=posed(swim(p,tissue,t,delta.x),sin(a),cos(a));
    vec3 next=posed(swim(p,tissue,t+.019,delta.x),sin(b),cos(b));
    velocity=vec3(-2.6,-4.6*t+.19,1.04)+(next-first)*33.;
    return first+vec3(16.8-3.57*t,2.72-4.32*t*t,8.61+.99*t);
}
`,Ge=`varying vec3 world,localP,nrm,skinAxis;
varying float patina;
float oval(float x){return exp(-x*x);}
float ragged(float x,float width){return 1.-smoothstep(.52*width,width,abs(x));}
// A few parallel healed rake marks. Width tracks the footprint so that the
// marks coalesce gently as the lens moves out towards the normal shot.
float scars(vec2 p,float s,float dx){
    float d=abs(p.x);
    float y=p.y+.109*p.x+.27*p.x*p.x+.0094*sin(11.*p.x+s)+.003*sin(57.*p.x+s);
    float spacing=.051+.003*sin(11.*p.x+19.*p.y);
    float h=fract(y/spacing+.5)-.5;
    float radius=.0035+.0026*sin(49.*p.x+91.*p.y+s);
    float stroke=1.-smoothstep(radius,radius+min(.011,dx),spacing*abs(h));
    float area=oval(y*11.6)*oval(d*3.11);
    return area*stroke*(1.-smoothstep(.009,.05,dx));
}
// Blend projections in the bind pose so creases retain their pigmentation
// through the roll, even on the leading edges of the flippers.
vec4 projected(vec3 p,vec3 w){
    vec4 along=texture2D(weave,p.zy*1.157);
    vec4 above=texture2D(weave,p.xz*.958);
    vec4 side=texture2D(weave,p.xy);
    return w.x*along+w.y*above+w.z*side;
}
void main(){
    vec3 V=normalize(viewer-world);
    vec3 N=normalize(nrm);
    float part=floor(patina);
    float mark=fract(patina);
    float d=5.93-localP.x;
    float z=abs(localP.z);
    float y=localP.y;
    float side=sign(localP.z);
    float footprint=length(fwidth(localP));
    vec2 uv=vec2(localP.x-.17*localP.z+.06*y,y+.63*localP.z);
    vec3 w=skinAxis*skinAxis;
    w/=max(.0001,w.x+w.y+w.z);
    vec4 patches=projected(.276*localP,w);
    vec4 patter=projected(.919*localP+.047*patches.rga,w);
    vec4 pores=projected(4.193*localP+.061*patter.gba,w);
    float stray=(.53*patches.a+.29*patter.g+.18*pores.g)-.5;
    float grit=smoothstep(.63,.86,patter.r*.47+pores.b*.28+pores.g*.25);
    vec3 dark=vec3(.009,.015,.022)*(.58+.75*patches.r+.39*patter.a);
    vec3 slate=vec3(.101,.129,.151);
    vec3 ivory=vec3(.535,.502,.447);
    vec3 skin=dark;
    float reflectance=1.,rough=.121,ao=1.,grain=.126,thin=0.;
    float healed=scars(vec2(d-3.83,y-.44),side,footprint)
       +scars(vec2(.69*(d-2.37),.83*(y+.511)-.33*(d-2.37)),2.1,footprint)
       +scars(vec2(d-6.7,y+.17+.29*sin(d)),.7,footprint);
    // Individual, asymmetric patches cross the ventral pleats. The dark
    // creases are carved into the geometry as well as painted here.
    if(part==0.){
        float hoop=(mark-.021)/.947;
        float chin=1.-smoothstep(.19,.92,d);
        float inside=smoothstep(.356,.67,hoop);
        float phase=(1.-hoop)*tau*.5/(1.301-.277*smoothstep(3.3,6.37,d));
        float pleat=61.31*phase+(.57*sin(d*1.09+2.18*phase)+.83*sin(8.63*phase))*phase;
        pleat+=.29*sin(35.*phase-.44*d)*phase+.14*sin(d*1.2)*sin(7.31*phase);
        float throat=smoothstep(.059,.56,d)*(1.-smoothstep(5.09,7.52,d))*(1.-smoothstep(.84,1.,phase));
        float regularity=1.-smoothstep(2.2,6.,fwidth(pleat));
        float grooves=mix(.299,pow(max(.5+.5*cos(pleat),.0001),2.72),regularity);
        float white=hoop+.513*stray-.09*cos(d*1.431+.87*side)-.073*chin-.022*z;
        float chest=smoothstep(.743,.814,white+.064*sin(5.*z+2.07*side+.68*d))
                    *smoothstep(.47,2.67,d);
        float throatTone=smoothstep(.42,.84,hoop)*mix(.674,.105,smoothstep(4.27,7.1,d));
        float piebald=smoothstep(.535,.797,.57*patches.a+.33*patter.g+.24*pores.a);
        skin=mix(dark,slate,throatTone+.16*inside*piebald);
        skin=mix(skin,ivory,.523*chest*(.66+.34*piebald));
        skin+=vec3(.079,.082,.081)*grit*(1.-smoothstep(2.57,5.,d));
        float jaw=hoop-.506-.005*sin(1.76*d)+.004*sin(3.18*d);
        float line=ragged(jaw,.0093)*(1.-smoothstep(2.99,3.43,d));
        float lower=oval((jaw-.039)*47.);
        skin+=slate*(.216*lower+.18*chin)*smoothstep(.33,.56,hoop);
        skin=mix(skin,vec3(.0024,.0017,.0016),line);
        ao=1.-.325*grooves*throat-.77*line;
        rough+=.09*grooves*throat;
        float shoulder=oval(1.97*(d-4.34))*oval((hoop-.585)*8.83);
        ao*=1.-.598*shoulder;
        float eyeSocket=oval((d-3.41)*2.01)*oval((hoop-.514)*17.8);
        ao*=1.-.399*eyeSocket;
        vec2 eye=vec2((d-3.41)*.707,y+.143);
        float arc=length(eye)+.0034*sin(52.*eye.x+7.*stray);
        float folds=cos(169.*arc+1.47*sin(44.*eye.y));
        float wrinkles=folds*oval(arc*4.8)*(1.-smoothstep(.005,.022,footprint));
        ao*=1.+.157*wrinkles;
        skin+=slate*(.144*eyeSocket+.071*wrinkles);
        // Dappled depigmentation on the chin and lateral jaw.
        float jawMark=oval((hoop-.589)*10.)*(1.-smoothstep(.61,3.14,d));
        float bleach=smoothstep(.521,.723,.71*patter.g+.19*pores.r+.1*patches.b);
        skin+=vec3(.197,.188,.169)*bleach*jawMark;
        skin+=vec3(.056,.067,.073)*throat*throatTone*(.4+.6*patches.r);
    }else if(part==1.||part==2.){
        float fins=smoothstep(.512,.685,mark+stray*.68);
        float salt=smoothstep(.378,.68,patches.g+.44*stray);
        float streaks=oval((stray+.114)*8.71);
        float span=part==1.?sat((z-.74)/2.877):sat(z/2.69);
        float lace=1.-smoothstep(.052,.267,abs(mark-.49)+.443*stray);
        float cream=mix(.033,.945,fins);
        if(part==1.){
            float pigment=smoothstep(.32,.61,span+stray*.75-.141*sin(8.*y+7.*span));
            float tip=smoothstep(.593,.917,span+.794*stray);
            cream*=.278+.722*pigment;
            cream=max(cream,.759*tip*(.58+.42*salt));
            cream=max(cream,.568*lace*(.43+salt));
            ao=mix(.278,1.,smoothstep(1.267,1.859,z));
            thin=.53*span+.47*lace;
        }else{
            cream*=smoothstep(.11,.49,span+.236*stray);
            cream*=1.-smoothstep(.36,.53,abs(span-.5)+stray*.61);
            thin=.32*lace;
        }
        float rust=streaks*(.41+.59*patter.r);
        skin=mix(dark,ivory,sat(cream-.319*grit-.112*rust));
        skin+=slate*(.114+.22*lace);
        rough=.153;
    }else if(part==3.){
        float pit=1.-smoothstep(.06,.178,mark);
        skin=mix(dark,slate,.14+.34*grit+.109*(1.-mark));
        ao=1.-.69*pit-.27*smoothstep(.742,.91,mark);
        rough+=.035;
    }else if(part==4.){
        vec2 pupil=vec2(localP.x-2.5315,y+.1474);
        float r=length(pupil)*25.;
        float spoke=atan(pupil.y,pupil.x);
        float threads=sin(61.*spoke+.82*sin(87.*spoke)+pores.b*3.+2.1*r);
        float iris=smoothstep(.504,.533,length(pupil*vec2(23.,28.)))*(1.-smoothstep(.82,.997,r+.021*threads));
        vec3 copper=mix(vec3(.069,.028,.007),vec3(.371,.169,.039),patter.r);
        copper*=.799+.294*threads+.18*sin(114.*spoke+4.2*r)+.291*sin(3.66*r+.79*sin(spoke));
        skin=mix(vec3(.0022,.0031,.0047),copper,iris);
        rough=.039;
        grain=.001;
        reflectance=.88;
        healed=0.;
    }else if(part==5.){
        skin+=.036*slate;
        ao=.74-.41*oval((mark-.338)*13.)-.18*oval((mark-.716)*41.);
        rough=.126;
        skin+=slate*(.202+.134*pores.a)*(1.-smoothstep(.35,.595,mark));
    }else if(part==6.||part==9.){
        float hole=smoothstep(.677,.817,mark);
        float pore=.49+.511*patter.b;
        skin=mix(vec3(.347,.285,.203)*pore,vec3(.61,.588,.48),smoothstep(.188,.591,mark));
        skin=mix(skin,vec3(.043,.031,.021),hole);
        ao=.41+.59*oval((mark-.515)*3.7);
        rough=.263;grain=.181;
    }else if(part==7.){
        skin+=slate*.024;
        float shut=.147*smoothstep(.062,.48,strike);
        ao=.023+.977*smoothstep(.257-shut,.47-shut,mark);
        rough=.17;
    }
    skin+=vec3(.131,.137,.132)*healed*(.19+.831*pores.g);
    skin*=.731+.334*patter.g+.138*pores.r+.153*patches.b;
    // Resolve fine surface grain only at close range.
    vec4 grainMap=projected(localP*19.72+.018*pores.rgb,w);
    float fine=(grainMap.a-.5)*(1.-smoothstep(.0011,.014,footprint));
    skin*=1.+.19*fine;
    rough*=1.+.36*fine;
    // A broken sheet of water drains towards the peduncle, leaving the
    // highest spots first. Both layers are held in local coordinates.
    vec2 line=vec2(uv.x*.39+strike*.39,uv.y*2.18+.066*sin(1.83*d+1.14*strike));
    vec4 film=texture2D(weave,line+.183*patches.rg+.054*patter.rg);
    float rivulet=smoothstep(.553,.758,film.a*.57+film.g*.23+.20*pores.r);
    float wet=1.-smoothstep(-.32,1.23,strike+.084*localP.x);
    rough*=.91+.26*(1.-wet)-.407*rivulet;
    vec3 lump=vec3(pores.a-.5,patter.b-.5,pores.r-.5)+.33*fine*(grainMap.rgb-.5);
    N=normalize(N+grain*(lump+vec3(.09,.19,.33)*rivulet));
    vec3 R=reflect(-V,N);
    float nv=sat(abs(dot(N,V)));
    float fresnel=.046+.762*pow(1.-nv,4.28);
    vec3 sky=skyMap(R).rgb;
    float high=smoothstep(-.649,.035,R.y);
    vec3 reflected=mix(vec3(.091,.168,.21)*(.7+.53*film.g),sky,high);
    float key=sat(.087+.913*dot(N,solar));
    float hemi=.31+.39*sat(.51+.49*N.y);
    vec3 diffuse=skin*(vec3(.398,.532,.621)*hemi+key*flare*.87+vec3(.111,.139,.147));
    float edgeGlow=glow(sat(dot(-N,solar)+.34),1.9)*(.31+.71*sat(dot(-V,solar)+.5));
    diffuse+=flare*thin*edgeGlow*skin*1.41;
    float variance=.082*(dot(dFdx(N),dFdx(N))+dot(dFdy(N),dFdy(N)));
    float alpha=rough*rough+min(.059,variance);
    float alignment=sat(dot(R,solar));
    float spot=alpha/max(.000023,alpha+1.-alignment);
    float bright=spot*spot*mix(5.41,2.13,sat(rough*3.04))*(rough*rough/alpha);
    vec3 c=mix(diffuse,reflected,sat(fresnel*reflectance));
    c+=flare*(bright*key+.57*glow(1.-nv,3.2)*glow(key+.08,3.));
    c+=vec3(.072,.089,.113)*(.089+.224*rivulet*wet)*reflectance;
    c+=vec3(.031,.056,.077)*(.29+.71*patches.a)*sat(N.y+.193);
    if(part==4.){
        float highCloud=glow(sat(dot(R,vec3(.317,.227,.921))),492.);
        float rim=oval((R.y-.118)*39.)*oval((R.x-.47)*4.);
        c+=vec3(.759,.858,1.)*(1.33*highCloud+.13*rim+.061*high);
    }
    c*=max(.093,ao);
    float range=length(viewer-world);
    c=mix(c,horizon(-V),1.-exp(-.000627*range));
    vec3 underwater=mix(column(-V,viewer,clockS),c*vec3(.16,.58,.69),exp(-range*.112));
    gl_FragColor=vec4(meniscus(c,underwater,submersion(-V)),1.);
}
`,He=le+`
attribute float pigment;
uniform vec3 poseDelta;
varying vec3 world,localP,nrm,skinAxis;
varying float patina;
void main(){
    vec3 p=swim(position,pigment,strike,poseDelta.x);
    // Advect a short pair of tangent vectors with the fins. This keeps
    // the reflection attached as the animal opens its pectorals.
    vec3 n=normal;
    if(dot(n,n)<.001)n=upAxis;
    vec3 axis=abs(n.y)<.839?upAxis:vec3(1.,0.,0.);
    vec3 a=normalize(cross(axis,n))*.0041;
    vec3 b=cross(n,a);
    vec3 tx=swim(position+a,pigment,strike,poseDelta.x)-p;
    vec3 ty=swim(position+b,pigment,strike,poseDelta.x)-p;
    nrm=mat3(modelMatrix)*normalize(cross(tx,ty));
    localP=position;
    skinAxis=n;
    patina=pigment;
    world=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Xe=`
attribute float seed;
#if defined(BEADS)
attribute vec4 v0,release;
varying vec3 flight;
uniform vec3 poseDelta;
#endif
uniform float pixels,heave;
uniform vec2 eventOffset;
varying vec4 tint;
varying vec3 viewRay;
#if defined(BUBBLES)
varying float bubble;
#endif
void main(){
    float q=position.x, k=position.y, b=position.z;
    vec3 origin=vec3(0.);
    float opacity=1.,diameter=0.;
    float angle=q*tau+.29*eventOffset.y;
    vec2 dir=vec2(sin(angle),cos(angle));
    float age=0.;
    tint=vec4(1.);
    #if defined(BREACH)
        // Paired, offset eruptions at takeoff and impact. Gravity and drag
        // separate the broad foam canopy from the fast, fine airborne droplets.
        float impact=step(.47,seed);
        float delay=fract(seed*87.43)*.72;
        age=strike-mix(-1.06,.485,impact)-delay;
        vec2 center=mix(vec2(18.8,8.02),vec2(13.8,9.46),impact)+eventOffset;
        center.x+=(delay-.3)*mix(2.7,8.3,impact);
        float mist=step(.81,k);
        float group=.49+.51*sqr(cos(4.*angle+impact+delay));
        float velocity=mix(3.6,10.4,b*b)*mix(.88,1.12,impact)*group;
        float radial=mix(.66,5.13,fract(seed*218.17))*group;
        float dragTime=(1.-exp(-1.1*max(0.,age)))/1.1;
        vec2 xz=center+dir*(.32+k*1.29+radial*dragTime)+vec2(.89,.37)*dragTime;
        vec2 grade;float foam;
        vec3 sea=displacement(xz,grade,foam,0.);
        float altitude=age*velocity-4.9*age*age;
        origin=vec3(xz.x,altitude+.73*sea.y,xz.y);
        diameter=mix(.017+.046*b,.095+.24*k,mist)*(.68+.24*age);
        opacity=mix(.83,.086,mist)*smoothstep(.01,.095,age)*(1.-smoothstep(1.11,2.25,age));
        opacity*=smoothstep(-.3,.27,altitude);
        tint.rgb=mix(vec3(.47,.61,.67),vec3(1.26,1.19,1.03),k);
    #elif defined(BEADS)
        age=strike-seed;
        float drag=(1.-exp(-.67*max(0.,age)))/.67;
        vec3 speed;
        origin=launchPoint(position,v0.w,seed,release,poseDelta,speed);
        vec3 angles=vec3(release.x,-2.86,release.y)+poseDelta;
        vec3 escape=posed(v0.xyz,sin(angles),cos(angles));
        speed+=escape*vec3(1.31,.68,1.42);
        origin+=drag*speed;
        origin.xz+=eventOffset;
        origin.y+=heave-4.905*age*age;
        vec3 velocity=speed*exp(-.67*age)-vec3(0.,9.81*age,0.);
        vec2 projected=(mat3(viewMatrix)*velocity).xy;
        float v=length(projected);
        float stretch=1.+min(2.36,.173*v);
        flight=vec3(vec2(projected.x,-projected.y)/max(.001,v),stretch);
        float bead=fract(seed*347.+v0.y*.123);
        diameter=(.012+.040*bead*bead)*stretch;
        opacity=.613*smoothstep(.0,.059,age)*(1.-smoothstep(.51,1.19,age))*smoothstep(-.37,.17,origin.y);
        tint.rgb=mix(vec3(.39,.582,.71),vec3(1.87,1.63,1.39),fract(seed*27.21));
    #elif defined(SPINDRIFT)
        float extent=82.;
        vec2 xz=viewer.xz+extent*(fract(position.xz-viewer.xz/extent)-.5);
        vec2 grade;float foam;
        vec3 moved=displacement(xz,grade,foam,0.);
        float life=fract(clockS*(1.06+.72*seed)+k);
        float lift=4.*life*(1.-life);
        origin=vec3(xz.x,mix(.13,1.01,seed)*lift,xz.y)+moved;
        origin.xz+=vec2(1.29,.46)*life*(.29+seed);
        diameter=mix(.012,.09,seed*seed);
        opacity=.59*smoothstep(.57,1.07,foam+.18*moved.y)*lift;
        opacity*=1.-smoothstep(24.,39.,distance(xz,viewer.xz));
        tint.rgb=mix(vec3(.59,.84,.98),vec3(2.45,2.09,1.76),seed);
    #elif defined(BUBBLES)
        float height=12.;
        vec2 xz=viewer.xz+26.*(fract(position.xz-viewer.xz/26.)-.5);
        vec2 grade;float foam;
        vec3 moved=displacement(xz,grade,foam,0.);
        float rise=.13+.54*seed;
        float y=fract(k+(clockS*rise)/height)*height-height;
        float pearl=step(.73,seed);
        origin=vec3(xz.x,y,xz.y)+moved*exp(y*.48);
        origin.x+=.19*sin(clockS*1.76+q*84.)+.07*sin(clockS*.21+b*37.);
        origin.z+=.12*cos(clockS*.83+k*56.);
        diameter=mix(.005+.009*k,.016+.064*pow(b,4.),pearl);
        opacity=mix(.47,.94,pearl)*smoothstep(-12.,-9.,y)*(1.-smoothstep(-.19,0.,y));
        opacity*=exp(y*.158)*(1.-smoothstep(5.,12.,distance(xz,viewer.xz)));
        bubble=pearl;
        tint.rgb=vec3(.25,.84,.94);
    #endif
    vec4 mv=viewMatrix*vec4(origin,1.);
    viewRay=origin-viewer;
    float distanceM=length(viewRay);
    float size=diameter*pixels/max(.1,-mv.z);
    gl_PointSize=clamp(size,1.05,96.);
    tint.a=opacity*smoothstep(.10,.89,size)*smoothstep(.32,1.17,distanceM);
    gl_Position=(tint.a<.007 || mv.z>-.1)?vec4(2.,2.,2.,1.):projectionMatrix*mv;
}`,Ye=`
#if defined(BEADS)
varying vec3 flight;
#endif
varying vec4 tint;
varying vec3 viewRay;
#if defined(BUBBLES)
varying float bubble;
#endif
void main(){
    vec2 p=gl_PointCoord*2.-1.;
    #if defined(BEADS)
        p=vec2(dot(p,flight.xy),dot(p,vec2(-flight.y,flight.x))*flight.z);
    #endif
    float d=dot(p,p);
    if(d>1.)discard;
    float wet=submersion(normalize(viewRay));
    vec3 color=tint.rgb;
    float a=tint.a;
    #if defined(BUBBLES)
        float rim=smoothstep(.21,.92,d);
        float shine=glow(1.-length(p-vec2(-.4,-.53))*.61,9.);
        float inner=glow(1.-length(p-vec2(.26,.52))*.70,5.);
        color=color*(.64+.36*rim+shine*2.4+inner*.58);
        a*=wet*mix(1.-d,rim*.77+shine+.42*inner,bubble)*(1.-smoothstep(.71,1.,d));
    #else
        a*=(1.-wet)*sqr(1.-d);
    #endif
    gl_FragColor=vec4(color,a);
}`,G=xe([[-2,1.46],[-.69,1.24],[0,.94],[.62,.35],[1.16,-.24],[2,-.61]]),H=xe([[-2,-.84],[-.7,-.41],[0,.18],[.66,1.25],[1.35,2.22],[2.3,2.56]]);function Ze(f,i,e){const o=i.length/4,s=new Float32Array(i.length),t=new Float32Array(i.length),n=f.index.array,c=f.getAttribute("position"),r=f.getAttribute("normal"),v=f.getAttribute("pigment"),k=new Float32Array(n.length/3),g=new F,h=new F,w=new F;let m=0;for(let a=0;a<n.length;a+=3){g.fromBufferAttribute(c,n[a]),h.fromBufferAttribute(c,n[a+1]),w.fromBufferAttribute(c,n[a+2]);const x=P(-4.3,-1.66,(g.x+h.x+w.x)/3),b=h.sub(g).cross(w.sub(g)).length();m+=b*x,k[a/3]=m}const u=new F,p=new F;for(let a=0;a<o;a++){const x=e()*m;let b=0,M=k.length-1;for(;b<M;){const y=b+M>>>1;k[y]>=x?M=y:b=y+1}const B=Math.sqrt(e()),l=e();u.set(0,0,0),p.set(0,0,0);let d=0;for(let y=0;y<3;y++){const A=n[3*b+y],D=y===0?1-B:y===1?B*(1-l):B*l;u.addScaledVector(g.fromBufferAttribute(c,A),D),p.addScaledVector(g.fromBufferAttribute(r,A),D),d+=D*v.getX(A)}let z=-Math.sqrt(Math.max(.03,(2.72+.79*u.x)/4.32));for(let y=0;y<2;y++){const A=H(z),D=G(z),j=u.x*Math.sin(D)+(u.y*Math.cos(A)-u.z*Math.sin(A))*Math.cos(D);z=-Math.sqrt(Math.max(.03,(2.72+j)/4.32))}const S=z+.025+.893*Math.pow(e(),1.21)+.137*e();u.toArray(i,4*a),i[4*a+3]=S,p.normalize(),s[4*a]=p.x+.39*(e()-.5),s[4*a+1]=p.y+.61*(e()-.5),s[4*a+2]=p.z+.51*(e()-.5),s[4*a+3]=d,t[4*a]=H(S),t[4*a+1]=G(S),t[4*a+2]=H(S+.019),t[4*a+3]=G(S+.019)}return{launch:s,angles:t}}const Ke=le+`
uniform vec3 poseDelta;
uniform vec2 eventOffset;
uniform float heave;
uniform vec4 history[9];
varying vec3 world;
varying vec2 sheet;
void main(){
    float age=uv.y*.279;
    float t=strike-age;
    vec4 phase=history[int(uv.y*8.+.5)];
    vec3 velocity;
    world=launchPoint(position,1.495,t,phase,poseDelta,velocity);
    float gravity=1.3+.41*cos(44.*uv.x+3.17*t);
    velocity.y-=gravity;
    float drag=(1.-exp(-.73*age))/.73;
    world+=velocity*drag;
    world.xz+=eventOffset;
    world.y+=heave-4.905*age*age;
    sheet=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Qe=`
varying vec3 world;
varying vec2 sheet;
void main(){
    vec2 flow=vec2(sheet.x*2.7,sheet.y*.24-strike*.861);
    vec4 run=texture2D(weave,flow);
    vec4 fine=texture2D(weave,flow*vec2(2.27,3.6)+.026*run.bg);
    float height=.599*run.g+.346*fine.r+.187*run.b;
    float life=smoothstep(-1.02,-.517,strike)*(1.-smoothstep(.103,.67,strike));
    float coverage=smoothstep(.46,.65,height-.26*sheet.y+.047*life);
    float hem=smoothstep(.0,.22,sheet.x)*(1.-smoothstep(.917,1.,sheet.x));
    float a=life*coverage*hem*(1.-smoothstep(.35,.97,sheet.y))*smoothstep(-.03,.29,world.y);
    float glimmer=smoothstep(.37,.622,fine.g+.191*run.r);
    vec3 color=mix(vec3(.181,.31,.37),vec3(.973,1.19,1.43),glimmer)+flare*.39*glimmer;
    gl_FragColor=vec4(color,.471*a);
}`;function $e(f,i){const e=f.getAttribute("position"),o=f.getAttribute("normal"),s=f.getAttribute("pigment"),t=[],n=[],c=[];for(const h of[-1,1]){const w=[];for(let u=0;u<e.count;u++)Math.abs(s.getX(u)-1.495)<.001&&o.getX(u)<-.05&&h*e.getZ(u)>1.24&&w.push(u);const m=w.length;for(let u=0;u<=8;u++)for(let p=0;p<m;p++){const a=w[p],x=t.length/3;t.push(e.getX(a),e.getY(a),e.getZ(a)),n.push(p/(m-1),u/8),u<8&&p+1<m&&c.push(x,x+1,x+m,x+m,x+1,x+1+m)}}const r=new Q;r.setAttribute("position",new re(t,3)),r.setAttribute("uv",new re(n,2)),r.setIndex(c);const v=Array.from({length:9},()=>new _),k=new I({uniforms:{...i,history:{value:v}},vertexShader:N+Ke,fragmentShader:N+Qe,side:$,transparent:!0,depthWrite:!1,forceSinglePass:!0,toneMapped:!1}),g=new O(r,k);return g.name="Water draining from flippers",g.frustumCulled=!1,g.renderOrder=3,{mesh:g,update(h){if(g.visible=h>-1.02&&h<.67,g.visible)for(let w=0;w<v.length;w++){const m=h-.279*w/8;v[w].set(H(m),G(m),H(m+.019),G(m+.019))}}}}function Je(f,i,e,o){const{humpback:s}=i.data,t=new ae,n=new F,c={...e,pixels:{value:540},heave:{value:0},eventOffset:{value:t},poseDelta:{value:n}},r=new O(s,new I({uniforms:c,vertexShader:N+He,fragmentShader:N+Ge,side:$,toneMapped:!1}));r.name="Humpback whale",r.frustumCulled=!1,r.renderOrder=1;const v=$e(s,c);f.add(r,v.mesh);const k=ye(903284),g=(a,x)=>{const b=new Float32Array(x*4);for(let z=0;z<b.length;z++)b[z]=k();const M=a==="BEADS"?Ze(s,b,k):null,B=new we(b,4),l=new Q;l.setAttribute("position",new Z(B,3,0)),l.setAttribute("seed",new Z(B,1,3)),M&&(l.setAttribute("v0",new K(M.launch,4)),l.setAttribute("release",new K(M.angles,4)));const d=new Se(l,new I({uniforms:c,vertexShader:N+(M?le:"")+Xe,fragmentShader:N+Ye,transparent:!0,depthWrite:!1,defines:{[a]:1},toneMapped:!1}));return d.frustumCulled=!1,d.renderOrder=4,f.add(d),d},h=[.36,.64,1,1.45,1.93,2.62][o],w=g("BREACH",Math.floor(h*29e3)),m=g("BEADS",Math.floor(h*12500)),u=g("SPINDRIFT",Math.floor(h*24e3)),p=g("BUBBLES",Math.floor(h*13800));return(a,x)=>{const{time:b,camera:M,height:B}=a,l=x??L(b-20.5+10,20)-10,d=Math.min(1.88,Math.max(-1.88,l)),z=x===void 0?Math.round((b-l-20.5)/20):0,S=Math.sin(z*1.458),y=Math.max(0,S)**2;t.set(-7.37*y,-5.81*y),n.set(.51*S,.234*Math.sin(z*2.041),.17*S);const A=16.8-3.57*d+t.x,D=8.61+.99*d+t.y,j=.62*Math.tanh(i.height(16.8+t.x,8.61+t.y,b-l))-.52*y;c.heave.value=j,r.position.set(A,j+2.72-4.32*d*d,D),r.rotation.set(H(d)+n.x,-2.86+n.y,G(d)+n.z,"YZX"),e.whaleCenter.value.copy(r.position),e.whaleAxis.value.set(1,0,0).applyQuaternion(r.quaternion),r.visible=Math.abs(l)<1.89,v.update(l),w.visible=l>-1.1&&l<3.3,m.visible=l>-1.45&&l<2.4,u.visible=e.depthEye.value<1.39,p.visible=e.depthEye.value>-1.39,e.strike.value=l;const E=P(.43,.94,l);e.wake.value.set(18.8-5*E,8.02+1.44*E).add(t),e.spray.value=P(-1.18,-.6,l)*(1-P(1.38,5.1,l)),c.pixels.value=B*M.projectionMatrix.elements[5]*.5}}const et=`
attribute float pigment;
attribute vec2 beat;
varying float albedo;
varying vec3 world;
void main(){
    vec3 p=position;
    float span=max(0.,abs(p.z)-.07);
    float cycle=clockS*beat.y+beat.x;
    float work=smoothstep(-.47,.83,sin(cycle*.13));
    float angle=.15+.71*sin(cycle-.95*span)*work;
    p.y+=span*sin(angle);
    p.z*=cos(angle);
    world=(instanceMatrix*vec4(p,1.)).xyz;
    albedo=pigment*(.51+.31*max(0.,normal.y));
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,tt=`
varying float albedo;
varying vec3 world;
void main(){
    vec3 ray=world-viewer;
    float d=length(ray);
    vec3 dir=normalize(ray);
    vec3 bird=mix(vec3(.063,.076,.084)*albedo,horizon(dir),1.-exp(-.00139*d));
    gl_FragColor=vec4(meniscus(bird,column(dir,viewer,clockS),submersion(dir)),1.);
}`;function at(f,i,e){const o=ye(31826),s=7,t=new De(i,new I({vertexShader:N+et,fragmentShader:N+tt,uniforms:e,side:$,toneMapped:!1}),s);t.name="Petrels on the leading edge of the storm";const n=new Float32Array(s*2),c=Array.from({length:s},(h,w)=>(n[2*w]=o()*6.28,n[2*w+1]=11.8+o()*4.22,{phase:w*.0612+o()*.051,forward:o()*18,size:.84+.36*o(),amplitude:o()*5.4,offset:o()*8.1}));i.setAttribute("beat",new Fe(n,2)),t.frustumCulled=!1,t.instanceMatrix.setUsage(Be),f.add(t);const r=Array.from({length:6},()=>{const h=t.clone();return h.name="Low pass over the spray",h.visible=!1,f.add(h),{incoming:h,axis:new F,across:new F,spot:new F,start:-100}}),v=new Pe,k=new F(0,1,0);function g(h,w){const{spot:m,axis:u,across:p,incoming:a}=h;for(const[x,b]of c.entries()){const M=w-2.09-b.phase*1.981;v.position.copy(m).addScaledVector(p,M*15).addScaledVector(u,2.38*M*M+b.forward*.36),v.position.y=Math.max(3.921,m.y+1.31*Math.cos(M*2.32)+b.amplitude*.481+2.36*b.phase);const B=p.x*15+4.76*M*u.x,l=p.z*15+4.76*M*u.z;v.rotation.set(.297*Math.cos(M*1.217),Math.atan2(-l,B),-.263*Math.sin(M*2.32),"YZX"),v.scale.setScalar(b.size*1.165),v.updateMatrix(),a.setMatrixAt(x,v.matrix)}a.instanceMatrix.needsUpdate=!0}return(h,w,m)=>{for(let u=r.length-1;u>=0;u--){const p=r[u],a=m.get("petrels",u);if(p.incoming.visible=a.age>=0&&a.age<5.12&&w<1.39,!!p.incoming.visible){if(a.start!==p.start||!p.spot.equals(a.point)){const x=r.find(b=>b.start===a.start&&b.spot.equals(a.point));x?p.axis.copy(x.axis):p.axis.copy(a.point).sub(e.viewer.value).setY(0).normalize(),p.start=a.start,p.spot.copy(a.point),p.across.copy(p.axis).cross(k)}g(p,a.age)}}if(t.visible=w<1.39,!!t.visible){for(const[u,p]of c.entries()){const a=.182*(h-18.72)+p.phase,x=h*.76+p.offset;v.position.set(-6-72*Math.sin(a),8.5+p.amplitude+2.1*Math.sin(x),-64+39*Math.cos(a)-p.forward),v.rotation.set(.48*Math.cos(x*.5)+.19*Math.sin(a),Math.atan2(39*Math.sin(a),-72*Math.cos(a)),.115*Math.cos(x),"YZX"),v.scale.setScalar(p.size),v.updateMatrix(),t.setMatrixAt(u,v.matrix)}t.instanceMatrix.needsUpdate=!0}}}const ot=`
attribute float pigment;
uniform float offset;
varying vec3 skin,world,N;
varying float mark;
void main(){
    vec3 p=position;
    float beat=clockS*1.61+offset;
    float span=max(0.,abs(p.z)-.29);
    float t=span/1.81;
    float sweep=beat-t*1.26+.89*p.x;
    float dy=t*t*(.76*sin(sweep)+.111);
    float slope=sign(p.z)*(2.*dy/max(.01,span)-t*t*.53*cos(sweep));
    p.y+=dy;
    p.z*=1.-.09*t*t*sqr(sin(sweep));
    float whip=max(0.,-p.x-.69);
    p.z+=.106*whip*whip*sin(beat*.74+p.x*2.17);
    p.y+=.049*whip*whip*cos(beat+p.x);
    // A slow jaw pulse changes the intake, separately from the wing beat.
    // Move both sides of the lip and its lining in object space.
    float jaw=smoothstep(.484,.85,p.x)*(1.-smoothstep(.224,.346,abs(p.z)));
    float open=sin(.57*beat+1.713)+.19*cos(beat*1.47);
    p.y+=jaw*(p.y+.021)*(.23*open+.115);
    float horns=smoothstep(.731,1.18,p.x)*smoothstep(.21,.38,abs(p.z));
    p.y+=.044*horns*sin(beat*.59+p.z*2.94);
    p.z+=sign(p.z)*.039*horns*cos(beat*.71);
    N=normalize(mat3(modelMatrix)*(normal-vec3(.676*t*t*cos(sweep),0.,slope)*normal.y));
    world=(modelMatrix*vec4(p,1.)).xyz;
    skin=position;
    mark=pigment;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,nt=`
uniform float morph;
varying vec3 skin,world,N;
varying float mark;
void main(){
    vec3 V=normalize(viewer-world),n=normalize(N);
    float wet=submersion(-V);
    if(wet<.01)discard;
    vec3 sunWater=normalize(vec3(-.18,.77,-.615));
    vec2 spot=skin.xz+skin.y*.33;
    vec4 pores=texture2D(weave,spot*2.31);
    vec4 grit=texture2D(weave,spot*.39+pores.ga*.016);
    float edge=glow(1.-abs(dot(n,V)),3.);
    float shine=glow(dot(n,normalize(V+sunWater)),78.);
    float pale=smoothstep(.342,.712,mark);
    float x=skin.x,z=abs(skin.z);
    vec3 dorsal=mix(vec3(.013,.025,.034),vec3(.007,.012,.018),morph);
    vec3 base=mix(dorsal,vec3(.61,.648,.587),pale);
    // Two distinct, ragged shoulder markings across the trunk and wings.
    float mixA=(grit.r-.54)*.178+(pores.g-.5)*.047;
    float band=x-.409+.402*z+.021*sin(z*19.8)+mixA;
    float head=smoothstep(.131,.213,z+mixA*.47)*(1.-smoothstep(.409,1.09,z+x*.168+mixA));
    float notch=1.-smoothstep(.033,.13,abs(band-.173)+.28*abs(z-.39));
    float wedge=max(.001,.23-.236*z);
    float ring=1.-smoothstep(wedge*.37,wedge+.084,abs(band-.049*notch+.036*sin(z*11.)));
    float saddle=head*ring*(1.-.89*notch)*smoothstep(.012,.092,skin.y);
    base=mix(base,vec3(.351,.395,.413),saddle*(.86-.58*morph));
    vec2 map=vec2(x+.032*sin(z*26.),skin.z)+.017*pores.rg;
    vec4 scale=texture2D(weave,.983*map+.008*pores.gb);
    float leading=.799-.49*(z-.289)-.145*sqr(z-.289);
    float cap=exp(-563.*sqr(x-leading+.041+.11*mixA))*smoothstep(.42,.77,z);
    base+=vec3(.024,.036,.042)*cap;
    float paleSpots=smoothstep(.598,.724,scale.r+.175*(pores.a-.5));
    float concentrate=.14+.87*exp(-4.9*(sqr(z-.14)+sqr(x-.181)));
    float thin=smoothstep(.27,1.81,z);
    float edgeBand=(1.-smoothstep(.097,.213,abs(x-leading+mixA*.24)))*smoothstep(.31,.79,z);
    base*=1.-.95*pale*sat(paleSpots*concentrate+edgeBand);
    float freckle=smoothstep(.658,.79,grit.g*.74+pores.r*.26);
    base+=vec3(.037,.047,.046)*freckle*smoothstep(.16,.71,z);
    base*=1.-.87*smoothstep(.624,.72,pores.g*.17+grit.r*.83)*pale;
    base*=.92+.16*scale.a;
    base*=.687+.38*pores.g+.25*grit.r;
    float coat=smoothstep(.028,.144,mark);
    base=mix(vec3(.003,.004,.004),base,coat);
    if(mark>1.){
       if(mark<2.){
          float depth=sat((mark-1.04)*2.);
          float folds=.316+.053*cos(z*367.+.71*cos(skin.y*289.)+pores.g*3.12)+grit.r*.226;
          base=mix(vec3(.174,.147,.125)*folds,vec3(.0014,.0012,.0011),smoothstep(.0,.22,depth));
          shine=0.;edge*=.073;
       }else if(mark<4.){
          float rim=smoothstep(3.23,3.48,mark)*(1.-smoothstep(3.66,3.81,mark));
          base=mix(vec3(.002,.003,.004),vec3(.137,.094,.042),rim);
          shine=.89*glow(dot(n,normalize(V+sunWater)),169.);
          edge*=.293;
       }else if(mark<4.4)base=vec3(.99,1.27,1.51);
       else {base=dorsal*(.12+.65*smoothstep(4.713,4.89,mark));shine*=.26;}
    }
    // The same wind and small-swell fields refract the light crossing its back.
    vec2 q=world.xz-sunWater.xz*(world.y/sunWater.y);
    vec2 bend=textureLod(gradients,freq(q,clockS),.37).rg-.5;
    vec4 caustic=texture2D(weave,q*.212+bend*.24+clockS*.011);
    float sun=.397+1.61*glow(caustic.b+.21*caustic.r,3.);
    float d=length(world-viewer);
    float key=sun*sat(dot(n,sunWater));
    float sky=.51+.49*n.y;
    float diffuse=.338+.662*sky;
    float backlight=glow(dot(n,-sunWater),2.)*thin*sun;
    vec3 lit=base*vec3(.34,.67,.94)*(diffuse+.33*backlight);
    lit+=vec3(.57,.91,1.)*(key*(base*1.98+.017)+shine*.34+edge*.059);
    vec3 transmit=exp(-d*vec3(.199,.094,.054));
    vec3 c=column(-V,viewer,clockS)*(1.-transmit)+lit*transmit;
    gl_FragColor=vec4(c,wet);
}`;function st(f,i,e,o){const s=[0,1].map(t=>{const n={...e,morph:{value:0},offset:{value:t*2.79}},c=new I({uniforms:n,vertexShader:N+ot,fragmentShader:N+nt,transparent:!0,side:$,depthWrite:!0,toneMapped:!1}),r=new O(i,c);return r.name=t?"Young reef manta":"Reef manta",r.renderOrder=3,r.scale.setScalar(t?.51:1),f.add(r),r});return t=>{const n=L(t.loop,3);for(const[c,r]of s.entries()){if(r.visible=e.depthEye.value>-1.42&&(!c||n!==0),!r.visible)continue;r.material.uniforms.morph.value=n===2?.93:0;const v=t.time+c*1.74;r.position.set(5.126+Math.sin(.37*v)*.29+2.39*c,-3.767+.16*Math.cos(.54*v)+.78*c+.46*o.support(5.12,2.15,t.time),2.147+.21*Math.sin(.42*v)-.473*c),r.rotation.set(.173+.08*Math.sin(v*.48),-2.59+.203*Math.sin(v*.34),.031+.09*Math.sin(v*1.12),"YZX")}}}const rt=`varying vec3 eyeRay;
void main(){
    vec3 ray=normalize(eyeRay);
    // Resolve the high-frequency ragged edge in the direction of the wind.
    // Reflections retain the smoother angular integral used by the sea.
    vec2 uv=skyUV(ray);
    vec2 wind=ray.xz/max(.07,ray.y);
    vec4 a0=texture2D(weave,wind*.237-vec2(.0048,.0012)*clockS);
    vec4 a1=texture2D(weave,wind*.756-vec2(.016,.0038)*clockS);
    vec2 curl=.71*(a0.ga-.5)+.39*(a1.ra-.5);
    float mask=smoothstep(.052,.31,ray.y);
    uv+=mask*curl*vec2(.0061,.0132);
    vec4 sky=texture2D(atmosphere,uv);
    sky.rgb*=1.+mask*(1.-sky.a)*(.091*(a0.a-.5)+.046*(a1.g-.5));
    float a=max(dot(solar,ray),0.);
    float sun=.92*glow(a,3600.)+.31*glow(a,1000.)+35.*smoothstep(.999975,.999985,a);
    vec3 radiance=sky.rgb+flare*sun*sky.a;
    radiance=meniscus(radiance,column(ray,viewer,clockS),submersion(ray));
    gl_FragColor=vec4(radiance,1.);
}
`,it=`varying vec3 world;
varying vec2 cell,grade;
varying float froth,rangeM;
void main(){
    rangeM=length(position.xz);
    cell=position.xz+cameraPosition.xz;
    float lod=clamp(log2(1.+rangeM*.009),0.,4.);
    vec3 moved=displacement(cell,grade,froth,lod);
    world=vec3(cell.x,0.,cell.y)+moved;
    // Locally fit the dome tangent instead of letting a folding wave pass
    // through the near plane. Outside the housing the full spectrum is intact.
    float contact=(1.-smoothstep(.83,2.85,distance(world.xz,viewer.xz)))*(1.-smoothstep(1.28,2.32,abs(depthEye)));
    float plane=viewer.y+depthEye-dot(lensN.xz,world.xz-viewer.xz);
    for(int i=0;i<rippleCount;i++){
       vec4 contactWave=waterContacts[i];
       vec2 radial=world.xz-contactWave.xy;
       float d=length(radial)/max(.12,contactWave.w);
       float t=contactWave.z;
       float x=d-3.7*t;
       float wave=exp(-.786*x*x)*smoothstep(.0,.194,t)*(1.-smoothstep(.94,3.81,t));
       world.y+=.184*min(contactWave.w,1.7)*sin(5.34*x)*wave;
       grade-=.39*wave*cos(5.34*x)*normalize(radial+.0001);
       froth+=.751*wave;
    }
    world.y=mix(world.y,plane,.93*contact);
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,lt=`varying vec3 world;
varying vec2 cell,grade;
varying float froth,rangeM;
vec2 tilt(vec3 uv){
    vec2 q=texture(gradients,uv).rg-.5;
    return tan(clamp(q*3.14159265,vec2(-1.14),vec2(1.14)));
}
float glint(vec3 N,vec3 V,float ndv,float f){
    vec3 H=normalize(solar+V);
    float h=sat(dot(N,H)),l=sat(dot(N,solar));
    float rough=clamp(.029+.28*f,.026,.132);
    float a=rough*rough;
    float D=a/(3.14159*sqr(1.+h*h*(a-1.)));
    float G=1./((ndv*(1.-rough)+rough)*(l*(1.-rough)+rough));
    float F=.020+.98*glow(1.-sat(dot(V,H)),5.);
    return min(29.,.25*F*D*G*l);
}
// Intersect a proxy for the wet torso from the displaced water point.
// Fresnel reflection and the cast shadow use the same animated position.
float silhouette(vec3 delta,vec3 ray) {
    vec3 a=delta-whaleAxis*(.73*dot(whaleAxis,delta));
    vec3 v=ray-whaleAxis*(.73*dot(whaleAxis,ray));
    float t=max(0.,-dot(a,v)/max(.01,dot(v,v)));
    float radius=length(a+v*t);
    return (1.-smoothstep(.98,1.48,radius))*smoothstep(.01,.08,ray.y);
}
void main(){
    vec3 V=normalize(cameraPosition-world);
    float dist=distance(cameraPosition,world);
    if(dist<dome)discard;
    vec3 uv=freq(cell,clockS);
    vec2 n0=tilt(uv);
    vec2 n1=unrot(tilt(secondFreq(cell)),shear.xy);
    vec2 ripples=rot(cell,vec2(.894,.448));
    vec2 cap=unrot(tilt(freq(ripples*12.34+vec2(.17,.31)*clockS,clockS*3.514)),vec2(.894,.448));
    vec2 tiny=tilt(freq(cell*48.71,clockS*6.98));
    vec2 textureN=texture2D(weave,ripples*vec2(.76,1.28)-vec2(.18,.11)*clockS).ra-.5;
    vec2 slope=grade+n0+shear.w*shear.z*n1+.44*cap+.32*tiny+.235*textureN;
    vec3 N=normalize(vec3(slope.x,1.,slope.y));
    float ndv=sat(dot(N,V));
    float variance=min(.53,length(fwidth(N))+.00031*rangeM);
    float f0=.0204;
    vec3 R=reflect(-V,N);
    float fresnel=f0+(1.-f0)*glow(1.-ndv,5.);
    vec3 sky=skyMap(R).rgb;
    float glimmer=visibility(world.xz);
    if(abs(strike)<1.46){
      vec3 delta=world-whaleCenter-.79*whaleAxis;
      float vis=1.-smoothstep(.97,1.46,abs(strike));
      sky=mix(sky,vec3(.018,.025,.031),.91*silhouette(delta,R)*vis);
      glimmer*=1.-.89*silhouette(delta,solar)*vis;
    }
    float waveHeight=world.y;
    float rim=glow(sat(dot(-V,solar)),5.);
    float elevation=sat(.47+.27*waveHeight);
    float crest=smoothstep(.16,1.55,waveHeight+.6*froth+dot(slope,solar.xz)*.4);
    float irradiance=.36+.64*glimmer;
    float sunface=dot(N,solar);
    float a=dot(N,V);
    float origin=glow(1.-abs(N.y),1.2);
    vec3 deep=mix(vec3(.0011,.009,.017),vec3(.003,.049,.067),elevation);
    vec3 scatter=vec3(.005,.091,.097)*crest*(.5+rim+origin)*irradiance;
    vec3 water=deep+scatter+vec3(.003,.021,.032)*sat(-sunface)*glimmer;
    vec3 surface=mix(water,sky,fresnel);
    surface+=flare*glimmer*glint(N,V,ndv,variance)*1.63;
    // Interference lace in material space, with residual foam advecting
    // behind the compression line. A separate radial patch is the whale wake.
    vec4 fine=texture2D(weave,ripples*.55-vec2(.037,.013)*clockS);
    vec4 coarse=texture2D(weave,cell*vec2(.125,.182)+.054*textureN-vec2(.014,.023)*clockS);
    float foam=froth*.24+.57*texture(fft,uv).a+.27*texture(fft,secondFreq(cell)).a;
    float breaker=crest*.25+sat(.75-N.y)*.5;
    float blob=length((world.xz-wake)*vec2(.74,1.25));
    float breaching=spray*exp(-blob*.44)*1.8*(.39+coarse.r+.41*fine.g);
    foam+=breaker+breaching;
    float lace=(coarse.r*.62+fine.b*.57+coarse.g*.27-.66);
    float foamAlpha=smoothstep(.50,.84,foam+lace*.73);
    foamAlpha+=.21*smoothstep(.27,.54,foam+lace*.83)*coarse.b;
    vec3 spume=mix(vec3(.26,.37,.43),vec3(.79,.83,.78),sat(.38+sunface)*irradiance);
    spume+=flare*rim*.17*glimmer;
    spume*=.57+.57*fine.a+.28*coarse.r;
    surface=mix(surface,spume,sat(foamAlpha));
    for(int i=0;i<rippleCount;i++){
       vec4 contactWave=waterContacts[i];
       float t=contactWave.z,d=length(world.xz-contactWave.xy)/max(.12,contactWave.w);
       float r=d-3.7*t;
       float swell=exp(-1.67*r*r)*smoothstep(.0,.17,t)*(1.-smoothstep(.41,3.61,t));
       float streak=.18+.82*glow(.5+.5*cos(8.7*r+coarse.b*1.71+fine.r*.71),5.);
       surface+=vec3(.041,.69,1.21)*(.21+1.58*coarse.g)*swell*streak;
    }
    float distant=1.-exp(-dist*(.00093+.00056*(1.-glimmer)));
    vec3 aerial=horizon(-V);
    surface=mix(surface,aerial,distant);
    float wet=submersion(-V);
    if(wet>.0){
        float nd=sat(-a);
        vec3 transmission=refract(-V,-N,1.333);
        float window=smoothstep(.02,.19,dot(transmission,transmission));
        vec3 skyLight=skyMap(transmission+vec3(.001,.005,.01)).rgb;
        vec3 below=column(-V,viewer,clockS);
        vec3 direct=mix(vec3(.005,.085,.115),skyLight*vec3(.18,.62,.71),window);
        direct+=vec3(.08,.33,.36)*foamAlpha*nd;
        float reflection=glow(1.-nd,2.);
        direct+=below*.24*reflection;
        vec3 immersed=mix(below,direct,exp(-.153*dist)*(gl_FrontFacing?.15:1.));
        surface=meniscus(surface,immersed,wet);
    }
    gl_FragColor=vec4(surface,1.);
}
`,ct=`
varying vec3 eyeRay;
void main(){
  vec3 ray=vec3(position.x/projectionMatrix[0].x,position.y/projectionMatrix[1].y,-1.);
  eyeRay=(vec4(ray,0.)*viewMatrix).xyz;
  gl_Position=vec4(position.xy,1.,1.);
}`,ue=()=>{const f=new Q;return f.setAttribute("position",new re([-1,-1,0,3,-1,0,-1,3,0],3)),f};async function ut(f){const i=Ee(await Te(f.asset("ocean/pelagic.wnz"))),e=new Ue(i),o=new ve,s=f.renderer,t=new ve,n=new Ne(-1,1,1,-1,0,1),c=[624,792,1024,1392,1792,2304][f.quality],r=[212,252,320,396,526,670][f.quality],v=new Re(c,r,{type:s.extensions.has("EXT_color_buffer_float")?Ve:qe,depthBuffer:!1,wrapS:ee,wrapT:ge,minFilter:Y,magFilter:Y,generateMipmaps:!1}),k=be(l=>{if(!(l.u>.896))return l.y>.257&&l.u<.802?(l.ray.at(16.1,l.point),"petrels"):((!l.depth||l.depth>126)&&l.ray.at(24,l.point),"tide")});let g=-100,h=0;o.userData.surface=()=>{h-g>5.2&&Math.abs(L(h-20.5+10,20)-10)>2.41&&(g=h+1.13)};const w=k.pulses(["tide"],3.831,(l,d)=>{l.set(d.point.x,d.point.z,d.age,je.clamp(d.distance*.097,.47,5.49)*d.weight)}),m={waterContacts:w.waves,rippleCount:w.count,...e.uniforms,clockS:{value:0},depthEye:{value:0},viewer:{value:new F},lensN:{value:new F(0,1,0)},solar:{value:new F(-.246,.21,-.946).normalize()},flare:{value:new F(1.23,.79,.39)},dusk:{value:0},steps:{value:[12,16,22,29,39,50][f.quality]},whaleCenter:{value:new F},whaleAxis:{value:new F},atmosphere:{value:v.texture},wake:{value:new ae(9,19)},spray:{value:0},strike:{value:0}},u=(l,d,z={})=>new I({uniforms:m,vertexShader:l,fragmentShader:N+`
`+d,toneMapped:!1,...z}),p=new O(ue(),new I({...Ce,uniforms:m}));p.frustumCulled=!1,t.add(p);const a=new O(ue(),u(ct,rt,{depthWrite:!1}));a.frustumCulled=!1,a.renderOrder=2,o.add(a);const x=new O(Oe(f.quality),u(N+it,lt,{side:$}));x.frustumCulled=!1,o.add(x);const b=Je(o,e,m,f.quality),M=st(o,i.manta,m,e),B=at(o,i.petrel,m);return p.name="Ocean / weather integral",{scene:o,warmPasses:[p],anchors:{whale:m.whaleCenter.value},tap(l,d){const z=k.tap(l,d);return d||z==="tide"&&l.u>.135&&l.u<.749&&h-g>5.2&&Math.abs(L(h-20.5+10,20)-10)>2.41&&(g=h+1.37),z},shot:(l,d)=>{const z=Le(e,l,d),S=s.domElement,A=(1-P(.51,1.24,S.width/Math.max(1,S.height)))*P(.32,.563,l)*(1-P(.565,.753,l));return z.aim[0]+=.117*A*(z.eye[2]-z.aim[2]),z},update:l=>{if(o.visible=l.u<1.192,!o.visible)return;const{time:d,camera:z,loop:S}=l,y=m.viewer.value.copy(z.position),A=P(0,1,L(S,3)*.5);if(m.clockS.value=d,m.dusk.value=A,m.flare.value.set(1.23+A*.32,.79-A*.21,.39-A*.19),m.depthEye.value=e.support(y.x,y.z,d)-y.y,o.userData.waterline=m.depthEye.value,Math.abs(m.depthEye.value)<2.4){const C=e.support(y.x+.68,y.z,d)-e.support(y.x-.68,y.z,d),T=e.support(y.x,y.z+.68,d)-e.support(y.x,y.z-.68,d);m.lensN.value.set(-.48*C,1,-.48*T)}k.time(l),w.update(),h=d;const D=d-g,j=D>=-1.38&&D<4.91?D:void 0;o.userData.arc=j??L(d-20.5+10,20)-10,b(l,j),M(l),B(d,m.depthEye.value,k);const E=s.getRenderTarget();s.setRenderTarget(v),s.render(t,n),s.setRenderTarget(E)},dispose:()=>{p.geometry.dispose(),p.material.dispose(),v.dispose()}}}export{ut as makeOcean};
