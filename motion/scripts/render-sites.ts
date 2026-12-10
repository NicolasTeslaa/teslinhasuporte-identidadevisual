import {bundle} from '@remotion/bundler';
import {openBrowser, selectComposition, renderMedia, renderStill} from '@remotion/renderer';
import {mkdir, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {SITE_SCENES} from '../src/sites/storyboard';

const mode=process.argv[2]??'final';
if(!['stills','preview','final'].includes(mode))throw new Error('Use stills, preview ou final.');
const serveUrl=await bundle({entryPoint:resolve('src/index.ts')});
const browser=await openBrowser('chrome',{logLevel:'error'});
try {
  const composition=await selectComposition({serveUrl,id:'TeslinhaSites',puppeteerInstance:browser});
  if(mode==='stills') {
    const dir=resolve('../out/sites-stills');
    await mkdir(dir,{recursive:true});
    const frames=SITE_SCENES.flatMap((scene,index)=>[Math.floor((scene.start+scene.end)/2),...(index>0?[Math.min(scene.end-1,scene.start+10)]:[])]);
    for(const frame of frames) {
      const output=resolve(dir,`frame-${String(frame).padStart(4,'0')}.png`);
      await renderStill({serveUrl,composition,puppeteerInstance:browser,frame,output,imageFormat:'png',scale:0.5,logLevel:'error'});
      console.log(`Quadro ${frame}: ${output}`);
    }
    await writeFile(resolve(dir,'manifest.json'),JSON.stringify({composition:'TeslinhaSites',frames},null,2));
  } else {
    await mkdir(resolve('../out'),{recursive:true});
    const outputLocation=resolve(mode==='preview'?'../out/sites-preview.mp4':'../out/video.mp4');
    let last=-1;
    await renderMedia({serveUrl,composition,puppeteerInstance:browser,outputLocation,codec:'h264',pixelFormat:'yuv420p',audioCodec:'aac',audioBitrate:'192k',crf:mode==='preview'?24:18,scale:mode==='preview'?0.5:1,concurrency:4,logLevel:'error',onProgress:({progress})=>{const pct=Math.floor(progress*20)*5;if(pct!==last){last=pct;console.log(`Render ${pct}%`);}}});
    console.log(`Vídeo: ${outputLocation}`);
  }
} finally {await browser.close({silent:true});}
