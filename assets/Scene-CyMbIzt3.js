import{s as I,m as Ot,r as je,f as Ze,c as ut}from"./worlds-BB8JB546.js";import{N as He,s as Qe,g as Ve}from"./Universe-CsTjUTqm.js";import"./index-BPYpZsyI.js";import"./transfer-GwCC2Sys.js";import"./Loom-spzv3iKu.js";import"./Treeline-C1DI-zp8.js";import"./camera-PBMCmnsy.js";import"./Images-CqdEYnQ4.js";function $e(r,e,t,s){const a=r.createChannelSplitter(2);e.connect(a),t.connect(a);function p(m,n,i){const f=r.createChannelMerger(2);for(const c of[0,1]){const b=r.createDelay(.25);b.delayTime.value=c?n:m,a.connect(b,1-c).connect(f,0,c)}const o=r.createBiquadFilter();o.type="lowpass",o.frequency.value=i,o.Q.value=.54;const h=r.createGain();return h.gain.value=0,f.connect(o).connect(h).connect(s),h.gain}return{close:p(.0086,.0149,4740),distant:p(.126,.179,2080)}}function ne(r){const e=Ot(r,18),t=e>17?e-18:e,s=I(-.33,.135,t)*I(.794,.373,t),a=I(2.265,2.446,e)*I(2.755,2.474,e),p=I(2.861,3.031,e)*I(4.103,3.616,e),m=I(15.14,15.441,e)*I(15.738,15.586,e);return .084*s+.093*a+.207*p+.079*m}function ie(r){const e=Ot(r,18),t=e>17?e-18:e,s=I(1.797,2.178,e)*I(2.717,2.419,e),a=I(5.069,5.421,e)*I(6.76,5.873,e),p=I(15.811,16.212,e)*I(17.526,16.915,e),m=I(-.617,-.069,t)*I(.531,.179,t);return .137*s+.089*a+.179*p+.103*m}const Ae={thread:.86,cinder:.24,carriage:.67,pane:.92,hanger:.386,bead:.47,air:1.29,current:1.77,plunge:.74,bell:1.03,membrane:.67,pulse:.49,bond:.81,spark:1.06,ignition:2.36,plasma:1.95,frost:1.68,wing:.58,buckle:.513,fracture:.96,breath:2.76,ash:1.43,pencil:.673};function ze(r,e){const t=r.sampleRate,s=r.createBuffer(1,Math.ceil(Ae[e]*t),t),a=s.getChannelData(0),p=je(7429+Object.keys(Ae).indexOf(e)*812),m=o=>Math.round(t*o),n=(o,h,c,b,l,u=.001)=>{let w=0,d=l,M=h;const y=Math.exp(-1/(t*b)),v=Math.exp(-1/(t*b*.43)),z=m(o),B=Math.min(a.length,z+m(b*7));for(let T=z;T<B;T++)w+=M*2*Math.PI/t,a[T]+=Math.sin(w)*d*Math.min(1,(T-z)/(t*u)),M=c+(M-c)*v,d*=y},i=(o,h,c,b,l,u=.26)=>{const w=m(h),d=m(o),M=Math.min(a.length,d+w),y=1-Math.exp(-2*Math.PI*c/t),v=1-Math.exp(-2*Math.PI*b/t);let z=0,B=0;for(let T=d;T<M;T++){const k=(T-d)/w,x=k<u?k/u:(1-k)/(1-u),A=2*p()-1;z+=y*(A-z),B+=v*(A-B),a[T]+=(B-z)*l*x*x*(3-2*x)}},f=(o,h,c,b)=>{const l=t/h-.5,u=Math.floor(l),w=l-u,d=new Float32Array(u+1);let M=0,y=0;for(let v=0;v<d.length;v++){const z=p()*2-1;d[v]=z-M,M=z}for(let v=m(o),z=0;v<a.length;v++){const B=(z+1)%d.length,T=(1-w)*d[B]+w*d[z];d[z]=c*.5*(T+y),y=T,a[v]+=b*T,z=B}};switch(e){case"thread":i(0,.142,959,6190,.31),f(.044,293.66,.985,.17),n(.043,271,294,.129,.102,.004),n(.05,593,588,.118,.034,.005);break;case"cinder":i(0,.017,832,8900,.34,.08),n(.001,1441,682,.009,.22),i(.009,.155,381,1956,.168,.08),n(.011,287,111,.038,.16);break;case"carriage":for(const o of[0,.096,.292,.383])i(o,.059,181,1372,.405,.084),n(o,101,76,.047,.234),n(o,372,342,.023,.061);break;case"pane":i(0,.148,482,3997,.116),n(.021,369,367,.188,.22,.008),n(.026,899,896,.089,.077),n(.027,1789,1770,.06,.013);break;case"hanger":for(const o of[0,.112])i(o,.074,830,3755,.23,.108),n(o,483,468,.052,.124),n(o,1509,1503,.03,.056),n(o+.017,2900,2764,.024,.032);break;case"pencil":for(const o of[0,.11,.197,.283,.411])i(o,.091,981,4183,.227,.316);i(.417,.242,1571,5029,.16,.651);break;case"bead":n(.004,617,1454,.042,.198,.002),n(.036,1081,1900,.047,.074),i(.035,.358,1344,5532,.088,.11);break;case"air":i(0,1.24,116,1137,.73,.432),i(.263,.775,892,5313,.129,.597);break;case"current":i(.01,1.67,39,173,2.015,.41),i(.12,1.296,182,718,.454,.427),i(.393,.83,1118,2830,.142,.32);break;case"plunge":n(.013,122,46,.143,.384,.017),i(0,.443,113,777,.568,.189);for(let o=0;o<12;o++){const h=363+1104*p();n(.015+p()*.52,h,h*1.67,.009+.013*p(),.021+.051*p())}break;case"bell":i(0,.77,44,279,.88,.56),n(.271,139,74,.182,.127,.062),i(.47,.53,212,802,.209);break;case"membrane":n(.003,242,103,.124,.23,.012),n(.035,469,296,.063,.066),i(0,.464,264,1347,.342,.174);break;case"pulse":for(const o of[0,.173])n(o,79,49,.059,o?.17:.33,.013),i(o,.131,54,254,.63,.183);break;case"bond":f(.02,587.33,.992,.084),n(.019,587.33,587.33,.116,.124,.005),n(.026,1178,1174,.083,.042,.011);break;case"spark":n(0,879,880,.193,.087,.053),n(.017,1324,1320,.162,.041,.069),i(.004,.914,3100,7140,.029,.34);break;case"ignition":n(.037,131,39,.53,.61,.03),n(.071,88,58,.311,.31,.052),i(0,1.99,28,171,2.47,.061),i(.085,1.33,113,1224,.522,.107),i(.023,.512,1647,7446,.103,.217);break;case"plasma":i(.012,1.917,49,363,2.79,.62),i(.319,1.216,373,1743,.342,.469);for(let o=0;o<23;o++)i(.196+p()*1.38,.053+.204*p(),427,4931,.11,.154);break;case"frost":n(0,711,492,.384,.121,.08),n(.04,1402,987,.255,.033,.019),i(.01,1.58,663,2152,.119,.18);for(const o of[.17,.32,.396,.614,.95])n(o,613+312*p(),1881+723*p(),.022,.041);break;case"wing":for(const o of[0,.21,.381])i(o,.17,388,2114,.444,.336),i(o+.034,.148,111,426,.527,.502);break;case"buckle":i(.001,.104,973,6297,.221,.13),n(0,1117,1094,.046,.129),n(.004,2746,2744,.042,.08),n(.134,803,792,.082,.058),i(.119,.066,1039,6773,.08);break;case"fracture":n(.002,279,70,.052,.25),i(0,.176,381,3152,.49,.054);for(let o=0;o<23;o++){const h=.071+.77*p()**2;i(h,.026+p()*.044,812,7224,.207*(1-h),.13)}break;case"breath":i(0,.83,494,1913,.46,.543),i(.094,.694,1432,4612,.157,.557),i(.973,1.773,122,922,.754,.296),i(1.02,1.612,812,2167,.283,.283);break;case"ash":i(0,1.39,63,339,.78,.433);for(let o=0;o<21;o++){const h=.017+1.315*p();i(h,.068,719,5293,.071,.11),n(h,397+1003*p(),172,.008+.016*p(),.034+.037*p())}break}for(let o=0;o<a.length;o++)a[o]*=Math.min(1,o/(8e-4*t),(a.length-1-o)/(.026*t));return s}const Xt=[[.213,"cinder",.318,.87,0,.08,.12,"fire"],[.373,"ash",.426,1.04,0,-.26,.32,"fire"],[.694,"air",.178,1.43,.84,-1.32,.19,"logo"],[.973,"bead",.397,1.28,.05,.16,.06,"rain"],[1.094,"thread",.4,1,-1.11,-.57,.28],[1.224,"thread",.33,1.497,1.02,.35,-.44],[1.419,"thread",.222,.75,-.72,1.73,.58],[1.611,"air",.23,.84,1.96,-.53,.87],[1.816,"carriage",.237,.73,-1.42,.19,-.79],[2.154,"carriage",.259,1.07,-.98,.61,-.38,"avenue"],[2.298,"pane",.169,.737,0,0,0,"clock"],[2.379,"current",.263,1.23,-.39,.62,-.47,"west"],[2.441,"air",.16,1.19,.48,1.78,-.35,"east"],[2.538,"carriage",.117,.88,.73,2.58,-.33],[2.945,"pane",.164,1.48,-.23,-2.71,.31],[3.119,"hanger",.361,1.02,-.12,.19,.05,"fabric"],[3.228,"air",.178,1.15,.23,-.15,.34,"fabric"],[3.452,"pencil",.37,1.07,-.31,.48,-.05,"sketch"],[3.84,"bead",.424,.935,.06,0,0,"dew"],[4.284,"membrane",.263,.88,-.38,.27,.094,"dew"],[4.48,"air",.213,.896,.01,1.51,.67,"dew"],[4.724,"current",.284,.83,2.32,.23,-.18],[5.168,"wing",.372,.91,-1.43,1.46,1.08],[5.576,"current",.254,1.21,.21,-1.33,.14,"whale"],[5.878,"plunge",.32,.91,.04,.73,.84],[6.162,"current",.237,.93,.55,-.31,-.26,"turtle"],[6.385,"bell",.36,.82,-.07,.01,.11,"jelly"],[6.602,"bell",.32,1.04,.17,.21,.13,"jelly"],[6.787,"bell",.286,1.29,.1,0,0,"jelly"],[7.088,"membrane",.274,1.14,.18,.92,-.44],[7.398,"bell",.376,1.17,0,.52,.2,"swimmer"],[7.857,"membrane",.251,.78,1.19,-1.56,.29],[8.16,"pulse",.286,1.18,-.72,-.39,-.27],[8.421,"pulse",.274,1.042,.49,.9,.24],[8.693,"thread",.274,.5,-1.17,.38,.39],[8.894,"thread",.264,.748,1.16,-.19,-.44],[9.258,"bond",.39,.75,-1.33,-.17,.29],[9.329,"bond",.324,1.002,1.03,.17,-.19],[9.726,"spark",.45,.665,-.32,1.86,.71],[10.156,"spark",.358,.5,1.99,0,-.17],[11.059,"ignition",.203,1,.03,0,-.12],[11.18,"air",.27,.677,-.32,-2.59,.54],[11.214,"air",.243,.704,.31,2.74,-.29],[11.861,"spark",.563,1.002,-1.31,.727,.72],[12.13,"spark",.492,.751,2.53,-.68,-.58],[12.587,"plasma",.299,.931,-.43,1.86,.17,"sun"],[13.168,"frost",.495,.96,-.212,.51,.008,"rings"],[13.413,"spark",.49,1.34,0,.862,.03,"rings"],[13.941,"pulse",.31,.84,0,.2,-.2,"earth"],[14.338,"air",.228,.673,.69,-1.72,.23,"earth"],[14.772,"current",.222,.956,-1.53,2.117,.368],[15.146,"wing",.379,1.07,-1.36,2.173,.91],[15.341,"bead",.346,.84,.05,0,0,"rapids"],[15.528,"current",.213,1.18,.019,-.43,-.01,"ford"],[15.702,"air",.222,1.19,1.17,-1.34,.82],[15.911,"current",.242,.748,-2.42,.97,1.08],[16.086,"fracture",.167,.726,-1.21,-1.58,.64],[16.233,"breath",.582,.985,-.149,.37,-.23],[16.45,"buckle",.383,.844,-.83,-.33,-.67],[16.531,"air",.254,1.43,.26,.39,.48,"reach"],[16.657,"fracture",.434,1.13,0,.42,-.1,"reach"],[16.743,"thread",.285,.75,.02,.15,.08,"reach"],[16.928,"current",.253,.77,.72,-2.74,.43],[17.238,"air",.178,.693,-1.941,.69,-.46],[17.64,"thread",.267,1,-.64,.21,.02],[17.817,"ash",.371,.783,0,-.23,.37,"fire"]];class Je{constructor(e,t){this.ctx=e,this.bus=t}ctx;bus;bank=new Map;active=[];cramp;next=new Float64Array(Xt.length).fill(-1/0);last;lastFrame=-1;depth;track=0;get count(){return this.track}warm(){if(!window.requestIdleCallback)return;const e=[...new Set(Xt.map(s=>s[1]))].filter(s=>s!=="breath"&&s!=="fracture"&&s!=="pencil"),t=s=>{if(!(this.ctx.state==="closed"||!e.length)){if(s.timeRemaining()>7||s.didTimeout){const a=e.shift();this.bank.has(a)||this.bank.set(a,ze(this.ctx,a))}e.length&&window.requestIdleCallback(t,{timeout:870})}};window.requestIdleCallback(t,{timeout:540})}load(e,t){if(e!=="breath"&&e!=="ice"&&e!=="atelier")return!1;const s=this.ctx.sampleRate,a=(p,m,n)=>{const i=t.subarray(Math.floor(s*p),Math.ceil(s*m)),f=this.ctx.createBuffer(1,i.length,s),o=f.getChannelData(0);for(let h=0;h<o.length;h++){const c=ut(Math.min(h/(.011*s),(o.length-1-h)/(.061*s))),b=i[h]*n;o[h]=c*b/(1+.75*Math.abs(b))}return f};return e==="atelier"?(this.bank.set("pencil",a(1.354,2.043,1.17)),!1):(e==="breath"?this.bank.set("breath",a(.042,2.361,2.65)):(this.cramp=a(.445,1.318,.91),this.bank.set("fracture",a(1.347,2.632,.825))),!0)}play(e,t){const[,s,a,p]=e,m=this.ctx;let n=(s==="fracture"&&e[0]<16.4?this.cramp:void 0)??this.bank.get(s);n||(n=ze(m,s),this.bank.set(s,n));const i=m.createBufferSource(),f=m.createGain(),o=m.createPanner();o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=1,o.rolloffFactor=.37,f.gain.value=a,i.playbackRate.value=p,i.buffer=n,i.connect(f).connect(o).connect(this.bus),i.onended=()=>{i.disconnect(),f.disconnect(),o.disconnect()};const h=t+n.duration/p;this.active.push({cue:e,at:t,stop:h,pan:o,level:f}),i.start(t),this.track++}move(e,t,s=0,a=0,p,m=!1){const n=Ot(e,18),i=this.last,f=p?.depth,o=i===void 0?0:e-i,h=f!==void 0&&this.depth!==void 0&&this.depth<0&&f>=0;if(this.depth=f,this.last=e,Math.abs(o)>.36){for(const c of this.active)c.level.gain.setTargetAtTime(0,t,.038);this.active.length=0}else if(!m&&(o>0||h))for(let c=0;c<Xt.length;c++){const b=Xt[c],l=Ot(n-b[0],18);!(b[1]==="plunge"&&f!==void 0?h:l<Math.min(o,.092))||t<this.next[c]||(this.play(b,t+.004),this.next[c]=t+Math.max(2.51,this.active.at(-1).stop-t+.4))}if(this.active.length&&!(t-this.lastFrame<.019&&!this.active.some(c=>c.at>=t))){this.lastFrame=t;for(let c=this.active.length-1;c>=0;c--){const b=this.active[c],{cue:l,at:u,stop:w,pan:d}=b;if(t>w){this.active.splice(c,1);continue}const M=ut((t-u)/(w-u)),[,y,,,v,z,B,T]=l,k=T&&p?.sources[T]||void 0;k&&(b.last=k);const x=b.last,A=Ze(v,z,I(0,.91,M))+(x?x[0]:s),j=ut(B+(x?x[1]:-a),-1.55,1.55),P=y==="current"||y==="air"||y==="wing"?1.04+2.12*(2*M-1)**2:1.02+.38*M,U=P*Math.cos(j)*Math.sin(A),X=P*Math.sin(j),N=-P*Math.cos(j)*Math.cos(A);t<=u?(d.positionX.setValueAtTime(U,u),d.positionY.setValueAtTime(X,u),d.positionZ.setValueAtTime(N,u)):(d.positionX.setTargetAtTime(U,t,.021),d.positionY.setTargetAtTime(X,t,.021),d.positionZ.setTargetAtTime(N,t,.021))}}}}function Ke(r,e,t,s,a,p,m){const n=r.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=1.23,n.rolloffFactor=.34;const i=r.currentTime+.008;n.positionX.value=s*1.46,n.positionY.value=a*1.12,n.positionZ.value=-.89,n.connect(e);let f=i;const o=(l,u,w,d=1)=>{const M=m.play(r,n,l,i+u,w,d);return f=Math.max(f,M),M>0},h=(l,u,w,d,M,y=.009)=>{const v=r.createOscillator(),z=r.createGain(),B=i+l;v.frequency.setValueAtTime(u,B),v.frequency.exponentialRampToValueAtTime(w,B+d*.68),z.gain.setValueAtTime(0,B),z.gain.linearRampToValueAtTime(M,B+y),z.gain.exponentialRampToValueAtTime(1e-5,B+d),v.connect(z).connect(n),v.start(B),v.stop(B+d+.01),f=Math.max(f,B+d)},c=(l,u,w,d,M=0)=>{const y=r.createBuffer(1,Math.floor(r.sampleRate*l),r.sampleRate),v=y.getChannelData(0);for(let x=0;x<v.length;x++)v[x]=Math.random()*2-1;const z=r.createBufferSource(),B=r.createBiquadFilter(),T=r.createGain(),k=i+M;B.type="bandpass",B.Q.value=.89,B.frequency.setValueAtTime(u,k),B.frequency.exponentialRampToValueAtTime(w,k+l),T.gain.setValueAtTime(0,k),T.gain.linearRampToValueAtTime(d,k+l*.16),T.gain.exponentialRampToValueAtTime(1e-5,k+l),z.buffer=y,z.connect(B).connect(T).connect(n),z.start(k),f=Math.max(f,k+l)};if(t==="kettle"&&p==="summit")n.positionY.setValueAtTime(a*1.12,i),n.positionY.linearRampToValueAtTime(a*1.12+.58,i+.879),n.positionY.setValueAtTime(a*1.12+.58,i+2.03),n.positionY.linearRampToValueAtTime(a*1.12,i+3.472),o("cuff",0,.64),o("bend",.14,.26,.96),h(.05,1582,1569,.68,.032,.003),h(.052,3763,3711,.31,.012,.002),c(.754,439,788,.054,.21),c(1.73,1012,622,.042,.74),o("cuff",2.33,.45,.82),c(.722,717,409,.045,2.75),h(3.41,1544,1537,.28,.008);else if(t==="kettle")h(0,752,747,.33,.05,.003),h(.001,1958,1953,.216,.031,.002),h(.002,3037,3019,.1,.016,.003),c(.083,804,132,.116),c(2.17,2421,1309,.041,.148);else if(t==="lamp")c(.033,2587,834,.164),c(.025,1721,461,.097,.058),h(.013,1442,1320,.074,.064,.002),h(.057,528,474,.096,.047,.002);else if(t==="fire"){n.positionY.setValueAtTime(a*1.12,i),n.positionY.linearRampToValueAtTime(a*1.12+1.37,i+1.66),n.positionX.linearRampToValueAtTime(s*1.46-.94,i+1.98),c(1.94,132,584,.174);for(const l of[.02,.119,.164,.387,.593,.751,1.072,1.41])c(.037,4064,913,.132/(1+l),l),h(l,870+422*Math.cos(l*32),234,.051,.028/(1+l),.001)}else if(t==="zipper"){for(let l=0;l<18;l++)c(.022,2300,871,.076,l*.015);c(.73,1033,788,.069,.56)}else if(t==="radio")c(.674,614,3048,.086),h(.116,968,968,.34,.032),h(.483,968,968,.19,.027),n.positionX.setValueAtTime(s*1.46,i+.58),n.positionX.linearRampToValueAtTime(-.63,i+.824),n.positionX.linearRampToValueAtTime(.56,i+1.557),c(.28,1783,807,.043,.791),h(.836,747,738,.32,.024),c(.42,1722,805,.037,1.482),h(1.529,854,852,.42,.019);else if(t==="rain"||t==="dew"||t==="pool")h(0,658,1923,.244,.096),h(.047,411,1251,.118,.031),h(.298,543,911,.189,.027),c(.559,1737,6927,.028);else if(t==="sketch"){if(!o("graphite",0,.67,1.136))for(let l=0;l<7;l++)c(.135,2620+128*l,1723,.034,.081*l);o("underline",1.021,.47,1.21),c(.37,840,3246,.023,.589),n.positionX.setValueAtTime(s*1.46-.14,i),n.positionX.linearRampToValueAtTime(s*1.46+.31,i+.68),n.positionX.linearRampToValueAtTime(s*1.46-.03,i+1.029),n.positionX.linearRampToValueAtTime(s*1.46+.28,i+1.64)}else if(t==="shutter")c(.055,2851,411,.197),c(.042,3176,925,.157,.104),h(.008,316,118,.096,.074),h(.098,511,238,.073,.027);else if(t==="cat"){for(let l=0;l<4;l++)c(.318,412,156,.047,.039+l*.173);h(.12,69,64,1.7,.025,.261)}else if(t==="petrels"||t==="deer"||t==="leaf"){const l=t==="petrels";for(let u=0;u<5;u++)c(.314,l?658:1161,l?192:493,.047,u*.093);l&&(h(.191,1321,923,.431,.013,.036),h(.617,1427,989,.317,.009,.083))}else if(t==="silk"||t==="helix"||t==="crystal"||t==="transport"){const l=t==="silk"?493.88:t==="helix"?220:329.63;for(let u=0;u<5;u++){const w=l*[1,1.5,2,3,4][u];h(u*.092,w*1.008,w,1.116+u*.16,.026/(1+u*.63),.016)}}else if(t==="swimmer"||t==="plasma"||t==="turtle"){c(1.7,317,119,.169),c(.413,1261,343,.086,.224);for(let l=0;l<6;l++)h(.063*l,315+111*l,452+117*l,.174,.012)}else if(t==="sky"||t==="rings"||t==="daybreak"||t==="field"||t==="sunlight"||t==="galaxy"||t==="earth"||t==="sun")for(let l=0;l<4;l++)h(l*.119,[147,293,440,659][l],[146.83,293.66,439.6,659.26][l],3.9-l*.38,.027-l*.004,.21);else if(t==="tide"||t==="shoal"||t==="jelly"){c(2.187,263,91,.218),h(.079,163,74,2.41,.041,.164);for(let l=0;l<7;l++)h(.18+l*.107,371+203*l,822+218*l,.138,.021/(l+1))}else if(t==="steps"){const l=["ice","toe","heel","powder","toe","ice"];for(let u=0;u<6;u++){const w=u*.344,d=1/(1+u*.23),M=u%2?1:-1;n.positionZ.linearRampToValueAtTime(-.94-u*.53,i+w),n.positionX.linearRampToValueAtTime(s+.16*M,i+w);const y=o(l[u],w,.394*d,.94+M*.054+u*.017);c(.241,1370+u*129,213,(y?.049:.203)*d,w),c(.154,6613-u*84,1901,(y?.012:.057)*d,w+.034),h(w,93+M*7,46,.176,(y?.034:.073)*d)}}else if(t==="canopy"||t==="window")c(1.423,1279,4273,.061),h(.121,2058,3273,.188,.024),h(.296,3127,2437,.305,.017);else if(t==="reach")n.positionY.setValueAtTime(a*1.12,i),n.positionY.linearRampToValueAtTime(.743,i+.356),n.positionY.setValueAtTime(.743,i+.493),n.positionY.linearRampToValueAtTime(-1.78,i+1.383),n.positionX.setValueAtTime(s*1.46,i+.421),n.positionX.linearRampToValueAtTime(1.17,i+1.39),n.positionZ.linearRampToValueAtTime(-.386,i+.989),n.positionZ.linearRampToValueAtTime(.421,i+1.54),o("cuff",.017,.568,.88)||c(.41,1136,571,.082),o("bend",.143,.297,1.16),o("ice",.437,.376,1.18),o("powder",.518,.372,1.127),o("sweep",.773,.146,.934),c(.273,2817,628,.049,.47),c(1.42,5727,1688,.044,.664),h(.449,84,41,.172,.037);else if(t==="fit"){const l=a*1.12+.81;n.positionY.setValueAtTime(a*1.12,i),n.positionY.linearRampToValueAtTime(l,i+.846),n.positionY.setValueAtTime(l,i+1.566),n.positionY.linearRampToValueAtTime(a*1.12,i+2.914),n.positionX.linearRampToValueAtTime(s*1.46+.34,i+.573),n.positionX.linearRampToValueAtTime(s*1.46+.14,i+1.276),o("bend",.037,.516,1.11)||c(.814,814,2289,.076),o("cuff",.347,.534,.91),o("sweep",.713,.316,1.356),o("bend",1.809,.48,.88),o("cuff",2.446,.27,1.19)}else if(t==="fabric"&&p==="home"){for(let l=0;l<=36;l++){const u=l/12,w=Math.sin(u*5.83)*Math.exp(-u*.77);n.positionX.linearRampToValueAtTime(s*1.46+w*.42,i+u),n.positionZ.linearRampToValueAtTime(-.89+w*.19,i+u)}o("sweep",0,.43,1.14)||c(1.07,1708,570,.081),o("knock",.154,.158,.88),h(.271,267,203,.136,.038,.003),o("bend",.506,.359,1.28),o("wood",.697,.114,1.05),h(.806,242,198,.102,.02,.003),o("cuff",1.117,.31,.828),o("bend",1.588,.139,.84)}else if(t==="climber")o("bend",.075,.457,.91)||c(1.7,412,1931,.083),o("cuff",1.48,.35),c(2.35,691,399,.093,.227),c(1.44,2361,1182,.043,.313);else if(t==="fabric"||t==="yarn"||t==="logo"){const l=t!=="yarn"&&o("sweep",0,.361,t==="logo"?1.24:.93);c(1.31,3147,580,l?.033:.065),h(.043,214,220,1.84,.034,.042),h(.11,660,657,.92,.018)}else t==="gust"?c(3.01,387,2416,.109):(h(0,132,98,1.2,.045,.061),h(.082,440,441,1.65,.016,.089));const b=r.createConstantSource();b.offset.value=0,b.connect(n),b.onended=()=>{b.disconnect(),n.disconnect()},b.start(i),b.stop(f+.03)}const _e={shell:[["cuff",.64,.924],["bend",1.04,1.739],["sweep",4.213,4.83]],steps:[["heel",3.15,3.42],["toe",3.427,3.706],["ice",3.81,4.059],["powder",4.235,4.539]],atelier:[["knock",.44,.617],["wood",6.16,6.377],["graphite",1.055,2.218],["underline",3.16,3.94]]};class ts{clips=new Map;keep(e,t,s){const a=_e[t];if(!a)return;const p=e.sampleRate;for(const[m,n,i]of a){const f=Math.round(n*p),o=Math.round(i*p);if(o>s.length)continue;const h=e.createBuffer(1,o-f,p);h.getChannelData(0).set(s.subarray(f,o)),this.clips.set(m,h)}}play(e,t,s,a,p,m){const n=this.clips.get(s);if(!n)return 0;const i=e.createBufferSource(),f=e.createGain();i.buffer=n,i.playbackRate.value=m;const o=a+n.duration/m;return f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(p,a+.005),f.gain.setValueAtTime(p,o-.038),f.gain.linearRampToValueAtTime(0,o),i.connect(f).connect(t),i.start(a),o}}const Et=[[.071,.091,.041,.039,.06,.46],[.064,.067,.043,.037,.15,.46],[.13,.126,.041,.09,.12,.87],[.022,.026,.018,.027,.14,.22],[.018,.031,.017,.021,.37,.32],[.35,.288,.108,.186,.09,.99],[.266,.058,.004,.12,.47,.68],[.041,.019,.008,.053,.35,.73],[.106,.064,.016,.091,.37,.67],[.041,.018,.005,.062,.52,.54],[.093,.035,.014,.069,.64,.62],[.34,.134,.043,.209,.55,.47],[.032,.011,.001,.015,.73,.27],[.079,.034,.003,.047,.43,.35],[.137,.118,.036,.074,.22,.82],[.096,.113,.056,.064,.11,.87],[.137,.148,.041,.043,.16,.67],[.108,.123,.066,.041,.11,.63]],Yt=[24.5,32.706,36.708,48.96,55,65.4064,73.416,97.999,110.04,130.8128,146.83,164.815,196.01,220,246.94,293.67,329.63,392,440,493.883,587.33,659.25,783.991,880,1174.66,1318.51,1567.982,2349.32],Be=[[7,.014,11,.009,17,.003,22,.003],[0,.053,3,.062,7,.043,10,.042,14,.026,17,.016,24,.004],[2,.057,6,.034,8,.018,10,.022,12,.018],[5,.013,7,.017,11,.009,16,.006],[6,.021,11,.036,12,.021,16,.017,17,.013,21,.009],[2,.082,3,.04,8,.048,10,.057,13,.022,15,.018],[1,.082,5,.053,7,.033,9,.029,14,.015],[3,.024,6,.027,10,.016,11,.02,14,.023,22,.007],[2,.063,4,.028,8,.038,10,.019,14,.017,21,.008],[2,.048,6,.035,11,.049,13,.036,16,.019,18,.014,19,.018,24,.006],[0,.091,3,.075,7,.043,10,.038,13,.031,16,.023,20,.016,22,.02],[1,.134,3,.086,5,.105,7,.074,9,.044,12,.041,15,.023,17,.021,21,.013],[1,.037,5,.021,7,.024,12,.016,15,.009,21,.002],[0,.048,3,.053,10,.036,14,.02,20,.011],[2,.057,4,.071,6,.047,11,.04,12,.021,13,.035,16,.021],[3,.029,7,.019,10,.027,14,.012,16,.012],[5,.018,7,.015,11,.008,12,.007],[7,.013,11,.009,17,.003,22,.002]],es=Math.PI,Gt=2*es,Ce=r=>r<0?0:r>1?1:r,C=(r,e)=>Math.exp(-r*r/(e*e)),V=(r,e)=>r-e*Math.floor(r/e);function J(r,e,t){let s=Ce((t-r)/(e-r));return s*s*(3-2*s)}function ae(r){const e=V(r,18),t=Math.floor(V(e-.5,18)),s=(t+1)%18,a=J(0,1,V(e-.5,1));return Et[t][4]*(1-a)+Et[s][4]*a}function Zt(r){const e=V(r,18);return 1-J(10.52,10.84,e)+J(11.01,11.18,e)}function G(r,e){return Math.exp(-r/e)}class De{constructor(e){this.rate=e,this.noise=577219,this.amp=new Float64Array(64),this.goal=new Float64Array(64),this.hz=new Float64Array(64),this.pan=new Float64Array(64),this.phase=new Float64Array(64),this.a=new Float64Array(64),this.b=new Float64Array(64),this.advance=new Float64Array(64),this.slot=new Uint8Array(64),this.eq=new Float64Array(8),this.volume=0,this.speed=0,this.low=0,this.lowB=0,this.air=0,this.airB=0,this.high=0,this.highB=0,this.rush=0,this.rushB=0,this.aim=0;for(let t=0;t<this.amp.length;t++)this.phase[t]=V(t*32.4727,Gt),this.pan[t]=.57*Math.sin(t*8.144),this.hz[t]=Yt[t]||220}render(e,t,s,a,p,m,n=0,i=e.length,f){const o=Math.floor(s/18);s=V(s,18);let h=Math.floor(V(s-.5,18)),c=(h+1)%18;const b=i/this.rate,l=J(.02,.98,V(s-.5,1)),u=1-l,w=l,d=a+.16*o,{amp:M,goal:y,hz:v,pan:z,phase:B,eq:T}=this;y.fill(0);const k=Be[h],x=Be[c];for(let g=0;g<k.length;g+=2)y[k[g]]+=u*k[g+1];for(let g=0;g<x.length;g+=2)y[x[g]]+=w*x[g+1];for(let g=0;g<Yt.length;g++){const Y=g*.2618;y[g]*=.655+.269*Math.sin(d*(.27+.014*g)+Y)+.103*Math.sin(.917*d+3.72*g),v[g]=Yt[g]*(1+87e-5*Math.sin(.418*d+8.26*g))}const A=(g,Y=.98)=>1-J(.124,Y,Math.abs(s-(g+.5))),j=A(1),D=A(2),P=A(3),U=A(4),X=A(5),N=A(6),it=A(7),Q=A(8),at=A(9),K=A(10),_=A(11),tt=A(12),ot=A(13),mt=A(14),H=A(15)*(1-J(15.53,15.765,s)),S=A(16),E=A(0)+A(17),Z=.52+.48*Math.cos(1.14*d),W=V(d+.34,2.054),et=V(d+1.1,4.43),ht=V(d+2.29,6.74)-3.37,xt=V(d+.013,1),rt=V(d+.13,2.12),Tt=V(d+.371+.049*Math.sin(.413*d),.533),lt=V(d+1.32,7.18),st=V(d+.41,11.67),L=f??V(a-20.5+10,20)-10,At=V(d*.19,1),vt=.51+.29*Math.sin(1.742*d+.61*Math.sin(d*.644))+.184*Math.cos(.677*d+1),nt=C(s-5.87,.052),ct=V(d+.09,3.37),zt=V(d+.164,1.137),Bt=C(s-11.238,.16),pt=C(s-11.142,.074),Ht=C(s-12.824,.251),O=C(s-14.755,.192),Qt=D*C(ht,.92)*(1-J(2.43,2.679,s)),oe=V(d+.07,2.841),he=G(oe,.54),Ye=Math.floor(d/2.12),Ge=[16,17,20,19,18,15,14,17][V(Ye,8)],$t=Yt[Ge],ft=Math.sin(.716*d+o*.81),R=(g,Y,dt,Mt)=>{v[g]=Y,y[g]=dt,z[g]=Mt};R(28,92.53+.381*Math.cos(.71*d),.012*P+.023*S+.018*E+.016*j,.13),R(29,221.3+2.73*Z,.014*j*(.39+Z),.41),R(30,146.83+.817*ft,.017*j*(.57+.32*Z),-.44),R(31,96+14*Math.tanh(-ht*2),.068*Qt,Math.tanh(ht*2)*.75),R(32,178+28*Math.tanh(-ht*1.73),.046*Qt,.72*Math.tanh(ht*1.57)),R(33,970+nt*860+530*Math.sin(.75*d)+7*W,.004*P*G(xt,.016),.32),R(34,524+750*Math.min(.94,et*4),.024*U*G(et,.135),-.3),R(35,872+116*Math.sin(.63*d)+615*Math.min(1,Tt*5),(.027*N+.018*it)*G(Tt,.037),ft*.56);const Jt=g=>156-34.7*Math.tanh(2.9*(g-.24))+15.8*C(g+.375,.37)-22*C(g+.979,.19)+3.6*Math.sin(3.3*g+.43)+1.18*Math.sin(g*17.67)+.61*Math.sin(g*33.66),Rt=Jt(L),qt=X*(.78*C(L+.083,.671)+.305*C(L-.72,.31)),Ft=X*(.81*C(L-.913,.21)+.53*C(L+.856,.27)+.36*C(L-1.21,.41)),re=(.46*X+.85*N)*C(L-1.57,1.16);R(36,Rt,.072*qt+.026*N*C(L,3.11),-.29+.35*Math.tanh(L)),R(37,Rt*1.997,.094*qt,-.25+.4*Math.tanh(L)),R(60,Jt(L-1.014)*1.987,.042*re,.46),R(61,Jt(L-1.012),.041*re,.24),R(62,Rt*3.983,.013*qt*(.64+.34*Math.sin(L*17.6)),.162),R(63,55+28.1*C(L-.821,.091),.054*Ft,-.117),R(38,196+109*Math.min(.97,W*6.7)+42*Math.sin(d*.71),(.024*it+.033*Q)*G(W,.17),-.31),R(39,38+33*he,.086*Q*(he+.46*G(V(oe-.237,2.841),.18)),.04);const Kt=(at*.075+K*.034+tt*.012+H*.007)*G(rt,1.63)*J(0,.032,rt);R(40,$t,Kt,.56*ft),R(41,$t*2.0108,Kt*.46*G(rt,.47),-.73*ft),R(42,$t*3.009,Kt*.24*G(rt,.29),.29*ft),R(43,43.65+127*J(10,10.77,s),K*.044*(.43+.28*Math.cos(d*.66)),.071),R(44,26+54*C(s-11.13,.107),.173*Bt+.067*_+.057*Ht,.02),R(45,32.177+22*pt,.071*_+.079*Bt+.051*ot*(.83+.17*vt),-.02),R(46,1583+486*Math.sin(lt*6.2)+378*Math.min(lt,1),H*.028*(C(lt-.45,.104)+.68*C(lt-.83,.136)+.51*C(lt-1.14,.071)),-.63),R(47,2404+473*Math.cos(st*14.3)+67*Math.cos(st*63),H*.019*C(st-.7,.42)*(.62+.38*Math.sin(d*19)),.534),R(48,4126+79*Math.cos(d*49),H*.004*C(At-.51,.247)*(.62+.38*Math.sin(d*73.1)),.842);const le=E*.11*G(ct,.079)+S*.13*G(V(ct-1.278,3.37),.197);R(49,119+35*G(ct,.073),.026*le,.29),R(50,189.68+.56*ft,.009*S+.005*P,.182),R(51,589+1.76*Math.sin(1.27*d),.007*E*(.45+.55*Z)+.017*U*G(rt,.378),-.432);const Ue=.47+.53*J(0,1,.5+.5*Math.sin(a*.581+1.6)),jt=(.006*E+.014*j+.023*D+.009*P+.031*U+.039*X+.036*N+.026*it+.02*Q+.043*at+.038*K+.076*_+.031*tt+.035*ot+.044*mt+.035*H+.012*S)*Ue,_t=.61+.39*Math.sin(a*.49+1),Vt=.37*Math.cos(d*9.42)+.82*Math.sin(d*1.01);R(52,293.664+Vt,jt*(.61+.39*_t),-.48),R(53,294.046-Vt*.41,jt*.534,.39),R(54,440.041+Vt*.433,jt*(.13+.638*_t),-.124),R(55,587.328+Vt*1.43,jt*(.146+.312*Math.sin(a*.32)**2),.37),R(56,Rt*2.994+2.1*Math.cos(L*3.33),.043*qt*(.73+.25*Math.cos(L*8.1)),-.19),R(57,146.821+.632*Math.sin(d*.72),.054*D*C(ht+.44,1.63)+.044*_+.021*S+.018*X,.44);const ce=G(V(a+.36,1.821),.491)*(.014*j+.012*Q+.018*U+.022*at);R(58,1174.65+.7*Math.cos(a*2.6),ce,.48),R(59,785.32+1.3*Math.cos(a*1.96),.49*ce+.016*K*_t,-.52),this.aim+=(p-this.aim)*(1-Math.exp(-b*8)),this.speed+=(Math.min(2,Math.abs(m))-this.speed)*(1-Math.exp(-b*4.3));let te=0;const pe=1-Math.exp(-b*27);for(let g=0;g<y.length;g++){if(M[g]+(y[g]-M[g])*(g>=46&&g<50?.83:pe)<9e-6&&M[g]<1e-5){M[g]=0;continue}const dt=Ce(.5+(z[g]-.77*this.aim)*.5);this.a[g]=Math.sqrt(1-dt),this.b[g]=Math.sqrt(dt),this.advance[g]=Gt*v[g]/this.rate,this.slot[te++]=g}const gt=g=>u*Et[h][g]+w*Et[c][g],de=1+X*(.17+vt*.62)+.34*Ft+O*.44+1.62*pt,Ne=(Zt(s)-this.volume)/i,ue=.48+.19*Math.cos(d*.53)+.13*Math.sin(d*.839)+.087*Math.sin(d*2.86),me=(.64+.46*ue)*de,We=.13*H*(.41+.16*Math.sin(d*4))+.081*P*G(xt,.019),Oe=.014*j*G(zt,.033)+.12*le,fe=.43+.2*H+.38*pt+.21*nt+.32*O+.09*X,Ee=[gt(0)*de*(.58+.29*pt+.19*nt)+.048*this.speed*gt(3),gt(1)*me*fe+.042*Qt+.044*nt+.116*Ft,gt(2)*me*fe+We*.38+Oe*.67+.085*pt+.028*nt+.139*Ft,gt(3)*(.141+.51*this.speed)*(.62+.48*ue)];for(let g=0;g<4;g++)T[g+4]=(Ee[g]-T[g])/i;for(let g=0;g<te;g++){const Y=this.slot[g];y[Y]=(y[Y]-M[Y])*(Y>=46&&Y<50?.83:pe)/i}let bt=this.low,wt=this.lowB,yt=this.air,kt=this.airB,Ct=this.high,Dt=this.highB,Lt=this.rush,Pt=this.rushB;const St=48e3/this.rate,ge=1-Math.exp(-St*.014),be=1-Math.exp(-St*.086),we=1-Math.exp(-St*.518),Me=1-Math.exp(-St*.031),ve=.18*ft*gt(5)-this.aim*.19;for(let g=0;g<i;g++){this.volume+=Ne;let Y=0,dt=0;for(let ee=0;ee<te;ee++){const $=this.slot[ee];M[$]+=y[$];const Te=Math.sin(B[$])*M[$];B[$]+=this.advance[$],B[$]>Gt&&(B[$]-=Gt),Y+=this.a[$]*Te,dt+=this.b[$]*Te}this.noise^=this.noise<<13,this.noise^=this.noise>>>17,this.noise^=this.noise<<5;const Mt=this.noise*465661287e-18;this.noise^=this.noise<<13,this.noise^=this.noise>>>17,this.noise^=this.noise<<5;const It=this.noise*465661287e-18;bt+=ge*(Mt-bt),wt+=ge*(It-wt),yt+=be*(Mt-yt),kt+=be*(It-kt),Ct+=we*(Mt-Ct),Dt+=we*(It-Dt),Lt+=Me*(Mt-Lt),Pt+=Me*(It-Pt),T[0]+=T[4],T[1]+=T[5],T[2]+=T[6],T[3]+=T[7];const ye=(bt+wt)*T[0]*2.96,ke=(yt-bt)*T[1]+(Ct-yt)*T[2]*.533,xe=(kt-wt)*T[1]+(Dt-kt)*T[2]*.533;Y+=ye+(1-ve)*(1.336*ke+.317*xe+1.81*(Lt-bt)*T[3]),dt+=ye+(1+ve)*(1.336*xe+.317*ke+1.81*(Pt-wt)*T[3]),e[g+n]=Math.tanh(Y*1.69)*this.volume,t[g+n]=Math.tanh(dt*1.69)*this.volume}this.low=bt,this.lowB=wt,this.air=yt,this.airB=kt,this.high=Ct,this.highB=Dt,this.rush=Lt,this.rushB=Pt}}const ss=["hearth","shell","city","atelier","sea","whale","reef","grove","current","steps","snow","breath","ice"],q=(r,e,t)=>{const s=Math.max(0,Math.min(1,(r-e)/(t-e)));return s*s*(3-2*s)},F=(r,e,t,s,a)=>q(r,e,t)*q(r,a,s),ns=(r,e)=>Math.exp(-r*r/(e*e)),Wt=(r,e)=>r-e*Math.floor(r/e),Re=[.62,.48,.39,.73,.55,.27,.46,.74,.59,.57,.53,.44,.91,.62,.51,.53,.58,.68];function is(r,e,t){if(t==="whale"||t==="breath"||t==="ice"||r.length<4096)return r;const s=Math.min(r.length>>3,Math.round(e*(t==="atelier"||t==="shell"?.068:.145))),a=r.length-s,p=r.slice(0,a);for(let m=0;m<s;m++){const n=Math.PI*.5*q(m,0,s-1);p[m]=r[a+m]*Math.cos(n)+r[m]*Math.sin(n)}return p}function Le(r,e,t){const s=is(r,e,t);if(t==="hearth")for(let a=0;a<s.length;a++)s[a]=3.68*s[a]/(1+5.7*Math.abs(s[a]));return s}function Ut(r,e){(e<0||e>=r.length)&&(e=Wt(e,r.length));const t=e|0;return r[t]+(r[t+1===r.length?0:t+1]-r[t])*(e-t)}class Pe{constructor(e,t,s,a=1){this.hz=e,this.key=t,this.start=s*e,this.speed=a,this.cursor=0,this.level=0,this.l=0,this.r=0,this.side=0,this.running=!1,this.slew=a,this.rear=0,this.elevation=0,this.bright=0}put(e,t,s,a,p,m,n,i,f,o,h,c=1,b){const l=this.samples??e.tapes[this.key];if(!l||l.length<1024)return;if(m<1e-4&&this.level<1e-4){this.running=!1,this.level=0;return}const u=this.hz,w=p/u,d=b?b[1]:i-e.pitch,M=b?b[0]:n+e.yaw,y=Math.cos(d)*Math.sin(M),v=.5-.5*Math.cos(M)*Math.cos(d),z=Math.sin(d),B=m*(1+.047*e.zoom)/(1+.17*Math.max(0,f-.63)),T=1-Math.exp(-w*(B>this.level?48:15)),k=(B-this.level)*T/p;this.running||(this.running=!0,this.cursor=this.start%l.length,this.l=0,this.r=0,this.side=y,this.rear=v,this.elevation=z,this.bright=o);const x=this.side,A=1-Math.exp(-w*24);this.side+=(y-x)*A,this.rear+=(v-this.rear)*A,this.elevation+=(z-this.elevation)*A,this.bright+=(o-this.bright)*A;const j=u*.0875/343*this.slew,D=j*(Math.asin(x)+x),P=j*(Math.asin(this.side)+this.side);let U=Math.max(0,D),X=Math.max(0,-D);const N=(Math.max(0,P)-U)/p,it=(Math.max(0,-P)-X)/p,Q=Math.max(.015,this.bright*(1-.67*this.rear)*(1+.17*this.elevation)),at=1-Math.exp(-6.283*15800*Q/(u*(1+5.26*Math.max(0,x)))),K=1-Math.exp(-6.283*15800*Q/(u*(1+5.26*Math.max(0,-x)))),_=Math.sqrt(.89-.48*x),tt=Math.sqrt(.89+.48*x),ot=h*.21,mt=u*(.0061+.0464*h),H=u*(.0089+.0336*h);this.slew+=(c*this.speed-this.slew)*(1-Math.exp(-w*8));let S=this.cursor,E=this.level,Z=this.l,W=this.r;for(let et=a;et<a+p;et++)Z+=(Ut(l,S-U)-Z)*at,W+=(Ut(l,S-X)-W)*K,U+=N,X+=it,E+=k,t[et]+=(Z*_+ot*Ut(l,S-mt))*E,s[et]+=(W*tt+ot*Ut(l,S-H))*E,S+=this.slew,S>=l.length&&(S-=l.length);this.cursor=S,this.level=E,this.l=Z,this.r=W}}class se extends Pe{constructor(e,t,s){super(e,"",0),this.samples=new Float32Array(1<<Math.ceil(Math.log2(Math.max(2048,e*.105)))),this.seed=t,this.wood=s,this.low=0,this.mid=0,this.hiss=0,this.snap=0,this.puff=0,this.pressure=0,this.wait=0,this.decay=0}fill(e){const t=this.samples,s=this.hz,a=this.wood,p=this.running?this.cursor:0,m=1-Math.exp(-23/s),n=1-Math.exp(-(a?1103:1724)/s),i=1-Math.exp(-(a?4097:9174)/s),f=1-Math.exp(-38110/s),o=Math.exp(-72/s);let h=this.seed;for(let c=0;c<e;c++){h^=h<<13,h^=h>>>17,h^=h<<5;const b=h*4656612873e-19;this.low+=n*(b-this.low),this.mid+=i*(b-this.mid),this.hiss+=f*(b-this.hiss),this.pressure+=m*(b-this.pressure);const l=Math.min(1.7,.84+26*Math.abs(this.pressure));let u;if(a){if(--this.wait<=0){const w=.5+.5*b;this.wait=1+Math.round(s*(.006+.182*(1-w)**3)),this.snap=.045+.82*w**4,this.decay=Math.exp(-1/(s*(53e-5+.0034*w))),this.puff+=.23*w}u=.34*l*this.low+.064*this.mid+.023*(this.hiss-this.mid),u+=this.snap*(.78*b+.23*this.hiss)+this.puff*this.mid,this.snap*=this.decay,this.puff*=o}else u=l*(.42*this.low+.275*this.mid+.137*(this.hiss-this.mid));t[p+c&t.length-1]=u}this.seed=h}place(e,t,s,a,p,m,n,i,f,o,h){m<1e-4&&!this.running||(this.fill(p),this.put(e,t,s,a,p,m,n,i,f,o,.18,1,h))}}class Nt{constructor(e,t,s,a){this.hz=e,this.seed=t,this.water=s,this.density=a,this.samples=new Float32Array(128),this.n=0,this.next=0,this.level=0,this.a=0,this.b=0,this.w=0,this.impulse=0,this.noise=0,this.damp=1,this.speed=0,this.climb=1}rand(){let e=this.seed;return e^=e<<13,e^=e>>>17,e^=e<<5,this.seed=e,(e>>>0)/4294967296}put(e,t,s,a,p,m,n,i){if(m<1e-5&&this.level<1e-5)return;const f=this.hz,o=Math.sin(n+e.yaw)*Math.cos(i-e.pitch),h=Math.round(271e-6*f*(Math.asin(o)+o)),c=Math.max(0,h),b=Math.max(0,-h),l=Math.sqrt(.74-.57*o),u=Math.sqrt(.74+.57*o),w=(m-this.level)*(1-Math.exp(-p*57/f))/p,d=this.samples;for(let M=a;M<a+p;M++){if(--this.next<=0){const z=this.rand();this.next=1+Math.round((.17-1.22*Math.log(.006+.994*this.rand()))*f/this.density);const B=this.water?1190+1810*z:1340+4378*z;this.speed=2*Math.cos(B*6.2831853/f),this.climb=this.water?-131e-6*48e3/f:0,this.damp=Math.exp(-1/(f*(.002+.0049*this.rand()))),this.impulse=(.049+.39*this.rand()**4)*Math.min(1,48e3/f),this.w=this.water?.37:.135,this.noise=.0022+.0217*z}const y=(this.rand()*2-1)*this.impulse;this.impulse*=1-this.noise,this.speed=Math.max(-1.79,this.speed+this.climb);const v=this.damp*(this.speed*this.a-this.damp*this.b)+y*this.w;this.b=this.a,this.a=v,d[this.n]=.19*v+y*.63,this.level+=w,t[M]+=d[this.n-c&127]*l*this.level,s[M]+=d[this.n-b&127]*u*this.level,this.n=this.n+1&127}}}class Se{constructor(e){this.rate=e,this.tapes={},this.yaw=0,this.pitch=0,this.zoom=0,this.travel=0,this.trim=0,this.dive=0,this.bottomL=0,this.bottomR=0;const t=(s,a,p)=>new Pe(e,s,a,p);this.flap=t("shell",3.31),this.spin=t("shell",1.03,.68),this.fly=t("snow",1.55,.79),this.ridge=t("snow",6.91,.94),this.street=t("city",5.51),this.boulevard=t("city",10.22,.83),this.pencil=t("atelier",1.203),this.fitting=t("shell",.957,.846),this.pull=t("shell",.39,.948),this.grip=t("steps",3.09,.71),this.needles=new Nt(e,939451,!1,271),this.leaves=new Nt(e,1578133,!1,158),this.ford=new Nt(e,4762411,!0,46),this.swell=t("sea",.03,.92),this.foam=t("sea",6.1,1.09),this.blow=t("whale",0),this.fall=t("whale",0,.81),this.bubbles=t("reef",5.86,1.13),this.deep=t("reef",.21,.61),this.canopy=t("grove",3.37),this.wood=t("grove",7.62,.87),this.fire=t("hearth",.296),this.falls=t("current",1.84,.968),this.bend=t("current",6.52,1.076),this.coals=new se(e,859821,!0),this.rapid=new se(e,91623,!1),this.stream=new se(e,178842,!1),this.stones=new Nt(e,751947,!0,108),this.corona=t("snow",5.43,.57),this.ice=t("shell",1.386,.46),this.snow=t("steps",3.119),this.heel=t("steps",3.351,.86),this.drift=t("reef",2.46,.44),this.wisp=t("snow",4.77,.53)}load(e,t,s=!1){e!=="breath"&&e!=="ice"&&(this.tapes[e]=s?t:Le(t,this.rate,e))}render(e,t,s,a,p,m,n=0,i=e.length,f=0,o=1,h,c){s=Wt(s,18);const b=i/this.rate,l=1-Math.exp(-b*15);this.yaw+=(p-this.yaw)*l,this.pitch+=(f-this.pitch)*l,this.zoom+=(Math.min(3,Math.log2(Math.max(1,o)))-this.zoom)*l,this.travel+=(Math.min(1.5,Math.abs(m)*2.9)-this.travel)*(1-Math.exp(-b*7));const u=this.travel,w=.86+.15*u,d=Wt(s-.5,18),M=Math.floor(d),y=q(d-M,0,1),v=c?.sources,z=q(s,2.468,2.726),B=F(s,2.471,2.727,2.937,3.268),k=((Re[M]*(1-y)+Re[(M+1)%18]*y)*(1-.74*B)-this.trim)*(1-Math.exp(-b*17))/i,x=Number.isFinite(c?.depth)&&s>5&&s<6?q(c.depth,-.39,.26):q(s,5.859,5.893),A=x*q(s,7.6,6.99);this.dive+=(A-this.dive)*l;const j=1-Math.exp(-6.283*1120/this.rate);for(let O=n;O<n+i;O++)this.trim+=k,this.bottomL+=j*(e[O]-this.bottomL),this.bottomR+=j*(t[O]-this.bottomR),e[O]=this.trim*(e[O]+.88*this.dive*(this.bottomL-e[O])),t[O]=this.trim*(t[O]+.88*this.dive*(this.bottomR-t[O]));const D=s>17?s-18:s,P=F(D,-.4,-.03,.445,.81),U=F(s,.17,.43,1.04,1.61),X=F(s,.78,1.27,1.75,2.14),N=Math.min(2.14,c?.fire??1.25),it=F(D,-.33,.041,.393,.835),Q=v?.fire?.[2]??1.53+4.83*q(D,.413,-.033),at=-.121-1.31*q(D,.131,.642);this.fire.put(this,e,t,n,i,it*(.46+.414*N),at,-.26,Q,.96,.26,.972+.027*N,v?.fire),this.coals.place(this,e,t,n,i,it*(.117+.089*N),at,-.297,Q,.89,v?.fire);const K=Math.min(1.64,c?.storm??.53);this.fly.put(this,e,t,n,i,P*(.197+.139*K),-1.64+.41*Math.sin(.82*a),.86,1.4,.32,.17),this.flap.put(this,e,t,n,i,(P*.24+U*.52)*(.38+.65*u),.85-q(D,.16,.92)*1.46,-.47,.48,.95,.11,w,D>.31?v?.logo:void 0),this.spin.put(this,e,t,n,i,X*(.63+.29*u),2.73*q(s,1.32,1.96)-1.22,.72*Math.sin(a),.35,.88,.36,w);const _=F(s,1.61,2.07,2.95,3.91)*(1-.846*z),tt=q(s,2.857,3.052),ot=q(s,2.239,2.572),mt=ns(s-2.412,.159),H=ot*3.06-1.51;this.street.put(this,e,t,n,i,_*(.28+.33*mt)*(1-.68*tt),H,-.69,2.52-mt*2,.28+.72*mt,.62,1.07-.14*ot),this.boulevard.put(this,e,t,n,i,_*(.31-.16*tt),-1.17+.31*Math.cos(a*.53)-tt*1.3,-.48,1.81,.52-.43*tt,.81);const S=F(s,3.238,3.417,3.688,3.823);this.pencil.put(this,e,t,n,i,S*.471,.49-q(s,3.251,3.769)*.93,-.43,2.18-1.96*S,1,.18,1+.044*Math.sin(3*a),v?.sketch);const E=F(s,4.305,4.976,5.897,6.224),Z=q(s,4.492,4.98);this.swell.put(this,e,t,n,i,E*(.46-.35*x),-.87+.44*Math.sin(2.33*a),.22+x,1.94-.91*Z,.13+.85*Z-.94*x,.41),this.foam.put(this,e,t,n,i,E*(.32-.27*x),1.29+.46*Math.sin(a*.8),-.11+.8*x,.8,.81-.77*x,.21,w);const W=h??Wt(a-20.5+10,20)-10;this.blow.put(this,e,t,n,i,F(s,5.07,5.26,5.66,5.851)*F(W,-.7,-.61,.02,.51)*.82,.65-.46*W,.01,1.53,.91,.46,1,v?.whale),this.fall.put(this,e,t,n,i,F(s,5.14,5.39,5.69,5.89)*F(W,.722,.822,1.31,2.25)*.78,.35-.49*W,-.27,1.24,.41,.39,1,v?.whale);const et=F(s,5.756,5.914,6.73,7.23)*(.114+.886*x);this.bubbles.put(this,e,t,n,i,et*.47,.86*Math.sin(1.33*a),.72*Math.cos(1.17*a),.33,.96,.65),this.deep.put(this,e,t,n,i,F(s,5.823,6.26,7.67,8.63)*(.04+.29*x),-1.71+.51*Math.sin(.48*a),-.45,1.2,.39,.83);const ht=F(s,7.062,7.83,8.592,9.77);this.drift.put(this,e,t,n,i,ht*.22,2.87*Math.sin(.92*a),.72,1.4,.47,.37,1,v?.swimmer);const xt=F(s,11.087,11.28,12.21,12.74)+F(s,13.23,13.59,14.69,15.13);this.wisp.put(this,e,t,n,i,xt*.45,2.2*(s-13.42),.52*Math.sin(.7*a),1.29,.59,.82,.92+.19*u),this.corona.put(this,e,t,n,i,.445*F(s,12.309,12.646,12.903,13.153),-1.32,.6,.72,.38,.64,.93+.12*u,v?.sun),this.ice.put(this,e,t,n,i,.291*F(s,12.971,13.234,13.492,13.813),.93,.29,1.27,.62,.85,1,v?.rings);const rt=q(s,3.084,3.262),Tt=F(s,3.066,3.139,3.201,3.295);this.fitting.put(this,e,t,n,i,Tt*(.21+.54*u),-.57+.447*rt,-.05+.686*rt,1.177,.971,.283,1,v?.fabric);const lt=F(s,14.812,15.086,15.568,15.917);this.canopy.put(this,e,t,n,i,lt*.48,.94*Math.sin(.86*a)+.65,.51,1.95,.91,.33),this.wood.put(this,e,t,n,i,lt*.47,-1.41-.52*Math.sin(.53*a),.16,2.62,.72,.62);const st=F(s,15.076,15.369,15.541,15.692),L=q(s,15.325,15.475),At=v?.rapids?.[2]??3.9+68*Math.abs(s-15.369),vt=v?.ford?.[2]??1.1+63*Math.abs(s-15.571);this.falls.put(this,e,t,n,i,1.61*st,.22+2.61*L,-.42,At*.37,.94,.31,1,v?.rapids),this.bend.put(this,e,t,n,i,1.42*st,-.34-2.49*q(s,15.532,15.632),-.58,vt*.61,.87,.21,1,v?.ford),this.rapid.place(this,e,t,n,i,.164*st,.22+2.61*L,-.42,At*.423,.707,v?.rapids),this.stream.place(this,e,t,n,i,.157*st,-.34-2.49*q(s,15.532,15.632),-.58,vt*.594,.972,v?.ford),this.stones.put(this,e,t,n,i,st*.172*L,-.431-2.18*q(s,15.538,15.611),-.653);const nt=F(s,14.978,15.193,15.426,15.68),ct=q(s,15.163,15.528);this.needles.put(this,e,t,n,i,.356*nt,-.83-1.21*ct,.796),this.leaves.put(this,e,t,n,i,.349*nt,1.17+1.178*ct,.435),this.ford.put(this,e,t,n,i,.169*nt*ct,.746-1.263*ct,-.813);const zt=F(s,15.665,15.744,15.846,15.991)*q(u,.013,.41);this.snow.put(this,e,t,n,i,zt*.46,-.53,-.82,.67,.88,.16,.76+.34*u),this.heel.put(this,e,t,n,i,zt*.29,.52,-.98,.74,.62,.14,.77+.31*u);const Bt=s>15?q(s,15.528,15.962)*(1-.67*q(s,17.74,18)):.33*q(s,.337,.049),pt=q(s,16.387,16.676),Ht=F(s,16.302,16.454,16.644,16.826);this.pull.put(this,e,t,n,i,Ht*(.16+.61*u),.441-.231*pt,-.461+.993*pt,.591,.915,.059),this.grip.put(this,e,t,n,i,F(s,16.626,16.67,16.72,16.813)*.34,.32,.38,.488,.941,.171,1,v?.reach),this.ridge.put(this,e,t,n,i,Bt*(.39+.14*u+.108*K),1.37*Math.cos(.941*a)+.38,.38,1.04,.72,.62,w)}}const as=`// WITHIN • Mountain air and the smaller sounds inside a jacket
// The real-time AudioWorklet and the offline film use this exact sampler.
// Every material has a spectrum, not a playback loop. The last three numbers
// are transient density, room send and lateral motion.
const timbres=[
  //        sub    air    air+    drive wet   motion
  [          .071, .091, .041,    .039, .06,  .46],   // camp
  [          .064, .067, .043,    .037, .15,  .46],   // weave
  [          .13,  .126, .041,    .09,  .12,  .87],   // city
  [          .022, .026, .018,    .027, .14,  .22],   // room
  [          .018, .031, .017,    .021, .37,  .32],   // surface tension
  [          .35,  .288, .108,    .186, .09,  .99],   // storm
  [          .266, .058, .004,    .12,  .47,  .68],   // reef
  [          .041, .019, .008,    .053, .35,  .73],   // organism
  [          .106, .064, .016,    .091, .37,  .67],   // cell
  [          .041, .018, .005,    .062, .52,  .54],   // molecule
  [          .093, .035, .014,    .069, .64,  .62],   // probability
  [          .34,  .134, .043,    .209, .55,  .47],   // expansion
  [          .032, .011, .001,    .015, .73,  .27],   // galaxy
  [          .079, .034, .003,    .047, .43,  .35],   // orbits
  [          .137, .118, .036,    .074, .22,  .82],   // atmosphere
  [          .096, .113, .056,    .064, .11,  .87],   // grove
  [          .137, .148, .041,    .043, .16,  .67],   // ridge
  [          .108, .123, .066,    .041, .11,  .63]    // return
]
const f=[24.5,32.706,36.708,48.96,55.,65.4064,73.416,97.999,110.04,130.8128,146.83,164.815,196.01,220.,246.94,293.67,329.63,392,440,493.883,587.33,659.25,783.991,880,1174.66,1318.51,1567.982,2349.32]
const chords=[
  [7,.014,11,.009,17,.003,22,.003],
  [0,.053,3,.062,7,.043,10,.042,14,.026,17,.016,24,.004],
  [2,.057,6,.034,8,.018,10,.022,12,.018],
  [5,.013,7,.017,11,.009,16,.006],
  [6,.021,11,.036,12,.021,16,.017,17,.013,21,.009],
  [2,.082,3,.04,8,.048,10,.057,13,.022,15,.018],
  [1,.082,5,.053,7,.033,9,.029,14,.015],
  [3,.024,6,.027,10,.016,11,.02,14,.023,22,.007],
  [2,.063,4,.028,8,.038,10,.019,14,.017,21,.008],
  [2,.048,6,.035,11,.049,13,.036,16,.019,18,.014,19,.018,24,.006],
  [0,.091,3,.075,7,.043,10,.038,13,.031,16,.023,20,.016,22,.02],
  [1,.134,3,.086,5,.105,7,.074,9,.044,12,.041,15,.023,17,.021,21,.013],
  [1,.037,5,.021,7,.024,12,.016,15,.009,21,.002],
  [0,.048,3,.053,10,.036,14,.02,20,.011],
  [2,.057,4,.071,6,.047,11,.04,12,.021,13,.035,16,.021],
  [3,.029,7,.019,10,.027,14,.012,16,.012],
  [5,.018,7,.015,11,.008,12,.007],
  [7,.013,11,.009,17,.003,22,.002]
]
const pi=Math.PI,TAU=2*pi
const sat=x=>x<0?0:x>1?1:x
const pulse=(x,r)=>Math.exp(-x*x/(r*r))
const mod=(v,s)=>v-s*Math.floor(v/s)
function smooth(a,b,v){let x=sat((v-a)/(b-a));return x*x*(3.-2.*x)}
export function sendLevel(position){
  const p=mod(position,18),i=Math.floor(mod(p-.5,18)),j=(i+1)%18
  const w=smooth(0,1,mod(p-.5,1))
  return timbres[i][4]*(1-w)+timbres[j][4]*w
}
export function atSilence(position){
  const p=mod(position,18)
  return (1.-smooth(10.52,10.84,p)+smooth(11.01,11.18,p))
}
function decay(d,seconds){return Math.exp(-d/seconds)}
export class Tone {
 constructor(sampleRate){
   this.rate=sampleRate
   this.noise=577219
   this.amp=new Float64Array(64)
   this.goal=new Float64Array(64)
   this.hz=new Float64Array(64)
   this.pan=new Float64Array(64)
   this.phase=new Float64Array(64)
   this.a=new Float64Array(64)
   this.b=new Float64Array(64)
   this.advance=new Float64Array(64)
   this.slot=new Uint8Array(64)
   this.eq=new Float64Array(8)
   this.volume=0
   this.speed=0
   this.low=0;this.lowB=0;this.air=0;this.airB=0;this.high=0;this.highB=0
   this.rush=0;this.rushB=0
   this.aim=0
   for(let j=0;j<this.amp.length;j++){
     this.phase[j]=mod(j*32.4727,TAU)
     this.pan[j]=.57*Math.sin(j*8.144)
     this.hz[j]=f[j]||220
   }
 }
 render(left,right,p,t,yaw,speed,offset=0,N=left.length,apex){
   // Work in signed turns. Negative journeys keep the same, forward-running air.
   const turns=Math.floor(p/18)
   p=mod(p,18)
   let i=Math.floor(mod(p-.5,18)),j=(i+1)%18
   const dt=N/this.rate
   const u=smooth(.02,.98,mod(p-.5,1))
   const w0=1.-u,w1=u
   const s=t+.16*turns
   const {amp,goal,hz,pan,phase,eq}=this
   goal.fill(0)
   const c0=chords[i],c1=chords[j]
   for(let b=0;b<c0.length;b+=2)goal[c0[b]]+=w0*c0[b+1]
   for(let b=0;b<c1.length;b+=2)goal[c1[b]]+=w1*c1[b+1]
   for(let b=0;b<f.length;b++){
     const d=b*.2618
     goal[b]*=.655+.269*Math.sin(s*(.27+.014*b)+d)+.103*Math.sin(.917*s+3.72*b)
     hz[b]=f[b]*(1.+.00087*Math.sin(.418*s+8.26*b))
   }
   const local=(k,w=.98)=>1.-smooth(.124,w,Math.abs(p-(k+.5)))
   const weave=local(1),city=local(2),room=local(3),droplet=local(4)
   const ocean=local(5),reef=local(6),micro=local(7),cell=local(8),molecule=local(9)
   const threshold=local(10),bang=local(11),galaxy=local(12),star=local(13),planet=local(14)
   const wood=local(15)*(1.-smooth(15.53,15.765,p)),ridge=local(16),camp=local(0)+local(17)
   const hum=.52+.48*Math.cos(1.14*s)
   const e=mod(s+.34,2.054),brush=mod(s+1.1,4.43)
   const rails=mod(s+2.29,6.74)-3.37
   const strike=mod(s+.013,1.)
   const bellTime=mod(s+.13,2.12)
   const bubbles=mod(s+.371+.049*Math.sin(.413*s),.533)
   const bird=mod(s+1.32,7.18),bird2=mod(s+.41,11.67)
   const whale=apex??mod(t-20.5+10,20)-10
   const sus=mod(s*.19,1)
   const crest=.51+.29*Math.sin(1.742*s+.61*Math.sin(s*.644))+.184*Math.cos(.677*s+1.)
   const surge=pulse(p-5.87,.052)
   const rising=mod(s,3.09)
   const flick=mod(s+.09,3.37)
   const mechanical=mod(s+.164,1.137)
   const bloom=pulse(p-11.238,.16)
   const impact=pulse(p-11.142,.074)
   const flame=pulse(p-12.824,.251)
   const air=pulse(p-14.755,.192)
   const passing=city*pulse(rails,.92)*(1.-smooth(2.43,2.679,p))
   const exhale=mod(s+.07,2.841)
   const body=decay(exhale,.54)
   const tension=mod(t+.46,4.617)
   const cycles=Math.floor(s/2.12)
   const key=[16,17,20,19,18,15,14,17][mod(cycles,8)]
   const bell=f[key]
   const panDrift=Math.sin(.716*s+turns*.81)
   const tone=(n,frequency,gain,loc)=>{hz[n]=frequency;goal[n]=gain;pan[n]=loc}
   tone(28,92.53+.381*Math.cos(.71*s),.012*room+.023*ridge+.018*camp+.016*weave, .13)
   tone(29,221.3+2.73*hum,.014*weave*(.39+hum),.41)
   tone(30,146.83+.817*panDrift,.017*weave*(.57+.32*hum),-.44)
   tone(31,96.+14.*Math.tanh(-rails*2),.068*passing,Math.tanh(rails*2)*.75)
   tone(32,178.+28.*Math.tanh(-rails*1.73),.046*passing,.72*Math.tanh(rails*1.57))
   tone(33,970.+surge*860.+530.*Math.sin(.75*s)+7.*e,.004*room*decay(strike,.016),.32)
   tone(34,524.+750.*Math.min(.94,brush*4.),.024*droplet*decay(brush,.135),-.3)
   tone(35,872.+116.*Math.sin(.63*s)+615.*Math.min(1.,bubbles*5.),(.027*reef+.018*micro)*decay(bubbles,.037),panDrift*.56)
   // A descending call and the delayed reflection underneath the surface.
   // The return of the body to the water displaces two short bands of noise.
   const voice=w=>156.-34.7*Math.tanh(2.9*(w-.24))+15.8*pulse(w+.375,.37)
      -22.*pulse(w+.979,.19)+3.6*Math.sin(3.3*w+.43)+1.18*Math.sin(w*17.67)+.61*Math.sin(w*33.66)
   const cry=voice(whale),moan=ocean*(.78*pulse(whale+.083,.671)+.305*pulse(whale-.72,.31))
   const splash=ocean*(.81*pulse(whale-.913,.21)+.53*pulse(whale+.856,.27)+.36*pulse(whale-1.21,.41))
   const echo=(.46*ocean+.85*reef)*pulse(whale-1.57,1.16)
   tone(36,cry,.072*moan+.026*reef*pulse(whale,3.11),-.29+.35*Math.tanh(whale))
   tone(37,cry*1.997,.094*moan,-.25+.4*Math.tanh(whale))
   tone(60,voice(whale-1.014)*1.987,.042*echo,.46)
   tone(61,voice(whale-1.012),.041*echo,.24)
   tone(62,cry*3.983,.013*moan*(.64+.34*Math.sin(whale*17.6)),.162)
   tone(63,55.+28.1*pulse(whale-.821,.091),.054*splash,-.117)
   tone(38,196.+109.*Math.min(.97,e*6.7)+42.*Math.sin(s*.71),(.024*micro+.033*cell)*decay(e,.17),-.31)
   tone(39,38.+33.*body,.086*cell*(body+.46*decay(mod(exhale-.237,2.841),.18)),.04)
   const ring=(molecule*.075+threshold*.034+galaxy*.012+wood*.007)*decay(bellTime,1.63)*smooth(0,.032,bellTime)
   tone(40,bell,ring,.56*panDrift)
   tone(41,bell*2.0108,ring*.46*decay(bellTime,.47),-.73*panDrift)
   tone(42,bell*3.009,ring*.24*decay(bellTime,.29),.29*panDrift)
   tone(43,43.65+127.*smooth(10.,10.77,p),threshold*.044*(.43+.28*Math.cos(s*.66)),.071)
   tone(44,26.+54.*pulse(p-11.13,.107),.173*bloom+.067*bang+.057*flame,.02)
   tone(45,32.177+22.*impact,.071*bang+.079*bloom+.051*star*(.83+.17*crest),-.02)
   tone(46,1583.+486.*Math.sin(bird*6.2)+378.*Math.min(bird,1.),wood*.028*(pulse(bird-.45,.104)+.68*pulse(bird-.83,.136)+.51*pulse(bird-1.14,.071)),-.63)
   tone(47,2404.+473.*Math.cos(bird2*14.3)+67.*Math.cos(bird2*63.),wood*.019*pulse(bird2-.7,.42)*(.62+.38*Math.sin(s*19.)),.534)
   tone(48,4126.+79.*Math.cos(s*49.),wood*.004*pulse(sus-.51,.247)*(.62+.38*Math.sin(s*73.1)),.842)
   const snap=camp*.11*decay(flick,.079)+ridge*.13*decay(mod(flick-1.278,3.37),.197)
   tone(49,119.+35.*decay(flick,.073),.026*snap,.29)
   tone(50,189.68+.56*panDrift,.009*ridge+.005*room,.182)
   tone(51,589.+1.76*Math.sin(1.27*s),.007*camp*(.45+.55*hum)+.017*droplet*decay(bellTime,.378),-.432)

   // A recurring sound from the room, heard in different registers and
   // different forms of matter. The chord is bowed into place over seconds.
   const arc=(.47+.53*smooth(0.,1.,.5+.5*Math.sin(t*.581+1.6)))
   const string=(.006*camp+.014*weave+.023*city+.009*room+.031*droplet+.039*ocean+.036*reef+.026*micro+.02*cell+.043*molecule+.038*threshold+.076*bang+.031*galaxy+.035*star+.044*planet+.035*wood+.012*ridge)*arc
   const glint=.61+.39*Math.sin(t*.49+1.)
   const vibrato=.37*Math.cos(s*9.42)+.82*Math.sin(s*1.01)
   tone(52,293.664+vibrato,string*(.61+.39*glint),-.48)
   tone(53,294.046-vibrato*.41,string*.534,.39)
   tone(54,440.041+vibrato*.433,string*(.13+.638*glint),-.124)
   tone(55,587.328+vibrato*1.43,string*(.146+.312*Math.sin(t*.32)**2),.37)
   tone(56,cry*2.994+2.1*Math.cos(whale*3.33),.043*moan*(.73+.25*Math.cos(whale*8.1)),-.19)
   tone(57,146.821+.632*Math.sin(s*.72),.054*city*pulse(rails+.44,1.63)+.044*bang+.021*ridge+.018*ocean,.44)
   const ping=decay(mod(t+.36,1.821),.491)*(.014*weave+.012*cell+.018*droplet+.022*molecule)
   tone(58,1174.65+.7*Math.cos(t*2.6),ping,.48)
   tone(59,785.32+1.3*Math.cos(t*1.96),.49*ping+.016*threshold*glint,-.52)
   // A single listener, with first-order panning and near-field rolloff.
   this.aim+=(yaw-this.aim)*(1.-Math.exp(-dt*8.))
   this.speed+=(Math.min(2.,Math.abs(speed))-this.speed)*(1.-Math.exp(-dt*4.3))
   let a=0
   const smoothT=1.-Math.exp(-dt*27.)
   for(let k=0;k<goal.length;k++){
      const next=amp[k]+(goal[k]-amp[k])*(k>=46&&k<50?.83:smoothT)
      if(next<.000009&&amp[k]<.00001){amp[k]=0;continue}
      const x=sat(.5+(pan[k]-.77*this.aim)*.5)
      this.a[k]=Math.sqrt(1-x)
      this.b[k]=Math.sqrt(x)
      this.advance[k]=TAU*hz[k]/this.rate
      this.slot[a++]=k
   }
   const param=(k)=>w0*timbres[i][k]+w1*timbres[j][k]
   const swell=1.+ocean*(.17+crest*.62)+.34*splash+air*.44+1.62*impact
   const volume=atSilence(p)
   const ramp=(volume-this.volume)/N
   const gust=.48+.19*Math.cos(s*.53)+.13*Math.sin(s*.839)+.087*Math.sin(s*2.86)
   const wind=(.64+.46*gust)*swell
   const gristle=.13*wood*(.41+.16* Math.sin(s*4.))+.081*room*decay(strike,.019)
   const hit=.014*weave*decay(mechanical,.033)+.12*snap
   const soft=.43+.2*wood+.38*impact+.21*surge+.32*air+.09*ocean
   const levels=[param(0)*swell*(.58+.29*impact+.19*surge)+.048*this.speed*param(3),param(1)*wind*soft+.042*passing+.044*surge+.116*splash,
     param(2)*wind*soft+gristle*.38+hit*.67+.085*impact+.028*surge+.139*splash,param(3)*(.141+.51*this.speed)*(.62+.48*gust)]
   for(let k=0;k<4;k++)eq[k+4]=(levels[k]-eq[k])/N
   for(let k=0;k<a;k++){
      const index=this.slot[k]
      goal[index]=(goal[index]-amp[index])*(index>=46&&index<50?.83:smoothT)/N
   }
   let low=this.low,lowB=this.lowB,mid=this.air,midB=this.airB,h=this.high,hB=this.highB,rush=this.rush,rushB=this.rushB
   const kd=48000/this.rate
   const lowpass=1-Math.exp(-kd*.014),midpass=1-Math.exp(-kd*.086),hi=1-Math.exp(-kd*.518),rp=1-Math.exp(-kd*.031)
   const shift=.18*panDrift*param(5)-this.aim*.19
   for(let n=0;n<N;n++){
     this.volume+=ramp
     let l=0,r=0
     for(let q=0;q<a;q++){
       const k=this.slot[q]
       amp[k]+=goal[k]
       const v=Math.sin(phase[k])*amp[k]
       phase[k]+=this.advance[k]
       if(phase[k]>TAU)phase[k]-=TAU
       l+=this.a[k]*v
       r+=this.b[k]*v
     }
     this.noise^=this.noise<<13;this.noise^=this.noise>>>17;this.noise^=this.noise<<5
     const A=this.noise*4.65661287e-10
     this.noise^=this.noise<<13;this.noise^=this.noise>>>17;this.noise^=this.noise<<5
     const B=this.noise*4.65661287e-10
     low+=lowpass*(A-low);lowB+=lowpass*(B-lowB)
     mid+=midpass*(A-mid);midB+=midpass*(B-midB)
     h+=hi*(A-h);hB+=hi*(B-hB)
     rush+=rp*(A-rush);rushB+=rp*(B-rushB)
     eq[0]+=eq[4];eq[1]+=eq[5];eq[2]+=eq[6];eq[3]+=eq[7]
     const bass=(low+lowB)*eq[0]*2.96
     const airy=(mid-low)*eq[1]+(h-mid)*eq[2]*.533
     const airyB=(midB-lowB)*eq[1]+(hB-midB)*eq[2]*.533
     l+=bass+(1.-shift)*(1.336*airy+.317*airyB+1.81*(rush-low)*eq[3])
     r+=bass+(1.+shift)*(1.336*airyB+.317*airy+1.81*(rushB-lowB)*eq[3])
     left[n+offset]=Math.tanh(l*1.69)*this.volume
     right[n+offset]=Math.tanh(r*1.69)*this.volume
   }
   this.low=low;this.lowB=lowB;this.air=mid;this.airB=midB;this.high=h;this.highB=hB;this.rush=rush;this.rushB=rushB
 }
}
`,os=`// This module runs unchanged in an AudioWorklet, the offline mixer and the
// compatibility sampler. No DOM or audio graph calls on the render thread.
export const fieldNames=['hearth','shell','city','atelier','sea','whale','reef','grove','current','steps','snow','breath','ice']
const arch=(x,a,b)=>{const y=Math.max(0,Math.min(1,(x-a)/(b-a)));return y*y*(3-2*y)}
const zone=(x,a,b,c,d)=>arch(x,a,b)*arch(x,d,c)
const bellShape=(x,r)=>Math.exp(-x*x/(r*r))
const wrapField=(v,s)=>v-s*Math.floor(v/s)
const baseMix=[.62,.48,.39,.73,.55,.27,.46,.74,.59,.57,.53,.44,.91,.62,.51,.53,.58,.68]
// Cache the join once, outside the render loop. The audio before sample
// zero is the end of the retained take, including in the reflection taps.
// Transient recordings play from their actual start.
function joinTake(data,hz,key){
 if(key==='whale'||key==='breath'||key==='ice'||data.length<4096)return data
 const overlap=Math.min(data.length>>3,Math.round(hz*(key==='atelier'||key==='shell'?.068:.145)))
 const end=data.length-overlap
 const out=data.slice(0,end)
 for(let i=0;i<overlap;i++){
   const angle=(Math.PI*.5)*arch(i,0,overlap-1)
   out[i]=data[end+i]*Math.cos(angle)+data[i]*Math.sin(angle)
 }
 return out
}
// Prepare on the main thread before transferring ownership. The worklet
// only installs a buffer reference, even when multiple takes arrive at once.
export function prepareTake(samples,hz,key){
 const take=joinTake(samples,hz,key)
 if(key==='hearth'){
   // The quiet combustion is over 35 dB below the biggest pops. Raise
   // the small detail with a soft knee without amplifying the spikes.
   for(let i=0;i<take.length;i++)take[i]=3.68*take[i]/(1+5.7*Math.abs(take[i]))
 }
 return take
}
function tapPCM(data,n){
 if(n<0||n>=data.length)n=wrapField(n,data.length)
 const i=n|0
 return data[i]+(data[i+1===data.length?0:i+1]-data[i])*(n-i)
}
/** A moving mono emitter. Treat time of arrival and level separately. The
 * low end diffracts around the head, while treble is absorbed on the far side.
 * Two paths from opposite walls carry a short, asymmetric early reflection. */
class Emitter{
 constructor(hz,key,offset,rate=1){
   this.hz=hz;this.key=key;this.start=offset*hz;this.speed=rate
   this.cursor=0;this.level=0;this.l=0;this.r=0;this.side=0
   this.running=false;this.slew=rate;this.rear=0;this.elevation=0;this.bright=0
 }
 put(field,l,r,offset,count,level,azimuth,height,distance,brightness,reflection,rate=1,source){
   const data=this.samples??field.tapes[this.key]
   if(!data||data.length<1024)return
   if(level<.0001&&this.level<.0001){
     this.running=false;this.level=0
     return
   }
   const hz=this.hz,dt=count/hz
   // World anchors already include the camera turn and tilt.
   const tilt=source?source[1]:height-field.pitch
   const dir=source?source[0]:azimuth+field.yaw
   const lateral=Math.cos(tilt)*Math.sin(dir)
   const far=.5-.5*Math.cos(dir)*Math.cos(tilt)
   const up=Math.sin(tilt)
   const energy=level*(1+.047*field.zoom)/(1+.17*Math.max(0,distance-.63))
   const rise=1-Math.exp(-dt*(energy>this.level?48:15))
   const gain=(energy-this.level)*rise/count
   if(!this.running){
     this.running=true;this.cursor=this.start%data.length
     this.l=0;this.r=0;this.side=lateral;this.rear=far;this.elevation=up;this.bright=brightness
   }
   // Spherical head, radius 87.5 mm. Maximum ear separation ~0.65 ms.
   const a=this.side,blend=1-Math.exp(-dt*24)
   this.side+=(lateral-a)*blend
   this.rear+=(far-this.rear)*blend
   this.elevation+=(up-this.elevation)*blend
   this.bright+=(brightness-this.bright)*blend
   // Delays are in listener time, even for a slowed or pitched tape.
   // Interpolate within the block to avoid ticks during fast turns.
   const travel=hz*.0875/343*this.slew
   const arrival=travel*(Math.asin(a)+a)
   const end=travel*(Math.asin(this.side)+this.side)
   let lagL=Math.max(0,arrival),lagR=Math.max(0,-arrival)
   const dl=(Math.max(0,end)-lagL)/count,dr=(Math.max(0,-end)-lagR)/count
   const cutoff=Math.max(.015,this.bright*(1-.67*this.rear)*(1+.17*this.elevation))
   const toneL=1-Math.exp(-6.283*15800*cutoff/(hz*(1+5.26*Math.max(0,a))))
   const toneR=1-Math.exp(-6.283*15800*cutoff/(hz*(1+5.26*Math.max(0,-a))))
   const left=Math.sqrt(.89-.48*a),right=Math.sqrt(.89+.48*a)
   const colour=reflection*.21
   const wallL=hz*(.0061+.0464*reflection)
   const wallR=hz*(.0089+.0336*reflection)
   this.slew+=(rate*this.speed-this.slew)*(1-Math.exp(-dt*8))
   let n=this.cursor,vol=this.level,x=this.l,y=this.r
   for(let j=offset;j<offset+count;j++){
     x+=(tapPCM(data,n-lagL)-x)*toneL
     y+=(tapPCM(data,n-lagR)-y)*toneR
     lagL+=dl;lagR+=dr;vol+=gain
     l[j]+=(x*left+colour*tapPCM(data,n-wallL))*vol
     r[j]+=(y*right+colour*tapPCM(data,n-wallR))*vol
     n+=this.slew
     if(n>=data.length)n-=data.length
   }
   this.cursor=n;this.level=vol;this.l=x;this.r=y
 }
}
// A rolling source buffer rather than a repeating noise clip. Feeding the
// same emitter as the field recordings keeps tiny embers and fast water
// fixed in space when we look back or move past them.
class Turbulence extends Emitter {
 constructor(hz,seed,wood){
   super(hz,'',0)
   this.samples=new Float32Array(1<<Math.ceil(Math.log2(Math.max(2048,hz*.105))))
   this.seed=seed;this.wood=wood
   this.low=0;this.mid=0;this.hiss=0;this.snap=0;this.puff=0;this.pressure=0
   this.wait=0;this.decay=0
 }
 fill(count){
   const data=this.samples,hz=this.hz,wood=this.wood
   const first=this.running?this.cursor:0
   const d=1-Math.exp(-23/hz),bass=1-Math.exp(-(wood?1103:1724)/hz)
   const mid=1-Math.exp(-(wood?4097:9174)/hz),top=1-Math.exp(-38110/hz)
   const breath=Math.exp(-72/hz)
   let seed=this.seed
   for(let i=0;i<count;i++){
     seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5
     const white=seed*4.656612873e-10
     this.low+=bass*(white-this.low)
     this.mid+=mid*(white-this.mid)
     this.hiss+=top*(white-this.hiss)
     this.pressure+=d*(white-this.pressure)
     const turbulence=Math.min(1.7,.84+26*Math.abs(this.pressure))
     let sample
     if(wood){
       // Pressure builds slowly. A split in the wood makes a bright
       // impulse with a much shorter decay than the rush beneath it.
       if(--this.wait<=0){
         const x=.5+.5*white
         this.wait=1+Math.round(hz*(.006+.182*(1-x)**3))
         this.snap=.045+.82*x**4
         this.decay=Math.exp(-1/(hz*(.00053+.0034*x)))
         this.puff+=.23*x
       }
       sample=.34*turbulence*this.low+.064*this.mid+.023*(this.hiss-this.mid)
       sample+=this.snap*(.78*white+.23*this.hiss)+this.puff*this.mid
       this.snap*=this.decay;this.puff*=breath
     }else{
       sample=turbulence*(.42*this.low+.275*this.mid+.137*(this.hiss-this.mid))
     }
     data[(first+i)&(data.length-1)]=sample
   }
   this.seed=seed
 }
 place(field,l,r,offset,count,gain,azimuth,height,distance,brightness,source){
   if(gain<.0001&&!this.running)return
   this.fill(count)
   this.put(field,l,r,offset,count,gain,azimuth,height,distance,brightness,.18,1,source)
 }
}
// Independent grains on needles, broad leaves and open water. A short
// burst excites a damped resonance. The high partial of the water rises
// as a trapped bubble contracts. No loop points or extra audio downloads.
class Drops{
 constructor(hz,seed,water,density){
   this.hz=hz;this.seed=seed;this.water=water;this.density=density
   this.samples=new Float32Array(128)
   this.n=0;this.next=0;this.level=0
   this.a=0;this.b=0;this.w=0;this.impulse=0;this.noise=0
   this.damp=1;this.speed=0;this.climb=1
 }
 rand(){
   let a=this.seed
   a^=a<<13;a^=a>>>17;a^=a<<5
   this.seed=a
   return (a>>>0)/4294967296
 }
 put(f,l,r,offset,count,gain,az,el){
   if(gain<.00001&&this.level<.00001)return
   const hz=this.hz
   const side=Math.sin(az+f.yaw)*Math.cos(el-f.pitch)
   const arrival=Math.round(.000271*hz*(Math.asin(side)+side))
   const dl=Math.max(0,arrival),dr=Math.max(0,-arrival)
   const left=Math.sqrt(.74-.57*side),right=Math.sqrt(.74+.57*side)
   const slew=(gain-this.level)*(1-Math.exp(-count*57/hz))/count
   const pool=this.samples
   for(let i=offset;i<offset+count;i++){
     if(--this.next<=0){
       const weight=this.rand()
       this.next=1+Math.round((.17-1.22*Math.log(.006+.994*this.rand()))*hz/this.density)
       const freq=this.water?1190+1810*weight:1340+4378*weight
       this.speed=2*Math.cos(freq*6.2831853/hz)
       this.climb=this.water?-.000131*48000/hz:0
       this.damp=Math.exp(-1/(hz*(.002+.0049*this.rand())))
       this.impulse=(.049+.39*this.rand()**4)*Math.min(1,48000/hz)
       this.w=this.water?.37:.135
       this.noise=.0022+.0217*weight
     }
     const excitation=(this.rand()*2-1)*this.impulse
     this.impulse*=1-this.noise
     this.speed=Math.max(-1.79,this.speed+this.climb)
     const next=this.damp*(this.speed*this.a-this.damp*this.b)+excitation*this.w
     this.b=this.a;this.a=next
     pool[this.n]=(.19*next+excitation*.63)
     this.level+=slew
     l[i]+=pool[(this.n-dl)&127]*left*this.level
     r[i]+=pool[(this.n-dr)&127]*right*this.level
     this.n=(this.n+1)&127
   }
 }
}
export class Field{
 constructor(hz){
   this.rate=hz;this.tapes={};this.yaw=0;this.pitch=0;this.zoom=0;this.travel=0
   this.trim=0;this.dive=0;this.bottomL=0;this.bottomR=0
   const emitter=(key,at,rate)=>new Emitter(hz,key,at,rate)
   this.flap=emitter('shell',3.31);this.spin=emitter('shell',1.03,.68)
   this.fly=emitter('snow',1.55,.79);this.ridge=emitter('snow',6.91,.94)
   this.street=emitter('city',5.51);this.boulevard=emitter('city',10.22,.83)
   this.pencil=emitter('atelier',1.203)
   this.fitting=emitter('shell',.957,.846)
   this.pull=emitter('shell',.39,.948)
   this.grip=emitter('steps',3.09,.71)
   this.needles=new Drops(hz,939451,false,271)
   this.leaves=new Drops(hz,1578133,false,158)
   this.ford=new Drops(hz,4762411,true,46)
   this.swell=emitter('sea',.03,.92);this.foam=emitter('sea',6.1,1.09)
   this.blow=emitter('whale',0);this.fall=emitter('whale',0,.81)
   this.bubbles=emitter('reef',5.86,1.13);this.deep=emitter('reef',.21,.61)
   this.canopy=emitter('grove',3.37);this.wood=emitter('grove',7.62,.87)
   this.fire=emitter('hearth',.296)
   this.falls=emitter('current',1.84,.968)
   this.bend=emitter('current',6.52,1.076)
   this.coals=new Turbulence(hz,859821,true)
   this.rapid=new Turbulence(hz,91623,false)
   this.stream=new Turbulence(hz,178842,false)
   this.stones=new Drops(hz,751947,true,108)
   this.corona=emitter('snow',5.43,.57)
   this.ice=emitter('shell',1.386,.46)
   this.snow=emitter('steps',3.119);this.heel=emitter('steps',3.351,.86)
   this.drift=emitter('reef',2.46,.44);this.wisp=emitter('snow',4.77,.53)
 }
 load(key,samples,prepared=false){
   // The breath and ice are single performances handled by the cue player.
   if(key!=='breath'&&key!=='ice')this.tapes[key]=prepared?samples:prepareTake(samples,this.rate,key)
 }
 render(l,r,p,t,yaw,speed,offset=0,count=l.length,pitch=0,zoom=1,apex,view){
   p=wrapField(p,18)
   const dt=count/this.rate,follow=1-Math.exp(-dt*15)
   this.yaw+=(yaw-this.yaw)*follow;this.pitch+=(pitch-this.pitch)*follow
   this.zoom+=(Math.min(3,Math.log2(Math.max(1,zoom)))-this.zoom)*follow
   this.travel+=(Math.min(1.5,Math.abs(speed)*2.9)-this.travel)*(1-Math.exp(-dt*7))
   const motion=this.travel,drift=.86+.15*motion
   const chapter=wrapField(p-.5,18),i=Math.floor(chapter)
   const mix=arch(chapter-i,0,1)
   const pins=view?.sources
   const hush=arch(p,2.468,2.726)
   const quiet=zone(p,2.471,2.727,2.937,3.268)
   const trim=(baseMix[i]*(1-mix)+baseMix[(i+1)%18]*mix)*(1-.74*quiet)
   const step=(trim-this.trim)*(1-Math.exp(-dt*17))/count
   // Pull the score below the surface with the lens. Energy above water is
   // heard through a narrowing band while bubbles stay clear at the ear.
   const crossing=Number.isFinite(view?.depth)&&p>5&&p<6?arch(view.depth,-.39,.26):arch(p,5.859,5.893)
   const underwater=crossing*arch(p,7.6,6.99)
   this.dive+=(underwater-this.dive)*follow
   const low=1-Math.exp(-6.283*1120/this.rate)
   for(let j=offset;j<offset+count;j++){
     this.trim+=step
     this.bottomL+=low*(l[j]-this.bottomL);this.bottomR+=low*(r[j]-this.bottomR)
     l[j]=this.trim*(l[j]+.88*this.dive*(this.bottomL-l[j]))
     r[j]=this.trim*(r[j]+.88*this.dive*(this.bottomR-r[j]))
   }
   const camp=p>17?p-18:p
   const tent=zone(camp,-.4,-.03,.445,.81)
   const fabric=zone(p,.17,.43,1.04,1.61)
   const yarn=zone(p,.78,1.27,1.75,2.14)
   const heat=Math.min(2.14,view?.fire??1.25)
   const flame=zone(camp,-.33,.041,.393,.835)
   const metres=pins?.fire?.[2]??(1.53+4.83*arch(camp,.413,-.033))
   const angle=-.121-1.31*arch(camp,.131,.642)
   this.fire.put(this,l,r,offset,count,flame*(.46+.414*heat),angle,-.26,metres,.96,.26,.972+.027*heat,pins?.fire)
   this.coals.place(this,l,r,offset,count,flame*(.117+.089*heat),angle,-.297,metres,.89,pins?.fire)
   const gust=Math.min(1.64,view?.storm??.53)
   this.fly.put(this,l,r,offset,count,tent*(.197+.139*gust),-1.64+.41*Math.sin(.82*t),.86,1.4,.32,.17)
   this.flap.put(this,l,r,offset,count,(tent*.24+fabric*.52)*(.38+.65*motion),.85-arch(camp,.16,.92)*1.46,-.47,.48,.95,.11,drift,camp>.31?pins?.logo:undefined)
   this.spin.put(this,l,r,offset,count,yarn*(.63+.29*motion),2.73*arch(p,1.32,1.96)-1.22,.72*Math.sin(t),.35,.88,.36,drift)
   // The vehicle crosses under the camera as the avenue opens. Through the
   // workshop glass the same sound moves behind us and loses treble.
   const urban=zone(p,1.61,2.07,2.95,3.91)*(1-.846*hush)
   const inside=arch(p,2.857,3.052)
   const turn=arch(p,2.239,2.572)
   const pass=bellShape(p-2.412,.159)
   const pan=turn*3.06-1.51
   this.street.put(this,l,r,offset,count,urban*(.28+.33*pass)*(1-.68*inside),pan,-.69,2.52-pass*2,.28+.72*pass,.62,1.07-.14*turn)
   this.boulevard.put(this,l,r,offset,count,urban*(.31-.16*inside),-1.17+.31*Math.cos(t*.53)-inside*1.3,-.48,1.81,.52-.43*inside,.81)
   const desk=zone(p,3.238,3.417,3.688,3.823)
   this.pencil.put(this,l,r,offset,count,desk*.471,.49-arch(p,3.251,3.769)*.93,-.43,2.18-1.96*desk,1,.18,1+.044*Math.sin(3*t),pins?.sketch)
   const waves=zone(p,4.305,4.976,5.897,6.224)
   const opening=arch(p,4.492,4.98)
   this.swell.put(this,l,r,offset,count,waves*(.46-.35*crossing),-.87+.44*Math.sin(2.33*t),.22+crossing,1.94-.91*opening,.13+.85*opening-.94*crossing,.41)
   this.foam.put(this,l,r,offset,count,waves*(.32-.27*crossing),1.29+.46*Math.sin(t*.8),-.11+.8*crossing,.8,.81-.77*crossing,.21,drift)
   const arc=apex??wrapField(t-20.5+10,20)-10
   this.blow.put(this,l,r,offset,count,zone(p,5.07,5.26,5.66,5.851)*zone(arc,-.7,-.61,.02,.51)*.82,.65-.46*arc,.01,1.53,.91,.46,1,pins?.whale)
   this.fall.put(this,l,r,offset,count,zone(p,5.14,5.39,5.69,5.89)*zone(arc,.722,.822,1.31,2.25)*.78,.35-.49*arc,-.27,1.24,.41,.39,1,pins?.whale)
   const reef=zone(p,5.756,5.914,6.73,7.23)*(.114+.886*crossing)
   this.bubbles.put(this,l,r,offset,count,reef*.47,.86*Math.sin(1.33*t),.72*Math.cos(1.17*t),.33,.96,.65)
   this.deep.put(this,l,r,offset,count,zone(p,5.823,6.26,7.67,8.63)*(.04+.29*crossing),-1.71+.51*Math.sin(.48*t),-.45,1.2,.39,.83)
   const life=zone(p,7.062,7.83,8.592,9.77)
   this.drift.put(this,l,r,offset,count,life*.22,2.87*Math.sin(.92*t),.72,1.4,.47,.37,1,pins?.swimmer)
   // Fictional scales have a sonic perspective too. Orbit and atmospheric
   // entry are a slowed air motif. Leave the held point in silence.
   const space=zone(p,11.087,11.28,12.21,12.74)+zone(p,13.23,13.59,14.69,15.13)
   this.wisp.put(this,l,r,offset,count,space*.45,2.2*(p-13.42),.52*Math.sin(.7*t),1.29,.59,.82,.92+.19*motion)
   this.corona.put(this,l,r,offset,count,.445*zone(p,12.309,12.646,12.903,13.153),-1.32,.6,.72,.38,.64,.93+.12*motion,pins?.sun)
   this.ice.put(this,l,r,offset,count,.291*zone(p,12.971,13.234,13.492,13.813),.93,.29,1.27,.62,.85,1,pins?.rings)
   const arm=arch(p,3.084,3.262)
   const stitch=zone(p,3.066,3.139,3.201,3.295)
   this.fitting.put(this,l,r,offset,count,stitch*(.21+.54*motion),-.57+.447*arm,-.05+.686*arm,1.177,.971,.283,1,pins?.fabric)
   const forest=zone(p,14.812,15.086,15.568,15.917)
   this.canopy.put(this,l,r,offset,count,forest*.48,.94*Math.sin(.86*t)+.65,.51,1.95,.91,.33)
   this.wood.put(this,l,r,offset,count,forest*.47,-1.41-.52*Math.sin(.53*t),.16,2.62,.72,.62)
   // The water carries on behind us when we turn towards the deer.
   const ground=zone(p,15.076,15.369,15.541,15.692)
   const turnback=arch(p,15.325,15.475)
   const rapids=pins?.rapids?.[2]??(3.9+68*Math.abs(p-15.369))
   const ford=pins?.ford?.[2]??(1.1+63*Math.abs(p-15.571))
   this.falls.put(this,l,r,offset,count,1.61*ground,.22+2.61*turnback,-.42,rapids*.37,.94,.31,1,pins?.rapids)
   this.bend.put(this,l,r,offset,count,1.42*ground,-.34-2.49*arch(p,15.532,15.632),-.58,ford*.61,.87,.21,1,pins?.ford)
   this.rapid.place(this,l,r,offset,count,.164*ground,.22+2.61*turnback,-.42,rapids*.423,.707,pins?.rapids)
   this.stream.place(this,l,r,offset,count,.157*ground,-.34-2.49*arch(p,15.532,15.632),-.58,ford*.594,.972,pins?.ford)
   this.stones.put(this,l,r,offset,count,ground*.172*turnback,-.431-2.18*arch(p,15.538,15.611),-.653)
   const shower=zone(p,14.978,15.193,15.426,15.68)
   const drop=arch(p,15.163,15.528)
   this.needles.put(this,l,r,offset,count,.356*shower,-.83-1.21*drop,.796)
   this.leaves.put(this,l,r,offset,count,.349*shower,1.17+1.178*drop,.435)
   this.ford.put(this,l,r,offset,count,.169*shower*drop,.746-1.263*drop,-.813)
   const boots=zone(p,15.665,15.744,15.846,15.991)*arch(motion,.013,.41)
   this.snow.put(this,l,r,offset,count,boots*.46,-.53,-.82,.67,.88,.16,.76+.34*motion)
   this.heel.put(this,l,r,offset,count,boots*.29,.52,-.98,.74,.62,.14,.77+.31*motion)
   const wind=p>15?arch(p,15.528,15.962)*(1-.67*arch(p,17.74,18)):.33*arch(p,.337,.049)
   const rise=arch(p,16.387,16.676)
   const draw=zone(p,16.302,16.454,16.644,16.826)
   this.pull.put(this,l,r,offset,count,draw*(.16+.61*motion),.441-.231*rise,-.461+.993*rise,.591,.915,.059)
   this.grip.put(this,l,r,offset,count,zone(p,16.626,16.67,16.72,16.813)*.34,.32,.38,.488,.941,.171,1,pins?.reach)
   this.ridge.put(this,l,r,offset,count,wind*(.39+.14*motion+.108*gust),1.37*Math.cos(.941*t)+.38,.38,1.04,.72,.62,drift)
 }
}

`,qe=`// This fragment is appended to Tone.js as an AudioWorklet module.
class AcousticDriver extends AudioWorkletProcessor {
  constructor(){
    super()
    this.model=new Tone(sampleRate)
    this.field=new Field(sampleRate)
    this.state=null
    this.last=0
    this.port.onmessage=({data})=>{
      if(data.samples){this.field.load(data.key,data.samples,true);return}
      this.state=data;this.last=currentTime
    }
  }
  process(inputs,outputs){
    const out=outputs[0]
    if(this.state&&out.length>=2){
      const {p,t,speed,yaw,pitch,zoom,apex,view}=this.state
      const ahead=Math.min(currentTime-this.last,.042)
      this.model.render(out[0],out[1],p+speed*ahead,t+ahead,yaw,speed,0,out[0].length,apex)
      this.field.render(out[0],out[1],p+speed*ahead,t+ahead,yaw,speed,0,out[0].length,pitch,zoom,apex,view)
    }
    return true
  }
}
registerProcessor('within-sound',AcousticDriver)
`,Fe=as+`
`+os;function hs(r){const e=r.sampleRate,t=r.createBuffer(2,Math.round(3.31*e),e);for(let s=0;s<2;s++){const a=je(17822+s),p=t.getChannelData(s);let m=0,n=0;for(let i=Math.round(e*.014);i<p.length;i++){const f=i/e,o=2*a()-1;m+=(o-m)*(.34/(1+f*2.1)),n+=(m-n)*.146,p[i]=((m-.37*n)*.99+o*.071)*Math.exp(-2.19*f)*Math.min(1,f*14)}for(const[i,f]of[[.019,.77],[.031,.54],[.047,.39],[.083,.27],[.117,.2]])p[Math.round((i+.005*a())*e)]+=f}return t}function Ie(r,e){const t=r.createGain(),s=r.createConvolver();s.buffer=hs(r);const a=r.createBiquadFilter();a.type="highpass",a.frequency.value=20,a.Q.value=.62;const p=r.createGain(),m=r.createGain();e.connect(m).connect(a);const n=r.createGain(),i=r.createGain();i.gain.value=0,n.gain.value=.8;const f=r.createDynamicsCompressor();f.threshold.value=-8,f.knee.value=11,f.ratio.value=5,f.attack.value=.005,f.release.value=.29,a.connect(f),a.connect(s).connect(t).connect(f);const o=r.createWaveShaper(),h=new Float32Array(4097);for(let d=0;d<h.length;d++){const M=(d/2048-1)*4,y=Math.abs(M);h[d]=y<=.77?M:Math.sign(M)*(.77+.19*Math.tanh((y-.77)/.19))}o.curve=h;const c=r.createGain();c.gain.value=.25,f.connect(i).connect(c),p.connect(c),c.connect(o).connect(n).connect(r.destination);const b=r.createGain();b.connect(c);const l=$e(r,a,b,f),u=r.createGain();u.connect(a);const w=new Je(r,u);return{level:n,wet:t,gate:i,voice:p,ambience:m,details:b,moments:w,room:l,events:u}}async function Xe(r,e,t){const s=[...ss],a=async()=>{for(;s.length;){const p=s.shift();try{const m=await Ve(r,e("field/"+p+".mp3"));t(p,m.getChannelData(0).slice())}catch(m){console.warn("Environment sound unavailable",p,m)}}};await Promise.all([a(),a()])}class bs{ctx;pipe;media;driver;state={p:0,t:0,yaw:0,speed:0};pending;dispatched=0;fallback=!1;foley=new ts;narrator=new He;asset;voiceFile="";tapes=new Set;enabled=!0;volume=.78;get active(){return!!this.pipe&&this.ctx?.state==="running"}get waitingForGesture(){return this.enabled&&!!this.pending&&this.ctx?.state==="suspended"&&!document.hidden}get graph(){return this.enabled?this.active?this.fallback?"Audio buffer":"AudioWorklet":"Awaiting input":"Muted"}open(){return new AudioContext({latencyHint:"interactive",sampleRate:48e3})}prime(){if(!(!this.enabled||this.ctx||!("AudioContext"in window)))try{const e=this.ctx=this.open();this.narrator.preload(e,this.voiceFile),e.state==="running"&&e.suspend().catch(()=>{})}catch{}}async enable(e=!1){if(!this.enabled&&!e||!("AudioContext"in window))return;const t=!this.pending,s=this.ctx??=this.open();this.pending??=this.build(s),(t||s.state==="suspended"&&navigator.userActivation?.hasBeenActive!==!1)&&s.resume().catch(()=>{}),await this.pending}async build(e){let t,s;try{const p=location.protocol==="file:",m=p?"data:text/javascript;charset=utf-8,"+encodeURIComponent(Fe+`
`+qe):URL.createObjectURL(new Blob([Fe,`
`,qe],{type:"text/javascript"}));try{await e.audioWorklet.addModule(m)}finally{p||URL.revokeObjectURL(m)}const n=this.driver=new AudioWorkletNode(e,"within-sound",{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2]});n.port.postMessage(this.state),t=n}catch{this.fallback=!0;const p=new De(e.sampleRate);s=new Se(e.sampleRate);const m=e.createScriptProcessor(2048,0,2);m.onaudioprocess=n=>{const{p:i,yaw:f,t:o,speed:h,pitch:c,zoom:b,apex:l,view:u}=this.state,w=n.outputBuffer.getChannelData(0),d=n.outputBuffer.getChannelData(1);for(let M=0;M<w.length;M+=128){const y=M/e.sampleRate;p.render(w,d,i+y*h,o+y,f,h,M,128,l),s.render(w,d,i+y*h,o+y,f,h,M,128,c,b,l,u)}},t=m}const a=this.pipe=Ie(e,t);this.asset&&Xe(e,this.asset,(p,m)=>{if(this.foley.keep(e,p,m),!a.moments.load(p,m))if(this.driver){const n=Le(m,e.sampleRate,p);this.driver.port.postMessage({key:p,samples:n},[n.buffer])}else s?.load(p,m);this.tapes.add(p)}).catch(p=>console.warn("Environment audio unavailable",p)),a.moments.warm(),this.narrator.connect(this.pipe),this.narrator.preload(e,this.voiceFile),this.media=e.createMediaStreamDestination(),this.pipe.level.connect(this.media),this.pipe.level.gain.value=this.enabled?this.volume:0,this.pipe.room.close.value=ne(this.state.p),this.pipe.room.distant.value=ie(this.state.p),this.pipe.wet.gain.value=ae(this.state.p),this.pipe.gate.gain.value=Zt(this.state.p)}respond(e,t,s,a){if(!this.enabled)return;const p=()=>{this.ctx&&this.pipe&&this.enabled&&Ke(this.ctx,this.pipe.details,e,t,s,a,this.foley)};this.pipe?p():this.pending?.then(p).catch(()=>{})}recordTrack(){return this.media?.stream.getAudioTracks()[0]?.clone()}apply(e,t=this.volume){this.enabled=e,this.volume=ut(t),this.ctx&&this.pipe&&this.pipe.level.gain.setTargetAtTime(e?this.volume:0,this.ctx.currentTime,.044)}tick(e,t,s,a,p=!0,m=!1,n=0,i=1,f,o,h){if(this.state={p:e,t,yaw:s,pitch:n,zoom:i,apex:f,view:h,speed:ut(a,-2,2)},this.narrator.tick(e,p,m,this.enabled&&this.volume>0,o),!this.ctx||!this.pipe)return;const c=this.ctx.currentTime;c-this.dispatched<.012||(this.dispatched=c,this.driver?.port.postMessage(this.state),this.pipe.moments.move(e,c,s,n,h,m||!this.enabled||this.volume===0),this.pipe.room.close.setTargetAtTime(ne(e),c,.07),this.pipe.room.distant.setTargetAtTime(ie(e),c,.173),this.pipe.wet.gain.setTargetAtTime(ae(e),c,.18),this.pipe.gate.gain.setTargetAtTime(Zt(e),c,.034))}muteWhileHidden(e=!1){this.ctx&&(document.hidden||e?this.ctx.suspend().catch(()=>{}):this.enabled&&this.pending&&this.ctx.resume().catch(()=>{}))}dispose(){this.ctx?.close()}}async function ws(r,e,t=.83,s=48e3,a,p){const m=Math.round(s*e),n=new OfflineAudioContext(2,m,s),i=n.createBuffer(2,m,s),f=i.getChannelData(0),o=i.getChannelData(1),h=n.createBufferSource();h.buffer=i;const c=Ie(n,h),b=new De(s),l=new Se(s);p&&await Xe(n,p,(k,x)=>{c.moments.load(k,x)||l.load(k,x)}),c.level.gain.value=t;const u=new Float32Array(Math.max(2,Math.ceil(e*120))),w=new Float32Array(u.length),d=new Float32Array(u.length),M=new Float32Array(u.length),y=k=>{const x=k*(r.length-1),A=Math.floor(x),j=r[A],D=r[Math.min(r.length-1,A+1)],P=(D.p-j.p)*(r.length-1)/e;return{p:j.p+(D.p-j.p)*(x-A),t:j.sim+(D.sim-j.sim)*(x-A),speed:P}};for(let k=0;k<m;k+=128){const{p:x,t:A,speed:j}=y(k/m),D=Math.min(m-k,128);b.render(f,o,x,A,0,j,k,D),l.render(f,o,x,A,0,j,k,D)}for(let k=0;k<u.length;k++){const x=k/(u.length-1),{p:A}=y(x);u[k]=ae(A),d[k]=ne(A),M[k]=ie(A),k%4===0&&c.moments.move(A,x*e),w[k]=Zt(A)*ut(Math.min(x,1-x)*e*20)}c.room.close.setValueCurveAtTime(d,0,e),c.room.distant.setValueCurveAtTime(M,0,e),c.wet.gain.setValueCurveAtTime(u,0,e),c.gate.gain.setValueCurveAtTime(w,0,e),a&&Qe(n,await Ve(n,a),c,r,e),h.start(0);const v=await n.startRendering(),z=v.getChannelData(0),B=v.getChannelData(1),T=new Int16Array(m*2);for(let k=0;k<m;k++)T[2*k]=Math.round(ut(z[k],-1,1)*32767),T[2*k+1]=Math.round(ut(B[k],-1,1)*32767);return new Uint8Array(T.buffer)}export{bs as Soundscape,ws as mix};
