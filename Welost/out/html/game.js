(function() {
  try {
    const previous = ['Asters','and','Red','Banners'].join(' ');
    const prefix = previous + '_' + ['Plan','B','Mod','Workshop'].join(' ') + '_save';
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(prefix)) continue;
      const next = 'Red Hungary_Kayra_save' + key.slice(prefix.length);
      if (localStorage.getItem(next) === null) localStorage.setItem(next,localStorage.getItem(key));
    }
  } catch (_) {  }
  var game;
  var ui;

  var DateOptions = {hour: 'numeric',
                 minute: 'numeric',
                 second: 'numeric',
                 year: 'numeric',
                 month: 'short',
                 day: 'numeric' };

  function openingMenu(){
    const list=document.querySelector('#content ul.choices');
    if(!list||list.querySelector('.title-action'))return;
    document.querySelectorAll('#content .frontispiece,#content .cover-byline').forEach(el=>el.remove());
    const plate=document.createElement('figure');
    plate.className='frontispiece';
    const photos=[
      ['https://upload.wikimedia.org/wikipedia/commons/9/9a/%C5%90szir%C3%B3zs%C3%A1s_forradalom_1918.jpg','The Aster Revolution, October 1918'],
      ['https://upload.wikimedia.org/wikipedia/commons/a/a5/B%C3%A9la-kun-1-tibor-sz%C3%A1muelly-2-uno-mayo-1919--outlawsdiary02tormuoft.png','Béla Kun and Tibor Szamuely, May Day 1919'],
      ['https://upload.wikimedia.org/wikipedia/commons/b/b4/Nemes-Lamp%C3%A9rth_-_In%21_Recruitment_poster_for_the_Hungarian_Red_Army%2C_1919.jpg','József Nemes-Lampérth, Hungarian Red Army poster, 1919']
    ];
    for(const [src,alt] of photos){
      const img=new Image();
      img.alt=alt;
      img.onerror=()=>{img.remove();plate.classList.add('incomplete')};
      img.src=src;
      plate.append(img);
    }
    list.before(plate);
    const end=list.lastElementChild;
    const author=document.createElement('div');
    author.className='cover-byline';
    author.textContent='by Autumn Chen, modded by Kayra';
    plate.before(author);
    for(const [title,action] of [['Load game',()=>dendryUI.showSaveSlots()],['Library',()=>document.getElementById('library-link').click()],['Music',()=>window.openMusic()],['Options',()=>dendryUI.showOptions()]]){
      const li=document.createElement('li'),b=document.createElement('button');
      b.type='button';b.className='title-action';b.textContent=title;
      b.addEventListener('click',action);
      li.append(b);list.insertBefore(li,end);
    }
  }

  const choiceMotionKey = 'Red Hungary_choice_motion';
  function loadChoiceMotion(ui) {
    try { ui.animate = localStorage.getItem(choiceMotionKey) === 'on'; }
    catch (_) { ui.animate = false; }
  }
  var main = function(dendryUI) {
    ui = dendryUI;
    game = ui.game;
    loadChoiceMotion(ui);
    const engine=ui.dendryEngine;
    const choose=engine.choose.bind(engine);
    engine.choose=function(index){
      const option=engine.choiceCache && engine.choiceCache[index];
      if(option && option.canChoose && option.id==='root.start_menu')return restartGame();
      return choose(index);
    };
    const restore=ui.dendryEngine.setState.bind(ui.dendryEngine);
    ui.dendryEngine.setState=function(state){
      if(!state.qualities.chapter && state.qualities.actions_left>1)state.qualities.actions_left=1;
      Ballot.restore(state);
      return restore(state);
    };

    const display=ui.displayContent.bind(ui);
    ui.displayContent=function(paragraphs,photo){
      const e=ui.dendryEngine;
      if(!photo && e && e.state && paragraphs===e.state.currentContent){
        photo=e.getCurrentScene().faceImage;
      }
      const noBackground=ui.disable_bg;
      if(photo)ui.disable_bg=false;
      try{return display(paragraphs,photo)}
      finally{ui.disable_bg=noBackground}
    };
    const decks=ui.displayDecks.bind(ui);
    ui.displayDecks=function(cards){
      decks(cards);
      if(ui.dendryEngine.state.sceneId==='desk'){
        const desc=$('#content .deck-description').last();
        desc.prev('hr').remove();
        $('#content p').filter(function(){return /^(Actions left this month|Each card uses one action)/.test(this.textContent.trim())}).remove();
      }
    };
    const choices=ui.displayChoices.bind(ui);
    ui.displayChoices=function(opts){
      choices(opts);
      Line.warnings();
      Ballot.showResults(ui.dendryEngine.state,opts);
      Line.peaceView(ui.dendryEngine.state);
      if(ui.dendryEngine.state.sceneId==='root.start_menu') openingMenu();
    };
  };

  var TITLE = "Red Hungary" + '_' + "Kayra";

  window.showStats = function() {
    if (window.dendryUI.dendryEngine.state.sceneId.startsWith('stats')) {
        window.dendryUI.dendryEngine.goToScene('backSpecialScene');
    } else {
        window.dendryUI.dendryEngine.goToScene('stats');
    }
  };
  
  window.showOptions = function() {
      var save_element = document.getElementById('options');
      window.populateOptions();
      save_element.style.display = "block";
      if (!save_element.onclick) {
          save_element.onclick = function(evt) {
              var target = evt.target;
              var save_element = document.getElementById('options');
              if (target == save_element) {
                  window.hideOptions();
              }
          };
      }
  };

  window.hideOptions = function() {
      var save_element = document.getElementById('options');
      save_element.style.display = "none";
  };

  window.disableBg = function() {
      window.dendryUI.disable_bg = true;
      document.body.classList.add('plain-paper');
      window.dendryUI.saveSettings();
  };

  window.enableBg = function() {
      window.dendryUI.disable_bg = false;
      document.body.classList.remove('plain-paper');
      window.dendryUI.setBg(window.dendryUI.dendryEngine.state.bg);
      window.dendryUI.saveSettings();
  };

  window.disableAnimate = function() {
      window.dendryUI.animate = false;
      try { localStorage.removeItem(choiceMotionKey); } catch (_) {}
      window.dendryUI.saveSettings();
  };

  window.enableAnimate = function() {
      window.dendryUI.animate = true;
      try { localStorage.setItem(choiceMotionKey, 'on'); } catch (_) {}
      window.dendryUI.saveSettings();
  };

  window.disableAnimateBg = function() {
      window.dendryUI.animate_bg = false;
      window.dendryUI.saveSettings();
  };

  window.enableAnimateBg = function() {
      window.dendryUI.animate_bg = true;
      window.dendryUI.saveSettings();
  };
  
  window.disableAudio = function() {
      window.dendryUI.toggle_audio(false);
      window.dendryUI.saveSettings();
  };

  window.enableAudio = function() {
      window.dendryUI.toggle_audio(true);
      window.dendryUI.saveSettings();
  };

  window.enableImages = function() {
      window.dendryUI.show_portraits = true;
      window.dendryUI.saveSettings();
  };

  window.disableImages = function() {
      window.dendryUI.show_portraits = false;
      window.dendryUI.saveSettings();
  };


  window.populateOptions = function() {
    var disable_bg = window.dendryUI.disable_bg;
    var animate = window.dendryUI.animate;
    var animate_bg = window.dendryUI.animate_bg;
    if (disable_bg) {
        $('#backgrounds_no')[0].checked = true;
    } else {
        $('#backgrounds_yes')[0].checked = true;
    }
    if (animate) {
        $('#animate_yes')[0].checked = true;
    } else {
        $('#animate_no')[0].checked = true;
    }
    if (animate_bg) {
        $('#animate_bg_yes')[0].checked = true;
    } else {
        $('#animate_bg_no')[0].checked = true;
    }
  };
  
  window.displayText = function(text) {
      return text;
  };

  window.handleSignal = function(signal, event, scene_id) {
  };
  
  window.onNewPage = function() {
    var scene = window.dendryUI.dendryEngine.state.sceneId;
    if (!scene.startsWith('root.') && scene !== 'root' && !window.justLoaded) {
        window.dendryUI.autosave();
    }
    if (window.justLoaded) {
        window.justLoaded = false;
    }
  };

  let earlyTab = 'Main';
  function restartGame(){
    earlyTab='Main';
    if(!document.getElementById('library').hidden)document.getElementById('library-link').click();
    window.justLoaded=true;
    window.dendryUI.dendryEngine.beginGame();
    window.scrollTo(0,0);
  }
  document.addEventListener('click',function(event){
    if(event.target.closest('#new-game')){
      event.preventDefault();
      if(!window.confirm('Return to the main menu? Unsaved progress will be lost. If you need to save, choose Cancel and use Save/Load first.'))return;
      restartGame();
      return;
    }
    const btn=event.target.closest('[data-overview]');
    if (!btn) return;
    earlyTab=btn.dataset.overview;
    window.updateSidebar();
  });
  window.updateSidebar = function() {
      const st=dendryUI.dendryEngine.state;
      document.body.classList.toggle('cover',st.sceneId==='root.start_menu');
      document.getElementById('new-game').hidden=!st.qualities.started||/^root\.(start_menu|credits)$/.test(st.sceneId);
      if(st.sceneId==='autumn' && !st.qualities.danube) Line.start(st.qualities);
      const active=st.qualities.danube===1&&st.qualities.chapter===2&&!/^root|^final/.test(st.sceneId);
      document.getElementById('campaign-style').disabled=!active;
      document.getElementById('dispatch').hidden=!active;
      if(active){Line.refresh();return}
      $('#qualities').empty();
      const q=st.qualities;
      if (!q.started || /^root\.(start_menu|credits)$/.test(st.sceneId)) {earlyTab='Main';return}
      const nav=$('<nav class="overview-tabs" aria-label="Status panels">').appendTo('#qualities');
      const tabs=['Main','Politics'];
      if(!Ballot.merged(q)&&q.repEnd!==1&&(q.pollYear||(!q.repEnd&&(!q.ending||q.ending===1||q.repStage))))tabs.push('Polls');
      if(q.localVote)tabs.push('Councils');
      if(!tabs.includes(earlyTab))earlyTab='Main';
      for(const label of tabs)nav.append($('<button type="button">').attr('data-overview',label).attr('aria-pressed',String(earlyTab===label)).text(label));
      if(Ballot.panel(q,earlyTab,$('#qualities')))return;
      if (earlyTab==='Main') {
        const content=dendryUI.dendryEngine._makeDisplayContent(dendryUI.game.scenes.status.content,true);
        $('#qualities').append(dendryUI.contentToHTML.convert(content));
      } else {
        const box=$('<section class="party-balance"><h1>Internal factions of the MSZDP</h1></section>');
        Caucus.draw(q,box);
        $('#qualities').append(box);
      }
  };

  window.onDisplayContent = function() {
      window.updateSidebar();
  };

  window.justLoaded = true;
  window.dendryModifyUI = main;

  window.onload = function() {
    window.dendryUI.loadSettings();
    loadChoiceMotion(window.dendryUI);
    document.body.classList.toggle('plain-paper',window.dendryUI.disable_bg);
  };

}());

(function(){
/* LIBRARY */ const topics=[["Hungary in October 1918",[["The Monarchy","Hungary and Austria have the same king, army and foreign policy. Each has its own parliament. With the war all but over, few expect the two countries to stay together."],["The vote","Only a small part of the population can vote. The MSZDP can call a general strike in Budapest, yet it has no seats in Parliament."],["The countryside","Much of the best land belongs to a few large landowners. Many of the men who work on the estates own no land at all."],["The nationalities","Millions of people in Hungary speak Romanian, Slovak or German. While the parties debate how much say they should have in local affairs, many have already elected their own national councils."]]],["Parties and political groups",[["MSZDP","<i>Magyarországi Szociáldemokrata Párt</i> (Social Democratic Party of Hungary). Founded in 1890, the party has close ties to the trade unions. In many towns its daily paper, <i>Népszava</i>, arrives long before the party has enough members to open a branch."],["Independence Party","<i>Függetlenségi Párt</i>. Lovászy opposes the MSZDP’s place in the cabinet. His supporters want a stronger army and oppose concessions on the frontier."],["Christian Social People’s Party","<i>Keresztényszociális Néppárt</i>. Haller and the Social Democrats can agree on social insurance. They disagree over who should run the parish schools."],["Party of National Union","<i>Nemzeti Egyesülés Pártja</i>. Bethlen’s supporters are strongest in counties where the great landowners still hold local office. Many want the king back."],["Unity Party","<i>Egységes Párt</i>. Bethlen seeks a joint ticket for the right in the countryside."],["Independent Social Democrats","If the right wing leaves the MSZDP, its union leaders can run on a separate list."],["Party of Independence and 1848","<i>Függetlenségi és 48-as Párt</i>, often called the Károlyi Party. Károlyi broke with the other Independence leaders during the war. Social Democrats generally agree with him on making peace and giving more people the vote."],["Civic Radicals","<i>Országos Polgári Radikális Párt</i>. Many of Jászi’s supporters are teachers and journalists. The Radicals want votes for all adults, land reform and greater freedom for the nationalities."],["KMP","<i>Kommunisták Magyarországi Pártja</i> (Party of Communists in Hungary). Béla Kun and his comrades returned from captivity in Russia as Bolsheviks. Their paper, <i>Vörös Újság</i>, is popular with the unemployed and soldiers home from the front."],["Smallholders","<i>Országos Kisgazda- és Földmíves Párt</i>. István Nagyatádi Szabó speaks for farmers who own or rent small plots. They want to break up the great estates. The question is who gets the land."]]],["Internal factions of the MSZDP",[["Right","Garami and Peidl favor a parliamentary republic. They want to work with the Entente and the liberals. They oppose a merger with the <b>KMP</b>."],["Center","Most powerfull faction. Most of the officials belong to the Center. They want the unions to lead the party and fear a split over the <b>KMP</b>."],["Left","Many factory delegates want the workers’ councils to run the factories. Some would like to join the <b>KMP</b> in a single party."],["Nationalists","Officers and delegates from the border districts may form a group of their own. They want Budapest to govern the territories held by the Red Army."]]],["The party leadership",[["Ernő Garami","A mechanic by trade, Garami edited <i>Népszava</i> for many years. He urged the Social Democrats to join Károlyi’s government and became Minister of Commerce."],["Zsigmond Kunfi","A former schoolteacher and one of the party’s best speakers. In 1919 he became Minister of Education."],["Vilmos Böhm","Böhm worked as an electrical mechanic and organized the metalworkers. In 1919 he became Minister of War and later commanded the Red Army."],["Jakab Weltner","A cabinetmaker who joined the party through the woodworkers’ union. As editor of <i>Népszava</i>, he often crossed swords with the Communists."],["Sándor Garbai","A bricklayer and a leader of the building workers’ union. Garbai chaired the Revolutionary Governing Council."],["Gyula Peidl","A printer and trade union leader. His government lasted six days in August 1919."]]],["Károlyi, Jászi, Kun and Horthy",[["Mihály Károlyi","One of Hungary’s richest landowners and the first president of the republic. In February 1919 he began dividing up his own estate at Kápolna."],["Oszkár Jászi","A sociologist and editor of <i>Huszadik Század</i>. As Minister of Nationalities he met the Romanian National Council at Arad. By then the council wanted to leave Hungary."],["Béla Kun","A journalist from Transylvania. Kun joined the Bolsheviks while a prisoner of war in Russia. In 1919 he became Commissar for Foreign Affairs."],["Miklós Horthy","The last commander of the Austro-Hungarian fleet. Horthy formed the National Army at Szeged in 1919. Many of its officers took part in the White Terror."]]],["The frontiers and the Entente",[["The armistice","The agreement signed at Belgrade in November 1918 set a line for Hungarian troops to withdraw behind. In many towns Hungarian officials stayed on after foreign troops moved in."],["The Vix Note","On March 20, 1919, Lieutenant Colonel Fernand Vix asked Hungary to withdraw further west. The Allies wanted a neutral zone in the east. Hungary would lose several important railway junctions."],["The northern campaign","In the spring of 1919 the Red Army drove the Czechoslovak army out of several northern towns. The Slovak Soviet Republic, proclaimed at Prešov in June, lasted less than a month."],["The Tisza","The main railway east from Budapest crosses the Tisza at Szolnok. Once an army crosses the river here, it has a clear road to the capital."],["Trianon","Hungary signed the peace treaty on June 4, 1920. The Allies rejected the Hungarian delegation’s proposed changes to the frontiers."],["Sopron","In December 1921, Sopron and eight nearby villages voted on the frontier. The district stayed in Hungary. Most of Burgenland went to Austria."],["Transylvania","The old province lay east of the Partium. The lands Hungary ceded to Romania in 1920 also included parts of the Banat and Maramureș."],["The border towns","In the 1910 census most people in Oradea and Satu Mare gave Hungarian as their mother tongue. Romanian was more common in the countryside. Many workshops in Arad used German as well."],["Czechia","In 1918 Bohemia, Moravia and part of Silesia joined Slovakia in the new Czechoslovak state."]]],["Historical chronology, 1918-1923",[["October 31, 1918","The Aster Revolution brings Károlyi to power. Soldiers in Budapest wear asters in place of their army badges."],["November 16, 1918","The Hungarian People’s Republic is proclaimed outside Parliament."],["March 21, 1919","The MSZDP merges with the Communists. The new government proclaims the Hungarian Soviet Republic."],["August 1919","The Council resigns on August 1. Romanian troops enter Budapest on August 4. Two days later a coup brings down Peidl’s government."],["November 1919","Horthy enters Budapest at the head of the National Army."],["1920","The National Assembly elects Horthy regent in March. Hungary signs the Treaty of Trianon on June 4."],["1921","In December, Károly Peyer reaches an agreement with Prime Minister István Bethlen. The MSZDP can work openly again, but agrees to stop organizing railway workers, civil servants and farm laborers."],["1922-1923","Social Democratic deputies enter Parliament in 1922. Prices rise so fast that the unions have to bargain for higher wages again and again."]]]];
 const gallery=[{"0":["https://upload.wikimedia.org/wikipedia/commons/e/e3/Declaration_of_the_Republic_of_Hungary_K%C3%A1rolyi_and_Hock.jpg","Proclamation of the Hungarian republic"],"2":["https://www.marxists.org/subject/art/posters/hungary/take-it.jpg","Hungarian political poster"]},{"0":["https://upload.wikimedia.org/wikipedia/commons/b/b1/Nepszava.jpg","Népszava poster"],"8":["https://www.marxists.org/subject/art/posters/hungary/dont-hesitate.jpg","Hungarian revolutionary poster"]},{"1":["https://www.marxists.org/subject/art/posters/hungary/railway-workers-1.jpg","Hungarian railway workers’ poster"],"2":["https://www.marxists.org/subject/art/posters/hungary/every-factory.jpg","Factory workers’ poster"]},{"0":["https://upload.wikimedia.org/wikipedia/commons/e/e0/Garami_Ern%C5%91_(Vajda_M._P%C3%A1l%2C_1913).jpg"],"1":["https://upload.wikimedia.org/wikipedia/commons/8/83/Kunfi_Zsigmond_(Vajda_M._P%C3%A1l%2C_1913).jpg"],"2":["https://upload.wikimedia.org/wikipedia/commons/c/c6/William-bohm-comisario-hungr%C3%ADa--outlawsdiary00tormuoft.png"],"3":["https://upload.wikimedia.org/wikipedia/commons/4/43/Weltner_Jakab_(Vajda_M._P%C3%A1l%2C_1913).jpg"],"4":["https://upload.wikimedia.org/wikipedia/commons/b/b3/Garbai_S%C3%A1ndor.JPG"],"5":["https://upload.wikimedia.org/wikipedia/commons/e/ef/Gyula_Peidl_(cropped).jpg"]},{"0":["https://upload.wikimedia.org/wikipedia/commons/7/74/K%C3%A1rolyi_Mih%C3%A1ly.jpg"],"1":["https://upload.wikimedia.org/wikipedia/commons/6/67/J%C3%A1szi_Oszk%C3%A1r_f%C5%91mester.jpg"],"2":["https://upload.wikimedia.org/wikipedia/commons/0/0d/Kun_B%C3%A9la_(Jelfy_Gyula%2C_1919).jpg"],"3":["https://upload.wikimedia.org/wikipedia/commons/4/4f/Mikloshorthy.jpg"]},{"0":["https://upload.wikimedia.org/wikipedia/commons/a/a8/Franchet_d'Esperey_-_photo_Henri_Manuel.jpg","General Franchet d’Espèrey"],"2":["https://upload.wikimedia.org/wikipedia/commons/5/5c/Czecho-Slovakia_by_Peace_Terms_in_1920.jpg","Czechoslovakia in 1920"],"3":["https://upload.wikimedia.org/wikipedia/commons/2/29/Development_of_Hungarian_railways_1846-1913.png","Hungarian railways before the war"]},{"0":["https://upload.wikimedia.org/wikipedia/commons/c/c0/Enemy_Activities_-_Miscellaneous_-_The_Hungarian_Revolution._Automobile_loaded_with_revolutionists_dashing_through_streets_of_Budapest_-_NARA_-_31480144_%28cropped%29.jpg","Revolutionaries in Budapest"],"2":["https://upload.wikimedia.org/wikipedia/commons/9/93/A_Tan%C3%A1csk%C3%B6zt%C3%A1rsas%C3%A1g_kiki%C3%A1lt%C3%A1sa_-_1919._m%C3%A1rcius_21%2C_Kossuth_t%C3%A9r.jpg","Proclamation of the Hungarian Soviet Republic"],"3":["https://upload.wikimedia.org/wikipedia/commons/3/34/Peidl_Cabinet.jpg","The Peidl cabinet"],"4":["https://upload.wikimedia.org/wikipedia/commons/a/a9/Horthy_bevonul%C3%A1sa_Budapestre.jpg","Horthy entering Budapest"]}];
/* END_LIBRARY */
 function entry(index,i,label,text){
   const item=gallery[index][i],name=item&&(item[1]||label);
   const visual=item?'<a class="lib-image" href="'+item[0]+'" target="_blank" rel="noopener noreferrer" title="'+name+'"><img src="'+item[0]+'" alt="'+name+'" referrerpolicy="no-referrer"></a>':'';
   const heading='<strong>'+label+'</strong>';
   let body='<p>'+heading+': '+text+'</p>';
   if(index===2){
     const engine=window.dendryUI.dendryEngine,q=engine.state.qualities;
     const wing=['right','center','left','national'][i];
     body='<h3>'+label+'</h3><p>'+text+'</p>';
     if(q.started && (i!==3 || (q.chapter===2 && q.national>0))){
       const strength=i===3?q.national:q[wing+'_strength'];
       const dissent=i===3?q.nationalDissent:q[wing+'_dissent'];
       const status=q[wing+'_out']?'This faction has left the party.':'Strength: '+engine._getQDisplay(strength,'strength')+'<br>Dissent: '+engine._getQDisplay(dissent||0,'dissent');
       body+='<p class="wing-status">'+status+'</p>';
     }
   }
   return '<div class="lib-entry'+(item&&!item[1]?' portrait':'')+'">'+visual+body+'</div>';
 }
 let previousY=0;
 function setup(){
 const link=document.getElementById('library-link'),panel=document.getElementById('library');
 const play=panel.parentElement;
 panel.addEventListener('error',ev=>{if(ev.target.tagName==='IMG')ev.target.parentElement.remove()},true);
 function close(){
   panel.hidden=true;play.classList.remove('reading');link.setAttribute('aria-expanded','false');
   (document.querySelector('body.cover #content li:nth-child(3) button')||link).focus({preventScroll:true});window.scrollTo(0,previousY);
 }
 function show(index){
   const topic=topics[index];
   panel.innerHTML='<h1 id="library-heading" tabindex="-1">'+(topic?topic[0]:'The Library')+'</h1>'+
   (topic?topic[1].map(([label,text],i)=>entry(index,i,label,text)).join(''):'<p>Hungary and the Social Democratic movement, 1918-1923.</p>')+
   '<ul class="choices">'+(topic?'<li><a href="#library" data-index="-1">Return to the library.</a></li>':topics.map(([name],i)=>'<li><a href="#library" data-index="'+i+'">'+name+'</a></li>').join(''))+
   '<li><a href="#" data-exit>Exit library.</a></li></ul>';
   panel.hidden=false;play.classList.add('reading');link.setAttribute('aria-expanded','true');
   panel.querySelector('h1').focus({preventScroll:true});window.scrollTo(0,0);
 }
 link.addEventListener('click',ev=>{ev.preventDefault();if(!panel.hidden)return close();previousY=window.scrollY;show(-1)});
 panel.addEventListener('click',ev=>{const a=ev.target.closest('a');if(!a||a.classList.contains('lib-image'))return;ev.preventDefault();if(a.hasAttribute('data-exit'))close();else show(Number(a.dataset.index))});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!panel.hidden&&!document.querySelector('dialog[open],.overlay[style*="block"]'))close()});
 }
 document.addEventListener('DOMContentLoaded',setup);
})();

document.addEventListener('DOMContentLoaded', function () {
  const content=document.getElementById('content');
  content.addEventListener('click',function(e){
    const caption=e.target.closest('.card-caption');
    if(caption && !caption.closest('.unavailable-card')) caption.parentElement.querySelector('a.card')?.click();
    if(e.target.closest('.unavailable-card a.card')){
      e.preventDefault();
      e.stopPropagation();
    }
  },true);

});
