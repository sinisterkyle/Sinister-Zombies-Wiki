(() => {
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
  function rotate(p,i,j,r) {
    const c=Math.cos(r),s=Math.sin(r),a=p[i],b=p[j];
    p[i]=a*c-b*s; p[j]=a*s+b*c;
  }
  function geometry(g) {
    const bones=new Map(g.bones.map(b=>[b.name,b])), faces=[];
    const min=[Infinity,Infinity,Infinity],max=min.map(x=>-x);
    const sides={north:[0,1,2],south:[5,4,7],east:[1,5,3],west:[4,0,6],up:[4,5,0],down:[2,3,6]};
    for(const bone of bones.values()){
      const path=[];
      for(let b=bone;b&&!path.includes(b);b=bones.get(b.parent))path.push(b);
      if(path.some(b=>/^(left|right)hand(_pos)?$|^mag_extended|^attachment_adapter|^bullet$|^shell$|^muzzle_flash/i.test(b.name)))continue;
      for(const box of bone.cubes||[]){
        const points=Array.from({length:8},(_,mask)=>{
          const p=box.origin.map((x,i)=>{
            const high=!!(mask&(1<<i))!==(i===1);
            return x+(high?box.size[i]:0)+(high?1:-1)*(box.inflate||0);
          });
          for(const part of [box,...path]){
            if(!part.rotation)continue;
            const pivot=part.pivot||[0,0,0], [x,y,z]=part.rotation.map(r=>-r*Math.PI/180);
            for(let i=0;i<3;i++) p[i]-=pivot[i];
            rotate(p,1,2,x);rotate(p,2,0,-y);rotate(p,0,1,z);
            for(let i=0;i<3;i++) p[i]+=pivot[i];
          }
          for(let i=0;i<3;i++){min[i]=Math.min(min[i],p[i]);max[i]=Math.max(max[i],p[i]);}
          return p;
        });
        for(const [side,[a,b,c]] of Object.entries(sides)){
          const uv=box.uv[side]; if(!uv||!uv.uv_size[0]||!uv.uv_size[1])continue;
          const u=sub(points[b],points[a]),v=sub(points[c],points[a]),n=cross(u,v);
          const length=Math.hypot(...n); if(!length)continue;
          faces.push({p:points[a],u,v,n:n.map(x=>x/length),uv:uv.uv,size:uv.uv_size,glow:bone.name.includes('illuminated')});
        }
      }
    }
    const center=max.map((v,i)=>(v+min[i])/2);
    for(const f of faces)f.p=sub(f.p,center);
    return {faces,extent:sub(max,min),diameter:Math.hypot(...sub(max,min))};
  }

  // Map both UV axes along each edge of a triangular Blockbench face.
  function meshGeometry(g){
    const faces=[];
    for(const [p,q,r] of g.triangles){
      const u=sub(q,p),v=sub(r,p),n=cross(u,v),length=Math.hypot(...n);
      if(!length)continue;
      faces.push({p,u,v,n:n.map(x=>x/length),uv:p.slice(3),
        size:[u[3],v[4]],other:[v[3],u[4]]});
    }
    return {faces,extent:g.extent,diameter:Math.hypot(...g.extent)};
  }

  // Orthographic textured quads with a depth buffer, including on browsers without WebGL.
  function renderer(canvas,g,image) {
    const {faces,extent,diameter}=g.triangles?meshGeometry(g):geometry(g);
    const atlas=document.createElement('canvas'),tex=atlas.getContext('2d');
    const tw=atlas.width=image.naturalWidth,th=atlas.height=image.naturalHeight;
    tex.drawImage(image,0,0);
    const pixels=tex.getImageData(0,0,tw,th).data;
    const sx=tw/g.description.texture_width, sy=th/g.description.texture_height;
    const ctx=canvas.getContext('2d');
    let buffer,depth;
    return function draw([right,up,front]){
      const w=Math.min(1280,Math.round(canvas.clientWidth*devicePixelRatio));
      const h=Math.round(w*canvas.clientHeight/canvas.clientWidth);
      if(!w||!h)return;
      if(!buffer||canvas.width!==w||canvas.height!==h){
        canvas.width=w;canvas.height=h;
        buffer=ctx.createImageData(w,h);depth=new Float32Array(w*h);
      }
      const out=buffer.data;out.fill(0);depth.fill(-Infinity);
      const scale=.89*Math.min(w/diameter,h/dot(up.map(Math.abs),extent));
      for(const {p,u,v,n,uv,size,glow,other} of faces){
        const ax=dot(u,right)*scale,ay=-dot(u,up)*scale,bx=dot(v,right)*scale,by=-dot(v,up)*scale;
        const det=ax*by-ay*bx;if(Math.abs(det)<.03)continue;
        const x=w/2+dot(p,right)*scale,y=h/2-dot(p,up)*scale;
        const left=Math.max(0,Math.floor(x+Math.min(0,ax)+Math.min(0,bx)));
        const end=Math.min(w,Math.ceil(x+Math.max(0,ax)+Math.max(0,bx)));
        const top=Math.max(0,Math.floor(y+Math.min(0,ay)+Math.min(0,by)));
        const bottom=Math.min(h,Math.ceil(y+Math.max(0,ay)+Math.max(0,by)));
        const z=dot(p,front),az=dot(u,front),bz=dot(v,front);
        const light=glow?1.35:.92+.33*Math.abs(dot(n,front))-.23*dot(n,up)+.08*dot(n,right);
        for(let j=top;j<bottom;j++)for(let i=left;i<end;i++){
          const dx=i+.5-x,dy=j+.5-y;
          const a=(dx*by-dy*bx)/det,b=(dy*ax-dx*ay)/det;
          if(a<0||b<0||(other ? a+b>1 : a>=1||b>=1))continue;
          const k=j*w+i,d=z+a*az+b*bz;if(depth[k]>d)continue;
          const tx=Math.floor((uv[0]+size[0]*a+(other?other[0]*b:0))*sx),ty=Math.floor((uv[1]+size[1]*b+(other?other[1]*a:0))*sy);
          const t=4*(ty*tw+tx);if(!pixels[t+3])continue;
          depth[k]=d;
          for(let c=0;c<3;c++)out[k*4+c]=pixels[t+c]*light;
          out[k*4+3]=255;
        }
      }
      ctx.putImageData(buffer,0,0);
    };
  }

  const base=new URL('../assets/guns3d/',document.currentScript.src);
  function open(icon){
    const aircraft=!!icon.closest('.aircraft-card');
    const modelBase=aircraft?new URL('../aircraft3d/',base):base;
    const id=icon.src.split('/').pop().split('.')[0];
    const trigger=icon.closest('.gun-img');
    const same=trigger.getAttribute('aria-expanded')==='true';
    document.querySelector('.gun-view')?.close();
    if(same)return;
    trigger.setAttribute('aria-expanded','true');
    const modal=document.createElement('section');
    modal.className='gun-view';modal.setAttribute('aria-labelledby','gun-title');
    modal.innerHTML='<header><div><small>ARMORY // 3D PREVIEW</small><h2 id="gun-title"></h2></div><button aria-label="Close preview">×</button></header><canvas tabindex="0" aria-label="Drag to rotate in any direction or use arrow keys"></canvas><p role="status">Loading model…</p><footer><span>Drag to rotate</span><button class="spin"></button><button class="reset">↺ Reset position</button></footer>';
    if(aircraft)modal.querySelector('small').textContent='HANGAR // 3D PREVIEW';
    modal.querySelector('h2').textContent=icon.alt;
    (trigger.closest('.gun-top')||trigger.parentElement).after(modal);
    modal.scrollIntoView({block:'nearest'});
    const canvas=modal.querySelector('canvas'),spin=modal.querySelector('.spin'),status=modal.querySelector('p');
    let basis,auto,draw,frame,last=0,drag;
    function playback(on){auto=on;spin.textContent=on?'Pause rotation':'Auto rotate';last=0;}
    function turn(dx,dy){
      for(let i=0;i<3;i++){
        const p=basis.map(row=>row[i]);
        rotate(p,0,2,dx);rotate(p,1,2,dy);
        for(let j=0;j<3;j++)basis[j][i]=p[j];
      }
      draw?.(basis);
    }
    function reset(){
      basis=[[0,0,1],[0,1,0],[-1,0,0]];
      turn(aircraft ? -.72 : -.31,aircraft ? .33 : .18);
    }
    function animate(now){
      if(auto&&canvas.offsetWidth&&!drag&&!document.hidden&&now-last>=33){
        turn(Math.min(65,now-last)*.00025,0);last=now;
      }
      if(modal.isConnected)frame=requestAnimationFrame(animate);else modal.close();
    }
    reset();playback(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.classList.contains('breach-effects-off'));
    spin.onclick=()=>playback(!auto);
    modal.querySelector('.reset').onclick=()=>{playback(false);reset();};
    canvas.onpointerdown=e=>{
      if(!e.isPrimary)return;
      playback(false);canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY];
    };
    canvas.onpointermove=e=>{
      if(!drag||!canvas.hasPointerCapture(e.pointerId))return;
      turn((drag[0]-e.clientX)*.011,(e.clientY-drag[1])*.011);
      drag=[e.clientX,e.clientY];
    };
    canvas.onlostpointercapture=()=>drag=null;
    canvas.onkeydown=e=>{
      const delta={ArrowUp:[0,-.18],ArrowDown:[0,.18],ArrowLeft:[.18,0],ArrowRight:[-.18,0]}[e.key];
      if(delta){e.preventDefault();playback(false);turn(...delta);}
    };
    const observer=new ResizeObserver(()=>draw?.(basis));
    modal.onclick=e=>{if(e.target===modal||e.target.closest('header button'))modal.close();};
    modal.close=()=>{trigger.setAttribute("aria-expanded","false");observer.disconnect();cancelAnimationFrame(frame);modal.remove();};
    modal.onkeydown=e=>{if(e.key==='Escape'){modal.close();trigger.focus();}};
    canvas.focus({preventScroll:true});
    const image=new Image();image.src=new URL(id+'.png',modelBase);
    Promise.all([fetch(new URL(id+'.json',modelBase)).then(r=>r.json()),image.decode()]).then(([g])=>{
      if(!modal.isConnected)return;
      draw=renderer(canvas,g,image);draw(basis);observer.observe(canvas);
      status.hidden=true;frame=requestAnimationFrame(animate);
    }).catch(()=>{status.textContent='Model unavailable. Close and try again.';});
  }
  function init(){
    document.querySelectorAll('.gun-card .gun-img:not([data-preview])').forEach(box=>{
      const icon=box.querySelector('img.gun-icon');if(!icon)return;
      box.setAttribute('aria-expanded','false');box.dataset.preview='';box.tabIndex=0;box.role='button';
      box.title='View '+icon.alt+' in 3D';box.setAttribute('aria-label',box.title);
      box.onclick=()=>open(icon);
      box.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(icon);}};
    });
  }
  window.document$?.subscribe(init);init();
})();

