window.Ballot = (() => {
  'use strict';
  const names=['MSZDP','Smallholders','Independence','Civic Radicals','Christian parties','KMP'];
  const colours=['#dc1017','#53924a','#4984b8','#dfc53a','#28231f','#860006'];
  const cabinets=['Negotiations','MSZDP','MSZDP and Civic Radicals','MSZDP and Independence','MSZDP and Smallholders','MSZDP, Independence and Civic Radicals','Opposition','MSZDP and KMP'];
  function reset(q){
    for(const k of ['sentDelegation','augustTreaty','reservePermit','offerTerms','talksFailed','franchise','hours','ruralBranch','ruralPact','mayPolicy','localVote','unionDelegates','kunMajority','congressOutcome','pollYear','cabinet','previousCabinet','firstSeats','pollOpen','repStage','landBill','officers','strikeLaw','brokePact','publicHousing','banned','rolls','campaign','repEnd','repDebt','repSafety','repTrust','firstVotes','presidentVote','councilShare','kunDelegates','constitutionBill','firstCabinet','redBreak','redBlock','redSeats','raids','joinedCabinet','talks','agricultureDeal','foreignDeal','interiorDeal','laborDeal','agricultureOurs','foreignOurs','interiorOurs','laborOurs']) q[k]=0;
  }
  const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));
  const cap=n=>clamp(n||0,0,13);
  const split=q=>['left','center','right'].filter(k=>q[k+'_out']).length;
  function earlyFlags(q){
    for(const key of ['ruralPact','ruralBranch','franchise','hours','mayPolicy','brokePact','constitutionBill'])if(q[key]==null)q[key]=0;
  }
  function local(q,plan){
    earlyFlags(q);
    q.localVote=plan;
    const margin=2*(cap(q.workers)-7)+2*(cap(q.peasants)-4)+cap(q.order)-4+
      2*(q.sd_influence-4)-3*(cap(q.kmp)-4)+Math.round(q.unity-6)-5*split(q);
    const bonus=[0,5+2*q.hours,2+3*q.ruralBranch+2*q.ruralPact+(q.land===1?5:0),-9][plan];
    q.councilShare=clamp(48+margin+bonus,18,83);
    if(plan===1){q.left_dissent+=5;q.order--;}
    if(plan===2){q.peasants++;q.center_dissent+=4;}
    if(plan===3){q.army++;q.order++;q.right_dissent+=6;}
    Caucus.settle(q);
  }
  function congress(q){
    if(!q.localVote){earlyFlags(q);q.localVote=4;q.councilShare=clamp(44+2*q.sd_influence+q.workers-q.kmp*2,18,83);}
    const shift=cap(q.workers)+cap(q.peasants)+cap(q.order)-cap(q.kmp)-12;
    q.unionDelegates=clamp(q.councilShare+clamp(shift,-7,7)+(q.north?2:0),10,90);
    q.kunDelegates=100-q.unionDelegates;
    q.kunMajority=Number(q.unionDelegates<50);
  }
  function chair(q,decision){
    q.congressOutcome=decision;
    if(decision===1){q.sd_influence+=2;q.order--;q.left_dissent+=7;}
    if(decision===2){q.order++;q.sd_influence+=q.kunMajority?-1:1;q.center_dissent-=4;}
    if(decision===3){q.sd_influence--;q.army++;q.workers++;q.right_dissent+=6;}
    q.sd_influence=Math.max(1,q.sd_influence);
    Caucus.settle(q);
  }
  function allocate(weights,total){
    const sum=weights.reduce((n,x)=>n+x,0);
    const quotas=weights.map(w=>total*w/sum),seats=quotas.map(Math.floor);
    const order=quotas.map((n,i)=>i).sort((a,b)=>(quotas[b]-seats[b])-(quotas[a]-seats[a])||a-b);
    for(let i=0,left=total-seats.reduce((n,x)=>n+x,0);i<left;i++)seats[order[i]]++;
    return seats;
  }
  function open(q){
    earlyFlags(q);q.repStage=1;q.pollOpen=1;q.banned=Number(q.mayPolicy===2);
    q.repSafety=(q.szeged_deal?0:1)+(q.army>=7?1:0);
    q.repTrust=q.legitimacy>=7?2:1;
    q.repDebt=q.augustTreaty?1:0;
  }
  const rank=n=>['hostile','cold','cool','neutral','warm','close'][clamp(n+3,0,5)];
  const merged=q=>q.path===2||q.path===3;
  const hasKMP=q=>q.step>=3||q.path||q.repStage;
  const barred=q=>q.repStage?q.banned:q.mayPolicy===2;
  function relations(q){
    const farms=q.land===2?-3:(q.land===1?1:0)+(q.ruralPact||0)+(q.landBill===3?1:q.landBill===5?-1:0);
    const independence=q.szeged_deal?-3:(q.joinedCabinet?1:0)+(q.smuts===1?1:0)-(q.officers===2?1:0);
    const radicals=q.rolls===2?-3:(q.franchise||0)+(q.constitutionBill===1?1:0)+(q.joinedCabinet?1:0)-(q.constitutionBill===2?1:0);
    const right=-2+(q.szeged_deal?1:0)+(q.officers===2?1:0)-(q.land===2?1:0);
    let kun=-1+(q.kun_contact?1:0)+(q.kun_policy===0?1:q.kun_policy===2?-2:0)
      +(q.mayPolicy===3?2:0)-(q.mayPolicy===2?2:0)-(q.raids?1:0)
      +(q.strikeLaw===1||q.strikeLaw===4?1:0)+(q.rolls===1?1:0)
      -(q.szeged_deal?1:0)-(q.constitutionBill===2?1:0);
    if(barred(q)||q.officers===2||q.rolls===2||q.strikeLaw===2||q.redBreak)kun=-3;
    const scores=[0,farms,independence,radicals,right,kun];
    for(const [i,[office]] of Object.entries(offices)){
      const deal=q[office+'Deal']||0;
      if(scores[i]>-3)scores[i]=clamp(scores[i],-2,2)+deal;
    }
    return scores;
  }
  function forecast(state,year,campaign=0){
    const q={...state};
    earlyFlags(q);
    if(!q.repStage)open(q);
    if(!hasKMP(state))q.banned=1;
    const second=year===1922;
    const w=cap(q.workers)-7,p=cap(q.peasants)-4,l=cap(q.legitimacy)-5,o=cap(q.order)-4;
    const unity=Math.round(q.unity-6)-4*split(q);
    const k=q.banned?0:cap(q.kmp);
    const record=second?(q.repTrust-2)*2-q.repDebt-(q.cabinet&&q.cabinet!==6?2:0):0;
    const trust=record+unity+(q.mayPolicy===1?2:0)-(q.szeged_deal?3:0);
    const mills=8+7*q.hours+(q.massMeetings?3:0)+(second&&q.strikeLaw===1?3:0);
    const farms=4+3*q.ruralBranch+3*q.ruralPact+(q.land===1?2:0);
    const towns=9+7*q.franchise+(q.entente>=6?4:0)+(second&&q.constitutionBill===1?3:0);
    const factory=clamp(52+3*w+2*o+2*trust-3*k+5*q.hours+(q.mayPolicy===3?6:0)+(campaign===1?mills:0),12,86);
    const village=clamp(10+2*p+(q.land===1?9:q.land===2?-5:0)+4*q.ruralBranch+3*q.ruralPact+trust+(campaign===2?farms:0),4,67);
    const town=clamp(19-(q.augustTreaty?(second?3:6):0)+2*l+2*o+3*q.franchise+trust+(q.mayPolicy===2?-4:0)+(q.army>=7?2:0)+(campaign===3?towns:0),6,72);
    const weights=second&&q.rolls===2?[23,54,23]:[30,48,22];
    const across=Array(6).fill(0),districts=[];
    function district(i,share,others){
      const seats=allocate(others,1000-10*share);
      districts[i]=[share*10,...seats];
      districts[i].forEach((v,j)=>across[j]+=weights[i]*v);
    }
    const conservatives=Math.max(5,22-o-l+(q.szeged_deal?9:0)+(q.banned?4:0));
    const red=q.banned?0:Math.max(2,4*k+(q.left_out?10:0));
    district(0,factory,[3,9,11,conservatives/2,red]);
    district(1,village,[46+(q.land===0?8:0),14,5,conservatives,red/6]);
    district(2,town,[10,20+(q.smuts===1?6:0),17+q.franchise*3,conservatives,red/3]);
    const votes=allocate(across,1000),seats=allocate(across,200);
    return {votes,seats,districts,areas:[factory,village,town]};
  }
  function checkPact(q,seats){
    q.redSeats=seats[0]+seats[5];
    q.redBlock=q.banned?1:!seats[5]?2:q.redSeats<101?3:q.officers===2?4:q.rolls===2?5:
      q.strikeLaw===2?6:relations(q)[5]<0?7:0;
  }
  function restore(state){
    const q=state.qualities;
    if(q.repStage&&q.laborOurs==null)distribute(q,q.cabinet);
    if(state.sceneId==='assembly_vote'&&q.redBlock==null&&q.returns){
      checkPact(q,JSON.parse(q.returns).seats);
    }
  }
  function count(q,year,campaign){
    const {votes,seats,areas}=forecast(q,year,campaign);
    const second=year===1922;
    const previous=second?JSON.parse(q.returns):null;
    q.pollOpen=0;q.pollYear=year;q.campaign=campaign;q.repStage=second?7:2;
    checkPact(q,seats);
    q.returns=JSON.stringify({votes,seats,areas,prior:previous?.votes??null,priorSeats:previous?.seats??null});
    q.radicalRefusal=Number(q.rolls===2);
    q.karolyiRefusal=Number(!!q.szeged_deal);
    q.rightSeats=seats[1]+seats[4];
    q.voteShare=votes[0]/10;q.ourSeats=seats[0];
    if(!second){q.firstSeats=q.ourSeats;q.firstVotes=q.voteShare;}
    q.previousCabinet=q.cabinet;q.cabinet=0;q.talks=0;distribute(q,0);
    q.majority=Number(q.ourSeats>=101);
    q.radSeats=seats[0]+seats[3];q.indSeats=seats[0]+seats[2];
    q.smallSeats=seats[0]+seats[1];q.liberalSeats=q.radSeats+seats[2];
    q.oppSeats=q.rightSeats>=101?q.rightSeats:200-seats[0]-seats[5];
    q.cabinetSeats=0;
  }
  const offices={
    1:['agriculture','Agriculture','Trade'],
    2:['foreign','Foreign Affairs','Justice'],
    3:['interior','Interior','Education'],
    5:['labor','Labor','Health']
  };
  function distribute(q,id,kept=[]){
    const allies=partners[id]||[];
    for(const [key,[office]] of Object.entries(offices)){
      const i=Number(key);
      q[office+'Ours']=Number(!!id&&id!==6&&(!allies.includes(i)||kept.includes(i)));
    }
  }
  function bargain(q,keep){
    const id=q.talks;
    const kept=partners[id].filter(i=>keep==='all'||keep===offices[i][0]);
    for(const i of partners[id]){
      const key=offices[i][0]+'Deal';
      const old=q[key]||0;
      if(kept.includes(i)&&old<0)q.repTrust--;
      q[key]=clamp(old+(kept.includes(i)?-2:1),-4,2);
    }
    form(q,id,kept);
  }
  function form(q,id,kept=[]){
    q.talks=0;
    distribute(q,id,kept);
    q.cabinet=id;if(q.pollYear===1919)q.firstCabinet=id;
    q.cabinetSeats=[0,q.ourSeats,q.radSeats,q.indSeats,q.smallSeats,q.liberalSeats,q.oppSeats,q.redSeats][id];
    if(id===6)q.repTrust++;
    if(id===2||id===5){q.legitimacy++;q.left_dissent+=4;}
    if(id===3||id===5){q.repSafety++;q.entente++;q.left_dissent+=5;}
    if(id===4){q.peasants++;q.left_dissent+=8;}
    if(id===7){q.workers++;q.entente--;q.right_dissent+=12;q.left_dissent-=6;}
    if(id===1)q.repTrust++;
    Caucus.settle(q);
  }
  function losePartner(q){
    distribute(q,6);q.brokePact=1;q.cabinet=6;q.cabinetSeats=q.oppSeats;q.repTrust-=2;
  }
  function policy(q,stage,choice){
    const inOffice=q.cabinet!==6;
    if(inOffice){
      if(q.cabinet===4&&!q.agricultureOurs&&((stage===4&&[1,3].includes(choice))||(stage===8&&choice===1)))q.repTrust++;
      if(q.cabinet===7&&!q.laborOurs&&choice===1&&(stage===5||stage===8))q.order++;
      if(!q.foreignOurs&&((stage===3&&choice===3)||(stage===9&&choice===3)))q.repSafety++;
      if(!q.interiorOurs&&((stage===6&&choice===1)||(stage===9&&choice===1)))q.repTrust++;
    }
    q.repStage=stage;
    if(q.cabinet===7&&choice===2&&[3,5,6,8].includes(stage)){
      q.redBreak=stage;
      if(q.ourSeats>=101){q.cabinet=1;distribute(q,1);q.cabinetSeats=q.ourSeats;q.repTrust--;}
      else losePartner(q);
    }
    if(stage===10){
      q.constitutionBill=choice;
      if(choice===1){q.legitimacy++;q.franchise=1;q.repTrust++;q.repSafety--;}
      if(choice===2){q.repSafety++;q.workers--;q.right_dissent-=4;q.left_dissent+=7;}
      if(choice===3){q.workers++;q.legitimacy--;q.repTrust++;q.center_dissent-=5;}
    }
    if(stage===3){
      q.officers=choice;
      if(choice===6){q.reservePermit=1;q.repDebt++;q.repSafety++;q.order--;}
      if(choice===1){q.repSafety+=2;q.repDebt++;q.workers++;q.order--;}
      if(choice===2){q.order+=2;q.repSafety-=2;q.workers-=2;q.right_dissent-=5;}
      if(choice===3){q.legitimacy++;q.repSafety++;q.order--;q.left_dissent+=3;}
      if(choice===5){q.entente++;q.repSafety++;q.right_dissent+=6;}
      if(choice===4){q.workers+=2;q.repSafety--;q.order--;}
    }
    if(stage===4){
      q.landBill=choice;
      if(choice===1){q.land=1;q.peasants+=3;q.repDebt++;q.workers--;}
      if(choice===2){q.land=2;q.workers+=2;q.peasants-=2;q.order++;
        if(q.cabinet===4)losePartner(q);}
      if(choice===3){q.order+=2;q.peasants++;q.repDebt++;}
      if(choice===4){q.peasants+=2;q.ruralBranch=1;q.order--;}
      if(choice===5){q.order++;q.peasants-=2;q.repTrust--;}
      if(choice===6){q.peasants++;q.ruralBranch=1;q.workers--;q.order++;}
    }
    if(stage===5){
      q.strikeLaw=choice;
      if(choice===1){q.workers+=3;q.hours=1;q.repDebt++;q.order--;}
      if(choice===2){q.workers-=2;q.order+=2;q.repDebt=Math.max(0,q.repDebt-1);q.kmp+=2;}
      if(choice===3){q.workers++;q.order--;q.kmp--;q.center_dissent-=5;}
      if(choice===4){q.workers+=2;q.order-=2;q.repTrust++;}
      if(choice===5){q.workers+=2;q.repDebt++;q.repTrust++;}
      if(q.repDebt>=3&&inOffice){q.repTrust--;q.order-=2;}
    }
    if(stage===6){
      q.rolls=choice;
      if(choice===4){q.legitimacy++;q.franchise=1;q.workers++;q.repDebt++;q.repTrust++;}
      if(choice===1){q.legitimacy+=2;q.banned=0;q.kmp++;q.repTrust++;}
      if(choice===2){q.repSafety++;q.legitimacy-=2;q.workers--;q.repTrust--;
        if(q.cabinet===2||q.cabinet===5)losePartner(q);}
      if(choice===3){q.franchise=1;q.workers++;q.legitimacy++;q.order--;}
    }
    if(stage===8){
      q.publicHousing=choice;
      if(choice===4){q.peasants--;q.workers++;q.order++;q.repTrust++;}
      if(choice===5){q.workers+=2;q.order--;q.repTrust++;}
      if(choice===1){q.repDebt+=2;q.workers+=2;q.repTrust++;}
      if(choice===2){q.order++;q.repDebt=Math.max(0,q.repDebt-2);q.workers-=2;q.kmp++;}
      if(choice===3){q.workers++;q.repTrust++;q.repSafety--;}
    }
    if(stage===9){
      q.presidentVote=choice;
      if(choice===1){q.repSafety+=q.army>=6?2:1;q.repTrust--;q.order--;}
      if(choice===2){q.repSafety+=q.workers>=8?2:0;q.order-=2;q.kmp++;}
      if(choice===3){q.repSafety+=q.entente>=5?1:-1;q.repTrust++;q.legitimacy++;}
      if(choice===4){q.repSafety+=q.order>=4?2:0;q.order--;}
      if(choice===5){q.repSafety+=q.entente>=5?2:0;q.legitimacy--;}
      const safe=q.repSafety+(q.repTrust>=3?1:0)-(q.order<3?1:0);
      const crisis=q.repDebt>=4||q.repTrust<1||q.order<2;
      q.repEnd=safe<1?1:q.cabinet===6?2:crisis?3:q.cabinet===1?4:5;
    }
    Caucus.settle(q);
  }
  const dates=['','September 1919','October 1919','January 1920','May 1920','March 1921','April 1922','May 1922','February 1923','December 1923','November 1919'];
  function chamber(counts,labels,colors) {
    const council=counts.length===2;
    const rings=council?[13,16,20,24,27]:[18,22,25,29,32,35,39];
    const spots=[];
    rings.forEach((size,row)=>{
      for(let j=0;j<size;j++){
        const a=(j+.5)/size;
        const r=council?89+row*25:88+row*16.7;
        spots.push({a,x:200-r*Math.cos(Math.PI*a),y:198-r*Math.sin(Math.PI*a)});
      }
    });
    spots.sort((a,b)=>a.a-b.a);
    const radius=council?8.8:6;
    let svg='<svg viewBox="0 0 400 204" class="hemicycle" role="img" aria-label="'+labels.map((n,i)=>n+' '+counts[i]).join(', ')+'">';
    for(const i of (council?[1,0]:[5,0,3,2,1,4])){
      svg+='<g fill="'+colors[i]+'"'+(i===0?' stroke="#270e09" stroke-width="1.25"':'')+'><title>'+labels[i]+' ('+counts[i]+')</title>';
      for(const {x,y} of spots.splice(0,counts[i]))svg+='<circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="'+radius+'"/>';
      svg+='</g>';
    }
    return svg+'</svg>';
  }
  function showResults(state,opts){
    const q=state.qualities,id=state.sceneId;
    if(id!=='assembly_vote'&&id!=='june_congress')return;
    const council=id==='june_congress';
    const el=$('#content'),heading=el.find('h1').first(),list=el.find('ul.choices').last();
    if(!heading.length||!list.length)return;
    el.find('.ballot-results,.pacts').remove();
    const box=$('<section class="ballot-results">');
    const swatch=c=>$('<i class="ballot-color" aria-hidden="true">').css('background',c);
    if(council){
      const cs=[colours[0],colours[5]],labels=['Social Democrats','Communists'];
      box.append(chamber([q.unionDelegates,q.kunDelegates],labels,cs));
      const legend=$('<div class="delegate-key">').appendTo(box);
      labels.forEach((n,i)=>legend.append($('<span>').append(swatch(cs[i]),document.createTextNode(n))));
      el.find('p').first().after(box);
      return;
    }
    heading.text(q.pollYear===1919?'Elections, October 1919':'Elections, May 1922');
    const {votes,seats,prior,priorSeats}=JSON.parse(q.returns);
    heading.nextUntil(list,'p').remove();
    box.append(chamber(seats,names,colours));
    const table=$('<table class="election-table">').appendTo(box);
    const header=$('<tr>').appendTo($('<thead>').appendTo(table));
    const columns=prior?['Party','Vote share','Change','Seats','Change']:['Party','Vote share','Seats'];
    columns.forEach((label,i)=>{
      const th=$('<th scope="col">').text(label).appendTo(header);
      if(prior&&(i===2||i===4)){
        const desc=i===2?'Vote change in percentage points':'Seat change';
        th.attr({'aria-label':desc,title:desc}).addClass('vote-difference');
        th.html('<span>Change</span><b aria-hidden="true">±</b>');
      }
    });
    const body=$('<tbody>').appendTo(table);
    function difference(value,places){
      return (value>0?'+':'')+value.toFixed(places);
    }
    for(const i of order){
      const row=$('<tr>').appendTo(body);
      row.append($('<th scope="row">').append(swatch(colours[i]),document.createTextNode(names[i])));
      row.append($('<td>').text((votes[i]/10).toFixed(1)+'%'));
      if(prior)row.append($('<td>').text(difference((votes[i]-prior[i])/10,1)));
      row.append($('<td>').text(seats[i]));
      if(prior){
        const before=priorSeats?.[i]??(i===0?q.firstSeats:null);
        row.append($('<td>').text(before==null?'N/A':difference(seats[i]-before,0)));
      }
    }
    if(q.banned)box.append('<small>The KMP was barred from the election.</small>');
    heading.after(box);
    const packs={
      socialists:['Workers’ coalition',[0,5]],
      radicals:['The Radical coalition',[0,3]],
      independence:['Károlyi’s coalition',[0,2]],
      farms:['The farm and labor coalition',[0,1]],
      october:['The October coalition',[0,2,3]],
      oppose:q.rightSeats>=101?['The Right',[1,4]]:['Non-socialist bloc',[1,2,3,4]]
    };
    const pacts=$('<section class="pacts"><strong>Potential coalitions</strong></section>');
    const items=list.children('li');
    opts.forEach((choice,index)=>{
      const key=choice.id.split('.').pop();
      if(!packs[key])return;
      const [label,parties]=packs[key],total=parties.reduce((n,i)=>n+seats[i],0);
      const composition=parties.map(i=>names[i]).join(' + ');
      const numbers=total+' seats ('+(total/2)+'%)';
      const pact=$('<div>').appendTo(pacts);
      pact.append($('<span>').text(label),$('<span>').text(numbers),$('<small>').text(composition));
      const entry=items.eq(index);
      if(!entry.find('.coalition-total').length){
        const sub=$('<div class="subtitle coalition-total">').text(composition+' ('+total+' seats, '+total/2+'%)');
        if(entry.find('.subtitle').length)entry.find('.subtitle').first().before(sub);
        else entry.append(sub);
      }
    });
    if(pacts.children('div').length)list.before(pacts);
  }
  const partyNotes=[
    'Our party draws much of its support from the trade unions.',
    'Szabó wants the estates divided into family farms.',
    'Károlyi wants a parliamentary republic and an agreement with the Entente.',
    'Jászi favors a secret ballot and equal rights for the nationalities.',
    'The Christian parties oppose the workers’ councils and the breakup of church estates.',
    'Kun wants the workers’ councils to govern Hungary.'
  ];
  const order=[0,5,3,2,1,4];
  const party=i=>$('<span class="party-name">').text(names[i]).attr('title',partyNotes[i]);
  const partners=[[],[],[3],[2],[1],[2,3],[],[5]];
  function politics(q,el){
    if(merged(q)){
      el.append('<h1>Governing Council</h1>');
      el.append($('<p>').text('Social Democrats and Communists now belong to the same party.'));
      return;
    }
    const scores=relations(q);
    el.append('<h1>Party relations</h1>');
    for(const i of [2,3,1,5,4]){
      if(i===5&&!hasKMP(q))continue;
      const text=i===5&&barred(q)?'banned':rank(scores[i]);
      el.append($('<p>').append(party(i),document.createTextNode(': '+text)));
    }
  }
  function polls(q,el){
    const year=q.pollYear===1919?1922:1919;
    const {votes,districts}=forecast(q,year);
    const parties=order.filter(i=>i!==5||hasKMP(q));
    el.append('<h1>Voting intentions</h1><p>Estimated vote today</p>');
    const table=$('<table class="poll-table"><tbody></tbody></table>').appendTo(el);
    for(const i of parties){
      const row=$('<tr>').appendTo(table.find('tbody'));
      row.append($('<td>').append($('<i class="ballot-color" aria-hidden="true">').css('background',colours[i]),party(i)),
        $('<td>').text(i===5&&barred(q)?'banned':(votes[i]/10).toFixed(1)+'%'));
    }
    el.append('<h1>By district</h1>');
    districts.forEach((values,index)=>{
      const p=$('<p>').appendTo(el);
      p.append($('<strong>').text(['Industrial districts','Villages','Other towns'][index]),'<br>');
      p.append(document.createTextNode(parties.filter(i=>i!==5||!barred(q)).map(i=>names[i]+': '+values[i]/10+'%').join(', ')));
    });
  }
  function panel(q,tab,el){
    if(tab==='Politics'){politics(q,el);return false;}
    if(tab==='Polls'){polls(q,el);return true;}
    const head=t=>el.append($('<h1>').text(t)),line=t=>el.append($('<p>').text(t));
    if(tab==='Councils'){
      head('April elections');line('Of every 100 local delegates, '+q.councilShare+' back the union list.');
      if(q.unionDelegates){head('June congress');line('Out of 100 delegates');line('Union delegates: '+q.unionDelegates);line('Kun’s supporters: '+q.kunDelegates);}
      if(q.congressOutcome)line(['','The unions hold the executive.','The two groups share the executive.','Kun controls the executive.'][q.congressOutcome]);
      return true;
    }
    if(!q.repStage)return false;
    if(tab==='Main'){
      head(dates[q.repStage]);
      if(q.repEnd===1){line('The Assembly has been dissolved.');return true;}
      if(q.repEnd===3)line('A caretaker government holds office.');
      else line('MSZDP: '+(q.cabinet===6?'in opposition':q.cabinet?'in government':q.pollOpen?'campaigning':'in talks'));
      if(q.repEnd!==3&&q.cabinet&&q.cabinet!==6)line('Cabinet: '+cabinets[q.cabinet]+' ('+q.cabinetSeats+' seats)');
      if(q.cabinet===6)line(q.rightSeats>=101?'Smallholders and Christian parties':q.oppSeats>=101?'A non-socialist majority governs.':'A minority ministry holds office.');
      if(q.repEnd!==3&&q.cabinet&&partners[q.cabinet].length){
        const scores=relations(q);
        const weakest=Math.min(...partners[q.cabinet].map(i=>scores[i]));
        const strain=(q.repDebt>=3?1:0)+(q.order<3?1:0)+(q.repTrust<1?1:0);
        line('Coalition dissent: '+['very low','low','medium','high','very high'][clamp(2-weakest+strain,0,4)]);
      }
      line('Internal dissent: '+window.dendryUI.dendryEngine._getQDisplay(q.dissent_percent,'dissent'));
      if(!q.repEnd&&partners[q.cabinet]?.length){
        head('Ministries');
        for(const i of partners[q.cabinet]){
          const [key,wanted,other]=offices[i];
          line(names[i]+': '+(q[key+'Ours']?other:wanted));
        }
        line('MSZDP: '+Object.values(offices).filter(([key])=>q[key+'Ours']).map(([,name])=>name).join(', '));
      }
      if(q.pollYear){
        head('Assembly');
        const seats=JSON.parse(q.returns).seats;
        const p=$('<p>').appendTo(el);
        order.filter(i=>seats[i]).forEach((i,n)=>{
          if(n)p.append(document.createTextNode(', '));
          p.append(party(i),document.createTextNode(': '+seats[i]));
        });
        p.prepend('<strong>Seats</strong><br>');
      }
      if(q.repStage===1)line('Election: October 1919');
      if(q.pollYear===1919&&q.repStage>=6&&q.repStage<=7)line('Election: May 1922');
      head('Public support');
      const rating=n=>window.dendryUI.dendryEngine._getQDisplay(n,'level');
      line('Labor support: '+rating(q.workers));line('Peasant support: '+rating(q.peasants));line('Public order: '+rating(q.order));
      head('Republic');if(q.augustTreaty)line('Reserves: '+(q.reservePermit?'one brigade authorized':'call-up suspended'));line('Treasury: '+(q.repDebt>=3?'in arrears':q.repDebt?'borrowing':'balanced'));
      line('Army loyalty: '+(q.repSafety>=3?'firm':q.repSafety>=1?'uncertain':'poor'));
      return true;
    }
    if(tab!=='Assembly')return false;
    const t=JSON.parse(q.returns);
    head(q.pollYear+' election');
    const bar=$('<div class="seat-bar">').appendTo(el);
    t.seats.forEach((v,i)=>bar.append($('<span>').css({width:v/2+'%',background:colours[i]})));
    const table=$('<table class="poll-table"><thead><tr><th>Party</th><th>Vote</th><th>Seats</th></tr></thead><tbody></tbody></table>').appendTo(el);
    names.forEach((name,i)=>{
      const tr=$('<tr>').appendTo(table.find('tbody'));
      for(const cell of [name,(t.votes[i]/10).toFixed(1)+'%',t.seats[i]])tr.append($('<td>').text(cell));
    });
    line('Majority: 101 of 200 seats.');
    head('MSZDP vote');
    ['Industrial districts','Villages','Other towns'].forEach((name,i)=>line(name+': '+t.areas[i]+'%'));
    if(q.pollYear===1922)line('In 1919: '+q.firstVotes+'% ('+q.firstSeats+' seats).');
    return true;
  }
  return {reset,local,congress,chair,open,count,form,bargain,policy,panel,showResults,forecast,merged,restore};
})();
