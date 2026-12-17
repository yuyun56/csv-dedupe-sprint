import {readFileSync,readdirSync,writeFileSync,mkdirSync} from 'fs';
let buf,fromFile='';
try{buf=readFileSync(0);}catch{buf=Buffer.alloc(0);}
if(!buf.length){try{const f=readdirSync('/input').filter(x=>x.endsWith('.in')).sort()[0];if(f){fromFile=f;buf=readFileSync('/input/'+f);}}catch{}}
let s=buf.toString('latin1');
if(s.includes('\r'))s=s.replace(/\r\n/g,'\n');
if(s.endsWith('\n'))s=s.slice(0,-1);
let out='';
if(s.length){
  const lines=s.split('\n'),seen=new Set([lines[0]]),keep=[lines[0]];
  for(let i=1;i<lines.length;i++){
    const line=lines[i],size=seen.size;
    seen.add(line);
    if(seen.size!==size)keep.push(line);
  }
  out=keep.join('\n')+'\n';
}
if(fromFile){try{mkdirSync('/output',{recursive:true});writeFileSync('/output/'+fromFile.slice(0,-3)+'.out',out,'latin1');}catch{}}
process.stdout.write(Buffer.from(out,'latin1'));
