const csso=require('csso'),fs=require('fs');
for(const n of ['style','master-layout','legal','project']){const r=csso.minify(fs.readFileSync(n+'.css','utf8'),{restructure:false}).css;fs.writeFileSync(n+'.min.css',r);console.log(n,fs.statSync(n+'.css').size,'->',r.length)}
