import test from 'node:test';
import assert from 'node:assert/strict';
import {SITES_FPS, SITES_FRAMES, SITE_SCENES, findSiteScene, getSceneProgress} from '../src/sites/storyboard';

test('a vitrine cobre os 41 segundos sem lacunas e preserva os cortes da referência', () => {
  assert.equal(SITES_FPS, 30);
  assert.equal(SITES_FRAMES, 1230);
  assert.equal(SITE_SCENES.length, 16);
  assert.equal(SITE_SCENES[0].start, 0);
  assert.equal(SITE_SCENES.at(-1)?.end, 1230);
  for (let i = 1; i < SITE_SCENES.length; i++) assert.equal(SITE_SCENES[i].start, SITE_SCENES[i-1].end);
  for (let frame = 0; frame < SITES_FRAMES; frame++) assert.ok(findSiteScene(frame), `quadro ${frame} sem cena`);
});

test('a vitrine identifica exemplos e termina com a chamada aprovada', () => {
  const demos = SITE_SCENES.filter(scene => scene.kind === 'showcase');
  assert.equal(demos.length, 8);
  for (const scene of demos) assert.equal(scene.notice, 'Exemplo demonstrativo');
  assert.equal(SITE_SCENES.at(-1)?.headline, 'Peça seu site à Teslinha Suporte');
  assert.equal(SITE_SCENES.at(-1)?.contact, '(11) 91024-6542');
});

test('o progresso de uma cena respeita os limites dos cortes', () => {
  const scene = SITE_SCENES[5];
  assert.equal(getSceneProgress(scene.start - 1, scene), 0);
  assert.equal(getSceneProgress(scene.start, scene), 0);
  assert.equal(getSceneProgress(scene.end, scene), 1);
  assert.equal(getSceneProgress(scene.end + 1, scene), 1);
});
