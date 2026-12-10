import {readFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {readPcmWav} from './pcm';
import {verifyNarrationReference} from '../src/narration';
import {SITE_NARRATION_CUES,SITE_NARRATION_SOURCE} from '../src/sites/narration';

const video=resolve(process.argv[2]??'../out/video.mp4');
const output=resolve('../out/sites-narration');
await mkdir(output,{recursive:true});
const decoded=resolve(output,'rendered-audio.wav');
const ff=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',video,'-map','0:a:0','-ar','48000','-ac','1','-c:a','pcm_s16le',decoded],{stdio:'inherit'});
if(ff.error)throw ff.error;
if(ff.status!==0)throw new Error('Não foi possível extrair o áudio do MP4.');
const [finalAudio,referenceAudio]=await Promise.all([
  readFile(decoded),readFile(resolve('public',SITE_NARRATION_SOURCE)),
]);
const final=readPcmWav(finalAudio),reference=readPcmWav(referenceAudio);
if(final.sampleRate!==48000||reference.sampleRate!==48000)throw new Error('Áudio fora de 48 kHz.');
const regions=SITE_NARRATION_CUES.map(cue=>({id:cue.id,from:cue.from,durationInFrames:cue.to-cue.from}));
for(const result of verifyNarrationReference(final.samples,reference.samples,regions))console.log(`${result.id}: RMS ${result.rms}, correlação ${result.correlation}`);
console.log('As oito falas da voz A estão presentes no MP4.');
