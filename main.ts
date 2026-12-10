f=require('fs'),p='/input/',[i]=f.readdirSync(p),f.writeFileSync('/output/'+i.slice(0,-2)+'out',(f.readFileSync(p+i)+'').replace(/.*\n/,'').replace(/(.)\1*/g,s=>s.length+s[0]))
