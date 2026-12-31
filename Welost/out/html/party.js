window.Caucus = (() => {
  'use strict';
  const wings = ['right','center','left'];
  const keys = ['workers','peasants','legitimacy','entente','army','kmp','order','sd_influence','track','slovak','vienna'];
  const limits = {track:4, slovak:6, vienna:6};
  const active = (q,f) => !q[f+'_out'];
  function shares(q) {
    const a = wings.map(f=>active(q,f)?Math.max(2, q[f+'_strength']||0):0);
    const sum = a.reduce((x,y)=>x+y,0);
    const t = a.map(v=>Math.round(1000*v/sum));
    t[a.indexOf(Math.max(...a))]+=1000-t[0]-t[1]-t[2];
    return t.map(n=>n/10);
  }
  function normalize(q) {
    const split = shares(q);
    let weight=0;
    wings.forEach((f,i)=>{
      q[f+'_strength']=split[i];
      const dissent = active(q,f)?Math.max(0,Math.min(100,q[f+'_dissent']||0)):0;
      q[f+'_dissent']=dissent;
      weight+=split[i]*dissent;
    });
    q.dissent=weight/10000;
    q.dissent_percent=Math.round(weight/10)/10;
    q.unity=Math.round(Math.max(0,10-22*q.dissent)*10)/10;
    if(q.chair && split[q.chair-1]<40) q.chair=0;
  }
  function settle(q) {
    keys.forEach(k=>{ if(typeof q[k]==='number') q[k]=Math.max(0,Math.round(q[k]*10)/10); });
    if(q.chapter===2) q.front=Math.max(0,q.front||0);
    normalize(q);
  }
  const affiliations={garami:'right',peidl:'right',kunfi:'left',landler:'left',bohm:'center',weltner:'center'};
  function reset(q) {
    q.massMeetings=0;
    q.repBranch=0;q.hardBreak=0;q.rebellion=0;q.leftStrike=0;q.brokenWing=0;
    for(const f of wings){q[f+'_breaches']=0;q[f+'_pacts']=0;q[f+'_crises']=0;}
    for(const id of Object.keys(affiliations))q[id+'_dismissed']=0;
    for(const f of wings)q[f+'_exitDissent']=0;
    wings.forEach(f=>{q[f+'_out']=0; q[f+'_stood']=0; q[f+'_stay']=0;});
    q.party_case=0; q.chair=0; q.meeting=-1; q.mandate=0;
    q.crisis=0; q.contest=0; q.fringe=0; q.chapter=0;
    q.bread=0; q.vienna=0; q.track=0; q.slovak=0; q.session=0;
    settle(q);
  }
  function react(q,right,center,left){
    [right,center,left].forEach((n,i)=>{
      const f=wings[i];if(!active(q,f)||!n)return;
      const b=f+'_breaches';
      q[b]=Math.max(0,(q[b]||0)+(n>=15?1:n<=-12?-1:0));
      q[f+'_dissent']=(q[f+'_dissent']||0)+n;
    });
    settle(q);
  }
  function dispute(q){
    const live=wings.filter(f=>active(q,f));
    if(live.length<2)return false;
    const finalVote=x=>Number(q[x+'_dissent']>=92||(q[x+'_breaches']>=2&&q[x+'_pacts']>0)||q[x+'_pacts']>=2);
    const f=live.filter(x=>{
      const anger=q[x+'_dissent'],hits=q[x+'_breaches']||0;
      return anger>=80 || (anger>=54&&hits>=2) || (hits>=3&&anger>=42);
    }).sort((a,b)=>finalVote(b)-finalVote(a)||q[b+'_dissent']-q[a+'_dissent'])[0];
    if(!f)return false;
    q.fringe=wings.indexOf(f)+1;
    q.rebellion=1;
    q.hardBreak=finalVote(f);
    if(f==='center'){
      q.workers=Math.max(0,q.workers-1);
      if(q.repBranch)q.repTrust--;
    }
    if(f==='right'){
      q.legitimacy=Math.max(0,q.legitimacy-1);
      if(q.danube)q.vienna=Math.max(0,q.vienna-1);
    }
    if(f==='left'){
      q.leftStrike=(q.leftStrike||0)+1;
      q.order=Math.max(0,q.order-1);
      if(q.danube)q.bread=Math.max(0,q.bread-1);
      else if(q.repBranch)q.repTrust--;
    }
    return true;
  }
  function branches(q,stage){
    q.repBranch=stage;
    q.hardBreak=q.rebellion=0;
    if(!dispute(q))q.repBranch=0;
  }
  function review(q) {
    settle(q);
    q.party_case=0; q.crisis=0;
    const late=q.chapter===2, date=late?10+q.session:q.step;
    if(q.meeting===date || date<2 || date>20 || (!late && q.step>10))return;
    q.meeting=date;
    const live=wings.filter(f=>active(q,f));
    const ranked=live.slice().sort((a,b)=>q[b+'_strength']-q[a+'_strength']);
    const head=ranked[0];
    if(late && q.session>1) {
      for(const f of live) {
        if(q[f+'_strength']<25) q[f+'_dissent']+=6;
        if(q[f+'_strength']>=40) q[f+'_dissent']-=3;
      }
    }
    if(q.chair) {
      const f=wings[q.chair-1];
      if(f==='right') { if(late)q.vienna++; else q.entente++; }
      if(f==='center') { if(late)q.bread++; else q.order++; }
      if(f==='left') { if(late)q.army++; else q.workers++; }
      for(const other of live) if(other!==f) q[other+'_dissent']+=4;
    }
    normalize(q);
    if(q.mandate && q.mandate!==q.chair)q.mandate=0;
    q.hardBreak=q.rebellion=0;
    if(dispute(q)){q.party_case=2;return}
    const weak=ranked.slice().reverse().find(f=>{
      const share=q[f+'_strength'], anger=q[f+'_dissent'];
      return date>(q[f+'_stay']||0) && (share<=10 || (share<=18 && anger>=35));
    });
    if(live.length>1 && weak) {
      q.fringe=wings.indexOf(weak)+1;
      q.party_case=2; return;
    }
    if(q.mandate) {
      q.party_case=3+q.mandate; q.mandate=0; return;
    }
    if(live.length<2){q.chair=wings.indexOf(head)+1;return;}
    if(q[head+'_strength']>50 && !q[head+'_stood'] && q.chair!==wings.indexOf(head)+1) {
      q.contest=wings.indexOf(head)+1;
      q[head+'_stood']=1;
      q.party_case=1;return;
    }
    if(!late && date>=3 && !q.crisis_cooldown) {
      const rebel=live.find(f=>q[f+'_dissent']>=70 && q[f+'_strength']>18 && (q[f+'_crises']||0)<2);
      if(rebel){ q.crisis=wings.indexOf(rebel)+1; q.party_case=3; }
    }
  }
  function chair(q,choice){
    const f=wings[q.contest-1],others=wings.filter(x=>x!==f && active(q,x));
    if(choice==='elect'){
      q.chair=q.contest; q.mandate=q.chair;
      q[f+'_dissent']-=20;
      for(const x of others)q[x+'_dissent']+=12;
    } else if(choice==='share'){
      q.chair=0;
      q[f+'_strength']-=8;
      for(const x of others){q[x+'_strength']+=8/others.length;q[x+'_dissent']-=10;}
      if(q.chapter===2)q.sd_influence--;
    } else {
      q.chair=0; q[f+'_strength']-=12; q[f+'_dissent']+=32;
      for(const x of others)q[x+'_strength']+=12/others.length;
      q.workers--;
    }
    settle(q);
  }
  function leave(q,code){
    const f=wings[code-1];
    if(!f||!active(q,f))return;
    if(q.rebellion){
      q.brokenWing=code;
      if(q.repBranch)q.repTrust--;
    }
    q[f+'_exitDissent']=q[f+'_dissent']||0;
    for(const id of Object.keys(affiliations))if(affiliations[id]===f&&q[id+'_advisor'])q[id+'_dismissed']=0;
    q[f+'_out']=1;
    if(f==='right'){ q.garami_advisor=0; q.peidl_advisor=0; q.legitimacy-=2; q.entente-=2; q.vienna-=2; }
    if(f==='center'){ q.weltner_advisor=0; q.bohm_advisor=0; q.workers-=2; q.order--; q.bread=Math.max(0,q.bread-2); }
    if(f==='left'){ q.kunfi_advisor=0; q.landler_advisor=0; q.workers-=2; q.kmp+=2; q.slovak-=2; }
    settle(q);
  }
  function reconcile(q,deal){
    const f=wings[q.fringe-1];
    if(q.rebellion)q[f+'_pacts']=(q[f+'_pacts']||0)+1;
    q[f+'_breaches']=Math.max(0,(q[f+'_breaches']||0)-1);
    if(q.rebellion){
      if(q.repBranch)q.repDebt++;
      for(const x of wings)if(x!==f&&active(q,x))q[x+'_dissent']+=8;
      q[f+'_dissent']-=15;
    }
    if(deal==='seats'){
      q[f+'_strength']+=12; q[f+'_dissent']-=35;
      if(q.chapter===2)q.sd_influence--;
    }else{
      q[f+'_strength']+=5; q[f+'_dissent']-=22;
      q.chair=0;
      q.workers--;
    }
    q[f+'_stay']=q.meeting+2;
    settle(q);
  }
  function draw(q,box) {
    const engine=window.dendryUI.dendryEngine;
    const ratings=shares(q);
    function describe(label,power,anger,help,absent=false){
      const p=$('<p class="wing-description">').appendTo(box);
      p.append($('<span>').text(label).attr('title',help));
      p.append(document.createTextNode(absent?' has left the party.':' strength: '+engine._getQDisplay(power,'strength')+', dissent: '+engine._getQDisplay(anger,'dissent')));
    }
    const tips=['The Right favors cooperation with the Entente and wants to govern with the liberals.','The Center wants the unions to lead the party and keep its two wings together.','The Left wants workers’ councils to run the factories and favors working with the Communists.'];
    wings.forEach((wing,i)=>describe(wing[0].toUpperCase()+wing.slice(1),ratings[i],q[wing+'_dissent']||0,tips[i],!active(q,wing)));
    if(q.chapter===2&&q.national>0)describe('Nationalists',q.national,q.nationalDissent||0,'The Nationalists want Hungary to rule the lands taken by the Red Army.');
    box.append($('<div class="party-chair">').text((q.chapter===2?'MSZDP delegation':'MSZDP leadership')+': '+(['No single faction','Right','Center','Left'][q.chair||0])));
  }

  function releaseAdvisor(q) {
    const id=q.replacing;
    if(!id || !q[id+'_advisor']) return;
    const wing=affiliations[id];
    if(!wing||!active(q,wing))return;
    q[id+'_dismissed']=1;
    q[id+'_advisor']=0;
    q[wing+'_dissent']+=8;
    normalize(q);
  }
  function opponent(q,id){
    const f=affiliations[id];
    return !!f&&q[f+'_out']===1&&q[f+'_exitDissent']>=35&&q[id+'_dismissed']===1&&!q[id+'_advisor'];
  }
  return {react,branches,opponent,releaseAdvisor,reset,settle,review,chair,leave,reconcile,draw,limits};
})();
