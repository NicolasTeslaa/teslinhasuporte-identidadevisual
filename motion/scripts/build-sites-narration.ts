import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {planNarration} from '../src/narration';
import {SITE_NARRATION_CUES,SITE_NARRATION_SOURCE,assembleSiteNarration} from '../src/sites/narration';
import {requireNarrationClip} from './narration-cache';
import {readPcmWav,trimPcmSilence} from './pcm';

const settings={voice:'pm_alex',rate:'1.0',pitch:'native'} as const;
const output=resolve('../out/sites-narration');
const clipsDir=resolve(output,'clips');
await mkdir(clipsDir,{recursive:true});
const script=resolve(output,'script.json');
await writeFile(script,JSON.stringify({settings,cues:SITE_NARRATION_CUES},null,2));

function run(command:string,args:string[],env?:NodeJS.ProcessEnv) {
  const result=spawnSync(command,args,{stdio:'inherit',env:{...process.env,...env}});
  if(result.error)throw result.error;
  if(result.status!==0)throw new Error(`${command} falhou com código ${result.status}.`);
}

if(process.argv.includes('--synthesize')) {
  run(process.env.TESLINHA_TTS_PYTHON??resolve('.venv-narration/bin/python3'),['scripts/synthesize-natural.py','--script',script,'--out',clipsDir],{
    TESLINHA_KOKORO_MODELS:process.env.TESLINHA_KOKORO_MODELS??resolve('.models/kokoro'),
  });
}

const clips:Int16Array[]=[];
for(const cue of SITE_NARRATION_CUES) {
  const source=resolve(clipsDir,`${cue.id}.wav`);
  await requireNarrationClip(source,{text:cue.text,...settings});
  const converted=resolve(clipsDir,`${cue.id}-48k.wav`);
  run('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',source,'-ar','48000','-ac','1','-c:a','pcm_s16le',converted]);
  const decoded=readPcmWav(await readFile(converted));
  clips.push(trimPcmSilence(decoded.samples,48000));
}

const seconds=clips.map(clip=>clip.length/48000);
const plan=planNarration(SITE_NARRATION_CUES,seconds);
for(let i=0;i<plan.length;i++) {
  const cue=plan[i];
  console.log(`${cue.id}: ${seconds[i].toFixed(2)} s / janela ${((cue.to-cue.from)/30).toFixed(2)} s / velocidade ${cue.playbackRate.toFixed(3)}`);
  if(cue.playbackRate===1)continue;
  const source=resolve(clipsDir,`${cue.id}-trimmed.pcm`),fitted=resolve(clipsDir,`${cue.id}-fitted.wav`);
  await writeFile(source,Buffer.from(clips[i].buffer,clips[i].byteOffset,clips[i].byteLength));
  run('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','s16le','-ar','48000','-ac','1','-i',source,'-af',`atempo=${cue.playbackRate}`,'-ar','48000','-ac','1','-c:a','pcm_s16le',fitted]);
  clips[i]=trimPcmSilence(readPcmWav(await readFile(fitted)).samples,48000);
}

const assembled=assembleSiteNarration(SITE_NARRATION_CUES,clips);
const raw=resolve(output,'narration-41s.pcm');
await writeFile(raw,Buffer.from(assembled.buffer,assembled.byteOffset,assembled.byteLength));
const target=resolve('public',SITE_NARRATION_SOURCE);
await mkdir(resolve('public/audio'),{recursive:true});
run('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','s16le','-ar','48000','-ac','1','-i',raw,'-af','loudnorm=I=-16:LRA=7:TP=-1.5','-ar','48000','-ac','1','-c:a','pcm_s16le',target]);
await writeFile(resolve(output,'manifest.json'),JSON.stringify({source:SITE_NARRATION_SOURCE,voice:settings.voice,regions:plan.map((cue,i)=>({...cue,actualSeconds:clips[i].length/48000}))},null,2));
console.log(`Narração pronta: ${target}`);
