import test from 'node:test';
import assert from 'node:assert/strict';
import {SITE_NARRATION_CUES, assembleSiteNarration} from '../src/sites/narration';
import {SITES_FRAMES} from '../src/sites/storyboard';
import {sitesMusicVolume} from '../src/sites/SitesAd';
import {readFile} from 'node:fs/promises';
import {readPcmWav} from '../scripts/pcm';
import {SITE_NARRATION_SOURCE} from '../src/sites/narration';

test('a locução aprovada percorre o comercial sem falas sobrepostas ou fora do vídeo', () => {
  assert.equal(SITE_NARRATION_CUES.length,8);
  assert.match(SITE_NARRATION_CUES[0].text,/Seu negócio precisa aparecer/);
  assert.match(SITE_NARRATION_CUES.at(-1)!.text,/Peça seu site à Teslinha Suporte\. Chame no WhatsApp/);
  assert.ok(SITE_NARRATION_CUES.at(-1)!.to<SITES_FRAMES);
  for(let i=1;i<SITE_NARRATION_CUES.length;i++)assert.ok(SITE_NARRATION_CUES[i].from>=SITE_NARRATION_CUES[i-1].to);
  assert.doesNotMatch(SITE_NARRATION_CUES.map(c=>c.text).join(' '),/Miny|pagamento único|domínio|hospedagem|link da bio/i);
});

test('a montagem preserva toda a fala e mantém 41 segundos de áudio', () => {
  const clips=[new Int16Array([100,200,300]),new Int16Array([400,500])];
  const cues=[{id:'a',from:10,to:20,text:'A'},{id:'b',from:30,to:40,text:'B'}];
  const mixed=assembleSiteNarration(cues,clips,30);
  assert.equal(mixed.length,1230);
  assert.deepEqual([...mixed.slice(10,13)],[100,200,300]);
  assert.deepEqual([...mixed.slice(30,32)],[400,500]);
  assert.equal(mixed[20],0);
  assert.throws(()=>assembleSiteNarration(cues,[new Int16Array(11),clips[1]],30),/excede a janela/i);
});

test('a música reduz durante a fala e permanece audível sem locução', () => {
  assert.equal(sitesMusicVolume(600,false),0.55);
  assert.ok(sitesMusicVolume(600,true)<=0.16);
  assert.ok(sitesMusicVolume(820,true)>sitesMusicVolume(600,true));
  assert.equal(sitesMusicVolume(0,true),0);
  assert.equal(sitesMusicVolume(1229,true),0);
});

test('o WAV final tem 41 segundos e todas as oito falas audíveis', async () => {
  const wav=readPcmWav(await readFile(`public/${SITE_NARRATION_SOURCE}`));
  assert.equal(wav.sampleRate,48000);
  assert.equal(wav.samples.length,41*wav.sampleRate);
  for(const cue of SITE_NARRATION_CUES) {
    const start=Math.round(cue.from/30*wav.sampleRate),end=Math.round(cue.to/30*wav.sampleRate);
    const samples=wav.samples.subarray(start,end);
    const rms=Math.sqrt(samples.reduce((sum,v)=>sum+v*v,0)/samples.length);
    assert.ok(rms>200,`${cue.id} inaudível: ${rms.toFixed(1)}`);
  }
});
