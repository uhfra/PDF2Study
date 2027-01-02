import test from 'node:test';
import assert from 'node:assert/strict';
import {cpSync, copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {spawnSync} from 'node:child_process';

test('standalone build rejects missing or repeated template placeholders', t=>{
  const dir=mkdtempSync(join(tmpdir(),'pdf2study-build-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  cpSync('src',join(dir,'src'),{recursive:true});
  copyFileSync('LICENSE',join(dir,'LICENSE'));
  const template=readFileSync('src/index.html','utf8');
  const path=join(dir,'src','index.html');
  const build=resolve('build.mjs');
  for (const marker of ['/*THEME*/','LICENSES_HERE','/*BUNDLE*/']) {
    for (const replacement of ['',marker+' '+marker]) {
      writeFileSync(path,template.replace(marker,replacement));
      const result=spawnSync(process.execPath,[build],{cwd:dir,encoding:'utf8'});
      assert.ifError(result.error);
      assert.equal(result.status,1,`Build accepted a missing or repeated ${marker}`);
      assert.ok(result.stderr.includes('Expected exactly one '+marker));
    }
  }
});
