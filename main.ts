const fs=require('fs'),f=fs.readdirSync('/input').find(x=>x.endsWith('.in'));
let rows=fs.readFileSync('/input/'+f,'utf8').replace(/\n$/,'').split('\n');
if(rows.length==1&&rows[0]=='')rows=[];
const key=r=>r.split('\t')[1]||'',dig=c=>c>='0'&&c<='9';// exact numeric-aware order
function cmp(a,b){let i=0,j=0;while(i<a.length&&j<b.length){
 if(dig(a[i])&&dig(b[j])){let x=i,y=j;while(dig(a[x]))x++;while(dig(b[y]))y++;
  let p=a.slice(i,x).replace(/^0+/,''),q=b.slice(j,y).replace(/^0+/,'');
  if(p.length!=q.length)return p.length-q.length;if(p!=q)return p<q?-1:1;i=x;j=y;}
 else{if(a[i]!=b[j])return a.charCodeAt(i)-b.charCodeAt(j);i++;j++;}}
 return (i<a.length)-(j<b.length);}
rows.sort((a,b)=>cmp(key(a),key(b)));
fs.mkdirSync('/output',{recursive:true});
fs.writeFileSync('/output/'+f.replace(/\.in$/,'.out'),rows.join('\n')+(rows.length?'\n':''));
