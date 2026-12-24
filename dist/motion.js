// A small, scroll-responsive sculpture of records. It depicts no historical object.
const canvas=document.querySelector('#archive-shader');
const host=canvas?.parentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function init(){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl){console.info('Archive sculpture: static fallback (WebGL unavailable).');return;}
 const vert=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
 const frag=`precision mediump float;uniform vec2 res;uniform float progress;
 float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.025;}
 mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
 float scene(vec3 p){p.xz=rot(-.32+progress*.3)*p.xz;float d=10.;for(int i=0;i<3;i++){vec3 q=p;float f=float(i)-1.;q.y-=f*(.16+progress*.40);q.xz=rot(f*.09)*q.xz;d=min(d,box(q,vec3(1.04,.035,.72)));}return d;}
 float grain(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;vec3 ro=vec3(2.9,2.8,4.5);vec3 fw=normalize(-ro);vec3 rt=normalize(cross(fw,vec3(0,1,0)));vec3 up=cross(rt,fw);vec3 rd=normalize(fw*2.3+uv.x*rt+uv.y*up);float t=0.;float d=0.;for(int i=0;i<64;i++){d=scene(ro+rd*t);if(d<.003||t>10.)break;t+=d*.85;}vec3 col=vec3(.125,.149,.133);if(t<10.){vec3 p=ro+rd*t;vec2 e=vec2(.006,0);vec3 n=normalize(vec3(scene(p+e.xyy)-scene(p-e.xyy),scene(p+e.yxy)-scene(p-e.yxy),scene(p+e.yyx)-scene(p-e.yyx)));float light=max(dot(n,normalize(vec3(-2,5,3))),0.);float ao=clamp(scene(p+n*.15)/.15,.25,1.);vec3 paper=mix(vec3(.49,.45,.35),vec3(.88,.83,.70),smoothstep(-.5,.5,p.y));col=paper*(.35+.65*light)*(.65+.35*ao);col+= (grain(gl_FragCoord.xy)-.5)*.065;}col+=(grain(gl_FragCoord.xy)-.5)*.018;gl_FragColor=vec4(col,1.);}`;
 function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
 const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vert));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);const r=gl.getUniformLocation(program,'res'),p=gl.getUniformLocation(program,'progress');let visible=false,pending=false,lost=false;
 function draw(){pending=false;if(!visible||document.hidden||lost||reduced.matches||document.documentElement.classList.contains('quiet'))return;const b=host.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,1.25);const w=Math.round(b.width*dpr),h=Math.round(b.height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}gl.uniform2f(r,w,h);gl.uniform1f(p,Math.max(0,Math.min(1,(innerHeight-b.top)/(innerHeight+b.height))));gl.drawArrays(gl.TRIANGLES,0,6);host.classList.add('shader-ready');}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(draw);}}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule();},{rootMargin:'80px'}).observe(host);
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',schedule);new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['class']});canvas.addEventListener('webglcontextlost',()=>{lost=true;host.classList.remove('shader-ready');});
}
try{if(canvas)init();}catch(error){console.warn('Archive sculpture uses static fallback:',error.message);host?.classList.remove('shader-ready');}
