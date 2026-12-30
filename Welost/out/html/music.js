(() => {
  const titles = ['Song of the Volga Boatmen','Bánk bán · Előjáték','Bánk bán · Csárdás',
    "Workers’ Marseillaise",'Whirlwinds of Danger','Soviet March','The Red Army Is the Strongest','Boldly, Comrades, in Step','A Las Barricadas'];
  const names=['volga.mp3','elojatek.mp3','csardas.mp3','workers.ogg','whirlwinds.mp3','soviet.mp3','red-army.mp3','comrades.mp3','barricadas.opus'];
  const sources=names.map(name=>'music/'+name);
  const order=titles.map((_,i)=>i);
  const key = 'red-hungary.music.1';
  let prefs = {enabled:true,volume:45,skip:[]};
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(key))); } catch {}
  function save(){ try { localStorage.setItem(key,JSON.stringify(prefs)); } catch {} }
  if(Array.isArray(prefs.order)){const saved=[...new Set(prefs.order.filter(i=>order.includes(i)))];order.splice(0,order.length,...saved,...order.filter(i=>!saved.includes(i)));}
  prefs.order=order;
  const music = new Audio();
  const levels=[0.83,1,1,1,0.61,0.51,0.73,0.67,0.45];
  function updateVolume(){music.volume=prefs.volume/100*(levels[current]||1)}
  const dialog = document.createElement('dialog');
  dialog.id='music';
  dialog.setAttribute('aria-labelledby','music-heading');
  dialog.innerHTML = `<h1 id="music-heading">Music</h1>
    <div class="controls"><label><input type="checkbox" id="sound"> Music on</label>
    <button id="next-song">Next</button><input type="range" min="0" max="100" aria-label="Volume"></div>
    <p role="status"></p><ol></ol>
    <footer><button id="music-close">Return</button></footer>`;
  document.body.append(dialog);
  const $ = sel=>dialog.querySelector(sel);
  const sound=$('#sound'),volume=$('input[type=range]');
  sound.checked=prefs.enabled;
  volume.value=prefs.volume;
  let current=-1, waiting=false, ready=false, home=true;
  const failed=new Set();

  const list=$('ol');
  const rows=titles.map((title,i)=>{
    const row=document.createElement('li');
    row.innerHTML=`<button class="grip" aria-label="Move ${title}" title="Drag to reorder or use the arrow keys"></button>
      <button class="song">${title}</button>
      <input type="checkbox" aria-label="Include ${title}">`;
    const [grip,play,include]=row.children;
    include.checked=!prefs.skip.includes(i);
    include.onchange=()=>{
      prefs.skip=rows.flatMap((r,j)=>r.include.checked?[]:[j]);
      save();
      if(current===i&&!include.checked||current<0)advance();
      render();
    };
    play.onclick=()=>{
      if(!sources[i])return;
      include.checked=true;
      prefs.skip=prefs.skip.filter(n=>n!==i);
      sound.checked=prefs.enabled=true;save();start(i);
    };
    function move(to){
      const from=order.indexOf(i);
      if(to===from||to<0||to>=order.length)return;
      order.splice(from,1);
      order.splice(to,0,i);
      list.insertBefore(row,order[to+1]===undefined?null:rows[order[to+1]].row);
      save();
    }
    grip.onkeydown=e=>{
      if(!['ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();
      move(order.indexOf(i)+(e.key==='ArrowUp'?-1:1));grip.focus();
    };
    grip.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      e.preventDefault();
      const origin=row.getBoundingClientRect().top-e.clientY;
      row.classList.add('moving');
      list.setPointerCapture(e.pointerId);
      list.onpointermove=ev=>{
        if(e.pointerId!==ev.pointerId)return;
        const y=ev.clientY;
        const to=order.filter(j=>{
          const r=rows[j].row.getBoundingClientRect();
          return i!==j&&y>r.top+r.height/2;
        }).length;
        move(to);
        row.style.transform='';
        row.style.transform='translateY('+(y+origin-row.getBoundingClientRect().top)+'px)';
      };
      list.onlostpointercapture=()=>{
        list.onpointermove=null;
        row.classList.remove('moving');row.style.transform='';
      };
    };
    return {row,include,play};
  });
  order.forEach(i=>list.append(rows[i].row));
  function render(){
    rows.forEach(({row,include,play},i)=>{
      play.disabled=!sources[i]||failed.has(i);
      include.disabled=play.disabled;
      include.style.visibility=play.disabled?'hidden':'';
      play.title=play.disabled?'Unavailable ('+names[i]+')':'Play '+titles[i];
      row.classList.toggle('playing',current===i&&prefs.enabled);
      row.classList.toggle('skipped',!include.checked);
    });
    $('p').textContent=!prefs.enabled?'Music is off.':current<0?
      (home&&!sources[0]?'The title track is unavailable.':'No tracks selected.'):
      (waiting?'Click to play · ':'Now playing · ')+titles[current];
    $('#next-song').disabled=!prefs.enabled||!sources.some((s,i)=>s&&i!==current&&rows[i].include.checked&&!failed.has(i));
  }
  function start(i){
    music.pause();
    current=i;waiting=false;
    if(i<0){music.removeAttribute('src');music.load();render();return}
    failed.delete(i);
    updateVolume();music.src=sources[i];render();resume();
  }
  function resume(){
    const track=current;
    waiting=false;
    music.play().then(render).catch(err=>{
      if(current!==track||err.name==='AbortError')return;
      if(err.name==='NotAllowedError'){waiting=true;render()}
      else{failed.add(track);advance()}
    });
  }
  function advance(manual=false){
    let found=-1;
    if(prefs.enabled)for(let n=1;n<=titles.length;n++){
      const i=order[(order.indexOf(current)+n)%order.length];
      if(home&&!manual&&i!==0)continue;
      if(sources[i]&&!failed.has(i)&&rows[i].include.checked){found=i;break}
    }
    start(found);
  }
  music.onended=()=>advance();
  music.addEventListener('error',()=>{
    if(current<0||!music.error)return;
    failed.add(current);advance();
  });
  for(const event of ['click','keydown'])document.addEventListener(event,()=>{
    if(waiting&&prefs.enabled&&current>=0)resume()
  },true);
  function sync(){
    const menu=!window.dendryUI?.dendryEngine?.state?.qualities?.started;
    if(menu!==home){
      home=menu;
      if(ready&&(home||current<0))advance();
    }
  }
  new MutationObserver(sync).observe(document.querySelector('#content'),{childList:true,subtree:true});
  sound.onchange=()=>{prefs.enabled=sound.checked;save();advance()};
  volume.oninput=()=>{prefs.volume=+volume.value;updateVolume();save()};
  $('#next-song').onclick=()=>advance(true);
  $('#music-close').onclick=()=>dialog.close();
  window.openMusic=()=>{render();dialog.showModal()};
  document.querySelector('#show-music').onclick=e=>{e.preventDefault();window.openMusic()};
  sync();ready=true;advance();
})();
