// Kopiert die Spieldateien nach www/ – von dort packt Capacitor sie in die Android-App.
import {rmSync,mkdirSync,cpSync,readdirSync} from 'node:fs';
const out='www';
rmSync(out,{recursive:true,force:true});mkdirSync(out);
const keep=f=>/\.(html|js|svg|png|webmanifest)$/.test(f)&&!['sw.js'].includes(f);
for(const f of readdirSync('.'))if(keep(f))cpSync(f,`${out}/${f}`);
cpSync('fonts',`${out}/fonts`,{recursive:true});
console.log('www/ bereit:',readdirSync(out).join(', '));
