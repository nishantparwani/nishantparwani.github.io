// A closed trefoil swept with a fluted glass profile. The renderer is entirely
// CPU based. A small depth buffer keeps the crossings correct at any yaw.
(()=>{
const {sin,cos,PI,abs,min,max,sqrt,exp}=Math,tau=PI*2;
const sub=(a,b)=>a.map((v,i)=>v-b[i]),unit=a=>{const s=Math.hypot(...a);return a.map(v=>v/s)};
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const at=t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.11*sin(t*3)];
function point(t,u){
 const a=at(t),forward=unit(sub(at(t+.001),at(t-.001)));
 const axis=unit(cross(forward,[0,0,1])),side=cross(forward,axis);
 const r=.745+.062*cos(3*u+t*4)+.012*cos(7*u+t*6);
 return a.map((v,i)=>v+r*(axis[i]*cos(u)+side[i]*sin(u)));
}
let mesh,env;
function build(){
 mesh=[];const rows=144,cols=32,span=4;
 const grid=Array.from({length:rows},(_,i)=>Array.from({length:cols},(_,j)=>{
  const t=tau*i/rows,u=tau*j/cols,p=point(t,u),n=unit(cross(sub(point(t,u+.001),point(t,u-.001)),sub(point(t+.001,u),point(t-.001,u))));
  return [...p,...n,i/rows,j/cols];
 }));
 for(let i=0;i<rows;i+=span)for(let j=0;j<cols;j+=span){
  for(let side=0;side<2;side++){
   const off=(1+side)*span/3,center=point(tau*(i+off)/rows,tau*(j+off)/cols);
   const v=[],idx=[],lookup=new Map();
   function add(a,b){
    const g=grid[(i+a)%rows][(j+b)%cols];
    if(!lookup.has(g)){lookup.set(g,v.length);v.push(g)}
    idx.push(lookup.get(g));
   }
   for(let a=0;a<span;a++)for(let b=0;b<span;b++){
    if((a+b>=span?1:0)===side){add(a,b);add(a,b+1);add(a+1,b)}
    if((a+b+1>=span?1:0)===side){add(a+1,b);add(a,b+1);add(a+1,b+1)}
   }
   const uv=v.map(g=>[g[6]+(i&&g[6]===0?1:0),g[7]+(j&&g[7]===0?1:0)]);
   mesh.push({v,idx,uv,center,seed:.5+.5*sin(i*117+j*33+side*87)});
  }
 }
 // Refract the name across the curved surface in normal space. Each shard
 // samples a different part of this lettering as its normal turns.
 const plate=document.createElement('canvas');
 plate.width=768;plate.height=180;
 const type=plate.getContext('2d');
 type.font='100px "Times New Roman"';type.textAlign='center';
 type.fillText('Nishant Parwani',384,120);
 const name=type.getImageData(0,0,768,180).data;
 // Precompute the reflected studio lights, rim highlights and absorption.
 env=new Uint32Array(512*512);
 const band=(x,w)=>exp(-abs(x)/w);
 for(let j=0;j<512;j++)for(let i=0;i<512;i++){
  const a=i/255.5-1,b=j/255.5-1,c=sqrt(max(0,1-a*a-b*b));
  const x=2*c*a,y=2*c*b,z=2*c*c-1,f=1-c,t=y+.22*x-.24*z;
  const gloss=band(t-.48,.052)*.88+band(t-.6,.015)*.6+band(t+.6,.035)*.72+
    band(x-.34*y+.71,.12)*.85+band(x+.34*z-.81,.032)*.82+max(0,y-.66)*2.5;
  const deep=(.5+.5*sin(4*(x-y*.6+z*.3)))**2;
  const warm=deep*.86+max(0,y+.34)*.67+f*f+band(.26*x+.88*y+.17*z-.08,.16)*.68;
  const glint=gloss**4*.8+f**6+.9*max(0,(x*-.5+y*.7+z*.4)/.949)**28+.57*max(0,(x*.4+y*.2+z*.77)/.89)**12;
  const sx=Math.floor(384+355*x),sy=Math.floor(86-265*y+55*x+35*z);
  const reflection=sy<0||sy>=180?0:name[(sy*768+sx)*4+3]*.16;
  const blue=min(255,51+255*warm+201*gloss+460*glint+reflection);
  const green=min(255,12+56*warm+97*gloss+260*glint+reflection);
  const red=min(255,2+14*warm+54*gloss+245*glint+28*band(z-.21*x+.4,.12)+reflection);
  env[j*512+i]=(255<<24)|(blue<<16)|(green<<8)|red;
 }
}
const projected=new Float32Array(96),coordinates=new Float32Array(96);
window.glassRenderer=function(canvas,size){
 if(!mesh)build();
 const ctx=canvas.getContext('2d'),n=size;
 canvas.width=canvas.height=n;
 const img=ctx.createImageData(n,n),pix=new Uint32Array(img.data.buffer),depth=new Float32Array(n*n);
 const colors=new Uint32Array(256),blueprint=new Uint32Array(256);
 for(let i=0;i<256;i++){
  const f=i/255;
  colors[i]=0xff000000|((132+120*min(1,f*2.35))<<16)|((34+214*f)<<8)|(5+239*f);
  blueprint[i]=0xff000000|((39+216*Math.pow(f,.68))<<16)|((12+201*Math.pow(f,1.35))<<8)|(4+155*f*f);
 }
 let style=0,dark=false;
 // Barycentric interpolation of depth and reflection coordinates. Unwrapped
 // tube coordinates keep ink strokes registered to the rotating surface.
 function triangle(i,j,k,light){
  const v=projected,x=v[i],y=v[i+1],x1=v[j],y1=v[j+1],x2=v[k],y2=v[k+1];
  const ax=x1-x,ay=y1-y,bx=x2-x,by=y2-y,det=ax*by-bx*ay;
  if(abs(det)<.01)return;
  const x0=max(0,Math.ceil(min(x,x1,x2))),end=min(n-1,max(x,x1,x2));
  const y0=max(0,Math.ceil(min(y,y1,y2))),bottom=min(n-1,max(y,y1,y2));
  const du=by/det,dv=-ay/det;
  const z=v[i+2],az=v[j+2]-z,bz=v[k+2]-z,U=v[i+3],V=v[i+4],au=v[j+3]-U,bu=v[k+3]-U,av=v[j+4]-V,bv=v[k+4]-V;
  const T=coordinates[i],P=coordinates[i+1],at=coordinates[j]-T,bt=coordinates[k]-T,ap=coordinates[j+1]-P,bp=coordinates[k+1]-P;
  const tw=min(.5,.55*(abs(at*du+bt*dv)+abs((-at*bx+bt*ax)/det)));
  const pw=min(.5,.63*(abs(ap*du+bp*dv)+abs((-ap*bx+bp*ax)/det)));
  for(let r=y0;r<=bottom;r++){
   let u=((x0-x)*by-(r-y)*bx)/det,w=((r-y)*ax-(x0-x)*ay)/det,l=r*n+x0;
   for(let q=x0;q<=end;q++,l++,u+=du,w+=dv){
    if(u<-.00001||w<-.00001||u+w>1.00001)continue;
    const d=z+az*u+bz*w;
    if(d<=depth[l])continue;
    depth[l]=d;
    if(style!==1){
     const t=T+at*u+bt*w,p=P+ap*u+bp*w;
     const dt=abs(t-Math.round(t)),dp=abs(p-Math.round(p));
     const facing=(V+av*u+bv*w-255)*.0024-(U+au*u+bu*w-255)*.00115;
     const intensity=min(1,max(.02,.53+facing+d*.136));
     if(style===2){
      const gap=(.166+intensity*.202);
      pix[l]=dt*dt+dp*dp<gap*gap?(dark?blueprint[Math.floor(126+129*intensity)]:colors[Math.floor(intensity*100)]):0;
     }else{
      const longitudinal=min(1,max(0,(dp-.142+intensity*.118)/max(.01,pw)+.33));
      const transverse=min(1,max(0,(dt-.212+intensity*.133)/max(.01,tw)+.35));
      const ink=longitudinal*transverse;
      if(dark){
       const lit=.045+.26*intensity+(1-ink)*(.2+.49*intensity);
       pix[l]=blueprint[Math.floor(lit*255)];
      }else{
       pix[l]=colors[Math.floor((.02+.98*ink)*(.11+.89*intensity)*254)];
      }
     }
     continue;
    }
    const tint=env[((V+av*u+bv*w)|0)*512+((U+au*u+bu*w)|0)];
    pix[l]=light===1?tint:0xff000000|(((tint&255)*light)|0)|((((tint>>8&255)*light)|0)<<8)|((((tint>>16&255)*light)|0)<<16);
   }
  }
 }
 return function render(pitch,yaw,roll,pointer,mode=0){
  style=mode;
  dark=document.documentElement.dataset.theme==='dark';
  const a=cos(pitch),b=sin(pitch),c=cos(yaw),d=sin(yaw),e=cos(roll),f=sin(roll);
  const xx=e*c,xy=-e*d*b-f*a,xz=-e*d*a+f*b,yx=f*c,yy=-f*d*b+e*a,yz=-f*d*a-e*b,zx=d,zy=c*b,zz=c*a;
  depth.fill(-20);pix.fill(0);
  for(const group of mesh){
   const {v,idx,center,seed,uv}=group;
   const X=center[0],Y=center[1],Z=center[2];
   const x=xx*X+xy*Y+xz*Z,y=yx*X+yy*Y+yz*Z,z=zx*X+zy*Y+zz*Z;
   let dx=0,dy=0,h=0;
   if(pointer){
    dx=x*12/(12-z)-pointer.x;dy=y*12/(12-z)-pointer.y;
    const len=sqrt(dx*dx+dy*dy)+.01;
    const u=min(1,max(0,1-len/(2.45+pointer.speed)));
    h=(u*u*(3-2*u)*pointer.force+pointer.hit*max(.18,1-len/5))*(.4+seed*.82);
    dx=dx/len*h*1.35;dy=dy/len*h*1.35;
   }
   const turn=4*h,ct=cos(turn),st=sin(turn),shrink=1-min(.63,h*.52);
   for(let i=0;i<v.length;i++){
    const g=v[i],p=g[0],q=g[1],r=g[2],m=g[3],o=g[4],s=g[5];
    const A=xx*p+xy*q+xz*r-x,B=yx*p+yy*q+yz*r-y;
    const px=x+dx+shrink*(A*ct-B*st),py=y+dy+shrink*(B*ct+A*st),pz=zx*p+zy*q+zz*r+h*.85;
    const scale=n*1.29/(12-pz),at=i*5;
    const nx=xx*m+xy*o+xz*s,ny=yx*m+yy*o+yz*s,nz=zx*m+zy*o+zz*s;
    const sign=nz-(nx*px+ny*py)/(12-pz)>0?1:-1;
    projected[at]=n*.535+px*scale;projected[at+1]=n*.487-py*scale;projected[at+2]=pz;
    projected[at+3]=255.5+254*sign*(nx*ct-ny*st);
    projected[at+4]=255.5+254*sign*(ny*ct+nx*st);
    coordinates[at]=uv[i][0]*(style===2?230:165);
    coordinates[at+1]=uv[i][1]*(style===2?66:43)+uv[i][0]*3;
   }
   const light=min(1,.87+(z+h)*.16);
   for(let i=0;i<idx.length;i+=3)triangle(idx[i]*5,idx[i+1]*5,idx[i+2]*5,light);
  }
  ctx.putImageData(img,0,0);
 };
};
})();
