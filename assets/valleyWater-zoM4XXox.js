import{i as p}from"./Images-BEhgDmMN.js";import{s as m}from"./Atlas-BZx_deio.js";const s=new Map;async function d(e,t){const r=t==="stratus"?1/0:t==="humus"?e.quality<2?1024:1/0:t==="sprigs"?e.quality===0?1536:1/0:e.quality===0?1024:e.quality===1?1280:1/0,c=t==="stratus"?"cosmos/stratus.wtx":"forest/"+t+".webp",f=e.asset(c),a=f+"@"+r;let o=s.get(a);o||(o={image:t==="stratus"?m(e,c,1):p(f,!1,r),owners:0},s.set(a,o)),o.owners++;const l=o;let i;try{i=await l.image}catch(h){throw s.get(a)===l&&s.delete(a),h}const n=i.clone();n.flipY=!1,n.anisotropy=e.quality>1&&t==="sprigs"?Math.min(e.renderer.capabilities.getMaxAnisotropy(),e.live?2:4):1;const v=()=>{n.removeEventListener("dispose",v),--l.owners===0&&(s.delete(a),i.dispose())};return n.addEventListener("dispose",v),n}const y=`// The highland and basin mesh libraries use different geometry for each
// tree. Match projected needle coverage, hue and sunlight above both.
uniform sampler2D sprigs;
uniform float pixels;
vec4 highNeedles(vec2 uv,float height,float distanceEye,float lift){
    // A changing centroid near an occluded edge changes the automatic
    // mip choice of tiny fragments. Estimate it from the tree instead.
    float projected=pixels*max(1.,height)/max(.001,distanceEye);
    float bough=smoothstep(.42,.81,lift);
    float span=projected*mix(.626,.163,bough);
    float size=.245*float(textureSize(sprigs,0).x);
    float level=clamp(log2(size/max(.001,span))-.728,.0,7.115);
    return textureLod(sprigs,uv,level);
}
vec3 canopyLight(vec3 color,vec3 n,vec3 ray,vec2 trunk,vec4 hue){
    float warmth=hue.x;
    float age=clamp(hue.z,.0,1.);
    float sun=clamp(hue.y*.431+.569,.0,1.);
    sun*=smoothstep(.105,.915,age)*.8+.093;
    float grove=valleyNoise(trunk*.00673+vec2(4.91,62.473));
    float edge=valleyNoise(trunk*.0291+vec2(11.642,.763));
    float wet=smoothstep(.276,.774,.632*grove+.258*edge+.11*warmth);
    float larch=smoothstep(.552,.942,edge+.134*warmth-.093*grove+.161*valleyCycle);
    vec3 tint=mix(vec3(.983,.997,.796),vec3(.36,.756,1.36),wet);
    tint=mix(tint,vec3(1.296,.854,.419),larch*.721);
    float transmission=pow(max(.0,dot(ray,valleySun)),3.3);
    vec3 key=vec3(5.328,3.92,2.205);
    vec3 sky=vec3(.316,.446,.549);
    color*=tint*(.531+.386*hue.w+.278*warmth);
    color*=1.+.41*transmission;
    float up=.38+.62*n.y;
    float nl=.287+.537*abs(dot(n,valleySun));
    float mask=.467*sun+.269*smoothstep(.52,.99,age);
    vec3 light=color*(sky*(.327+.667*up)+key*mask*nl);
    light+=mask*(.136+.821*transmission)*color*vec3(1.38,1.44,.621);
    return light;
}
`,w=`// Light over the two stretches that cross the edges of the forest basin.
// Both surfaces evaluate this in metres around the same origin.
vec3 reachWater(vec3 p,vec3 viewDir,float reach,float lateral){
    bool upper=p.z>69.;
    vec2 q=upper?p.xz:vec2(p.z,p.x);
    float phase=valleyTime*(upper?.746:.511);
    float wide=valleyNoise(q*vec2(.143,.071)+vec2(.81,.057*phase));
    float flake=valleyNoise(q*vec2(.816,1.711)+vec2(.013,.792)*phase+.279*wide);
    float riffle=valleyNoise(q*vec2(2.18,3.13)+vec2(-.084,.983)*phase+flake);
    float cover=valleyNoise(vec2(p.x-p.z*.923,p.z*.191)*.419+.019*valleyTime);
    float under=1.-smoothstep(83.,271.,reach);
    vec2 wave=vec2(.063*(wide-.5)+.108*(flake-.5),.077*(flake-.5)+.176*(riffle-.5));
    vec3 normal=normalize(vec3(wave.x,1.,wave.y));
    vec3 ray=reflect(-viewDir,normal);
    float light=smoothstep(.191,.787,cover+.126*(flake-.5));
    float fresnel=.062+.713*pow(1.-clamp(dot(viewDir,normal),.0,1.),4.);
    float edge=smoothstep(.669,.978,abs(lateral));
    vec3 bed=mix(vec3(.018,.096,.106),vec3(.115,.143,.124),.35*edge+.198*wide);
    bed*=.569+.671*light+.117*flake;
    vec3 sky=mix(vec3(.076,.109,.123),valleyMist(ray),.182+.359*wide);
    float foam=smoothstep(.546,.746,.493*flake+.507*riffle);
    vec3 color=mix(bed,sky,fresnel+.086);
    color+=vec3(.197,.232,.213)*light*foam*(.169+.741*edge);
    color+=vec3(.14,.109,.073)*pow(max(.0,dot(ray,valleySun)),113.)*(.45+.551*under);
    return color;
}
`;export{w as a,y as c,d as f};
