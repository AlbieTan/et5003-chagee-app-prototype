import {spawn} from 'node:child_process';
import {once} from 'node:events';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const child=spawn(process.execPath,[path.join(root,'serve-preview.mjs'),'4191'],{cwd:root,stdio:['ignore','pipe','pipe']});
const timeout=setTimeout(()=>{child.kill();console.error('Prebuilt preview did not start.');process.exitCode=1;},10000);
try{
 await once(child.stdout,'data');
 const base='http://127.0.0.1:4191';
 const home=await fetch(base);assert.equal(home.status,200);assert.match(await home.text(),/CHAGEE/);
 const hero=await fetch(base+'/assets/concepts/atelier-pairing.png');assert.equal(hero.status,200);assert.equal(hero.headers.get('content-type'),'image/png');
 const post=await fetch(base,{method:'POST',body:'demo'});assert.equal(post.status,405);
 const missing=await fetch(base+'/assets/not-a-real-file.png');assert.equal(missing.status,404);
 console.log('Prebuilt preview checks passed: HTML, bundled image, non-writing boundary, missing-asset response.');
}finally{clearTimeout(timeout);child.kill();}
