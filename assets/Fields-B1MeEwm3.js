import{B as m,F as P,a as u,a2 as M,M as z,K as c,b as A,a8 as j,a9 as F,r as S}from"./worlds-BB8JB546.js";function _(a,n){const r=new m;r.setAttribute("position",new P([-1,-1,0,3,-1,0,-1,3,0],3));const l=new u({uniforms:n,vertexShader:`varying vec3 ray;
      void main(){
        ray=vec3((position.xy+projectionMatrix[2].xy) /vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.)*mat3(viewMatrix);
        gl_Position=vec4(position.xy,1.,1.);
      }`,fragmentShader:`varying vec3 ray;
`+a,depthWrite:!1,depthFunc:M}),i=new z(r,l);return i.frustumCulled=!1,i.renderOrder=26900,i}function k({count:a=6500,seed:n=9124,origin:r,box:l,colors:i,size:h=.013,drift:g=.5,fog:w=25,glow:b=1,depth:x=0}){const s=new m,o=S(n),d=new Float32Array(a*3),v=new Float32Array(a*4);for(let e=0;e<a;e++){for(let t=0;t<3;t++)d[e*3+t]=r[t]+(o()-.5)*l[t];v.set([o()*6.28,o()*6.28,h*(.34+.94*o()+o()**5*4.2),o()],e*4)}s.setAttribute("position",new c(d,3)),s.setAttribute("initial",new c(v,4));const p={seconds:{value:0},viewport:{value:1},colors:{value:i.map(e=>new A(...e))},farPlane:{value:w},breeze:{value:g},power:{value:b},depth:{value:x}},f=new j(s,new u({uniforms:p,transparent:!0,depthWrite:!1,blending:F,vertexShader:`
    uniform float seconds,viewport,farPlane,breeze,power,depth;
    uniform vec3 colors[2];
    attribute vec4 initial;
    varying vec3 rgb;
    varying float alpha,profile;
    void main(){
      float a=initial.x,b=initial.y,t=seconds*(.15+.12*initial.w);
      vec3 p=position+breeze*vec3(sin(a+t)*1.36+cos(position.y*.04+t),cos(a*6.2+t)*.72+.42*cos(b*.36+t*2.),sin(b+t*1.18));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      float d=max(.00001,-mv.z);
      float sz=initial.z*projectionMatrix[1][1]*viewport*.5/d;
      float isNear=1.-smoothstep(0.,farPlane*.13,d);
      profile=isNear*isNear;
      gl_PointSize=clamp(max(sz,2.)*(1.+profile*3.),1.,68.);
      float mask=smoothstep(.15,2.8,sz)*(1.-smoothstep(farPlane*.31,farPlane*1.21,d))*smoothstep(farPlane*.004,farPlane*.044,d);
      mask*=depth>0.?smoothstep(depth,depth*1.44,length(position)):1.;
      alpha=mask*power*(.44+.28*sin(t*2.7+initial.y))*(1.-.89*profile);
      rgb=mix(colors[0],colors[1],initial.w);
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec3 rgb;
    varying float alpha,profile;
    void main(){
      vec2 uv=gl_PointCoord*2.-1.;
      float d=dot(uv,uv);
      float ring=1.-smoothstep(.07,.33,abs(d-.72));
      float disc=1.-smoothstep(.71,1.,d);
      float gauss=exp(-d*4.4);
      gl_FragColor=vec4(rgb,alpha*mix(gauss,.44*disc+.18*ring,profile));
    }`}));return f.renderOrder=25,{cloud:f,update(e,t,y){p.seconds.value=e,p.viewport.value=t,s.setDrawRange(0,Math.ceil(a*[.32,.56,.79,.95,1,1][y]))}}}export{_ as d,k as m};
