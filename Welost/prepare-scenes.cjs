
const fs = require('node:fs');
const path = require('node:path');
const compiler = require(process.env.RED_HUNGARY_COMPILER || 'dendrynexus/lib/parsers/compiler');
const compile = compiler.compileGame;
function librarySource(text) {
  const topics=[],gallery=[];
  for (const line of text.split(/\r?\n/)) {
    if (line.startsWith('= ')) {
      topics.push([line.slice(2),[]]);gallery.push({});
    } else if (line.startsWith('**')) {
      const m=line.match(/^\*\*(.+?)\*\* (.+)$/);
      if (!m) throw Error('Invalid library entry: '+line);
      topics.at(-1)[1].push(m.slice(1));
    } else if (line.startsWith('# Picture: ')) {
      gallery.at(-1)[topics.at(-1)[1].length-1]=line.slice(11).split(' | ');
    } else if (line.trim()&&!line.startsWith('title:')) throw Error('Unknown library line: '+line);
  }
  if (!topics.length) throw Error('Empty library');
  return '/* LIBRARY */ const topics='+JSON.stringify(topics)+';\n const gallery='+JSON.stringify(gallery)+';\n/* END_LIBRARY */';
}
function expandSections(file) {
  const kind = file.name.endsWith('.qdisplay.dry') ? 'Display' : 'Scene';
  const text = file.contents.toString();
  const parts = text.split(new RegExp('^# '+kind+': ([a-zA-Z0-9_]+)[ \\t]*\\r?\\n','gm'));
  if (parts.length === 1) return [file];
  if (parts[0].trim()) throw Error('Text before first section in '+file.name);
  const ext = kind === 'Display' ? '.qdisplay.dry' : '.scene.dry';
  const result = [];
  for (let i=1; i<parts.length; i+=2) {
    const name = path.join(path.dirname(file.name),parts[i]+ext);
    const contents = parts[i+1];
    if (!contents.trim()) throw Error('Empty section '+parts[i]+' in '+file.name);
    result.push({...file,name,contents});
  }
  return result;
}
compiler.compileGame = function(files, callback) {
  files = files.flatMap(expandSections);
  const rules=[];
  const special=name=>files.find(f=>path.basename(f.name)===name+'.scene.dry');
  const root=special('root'),credits=special('credits'),library=special('library');
  const ui=path.join(__dirname,'out/html/game.js');
  const oldUI=fs.readFileSync(ui,'utf8');
  const lib=librarySource(library.contents.toString());
  if(!oldUI.includes('/* LIBRARY */'))throw Error('Missing library in game.js');
  const newUI=oldUI.replace(/\/\* LIBRARY \*\/[\s\S]*?\/\* END_LIBRARY \*\//,()=>lib);
  root.contents=root.contents.toString().replace(/^# Picture credits$/m,()=>credits.contents.toString().trimEnd()+'\n');
  files=files.filter(f=>f!==credits&&f!==library);
  const copy = {};
  const seen = new Set();
  for (const file of files) {
    file.name = file.name.replaceAll('\\','/');
    const original = file.name;
    const [text,rule] = file.contents.toString().split(/^# Decision rules\r?$/m);
    const id = text.match(/^# Scene ID: (\w+)\s*$/m)?.[1];
    if (!id) continue;
    if (seen.has(id)) throw Error('Duplicate scene ID in '+original);
    seen.add(id);
    file.name = file.name.replace(/[^/]+\.scene\.dry$/,id+'.scene.dry');
    if (!/^step\d+$/.test(id)) continue;
    if(rule)rules[Number(id.slice(4))]=rule.trim();
    const entries = copy[id] = {};
    for (const [,key,value] of text.matchAll(/^# ([A-Za-z][\w]*): ([^\r\n]+)/gm)) {
      if (Object.hasOwn(entries,key)) throw Error('Duplicate '+key+' in '+original);
      entries[key]=value.trim();
    }
    if (!entries.Heading || !entries.Story) throw Error('Missing Heading or Story in '+original);

    file.contents=text.replace(/^= \[Heading\]$/m,()=> '= '+entries.Heading)
      .replace(/^title: \[Heading\]$/m,()=> 'title: '+entries.Heading)
      .replace(/^\[Story\]$/m,'DispatchText')
      .replace(/^- @a(\d+): \[Choice_\d+\]$/gm,(_,i)=>'- @a'+i+': Motion'+i);
  }
  const dest=path.join(__dirname,'out/html/danube.js');
  const old=fs.readFileSync(dest,'utf8');
  for(let i=0;i<26;i++)if(!rules[i])throw Error('Missing decision rules for step'+i);
  if(!old.includes('/* DECISIONS */'))throw Error('Missing decisions in danube.js');
  const source=old.replace(/\/\* DECISIONS \*\/[\s\S]*?\/\* END_DECISIONS \*\//,
    ()=> '/* DECISIONS */\n'+rules.join(',\n')+'\n/* END_DECISIONS */');
  const slot=/\/\* SCENE_TEXT \*\/[\s\S]*?\/\* END_SCENE_TEXT \*\//;
  if(!slot.test(source))throw Error('Missing story section in danube.js');
  for(const [,id,key] of source.replace(slot,'').matchAll(/story\.(step\d+)\.(\w+)/g)){
    if(!copy[id]?.[key])throw Error('Missing '+key+' for '+id);
  }
  for (const [,id,key,token] of source.replace(slot,'').matchAll(/story\.(step\d+)\.(\w+)\.replace\('(\{\w+\})'/g)) {
    if (!copy[id][key].includes(token)) throw Error('Missing '+token+' in '+id+' '+key);
  }
  for (const key of ['Story_6','Story_7']) {
    for (const token of ['{home}','{away}']) {
      if (!copy.step26[key].includes(token)) throw Error('Missing '+token+' in the federal election, '+key);
    }
  }
  for (const key of ['Story_5','Story_6']) {
    if (!copy.step21[key].includes('{places}')) throw Error('Missing {places} in the second invitation, '+key);
  }
  const json=JSON.stringify(copy).replace(/</g,'\\u003c');
  const generated=source.replace(slot,()=> '/* SCENE_TEXT */const story='+json+';/* END_SCENE_TEXT */');
  const {Script}=require('node:vm');
  new Script(generated,{filename:dest});
  new Script(newUI,{filename:ui});
  return compile.call(this,files,function(err,game){
    if(!err && generated!==old)fs.writeFileSync(dest,generated);
    if(!err && newUI!==oldUI)fs.writeFileSync(ui,newUI);
    callback(err,game);
  });
};

