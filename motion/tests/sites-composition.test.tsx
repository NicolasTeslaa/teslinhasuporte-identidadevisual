import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {SiteFrame, sitesMusicVolume} from '../src/sites/SitesAd';
import {SiteDemo} from '../src/sites/SiteDemo';
import {openBrowser} from '@remotion/renderer';

const text = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

test('a abertura mostra o problema antes de apresentar a Teslinha', () => {
  const opening = text(renderToStaticMarkup(<SiteFrame frame={30}/>));
  const turn = text(renderToStaticMarkup(<SiteFrame frame={320}/>));
  const reveal = renderToStaticMarkup(<SiteFrame frame={400}/>);
  assert.match(opening, /SEU NEGÓCIO/);
  assert.doesNotMatch(opening, /Peça seu site/);
  assert.match(turn, /seu negócio merece um site/i);
  assert.match(text(reveal), /sites criados para apresentar seu negócio/i);
  assert.match(reveal, /teslinha-logo/);
});

test('as vitrines alternam sites originais e os identificam como demonstração', () => {
  const studio = text(renderToStaticMarkup(<SiteFrame frame={440}/>));
  const cafe = text(renderToStaticMarkup(<SiteFrame frame={520}/>));
  assert.match(studio, /Exemplo demonstrativo/);
  assert.match(studio, /Estúdio Aurora/);
  assert.match(cafe, /Café do Bairro/);
  assert.doesNotMatch(cafe, /Estúdio Aurora/);
});

test('o fechamento usa a marca oficial, CTA e contato aprovados', () => {
  const html = renderToStaticMarkup(<SiteFrame frame={1140}/>);
  assert.match(html, /teslinha-logo/);
  assert.match(text(html), /Peça seu site à Teslinha Suporte/);
  assert.match(text(html), /\(11\) 91024-6542/);
  assert.doesNotMatch(html, /miny|Bruno|7B3FE4/i);
});

test('a vitrine usa formas gráficas em vez de emoji', () => {
  const html=renderToStaticMarkup(<SiteDemo demo="cafe" frame={520}/>);
  assert.doesNotMatch(html, /☕/);
});

test('descrição do site não fica coberta pela ilustração', async () => {
  const browser=await openBrowser('chrome',{logLevel:'error'});
  try {
    const page=await browser.newPage({context:()=>null,logLevel:'error',indent:false,pageIndex:0,onBrowserLog:null,onLog:()=>{}});
    await page.setViewport({width:1080,height:1920,deviceScaleFactor:1});
    for(const mobile of [false,true]) {
      const markup=renderToStaticMarkup(<SiteDemo demo="studio" frame={520} mobile={mobile}/>);
      await page.evaluate((html:string)=>{document.body.innerHTML=html;},markup);
      const boxes=await page.evaluate(`(()=>{const ds=[...document.querySelectorAll('div')];const desc=ds.find(e=>e.textContent?.startsWith('Identidade, imagem')&&e.children.length===0);const icon=ds.find(e=>e.textContent==='✳'&&parseFloat(getComputedStyle(e).fontSize)>=150);const a=desc.getBoundingClientRect(),b=icon.getBoundingClientRect();return {desc:{right:a.right,top:a.top,bottom:a.bottom},icon:{left:b.left,top:b.top,bottom:b.bottom}}})()`);
      assert.ok(boxes.desc.right<=boxes.icon.left||boxes.desc.bottom<=boxes.icon.top||boxes.desc.top>=boxes.icon.bottom,`${mobile?'mobile':'desktop'}: descrição coberta pela ilustração`);
    }
  } finally {await browser.close({silent:true});}
});

test('a trilha entra e sai sem corte brusco', () => {
  assert.equal(sitesMusicVolume(0),0);
  assert.equal(sitesMusicVolume(45),0.55);
  assert.equal(sitesMusicVolume(600),0.55);
  assert.equal(sitesMusicVolume(1229),0);
});

test('cenas curtas exibem a mensagem completa antes da metade', () => {
  const service=renderToStaticMarkup(<SiteFrame frame={565+10}/>);
  const focus=renderToStaticMarkup(<SiteFrame frame={592+10}/>);
  assert.match(service,/opacity:1[^>]*>MOSTRE</);
  assert.match(service,/opacity:1[^>]*>seus serviços\./);
  assert.match(focus,/opacity:1[^>]*>DESTAQUE</);
  assert.match(focus,/opacity:1[^>]*>o que importa\./);
});

test('a legenda anterior não fica sobre a legenda da cena nova', async () => {
  const browser=await openBrowser('chrome',{logLevel:'error'});
  try {
    const page=await browser.newPage({context:()=>null,logLevel:'error',indent:false,pageIndex:0,onBrowserLog:null,onLog:()=>{}});
    await page.setViewport({width:1080,height:1920,deviceScaleFactor:1});
    for(const [frame,headline] of [[579,'MOSTRE'],[607,'DESTAQUE']] as const) {
      await page.evaluate((html:string)=>{document.body.innerHTML=html;},renderToStaticMarkup(<SiteFrame frame={frame}/>));
      const top=await page.evaluate((wanted:string)=>{const node=[...document.querySelectorAll('div')].find(e=>e.textContent===wanted&&e.children.length===0);if(!node)return 'ausente';const r=node.getBoundingClientRect();return document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.textContent??'vazio';},headline);
      assert.equal(top,headline,`quadro ${frame}: legenda anterior está por cima`);
    }
  } finally {await browser.close({silent:true});}
});
