(function(){"use strict";function A(a){return a=Math.imul(a^a>>>16,2146121005),a=Math.imul(a^a>>>15,2221713035),((a^a>>>16)>>>0)/4294967296}const{cos:z,sin:k}=Math;function T(a){const n=new Float32Array(a*4);for(let t=0;t<a;t++)E(n,t);return n.buffer}function E(a,n){const t=n*5,o=A(t)*6.28318531,s=A(t+1),r=A(t+2),i=A(t+3),e=A(t+4);F(a,n,o,s,r,i,e,9)}function F(a,n,t,o,s,r,i,e){const d=z(t*3+1.7*o),c=r<.83?1:.65,b=1-(1-o)**1.69,f=(r-.5)*(r<.08?.552:.018),m=6.28318531*b+2*t,g=3.67+1.55*z(m)+.51*d+.09*s+f;let u=g*z(t)*c,P=(1.21*k(m)+.57*d+.67*k(t*2)+s*.12+f)*c*(r<.18?-1:1),l=g*k(t)*c;const h=17/e,p=.137*h;for(let w=0;w<e;w++){const y=.044*s+.066*h*(w+(e===9?.5:0)),v=y+(e===9?0:.033),M=u*1.3,U=P*.92,C=l*1.14,j=M+(.61*k(U+y)+.77*z(C+.21))*p*.65,G=U+(.75*k(C+y)+.44*z(M+.71))*p*.46,B=C+(.41*k(M+y)+.68*z(U+.41))*p*.57;u+=p*(.61*k(G+v)+.77*z(B+.21)),P+=p*(.75*k(B+v)+.44*z(j+.71)),l+=p*(.41*k(j+v)+.68*z(G+.41))}const x=(i-.5)*(r>.1?.023:.16);a[n*4]=u+x,a[n*4+1]=P+x,a[n*4+2]=l+x,a[n*4+3]=s+.46*r}function D(a){const n=a<=327680,t=n?39:63,o=n?4:6,s=n?168:246,r=n?206:334,i=n?57:98,e=n?[.292,.93,.131]:[.292,.93,.131,.726],d=t*o,c=d*(s+1),b=e.length*(i+1)*(r+1),f=new Float32Array((c+b)*4),m=new Float32Array(d*2),g=Math.PI*2;let u=0,P=0;for(let l=0;l<t;l++){const h=118823+l*9,p=A(h)*g,x=A(h+1),w=A(h+2),y=l%7===3?.148:l%8===1?.912:.37+.435*A(h+3),v=.147+.782*A(h+4),M=p+.191*Math.sin(l),U=.18*(A(h+5)-.5);for(let C=0;C<o;C++){const j=(C+.5-o*.5)*(.78+1.03*A(h+6));m[P++]=(.36+.64*A(h+7))/(1+.28*j*j),m[P++]=w+.022*j;for(let G=0;G<=s;G++){const B=G/s,_=2*B-1,Y=l%3===1?.009+B*.977:.083+.741*x+.065*k(B*4.31+p),N=M+(l%3===1?.18:v)*_+U*k(B*3.613+w*5.7),H=.28+.44*w+.194*k(3.72*B+p)+j*.019;f[u++]=N+j*(.0083+.0047*k(g*B)),f[u++]=Y,f[u++]=H,f[u++]=y}}}for(let l=0;l<e.length;l++){const h=e[l],p=l*1.73;for(let x=0;x<=r;x++)for(let w=0;w<=i;w++){const y=x===r?0:x*(g/r),v=w/i,M=.52+.334*k(3*y+v*4.61+p)+.126*z(4*y-v*12.53+p);f[u++]=y,f[u++]=v,f[u++]=M,f[u++]=h}}return{strokes:d,steps:s,lineCount:c,n:r,m:i,layers:e,seeds:f,light:m}}function R(a,n=9){const t=a.seeds,o=new Float32Array(t.length);for(let s=0;s<t.length;s+=4)F(o,s/4,t[s],t[s+1],t[s+2],t[s+3],.5,n);return o}async function S(a,n){const t=new Float32Array(n*4),o=a.seeds,s=new Float32Array(o.length),r=new MessageChannel,i=()=>new Promise(e=>{r.port1.onmessage=()=>e(),r.port2.postMessage(0)});try{const e=n+o.length/4;let d=performance.now()+4;for(let c=0;c<e;c++){if(c<n)E(t,c);else{const b=c-n,f=b*4;F(s,b,o[f],o[f+1],o[f+2],o[f+3],.5,9)}c%512===511&&performance.now()>d&&(await i(),d=performance.now()+4)}return{points:t.buffer,knots:s}}finally{r.port1.close(),r.port2.close()}}function q(a,n){const{strokes:t,steps:o,light:s}=a,r=new Float32Array(t*(o+1)*2*10),i=new Uint32Array(t*o*6);let e=0,d=0;for(let c=0;c<t;c++){const b=c*(o+1);let f=0;for(let m=0;m<=o;m++){const g=4*(b+m),u=m?g-4:g,P=m<o?g+4:g,l=n[g],h=n[g+1],p=n[g+2];f+=Math.hypot(l-n[u],h-n[u+1],p-n[u+2]);const x=n[P]-n[u],w=n[P+1]-n[u+1],y=n[P+2]-n[u+2],v=1/Math.max(1e-4,Math.hypot(x,w,y)),M=e/10;m<o&&(i[d++]=M,i[d++]=M+1,i[d++]=M+2,i[d++]=M+2,i[d++]=M+1,i[d++]=M+3);for(let U=-1;U<=1;U+=2)r[e++]=l,r[e++]=h,r[e++]=p,r[e++]=x*v,r[e++]=w*v,r[e++]=y*v,r[e++]=U*s[c*2],r[e++]=m/o,r[e++]=f,r[e++]=s[c*2+1]}}return{path:r.buffer,index:i.buffer}}function I(a,n){const{n:t,m:o,layers:s,lineCount:r}=a,i=r*4,e=new Float32Array(s.length*(o+1)*(t+1)*8),d=new Uint32Array(s.length*o*t*6);let c=0,b=0;for(let f=0;f<s.length;f++){const m=f*1.73,g=c;for(let l=0;l<=t;l++)for(let h=0;h<=o;h++){const p=l*(2*Math.PI/t),x=h/o,w=i+c/2,y=c/8,v=y+o+1;l<t&&h<o&&(d[b++]=y,d[b++]=y+1,d[b++]=v,d[b++]=v,d[b++]=y+1,d[b++]=v+1),e[c++]=n[w],e[c++]=n[w+1],e[c++]=n[w+2],e[c++]=n[w+3],e[c++]=p,e[c++]=x,e[c++]=m,e[c++]=1}const u=(o+1)*8,P=t*o/(8*Math.PI);for(let l=0;l<=t;l++)for(let h=0;h<=o;h++){const p=g+l*u+h*8,x=l?p-u:p+u*(t-1),w=l<t?p+u:p-u*(t-1),y=h?p-8:p,v=h<o?p+8:p,M=e[w]-e[x],U=e[w+1]-e[x+1],C=e[w+2]-e[x+2],j=e[v]-e[y],G=e[v+1]-e[y+1],B=e[v+2]-e[y+2],_=Math.hypot(U*B-C*G,C*j-M*B,M*G-U*j)*P;e[p+7]=Math.min(1.94,Math.pow(27/(.93+_),.746))}}return{slices:e.buffer,cells:d.buffer}}var O=`// Material coordinates of several optical sheets, advected by an incompressible
// trigonometric vector field. The browser animates the integrated field further
// in the draw shader. This is a speculative visualization, not particle physics.
@group(0) @binding(0) var<storage,read_write> cells:array<vec4f>;
fn scramble(n:u32)->u32{
 var s=n;
 s^=s>>16u;
 s*=0x7feb352du;
 s^=s>>15u;
 s*=0x846ca68bu;
 return s^(s>>16u);
}
fn rand(i:u32)->f32{return f32(scramble(i))*(1./4294967296.);}
fn curl(p:vec3f,w:f32)->vec3f{
  let m=p*vec3f(1.3,.92,1.14);
  return sin(m.yzx+w)*vec3f(.61,.75,.41)+cos(m.zxy+vec3f(.21,.71,.41))*vec3f(.77,.44,.68);
}
override cloud:u32;
@compute @workgroup_size(128)
fn main(@builtin(global_invocation_id) id: vec3u){
 let idx=id.x;
 if(idx>=arrayLength(&cells)){return;}
 var seed:vec4f;
 var w=.5;
 if(idx<cloud){
   seed=vec4f(rand(idx*5u)*6.28318531,rand(idx*5u+1u),rand(idx*5u+2u),rand(idx*5u+3u));
   w=rand(idx*5u+4u);
 }else{
   seed=cells[idx];
 }
 let a=seed.x;let b=seed.y;let f=seed.z;let h=seed.w;
 let wave=cos(a*3.+1.7*b);
 let g=select(.65,1.0,h<.83);
 let rim=1.-pow(1.-b,1.69);
 let width=select(.018,.552,h<.08);
 let d=(h-.5)*width;
 let theta=6.28318531*rim+2.*a;
 let r=3.67+1.55*cos(theta)+.51*wave+.09*f+d;
 var p=vec3f(r*cos(a),1.21*sin(theta)+.57*wave+.67*sin(a*2.)+f*.12+d,r*sin(a))*g;
 p.y*=select(1.,-1.,h<.18);
 let k=.137;
 for(var j=0u;j<17u;j++){
    let c=.044*f+.066*f32(j);
    let v=curl(p,c);
    p+=k*curl(p+v*k*.5,c+.033);
 }
 let thickness=select(.16,.023,h>.10);
 p+=(w-.5)*thickness;
 cells[idx]=vec4f(p,f+.46*h);
}
`;async function W(a,n){const t=navigator.gpu;if(!t)throw Error("WebGPU unavailable");const o=await t.requestAdapter();if(!o)throw Error("No compute adapter");const s=await o.requestDevice();try{const r=a*16+n.byteLength,i=s.createBuffer({size:r,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});s.queue.writeBuffer(i,a*16,n);const e=s.createBuffer({size:r,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),d=s.createShaderModule({code:O}),c=await s.createComputePipelineAsync({layout:"auto",compute:{module:d,entryPoint:"main",constants:{cloud:a}}}),b=s.createBindGroup({layout:c.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:i}}]}),f=s.createCommandEncoder(),m=f.beginComputePass();m.setPipeline(c),m.setBindGroup(0,b),m.dispatchWorkgroups(Math.ceil(r/2048)),m.end(),f.copyBufferToBuffer(i,0,e,0,r),s.queue.submit([f.finish()]),await e.mapAsync(GPUMapMode.READ);const g=e.getMappedRange(),u=g.slice(0,a*16),P=new Float32Array(g.slice(a*16));return e.unmap(),i.destroy(),e.destroy(),{points:u,knots:P}}finally{s.destroy()}}async function L(a,n,t=!1){const o=performance.now(),s=D(a);let r,i="WebGPU";try{if(n)throw Error("worker mode");r=await W(a,s.seeds)}catch{const u=Math.min(454e3,a);r=t?await S(s,u):{points:T(u),knots:R(s)},i=t?"CPU":"Worker"}const{points:e,knots:d}=r,{path:c,index:b}=q(s,d),{slices:f,cells:m}=I(s,d),g=performance.now()-o;return{backend:t?"Inline "+i:i,result:e,path:c,index:b,slices:f,cells:m,ms:g}}self.onmessage=async a=>{try{const n=await L(a.data.count,a.data.fallback),{result:t,path:o,index:s,slices:r,cells:i}=n;postMessage(n,{transfer:[t,o,s,r,i]})}catch{postMessage(null)}}})();
