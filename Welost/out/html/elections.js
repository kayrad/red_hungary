window.Ballot = (() => {
  'use strict';
  const names=['MSZDP','Smallholders','Party of Independence and 1848','Civic Radicals','Christian Social People’s Party','KMP','Independence Party','Party of National Union','Unity Party','Independent Social Democrats'];
  const colours=['#dc1017','#53924a','#4984b8','#dfc53a','#28231f','#860006','#715698','#80522b','#39454d','#da7589'];
  const cabinets=['Negotiations','MSZDP','Democratic Left','Republican Coalition','Workers’ and Peasants’ Coalition','National Council Coalition','Opposition','Workers’ Front','Social Reform Coalition','Frontier Defense Coalition','United Social Democrats','Town and Country Coalition'];
  const listFlags=['splitPolicy','churchPolicy','farmExit','unityList','farmList','churchList','churchDeal','nationalDeal','unionDeal','ruralDeal','coalitionRed','schoolBill','borderBill','reliefBill','monarchy'];
  function reset(q){
    for(const k of ['peaceOpen','leverage','railPact','reduction','grainPact','komarno','oradeaTown','subotica','borderGain','ratified','westDeal','pressPolicy','pressBreak','viennaTalks','austrianOffer','austrianTrust','bidLimit','bidCost','bidCount','gap','revisions','commandVote','commandEnd','directorate','reopened'])q[k]=0;
    q.peaceDate='';q.skOffer='';q.budgetVotes=0;q.budgetBreak=0;q.budgetCause=0;
    for(const k of listFlags)q[k]=0;
    q.justiceLovaszy=q.educationHaller=q.healthGarami=q.farmRefusal=0;
    clearTalks(q);
    for(const k of ['landPromiseOpposition','publicWorks','unionRelief','sentDelegation','augustTreaty','reservePermit','offerTerms','talksFailed','franchise','hours','ruralBranch','ruralPact','mayPolicy','localVote','unionDelegates','kunMajority','congressOutcome','pollYear','cabinet','previousCabinet','firstSeats','pollOpen','repStage','landBill','officers','strikeLaw','brokePact','publicHousing','banned','rolls','campaign','repEnd','repDebt','repSafety','repTrust','firstVotes','presidentVote','councilShare','kunDelegates','constitutionBill','firstCabinet','redBreak','redBlock','redSeats','raids','joinedCabinet','talks','agricultureDeal','foreignDeal','interiorDeal','laborDeal','agricultureOurs','foreignOurs','interiorOurs','laborOurs']) q[k]=0;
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
    const radicals=q.pressPolicy===1||q.rolls===2?-3:(q.franchise||0)+(q.constitutionBill===1?1:0)+(q.joinedCabinet?1:0)-(q.constitutionBill===2?1:0);
    const right=-2+(q.szeged_deal?1:0)+(q.officers===2?1:0)-(q.land===2?1:0);
    let kun=-1-(q.pressPolicy===1?3:0)+(q.kun_contact?1:0)+(q.kun_policy===0?1:q.kun_policy===2?-2:0)
      +(q.mayPolicy===3?2:0)-(q.mayPolicy===2?2:0)-(q.raids?1:0)
      +(q.strikeLaw===1||q.strikeLaw===4?1:0)+(q.rolls===1?1:0)
      -(q.szeged_deal?1:0)-(q.constitutionBill===2?1:0);
    if(barred(q)||q.officers===2||q.rolls===2||q.strikeLaw===2||q.redBreak)kun=-3;
    const christian=(q.churchPolicy===2?-3:q.churchPolicy===1?1:0)+(q.right_strength>=30&&!q.right_out?1:0)-(q.coalitionRed?2:0);
    const national=(q.splitPolicy===2?2:0)-(q.augustTreaty?4:0)-(q.coalitionRed?2:0);
    const scores=[0,farms,independence+(q.splitPolicy===1?1:0),radicals,christian,kun,national,right,-3,q.coalitionRed?-3:0];
    for(const i of [4,6,9])scores[i]+=q[dealKey(i)]||0;
    for(const [i,[office]] of Object.entries(offices)){
      const deal=q[office+'Deal']||0;
      if(scores[i]>-3)scores[i]=clamp(scores[i],-2,2)+deal;
    }
    return scores;
  }
  // Restricted rolls exclude more wage earners. The weights are game estimates.
  function forecast(state,year,campaign=0){
    const q={...state};
    earlyFlags(q);
    if(!q.repStage)open(q);
    const founded=hasKMP(state);
    const second=year===1922;
    const w=cap(q.workers)-7,p=cap(q.peasants)-4,l=cap(q.legitimacy)-5,o=cap(q.order)-4;
    const unity=Math.round(q.unity-6)-4*split(q);
    const k=founded?cap(q.kmp):0;
    const banBacklash=q.banned?Math.min(6,k):0;
    const record=second?(q.repTrust-2)*2-q.repDebt-(q.cabinet&&q.cabinet!==6?2:0):0;
    const trust=record+unity+(q.mayPolicy===1?2:0)-(q.szeged_deal?3:0);
    const mills=8+7*q.hours+(q.massMeetings?3:0)+(second&&q.strikeLaw===1?3:0);
    const farms=4+3*q.ruralBranch+3*q.ruralPact+(q.land===1?2:0);
    const towns=9+7*q.franchise+(q.entente>=6?4:0)+(second&&q.constitutionBill===1?3:0);
    const factory=extra=>clamp(52+3*w+2*o+2*trust-(q.banned?banBacklash:3*k)+5*q.hours+(q.mayPolicy===3?6:0)+(campaign===1?mills+extra:0),12,86);
    const village=extra=>clamp(10+2*p+(q.land===1?9:q.land===2?-5:0)+4*q.ruralBranch+3*q.ruralPact+trust+(campaign===2?farms+extra:0),4,67);
    const town=clamp(19+(second?(q.borderGain||0)*2-(q.westDeal===3?3:0):0)-(q.augustTreaty?(second?3:6):0)+2*l+2*o+3*q.franchise+trust+(q.mayPolicy===2?-4:0)+(q.army>=7?2:0)+(campaign===3?towns:0),6,72);
    const restricted=second&&q.rolls===2;
    const layoffs=q.strikeLaw===2;
    const hiring=q.strikeLaw===1;
    const jobsSaved=q.strikeLaw===3||q.strikeLaw===5;
    const building=q.publicHousing===1;
    const placingWorkers=building&&q.cabinet===7&&!q.laborOurs;
    const publicJobs=q.publicWorks&&!second;
    const jobless=clamp((second?5:7)+(layoffs?4:hiring?-2:jobsSaved?-1:0)-(publicJobs?2:0)-(placingWorkers?2:building?1:0)+(o<0?2:0)-(restricted?2:0),2,12);
    const landless=(restricted?19:22)-(q.land===1?5:0);
    const weights=restricted?[23-jobless,10,13,54-landless,landless,jobless]:
      [30-jobless,10,12,48-landless,landless,jobless];
    const conservatives=Math.max(5,22-o-l+(q.szeged_deal?9:0)+(q.banned?4:0));
    const red=!founded||q.banned?0:Math.max(2,4*k+(q.left_out?10:0));
    const credit=q.landBill===3, union=q.landBill===4, seed=q.landBill===6;
    const labor=layoffs?-5:q.hours?3:0;
    const tenantVote=q.publicHousing===2?-5:building||q.publicHousing===4?3:q.publicHousing===3?2:0;
    const farmJobs=building&&assigned(q)[0]===1;
    const pledge=q.landPromise&&q.landBill?(q.land===1?2:q.landPromiseOpposition?-2:-6):0;
    const farmUnion=union?7:seed?3:0;
    const sectors=[];
    function group(share,others){
      const ours=clamp(Math.round(share),1,94)*10;
      sectors.push([ours,...allocate(others,1000-ours)]);
    }
    group(factory(2)+2+labor+tenantVote,[2,8,11,conservatives/2,red*1.15]);
    group(factory(-5)-6+o+tenantVote+(q.publicHousing===5?6:0)+(q.strikeLaw===4?5:0),[5,14,10,conservatives*.7,red*.6]);
    group(village(4)+pledge+7+3*q.ruralBranch+farmUnion+(q.land===2?14:0)-(q.ruralPact?3:0),
      [25,12,6,conservatives*.8,red*.4]);
    group(village(-3)+pledge-6-2*q.ruralBranch+(credit?6:0)+(farmJobs?4:0)+(q.ruralPact?3:0)+(q.land===1?3:0)-(q.land===2?5:0),
      [63,16,4,conservatives,red*.04]);
    group(town-2+o-(second?q.repDebt:0)+(q.publicHousing===2?2:0),[13,22,11,conservatives*1.2,red*.2]);
    group(town+2+l+tenantVote+(q.constitutionBill===1?3:0),[6,20+(q.smuts===1?8:0),24+q.franchise*4,conservatives*.8,red*.4]);
    const relief=(q.publicWorks?(second?2:5):0)+(q.unionRelief?(second?2:5):0)
      +(q.strikeLaw===5?8:hiring?5:layoffs?-9:q.strikeLaw===3?3:q.strikeLaw===4?4:0)
      +(placingWorkers?6:building?3:0)+tenantVote;
    group(32+w+trust+relief+(campaign===1?3:0)-(q.banned?banBacklash:k),[3,8,7,conservatives,red*1.7]);
    const workers=allocate(sectors[0].map((_,i)=>sectors[0][i]*3+sectors[1][i]),1000);
    const groups=[workers,sectors[5],sectors[4],sectors[3],sectors[2],sectors[6]];
    for(const [g,row] of groups.entries()){
      const take=(from,to,share)=>{const n=Math.round(row[from]*share);row[from]-=n;row[to]+=n;};
      row.push(0,0,0,0);
      if(q.splitPolicy||q.step>=5||q.path||state.repStage){
        take(2,6,[.25,.34,.56,.51,.37,.26][g]+(q.splitPolicy===2?.1:q.splitPolicy===1?-.08:0));
      }
      take(4,7,clamp([.28,.42,.62,.54,.32,.36][g]+(q.churchPolicy===2?.1:0)+(q.augustTreaty?.09:0),.1,.9));
      if(q.augustTreaty&&row[6])take(2,6,.13);
      if(q.churchPolicy===2){take(0,7,[.02,.05,.07,.09,.03,.01][g]);take(0,3,.025)}
      if(q.churchPolicy===1)take(4,0,.09);
      if(q.schoolBill)take(4,0,.06);
      if(q.borderBill)take(6,0,.08);
      if(q.right_out){take(0,9,[.17,.21,.14,.06,.05,.11][g]);take(2,9,.08)}
      if(q.reliefBill&&[0,5].includes(g))take(9,0,.1);
      if(q.unityList){
        take(7,8,1);take(6,8,1);
        if(q.farmList)take(1,8,q.farmList===2?1:.45);
        if(q.churchList)take(4,8,1);
        if(q.repDebt>=3||q.order<3)take(0,8,.06);
      }
    }
    const across=names.map((_,i)=>groups.reduce((sum,row,g)=>sum+weights[g]*row[i],0));
    return {votes:allocate(across,1000),seats:allocate(across,200),groups};
  }
  function lists(q){
    const pressure=Number(!!q.coalitionRed)*2+Number(q.churchPolicy===2)+Number(q.repDebt>=3)+Number(q.order<4)+Number(q.repTrust<2)+Number(q.land===2)+Number(!!q.brokePact);
    q.unityList=Number(pressure>=2);
    const farms=q.land===1&&q.landBill!==5;
    q.farmList=!q.unityList||farms||q.ruralDeal===1?0:q.land===2||q.landBill===5?2:1;
    q.churchList=Number(q.unityList&&q.churchPolicy===2&&q.ruralDeal!==2);
  }
  function bloc(seats){
    const right=[1,4,6,7,8].filter(i=>seats[i]);
    return right.reduce((n,i)=>n+seats[i],0)>=101?right:[...right,2,3].filter(i=>seats[i]);
  }
  function checkPact(q,seats){
    q.redSeats=seats[0]+seats[5];
    q.redBlock=q.banned?1:!seats[5]?2:q.redSeats<101?3:q.officers===2?4:q.rolls===2?5:
      q.strikeLaw===2?6:relations(q)[5]<0?7:0;
  }
  function checkPartners(q){
    const scores=relations(q);
    q.radicalRefusal=q.rolls===2?1:scores[3]<=-2?2:0;
    q.karolyiRefusal=q.szeged_deal?1:scores[2]<=-2?2:0;
    q.farmRefusal=q.land===2?1:scores[1]<=-2?2:0;
    q.churchRefusal=q.right_out||q.right_strength<25?1:q.churchPolicy===2?2:scores[4]<1?3:0;
    q.nationalRefusal=q.augustTreaty?1:scores[6]<0?2:0;
    q.unionRefusal=q.coalitionRed||q.mayPolicy===3?1:scores[9]<0?2:0;
  }
  function restore(state){
    const q=state.qualities;
    for(const k of listFlags)if(q[k]==null)q[k]=0;
    if(q.returns&&q.hasFarm==null){
      const {seats}=JSON.parse(q.returns);
      q.hasFarm=Number(!!seats[1]);q.hasChurch=q.hasUnion=q.hasNational=0;
    }
    if(q.portfolios)assignPosts(q,assigned(q));
    if(q.sponsor==null)q.sponsor=0;
    if(q.cabinet&&q.cabinet!==6&&!q.portfolios){
      distribute(q,q.cabinet,partners[q.cabinet].filter(i=>offices[i]&&q[offices[i][0]+'Ours']));
    }
    if(q.repStage&&q.laborOurs==null)distribute(q,q.cabinet);
    if(state.sceneId==='assembly_vote'&&q.returns){
      checkPartners(q);
      checkPact(q,JSON.parse(q.returns).seats);
    }
  }
  function clearTalks(q){
    leaveTalks(q);q.pledges='[]';q.sponsor=0;q.lastSponsor=0;q.billAnswer=0;q.billFailed=0;q.rollSplit=0;q.portfolios='';
  }
  function count(q,year,campaign){
    const {votes,seats,groups}=forecast(q,year,campaign);
    clearTalks(q);
    const second=year===1922;
    const previous=second?JSON.parse(q.returns):null;
    q.pollOpen=0;q.pollYear=year;q.campaign=campaign;q.repStage=second?7:2;
    checkPact(q,seats);
    q.returns=JSON.stringify({votes,seats,groups,demographicVersion:2,prior:previous?.votes??null,priorSeats:previous?.seats??null});
    checkPartners(q);
    q.rightSeats=[1,4,6,7,8].reduce((n,i)=>n+seats[i],0);
    q.christianSeats=seats[0]+seats[4];q.nationalSeats=seats[0]+seats[6];q.unionSeats=seats[0]+seats[9];q.villageSeats=q.christianSeats+seats[1];
    q.hasFarm=Number(!!seats[1]);q.hasChurch=Number(!!seats[4]);q.hasNational=Number(!!seats[6]);q.hasUnion=Number(!!seats[9]);
    q.voteShare=votes[0]/10;q.ourSeats=seats[0];
    if(!second){q.firstSeats=q.ourSeats;q.firstVotes=q.voteShare;}
    q.previousCabinet=q.cabinet;q.cabinet=0;q.talks=0;distribute(q,0);
    q.majority=Number(q.ourSeats>=101);
    q.radSeats=seats[0]+seats[3];q.indSeats=seats[0]+seats[2];
    q.smallSeats=seats[0]+seats[1];q.liberalSeats=q.radSeats+seats[2];
    q.oppSeats=bloc(seats).reduce((n,i)=>n+seats[i],0);
    q.cabinetSeats=0;
  }
  const offices={
    1:['agriculture','Agriculture','Trade'],
    2:['foreign','Foreign Affairs','Justice'],
    3:['interior','Interior','Education'],
    5:['labor','Labor','Health']
  };
  function distribute(q,id,kept=[]){
    q.justiceLovaszy=q.educationHaller=q.healthGarami=0;
    const allies=partners[id]||[];
    const owners=posts.map(()=>0);
    for(const i of allies)owners[(first[i]+(kept.includes(i)?4:0))%posts.length]=i;
    q.farmMinister=Number(id!==6&&!!id&&owners[0]===1);q.foreignPartner=Number(owners[1]===2);q.interiorPartner=Number(owners[2]===3);
    q.portfolios=id&&id!==6?JSON.stringify(owners):'';
    for(const [key,[office]] of Object.entries(offices)){
      const i=Number(key);
      q[office+'Ours']=Number(!!id&&id!==6&&(!allies.includes(i)||kept.includes(i)));
    }
  }
  const posts=['Agriculture','Foreign Affairs','Interior','Labor','Trade','Justice','Education','Health'];
  const first={1:0,2:1,3:2,5:3,4:6,6:5,9:7};
  const dealKey=i=>({4:'churchDeal',6:'nationalDeal',9:'unionDeal'}[i]||offices[i][0]+'Deal');
  const bills={
    4:[
      ['Parish schools','We can get the parish teachers paid this winter if we let the priests keep the right to appoint them. Our teachers’ union objects.','We pay the arrears. Our teachers vote against the agreement.','We pay the teachers directly until Easter.'],
      ['Sunday work','We have been asked to close the shops on Sundays. Our members in the bakeries want the day off.','We win a day of rest for the shop assistants. Several shops stop selling bread on Sundays.','We keep the bakeries open until noon.']],
    6:[
      ['Refugee clerks','Our partners want us to find government posts for clerks who fled the border towns.','We take the clerks onto the payroll. We borrow to cover their first wages.','We give the clerks first refusal on vacancies.'],
      ['Border pensions','We have a list of railwaymen who lost their pensions when the frontier moved. Our partners want us to pay the arrears.','We reopen the pension books. We have to borrow to meet the first payment.','We start with the widows of railwaymen.']],
    9:[
      ['Union clinics','Our former comrades ask us to reopen the union clinics to men who have fallen behind on dues.','We cover the missing dues from the treasury. The clinics take the men back.','We admit the unemployed for the winter.'],
      ['Sickness pay','Our former comrades want us to extend sickness pay to casual workers.','We pay the first claims out of the treasury. The dockers rejoin our fund.','We begin with the men on the docks.']],
    1:[
      ['Farm debts','Szabó wants the county banks to wait until harvest before collecting debts. The treasury would cover the interest.','The banks put off the sales. We have to borrow to pay the interest.','Only farms facing a forced sale qualify. The county clerks have a queue outside their door.'],
      ['The grain tax','The Smallholders want the grain tax cut in half. The city bakeries buy flour with the proceeds.','The villages send us letters of thanks. Bread costs more in Budapest.','We exempt the smallest farms. The mills pay the difference.']],
    2:[
      ['The blockade','Károlyi wants the Allies to inspect our arms depots in exchange for coal. The garrison objects.','Coal trains arrive from the west. Two colonels refuse to let the inspectors in.','The Allies may inspect the freight yards. We pay for the first train in cash.'],
      ['The customs bill','Károlyi wants to lift duties on Austrian machinery. The men who build engines in Budapest have asked us to oppose him.','The mills order new engines from Vienna. The machine shops cut a shift.','We lift the duty on spare parts alone. The customs office needs more clerks.']],
    3:[
      ['The county police','Jászi wants elected county boards to hear complaints against the police. Several prefects threaten to resign.','The first hearings draw a crowd. Two prefects hand in their resignations.','The boards can hear complaints. The minister keeps the power to dismiss an officer.'],
      ['The village schools','Jászi asks the Assembly to pay for schoolbooks in the languages the children speak at home. The treasury has refused him twice.','The printers take on extra hands to fill the orders. We borrow to pay them.','The first books go to the youngest pupils. The other classes have to wait.']],
    5:[
      ['Factory committees','The KMP wants an elected committee in every factory to approve dismissals. The employers threaten to close their works.','The committees put the dismissed men back on the payroll. Some firms stop taking orders.','A committee can delay a dismissal for a fortnight. The unions must find work for the men in the meantime.'],
      ['Coal for the unemployed','The KMP wants the city to give free coal to every family out of work. The railways would have to release part of their winter stock.','The relief offices issue coal tickets. We buy more fuel for the railways on credit.','The city supplies the kitchens run by the unions. The men on relief take their dinners there.']]
  };
  const speakers={1:'Szabó',2:'Károlyi',3:'Jászi',5:'Kun',4:'Haller',6:'Lovászy',9:'Garami'};
  const billFor=(q,i)=>bills[i][Number(q.pollYear===1922)];
  const countPosts=(owners,i)=>owners.filter(x=>x===i).length;
  const assigned=q=>q.portfolios?JSON.parse(q.portfolios):[];
  function shares(q){
    const ids=[0,...partners[q.talks]],seats=JSON.parse(q.returns).seats;
    const n=allocate(ids.map(i=>seats[i]),posts.length);
    for(let j=0;j<n.length;j++)if(!n[j]){n[n.indexOf(Math.max(...n))]--;n[j]++;}
    return Object.fromEntries(ids.map((i,j)=>[i,n[j]]));
  }
  function proposal(q){
    if(q.draft)return JSON.parse(q.draft);
    const quota=shares(q),owners=posts.map(()=>0);
    for(const i of partners[q.talks])owners[first[i]]=i;
    for(const i of partners[q.talks]){
      for(const k of [(first[i]+4)%8,4,5,6,7,0,1,2,3]){
        if(countPosts(owners,i)>=quota[i])break;
        if(!owners[k])owners[k]=i;
      }
    }
    return owners;
  }
  function response(q){
    const owners=proposal(q),quota=shares(q),scores=relations(q);
    const requests=[],promises=[];let ok=owners.includes(0);
    if(!owners.includes(0))requests.push('Our executive refuses to join a cabinet without a ministry.');
    for(const i of partners[q.talks]){
      const n=countPosts(owners,i),missing=quota[i]-n,key=posts[first[i]],kept=owners[first[i]]!==i;
      const loss=Math.max(0,missing)+Number(kept);
      if(!n){
        ok=false;requests.push(speakers[i]+' refuses to join us without a ministry.');
      }else if(loss>1||(loss===1&&scores[i]<0)){
        ok=false;requests.push(speakers[i]+' insists on '+(quota[i]===1?'one ministry':quota[i]+' ministries')+', including '+key+'.');
      }else if(loss===1){
        promises.push(i);
        requests.push(speakers[i]+' will sign if we support the bill on '+billFor(q,i)[0].toLowerCase()+'.');
      }else requests.push(speakers[i]+' accepts our offer.');
    }
    return {owners,requests,promises,ok};
  }
  function submit(q){
    const offer=response(q);
    q.draft=JSON.stringify(offer.owners);
    q.offerStatus=offer.ok?(offer.promises.length?2:1):0;
  }
  function leaveTalks(q){q.draft='';q.talks=0;q.offerStatus=0;}
  function bargain(q){
    const {owners,promises,ok}=response(q);
    if(!ok)throw Error('Cabinet offer refused');
    const id=q.talks,quota=shares(q);
    for(const i of partners[id]){
      const key=dealKey(i);
      const loss=owners[first[i]]!==i;
      q[key]=clamp((q[key]||0)+(loss?-2:countPosts(owners,i)<quota[i]?-1:1),-4,2);
    }
    leaveTalks(q);
    form(q,id);
    assignPosts(q,owners);
    q.pledges=JSON.stringify(promises);
    q.sponsor=partners[id][0];
  }
  function assignPosts(q,owners){
    q.justiceLovaszy=Number(owners[5]===6);q.educationHaller=Number(owners[6]===4);q.healthGarami=Number(owners[7]===9);
    q.farmMinister=Number(owners[0]===1);q.foreignPartner=Number(owners[1]===2);q.interiorPartner=Number(owners[2]===3);
    q.portfolios=JSON.stringify(owners);
    for(const [i,[key]] of Object.entries(offices))q[key+'Ours']=Number(owners[first[i]]===0);
  }
  function withdraw(q,i){
    const seats=JSON.parse(q.returns).seats;
    if(q.cabinetSeats-seats[i]<101){losePartner(q);return;}
    q.cabinetSeats-=seats[i];q.repTrust--;
    const remaining=partners[q.cabinet].filter(p=>p!==i);
    q.cabinet=remaining.length?(({1:4,2:3,3:2,4:8})[remaining[0]]):1;
    const owners=assigned(q).map(p=>p===i?0:p);
    assignPosts(q,owners);
  }
  function decideBill(q,answer){
    const i=q.sponsor,year=q.pollYear,deal=dealKey(i);
    const pledged=JSON.parse(q.pledges).includes(i),next=partners[q.cabinet][1];
    const full=answer===1;q.billFailed=0;
    q[deal]=clamp((q[deal]||0)+(full?1:answer===2?-1:-2),-4,2);
    if(answer===3){
      q.repTrust--;q.left_dissent+=i===5?6:0;
      if(pledged){
        withdraw(q,i);
        q.billFailed=1;
      }
    }else{
      const cheap=assigned(q)[(first[i]+4)%8]===i;
      if(!full&&!cheap)q.order--;
      if(i===4){q.schoolBill=answer;if(year===1919){q.legitimacy++;if(full){q.workers--;q.repDebt++;}}else{q.workers++;if(full)q.order--;}}
      if(i===6){q.borderBill=answer;q.legitimacy++;if(full)q.repDebt++;}
      if(i===9){q.reliefBill=answer;q.workers+=full?2:1;if(full)q.repDebt++;}
      if(i===1){q.peasants+=full?2:1;if(full){if(year===1919)q.repDebt++;else q.workers-=2;}}
      if(i===2){q.entente+=full?2:1;if(year===1919){if(full){q.repSafety--;q.order++;}else q.repDebt++;}else if(full){q.workers-=2;q.order++;}}
      if(i===3){q.legitimacy+=full?2:1;if(full){if(year===1919)q.repSafety--;else{q.repDebt++;q.workers++;}}}
      if(i===5){q.workers+=full?2:1;q.kmp++;if(full){if(year===1919)q.order-=2;else q.repDebt++;}}
    }
    q.lastSponsor=i;q.billAnswer=answer;
    q.sponsor=next&&next!==i&&partners[q.cabinet].includes(next)?next:0;
    Caucus.settle(q);
  }
  function cabinetView(q,id,el,list){
    const box=$('<section class="cabinet-talks">').insertBefore(list);
    const line=t=>$('<p>').text(t).appendTo(box);
    const label=t=>$('<strong>').text(t).appendTo(box);
    if(id==='assembly_vote.talks_table'||id==='assembly_vote.reply'){
      const ids=[0,...partners[q.talks]],quota=shares(q),seats=JSON.parse(q.returns).seats;
      const owners=proposal(q);
      if(id==='assembly_vote.reply'){
        for(const msg of response(q).requests)line(msg);
        for(const i of ids)line(names[i]+': '+posts.filter((_,k)=>owners[k]===i).join(', '));
        return;
      }
      for(const i of ids.slice(1)){
        const n=quota[i];
        line(speakers[i]+' asks for '+(n===1?'one ministry':n+' ministries')+', including '+posts[first[i]]+'.');
        line(billFor(q,i)[1]);
      }
      const tally=$('<div class="cabinet-share">').appendTo(box);
      const update=()=>tally.text(ids.map(i=>names[i]+' ('+seats[i]+' seats): '+countPosts(owners,i)+' of 8').join(' · '));
      update();
      posts.forEach((post,k)=>{
        const row=$('<label>').appendTo(box);
        $('<span>').text(post).appendTo(row);
        const menu=$('<select>').appendTo(row);
        for(const i of ids)menu.append($('<option>').val(i).text(names[i]));
        const claimant=ids.slice(1).find(i=>first[i]===k);
        const note=claimant? $('<small class="portfolio-note" aria-live="polite">').appendTo(row):null;
        function priority(){
          if(!note)return;
          const refused=owners[k]!==claimant;
          const partner=names[claimant];
          note.toggleClass('at-risk',refused).text(refused
            ? 'Signing this deal will hurt our relations with the '+partner+'.'
            : 'The '+partner+' '+(claimant===2||claimant===5||claimant===6?'wants':'want')+' this post above all others.');
        }
        menu.val(owners[k]).on('change',()=>{owners[k]=Number(menu.val());q.draft=JSON.stringify(owners);update();priority()});
        priority();
      });
    }else if(id==='assembly_vote.ministry'){
      if(q.cabinet!==6){
        line('We have formed a government '+(partners[q.cabinet].length?'with '+partners[q.cabinet].map(i=>'the '+names[i]).join(' and '):'on our own')+'.');
        label('Ministries');
        for(const i of [0,...partners[q.cabinet]])line(names[i]+': '+posts.filter((_,k)=>assigned(q)[k]===i).join(', '));
      }
    }else if(id==='assembly_vote.partner_bill'){
      const i=q.sponsor,bill=billFor(q,i);
      label(bill[0]);line(bill[1]);
      if(JSON.parse(q.pledges).includes(i))line('We promised our votes in the cabinet talks. Our partners will call a vote of confidence if we oppose the bill.');
      else if([4,6,9].includes(i)&&assigned(q)[(first[i]+4)%8]===i)line('We can leave the details to our partners at '+posts[(first[i]+4)%8]+'.');
      else if(assigned(q)[(first[i]+4)%8]===i)line(['','The trade minister offers us the county offices to check the farm registers.','The justice minister has a narrower draft ready.','The education minister offers the use of the district offices.','','The health minister can put the union clinics at our disposal.'][i]);
    }else if(id==='assembly_vote.bill_result'){
      line(q.billAnswer===3?'Our deputies vote against the bill. '+speakers[q.lastSponsor]+' calls for a cabinet meeting.':billFor(q,q.lastSponsor)[q.billAnswer+1]);
      if(q.billFailed)line(q.cabinet===6?'We lose the confidence vote. Our ministers resign.':q.cabinet===1?'We still have a majority on our own.':'We still have a majority with the '+names[partners[q.cabinet][0]]+'.');
    }
  }
  function form(q,id,kept=[]){
    q.talks=0;
    distribute(q,id,kept);
    q.cabinet=id;if(q.pollYear===1919)q.firstCabinet=id;
    q.cabinetSeats=[0,q.ourSeats,q.radSeats,q.indSeats,q.smallSeats,q.liberalSeats,q.oppSeats,q.redSeats,q.christianSeats,q.nationalSeats,q.unionSeats,q.villageSeats][id];
    if(id===6)q.repTrust++;
    if(id===2||id===5){q.legitimacy++;q.left_dissent+=4;}
    if(id===3||id===5){q.repSafety++;q.entente++;q.left_dissent+=5;}
    if(id===4||id===11){q.peasants++;q.left_dissent+=8;}
    if(id===8||id===11){q.left_dissent+=7;q.order++;}
    if(id===9){q.entente--;q.right_dissent-=5;}
    if(id===10){q.workers++;q.left_dissent+=5;}
    if(id===7){q.coalitionRed=1;q.workers++;q.entente--;q.right_dissent+=12;q.left_dissent-=6;}
    if(id===1)q.repTrust++;
    Caucus.settle(q);
  }
  function losePartner(q){
    distribute(q,6);q.brokePact=1;q.cabinet=6;q.cabinetSeats=q.oppSeats;q.repTrust-=2;
  }
  function pledge(q,id){
    if(id===1)Caucus.react(q,-7,16,26);
    if(id===2)Caucus.react(q,-4,4,12);
    if(id===3)Caucus.react(q,8,-6,-12);
    q.pressPolicy=id;q.pressBreak=0;q.peaceDate='';
    if(id===1){
      q.entente=Math.max(0,q.entente-2);q.order++;q.legitimacy=Math.max(0,q.legitimacy-2);q.workers--;q.nationalDeal=(q.nationalDeal||0)+2;
      if([2,5,7].includes(q.cabinet))q.pressBreak=q.cabinet===7?5:3;
    }else if(id===2){
      q.entente=Math.max(0,q.entente-1);q.nationalDeal=(q.nationalDeal||0)+1;q.repTrust--;
    }else{
      q.workers=Math.min(10,q.workers+1);q.order=Math.max(0,q.order-1);q.nationalDeal=(q.nationalDeal||0)-2;
      if(q.cabinet===9)q.pressBreak=6;
    }
    if(q.pressBreak)withdraw(q,q.pressBreak);
    Caucus.settle(q);
  }
  function policy(q,stage,choice){
    const inOffice=q.cabinet!==6;
    if(inOffice){
      if(assigned(q)[0]===1&&((stage===4&&[1,3].includes(choice))||(stage===8&&choice===1)))q.repTrust++;
      if(q.cabinet===7&&!q.laborOurs&&choice===1&&(stage===5||stage===8))q.order++;
      if(assigned(q)[1]===2&&((stage===3&&choice===3)||(stage===9&&choice===3)))q.repSafety++;
      if(assigned(q)[2]===3&&((stage===6&&choice===1)||(stage===9&&choice===1)))q.repTrust++;
    }
    if(inOffice){
      const owner=assigned(q);
      if(stage===3&&q.cabinet===9){
        if(choice===5){q.nationalDeal--;q.repTrust--;}
        if(choice===3&&owner[5]===6){q.nationalDeal++;q.repTrust++;}
      }
      if(stage===5&&q.cabinet===10){
        if(choice===2){q.unionDeal-=2;q.repTrust--;}
        if(choice===5&&owner[7]===9){q.unionDeal++;q.workers++;}
      }
      if(stage===8&&(q.cabinet===8||q.cabinet===11)&&choice===1&&owner[6]===4){q.repTrust++;q.churchDeal++;}
      if(stage===8&&q.cabinet===10&&choice===2){q.unionDeal--;q.repTrust--;}
      if(stage===9&&q.cabinet===9&&[3,5].includes(choice)){q.nationalDeal--;q.repTrust--;}
    }
    const reactions={
      10:{2:[-6,12,10],3:[10,-9,-4]},
      3:{1:[8,-5,-8],2:[-8,18,27],3:[-4,4,9],4:[18,-5,-12],5:[-8,3,10]},
      4:{1:[-4,6,6],2:[18,-6,-12],4:[12,-6,-8],5:[-5,10,18]},
      5:{1:[6,-7,-6],2:[-6,23,30],3:[4,-10,-12],4:[21,-6,-15],5:[7,-8,-8]},
      6:{1:[8,-6,-12],2:[-7,18,24],3:[7,-6,-6]},
      8:{1:[6,-7,-8],2:[-7,19,22],3:[20,-8,-12],5:[8,-6,-7]}
    };
    const change=reactions[stage]?.[choice];if(change)Caucus.react(q,...change);
    q.repStage=stage;
    if(q.cabinet===7&&choice===2&&[3,5,6,8].includes(stage)){
      q.redBreak=stage;
      if(q.ourSeats>=101){q.cabinet=1;distribute(q,1);q.cabinetSeats=q.ourSeats;q.repTrust--;}
      else losePartner(q);
    }
    if(stage===10){
      q.constitutionBill=choice;
      if(choice===1){q.legitimacy++;q.repTrust++;q.repSafety--;}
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
      q.landPromiseOpposition=Number(!inOffice);
      if(choice===1){q.land=1;q.peasants+=3;q.repDebt++;q.workers--;}
      if(choice===2){q.land=2;q.workers+=2;q.peasants-=2;q.order++;
        if(q.cabinet===4||q.cabinet===11){q.farmExit=1;withdraw(q,1);}}
      if(choice===3){q.order+=2;q.peasants++;q.repDebt++;}
      if(choice===4){q.peasants+=2;q.ruralBranch=1;q.order--;}
      if(choice===5){q.order++;q.peasants-=2;q.repTrust--;}
      if(choice===6){q.peasants++;q.ruralBranch=1;q.workers--;q.order++;}
    }
    if(stage===5){
      q.strikeLaw=choice;
      if(choice===1){q.workers+=3;q.repDebt++;q.order--;}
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
        if(q.cabinet===2||q.cabinet===5){q.rollSplit=1;withdraw(q,3);}}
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
      if(q.cabinet===6&&q.rightSeats>=101&&q.unityList&&q.officers===2){q.monarchy=1;q.repSafety-=2;}
      q.presidentVote=choice;
      if(choice===1){q.repSafety+=q.army>=6?2:1;q.repTrust--;q.order--;}
      if(choice===2){q.repSafety+=q.workers>=8?2:0;q.order-=2;q.kmp++;}
      if(choice===3){q.repSafety+=q.entente>=5?1:-1;q.repTrust++;q.legitimacy++;}
      if(choice===4){q.repSafety+=q.order>=4?2:0;q.order--;}
      if(choice===5){q.repSafety+=q.entente>=5?2:0;q.legitimacy--;}
      const safe=q.repSafety-(q.pressPolicy===1?1:0)+(q.repTrust>=3?1:0)-(q.order<3?1:0);
      const partnersLost=inOffice&&q.cabinet!==1&&(q.repTrust<1||(q.repDebt>=4&&q.order<2));
      q.budgetCause=partnersLost?(q.repDebt>=4&&q.order<2?1:3):0;
      q.withdrawnSeats=partnersLost?Math.max(0,q.cabinetSeats-q.ourSeats):0;
      q.budgetBreak=Number(partnersLost);
      q.budgetVotes=!inOffice?0:partnersLost?q.ourSeats:Math.max(q.ourSeats,q.cabinetSeats||0);
      q.repEnd=safe<1?1:!inOffice?2:q.budgetVotes<101?3:q.ourSeats>=101?4:5;
      if(q.repEnd===4&&partnersLost){
        q.cabinet=1;q.cabinetSeats=q.ourSeats;distribute(q,1);
      }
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
    let svg='<svg viewBox="0 0 400 204" class="hemicycle" role="img" aria-label="'+labels.map((n,i)=>counts[i]?n+' '+counts[i]:null).filter(Boolean).join(', ')+'">';
    for(const i of (council?[1,0]:[5,0,9,3,2,6,1,4,7,8].filter(i=>counts[i]))){
      svg+='<g fill="'+colors[i]+'"'+(i===0?' stroke="#270e09" stroke-width="1.25"':'')+'><title>'+labels[i]+' ('+counts[i]+')</title>';
      for(const {x,y} of spots.splice(0,counts[i]))svg+='<circle cx="'+x.toFixed(2)+'" cy="'+y.toFixed(2)+'" r="'+radius+'"/>';
      svg+='</g>';
    }
    return svg+'</svg>';
  }
  function showResults(state,opts){
    const q=state.qualities,id=state.sceneId;
    if(id&&id.startsWith('assembly_vote.')){
      const el=$('#content'),list=el.find('ul.choices').last();
      el.find('.cabinet-talks').remove();
      if(list.length)cabinetView(q,id,el,list);
      return;
    }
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
      if(i>=votes.length)continue;
      if(!votes[i]&&!prior?.[i]&&!(i===5&&q.banned))continue;
      const row=$('<tr>').appendTo(body);
      row.append($('<th scope="row">').append(swatch(colours[i]),document.createTextNode(names[i])));
      row.append($('<td>').text((votes[i]/10).toFixed(1)+'%'));
      if(prior)row.append($('<td>').text(difference((votes[i]-(prior[i]||0))/10,1)));
      row.append($('<td>').text(seats[i]));
      if(prior){
        const before=priorSeats?.[i]??(priorSeats?0:null)??(i===0?q.firstSeats:null);
        row.append($('<td>').text(before==null?'N/A':difference(seats[i]-before,0)));
      }
    }
    if(q.banned)box.append('<small>The KMP was barred from the election.</small>');
    heading.after(box);
    const deals={socialists:7,radicals:2,independence:3,farms:4,october:5,christian:8,national:9,unions:10,village:11};
    const pacts=$('<section class="pacts"><p><strong>Potential coalitions:</strong></p></section>');
    function composition(el,ids){
      ids.forEach((i,n)=>{
        if(n)el.append(document.createTextNode(' + '));
        el.append($('<strong>').css('color',ink[i]).attr('title',names[i]).text(brief[i]));
      });
      return el;
    }
    const items=list.children('li');
    opts.forEach((choice,index)=>{
      const key=choice.id.split('.').pop();
      const deal=deals[key];
      if(!deal&&key!=='oppose')return;
      const label=deal?cabinets[deal]:q.rightSeats>=101?'The Right':'Non-socialist bloc';
      const parties=deal?[0,...partners[deal]]:bloc(seats);
      const total=parties.reduce((n,i)=>n+seats[i],0);
      const pct=total/2+'%';
      const pact=$('<p>').text(label+' (');
      composition(pact,parties).append(document.createTextNode('): '+pct));
      if(parties.every(i=>seats[i]>0))pacts.append(pact);
      const entry=items.eq(index);
      if(entry.find('.coalition-total').length)return;
      const sub=entry.find('.subtitle').first();
      const line=sub.length?sub:$('<div class="subtitle">').appendTo(entry);
      const why=choice.canChoose?'':line.text().trim().replace(/\s+/g,' ');
      composition(line.empty().addClass('coalition-total'),parties)
        .append(document.createTextNode(' ('+total+' seats, '+pct+')'+(why?' - '+why:'')));
    });
    if(pacts.children('p').length>1)list.before(pacts);
  }
  const partyNotes=[
    'The MSZDP draws much of its support from the trade unions.',
    'Szabó wants the estates divided into family farms.',
    'Károlyi wants a parliamentary republic and an agreement with the Entente.',
    'Jászi favors a secret ballot and equal rights for the nationalities.',
    'The Christian Social People’s Party defends parish schools and supports social insurance.',
    'Kun wants the workers’ councils to govern Hungary.',
    'Lovászy opposes territorial concessions and wants a stronger army.',
    'The Party of National Union defends the estates and wants the monarchy back.',
    'Bethlen has brought the opposition together on a common list.',
    'The former MSZDP right wing stands on its own union ticket.'
  ];
  const order=[0,5,9,3,2,6,1,4,7,8];
  function visible(q,i){
    if(i===9)return !!q.right_out;
    if(i===8)return !!q.unityList;
    if(i===7)return !q.unityList;
    if(i===6)return !q.unityList&&(q.splitPolicy||q.step>=5||q.path||q.repStage);
    if(i===1)return q.farmList!==2;
    if(i===4)return !q.churchList;
    return true;
  }
  const party=i=>$('<span class="party-name">').text(names[i]).attr('title',partyNotes[i]);
  const partners=[[],[],[3],[2],[1],[2,3],[],[5],[4],[6],[9],[1,4]];
  function politics(q,el){
    if(merged(q)){
      el.append('<h1>Governing Council</h1>');
      el.append($('<p>').text('Social Democrats and Communists now belong to the same party.'));
      return;
    }
    const scores=relations(q);
    const leaders=[
      null,['Agrarianism','Szabó'],['Liberal Republicanism','Károlyi'],
      ['Social Liberalism','Jászi'],['Social Catholicism','Haller'],['Communism','Kun'],
      ['National Liberalism','Lovászy'],['Monarchism','Bethlen'],
      ['National Conservatism','Bethlen'],['Reformist Social Democracy','Garami']
    ];
    const section=$('<section class="party-leaders"><h1>Party leadership</h1></section>');
    el.append('<h1>Party relations</h1>');
    for(const i of order.slice(1)){
      if(!visible(q,i))continue;
      if(i===5&&!hasKMP(q))continue;
      const text=i===5&&barred(q)?'banned':rank(scores[i]);
      el.append($('<p>').append(party(i),document.createTextNode(': '+text)));
      const [ideology,leader]=leaders[i];
      section.append($('<p>').append(party(i).css({color:ink[i],fontWeight:'bold'}),document.createTextNode(': '+ideology+' ('+leader+')')));
    }
    el.append(section);
  }
  const voters=['Workers','New Middle Class','Petty Bourgeoisie','Rural','Landless Peasants','Unemployed'];
  const ink=['#b20f17','#356b32','#286497','#876305','#28231f','#760006','#674683','#80522b','#39454d','#a33861'];
  const brief=['MSZDP','Smallholders','Independence (1848)','Radicals','Christian Social','KMP','Independence','National Union','Unity','Independent Socialists'];
  function returnsList(el,votes,parties){
    for(const i of parties){
      const value=(votes[i]/10).toFixed(1)+'%';
      el.append($('<p class="party-result">').append(
        $('<strong>').text(names[i]+': ').css('color',ink[i]).attr('title',partyNotes[i]),document.createTextNode(value)));
    }
  }
  function breakdown(el,groups,parties){
    el.append('<p><strong>Detailed results for each demographic</strong></p>');
    groups.forEach((values,g)=>{
      const p=$('<p class="voter-group">').appendTo(el);
      p.text(voters[g]+': ');
      p.append(document.createTextNode(parties.map(i=>brief[i]+' '+values[i]/10+'%').join(', ')));
    });
  }
  function polls(q,el){
    const year=q.pollYear?1922:1919;
    const {votes,groups}=forecast(q,year);
    const parties=order.filter(i=>visible(q,i)&&(i!==5||hasKMP(q)&&!barred(q)));
    el.append('<h1>Projected results</h1><p>If we voted today</p>');
    returnsList(el,votes,parties);
    if(hasKMP(q)&&barred(q))el.append('<p>The KMP is banned.</p>');
    breakdown(el,groups,parties);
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
      head(q.peaceDate||dates[q.repStage]);
      if(q.repEnd===1){line('The Assembly has been dissolved.');return true;}
      if(q.repEnd===3)line('A caretaker government holds office.');
      if(q.repEnd>=3&&q.budgetVotes!=null)line('Budget: '+q.budgetVotes+' votes in favor (101 needed).');
      else line('MSZDP: '+(q.cabinet===6?'in opposition':q.cabinet?'in government':q.pollOpen?'campaigning':'in talks'));
      if(q.repEnd!==3&&q.cabinet&&q.cabinet!==6)line('Cabinet: '+cabinets[q.cabinet]+' ('+q.cabinetSeats+' seats)');
      if(q.cabinet===6)line(q.rightSeats>=101?'Right-wing majority: '+bloc(JSON.parse(q.returns).seats).map(i=>names[i]).join(', '):q.oppSeats>=101?'A non-socialist majority governs.':'A minority ministry holds office.');
      if(q.repEnd!==3&&q.cabinet&&partners[q.cabinet].length){
        const scores=relations(q);
        const weakest=Math.min(...partners[q.cabinet].map(i=>scores[i]));
        const strain=(q.repDebt>=3?1:0)+(q.order<3?1:0)+(q.repTrust<1?1:0);
        line('Coalition dissent: '+['very low','low','medium','high','very high'][clamp(2-weakest+strain,0,4)]);
      }
      line('Internal dissent: '+window.dendryUI.dendryEngine._getQDisplay(q.dissent_percent,'dissent'));
      if(!q.repEnd&&q.cabinet&&q.cabinet!==6){
        head('Ministries');
        const owners=assigned(q);
        for(const i of [0,...partners[q.cabinet]])line(names[i]+': '+posts.filter((_,k)=>owners[k]===i).join(', '));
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
      if(q.ratified&&!q.peaceDate){head('Frontiers');el.append(window.Line.peaceMap(q))}
      head('Public support');
      const rating=n=>window.dendryUI.dendryEngine._getQDisplay(n,'level');
      line('Labor support: '+rating(q.workers));line('Peasant support: '+rating(q.peasants));line('Public order: '+rating(q.order));
      head('Republic');if(q.reduction)line('Reserves: disbanded');if(q.augustTreaty)line('Reserves: '+(q.reservePermit?'one brigade authorized':'call-up suspended'));line('Treasury: '+(q.repDebt>=3?'in arrears':q.repDebt?'borrowing':'balanced'));
      line('Army loyalty: '+(q.repSafety>=3?'firm':q.repSafety>=1?'uncertain':'poor'));
      return true;
    }
    return false;
  }
  return {pledge,lists,reset,local,congress,chair,open,count,form,bargain,submit,leaveTalks,decideBill,policy,panel,showResults,forecast,merged,restore};
})();
