import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';

const require = createRequire(import.meta.url);
const dist = dirname(require.resolve('pdfjs-dist/package.json'));
const read = file => readFileSync(file, 'utf8');
const template = read('src/index.html');
for (const marker of ['/*THEME*/', 'LICENSES_HERE', '/*BUNDLE*/']) {
  if (template.split(marker).length !== 2) {
    throw new Error('Expected exactly one '+marker+' placeholder in src/index.html');
  }
}
const readModule = file => readFileSync(join(dist,'legacy','build',file)).toString('base64');
const licenses = read('LICENSE')+'\nPDF.js by Mozilla Foundation\n'+read(join(dist,'LICENSE'));
const reader = `
let readerPromise;
function moduleURL(data) {
  const blob = new Blob([Uint8Array.from(atob(data), c=>c.charCodeAt(0))],{type:'text/javascript'});
  return URL.createObjectURL(blob);
}
function loadReader() {
  if (!readerPromise) {
    readerPromise = import(moduleURL('${readModule('pdf.min.mjs')}')).then(pdfjs=>{
      pdfjs.GlobalWorkerOptions.workerSrc = moduleURL('${readModule('pdf.worker.min.mjs')}');
      return pdfjs;
    });
  }
  return readerPromise;
}`;
// Concatenate the local modules in dependency order for file:// use.
const inline=name=>read('src/'+name+'.mjs').replace(/^import [^\n]+;[ \t]*$/gm,'');
const bundle = ['study','deck','review','editor'].map(inline).concat(reader,inline('app')).join('\n');
if (/<\/script/i.test(bundle)) throw Error('Unexpected HTML closing tag in JavaScript');
const result = template
  .replace('/*THEME*/',()=>read('src/theme.css'))
  .replace('LICENSES_HERE',()=>licenses.replaceAll('&','&amp;').replaceAll('<','&lt;'))
  .replace('/*BUNDLE*/',()=>bundle);
mkdirSync('dist',{recursive:true});
writeFileSync('dist/PDF2Study.html',result);
console.log('Built dist/PDF2Study.html');
