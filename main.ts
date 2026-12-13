f=require('fs')
e=process.env
i=e.MAKEFUN_INPUT_DIR||'/input'
o=e.MAKEFUN_OUTPUT_DIR||'/output'
n=f.readdirSync(i)[0]
s=''+f.readFileSync(i+'/'+n)
s=s.replace(/(.)\1*/g,m=>m.length+m[0]).replace(/.*\n/,'')
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',s)
