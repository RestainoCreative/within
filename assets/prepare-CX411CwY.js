function A(c){return c=Math.imul(c^c>>>16,2146121005),c=Math.imul(c^c>>>15,2221713035),((c^c>>>16)>>>0)/4294967296}const{cos:C,sin:P}=Math;function S(c){const n=new Float32Array(c*4);for(let t=0;t<c;t++)E(n,t);return n.buffer}function E(c,n){const t=n*5,o=A(t)*6.28318531,s=A(t+1),r=A(t+2),u=A(t+3),e=A(t+4);_(c,n,o,s,r,u,e,9)}function _(c,n,t,o,s,r,u,e){const d=C(t*3+1.7*o),a=r<.83?1:.65,b=1-(1-o)**1.69,l=(r-.5)*(r<.08?.552:.018),m=6.28318531*b+2*t,g=3.67+1.55*C(m)+.51*d+.09*s+l;let f=g*C(t)*a,M=(1.21*P(m)+.57*d+.67*P(t*2)+s*.12+l)*a*(r<.18?-1:1),i=g*P(t)*a;const h=17/e,p=.137*h;for(let w=0;w<e;w++){const y=.044*s+.066*h*(w+(e===9?.5:0)),v=y+(e===9?0:.033),k=f*1.3,U=M*.92,z=i*1.14,j=k+(.61*P(U+y)+.77*C(z+.21))*p*.65,G=U+(.75*P(z+y)+.44*C(k+.71))*p*.46,B=z+(.41*P(k+y)+.68*C(U+.41))*p*.57;f+=p*(.61*P(G+v)+.77*C(B+.21)),M+=p*(.75*P(B+v)+.44*C(j+.71)),i+=p*(.41*P(j+v)+.68*C(G+.41))}const x=(u-.5)*(r>.1?.023:.16);c[n*4]=f+x,c[n*4+1]=M+x,c[n*4+2]=i+x,c[n*4+3]=s+.46*r}function q(c){const n=c<=327680,t=n?39:63,o=n?4:6,s=n?168:246,r=n?206:334,u=n?57:98,e=n?[.292,.93,.131]:[.292,.93,.131,.726],d=t*o,a=d*(s+1),b=e.length*(u+1)*(r+1),l=new Float32Array((a+b)*4),m=new Float32Array(d*2),g=Math.PI*2;let f=0,M=0;for(let i=0;i<t;i++){const h=118823+i*9,p=A(h)*g,x=A(h+1),w=A(h+2),y=i%7===3?.148:i%8===1?.912:.37+.435*A(h+3),v=.147+.782*A(h+4),k=p+.191*Math.sin(i),U=.18*(A(h+5)-.5);for(let z=0;z<o;z++){const j=(z+.5-o*.5)*(.78+1.03*A(h+6));m[M++]=(.36+.64*A(h+7))/(1+.28*j*j),m[M++]=w+.022*j;for(let G=0;G<=s;G++){const B=G/s,F=2*B-1,T=i%3===1?.009+B*.977:.083+.741*x+.065*P(B*4.31+p),D=k+(i%3===1?.18:v)*F+U*P(B*3.613+w*5.7),R=.28+.44*w+.194*P(3.72*B+p)+j*.019;l[f++]=D+j*(.0083+.0047*P(g*B)),l[f++]=T,l[f++]=R,l[f++]=y}}}for(let i=0;i<e.length;i++){const h=e[i],p=i*1.73;for(let x=0;x<=r;x++)for(let w=0;w<=u;w++){const y=x===r?0:x*(g/r),v=w/u,k=.52+.334*P(3*y+v*4.61+p)+.126*C(4*y-v*12.53+p);l[f++]=y,l[f++]=v,l[f++]=k,l[f++]=h}}return{strokes:d,steps:s,lineCount:a,n:r,m:u,layers:e,seeds:l,light:m}}function I(c,n=9){const t=c.seeds,o=new Float32Array(t.length);for(let s=0;s<t.length;s+=4)_(o,s/4,t[s],t[s+1],t[s+2],t[s+3],.5,n);return o}async function O(c,n){const t=new Float32Array(n*4),o=c.seeds,s=new Float32Array(o.length),r=new MessageChannel,u=()=>new Promise(e=>{r.port1.onmessage=()=>e(),r.port2.postMessage(0)});try{const e=n+o.length/4;let d=performance.now()+4;for(let a=0;a<e;a++){if(a<n)E(t,a);else{const b=a-n,l=b*4;_(s,b,o[l],o[l+1],o[l+2],o[l+3],.5,9)}a%512===511&&performance.now()>d&&(await u(),d=performance.now()+4)}return{points:t.buffer,knots:s}}finally{r.port1.close(),r.port2.close()}}function W(c,n){const{strokes:t,steps:o,light:s}=c,r=new Float32Array(t*(o+1)*2*10),u=new Uint32Array(t*o*6);let e=0,d=0;for(let a=0;a<t;a++){const b=a*(o+1);let l=0;for(let m=0;m<=o;m++){const g=4*(b+m),f=m?g-4:g,M=m<o?g+4:g,i=n[g],h=n[g+1],p=n[g+2];l+=Math.hypot(i-n[f],h-n[f+1],p-n[f+2]);const x=n[M]-n[f],w=n[M+1]-n[f+1],y=n[M+2]-n[f+2],v=1/Math.max(1e-4,Math.hypot(x,w,y)),k=e/10;m<o&&(u[d++]=k,u[d++]=k+1,u[d++]=k+2,u[d++]=k+2,u[d++]=k+1,u[d++]=k+3);for(let U=-1;U<=1;U+=2)r[e++]=i,r[e++]=h,r[e++]=p,r[e++]=x*v,r[e++]=w*v,r[e++]=y*v,r[e++]=U*s[a*2],r[e++]=m/o,r[e++]=l,r[e++]=s[a*2+1]}}return{path:r.buffer,index:u.buffer}}function L(c,n){const{n:t,m:o,layers:s,lineCount:r}=c,u=r*4,e=new Float32Array(s.length*(o+1)*(t+1)*8),d=new Uint32Array(s.length*o*t*6);let a=0,b=0;for(let l=0;l<s.length;l++){const m=l*1.73,g=a;for(let i=0;i<=t;i++)for(let h=0;h<=o;h++){const p=i*(2*Math.PI/t),x=h/o,w=u+a/2,y=a/8,v=y+o+1;i<t&&h<o&&(d[b++]=y,d[b++]=y+1,d[b++]=v,d[b++]=v,d[b++]=y+1,d[b++]=v+1),e[a++]=n[w],e[a++]=n[w+1],e[a++]=n[w+2],e[a++]=n[w+3],e[a++]=p,e[a++]=x,e[a++]=m,e[a++]=1}const f=(o+1)*8,M=t*o/(8*Math.PI);for(let i=0;i<=t;i++)for(let h=0;h<=o;h++){const p=g+i*f+h*8,x=i?p-f:p+f*(t-1),w=i<t?p+f:p-f*(t-1),y=h?p-8:p,v=h<o?p+8:p,k=e[w]-e[x],U=e[w+1]-e[x+1],z=e[w+2]-e[x+2],j=e[v]-e[y],G=e[v+1]-e[y+1],B=e[v+2]-e[y+2],F=Math.hypot(U*B-z*G,z*j-k*B,k*G-U*j)*M;e[p+7]=Math.min(1.94,Math.pow(27/(.93+F),.746))}}return{slices:e.buffer,cells:d.buffer}}const Y=`// Material coordinates of several optical sheets, advected by an incompressible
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
`;async function N(c,n){const t=navigator.gpu;if(!t)throw Error("WebGPU unavailable");const o=await t.requestAdapter();if(!o)throw Error("No compute adapter");const s=await o.requestDevice();try{const r=c*16+n.byteLength,u=s.createBuffer({size:r,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});s.queue.writeBuffer(u,c*16,n);const e=s.createBuffer({size:r,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),d=s.createShaderModule({code:Y}),a=await s.createComputePipelineAsync({layout:"auto",compute:{module:d,entryPoint:"main",constants:{cloud:c}}}),b=s.createBindGroup({layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:u}}]}),l=s.createCommandEncoder(),m=l.beginComputePass();m.setPipeline(a),m.setBindGroup(0,b),m.dispatchWorkgroups(Math.ceil(r/2048)),m.end(),l.copyBufferToBuffer(u,0,e,0,r),s.queue.submit([l.finish()]),await e.mapAsync(GPUMapMode.READ);const g=e.getMappedRange(),f=g.slice(0,c*16),M=new Float32Array(g.slice(c*16));return e.unmap(),u.destroy(),e.destroy(),{points:f,knots:M}}finally{s.destroy()}}async function H(c,n,t=!1){const o=performance.now(),s=q(c);let r,u="WebGPU";try{if(n)throw Error("worker mode");r=await N(c,s.seeds)}catch{const f=Math.min(454e3,c);r=t?await O(s,f):{points:S(f),knots:I(s)},u=t?"CPU":"Worker"}const{points:e,knots:d}=r,{path:a,index:b}=W(s,d),{slices:l,cells:m}=L(s,d),g=performance.now()-o;return{backend:t?"Inline "+u:u,result:e,path:a,index:b,slices:l,cells:m,ms:g}}export{H as buildField};
