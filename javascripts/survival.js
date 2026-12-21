(() => {
  function guides(){
    document.querySelectorAll('[data-kit]:not([data-ready])').forEach(box=>{
      box.dataset.ready='1';
      const key='sz-survival-1-'+box.dataset.kit, inputs=[...box.querySelectorAll('input')];
      try {const saved=JSON.parse(localStorage.getItem(key)||'[]'); inputs.forEach((c,i)=>c.checked=!!saved[i]);} catch {}
      function draw(){
        const n=inputs.filter(c=>c.checked).length;
        box.querySelector('output').textContent=n+' / '+inputs.length+(n===inputs.length?' ✓':'');
        box.querySelector('progress').value=n;
        try{localStorage.setItem(key,JSON.stringify(inputs.map(c=>c.checked)))}catch{}
      }
      box.onchange=draw;
      box.querySelector('button').onclick=()=>{inputs.forEach(c=>c.checked=false);draw()};
      draw();
    });
    const b=document.querySelector('[data-evac]');
    if(b)b.onclick=async()=>{try{await navigator.clipboard.writeText('/spawn');b.textContent='Copied /spawn'}catch{b.textContent='Type /spawn in chat'}};
    show();
  }
  const local=['127.0.0.1','localhost'].includes(location.hostname);
  const url=local?'http://127.0.0.1:8796/survivors':'https://gear.sinisterzombies.com/survivors';
  const enabled=local||location.origin==='https://wiki.sinisterzombies.com';
  let count=null,expiry=0,busy=false;
  function show(){
    const foot=document.querySelector('.md-footer-meta__inner');
    if(!foot)return;
    let badge=foot.querySelector('.sz-present');
    if(count===null||Date.now()>expiry){badge?.remove();return}
    if(!badge){badge=document.createElement('span');badge.className='sz-present';foot.append(badge)}
    badge.title='Browsers with a visible wiki tab in the last 90 seconds';
    badge.textContent=count+(count===1?' survivor is studying':' survivors are studying')+' the apocalypse';
  }
  async function pulse(){
    show();
    if(!enabled||document.hidden||busy)return;
    busy=true;
    try{
      const key='sz-reader',now=Date.now();
      let session=JSON.parse(localStorage.getItem(key)||'null');
      if(!session||now-session.last>90000)session={id:crypto.randomUUID()};
      session.last=now;
      localStorage.setItem(key,JSON.stringify(session));
      const r=await fetch(url,{method:'POST',body:session.id,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(6000)});
      if(!r.ok)throw Error();
      const data=await r.json();
      if(!Number.isSafeInteger(data.active)||data.active<1)throw Error();
      count=data.active;expiry=Date.now()+45000;
    }catch{count=null}finally{busy=false;show()}
  }
  window.document$?.subscribe(guides);guides();
  document.addEventListener('visibilitychange',pulse);
  setInterval(pulse,30000);pulse();
})();
