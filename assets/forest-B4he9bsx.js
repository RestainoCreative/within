import{m as Dt,v as Ft}from"./valley-Bmxx1rOc.js";import{W as ut,L as Re,Y as yt,B as je,F as xe,a1 as Se,t as Ve,a as pe,M as we,b as I,V as nt,aa as We,am as gt,Q as Be,E as Pt,v as ot,D as Ce,m as He,s as Ke,an as jt,a9 as at,a8 as Je,ah as Vt,r as Qe,Z as xt,d as Ct,a7 as Nt,K as ue,G as wt,a4 as It,h as _t,N as Lt,c as rt,a5 as Wt,a6 as Rt,u as bt,$ as Et,w as it}from"./worlds-BB8JB546.js";import{f as zt,c as Ot,a as Ut}from"./valleyWater-Cb0cJ283.js";import{i as kt}from"./Images-CqdEYnQ4.js";import{r as Bt}from"./Discovery-CBiMkXV2.js";import{s as Gt}from"./camera-PBMCmnsy.js";import{s as lt}from"./Scan-CxGd3nLb.js";import{a as Ht,r as Kt}from"./Atlas-t8wJR2cw.js";import{g as Mt}from"./geometry-C7WEjjrc.js";import{s as ct,a as Yt}from"./survey-DD3qJkWK.js";import"./index-BPYpZsyI.js";import"./transfer-GwCC2Sys.js";import"./Binary-CJeZ7UXi.js";function $t(e,t,c,l){const o=e.renderer;if(!(e.quality>0&&(e.live||e.quality<4)&&o.extensions.has("EXT_color_buffer_float")))return{program:c,update(v){},dispose(){}};const a=new ut(1,1,{type:yt,depthBuffer:!1,minFilter:Re,magFilter:Re,generateMipmaps:!1});a.texture.name="Forest / integrated daylight";const f=new je;f.setAttribute("position",new xe([-1,-1,0,3,-1,0,-1,3,0],3));const q={value:new Se},M={value:new Ve},u={value:a.texture},i=new pe({uniforms:{...l,lattice:q,rays:M},vertexShader:"uniform vec4 lattice;void main(){gl_Position=vec4(position.xy,0.,lattice.w>.5?1.:1248.);}",fragmentShader:c+`
      uniform vec4 lattice;
      uniform mat4 rays;
      void main(){
        if(lattice.w<.5){gl_FragColor=vec4(0.);return;}
        vec2 atlas=gl_FragCoord.xy/lattice.zw;
        float slice=floor(atlas.x)+floor(atlas.y)*4.;
        vec2 st=(fract(atlas)*lattice.zw-.5)/(lattice.zw-1.);
        vec3 dir=normalize((rays*vec4(st*2.-1.,1.,1.)).xyz);
        float reach=44.*pow(slice/15.,1.6);
        float elevation=clamp(cameraPosition.y+(min(dir.y,0.)+.37*abs(dir.y))*reach,0.,96.);
        float count=detailLevel>2.5?14.:detailLevel>1.5?10.:7.;
        vec3 c=scattering(dir,reach,sat(dot(dir,valleySun)),exp(-.053*elevation),count);
        gl_FragColor=vec4(c,1.);
      }`,depthTest:!1,depthWrite:!1}),s=new we(f,i);return s.name="Daylight / frustum samples",s.frustumCulled=!1,s.visible=!1,t.add(s),Object.assign(l,{volume:u,lattice:q}),{program:`#define LIGHT_VOLUME 1
`+c,update(v){const{width:x,height:j,camera:g}=v;if(q.value.x=0,g.position.y>=10.04||!v.live&&v.quality>=4||v.quality===0)return;const b=v.live?[0,107,129,146,155,169][v.quality]:v.quality===3?251:v.quality===2?182:124,T=Math.min(.36,b/Math.max(x,j)),h=Math.max(32,Math.ceil(x*T)),n=Math.max(32,Math.ceil(j*T));q.value.set(1/x,1/j,h,n),M.value.copy(g.matrixWorld).setPosition(0,0,0).multiply(g.projectionMatrixInverse),a.setSize(h*4,n*4);const w=o.getRenderTarget();try{o.setRenderTarget(a),s.visible=!0,o.render(s,g)}finally{s.visible=!1,o.setRenderTarget(w)}},dispose(){a.dispose()}}}const Jt=33.8,Fe=(e,t,c)=>We.smoothstep(e,t,c),me=(e,t)=>e-t*Math.floor(e/t),Qt=[.133,.633,.883,.383],St=new gt(Array.from({length:24},(e,t)=>{const c=t*Math.PI/12;return new I(-12.024+2.02*Math.cos(c),0,12.296+.876*Math.sin(c))}),!0);St.arcLengthDivisions=768;function Ze(e,t){St.getPointAt(me(e,1),t);const c=Math.max(0,(-t.x-12.024)/2.02);t.x+=.549*c*c}function Xt(e,t){const c=e?22:16,l=c/2,o=e?.652:1.063,r=new I,a=new I,f=new I,q=d=>{const m=d+.088-e*.127;Ze(m,r),Ze(m+.037,a),Ze(m-.037,f),a.sub(f).normalize(),e&&(r.x-=.033,r.z+=.131)},M=384,u=[0];q(0);const i=a.clone(),s=r.clone();for(let d=1;d<=M;d++){q(d/M);const m=i.distanceTo(a);u.push(u[d-1]+Math.hypot(s.distanceTo(r),.84*m)),i.copy(a),s.copy(r)}const v=u[M/2],x=u[M];for(let d=0;d<=M;d++)u[d]=l*(d<M/2?u[d]/v:1+(u[d]-v)/(x-v));const j=d=>{const m=me(d,c);let p=0,S=M;for(;p+1<S;){const P=p+S>>1;u[P]<m?p=P:S=P}return(p+(m-u[p])/(u[S]-u[p]))/M},g=96,b=new I,T=Array.from({length:g},(d,m)=>{q(m/g);const p=S=>t(r.x+S*o*a.x,r.z+S*o*a.z);return new I(p(0),p(.337),p(-.347))});function h(d){const m=d*g,p=Math.floor(m),S=m-p,P=1-S,z=P*P*P/6,C=(4-6*S*S+3*S*S*S)/6,_=S*S*S/6,F=1-z-C-_;b.copy(T[me(p-1,g)]).multiplyScalar(z).addScaledVector(T[p%g],C).addScaledVector(T[(p+1)%g],F).addScaledVector(T[(p+2)%g],_)}const n=Qt.map((d,m)=>{const p=m<2,S=m%2===0?.106:-.106,P=p?.334:-.351,z=p?.291:-.298,C=p?.327:-.409,_=Math.hypot(C-z,.381),F=Math.hypot(P-C,.251),U=[],B=Array.from({length:c},(V,X)=>{const E=X%l===0,R=j(X+(E?.683:1)*(d-.5));q(R),U.push(a.clone());const H=P*o,K=r.x+H*a.x-S*o*a.z,Y=r.z+H*a.z+S*o*a.x;return new I(K,t(K,Y),Y)}),k=B.map((V,X)=>{const E=.022*o,R=E*U[X].x,H=E*U[X].z,K=t(V.x+R,V.z+H)-t(V.x-R,V.z-H),Y=t(V.x-H,V.z+R)-t(V.x+H,V.z-R);return new nt(K,Y).multiplyScalar(.5/E)}),y=B.map((V,X)=>{const E=B[(X+1)%c];let R=0;for(let H=1;H<32;H++){const K=H/32,Y=t(V.x+K*(E.x-V.x),V.z+K*(E.z-V.z));R=Math.max(R,(Y-V.y-K*(E.y-V.y))/Math.sin(K*Math.PI))}return Math.max(o*.098,R+o*.053)}),$=new nt,Q=new I,L=new I,A=new I,D=new Se,W=new I;return{hoof:Q,knee:L,contact:D,target:A,heading:W,grade:$,move:(V,X)=>{const E=Math.floor(V-d+.5),R=E+d,H=Math.max(l*Math.floor(R/l),R-.187),K=Math.min(l*(Math.floor(R/l)+1),R+.187),Y=Fe(V,H,K),Z=Math.sin(Y*Math.PI),oe=B[me(E,c)],te=B[me(E+1,c)];A.lerpVectors(oe,te,Y),W.lerpVectors(U[me(E,c)],U[me(E+1,c)],Y).normalize(),$.lerpVectors(k[me(E,c)],k[me(E+1,c)],Y);const G=t(A.x,A.z);A.y=Math.max(A.y+y[me(E,c)]*Z,G),D.set(A.x,A.z,1-Z,1/o);const N=(A.x-r.x)/o,ye=(A.z-r.z)/o;Q.set(N*a.x+ye*a.z-P,(A.y-X)/o-.002,ye*a.x-N*a.z-S);const de=P+Q.x-z,fe=Q.y-.632,be=Q.z,ae=Math.max(.01,Math.hypot(de,fe,be)),se=.5*(1+(_*_-F*F)/(ae*ae)),he=_*_-(se*ae)**2,ce=Math.sqrt(.5*(he+Math.hypot(he,.0046))),re=(p?1:-1)*ce/Math.hypot(de,fe);L.set(z+se*de-fe*re-C,.381+se*fe+de*re,se*be)},x:P,side:S,marks:B}}),w={location:r,forward:a,legs:n,scale:o,terrain:b,t:0,s:0};return Object.assign(w,{update(d){const m=w.t=me(d,Jt),p=w.s=.5*(Fe(m,0,9.91)+Fe(m,15.63,25.496)),S=Fe(m,0,1.87)*(1-Fe(m,8.43,9.91))+Fe(m,15.63,17.21)*(1-Fe(m,23.91,25.496));q(p);const P=p*M,z=Math.min(M-1,Math.floor(P)),C=We.lerp(u[z],u[z+1],P-z);h(p),r.y=b.x+.01*Math.cos(C*Math.PI*4)*S*o;for(const _ of n)_.move(C,r.y)}})}const{clamp:pt,smoothstep:ve}=We,O=(e=0,t=0,c=0)=>new I(e,t,c),ne=Math.sin,ke=Math.cos,Me=[O(.309,.802),O(.397,.965),O(.477,1.124),O(.565,1.294)],Ge=Me[3],Zt=O(.6514,1.33122,0),dt=O(.803,1.211,0),mt=[O(.566,1.342,.071),O(.566,1.342,-.071)],ft=O(-.425,.957,0),en=[-.717,-1.098,-1.013],tn=[.225,.232,.226],nn=Me.slice(0,3).map((e,t)=>{const c=Me[t+1].clone().sub(e);return{angle:Math.atan2(c.y,c.x),length:c.length()}}),on=[[[-.009,.011,54e-5],[-.004,.0149,18e-5],[.003,.0163,1e-5],[.01,.018,6e-5],[.018,.0189,3e-5],[.023,.0174,1e-5],[.028,.0128,-17e-5],[.023,.004,12e-5]],[[-.009,.011,49e-5],[-.004,.0141,13e-5],[.002,.0156,-4e-5],[.009,.018,4e-5],[.016,.0185,8e-5],[.021,.0167,1e-5],[.024,.0119,-14e-5],[.022,.004,1e-4]]];function et(e,t,c,l){return e<t+l?t+Math.max(0,e-t+l)**2/(4*l):e>c-l?c-Math.max(0,c-e+l)**2/(4*l):e}const Le=(e,t,c,l,o)=>o.copy(l).sub(c).applyQuaternion(t).add(e);function an(e,t,c){const{location:l,forward:o,legs:r,scale:a}=c,f=new Float32Array(96),q=f.slice(),M=f.slice(),u=f.slice(),i=O(),s=O(),v=O(),x=new Be,j=new Be,g=new Pt;function b(E,R,H,K){const Y=E*4;K.toArray(f,Y),v.copy(R).applyQuaternion(K).sub(H).multiplyScalar(-.5),j.set(v.x,v.y,v.z,0).multiply(K).toArray(q,Y)}function T(E,R,H,K,Y){const Z=4*E;s.subVectors(H,R),i.subVectors(Y,K);const oe=i.length()/s.length()-1;s.normalize(),i.normalize(),x.setFromUnitVectors(s,i),M[Z]=s.x,M[Z+1]=s.y,M[Z+2]=s.z,M[Z+3]=-s.dot(R),u[Z]=oe*i.x,u[Z+1]=oe*i.y,u[Z+2]=oe*i.z,b(E,R,K,x)}const h=O(),n=new Be,w=O(),d=(E,R)=>Le(h,n,w,E,R),m=(E,R)=>{const H=l.x+a*(E*o.x-R*o.z),K=l.z+a*(E*o.z+R*o.x);return(t(H,K)-l.y)/a},p=new Float32Array(51),S=O(-.295,.794),P=O(.245,.789),z=O(),C=O(),_=O(),F=O(),U=O(),B=O(),k=new Ve,y=new Be;function $(E,R,H,K,Y,Z){U.subVectors(R,E);const oe=Math.max(1e-7,U.lengthSq()),te=.5*(1+(H*H-K*K)/oe),G=Math.sqrt(Math.max(0,H*H-te*te*oe)),N=Y*G/Math.max(.01,Math.hypot(U.x,U.y));Z.copy(E).addScaledVector(U,te),Z.x-=U.y*N,Z.y+=U.x*N}const Q=new Float64Array(4),L=r.map(({x:E,side:R,hoof:H,contact:K,heading:Y,grade:Z},oe)=>{const te=oe<2,G=8+oe*4,N=[O(te?.291:-.314,te?.75:.782,R*.91),O(te?.264:-.232,te?.547:.583,R),O(te?.32:-.409,te?.324:.351,R),O(te?.305:-.367,.083,R),O(E,.002,R)],[ye,de,fe]=[0,1,2].map(ze=>N[ze].distanceTo(N[ze+1])),be=ye+de+fe,ae=O(),se=O(),he=O(),ce=O(),re=O();return()=>{d(N[0],ae),ae.x+=H.x*(te?.203:.134),ae.y+=.043*H.y,ae.z+=H.z*.092,re.copy(N[4]).add(H);const ze=Y.dot(o),Ne=Y.z*o.x-Y.x*o.z;C.set(ze,pt(Z.x,-.48,.48)-.293*(1-K.z),Ne).normalize(),_.set(-Ne,pt(Z.y,-.43,.43),ze),F.crossVectors(_,C).normalize(),_.crossVectors(C,F).normalize();let Ie=0;if(K.z>.812){const qe=on[te?0:1];for(let Te=0;Te<qe.length;Te++){const ie=qe[Te];for(let De=-1;De<=1;De+=2){const Oe=re.x+C.x*ie[0]+_.x*ie[1]*De+F.x*ie[2],J=re.y+C.y*ie[0]+_.y*ie[1]*De+F.y*ie[2],le=re.z+C.z*ie[0]+_.z*ie[1]*De+F.z*ie[2];Ie=Math.max(Ie,m(Oe,le)-J)}}}Q[oe]=Math.max(0,Ie-21e-5)*ve(K.z,.812,.977),re.y+=Q[oe],y.setFromRotationMatrix(k.makeBasis(C,F,_)),Le(re,y,N[4],N[3],ce);const Ye=ae.distanceTo(ce),Ae=be-Ye,$e=.5*(Math.hypot(Ae,.022)-Ae),_e=1+$e/be,Xe=(de+fe)*_e-(Ae+$e)*(te?.628:.528);$(ae,ce,ye*_e,Xe,te?-1:1,se),$(se,ce,de*_e,fe*_e,te?1:-1,he);const Ee=15+oe*9;ae.toArray(p,Ee),se.toArray(p,Ee+3),ce.toArray(p,Ee+6),T(G,N[0],N[1],ae,se),T(G+1,N[1],N[2],se,he),T(G+2,N[2],N[3],he,ce),b(G+3,N[4],re,y)}}),A=Me.map(()=>O()),D=new Be,W=O(),ee=O(),V={outline:{value:p},travel:{value:o},neckStart:{value:A[0]},neckEnd:{value:A[3]},jointTurn:{value:f},jointShift:{value:q},boneAxis:{value:M},boneStretch:{value:u},age:{value:e},breathing:{value:0},blink:{value:0},chew:{value:0},dip:{value:0},attention:{value:0}};function X(E,R,H,K=0){const Y=c.t,Z=Math.max(K,ve(Y,25.69,26.92)*(1-ve(Y,30.56,33.576))),oe=e?0:ve(Y,3.481,4.516)*(1-ve(Y,5.172,6.087)),te=ve(Y,9.664,11.61)*(1-ve(Y,13.83,15.52)),G=E+e*4.617,N=(1-K)*te*(.987+.013*ke(G*3.892)),ye=ne(G*1.913)+.261*ne(G*3.202),de=G+.244*ne(.868*G)-.921,fe=1-ve(Math.abs(de-5.416*Math.round(de/5.416)),.022,.134);V.blink.value=fe,V.breathing.value=ye,V.dip.value=N,V.chew.value=(.5+.5*Math.sin(8.09*G+.31*Math.sin(3.07*G)))**1.27*(.05+.95*ve(Y,10.73,11.59)*(1-ve(Y,16.5,20.37)));const be=(c.terrain.y-l.y)/a,ae=(c.terrain.z-l.y)/a,se=et((be-ae)*1.19,-.147,.156,.032),he=(r[0].hoof.x-r[1].hoof.x)*.047;n.setFromEuler(g.set(.012*ne(G*1.69)+he,-he,se-.032*N,"ZYX")),h.set(.031*N,.339*(be+ae)-.017*N+.0027*ye,he*.46),b(0,w,h,n),d(S,z).toArray(p,0),d(P,z).toArray(p,3);for(const J of L)J();const ce=e&&H?H:R,re=ce.x-l.x,ze=ce.z-l.z,Ne=re*o.x+ze*o.z-.453*a,Ie=ze*o.x-re*o.z,Ye=e?.317:.893,Ae=Math.atan2(Ie,.5*(Ne+Ye+Math.hypot(Ne-Ye,.39))),$e=et(Math.atan2(ce.y-l.y-1.32*a,Math.hypot(Ne,Ie)),-.211,.191,.03),_e=H?.713*Ae:-.629,Xe=Z*(e?_e:.807*Ae)+oe*.647*Ae,Ee=.104*ne(1.537*G)+.057*ne(2.483*G),qe=(.112*ne(.711*G)+.061*ne(G*1.383)+Xe)*(1-.847*N)+N*Ee;V.attention.value=qe;const Te=.104*K+.049*ne(1.724*G)+.018*ye+.056*Z,ie=A[0];d(Me[0],ie),ie.x+=N*.081,ie.y+=N*.026;for(let J=0;J<3;J++){const{angle:le,length:ge}=nn[J],Ue=le+Te+se*.89+N*(en[J]-le-Te-se*.89),st=qe*(.163+.227*J),Tt=ge*(1-N)*(1-.026-e*.142+.024*Z)+tn[J]*N;B.set(ke(Ue)*ke(st),ne(Ue),ke(Ue)*ne(st)),A[J+1].copy(A[J]).addScaledVector(B,Tt)}const De=(.044*ne(G*2.193)+Te-.052+(.063+.644*$e)*Z)*(1-N)-N*(.749+.028*ne(3.117*G));if(D.setFromEuler(g.set(.051*ne(.856*G)*(1-N),-qe,De,"YZX")),Le(A[3],D,Ge,dt,W),N>0){const J=m(W.x,W.z)+.031-.013*e+.008*ke(G*4.253),le=N**7*et(J-W.y,-.123,.168,.061);for(let ge=1;ge<=3;ge++)A[ge].y+=le*ge/3}for(let J=0;J<3;J++)T(1+J,Me[J],Me[J+1],A[J],A[J+1]);x.slerp(D,.161*N+.223*Math.abs(qe)),b(3,Me[2],A[2],x),b(4,Ge,A[3],D),A[0].toArray(p,6),A[3].toArray(p,9),Le(A[3],D,Ge,dt,z).toArray(p,12),Le(A[3],D,Ge,Zt,ee);for(let J=0;J<2;J++){const le=J?-1:1,ge=(.5+.5*ke(3.264*G+1.473*le+.359*ne(2.84*G)))**19,Ue=le*(.397*K+.274*ne(1.236*G+2.24*le)+.227*ke(.701*G+.613*le)+.417*ge);y.setFromEuler(g.set(le*(.004-.261*ge+.129*Z+.064*N),Ue,.086*ne(2.293*G+le)+.176*N,"YZX")).premultiply(D),Le(A[3],D,Ge,mt[J],B),b(5+J,mt[J],B,y)}d(ft,B);const Oe=(.5+.5*ke(1.972*G+.57*ne(G*.734)))**15;y.setFromEuler(g.set(.071*ne(2.134*G)+.347*Oe,.174*Oe,-.059-.392*Oe,"ZYX")).premultiply(n),b(7,ft,B,y)}return{uniforms:V,move:X,eye:ee,support:Q}}const sn=`uniform vec4 jointTurn[24],jointShift[24],boneAxis[24],boneStretch[24];
uniform float age,breathing,blink,chew,dip;
uniform vec3 neckStart,neckEnd;
attribute vec2 patina;
varying vec3 wp,local,N,restN,posed;
flat varying int kind;
varying vec2 st;
vec3 spin(vec4 q,vec3 a){return a+2.*cross(q.xyz,cross(q.xyz,a)+q.w*a);}
void main(){
    vec3 p=position;
    int tag=int(255.*patina.x+.5);
    kind=tag/32;
    int j=tag-32*kind;
    int parent=(j==0||j==7||j>=8&&j%4==0)?0:(j==6?4:j-1);
    st=uv;local=p;restN=normal;
    // Small shape changes before the armature moves. Keep the entire
    // wet eyelid attached to the rim of the corresponding cornea.
    vec3 o=vec3(p.xy,abs(p.z));
    vec3 d=o-vec3(.6514,1.33122,.06099);
    float lid=1.-smoothstep(.019,.041,length(d*vec3(.771,1.,1.)));
    float crease=d.y+.148*d.x+.00061;
    p.y-=lid*blink*crease*.941;
    p.z-=sign(p.z)*lid*blink*.0023;
    float chin=smoothstep(.652,.751,o.x)*(1.-smoothstep(1.211,1.226,o.y));
    p.y-=.0036*chew*chin;
    p.z+=.0021*chew*chin;
    float ribs=(1.-smoothstep(.17,.369,abs(p.x)))*smoothstep(.485,.742,p.y);
    p.z*=1.+.023*ribs*breathing;
    if(age>.5){
        float head=smoothstep(1.093,1.251,p.y);
        p.z*=1.-age*.087*ribs+head*.145;
        p.y+=head*(.12*(p.y-1.298)-.0074);
        p.x+=head*(.083*(p.x-.565)-.057*smoothstep(.617,.817,p.x));
        p.y+=.026*ribs*(1.-smoothstep(.568,.798,p.y));
    }
    // Translation is the dual part multiplied by the conjugate of q.
    float w=patina.y;
    vec4 qa=jointTurn[parent],qb=jointTurn[j];
    float flip=dot(qa,qb)<0.?-1.:1.;
    vec4 q=mix(qa,qb*flip,w);
    float inv=inversesqrt(dot(q,q));
    q*=inv;
    vec4 v=mix(jointShift[parent],jointShift[j]*flip,w)*inv;
    vec3 delta=2.*(q.w*v.xyz-v.w*q.xyz+cross(q.xyz,v.xyz));
    vec3 first=boneStretch[parent].xyz*dot(boneAxis[parent],vec4(p,1.));
    vec3 last=boneStretch[j].xyz*dot(boneAxis[j],vec4(p,1.));
    p=spin(q,p)+delta+mix(first,last,w);
    // A feeding deer stretches the nuchal ligament from the withers
    // to the poll. Straighten the central portion of the neck between
    // those two moving points, retaining each section's lateral radius.
    if(dip>.21&&local.y>.739&&local.x>.177&&local.x<.633){
        vec2 d=local.xy-vec2(.301,.806);
        float station=dot(d,vec2(.552,.834));
        float depth=dot(d,vec2(.834,-.552));
        vec2 axis=normalize(neckEnd.xy-neckStart.xy);
        vec2 centre=mix(neckStart.xy,neckEnd.xy,station/.548);
        float support=-.013*smoothstep(.284,.508,station);
        vec2 surface=centre+(depth+support)*vec2(axis.y,-axis.x);
        float tension=smoothstep(.172,.259,station)*(1.-smoothstep(1.158,1.312,local.y));
        tension*=1.-smoothstep(.551,.633,local.x);
        p.xy=mix(p.xy,surface,.911*tension*smoothstep(.21,.927,dip));
        float crest=(1.-smoothstep(-.088,-.018,depth))*(1.-smoothstep(.071,.125,abs(local.z)));
        crest*=smoothstep(1.127,1.265,local.y)*(1.-smoothstep(1.265,1.392,local.y));
        p.xy+=vec2(.018,.070)*crest*dip*dip*smoothstep(.21,.618,dip);
        // Ease the inner throat and the ridge over the first flexion.
        float inner=smoothstep(-.051,.065,depth);
        float hollow=1.-smoothstep(.0,.045,abs(station-.145));
        float base=1.-smoothstep(.0,.062,abs(station-.192));
        float rise=1.-smoothstep(.0,.084,abs(station-.269));
        p.xy+=mix(vec2(.013*rise-.011*base,-.006*base),vec2(.021,.014)*hollow,inner)*smoothstep(.53,.952,dip);
    }
    // A broad reach from the shoulder supports the middle of the
    // neck. Use posed coordinates to carry the full band of skin.
    float reach=smoothstep(.336,.673,p.x)*(1.-smoothstep(.754,.927,p.x));
    reach*=smoothstep(.213,.404,p.y)*(1.-smoothstep(.637,.913,p.y));
    p.xy+=vec2(.014,.038)*reach*smoothstep(.63,.966,dip);
    posed=p;
    wp=(modelMatrix*vec4(p,1.)).xyz;
    N=normalize(mat3(modelMatrix)*spin(q,normal));
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,rn=`uniform float age,blink,attention;
uniform sampler2D hind,muzzle,nap;
uniform vec3 outline[17],travel;
varying vec3 wp,local,N,restN,posed;
varying vec2 st;
flat varying int kind;

// The canopy atlas describes the static woodland. Add self-shadow
// from the moving limbs, neck and trunk using the solved skeleton.
// Measure distance to each segment in the plane facing the sun.
float penumbra(vec3 origin,vec3 light,vec3 a,vec3 b,float r){
    vec3 u=a-origin,v=b-a;
    vec3 side=v-light*dot(light,v);
    float t=sat(-dot(side,u)/max(1.e-6,dot(side,side)));
    vec3 d=u+t*v;
    float z=dot(d,light);
    float blur=.009+.123*max(.0,z);
    float edge=length(d-light*z);
    float visible=smoothstep(max(0.,r-blur),r+blur,edge);
    return (1.-visible)*smoothstep(.014,r+.045,z)*r/(r+.44*blur);
}
float selfShadow(){
    vec3 l=vec3(dot(travel,valleySun),valleySun.y,travel.x*valleySun.z-travel.z*valleySun.x);
    float shade=penumbra(posed,l,outline[0],outline[1],.149);
    shade=max(shade,penumbra(posed,l,outline[2],outline[3],.079));
    shade=max(shade,penumbra(posed,l,outline[3],outline[4],.047));
    for(int i=5;i<17;i+=3){
        shade=max(shade,penumbra(posed,l,outline[i],outline[i+1],.063));
        shade=max(shade,penumbra(posed,l,outline[i+1],outline[i+2],.026));
    }
    return shade;
}

// Small, rounded scales on the hairless pad. Use an arc around the
// muzzle so the cells follow the lip instead of stretching at the sides.
// The resolving limit is in metres per pixel. Distant views converge to
// the same rough, near-black wet surface.
float nosePrint(vec3 p,float span){
    if(span>.0026)return 0.;
    vec2 uv=vec2(.031*atan(p.z,p.x-.764),p.y);
    vec2 x=uv*vec2(469.,587.);
    vec2 cell=floor(x),localCell=fract(x);
    float a=9.,b=9.;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
        vec2 tile=vec2(i,j);
        vec2 seed=cell+tile;
        vec2 center=.149+.702*vec2(hash(seed),hash(seed.yx+73.));
        vec2 q=localCell-tile-center;
        float distance2=dot(q,q);
        b=min(b,max(a,distance2));
        a=min(a,distance2);
    }
    float rise=smoothstep(.004,.219,sqrt(b)-sqrt(a));
    return (rise-.731)*(1.-smoothstep(.0005,.0026,span));
}

vec3 deerEye(vec3 n,vec3 v){
    vec2 q=st*2.-1.;
    float lid=length(q);
    q.x-=.092*attention*sign(local.z);
    q.y+=.057;
    float r=length(q*vec2(1.,.736));
    float a=atan(q.y,q.x);
    float radial=.691+.158*sin(31.*a+6.*r)+.093*sin(89.*a-3.*r);
    vec3 iris=mix(vec3(.012,.0031,.0017),vec3(.137,.053,.014),sat(-.717*q.y+.257))*radial;
    float pupil=length(vec2(.809*q.x,2.06*q.y));
    vec3 c=mix(vec3(.0019,.0012,.001),iris,smoothstep(.497,.581,pupil));
    c*=1.-.973*smoothstep(.626,.931,r);
    vec3 R=reflect(-v,n);
    float window=.5+.5*sin(R.z*12.+1.7*cos(8.*R.x));
    float crown=smoothstep(-.214,.87,sin(R.x*18.+R.z*4.)+.81*cos(R.z*21.));
    float sky=smoothstep(.03,.472,R.y)*(.171+.47*window+.36*crown);
    float light=pow(sat(dot(R,valleySun)),237.);
    vec3 reflection=vec3(.054,.077,.086)*sky;
    reflection+=vec3(.146,.171,.164)*exp(-469.*sq(R.y-.387))*crown;
    reflection+=vec3(1.,.887,.686)*(2.63*light+.839*exp(-139.*dot(q-vec2(.18,.27),q-vec2(.18,.27))));
    c+=reflection*(1.-smoothstep(.697,1.,r));
    float margin=smoothstep(.813,.889,lid);
    vec3 wet=vec3(.011,.0057,.0031)+vec3(.039,.025,.011)*exp(-741.*sq(lid-.891))*sat(-q.y);
    c=mix(c,wet,margin);
    return mix(c,vec3(.005,.003,.0017),blink);
}
void main(){
    vec3 v=normalize(cameraPosition-wp),n=normalize(N);
    if(dot(n,v)<0.)n=-n;
    vec3 p=vec3(local.xy,abs(local.z));
    bool face=kind==1||kind==6||kind==7;
    bool guard=kind==5||kind==6;
    vec3 donor=face?texture2D(muzzle,st).rgb:texture2D(hind,st).rgb;
    float ink=clamp(dot(donor,vec3(.265,.624,.111))-.433,-.255,.361);
    // G carries the high-frequency down. The red and blue differences
    // encode a short-range visibility integral and the fawn's markings.
    vec3 coat=texture2D(nap,vec2((st.x+(face?1.:0.))*.5,st.y)).rgb;
    float strand=coat.g-.46;
    float cavity=sat((coat.g-coat.r)*2.367);
    float spots=smoothstep(.026,.359,coat.b-coat.g);
    vec2 grainUV=vec2(p.x+.427*p.z,p.y-.231*p.z+p.x*.172);
    float grain=texture2D(humus,grainUV*vec2(2.83,3.92)).r-.5;
    float fleck=grain*.331+strand;
    vec3 pale=vec3(.781,.653,.491);
    vec3 sable=vec3(.025,.011,.0057);
    vec3 buckskin=mix(vec3(.259,.12,.052),vec3(.358,.142,.044),age);
    vec3 base=buckskin;
    float span=max(length(dFdx(local)),length(dFdy(local)));
    float gloss=0.,ear=0.,leather=0.,padDetail=0.;
    if(!face){
        float spine=smoothstep(.868,.984,p.y)*(1.-smoothstep(.012,.108,p.z))*(1.-smoothstep(.1,.368,p.x));
        float tummy=1.-smoothstep(.61,.709,p.y+.034*fleck+.028*sq((p.x-.021)*3.512));
        float belly=tummy*(1.-smoothstep(.121,.257,abs(p.x)));
        float rear=smoothstep(.351,.472,-p.x-.287*p.z-.033*fleck)*smoothstep(.62,.842,p.y);
        float flag=smoothstep(.401,.468,-p.x)*smoothstep(.689,.841,p.y)*(1.-smoothstep(.047,.081,p.z));
        float back=smoothstep(.721,.96,p.y);
        float legs=1.-smoothstep(.507,.714,p.y);
        float inner=legs*(1.-smoothstep(.065,.129,p.z))*(1.-smoothstep(-.24,.151,restN.z*sign(local.z)));
        float joint=smoothstep(.116,.235,abs(p.x))*(1.-smoothstep(.074,.144,p.z));
        joint*=smoothstep(.369,.553,p.y)*(1.-smoothstep(.696,.829,p.y));
        float neck=smoothstep(.886,1.173,p.y)*smoothstep(.222,.492,p.x);
        float bib=smoothstep(-.015,.046,p.x-.467*(p.y-.974)-.429+.029*fleck)*smoothstep(1.017,1.206,p.y);
        float shoulder=1.-smoothstep(.1,.23,length((p.xy-vec2(.264,.781))*vec2(1.369,1.)));
        base*=.969+.093*smoothstep(-.368,.117,p.x)-.117*back-.087*shoulder;
        base=mix(base,vec3(.107,.055,.028),.628*spine);
        base=mix(base,vec3(.204,.096,.041),legs*.687);
        base=mix(base,vec3(.2,.101,.046),neck*.603);
        base=mix(base,pale,.844*max(max(belly,rear),max(inner*.287,bib*.637)));
        float edge=smoothstep(.039,.062,p.z-.012*fleck);
        float lower=1.-smoothstep(.739,.805,p.y+.024*fleck);
        float white=max(max(edge,lower),smoothstep(.076,.58,restN.x+.17*fleck));
        vec3 tail=mix(buckskin*.813,pale*.937,white);
        base=mix(base,tail,flag);
        if(age>.5)base=mix(base,pale,.912*spots*(1.-smoothstep(.196,.312,p.x)));
        float hoof=1.-smoothstep(.031,.048,p.y+.007*fleck);
        base=mix(base,vec3(.037,.024,.017),hoof*.973);
        gloss=.159*hoof;
        // The source UV charts do not cover the deepest parts of
        // the leg creases. Use the procedural down through these folds.
        base*=1.+ink*1.471*(1.-joint)*(1.-.71*flag);
        base*=1.-.191*joint;
        cavity=mix(cavity,.167,joint*.583);
    }else{
        vec3 d=p-vec3(.6514,1.33127,.06135);
        vec2 eye=vec2(dot(d,vec3(.919,-.12,-.378))/.01791,
                      dot(d,vec3(.093,.988,.105))/.01183+.11);
        float radius=length(eye);
        float edge=smoothstep(.025,.058,p.z);
        float orbital=edge*(1.-smoothstep(1.001,1.439,radius+.235*fleck));
        float socket=edge*(1.-smoothstep(1.3,2.49,radius+.571*fleck));
        float cheek=1.-smoothstep(1.214,1.293,p.y+.012*fleck+.231*(p.x-.644));
        float ridge=smoothstep(1.268,1.399,p.y-.117*(p.x-.65));
        float bridge=1.-smoothstep(.017,.059,p.z+.045*(1.328-p.y));
        float crown=bridge*ridge*(1.-smoothstep(.618,.726,p.x));
        ear=smoothstep(.066,.104,p.z+.125*(p.y-1.385))*smoothstep(1.332,1.393,p.y);
        base*=.876-.141*ridge-.047*crown;
        float blaze=bridge*(1.-smoothstep(1.321,1.382,p.y))*smoothstep(.627,.695,p.x);
        base=mix(base,vec3(.394,.19,.083),blaze*.314);
        base=mix(base,vec3(.61,.448,.285),max(.782*cheek,.502*socket*(1.-smoothstep(.97,2.37,eye.y))));
        float rear=1.-smoothstep(.554,.624,p.x);
        float bib=smoothstep(-.015,.046,p.x-.467*(p.y-.974)-.429+.029*fleck);
        base=mix(base,mix(vec3(.2,.101,.046),pale,.537*bib),rear*(1.-smoothstep(1.221,1.292,p.y)));
        base=mix(base,sable,.923*orbital);
        float tear=length((p.xy-vec2(.674,1.318)+.003*fleck)*vec2(68.,119.));
        base=mix(base,sable,edge*.841*(1.-smoothstep(.268,.921,tear)));
        base=mix(base,sable,smoothstep(.672,.73,p.x+.019*fleck)*smoothstep(1.234,1.302,p.y)*.397);
        float lipLine=1.2229-.168*(p.x-.741)+.0023*sin((p.x-.728)*61.);
        float chin=(1.-smoothstep(.0,.021,p.y-lipLine+.008*fleck))*smoothstep(.665,.754,p.x);
        base=mix(base,pale,.894*chin);
        float snip=(1.-smoothstep(1.237,1.263,p.y+.01*fleck))*smoothstep(.723,.777,p.x+.012*fleck);
        base=mix(base,pale,.592*snip);
        base*=1.+ink*.96;
        float lip=1.-smoothstep(.00091,.0033,abs(p.y-lipLine));
        base*=1.-.882*lip*smoothstep(.721,.743,p.x);
        float pad=smoothstep(.772,.791,p.x+.129*p.z+.271*(p.y-1.232)+.004*fleck);
        pad*=smoothstep(1.211,1.223,p.y-.174*p.z);
        vec3 delta=p-vec3(.7946,1.2474,.0234);
        vec2 oval=vec2(dot(delta,vec3(-.662,0.,.75)),dot(delta,vec3(-.262,.931,-.23)));
        oval.y+=.216*oval.x;
        float r=length(oval*vec2(96.,177.));
        float nostril=(1.-smoothstep(.527,1.019,r))*smoothstep(.009,.019,p.z);
        float welt=1.-smoothstep(.11,.43,abs(r-1.079));
        if(pad>.0)padDetail=nosePrint(p,span);
        vec3 nose=vec3(.024,.0189,.0165)*(.989+.693*grain+.617*welt+.46*padDetail);
        base=mix(base,nose,pad);
        base=mix(base,vec3(.0014,.00069,.00049),nostril);
        leather=pad*(1.-nostril);
        gloss=.174*leather;
        // A warm, translucent pinna. Work in the two resting ear axes
        // so the bands of down follow the rim through each swivel.
        vec3 shellPoint=p-vec3(.566,1.35,.079);
        float lengthwise=dot(shellPoint,vec3(-.275,.765,.583));
        float pinnaOffset=dot(shellPoint,vec3(-.158,-.634,.757))+.013-.011*smoothstep(.121,.207,lengthwise);
        float spanAcross=.011+.032*sqrt(sat(1.-sq((lengthwise-.106)/.102)));
        float width=pinnaOffset/spanAcross;
        vec2 comb=vec2(pinnaOffset*(1.+2.61*lengthwise)+.0024*sin(37.*lengthwise),lengthwise+.32*pinnaOffset);
        float silk=texture2D(humus,comb*vec2(6.17,.764)).r-.472;
        if(ear>0.){
            float inside=smoothstep(-.12,.694,restN.x);
            float rolled=1.-smoothstep(.068,.446,abs(restN.x));
            float tip=smoothstep(.167,.21,lengthwise+.007*fleck);
            float roots=1.-smoothstep(.013,.126,lengthwise);
            float radial=abs(width)+.329*silk+.237*fleck;
            float tuft=smoothstep(.226,.91,radial+.74*ink);
            float warm=smoothstep(-.182,.256,.78*silk+.316*fleck+.673*ink);
            vec3 down=mix(vec3(.237,.104,.068),pale,tuft*.58+.371*warm);
            down*=1.-.481*roots*(1.-tuft);
            vec3 shell=mix(vec3(.154,.071,.033),down,inside);
            shell=mix(shell,sable,.61*tip*(1.-.583*inside));
            shell=mix(shell,sable,.827*rolled);
            shell*=1.+.651*ink+1.391*silk;
            base=mix(base,shell,ear);
        }
    }
    vec3 dx=dFdx(wp),dy=dFdy(wp);
    vec3 ra=cross(dy,n),rb=cross(n,dx);
    float det=dot(dx,ra);
    float slope=mix(strand+.286*grain,.19*padDetail+.216*grain,leather);
    vec3 gradient=sign(det)*(ra*dFdx(slope)+rb*dFdy(slope));
    float height=mix(face?.000679:.00161,.00073,leather);
    if(!guard)n=normalize(n-gradient*(height/max(1.e-9,abs(det))));
    base*=exp2(clamp(1.62*strand+.457*grain,-.717,.543));
    if(guard)base*=1.097;
    float limbShade=selfShadow();
    float key=sunMask(wp,1.26)*(1.-.969*limbShade);
    float top=sat(n.y*.5+.5);
    float nl=dot(n,valleySun);
    float rim=pow(1.-sat(dot(n,v)),2.67);
    float forward=sat(dot(-v,valleySun));
    float diffuse=sat((nl+.111)/1.111);
    float shade=.71+.29*smoothstep(.029,.645,p.y);
    vec3 sky=skyColor*(.259+.835*top);
    vec3 bounce=vec3(.133,.089,.051)*(.536+.37*(1.-top)+.497*sat(n.z));
    float ambient=(1.-.883*cavity)*(1.-.128*limbShade);
    vec3 c=base*((sky+bounce)*ambient+keyColor*(key*diffuse*(1.-.709*cavity)))*shade;
    float backlight=pow(forward,2.61);
    vec3 halo=vec3(1.,.647,.369)*(.057+backlight)*(.34+.66*sat(nl+.381));
    float edge=(.711+1.11*key)*rim*(.899+fleck*.61);
    c+=edge*halo*(1.-gloss)*(1.-.681*cavity);
    if(face)c+=ear*vec3(.169,.066,.029)*(.35*key+backlight)*sat(.41-nl);
    vec3 halfV=normalize(v+valleySun);
    float glimmer=pow(sat(dot(n,halfV)),38.);
    c+=gloss*(.206*rim+.753*glimmer*key);
    if(leather>.0){
        vec3 r=reflect(-v,n);
        float clearing=.45+.55*smoothstep(-.28,.68,sin(6.*r.x)+.48*cos(7.*r.z));
        float blue=smoothstep(-.014,.422,r.y)*clearing;
        float wet=.41+.39*rim+.23*padDetail;
        c+=leather*wet*(vec3(.034,.047,.054)*blue+.239*glimmer*key);
    }
    if(kind==2)c=deerEye(n,v);
    if(kind==3)c=vec3(.0059,.0019,.0013);
    if(kind==4)c=vec3(.0061,.0027,.0016)+.164*halo;
    if(kind==7)c=mix(c,vec3(.057,.039,.022),.647)+.146*halo;
    gl_FragColor=vec4(forestAir(c,wp,7.),1.);
}
`;async function ln(e){const t=async r=>{const a=await kt(e.asset("forest/"+r+".webp"),!1,(e.quality===0?512:1024)*(r==="nap"?2:1));return a.name="Whitetail / "+r,a.anisotropy=Math.min(e.quality>=2?4:1,e.renderer.capabilities.getMaxAnisotropy()),{value:a}},[c,l,o]=await Promise.all([t("hind"),t("muzzle"),t("nap")]);return{hind:c,muzzle:l,nap:o}}function cn(e,t,c,l,o,r){const a=o.tracks.value,f=o.deer.value;t.geometry.boundingSphere=new ot(new I(.183,.767,0),1.474);const q=new I,M=[0,1].map(u=>{const i=Xt(u,c),{legs:s,location:v,forward:x,scale:j}=i,g=an(u,c,i),b=new we(t.geometry,new pe({uniforms:{...o,...r,...g.uniforms},vertexShader:sn,fragmentShader:l+rn,side:Ce}));return b.name=u?"Fawn":"Doe",b.userData.eye=g.eye,b.scale.setScalar(j),b.renderOrder=1,e.add(b),T=>{if(b.visible=(u===0||He(T.loop,3)===2)&&T.u>.084&&T.u<.942,!b.visible){f[u].set(0,0,0,0);return}const h=T.time+T.loop*3.94-u*1.731;i.update(h),b.position.copy(v),f[u].set(v.x,v.z,x.x/j,x.z/j),b.rotation.y=-Math.atan2(x.z,x.x);for(let n=0;n<4;n++)a[u*4+n].copy(s[n].contact);g.move(h,T.camera.position,q,o.alertness.value),u||q.copy(g.eye).multiplyScalar(j).applyQuaternion(b.quaternion).add(v)}});return u=>{for(const i of M)i(u)}}const At="uniform vec4 impact; uniform float pluck; vec3 flex(vec3 p,float t){float wind=sin(p.z*2.7+p.x*1.77+t*1.15)+.43*sin(p.z*8.6+p.y*7.8+t*.77);if(pluck>.0){float d=length(p-impact.xyz);wind+=pluck*(1.-smoothstep(.13,.337,d))*sin(d*15.1-19.*impact.w)*3.46;}return p+vec3(.0031,0.,.008)*wind;}";function pn(e,t,c,l,o){const{center:r,right:a,up:f,spokes:q}=c,M=a.clone().cross(f).normalize(),u=new Ve().makeBasis(a,f,M).setPosition(r),i=u.clone().invert(),s=q.map(m=>m.clone().applyMatrix4(i).normalize()),v=t.getAttribute("patina"),x=t.getAttribute("position"),j=t.getAttribute("uv"),g=Array.from({length:8},()=>new I),b=g.map(()=>0),T=new I;for(let m=0;m<j.count;m++){const p=Math.round(v.getY(m)*255)-8;p>=0&&j.getY(m)>.999&&(g[p].add(T.fromBufferAttribute(x,m)),b[p]++)}const h=g.map((m,p)=>(m.multiplyScalar(1/b[p]),s.reduce((P,z)=>P.dot(m)>z.dot(m)?P:z).clone().multiplyScalar(m.length()).sub(m))),n={value:1},w=new pe({uniforms:{...o,impact:o.webHit,anchor:{value:h},growth:n},vertexShader:`
      attribute vec2 patina;
      uniform float forestTime,growth;
      uniform vec3 anchor[8];
      varying vec3 wp,local,n;
      varying vec2 st;
      varying float part;
      ${At}
      void main(){
        part=floor(patina.y*255.+.5);
        st=uv;
        local=position;
        float grip=0.;
        if(part>=8.){
          grip=smoothstep(.37,1.,st.y);
          local+=anchor[int(part)-8]*grip;
          float k=sin(2.668*forestTime+part*4.13);
          local.z+=.413*sin(st.y*3.14159)*k;
        }
        float quiet=sin(1.46*forestTime)+.21*cos(forestTime*3.17);
        local+=vec3(.231,.39,.326)*quiet*(1.-grip);
        wp=flex((modelMatrix*vec4(local*(.001*growth),1.)).xyz,forestTime);
        n=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,fragmentShader:l+`
      uniform sampler2D bark;
      varying vec3 wp,local,n;
      varying vec2 st;
      varying float part;
      void main(){
        vec3 N=normalize(n);
        vec3 v=normalize(cameraPosition-wp);
        float dust=texture2D(humus,st*vec2(.731,.37)).r;
        float mottling=texture2D(bark,local.xy*vec2(.127,.091)).r;
        vec3 brown=vec3(.177,.054,.017);
        vec3 amber=vec3(.656,.218,.051);
        vec3 cream=vec3(.923,.711,.319);
        vec3 c=brown;
        if(part<.5){
          float flank=abs(local.x)+.34*dust+.493*(mottling-.51);
          float mark=abs(sin(2.51*local.y+.97*dust+.616*mottling));
          float line=(1.-smoothstep(.281,.961,flank))*(1.-smoothstep(8.7,9.18,local.y));
          float spot=1.-smoothstep(.127,.39,mark*.27+abs(flank-1.1)*.147);
          float bar=1.-smoothstep(.14,.817,abs(local.y-6.98));
          c=mix(amber,brown,smoothstep(.611,2.79,flank-.447*mark));
          c=mix(c,cream,max(max(.714*spot,line),bar)*smoothstep(6.1,7.12,local.z));
        }else if(part>1.5&&part<2.5)c=vec3(.016,.009,.004);
        else if(part>7.5){
          float band=cos(37.*st.y+.48*sin(11.4*st.y));
          c=mix(vec3(.049,.018,.009),amber,smoothstep(-.27,.61,band));
        }
        float light=sunMask(wp,.73);
        c*=.337+.612*dust+.547*mottling;
        c*=vec3(.568,.427,.221)+skyColor*(.69+.283*N.y)+keyColor*light*sat(dot(N,valleySun));
        c+=vec3(.541,.263,.082)*sq(1.-sat(dot(v,N)))*(.441+.538*light);
        float gloss=pow(sat(dot(N,normalize(v+vec3(-.344,.646,.663)))),54.);
        c+=gloss*vec3(.553,.414,.231);
        gl_FragColor=vec4(c,1.);
      }`}),d=new we(t,w);return d.name="Orb weaver",d.matrixAutoUpdate=!1,d.matrix.copy(u),d.matrixWorldNeedsUpdate=!0,d.frustumCulled=!1,e.add(d),m=>{const p=m.camera.position.distanceTo(r);n.value=1-Ke(2.29,4.18,p),d.visible=n.value>.005}}function dn(e,t,c,l,o){const r=Qe(55393),a=[],f=[],q=[],M=(n=0,w=0,d=0)=>new I(n,w,d),u=(n,w)=>w.push(n.x,n.y,n.z),i=(n,w,d=a)=>{u(n,d),u(w,d)},s=[],v=[];function x(n,w,d,m){const p=n.distanceTo(w),S=M(Math.cos(m*2.468),0,Math.sin(m*2.468)),P=F=>F>1?w.clone().lerp(d,(F-1)*7):n.clone().lerp(w,F).addScaledVector(S,.039*p*Math.sin(F*Math.PI)),z=(F,U,B)=>{u(F,q),u(U,v),s.push(B)};let C=[],_=[];for(let F=0;F<=8;F++){const U=F/7,B=P(U),k=P(U+.003).sub(P(U-.003)).normalize(),y=S.clone().cross(k).normalize(),$=k.clone().cross(y).normalize(),Q=17e-5+.00217*Math.pow(1-F/8,.717),L=[],A=[];for(let D=0;D<5;D++){const W=D*2*Math.PI/5,ee=y.clone().multiplyScalar(Math.cos(W)).addScaledVector($,Math.sin(W));L.push(ee),A.push(B.clone().addScaledVector(ee,Q))}if(F)for(let D=0;D<5;D++){const W=(D+1)%5,ee=(F-1)/8,V=F/8;z(C[D],_[D],ee),z(C[W],_[W],ee),z(A[D],L[D],V),z(C[W],_[W],ee),z(A[W],L[W],V),z(A[D],L[D],V)}C=A,_=L}for(let F=0;F<3;F++){const U=2.399*F+m*2.468,B=M(Math.cos(U),0,Math.sin(U)),k=M(-B.z,0,B.x),y=.13+.193*F,$=P(y),Q=(.487-.076*F)*p,L=(A,D)=>{const W=$.clone().addScaledVector(B,A*A*Q*.291);W.y+=Q*(1.116*A-.397*A*A*A);const ee=.0041*Math.sin(.127+2.99*A);return W.addScaledVector(k,ee*D),W.y-=.0014*Math.abs(D),W};for(let A=0;A<6;A++)for(let D=-1;D<1;D++){const W=A/6,ee=(A+1)/6,V=B.clone().addScaledVector(k,-.37*D);V.y=.633*W;const X=.211+.378*W;z(L(W,D),V,X),z(L(W,D+1),V,X),z(L(ee,D),V,X),z(L(ee,D),V,X),z(L(W,D+1),V,X),z(L(ee,D+1),V,X)}}}function j(n,w,d,m,p){const S=M(Math.cos(p),0,Math.sin(p)),P=M(-.073,1,.183),z=M(n,c(n,w)+d,w),C=(y,$)=>z.clone().addScaledVector(S,Math.cos(y)*$).addScaledVector(P,Math.sin(y)*$),_=23+Math.round(r()*9),F=[];for(let y=0;y<_;y++){const $=2*Math.PI*(y+.16*r())/_,Q=m*(.84+.115*Math.sin($*5.19)+.114*r()),L=C($,Q);if(F.push(L),y%6===2){const A=C($,Q*(1.508+r()*.621));i(L,A);const D=A.clone().add(M((r()-.5)*.237,0,(r()-.5)*.23));Math.sin($)>0&&(D.addScaledVector(S,Math.sign(Math.cos($))*(.151+.36*(1-Math.abs(Math.cos($))))),D.addScaledVector(S.clone().cross(P),-.179)),D.y=c(D.x,D.z)-.041;const W=A.clone().addScaledVector(A.clone().sub(D).normalize(),.093+r()*.082);x(D,A,W,y)}}const U=18+Math.round(r()*7),B=F.map(()=>z);let k=z.clone();for(let y=0;y<U*_;y++){const $=(y+1)/(U*_),Q=.053+.946*Math.pow($,1.188),L=z.clone().lerp(F[y%_],Q);i(B[y%_],L),B[y%_]=L;const A=k.clone().lerp(L,.51);A.y-=m*$*(.003+.009*r()),r()>.061&&(i(k,A),i(A,L)),r()>.61&&u(A,f),k=L}for(let y=0;y<_;y++)i(B[y],F[y]),i(F[y],F[(y+1)%_]);return{center:z,right:S,up:P,spokes:F}}const g=j(-1.26,17.971,.619,.204,.346);j(-3.887,15.372,.817,.236,-.771),j(3.912,29.81,.913,.231,.344);const b=pn(e,l,g,o,t),T={value:540},h=[a,f,q].map((n,w)=>{const d=new je;d.setAttribute("position",new xe(n,3)),w===2&&(d.setAttribute("normal",new xe(v,3)),d.setAttribute("sheath",new xe(s,1)));const m=new pe({side:Ce,forceSinglePass:!0,uniforms:{impact:t.webHit,pluck:t.pluck,forestTime:t.forestTime,mirrorPass:t.mirrorPass,height:T,kind:{value:w}},transparent:!0,depthWrite:!0,blending:w===2?jt:at,vertexShader:`
        uniform float forestTime,mirrorPass,height,kind;
        varying float gain,bend;
        varying vec3 straw;
        attribute float sheath;
        ${At}
        void main(){
          vec3 p=flex(position,forestTime);
          vec4 v=viewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*v;
          float dist=max(.02,length(cameraPosition-p));
          gain=(1.-smoothstep(2.,5.7,dist))*(1.-mirrorPass);
          if(kind<1.5)gain*=1.-.391*smoothstep(1.031,2.94,dist);
          float bead=.46+.54*fract(dot(position,vec3(24.17,9.31,5.133)));
          // Convert the drop diameter to pixels at the current focal
          // length, including the much narrower lens used in Explore.
          float footprint=.00108*bead*height*projectionMatrix[1][1]/max(.02,-v.z);
          gl_PointSize=clamp(1.19+footprint,1.,52.);
          vec3 viewer=normalize(cameraPosition-p);
          bend=.59+.71*abs(dot(viewer,normalize(vec3(.474,.51,.73))));
          float flare=.67+.33*sin(dot(position,vec3(35.7,47.3,-18.34))+.67*forestTime);
          bend*=flare;
          if(pluck>.0) {
            float d=length(position-impact.xyz);
            float wave=exp(-133.*pow(abs(d-.771*impact.w),2.));
            bend*=1.+(.73+3.56*wave)*pluck;
          }
          straw=mix(vec3(.033,.061,.014),vec3(.207,.138,.047),sheath);
          straw*=.617+.41*abs(dot(normal,vec3(-.682,.347,-.61)))+.417*flare;
        }`,fragmentShader:`
        uniform float kind;
        varying float gain,bend;
        varying vec3 straw;
        void main(){
          if(gain<.013)discard;
          if(kind<.5)gl_FragColor=vec4(vec3(.939,.897,.819),.137*bend*gain);
          else if(kind<1.5){
            vec2 q=gl_PointCoord*2.-1.;
            float r=dot(q,q);
            float edge=1.-smoothstep(.651,1.04,r);
            if(r>1.04)discard;
            float rim=smoothstep(.347,.794,r);
            vec2 spot=q+vec2(.254,.234);
            vec2 point=q-vec2(.147,.537);
            float sparkle=exp(-dot(spot,spot)*9.1);
            float reflected=exp(-dot(point,point)*15.);
            vec3 c=vec3(.927,.83,.672)*(1.14*sparkle+.577*reflected)+vec3(.504,.738,1.)*(.309*rim+.033);
            gl_FragColor=vec4(c,gain*bend*edge);
          }else gl_FragColor=vec4(straw,gain*.961);
        }`}),p=w===1?new Je(d,m):w===2?new we(d,m):new Vt(d,m);return p.name=["Orb silk","Condensation","Rushes"][w],p.renderOrder=10,e.add(p),p});return n=>{T.value=n.height,b(n);for(const w of h)w.visible=n.u>.29&&n.u<.764}}const mn=[[[-.07,1.39,26.76],[-2.91,1.01,22.84],[-7.4,1.27,20.11],[-13.55,1.69,17.21],[-15.94,2.28,16.73],[-17.61,3.09,17.82],[-16.98,3.54,19.47],[-14.64,3.09,20.18],[-11.7,2.37,19.32],[-7.11,1.62,20.38],[-2,1.88,25.67],[1.89,2.06,31.61],[4.09,2.37,37.18],[3.41,2.81,41.7],[4.71,3.2,43.51],[6.64,3.06,42.54],[6.81,2.19,40.81],[5.27,1.87,38.63],[3.18,1.37,34.17],[2.17,1.62,29.38]],[[4.19,4.71,42.53],[2.81,3.6,36.27],[.731,1.63,28.62],[-3.23,1.02,22.19],[-6.9,1.73,19.84],[-9.424,2.03,19.18],[-10.75,2.321,20.81],[-9.41,2.15,22.46],[-7.35,1.91,22.43],[-4.68,1.247,22.421],[-1.48,1.197,22.986],[.507,1.514,24.29],[1.092,1.457,27.487],[1.934,1.53,31.691],[4.76,1.07,39.41],[4.28,1.47,46.22],[2.688,1.87,50.47],[1.897,2.65,53.54],[2.61,3.647,55.12],[4.587,4.26,55.48],[5.547,4.621,54.083],[5.153,4.651,51.76]]];function fn(e,t){const c=mn[e],l=new gt(c.map(n=>new I(...n)),!0);l.arcLengthDivisions=c.length*48;const o=e===1?7.935:8.69646,r=e===1?10:c.length-1,a=l.getLengths()[r*48]/l.getLength()-(e===1?49.419:49.369)/o,f=new I,q=new I,M=(n,w)=>{l.getPointAt(He(n-.0056,1),f),l.getPointAt(He(n+.0056,1),q),w.subVectors(q,f).normalize()},u=l.getLength()/o,i=new I,s=new I,v=new I,x=new I,j=new Ve,g=new I(0,1,0),b=512,T=new Float32Array(b),h=new Float32Array(b);for(let n=0;n<b;n++)M(n/b,i),M(n/b+.017,x),s.crossVectors(i,g).normalize(),T[n]=We.clamp(Math.atan2(u*x.dot(s),9.81*o*.017),-1.16,1.16);for(let n=0;n<b;n++){let w=0,d=0;for(let m=-17;m<=17;m++){const p=Math.exp(-.5*(m/5.81)**2);w+=T[He(n+m,b)]*p,d+=p}h[n]=w/d}return(n,w)=>{const d=n+w*.371,m=He(d/o+a,1);l.getPointAt(m,t.position),M(m,i),s.crossVectors(i,g).normalize(),v.crossVectors(s,i).normalize();const p=Math.floor(m*b),S=We.lerp(h[p],h[(p+1)%b],m*b-p);s.applyAxisAngle(i,S),v.applyAxisAngle(i,S),t.quaternion.setFromRotationMatrix(j.makeBasis(i,v,s));const P=d*(e===0?35.3:39.71)+Math.sin(d*4.7)+e,z=.131+.869*We.smoothstep(Math.cos(4.61*d+e)-.45*Math.sin(d*3.91)+.48*Math.abs(S),-.74,.113);return t.position.y+=.018*z*Math.sin(P+1.39),{glide:z,pulse:P,duration:o}}}const hn=`attribute vec2 patina;
uniform float pulse,glide;
varying vec3 wp,normalV,loc;
varying float shade;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
    vec3 p=position,n=normal;
    shade=patina.y;
    if(patina.x>.5){
        float side=sign(p.z);
        float radius=abs(p.z);
        float openWing=smoothstep(.01,.081,radius);
        float fingers=smoothstep(.073,.15,radius);
        float angle=.062+.836*sin(pulse-fingers*.441)*glide-.072*fingers;
        angle+=.219*sin(pulse*2.-.4)*glide*openWing;
        p.z=side*(radius-.011);
        p.yz=rot(-side*angle)*p.yz;
        p.z+=side*.011;
        n.yz=rot(-side*angle)*n.yz;
        p.x+=.021*sin(pulse+1.1)*glide*openWing;
    }else if(patina.x>.071){
        p.y+=smoothstep(.033,.109,-p.x)*sin(pulse*.31)*.011;
    }
    loc=p;
    wp=(modelMatrix*vec4(p,1.)).xyz;
    normalV=normalize(mat3(modelMatrix)*n);
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,vn=`varying vec3 wp,normalV,loc;
varying float shade;
uniform float kin;
void main(){
    vec3 n=normalize(normalV);
    vec3 view=normalize(cameraPosition-wp);
    float rim=pow(1.-sat(abs(dot(n,view))),3.);
    vec3 breast=vec3(.713,.597,.394);
    vec3 mantle=vec3(.026,.047,.073);
    vec3 throat=mix(vec3(.437,.114,.039),vec3(.523,.372,.241),kin);
    vec3 feather=vec3(.027,.031,.038);
    if(shade<.09)feather*=.162;
    else if(shade<.37){
        float collar=smoothstep(.017,.039,loc.x);
        float bib=1.-smoothstep(-.013,.003,loc.y-.143*loc.x);
        feather=mix(mantle,mix(breast,throat,collar),bib);
    }else if(shade<.91){
        if(n.y<0.)n=-n;
        float lead=1.-smoothstep(.518,.712,shade);
        feather=mix(vec3(.069,.079,.083),mantle,lead);
        feather*=.718+.282*abs(sin(loc.z*796.+loc.x*142.));
        if(view.y<-.071)feather*=vec3(2.9,2.86,2.21);
    }else feather=vec3(2.9);
    float sun=sunMask(wp,1.25);
    float key=sat(dot(n,valleySun));
    vec3 c=feather*(skyColor*(.94+.53*n.y)+keyColor*sun*(.37+key));
    c+=rim*vec3(.229,.174,.113)*sun;
    gl_FragColor=vec4(forestAir(c,wp,5.),1.);
}
`;function un(e){return(t,c,l)=>{const o=[0,1].map(r=>{const a={value:0},f={value:1},q=new pe({uniforms:{...l,kin:{value:r},pulse:a,glide:f},vertexShader:hn,fragmentShader:c+vn,side:Ce}),M=new we(e.geometry,q);M.name="Bank swallow "+(r+1),M.scale.setScalar(r===1?.94:1.11),t.add(M);const u=fn(r,M);return i=>{const s=u(i.time,i.loop);a.value=s.pulse,f.value=s.glide,M.visible=i.u>-.003&&i.u<.908}});return r=>{for(const a of o)a(r)}}}function yn(e,t,c,l){const o=Qe(186821),r=t.quality<2?3:1,a=[],f=[];for(let s=0;s<5089/r;s++){const v=o()<.036,x=v?.27+o()*1.65:.11+o()**1.72*7.7;a.push((o()-.53)*23,x,4.73+o()*48),f.push(o(),o(),v?1:0)}const q=new je;q.setAttribute("position",new xe(a,3)),q.setAttribute("key",new xe(f,3));const M={value:960},u=new pe({uniforms:{...l,resolution:M},transparent:!0,depthWrite:!1,blending:at,vertexShader:`
      uniform float forestTime,cycle,resolution;
      attribute vec3 key;
      varying vec3 wp;
      varying float gain,wing;
      void main(){
        vec3 p=position;
        float t=forestTime+11.3*cycle;
        float phase=key.x*6.2831+key.y*12.64;
        wing=key.z;
        float k=phase+t*(.431+.357*key.x);
        vec3 flow=vec3(sin(k),.26*cos(1.46*k+phase),.81*sin(.61*k+phase));
        vec3 jitter=vec3(sin(8.04*k),cos(7.45*k+phase),sin(4.31*k+phase));
        p+=flow*.634+wing*jitter*.172;
        wp=p;
        vec4 v=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        float dist=max(.02,-v.z);
        float size=resolution*(.0014+.0048*key.x+.0068*wing)/dist;
        gl_PointSize=clamp(size+.71,1.,10.);
        float flicker=wing>.5?.36+.64*abs(cos(61.71*k)):1.;
        gain=smoothstep(.287,1.38,dist)*(1.-smoothstep(4.,16.,dist))*flicker;
        gain*=min(1.,size)*(.22+.78*key.y);
      }`,fragmentShader:c+`
      varying vec3 wp;
      varying float gain,wing;
      void main(){
        if(mirrorPass>.5||gain<.02)discard;
        vec2 st=gl_PointCoord-.5;
        st.y*=1.+.58*wing;
        float radial=1.-smoothstep(.017,.251,dot(st,st));
        float light=.099+.838*sunMask(wp,2.08);
        vec3 color=vec3(1.84,1.44,.73)*(1.+.69*wing);
        gl_FragColor=vec4(color,gain*radial*light);
      }`}),i=new Je(q,u);return i.renderOrder=9,i.name="Pollen and midges",e.add(i),s=>{M.value=s.height,i.visible=s.u>.096&&s.u<.993}}function gn(e,t,c,l,o){const r=e.renderer,a=new ut(1,1,{type:r.extensions.has("EXT_color_buffer_float")?yt:xt,minFilter:Re,magFilter:Re,generateMipmaps:!1,depthBuffer:!0});a.texture.name="Ford / mirrored grove";const f=new Ct,q=new I,M=new I,u=new I(0,1,0),i=new Nt,s=new Se,v=new Se,x=t.children.filter(g=>/^(sedge|litter|stars|fungi|fern|sword|slate3|spray|barkFir|barkSpare|Trail through first snow|Flurries in the stand|rime)/.test(g.name));for(const g of x)g.userData.landOnly=!0;const j=[];return{update(g,b){const T=Ke(.31,.391,g.u)*(1-Ke(.586,.655,g.u));if(o.mirrorAmount.value=T,T<1e-5)return;b(g,!0);const h=(g.live?[291,368,442,492,536,608]:[291,398,586,754,1140,1700])[g.quality],n=Math.min(.647,h/Math.max(g.width,g.height));a.setSize(Math.max(2,Math.round(g.width*n)),Math.max(2,Math.round(g.height*n)));const w=g.camera;if(f.copy(w),f.position.y=-.86-w.position.y,q.copy(w.position).add(w.getWorldDirection(M)),q.y=-.86-q.y,f.up.copy(u).applyQuaternion(w.quaternion),f.up.y*=-1,f.lookAt(q),f.updateMatrixWorld(),g.live&&f.position.y<-.425){i.set(u,.425).applyMatrix4(f.matrixWorldInverse);const S=i.normal;v.set(S.x,S.y,S.z,i.constant),s.set(Math.sign(S.x),Math.sign(S.y),1,1).applyMatrix4(f.projectionMatrixInverse);const P=v.dot(s);if(P>1e-4){v.multiplyScalar(2/P);const z=f.projectionMatrix.elements;z[2]=v.x-z[3],z[6]=v.y-z[7],z[10]=v.z-z[11],z[14]=v.w-z[15],f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}}o.riverProjection.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse);const d=r.getRenderTarget(),m=l.visible,p=r.autoClear;for(let S=0;S<x.length;S++)j[S]=x[S].visible,x[S].visible=!1;try{c.visible=!1,l.visible=!0,o.mirrorPass.value=1,r.autoClear=!1,r.setRenderTarget(a),r.clear(),r.render(t,f)}finally{r.setRenderTarget(d),r.autoClear=p,l.visible=m,c.visible=!0,o.mirrorPass.value=0;for(let S=0;S<x.length;S++)x[S].visible=j[S]}o.mirrorImage.value=a.texture},dispose(){a.dispose()}}}const xn=`uniform sampler2D rootSnow;
varying vec3 wp;
varying vec3 pressure;
varying vec2 slope;
void main(){
   vec3 V=normalize(cameraPosition-wp);
   float dist=distance(cameraPosition,wp);
   vec3 normal=normalize(cross(dFdx(wp),dFdy(wp)));
   if(normal.y<0.)normal=-normal;
   // The broad drift has a continuous surface. Keep the geometric
   // impression when a step, a root or a kicked-up rim deforms it.
   vec2 foot=texture2D(rootSnow,(wp.xz+vec2(16.,40.))*vec2(.03125,.01875)).rg;
   float sharp=max(1.-smoothstep(.036,.125,pressure.y),sat(foot.r+foot.g));
   normal=normalize(mix(normalize(vec3(-slope.x,1.,-slope.y)),normal,.056+.913*sharp));
   vec2 st=wp.xz+wp.y*vec2(.462,.733);
   vec3 large=texture2D(humus,st*.182).xyz;
   vec3 fine=texture2D(humus,st*1.22+.137).xyz;
   vec3 mica=texture2D(humus,st*4.986).xyz;
   vec3 N=grainNormal(wp,normal,.0037*large.r+.00167*fine.g+.00071*mica.r);
   float pit=pressure.x;
   float rim=pressure.z*exp(-sq((pressure.y-.044)/.046));
   float well=contactMask(wp.xz);
   float mask=sunMask(wp+N*.067,dist<7.?.336:.734);
   float nl=sat(dot(N,valleySun));
   float ao=(.39+.61*well)*(1.-pit*.743)*(1.-rim*.19)*(1.-.791*foot.r);
   float high=.461+.539*sat(N.y);
   float mist=smoothstep(-9.,1.,wp.z);
   vec3 blueSky=mix(vec3(.293,.424,.63),vec3(.146,.22,.317),mist);
   vec3 sun=mix(vec3(2.759,2.596,2.378),vec3(4.13,3.14,2.408),mist);
   float frost=.528+.348*large.g+.296*fine.z+.164*mica.x;
   frost*=1.+.207*(mica.z-.48)+.138*(fine.g-.43);
   vec3 lit=(blueSky*(high+.173*large.x)+sun*nl*mask)*frost*ao;
   float facing=1.-sat(dot(V,N));
   float spec=pow(sat(dot(N,normalize(V+valleySun))),116.);
   float veil=pow(facing,3.14);
   float glint=pow(smoothstep(.63,.912,mica.y*.68+.57*fine.b),6.);
   lit+=(mask+.027)*(spec*.422+glint*(.74+1.11*veil))*vec3(1.812,1.742,1.618);
   lit+=vec3(.143,.221,.322)*(.376+.621*high)*veil*ao;
   lit+=vec3(.023,.034,.063)*(1.-smoothstep(.0,.29,abs(pressure.y)))*pit;
   gl_FragColor=vec4(forestAir(lit,wp,8.),1.);
}
`;function wn(e){const l=new Uint8Array(491520),o=new Set;for(const a of e.children){const f=a;if(!f.isInstancedMesh||!/^bark[0-9]/.test(f.name))continue;const q=f.instanceMatrix.array,M=Number(f.name.slice(4))%6;for(let u=0;u<q.length;u+=16){const i=q[u+12],s=q[u+14],v=1024*s+i;if(Math.abs(i)>20||s<-43||s>15||o.has(v))continue;o.add(v);const x=(M===1?.77:M===3||M===4?.443:.564)*Math.hypot(q[u],q[u+2]),j=1.4+3.2*x;for(let g=Math.max(0,Math.floor((s+40-j)*12));g<640&&g<(s+40+j)*12;g++)for(let b=Math.max(0,Math.floor((i+16-j)*12));b<384&&b<(i+16+j)*12;b++){const T=(b+.5)/12-16-i,h=(g+.5)/12-40-s,n=Math.hypot(T,h)-x,w=Math.exp(-Math.max(0,n)/(.178+.479*x)),d=Math.exp(-((Math.hypot(T-.34*x,h-.17*x)-x)**2)/(.157+.68*x*x)),m=2*(g*384+b);l[m]=Math.max(l[m],Math.round(w*255)),l[m+1]=Math.max(l[m+1],Math.round(d*255))}}}const r=new wt(l,384,640,It);return r.name="Snowbank / root exposure",r.magFilter=r.minFilter=Re,r.needsUpdate=!0,r}function bn(e,t,c,l,o){const r=new pe({uniforms:{...c,rootSnow:{value:wn(e)}},side:Ce,vertexShader:`
      attribute vec4 imprint;
      attribute vec2 grade;
      varying vec2 slope;
      uniform vec2 stepAge;
      uniform sampler2D rootSnow;
      varying vec3 wp;
      varying vec3 pressure;
      void main(){
       wp=position; slope=grade;
       vec2 base=texture2D(rootSnow,(wp.xz+vec2(16.,40.))*vec2(.03125,.01875)).rg;
       wp.y+=.216*base.g-.142*base.r;
       float d=imprint.x-stepAge.y;
       float age=stepAge.x-.344*d;
       float press=smoothstep(-.016,.084,age)*(1.-smoothstep(3.41,5.32,age));
       press*=step(-.1,d)*(1.-step(6.,d));
       float old=imprint.x<2.5?.927:.019;
       float weight=max(old,press);
       wp.y+=weight*imprint.y;
       pressure=vec3(weight*imprint.z,imprint.w,weight);
       gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }
    `,fragmentShader:l+xn}),a=new je,{pos:f,slopes:q,imprint:M,index:u,ranges:i}=t.snow;a.setAttribute("position",new ue(f,3)),a.setAttribute("grade",new ue(q,2)),a.setAttribute("imprint",new ue(M,4)),a.setIndex(new ue(u,1)),a.setDrawRange(0,i[0].count);const s=new we(a,r);s.name="Trail through first snow",s.renderOrder=1,e.add(s);const v=new je,x=Qe(714840),j=[],g=[],b=o?1594:4624;for(let h=0;h<b;h++){const n=x()*58-43;j.push(31*(x()-.5)+1.41,x(),n),g.push(x(),x(),x())}v.setAttribute("position",new xe(j,3)),v.setAttribute("habit",new xe(g,3));const T=new Je(v,new pe({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
   attribute vec3 habit;
   uniform float forestTime,pixels;
   uniform vec4 impact;
   uniform float rush;
   varying float energy;
   varying vec3 crystal;
   void main(){
     float time=forestTime;
     vec3 p=position;
     float w=6.283*habit.y+time*(1.16+habit.z);
     p.y=fract(position.y-time*(.68+.974*habit.y)/34.)*34.-.81;
     p.x+=1.736*sin(.461*p.y+habit.x*5.46)+.79*sin(w);
     p.z+=.513*sin(.68*p.y+habit.z*5.391)+.421*cos(.77*w);
     vec3 front=p-impact.xyz;
     p+=rush*normalize(front+vec3(.0001))*exp(-.22*pow(abs(length(front)-impact.w*3.67),2.));
     vec4 v=viewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*v;
     float diameter=(.0036+.018*habit.x*habit.x)*pixels/max(.14,-v.z);
     gl_PointSize=clamp(diameter+.91,1.12,13.7);
     float h=1.-smoothstep(10.,32.,p.y);
     float aloft=smoothstep(-.24,1.34,p.y);
     float opening=1.-smoothstep(3.1,12.07,p.z+.183*p.y);
     float near=smoothstep(.147,1.65,-v.z);
     energy=aloft*h*near*opening*(1.-smoothstep(15.,31.,-v.z))*min(1.,diameter);
     float rock=.527+.473*pow(abs(sin(2.13*w)),4.);
     crystal=vec3(.621,.747,1.121)*rock+vec3(1.324,1.101,.786)*pow(habit.y,6.);
   }`,fragmentShader:`
     varying float energy;
     varying vec3 crystal;
     void main(){
       vec2 q=gl_PointCoord-.5;
       float g=dot(q,q);
       gl_FragColor=vec4(crystal,energy*(1.-smoothstep(.02,.25,g)));
     }`}));return T.renderOrder=10,T.frustumCulled=!1,T.name="Flurries in the stand",e.add(T),h=>{s.visible=h.u<.993;const n=s.geometry,w=i[h.u<.45||h.u>.949?2:h.u<.515||h.u>.863?1:0];n.setDrawRange(w.start,w.count),T.visible=h.u>.357&&h.u<.993}}const qt=`// Hash with integer arithmetic. Vertex and fragment implementations on
// some phones have different floating point rounding for sin() and cos().
vec4 rainCell(vec2 cell){
    uint s=uint(int(cell.x)+63)*1664525u+uint(int(cell.y)+77)*1013904223u;
    uvec4 q=s+uvec4(76891u,22343u,947663u,623129u);
    q^=q>>16;
    q*=2246822519u;
    q^=q>>13;
    q*=3266489917u;
    q^=q>>16;
    return vec4(q&65535u)/65536.;
}
float rainPeriod(vec4 seed){return 1.029+.466*seed.z;}
vec2 rainOrigin(vec2 cell,vec4 seed){return .45*(cell+.238+.524*seed.xy);}
float rainBank(vec2 p){
    return smoothstep(13.64,24.83,p.y)*(1.-smoothstep(39.1,55.,p.y))
       *(1.-smoothstep(6.78,11.,abs(p.x-1.511)));
}
`;function zn(e,t,c){const l=[];for(let f=30;f<124;f++)for(let q=-24;q<28;q++){const M=(q+.5)*.45,u=(f+.5)*.45,i=Math.max(t.water(M,u),t.at(M,u));for(let s=0;s<3;s++)l.push(q,f,i,s)}const o=new _t;o.setAttribute("position",new xe([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),o.setIndex([0,1,2,2,1,3]),o.setAttribute("cell",new Lt(new Float32Array(l),4)),o.instanceCount=l.length/4;const r=new pe({depthWrite:!1,transparent:!0,side:Ce,uniforms:c,vertexShader:qt+`
   const vec3 valleySun=normalize(vec3(-.68,.43,-.74));
   attribute vec4 cell;
   uniform float forestTime,pixels,mirrorPass;
   uniform sampler2D canopy;
   varying vec4 light;
   varying vec2 st;
   void main(){
     vec4 seed=rainCell(cell.xy);
     float velocity=mix(3.87,6.12,seed.x);
     float interval=rainPeriod(seed);
     float age=fract((forestTime/interval+seed.w+cell.w)/3.);
     float h=(1.-age)*3.*velocity*interval;
     vec2 at=rainOrigin(cell.xy,seed);
     vec2 slope=vec2(-.079+.034*seed.z,.039+.016*sin(forestTime*.774+at.y));
     vec3 p=vec3(at.x,cell.z+h,at.y);
     p.xz+=slope*h;
     float weather=rainBank(at)*smoothstep(.014,.067,h)*(1.-smoothstep(.71,1.,1.-age));
     vec3 v=(viewMatrix*vec4(p,1.)).xyz;
     float z=-v.z;
     float focus=smoothstep(.221,1.36,z)*(1.-smoothstep(9.1,17.81,z));
     st=position.xy;
     light=vec4(0.);
     if(weather*focus<.0001||mirrorPass>.5){
        gl_Position=vec4(2.,2.,2.,1.);return;
     }
     // Project a short exposure along the drop's velocity. Preserve the
     // energy of a streak as it becomes narrower than one image sample.
     vec3 dir=mat3(viewMatrix)*vec3(slope.x,1.,slope.y);
     vec2 axis=normalize(dir.xy*z+dir.z*v.xy+vec2(.00001));
     float radius=.00063+.00096*seed.x*seed.x;
     float width=radius*pixels/z;
     float guard=.736+.238*(1.-focus);
     v+=dir*((position.y-.34)*(.0117+.0063*seed.y)*velocity);
     v.xy+=position.x*vec2(axis.y,-axis.x)*max(radius,guard*z/pixels);
     gl_Position=projectionMatrix*vec4(v,1.);
     vec2 shadow=(p.xz-p.y*valleySun.xz/valleySun.y+vec2(86.,50.))/208.;
     vec3 opening=textureLod(canopy,shadow,1.83).rgb;
     float key=max(pow(clamp(1.-opening.r,0.,1.),1.5),smoothstep(-2.8,1.,p.y-opening.g*41.));
     vec3 col=vec3(.674,.914,1.259)+key*vec3(3.306,2.427,1.497);
     light=vec4(col,focus*weather*(.314+.343*seed.z)*min(1.,1.356*width/guard));
   }`,fragmentShader:`
   varying vec4 light;
   varying vec2 st;
   void main(){
      float s=1.-smoothstep(.04,1.,abs(st.x));
      float g=smoothstep(0.,.161,st.y)*(1.-smoothstep(.17,1.,st.y));
      gl_FragColor=vec4(light.rgb,light.a*g*s);
   }`});r.forceSinglePass=!0;const a=new we(o,r);return a.name="Sunshower over the stream",a.renderOrder=11,a.frustumCulled=!1,e.add(a),(f,q)=>{a.visible=f.u>.109&&f.u<.801,a.layers.set(q)}}function kn(e,t){const c=new I,l=[[-1.26,17.971,.619],[-3.887,15.372,.817],[3.912,29.81,.913]].map(([h,n,w])=>new I(h,t.at(h,n)+w,n)),o=Bt(h=>{for(const P of["Doe","Fawn"]){const z=e.getObjectByName(P);if(z?.visible&&(c.copy(z.userData.eye).applyMatrix4(z.matrixWorld),h.near(c,.32)||h.near(c.set(.026,.812,0).applyMatrix4(z.matrixWorld),.647*z.scale.x)))return"deer"}for(const P of l)if(h.camera.position.distanceTo(P)<5.42&&h.near(P,.28))return h.point.copy(P),"silk";if(h.u>.681&&h.u<.853&&h.y<.18){const P=h.camera.position.z;return h.point.z=Math.min(4.34,P-1.94),"steps"}const{x:n,y:w,z:d}=h.point,m=t.at(n,d),p=t.water(n,d);if(h.depth&&Math.abs(p-w)<.086&&m<p+.008)return"pool";const S=rt(h.depth??h.camera.position.distanceTo(h.point),.48,64);return h.ray.at(S*.912,h.point),"canopy"}),r=o.pulses(["pool"],2.98,(h,n)=>{h.set(n.point.x,n.weight*Ke(0,.067,n.age)*Ke(2.98,.91,n.age),n.point.z,n.age)}),a={stepAge:{value:new nt(-100,0)},waterHit:r.waves,waterCount:r.count,webHit:{value:new Se},impact:{value:new Se},rush:{value:0},alertness:{value:0},pluck:{value:0}},f=Qe(912),q=new je,M=175,u=new Float32Array(3*M),i=new Float32Array(3*M);for(let h=0;h<M;h++){const n=2*Math.PI*f(),w=.61+f()*.78;u.set([Math.cos(n)*w,f()*1.4-.21,Math.sin(n)*w],3*h),i.set([f(),f(),f()],3*h)}q.setAttribute("position",new ue(u,3)),q.setAttribute("mood",new ue(i,3));const s={...a,span:{value:1},screenHeight:{value:1}},v=new Je(q,new pe({uniforms:s,transparent:!0,depthWrite:!1,blending:at,vertexShader:`
    uniform vec4 impact;
    uniform float rush,span,screenHeight;
    attribute vec3 mood;
    varying vec3 glow;
    void main(){
      float t=max(0.,impact.w-mood.z*.43);
      float k=1.-exp(-1.092*t);
      float theta=t*3.41+mood.x*28.;
      vec3 drift=vec3(.149*sin(theta),.093*sin(theta*1.76),.14*cos(theta*.91));
      vec3 locus=position*(.131+k)+drift*k;
      locus+=vec3(t*.416,sin(t*.58)*.66-t*.023,.074*t);
      vec3 p=impact.xyz+locus*span;
      vec4 eye=viewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      float beat=pow(.5+.5*cos(4.02*t+mood.y*23.7),3.);
      float range=length(cameraPosition-p);
      float light=.12+beat*.884+pow(mood.z,4.);
      gl_PointSize=clamp((.016+.041*mood.y)*span*screenHeight/max(.1,range),2.1,34.);
      glow=mix(vec3(1.12,.486,.117),vec3(1.51,1.39,.517),mood.x);
      glow=mix(glow,vec3(.749,.931,1.44),1.-smoothstep(2.,11.4,impact.z))
        *rush*light*smoothstep(.014,.297,t)*(1.-smoothstep(2.1+mood.y,3.+mood.y,t));
    }`,fragmentShader:`
    varying vec3 glow;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float r=dot(p,p);
      gl_FragColor=vec4(glow*(exp(-26.*r)*2.12+exp(-4.*r)*.357),1.);
    }`}));v.frustumCulled=!1,v.name="Gold in the branches",v.visible=!1,v.renderOrder=19,e.add(v);let x=1,j=-100;function g(h){o.time(h);const{point:n,age:w,start:d}=o.get("canopy"),m=o.get("steps"),p=o.get("silk");a.stepAge.value.set(m.kind?m.age:-100,Math.max(3,Math.round((6.34-m.point.z)/.667))),a.webHit.value.set(p.point.x,p.point.y,p.point.z,p.age),r.update(),a.impact.value.set(n.x,n.y,n.z,w),a.rush.value=o.power("canopy",.239,2.31,4.11),a.pluck.value=o.power("silk",.039,.234,1.962),a.alertness.value=o.power("deer",.366,1.693,2.942),v.visible=a.rush.value>.001,d!==j&&(x=rt(h.camera.position.distanceTo(n)*.127,.076,6.28),j=d),s.span.value=x,s.screenHeight.value=h.height*h.camera.projectionMatrix.elements[5]}const b=new I,T=()=>{const h=e.getObjectByName("Doe");return h?.visible?b.copy(h.userData.eye).applyMatrix4(h.matrixWorld):void 0};return{tap:o.tap,update:g,shared:a,anchors:{deer:T,rapids:new I(3.41,t.water(3.41,36.78),36.78),ford:new I(-3.14,t.water(-3.14,21.91),21.91),web0:l[0],web1:l[1],web2:l[2]}}}async function Mn(e){const{xs:t,zs:c,pos:l,nrm:o,flow:r,offsets:a,bytes:f,n:q,indices:M,wet:u,snow:i}=await Mt(e.asset("forest/basin.wnz"),"basin",e.quality),s=c.length,v=ct(t,c,l,e.quality<2?2:1),x=new ue(l,3),j=new ue(o,3),g=new ue(r,4);function b(m){const p=new je;return p.setAttribute("position",x),p.setAttribute("normal",j),p.setAttribute("river",g),p.setIndex(new ue(m,1)),p.boundingSphere=new ot(new I,214),p}const T=new wt(f,q,q,Rt,xt);T.name="Root contact",T.magFilter=T.minFilter=Re,T.needsUpdate=!0;const h=b(M),n=b(u),w=m=>{const p=m.matrixWorld.elements,S=m.projectionMatrix.elements,P=Math.abs(p[2]/S[0])+Math.abs(p[6]/S[5]);let z=0,C=s-1;if(P<Math.abs(p[10]))if(p[10]>0)for(;C>1&&c[C-1]>m.position.z+.19;)C--;else for(;z<s-2&&c[z+1]<m.position.z-.19;)z++;z=Math.max(0,z-2),C=Math.min(s-1,C+2),h.setDrawRange(a[2*z],a[2*C]-a[2*z]),n.setDrawRange(a[2*z+1],a[2*C+1]-a[2*z+1])},d=ct(t,c,r,e.quality<2?2:1,4,0);return{ground:h,stream:n,at:v,water:d,elevation:T,trim:w,snow:i}}async function Sn(e){const t=["sprigs","canopy","contact","bark","humus","eddies"],c={},[l,o]=await Promise.all([lt(e,"rock_boulder_cracked_diff_2"),lt(e,"rock_boulder_cracked_nor_gl_2"),...t.map(async r=>{const a=e.quality<2?1024:1/0,f=r==="sprigs"||r==="canopy"||r==="humus"?await zt(e,r):await kt(e.asset("forest/"+r+".webp"),!1,a);f.flipY=!1,f.name="Forest / "+r,(r==="bark"||r==="humus")&&(f.wrapS=f.wrapT=Wt),r==="bark"&&(f.anisotropy=e.quality>1?e.live?2:4:1),c[r]=f})]);return{...c,stone:l,stoneN:o}}const An=e=>e.startsWith("rime")?10:e.startsWith("bark")?1:e.startsWith("crown")?2:e.startsWith("slate")?3:e.startsWith("dead")?4:e==="fungi"?5:e.startsWith("sword")?7:e.startsWith("spray")?8:e.startsWith("litter")?9:6,Pe=new ot,tt=new bt,ht=new Ve;function vt(e,t,c){const l=e.updateRanges[0],o=e.itemSize;l&&(t=Math.min(t,l.start/o),c=Math.max(c,(l.start+l.count)/o)),e.clearUpdateRanges(),e.addUpdateRange(t*o,(c-t)*o),e.needsUpdate=!0}async function qn(e){const c=(await Mt(e.asset("forest/grove.wnz"),"grove")).map(({block:f,size:q,span:M,detail:u})=>({...Ht(f),size:q,span:M,detail:u})),l=c.find(f=>f.name==="roe"),o=c.find(f=>f.name==="swallow"),r=c.find(f=>f.name==="weaver");return{wing:o,roe:l,overstory:(f,q,M)=>{const u=[];for(const i of c){if(i===o||i===l||i===r)continue;const s=i.name,v=An(s);v===9&&Yt(i.instances,i.size,M,i.geometry.getAttribute("position").array);const x=Kt(i,q[v]);x.name=s;const j=Math.floor(Number(s.match(/\d+$/)?.[0]??0)/6)%3;x.renderOrder=v===2?5+j:v===6||v===7?4:v===1||v===10?1+j:1,x.frustumCulled=!1;const{size:g,span:b}=i,T=i.instances,h=(x.geometry.index?.count||0)>654||v===1||v===2,n=x.geometry.getAttribute("tint"),w=n.array.slice(),d=v===9?17:s==="fungi"?16:s==="slate3"?27:v===6?38:v===7?40:v===8?32:v===3?67:9999,m=Number(s.match(/\d+$/)?.[0]??0)%3;i.detail&&x.geometry.setDrawRange(0,i.detail[0].count);const p=new Int32Array(g.length/4).fill(-1);u.push({mesh:x,source:T,colors:w,targets:n,size:g,span:b,tight:h,limit:d,detail:i.detail,threshold:m,order:p}),f.add(x)}return(i,s=!1)=>{const v=i.camera.position,x=(i.quality===0?.61:i.quality===1?.79:i.quality>=3?1.41:1)*(s&&i.live?.56:1);ht.multiplyMatrices(i.camera.projectionMatrix,i.camera.matrixWorldInverse),tt.setFromProjectionMatrix(ht);for(const j of u){const{mesh:g,source:b,colors:T,targets:h,size:n,limit:w,span:d,tight:m,detail:p,threshold:S,order:P}=j;if(s&&g.userData.landOnly)continue;if(p){const k=v.z+S*2.47,y=s||k>(i.live?34:63)?2:k>(i.live?21:31)?1:0,$=p[y];g.geometry.setDrawRange($.start,$.count)}const z=g.instanceMatrix.array,C=h.array,_=(w*x)**2;let F=0,U=P.length,B=0;e:for(let k=0;k<n.length;k+=4){if(Pe.center.fromArray(n,k),Pe.radius=n[k+3],v.distanceToSquared(Pe.center)>_||(s&&(Pe.center.y=-.86-Pe.center.y),!tt.intersectsSphere(Pe)))continue;const y=k*4,$=F*16,Q=F*4;if(m){const L=.197+Math.max(0,n[k+1]-b[y+13]+d[1]*b[y+5])*.024;for(const A of tt.planes){const D=A.distanceToPoint(Pe.center);if(D>-L)continue;const{x:W,y:ee,z:V}=A.normal,X=Math.abs(W*b[y]+V*b[y+2])*d[0]+Math.abs(ee*b[y+5])*d[1]+Math.abs(W*b[y+8]+V*b[y+10])*d[2];if(D+X<-L)continue e}}if(P[F]===k){F++;continue}P[F]=k,U=Math.min(U,F),B=F+1;for(let L=0;L<16;L++)z[$+L]=b[y+L];C[Q]=T[k],C[Q+1]=T[k+1],C[Q+2]=T[k+2],C[Q+3]=T[k+3],F++}g.count=F,g.visible=F>0,U<B&&(vt(g.instanceMatrix,U,B),vt(h,U,B))}}},spider:r}}const Tn=`uniform sampler2D canopy,contact,humus;
uniform float forestTime, cycle, mirrorPass, detailLevel;
const vec3 keyColor=vec3(5.64,3.663,1.839);
const vec3 skyColor=vec3(.362,.447,.53);
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
vec2 sunUV(vec3 p){
    vec2 q=p.xz-p.y*valleySun.xz/valleySun.y;
    return (q+vec2(86.,50.))/208.;
}
float contactMask(vec2 xz){
    vec2 uv=(xz+vec2(45.,15.))/96.;
    float t=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
    return mix(.668,texture2D(contact,uv).r,smoothstep(.0,.073,t));
}
float sunMask(vec3 p, float lod){
    vec2 uv=sunUV(p);
    float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
    vec2 wind=vec2(sin(forestTime*.765+p.x*.113),sin(forestTime*.583+p.z*.324))*.000184;
    vec3 raw=textureLod(canopy,uv+wind,lod).rgb;
    float high=raw.g*41.-1.;
    float opening=smoothstep(high-2.41,high+1.18,p.y);
    float key=mix(pow(sat(1.-raw.r),1.488),1.,opening);
    float cloud=.839+.137*sin(dot(uv,vec2(13.47,15.33))+forestTime*.053+cycle*.481);
    return mix(.614,key,smoothstep(.0,.078,edge))*cloud;
}
// Integrate the width of a narrow opening over the finite view ray.
// This resolves sunlit columns that would otherwise fall between two
// samples in the wider canopy pass.
float shaft(vec3 origin,vec3 direction,float travel,float speed,vec2 foot,float radius){
    vec3 q=origin-vec3(foot.x,0.,foot.y);
    float center=-dot(q,direction);
    float len=speed*travel;
    float along=clamp(center,0.,len);
    vec3 d=q+direction*along;
    d-=valleySun*dot(d,valleySun);
    float w=radius*(.946+.019*(cameraPosition.y+along));
    float k=dot(d,d)/(w*w);
    float chord=max(0.,min(len,center+1.43*w)-max(0.,center-1.43*w));
    if(chord<=0.||k>4.)return 0.;
    vec2 q0=d.xz-d.y*valleySun.xz/valleySun.y;
    float feather=textureLod(humus,(q0+foot)*.637,3.58).r;
    float occlusion=textureLod(canopy,(q0+foot+vec2(86.,50.))/208.,.793).r;
    float transmission=.343+.588*smoothstep(.269,.669,feather)-.249*occlusion;
    return min(5.,chord/speed)*exp(-1.4*k)*transmission;
}
// The near-field integral can either be evaluated at a surface, or on
// a tiled grid of frustum slices shared by all the overlapping leaves.
vec3 scattering(vec3 ray,float span,float facing,float f,float passes){
    vec3 eye=cameraPosition;
    float jitter=.419+.162*valleyHash(floor(gl_FragCoord.xy));
    vec3 c=vec3(0.);
    vec2 start=sunUV(eye);
    vec2 delta=sunUV(eye+ray*span)-start;
    // The beam cross-section expands with the spacing of the samples.
    // Sample across the projected tree field, where the long shadows
    // are constant in the direction of the key light.
    float width=length(delta)*(2304./passes);
    float footprint=clamp(log2(1.+width)*.783,2.36,4.91);
    float sum=0.;
    vec2 wind=vec2(sin(forestTime*.473),cos(forestTime*.61))*.000416;
    for(int i=0;i<15;i++){
        if(float(i)>=passes)break;
        float k=(float(i)+jitter)/passes;
        float height=eye.y+ray.y*span*k;
        vec3 cover=textureLod(canopy,start+delta*k+wind,footprint).rgb;
        float open=sat(1.-.863*cover.b-.137*cover.r);
        float beam=.431*sq(open)+.991*sq(smoothstep(.481,.997,open));
        beam*=1.-smoothstep(11.,29.,height);
        sum+=beam*mix(1.,.443,k);
    }
    float low=1.-smoothstep(2.4,11.,eye.y);
    float phase=.171+.713*pow(facing,2.25)+.268*pow(facing,17.);
    if(eye.z>13.&&eye.z<67.&&eye.y<14.){
        vec3 across=ray-valleySun*dot(ray,valleySun);
        float speed=max(.139,length(across));
        across/=speed;
        float w=0.;
        vec3 origin=eye-vec3(wind.x*208.,0.,wind.y*208.);
        if(eye.z<38.){
            w=shaft(origin,across,span,speed,vec2(-2.11,19.28),.427);
            w+=.374*shaft(origin,across,span,speed,vec2(-1.751,22.98),.294);
            w+=.816*shaft(origin,across,span,speed,vec2(-4.19,19.52),.404);
            w+=.728*smoothstep(18.,24.,eye.z)*shaft(origin,across,span,speed,vec2(-.53,10.4),.488);
            w*=1.-smoothstep(29.,38.,eye.z);
        }
        if(eye.z>29.){
            float high=shaft(origin,across,span,speed,vec2(3.73,35.32),.544);
            high+=.841*shaft(origin,across,span,speed,vec2(5.66,39.69),.484);
            w+=high*smoothstep(29.,39.,eye.z)*(1.-smoothstep(52.,67.,eye.z));
        }
        c+=vec3(1.264,.956,.556)*(.096*phase*smoothstep(13.,19.,eye.z))*w;
    }
    c+=vec3(1.218,.901,.529)*(span*.024*sum/passes)*phase*(.621+.379*f)*(1.+.116*low);
    // The overhang traps mist above the stream. Below the open gap on
    // the far bank the warmer, drier air scatters less of the morning sun.
    vec3 mid=eye+ray*min(8.5,.55*span);
    float gap=smoothstep(1.26,6.9,-mid.x)*(1.-smoothstep(17.,27.,mid.z));
    return c*(1.-.733*gap);
}
#ifdef LIGHT_VOLUME
uniform sampler2D volume;
uniform vec4 lattice;
vec3 airAt(float slice,vec2 uv){
    vec2 origin=vec2(mod(slice,4.),floor(slice*.25));
    return texture2D(volume,(origin+uv)*.25).rgb;
}
vec3 integratedLight(float d){
    vec2 uv=gl_FragCoord.xy*lattice.xy;
    vec2 st=(uv*(lattice.zw-1.)+.5)/lattice.zw;
    float k=15.*pow(min(1.,d/44.),.625);
    return mix(airAt(floor(k),st),airAt(min(15.,floor(k)+1.),st),fract(k));
}
#endif
// A bank of cool vapour on the two bends below the crown canopy.
// Intersect a low volume in valley coordinates. The far bank, rocks,
// branches and water stop the integral at their actual surface depth.
float riverMist(vec3 eye,vec3 ray,float distanceToEye){
    // Integrate only the part of the sightline inside the valley that
    // lies in front of the water, trees or bank. The density falls to
    // zero inside every boundary, even when the eye enters the layer.
    vec3 inv=mix(vec3(-1.),vec3(1.),step(vec3(0.),ray))/max(vec3(.00001),abs(ray));
    vec3 a=(vec3(-10.,-.56,27.)-eye)*inv;
    vec3 b=(vec3(12.,5.06,83.)-eye)*inv;
    vec3 lo=min(a,b),hi=max(a,b);
    float start=max(max(0.,lo.x),max(lo.y,lo.z));
    float finish=min(min(distanceToEye,hi.x),min(hi.y,hi.z));
    if(finish<=start||start>=235.)return 0.;
    float span=finish-start;
    float intensity=0.;
    vec2 wind=forestTime*vec2(.027,.012);
    for(int i=0;i<5;i++){
        float travel=start+span*(.1+.2*float(i));
        vec3 q=eye+ray*travel;
        float axis=.859+4.026*cos(.13*(q.z-43.6));
        float region=smoothstep(28.,40.,q.z)*(1.-smoothstep(65.,82.,q.z));
        region*=1.-smoothstep(1.58,5.469,abs(q.x-axis-.11*q.y));
        vec2 t=q.xz*.091+q.y*vec2(-.044,.023);
        vec2 current=textureLod(humus,t-wind,3.12).gb;
        float eddy=textureLod(humus,2.94*t+current*.317+wind*.697,3.28).r;
        float noise=.53*current.x+.284*current.y+.186*eddy;
        float layer=smoothstep(-.17,.55,q.y+.341)*(1.-smoothstep(-.35,2.74+1.83*noise,q.y));
        float reach=smoothstep(.06,1.92,travel)*(1.-smoothstep(61.,235.,travel));
        intensity+=reach*region*layer*smoothstep(.279,.612,noise);
    }
    return 1.-exp(-.046*intensity*span);
}
vec3 forestAir(vec3 light,vec3 p,float passes){
    vec3 eye=cameraPosition;
    vec3 v=p-eye;
    float distanceToEye=max(.0001,length(v));
    vec3 ray=v/distanceToEye;
    vec3 farColor=valleyAir(light,p);
    if(eye.y>145.)return farColor;
    float facing=sat(dot(ray,valleySun));
    float y=clamp(min(p.y,eye.y)+abs(p.y-eye.y)*.37,0.,96.);
    float f=exp(-.053*y);
    float depth=(.00353+.00376*f)*distanceToEye*(1.+.114*cycle);
    vec3 sky=mix(vec3(.139,.209,.244),vec3(.763,.639,.396),pow(facing,3.81)*.793);
    vec3 c=mix(sky,farColor,exp(-depth));
    #ifdef CROWN
    float under=1.-smoothstep(7.,16.,min(eye.y,p.y));
    #else
    float under=1.;
    #endif
    // Above the river the angular scale of the narrow beams is small.
    // Two filtered transmittance samples retain the broad shadow at that
    // height and keep distant needles inexpensive through the descent.
    float nearField=detailLevel>.5?1.-smoothstep(7.81,10.04,eye.y):0.;
    float fogAmount=under*(1.-smoothstep(24.,29.,min(eye.y,p.y)))*smoothstep(.61,1.98,distanceToEye);
    if((detailLevel>.5||eye.y<10.)&&mirrorPass<.5&&fogAmount>.001&&nearField<.999){
        float length0=min(44.,distanceToEye);
        float mobile=detailLevel>.5?0.:1.-smoothstep(5.,10.,eye.y);
        vec2 start=sunUV(eye),delta=sunUV(eye+ray*length0)-start;
        float a=1.-textureLod(canopy,start+delta*.274,5.78).b;
        float b=1.-textureLod(canopy,start+delta*.753,5.94).b;
        float sample0=.463*a*a+.283*b*b;
        float shadow=sample0*(1.-smoothstep(11.,30.,mix(eye.y,p.y,.413)));
        float phase=.173+.801*sq(facing);
        if(detailLevel<.5){
            shadow*=mobile;
            // On a compact screen, resolve just the two central openings.
            if(eye.z>16.&&eye.z<52.){
                vec3 d=ray-valleySun*dot(ray,valleySun);
                float speed=max(.139,length(d));
                d/=speed;
                vec3 origin=eye-vec3(sin(forestTime*.473),0.,cos(forestTime*.61))*.0865;
                float w=shaft(origin,d,length0,speed,vec2(-2.11,19.28),.487);
                w+=.818*shaft(origin,d,length0,speed,vec2(3.73,35.32),.601);
                c+=vec3(1.264,.956,.556)*(.126*phase*mobile*smoothstep(16.,21.,eye.z)*(1.-smoothstep(39.,52.,eye.z))*fogAmount)*w;
            }
        }
        c+=vec3(1.218,.901,.529)*(length0*.0236*shadow*phase*fogAmount*(1.-nearField))*(.621+.379*f);
    }
    if(detailLevel>.5&&mirrorPass<.5&&fogAmount>.001&&nearField>.001){
        #ifdef LIGHT_VOLUME
        if(lattice.x>0.){
            c+=integratedLight(distanceToEye)*(fogAmount*nearField);
        }else
        #endif
        c+=scattering(ray,min(44.,distanceToEye),facing,f,passes)*(fogAmount*nearField);
    }
    if(mirrorPass<.5&&min(eye.y,p.y)<5.06&&max(eye.z,p.z)>27.&&min(eye.z,p.z)<83.){
        float moisture=riverMist(eye,ray,distanceToEye);
        float shaft=pow(facing,4.);
        vec3 light=vec3(.263,.34,.394)+vec3(.717,.519,.291)*(.148+.847*shaft);
        c=mix(c,light,moisture);
    }
    return mix(c,farColor,smoothstep(66.,145.,eye.y));
}
vec3 grainNormal(vec3 p,vec3 normal,float h){
    vec3 x=dFdx(p),y=dFdy(p);
    vec3 r=cross(y,normal),t=cross(normal,x);
    float det=dot(x,r);
    vec3 g=(dFdx(h)*r+dFdy(h)*t)*sign(det);
    return normalize(normal-g/max(.000000001,abs(det)));
}
`,Dn=`uniform sampler2D elevation;
uniform vec4 impact;
uniform float rush;
uniform float forestTime, cycle;
#ifdef STAND_KIND
const float groupId=STAND_KIND;
#else
uniform float groupId;
#endif
#ifdef USE_INSTANCING
attribute vec4 tint;
attribute vec2 patina;
#else
attribute vec4 river;
#endif
varying vec3 wp, N, local;
varying vec2 st, grade;
varying vec4 seed, hydro;
void main(){
    local=position;
    st=uv;
    #ifdef USE_INSTANCING
    seed=tint;grade=patina;hydro=vec4(0.);
    vec3 scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    wp=(instanceMatrix*vec4(position,1.)).xyz;
    #ifdef CROWN
    hydro=vec4(instanceMatrix[3].xz,22.7*scale.y,0.);
    #endif
    N=normalize(mat3(instanceMatrix)*(normal/(scale*scale)));
    if(groupId==9.){
        // The two in-plane axes have been sheared to match the slope.
        // Transform the normal by the inverse transpose of that shear.
        vec3 u=instanceMatrix[0].xyz,w=instanceMatrix[2].xyz;
        vec2 slope=u.xz*u.y/dot(u.xz,u.xz)+w.xz*w.y/dot(w.xz,w.xz);
        vec2 horizontal=u.xz*normal.x/dot(u.xz,u.xz)+w.xz*normal.z/dot(w.xz,w.xz);
        float y=normal.y/scale.y;
        N=normalize(vec3(horizontal.x-y*slope.x,y,horizontal.y-y*slope.y));
    }
    if(groupId==4.){
        // A fallen tree rests against the average slope of the bank.
        vec3 root=instanceMatrix[3].xyz;
        vec2 delta=instanceMatrix[0].xz*1.61;
        vec2 uv=(root.xz+vec2(64.,24.))/128.;
        float left=texture2D(elevation,uv-delta/128.).r;
        float right=texture2D(elevation,uv+delta/128.).r;
        float gradient=clamp((right-left)*(255./41.)/3.22,-.29,.29);
        wp.y+=local.x*gradient-.057*scale.y;
    }
    if(groupId==1.||groupId==2.||groupId==6.||groupId==7.||groupId==8.||groupId==10.){
        vec3 root=instanceMatrix[3].xyz;
        if(groupId==1.&&grade.y>.268&&grade.y<.364){
            vec2 samplePos=(wp.xz+vec2(64.,24.))/128.;
            float height=texture2D(elevation,samplePos).r*(255./41.)-1.5;
            wp.y+=(height-root.y-.033)*(grade.y<.31?mix(.895,1.,st.y):smoothstep(.27,.68,st.y));
        }
        float t=forestTime;
        float a=dot(root,vec3(.341,.08,.291))+.72*seed.z;
        float breeze=sin(a+t*.711)+.633*sin(a*1.739+t*.427)+.271*cos(a*3.7+t*1.28);
        if(rush>.0){
            float front=length(wp-impact.xyz)-4.83*impact.w;
            breeze+=3.38*rush*exp(-.022*front*front)*cos(front*.48);
        }
        float height=max(0.,wp.y-root.y);
        float movement=pow(height*.049,1.56)*.143*breeze;
        wp.xz+=vec2(.814,.478)*movement;
        {
            // Spatially coherent branch bending keeps the axis, lateral
            // shoots and buds together despite different UV layouts.
            bool woody=groupId<3.||groupId==8.||groupId==10.;
            float radius=length(local.xz);
            float tip=woody?smoothstep(.44,4.18,radius)*smoothstep(.51,1.67,local.y):
                (groupId==7.?min(1.,length(local)):fract(st.y*4.));
            float frequency=t*1.87+dot(wp,vec3(.863,1.194,.637));
            float curl=.541*breeze+.483*sin(frequency)+.363*cos(frequency*2.391+.741*t);
            float flutter=tip*tip*curl*(woody?.071:.028);
            if(groupId==2.)flutter+=.012*tip*fract(st.y*4.)*sin(t*3.791+frequency*3.427);
            if(groupId==8.&&grade.y<.89)flutter+=.003*st.y*sin(t*4.32+frequency*6.784);
            wp.xz+=vec2(.871,-.48)*flutter;
            wp.y+=.26*flutter;
            N=normalize(N+vec3(.86,.476,.29)*flutter);
        }
    }
    if(groupId==2.||groupId==10.||groupId==1.){
    // A loaded branch bends from its base, moving the full needle spray.
    float pack=smoothstep(-9.14,8.311,-wp.z+.139*wp.y);
    wp.y-=.013*pack*dot(local.xz,local.xz)*min(1.,scale.y);
    }
    #else
    wp=position;N=normal;seed=vec4(.5);grade=vec2(1.);
    hydro=river;
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,Fn=`uniform sampler2D bark,stone,stoneN;
uniform float groupId;
#ifdef TERRAIN
uniform vec4 deer[2], tracks[8];
// Use derivatives of texture coordinates to size the footprint. Sample
// height on both sides of the point so adjacent pixels on a flat slope
// do not share a four-pixel normal when examining the forest floor.
vec2 soilSlope(vec2 uv){
    vec2 a=dFdx(uv),b=dFdy(uv);
    float r=max(.00069,.614*max(length(a),length(b)));
    vec2 h=vec2(r,0.);
    vec2 plus=vec2(textureGrad(humus,uv+h.xy,a,b).b,textureGrad(humus,uv+h.yx,a,b).b);
    vec2 minus=vec2(textureGrad(humus,uv-h.xy,a,b).b,textureGrad(humus,uv-h.yx,a,b).b);
    return (plus-minus)*(.5/r);
}
// Contact centres use the same surface samples as the animated hooves.
// Lower contrast in the wider patch just beneath the animal.
vec2 animalShade(vec2 xz){
    vec2 shade=vec2(1.);
    for(int i=0;i<2;i++){
        vec4 root=deer[i];
        if(dot(root.zw,root.zw)<.1)continue;
        vec2 d=xz-root.xy;
        float inverseLength=length(root.zw);
        if(dot(d,d)*inverseLength*inverseLength>11.)continue;
        vec2 crossAxis=vec2(-root.w,root.z);
        vec2 p=vec2(dot(d,root.zw),dot(d,crossAxis))*vec2(1.37,2.96);
        shade.x*=1.-.37*exp(-dot(p,p));
        vec2 ray=valleySun.xz/valleySun.y;
        vec2 shadow=d+.763*ray/inverseLength;
        vec2 body=vec2(dot(shadow,root.zw),dot(shadow,crossAxis));
        body.x-=clamp(body.x,-.282,.279);
        shade.y*=1.-.843*(1.-smoothstep(.029,.291,dot(body,body)));
        if(dot(p,p)>13.)continue;
        for(int j=0;j<4;j++){
            // A soft penumbra under the moving pastern narrows into a
            // dark print under each half of the cloven toe at contact.
            vec4 mark=tracks[4*i+j];
            vec2 delta=xz-mark.xy,foot=delta*mark.w;
            float loaded=mark.z*mark.z;
            float apron=1.-smoothstep(.0006,.0136,dot(foot,foot));
            vec2 sole=vec2(dot(delta,root.zw)-.006,(abs(dot(delta,crossAxis))-.011)*1.936);
            float pad=1.-smoothstep(.000517,.003199,dot(sole,sole));
            shade.x*=1.-(.39*apron*mark.z+.491*pad*loaded);
            float h=clamp(-dot(foot,ray)/dot(ray,ray),.098*(1.-mark.z),.292);
            vec2 distance=foot+h*ray;
            float leg=(1.-smoothstep(.0003,.006+.066*h,dot(distance,distance)))*(1.-smoothstep(.059,.316,h));
            shade.y*=1.-max(.94*pad*loaded,.827*leg);
        }
    }
    return shade;
}
#endif
varying vec3 wp, N, local;
varying vec2 st,grade;
varying vec4 seed,hydro;
// Three-axis projection avoids stretched mineral seams on steep faces.
vec3 granite(vec3 p,vec3 weight){
    return texture2D(humus,p.yz).rgb*weight.x+
           texture2D(humus,p.xz+.373).rgb*weight.y+
           texture2D(humus,p.xy+.661).rgb*weight.z;
}
vec3 boulder(vec3 p,vec3 k){
    return texture2D(stone,p.yz).rgb*k.x+texture2D(stone,p.xz+.373).rgb*k.y+
           texture2D(stone,p.xy+.661).rgb*k.z;
}
vec3 relief(vec3 p,vec3 k){
    vec2 x=texture2D(stoneN,p.yz).xy*2.-1.;
    vec2 y=texture2D(stoneN,p.xz+.373).xy*2.-1.;
    vec2 z=texture2D(stoneN,p.xy+.661).xy*2.-1.;
    return vec3(0.,x)*k.x+vec3(y.x,0.,y.y)*k.y+vec3(z,0.)*k.z;
}
void main(){
    #ifndef STAND_KIND
    if(mirrorPass>.5&&wp.y<-.425)discard;
    #endif
    vec3 E=cameraPosition-wp;
    float dist=length(E);
    vec3 V=E/max(.00001,dist);
    vec3 n=normalize(N);
    #if defined(STAND_KIND)
    const float id=STAND_KIND;
    #elif defined(CROWN)
    const float id=2.;
    #elif defined(FOLIAGE)
    const float id=6.;
    #else
    float id=groupId;
    #endif
    float wet=0.,highlight=0.,rough=.78,alpha=1.;
    vec3 base=vec3(.23,.197,.147);
    #ifdef FOLIAGE
    const bool leaf=true;
    #else
    bool leaf=(id==7.&&grade.y>.071)||(id==8.&&grade.y<.89);
    #endif
    // Join the outer valley at the height where individual needle shadows
    // become smaller than one sample. Keep the same illumination and
    // coverage law on the two sides of the watershed.
    // Each tree enters the close lighting model over a short continuous
    // interval. Distributing those intervals across the canopy avoids
    // evaluating both the distant and local material on every needle.
    float flight=smoothstep(37.,106.,cameraPosition.y);
    float start=.823*fract(4.893*seed.z+7.371*seed.w+1.517*seed.x);
    float aerial=smoothstep(start,start+.177,flight);
    vec3 crownLight=vec3(0.);
    #ifdef FOLIAGE
    {
        float tile=floor(st.x*4.)+4.*floor(st.y*4.);
        vec4 needle;
        float optical=aerial;
        if(id==2.&&optical>0.){
            needle=highNeedles(st,hydro.z,dist,abs(n.y));
            if(optical<1.)needle=mix(texture2D(sprigs,st,-.732*optical),needle,optical);
        }else needle=texture2D(sprigs,st,-.318-.414*aerial);
        float clip=mix(.416,.151,smoothstep(8.,91.,dist));
        clip=mix(clip,mix(.313,.127,smoothstep(130.,687.,dist)),aerial);
        if(needle.a<clip)discard;
        base=pow(max(vec3(.001),needle.rgb),vec3(2.15));
        if(n.y<0.)n=-n;
        if(aerial>0.&&id==2.){
            vec4 hue=vec4(seed.r,seed.g,sat(local.y/22.7),hydro.z/31.);
            crownLight=canopyLight(base,n,-V,hydro.xy,hue);
            if(aerial>=1.){
                gl_FragColor=vec4(basinAir(crownLight,wp),1.);
                return;
            }
        }
        float shift=seed.r*.721+grade.y*.279;
        vec3 warmth=mix(vec3(.653,.938,1.113),vec3(1.18,1.069,.781),shift);
        base*=warmth*(.733+.391*seed.g);
        base*=id==2.?vec3(.815,.836,.831):vec3(.879,1.,.918);
        #ifdef CROWN
        // Dense, dark conifer interiors with blue-green outer growth.
        // Shadow travels with the terminal spray, even below the crown.
        float reach=smoothstep(.27,2.41,length(local.xz));
        float pulp=mix(.48,1.07,reach)*(.827+.233*fract(st.y*4.));
        float alpine=1.-smoothstep(4.,18.,wp.z);
        base*=mix(vec3(.826,.947,.873),vec3(.547,.854,1.026),alpine)*pulp;
        #endif
        if(tile==4.||tile==5.||tile==15.)base=mix(base,base*vec3(2.81,.692,.211),cycle*seed.b*seed.b);
        if(tile==3.)base*=vec3(1.23,1.212,1.146);
        if(tile==11.)base=base*.879+vec3(.041,.027,.013);
        n=normalize(mix(n,vec3(.113,.937,.22),.306));
        rough=.581;
    }
    #else
    if(id==0.){
        vec2 q=wp.xz;
        // One broad moisture field and two non-aligned strata of loam.
        // The low bed at the ford exposes darker wet aggregate.
        vec3 earth=texture2D(humus,q*.423).rgb;
        vec3 detail=texture2D(humus,mat2(.854,-.52,.52,.854)*q*1.213+.237).rgb;
        float fine=texture2D(humus,q*5.64).b;
        float moss=texture2D(humus,q*.139+earth.rr*.033).g;
        float growth=smoothstep(.341,.717,moss+.237*(detail.r-.5))*smoothstep(-.051,1.33,hydro.y);
        float ford=1.-smoothstep(.12,.918,hydro.y);
        vec3 soil=mix(vec3(.073,.046,.024),vec3(.241,.151,.067),earth.g);
        vec3 lichen=mix(vec3(.057,.078,.024),vec3(.181,.229,.061),detail.g);
        base=mix(soil,lichen,growth);
        base=mix(base,vec3(.123,.111,.084)*(.297+1.33*detail.g),ford);
        base*=max(.279,.097+earth.r*1.114+.537*detail.r+.197*fine);
        wet=1.-smoothstep(-.083,.514,hydro.y);
        vec3 coarse=grainNormal(wp,n,.019*earth.b+.0058*detail.b+.0017*fine);
        #ifdef TERRAIN
        if(detailLevel>=1.&&dist<9.){
            mat2 turn=mat2(.854,-.52,.52,.854);
            vec2 slope=.00868*soilSlope(.423*q)+.00574*transpose(turn)*soilSlope(turn*q*1.213+.237);
            vec3 rise=vec3(slope.x,0.,slope.y);
            vec3 ground=normalize(n-rise+n*dot(rise,n));
            n=normalize(mix(ground,coarse,smoothstep(4.3,9.,dist)));
        }else n=coarse;
        #else
        n=coarse;
        #endif
        rough=.786-.341*wet;
    }else if(id==1.||id==4.){
        float birch=smoothstep(.682,.849,grade.y);
        // Whole repeats around the circumference keep each seam closed.
        // Y and the dominant radial component supply a second scale.
        vec2 q=st*(id==4.?vec2(1.,1.73):vec2(2.,7.13))+seed.zx*.917;
        vec2 surface=vec2(wp.x-wp.z*.787,wp.y+.191*wp.z);
        vec3 fiber=texture2D(bark,q).rgb;
        vec3 crack=texture2D(bark,q*vec2(4.,2.614)+.071).rgb;
        vec3 grit=texture2D(humus,surface*.897).rgb;
        vec3 barkColor=mix(vec3(.124,.074,.041),vec3(.301,.195,.112),seed.x);
        barkColor=mix(barkColor,vec3(.354,.298,.221),birch*.751);
        float damp=smoothstep(.371,.781,fiber.b+.581*grit.y-.111*crack.r+.077*n.z);
        float lace=smoothstep(.583,.831,crack.b+.427*grit.x-.133*fiber.r);
        float bottom=id==4.?.73+.27*n.y:1.-smoothstep(.041,4.318,local.y);
        float moss=damp*bottom*mix(.716,1.,grit.r);
        float scale=mix(.422,1.14,smoothstep(.103,.674,fiber.r));
        base=barkColor*(.244+.667*fiber.r+.439*crack.r)*scale*(.731+grit.r*.472);
        base=mix(base,vec3(.232,.241,.145)*(.38+.977*grit.x),lace*.752);
        base=mix(base,vec3(.076,.107,.033)*(.033+grit.x+.684*crack.g)*scale,moss);
        float seam=smoothstep(.212,.591,fiber.g+.247*crack.g);
        float relief=.043*fiber.g+.0091*crack.g+.0057*grit.z+.013*damp+.016*seam;
        base*=mix(.597,1.113,seam)*mix(vec3(1.),vec3(.79,.864,.994),smoothstep(.0,1.,(12.-wp.z)/13.));
        vec3 cut=grainNormal(wp,n,relief);
        n=normalize(mix(n,cut,.743-.252*birch));
        rough=.749;
        if(id==4.&&grade.y>.911){
            // Cut faces reveal the cambium, darker heartwood and cracks
            // where the exposed end has dried and split along the grain.
            float theta=st.x*6.2831853;
            float radius=st.y+.027*sin(theta*4.+.62)+.046*(grit.r-.5);
            float rings=.48+.52*sin(215.*radius+2.46*crack.g);
            float groove=abs(sin(theta*7.+.87*sin(3.*theta)+.53*grit.g));
            float split=(1.-smoothstep(.01,.121+fwidth(groove),groove))*smoothstep(.43,.976,radius);
            vec3 cutWood=mix(vec3(.173,.079,.027),vec3(.463,.281,.128),smoothstep(.18,.87,radius));
            cutWood*=.548+.311*rings+.34*grit.r-.428*split;
            base=mix(cutWood,base,smoothstep(.881,.989,radius));
        }
    }else if(id==3.){
        vec3 plane=normalize(cross(dFdx(wp),dFdy(wp)));
        if(dot(plane,n)<0.)plane=-plane;
        n=normalize(mix(n,plane,.237));
        vec3 axes=n*n;axes*=axes;
        axes/=dot(axes,vec3(1.));
        vec3 axis=wp+seed.zxy*3.29;
        axis.y+=wp.z*.137-wp.x*.219;
        vec3 survey=axis*.571;
        vec3 mineral=boulder(survey,axes);
        vec3 flake=granite(axis*3.17,axes);
        vec3 floor=texture2D(humus,.294*wp.xz+wp.yy*vec2(.37,-.16)).rgb;
        float moss=smoothstep(.472,.614,floor.g+.21*flake.g+.187*(mineral.b-.5));
        moss*=smoothstep(.094,.796,n.y);
        float z=7.19*wp.y+1.7*wp.z+1.193*wp.x+mineral.g*.644+floor.g*1.41;
        float layer=sin(4.64*z)+.381*sin(12.73*z-.782*flake.g);
        float thread=1.-smoothstep(.062,.135+fwidth(z),abs(sin(z*1.98)));
        vec3 gneiss=mix(vec3(.638,.781,.928),vec3(.946,.923,.934),seed.g);
        vec3 patina=mix(mineral,vec3(dot(mineral,vec3(.272,.558,.17))),.47+.319*seed.w);
        base=gneiss*pow(max(patina,vec3(.016)),vec3(2.37));
        base*=.526+.481*flake.b+.641*grade.y+.071*layer;
        float lichen=smoothstep(.596,.689,flake.r+.27*floor.y)*smoothstep(-.32,.16,wp.y);
        base=mix(base,vec3(.298,.352,.241)*(.671+.943*flake.g),lichen*.763);
        base+=vec3(.091,.106,.12)*(thread*smoothstep(.391,.82,mineral.r));
        wet=seed.r*(1.-smoothstep(-.465,.091,wp.y+.13*(floor.r-.47)+.086*flake.r));
        base=mix(base,vec3(.087,.148,.047)*(.316+1.43*flake.r),moss*(1.-wet));
        vec3 facets=grainNormal(wp,n,.012*mineral.b+.0047*flake.r+.0023*layer+.021*moss);
        vec3 groove=relief(survey,axes)+relief(axis*2.647,axes)*.426;
        n=normalize(mix(n,facets,.684-.14*wet)+groove*(.932-.49*moss));
        rough=.793-.531*wet;
        highlight=.195*wet;
    }else if(id==8.){
        if(leaf){
            vec3 old=vec3(.034,.064,.031),bud=vec3(.218,.341,.081);
            float growth=grade.y*.693+seed.r*.137+.191*st.y;
            base=mix(old,bud,growth*growth)*(.66+.521*seed.g);
            n=normalize(n+vec3(.061,.443,.172));
            rough=.438;
        }else{
            base=mix(vec3(.09,.039,.016),vec3(.396,.174,.051),st.y*.67+seed.z*.233);
            rough=.729;
        }
    }else if(id==7.){
        // Echo the tilt of the lateral veins at the scalloped margin.
        // Filter the serrations before they collapse to a fraction of a pixel.
        if(grade.y>.941){
            base=vec3(.196,.223,.053)*(.638+.428*seed.r);
            rough=.536;
        }else if(leaf&&grade.y<.144){
            if(grade.y<.101){
                float vein=cos(27.*st.x+2.3*sin(st.y*3.14159));
                vec3 heart=vec3(.771,.537,.134);
                vec3 edge=vec3(.852,.868,.816);
                base=mix(heart,edge,smoothstep(.016,.443,st.y));
                base*=.959+.041*vein*(1.-smoothstep(.031,.128,fwidth(st.x)));
                rough=.496;
            }else{
                base=vec3(.847,.422,.029);
                rough=.673;
            }
        }else if(leaf){
            float across=abs(st.x*2.-1.);
            vec3 pigment=texture2D(humus,wp.xz*1.41+wp.yy*1.731).rgb;
            float cycles=st.y*(11.+6.*grade.y)+.083*pigment.b;
            float resolve=1.-smoothstep(.123,.54,fwidth(cycles));
            float phase=6.283185*(cycles-.623*across+.163*across*across);
            float sine=sin(phase);
            float notch=1.-abs(fract(cycles+.379*st.x)-.47)*1.946;
            if(across>1.-.136*notch*notch*resolve)discard;
            float green=seed.x*.408+grade.y*.532+.121*pigment.r;
            float midrib=1.-smoothstep(.011,.073+.471*fwidth(st.x),across);
            float vein=pow(.5+.5*sine,8.)*resolve;
            float crest=1.-smoothstep(.13,.76,across);
            vec3 older=vec3(.027,.096,.017),tip=vec3(.236,.349,.06);
            base=mix(older,tip,sat(green))*(.541+.433*pigment.x+.24*seed.g);
            base*=.844+.136*st.y+.061*crest+.193*vein;
            base+=vec3(.086,.082,.025)*(midrib*(1.-.642*st.y)+.544*smoothstep(.816,.984,across));
            n=normalize(n+.112*vec3(.04,1.,.12)+
                vec3(.146,.09,.043)*(resolve*sine*.38+.31*vein+.23*(pigment.b-.5)));
            rough=.33+.172*pigment.b;
        }else{
            // A dew bead reflects the bright sky above its inverted image
            // of the green blade. A narrow caustic stains the lower lip.
            vec3 bounce=reflect(-V,n);
            vec3 ray=refract(-V,n,.751);
            float facing=sat(dot(n,V));
            float fresnel=.023+.943*pow(1.-facing,5.);
            vec3 sky=mix(vec3(.033,.064,.013),skyColor*1.476,smoothstep(-.08,.167,bounce.y));
            vec3 core=mix(vec3(.036,.071,.019),vec3(.163,.291,.074),smoothstep(-.37,.279,-ray.y));
            float sun=pow(sat(dot(bounce,valleySun)),87.);
            float sheen=pow(sat(dot(bounce,normalize(vec3(.329,.87,.31)))),24.);
            float bead=pow(sat(dot(-ray,normalize(V+vec3(.147,-.26,.04)))),158.);
            vec3 lens=mix(core,sky,.168+.769*fresnel)+.61*bead*vec3(.84,1.,.55);
            lens+=keyColor*(5.93*sun+.769*sheen);
            gl_FragColor=vec4(forestAir(lens,wp,6.),1.);
            return;
        }
    }else if(id==9.){
        // Broken edges, faded ribs and fungal lesions on wet leaves.
        float side=abs(st.x*2.-1.);
        vec3 stain=texture2D(humus,wp.xz*3.67+17.18*seed.zx).rgb;
        vec3 flecks=texture2D(humus,wp.xz*11.24+4.37*seed.yw).rgb;
        float phi=6.28318*(st.y*(7.+4.*seed.y)-.373*side+.173*stain.r);
        float teeth=fract(phi*.15915+.07*flecks.b);
        float sharp=1.-smoothstep(.97,4.91,fwidth(phi));
        float erosion=smoothstep(.422,.706,stain.r+.23*flecks.g);
        float cut=sharp*(.073*teeth+.277*erosion*erosion*seed.r);
        float rib=1.-smoothstep(.017,.058+.387*fwidth(st.x),side);
        float veins=pow(.5+.5*cos(phi),8.)*sharp;
        float tint=sat(.653*seed.y+.391*stain.g-.123*erosion+.147*flecks.r);
        base=mix(vec3(.087,.024,.012),vec3(.391,.136,.032),tint);
        base=mix(base,vec3(.199,.196,.037),.81*seed.z*seed.z);
        base*=.293+.413*stain.r+.521*flecks.g+.341*grade.y;
        base*=1.-.368*erosion-.371*side*seed.x;
        base+=vec3(.113,.072,.021)*(.643*rib+.274*veins)*(1.-.623*st.y);
        if(grade.y>.934)base=vec3(.114,.054,.019);
        else if(side>1.-cut)discard;
        wet=.031+.327*seed.w;
        rough=.586-.186*seed.r;
        highlight=.072*wet;
    }else if(id==5.){
        float theta=st.x*6.283185;
        vec3 dye=texture2D(humus,wp.xz*4.41+wp.yy*1.712).rgb;
        float grain=theta*43.+.712*sin(4.*theta+6.83*st.y);
        float clarity=1.-smoothstep(.75,3.04,fwidth(grain));
        if(grade.y<.271){
            base=mix(vec3(.307,.184,.095),vec3(.779,.613,.372),smoothstep(.07,.67,st.y));
            base*=.831+.271*dye.r+.09*clarity*cos(grain);
            rough=.642;
        }else{
            float roll=smoothstep(.338,.422,st.y+.071*(dye.r-.5));
            float rib=pow(max(0.,.5+.5*cos(grain)),3.)*clarity;
            vec3 gills=vec3(.647,.447,.239)*(.821+.41*rib);
            float warmth=sat(.571*seed.z+.552*grade.y+.463*dye.g-.326);
            vec3 cap=mix(vec3(.211,.043,.008),vec3(.697,.284,.052),warmth);
            cap=mix(cap,vec3(.886,.543,.252),.694*(1.-smoothstep(.373,.616,st.y)));
            float scale=smoothstep(.641,.803,dye.r+.241*(grade.y-.6))*.441;
            cap=mix(cap,vec3(.84,.577,.319),scale)*(.631+.637*grade.y+.213*rib*(1.-st.y));
            base=mix(gills,cap,roll);
            rough=mix(.638,.233,roll)+.086*dye.r;
            highlight=.121*roll;
            n=normalize(n+.077*vec3(cos(theta),.39,sin(theta))*clarity*cos(grain));
        }
    }
    #endif
    // Depth above the uneven freezing line. The wet side of the trail
    // stays brown while snow settles on upward-facing sprigs and ledges.
    float altitude=11.92-wp.z+min(3.13,max(0.,wp.y)*.12);
    float cover=0.;
    if(id==10.&&altitude<=-2.41)discard;
    if(altitude> -2.41){
       vec2 uv=wp.xz+vec2(.411,.817)*wp.y;
       float a=texture2D(humus,uv*.176).r;
       float b=texture2D(humus,uv*.981+.032).g;
       float c=texture2D(humus,uv*3.477+.173).r;
       float crystalline=.67*a+.19*b+.14*c;
       float snowpack=smoothstep(-.41,14.63,altitude+7.41*(a-.49)+1.183*sin(.883*wp.x));
       float shelter=smoothstep(.0,.733,n.y+.126*(b-.47));
       float slope=leaf?.163+.349*shelter:shelter;
       if(id==1.)slope*=.647;
       float surface=slope+.671*(crystalline-.426)+.51*snowpack;
       float hold=smoothstep(.528,.83,surface);
       cover=snowpack*hold*(id==2.?.826:1.);
       if(id==2.){
           // The upper spray holds a cap, with dark new tips hanging
           // below it. Break up the deposits across groups of needles.
           float cluster=.52*a+.27*b+.21*c;
           float shelf=.33*shelter+.291*grade.y+.156*seed.r-.132*fract(4.*st.y);
           float tuft=.988*cluster+shelf+.072*sin(local.x*4.31+local.y*6.6);
           float mass=smoothstep(.857,1.064,tuft);
           cover=snowpack*(.003+.579*mass)*(.173+.827*hold);
       }
       if(id==10.){
           // Accumulations on actual branch forks have a cold underside
           // and a brighter, broken crust on the exposed crown.
           float edge=.183+.478*(1.-grade.y)+.263*(b-.5);
           if(snowpack<edge)discard;
           // Wind scours the thin ends of an overhang, exposing the
           // tips of sprays and a fine, uneven lower edge.
           float overhang=.531-.49*n.y;
           float porous=.446*b+.554*c+.169*grade.x+.063*grade.y;
           if(porous<overhang*.381+.099)discard;
           n=grainNormal(wp,n,.016*a+.008*b+.0038*c);
           cover=1.;
       }
       if(id==0.)cover=snowpack*(.91+.09*hold);
       if(id==4.)cover*=.883;
       if(id==1.)cover*=.387*smoothstep(.12,.53,n.y);
       vec3 firn=vec3(.74,.827,.961)*(.712+.489*c+.13*b);
       if(id==10.)firn*=mix(vec3(.384,.526,.698),vec3(1.014,1.022,.984),
                             smoothstep(-.823,.619,n.y+.3*(a-.5)));
       base=mix(base,firn,cover);
       rough=mix(rough,.523,cover);
       wet*=1.-cover;
       n=normalize(mix(n,vec3(0.,1.,0.),cover*(id==10.?.124:.312)));
       highlight+=cover*.233;
    }
    float mask=sunMask(wp+n*.089,dist<24.?.388:.979);
    float ao=mix(contactMask(wp.xz),1.,smoothstep(.24,6.7,wp.y));
    ao*=max(.133,grade.x);
    #ifdef TERRAIN
    if(abs(wp.x+11.)<6.&&abs(wp.z-13.)<5.){
        vec2 shade=animalShade(wp.xz);
        ao*=shade.x;
        mask*=shade.y;
    }
    #endif
    float nl=sat(dot(n,valleySun));
    float up=sat(.38+.62*n.y);
    float through=pow(sat(dot(-V,valleySun)),3.3);
    float ambient=.468+.518*up;
    vec3 fill=vec3(.141,.109,.061)*(1.-up)+skyColor*ambient;
    if(leaf){
        nl=.289+.54*abs(dot(n,valleySun));
        base*=1.+.427*through*(1.-cover);
        fill*=1.+.292*seed.z*(1.-cover);
        // Filtered skylight reflected by the shallow water. The pale
        // underside of a blade remains readable when back-lit.
        float bounce=(1.-smoothstep(.32,6.3,wp.y))*(1.-smoothstep(7.,18.,dist));
        fill+=bounce*vec3(.116,.148,.151);
    }
    if(id==1.||id==4.||id==3.){
        // Diffuse light reflected from the opposite bank reaches the
        // lower trunk even when the sun is occluded by the canopy.
        float reflection=sat(dot(n,vec3(.71,.22,.61))*.647+.497);
        float root=1.-smoothstep(2.3,13.7,wp.y);
        float sky=1.-smoothstep(12.,29.,dist);
        fill+=vec3(.146,.129,.092)*reflection*root;
        ao=mix(ao,.691+.162*up,root*sky*.253);
    }
    float frost=smoothstep(1.12,19.32,altitude);
    // Direct sunlight is still warm. The upward hemisphere of the
    // snowfield fills the shaded side of bark and boughs with blue.
    fill+=frost*vec3(.147,.243,.396)*(.348+.473*(1.-up));
    vec3 cold=mix(keyColor,vec3(2.31,2.104,1.947),frost);
    if(id==10.||id==2.){
        float pad=mix(.31,.96,smoothstep(-.327,.942,n.y))*(.627+.352*grade.x);
        mask*=mix(1.,pad,cover);
        fill*=mix(vec3(1.),vec3(.763,.831,.968),cover);
    }
    vec3 diffuse=base*(fill*ao+cold*nl*mask);
    if(leaf)diffuse+=mask*(1.-cover)*(.13+.81*through)*base*vec3(1.38,1.44,.621);
    vec3 H=normalize(V+valleySun);
    float gloss=pow(sat(dot(H,n)),mix(418.,11.,rough));
    float grazing=pow(1.-sat(abs(dot(V,n))),4.);
    vec3 spec=keyColor*mask*nl*gloss*(.036+highlight+.072*grazing);
    if(id==8.&&!leaf){
        float rim=pow(1.-sat(abs(dot(n,V))),2.);
        diffuse+=base*(.081+.206*rim+.057*st.y);
    }
    if(wet>0.){
        diffuse*=1.-wet*.379;
        spec+=wet*skyColor*(.104+.622*grazing)*ao;
        if(id==3.){
           // Grazing reflections from bright canopy and shallow water
           // pool around the wetted face of each stone.
           vec3 ray=reflect(-V,n);
           float sky=smoothstep(-.11,.49,ray.y);
           float opening=sunMask(wp+ray*4.,3.31);
           spec+=wet*(.043+.413*grazing)*mix(vec3(.092,.247,.224),
             vec3(.187,.261,.336)+vec3(.812,.896,.913)*opening,sky);
        }
    }
    float samples=detailLevel<2.?5.:detailLevel<3.?9.:12.;
    if(id==2.&&dist>16.)samples=min(samples,4.);
    float rimIce=pow(sat(1.-dot(n,V)),2.)*.124+pow(sat(dot(n,H)),56.)*.713;
    spec+=cover*rimIce*vec3(.483,.633,1.127)*(.132+mask)*.572;
    vec3 shading=id==2.?mix(diffuse+spec,crownLight,aerial):diffuse+spec;
    gl_FragColor=vec4(forestAir(shading,wp,samples),alpha);
}
`,Pn=`attribute vec4 river;
varying vec3 wp;
varying vec4 hydro;
varying float bed;
uniform float forestTime;
uniform int waterCount;
uniform vec4 waterHit[6];
void main(){
    wp=position;
    hydro=river;
    float s=river.w,t=forestTime;
    float ripple=.013*sin(.921*s-1.187*t+river.z*4.51)+.0084*sin(3.483*s-3.783*t+river.z*8.41);
    for(int i=0;i<waterCount;i++){
      vec4 impact=waterHit[i];
      float skip=impact.y;
      float k=length(position.xz-impact.xz)-2.682*impact.w;
      ripple+=skip*.062*exp(-k*k*2.2)*cos(9.*k);
    }
    wp.y=river.x+ripple;
    bed=wp.y-position.y;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,jn=`uniform int waterCount;
uniform vec4 waterHit[6];
varying vec3 wp;
varying vec4 hydro;
varying float bed;
uniform sampler2D mirrorImage,eddies,incident;
uniform float mirrorAmount,clarity;
uniform mat4 projectionMatrix;
uniform mat4 riverProjection;
vec2 velocity(){
    vec2 dx=dFdx(wp.xz),dy=dFdy(wp.xz);
    float d=dx.x*dy.y-dx.y*dy.x;
    vec2 grad=dFdx(hydro.w)*vec2(dy.y,-dy.x)+dFdy(hydro.w)*vec2(-dx.y,dx.x);
    return normalize(grad*sign(d)+vec2(-.000001,-.000001));
}
vec3 currentMap(vec2 p,vec2 flow,float age){
    float a=fract(age),b=fract(age+.5);
    float w=smoothstep(0.,1.,abs(2.*a-1.));
    return mix(texture2D(humus,p-flow*a).rgb,texture2D(humus,p-flow*b+.371).rgb,w);
}
void main(){
    vec3 V=normalize(cameraPosition-wp);
    float range=length(cameraPosition-wp);
    float time=forestTime;
    vec2 river=velocity();
    vec2 mapUV=(wp.xz+vec2(20.,-8.))/vec2(40.,80.);
    float edge=min(min(mapUV.x,1.-mapUV.x),min(mapUV.y,1.-mapUV.y));
    vec3 wake=texture2D(eddies,clamp(mapUV,0.,1.)).rgb*smoothstep(.0,.028,edge);
    vec2 drift=river*(.386+.152*cos(hydro.z*3.6))+
               vec2(.138,-.077)*wake.y*sin(time*1.973+hydro.w*2.67);
    vec3 ripple=currentMap(wp.xz*.197,drift*.69,time*.347);
    vec3 capillary=currentMap(wp.xz*.731,drift*1.321,time*.733);
    vec3 fine=currentMap(wp.xz*1.861,drift*1.827,time*1.381);
    float a=dot(wp.xz,vec2(3.6,2.741))+.489*hydro.w+time*1.217;
    float b=dot(wp.xz,vec2(5.3,-3.421))-time*2.84;
    vec2 irregular=vec2(.431*sin(a+.851*sin(b)),.377*cos(b+1.721*sin(a)));
    vec2 tangent=(ripple.rg-.5)*.084+(capillary.gb-.5)*.118+irregular*.036;
    tangent+=(fine.gb-.5)*(.034+.11*wake.g);
    tangent*=1.+wake.x*.821+wake.y*1.727;
    // A capillary ring and its smaller reflected wave travel away from
    // the same point at which the physical raindrop meets the ford.
    float rain=rainBank(wp.xz)*(1.-smoothstep(6.9,18.1,range));
    if(rain>.001){
        vec2 cell=floor(wp.xz/.45);
        vec4 seed=rainCell(cell);
        float dt=rainPeriod(seed);
        float age=fract(time/dt+seed.w)*dt;
        vec2 dp=wp.xz-rainOrigin(cell,seed)-.019*age*river;
        float dist=length(dp);
        float front=dist-.392*age;
        float ring=exp(-12261.*front*front)*front*219.;
        float back=exp(-19012.*sq(front+.017));
        float motion=ring+.22*back;
        float intensity=smoothstep(.001,.024,age)*(1.-smoothstep(.048,.263,age));
        tangent+=dp/max(.001,dist)*(.279*rain*motion*intensity);
    }
    float foamWake=.0;
    for(int i=0;i<waterCount;i++){
      vec4 impact=waterHit[i];
      float skip=impact.y;
        // A group of capillary waves overtakes the slower, broad swell.
        vec2 offset=wp.xz-impact.xz;
        float dist=length(offset);
        float k=dist-2.682*impact.w;
        float phase=9.*k+.273*irregular.y;
        float ring=skip*exp(-k*k*2.2);
        float fineWave=skip*exp(-.771*k*k)*sin(17.12*k+6.84*impact.w);
        tangent+=(.407*ring*sin(phase)+.076*fineWave)*offset/max(.01,dist);
        foamWake+=ring*(.369+.52*cos(phase));
    }
    vec3 N=normalize(vec3(tangent.x,1.,tangent.y));
    vec3 ray=reflect(-V,N);
    vec3 light=valleyMist(ray);
    vec3 tree=mix(vec3(.049,.074,.063),vec3(.248,.297,.223),ripple.r*.31);
    light=mix(tree,light,smoothstep(.471,.701,ripple.g));
    vec4 p=riverProjection*vec4(wp.x,-.43,wp.z,1.);
    vec2 uv=p.xy/max(.00001,p.w)*.5+.5+tangent*vec2(.716,1.241);
    float frame=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
    vec2 sampleUV=clamp(uv,.001,.999);
    vec3 mirror=texture2D(mirrorImage,sampleUV).rgb;
    light=mix(light,mirror,mirrorAmount*smoothstep(.0,.032,frame));
    float fresnel=.031+.953*pow(1.-sat(dot(N,V)),4.87);
    float visibility=sunMask(wp,.773);
    // Find the approximate intersection of the transmitted ray with
    // the submerged gravel. Inside the camera frame the real opaque
    // colour includes individually modeled rocks and tree shadows.
    vec3 refracted=refract(-V,N,.75019);
    float depth=max(0.,bed)/max(.16,-refracted.y);
    vec3 hit=wp+refracted*depth;
    vec3 gravel=texture2D(humus,hit.xz*.728+tangent*.181).rgb;
    vec3 gravelFine=texture2D(humus,hit.xz*1.85+tangent*.236).rgb;
    vec3 bottom=mix(vec3(.159,.118,.073),vec3(.043,.099,.087),smoothstep(.0,.55,bed));
    bottom*=.131+1.17*gravel.r+.55*gravelFine.r;
    bottom*=vec3(.54,.618,.677)+keyColor*visibility*.332;
    if(clarity>0.){
        vec4 h=projectionMatrix*viewMatrix*vec4(hit,1.);
        vec2 sampleBed=h.xy/max(.0001,h.w)*.5+.5;
        float border=min(min(sampleBed.x,sampleBed.y),min(1.-sampleBed.x,1.-sampleBed.y));
        vec3 raw=texture2D(incident,clamp(sampleBed,0.,1.)).rgb;
        float use=clarity*smoothstep(.0,.073,border);
        bottom=mix(bottom,min(raw,vec3(.873,.812,.667)),use*.961);
    }
    // Shallow caustics move with the flow but remain attached to the bed.
    vec2 caustic=currentMap(hit.xz*.365,drift*.397,time*.371).rg;
    float curl=abs(.766*caustic.y+.177*ripple.g+.13*caustic.x-.56);
    float lens=(1.-smoothstep(.011,.076+fwidth(curl),curl))*smoothstep(.04,.24,depth);
    bottom*=vec3(.967,1.021,1.023)*(1.+.92*visibility*lens);
    bottom*=1.-.389*wake.b;
    vec3 absorption=exp(-vec3(2.217,.771,1.047)*depth);
    vec3 scatter=vec3(.029,.098,.082)*(1.-exp(-1.641*depth))*(.738+.853*visibility);
    vec3 c=mix(bottom*absorption+scatter,light,clamp(fresnel+.084,0.,1.));
    float rim=1.-smoothstep(.021,.104,abs(bed-.033+ripple.r*.027));
    float bubble=.482*capillary.r+.311*ripple.g+.283*fine.b;
    float froth=smoothstep(.469,.617,bubble);
    float crest=clamp(wake.x*.866+1.057*wake.y+rim,.0,1.);
    float foam=min(1.,crest*(.114+.847*froth)*(.696+.249*fine.g)+foamWake*(.47+.481*froth));
    c=mix(c,(vec3(.207,.261,.286)+keyColor*visibility*.247)*(.366+1.298*capillary.b),foam);
    float glint=pow(sat(dot(ray,valleySun)),881.);
    c+=keyColor*visibility*glint*3.49;
    float edgeJoin=max(smoothstep(91.,129.,wp.z),smoothstep(86.,128.,-wp.x));
    if(edgeJoin>.0){
        if(edgeJoin>=1.&&abs(hydro.z)>1.334)discard;
        c=mix(c,reachWater(wp,V,range,hydro.z),edgeJoin);
    }
    vec3 finalWater=forestAir(c,wp,7.);
    if(edgeJoin>.0)finalWater=mix(finalWater,basinAir(c,wp),edgeJoin);
    gl_FragColor=vec4(finalWater,1.);
}
`,Hn=async e=>{const t=new Et;t.name="Forest / the ford";const[c,l,{overstory:o,wing:r,roe:a,spider:f},q,M]=await Promise.all([Sn(e),Mn(e),qn(e),ln(e),zt(e,"stratus")]),u=Dt(M);t.userData.air=u,t.add(u.sky);const i=kn(t,l),s={...i.shared,...u.uniforms,tracks:{value:Array.from({length:8},()=>new Se)},deer:{value:Array.from({length:2},()=>new Se)},elevation:{value:l.elevation},...Object.fromEntries(Object.entries(c).map(([k,y])=>[k,{value:y}])),pixels:{value:0},forestTime:{value:0},cycle:{value:0},detailLevel:{value:e.quality},mirrorPass:{value:0}},v=$t(e,t,Ft+`
`+Tn+`
`,s),{program:x}=v,j=Array.from({length:11},(k,y)=>new pe({defines:{...y===0?{TERRAIN:1}:y===2?{FOLIAGE:1,CROWN:1}:y===6?{FOLIAGE:1}:{},...e.live&&[0,1,3,10].includes(y)?{STAND_KIND:y+".0"}:{}},uniforms:{...s,groupId:{value:y}},vertexShader:Dn,fragmentShader:x+Ot+Fn,side:Ce})),g=new we(l.ground,j[0]);g.name="Eroded banks",t.add(g);const b=o(t,j,l.at),T=bn(t,l,s,x,e.quality<2),h=zn(t,l,s),n={layer:6,active:!1,incident:{value:null}},w={incident:n.incident,clarity:{value:0},...s,mirrorImage:{value:null},mirrorAmount:{value:0},riverProjection:{value:new Ve}},d=new we(l.stream,new pe({uniforms:w,vertexShader:Pn,fragmentShader:x+Ut+qt+jn,side:Ce}));d.name="Spring water",d.renderOrder=2,t.add(d);const m=cn(t,a,l.at,x,s,q),p=dn(t,s,l.at,f.geometry,x),S=un(r)(t,x,s),P=yn(t,e,x,s),z=gn(e,t,d,u.sky,w),C=[];t.traverse(k=>{const y=k.material;y&&!Array.isArray(y)&&y.transparent&&C.push(k)});const _=7;t.userData.weatherLayer=_;const F=[new it(new I(-7.86,-.09,-.13),new I(7.86,3.524,.13)),...[-7.806,7.806].map(k=>new it(new I(k-.164,.27,-5.77),new I(k+.164,3.27,.01)))],U=new bt,B=new Ve;return{scene:t,shot:Gt,tap:i.tap,anchors:i.anchors,transmission:n,dispose(){z.dispose(),v.dispose()},update(k){if(t.visible=!0,n.active=!1,k.u>1.014&&t.userData.baking!==!0){if(B.multiplyMatrices(k.camera.projectionMatrix,k.camera.matrixWorldInverse),U.setFromProjectionMatrix(B),t.visible=F.some(y=>U.intersectsBox(y)),t.visible&&k.camera.position.z<-.18){const y=k.camera.matrixWorld.elements,$=k.camera.projectionMatrix.elements,{x:Q,z:L}=k.camera.position;let A=!1;for(let D=0;D<4;D++){const W=(D&1?1:-1)/$[0],ee=(D&2?1:-1)/$[5],V=y[0]*W+y[4]*ee-y[8],X=y[2]*W+y[6]*ee-y[10];(X>=0||Math.abs(Q+(-5.82-L)*V/X)>7.52)&&(A=!0)}t.visible=A}if(!t.visible)return}i.update(k),s.pixels.value=k.height*.5*k.camera.projectionMatrix.elements[5],s.forestTime.value=k.time,s.cycle.value=(k.loop%5+5)%5*.25,s.detailLevel.value=k.quality,u.update(k.time,k.loop),l.trim(k.camera),m(k),p(k),S(k),P(k),T(k),v.update(k),z.update(k,b),b(k),w.clarity.value=k.quality>0?w.mirrorAmount.value:0,n.active=w.clarity.value>1e-5;for(const y of C)y.layers.set(0);if(d.layers.set(n.active?n.layer:0),h(k,n.active?n.layer:0),k.live&&k.u>=.371)for(const y of C)y.layers.set(_)}}};export{Hn as makeForest};
