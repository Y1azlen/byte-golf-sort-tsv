g=a=>a.split('\t')[1]||'';d=(''+require('fs').readFileSync(0)).trimEnd();d&&console.log(d.split('\n').sort((a,b)=>g(a).localeCompare(g(b),0,{numeric:1})).join('\n'))
