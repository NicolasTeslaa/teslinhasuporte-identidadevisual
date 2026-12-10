import type {NarrationCue} from '../narration';
import {SITES_FPS, SITES_FRAMES} from './storyboard';

export const SITE_NARRATION_SOURCE='audio/sites-narration-voz-a-v01.wav';
export const SITE_NARRATION_CUES: readonly NarrationCue[] = [
  {id:'sites-01-presenca',from:8,to:80,text:'Seu negócio precisa aparecer.'},
  {id:'sites-02-link',from:91,to:224,text:'Um link sozinho não conta toda a sua história.'},
  {id:'sites-03-site',from:235,to:382,text:'Seu site mostra quem você é, apresenta seus serviços e facilita o contato.'},
  {id:'sites-04-marca',from:390,to:495,text:'Com a Teslinha Suporte, essa presença ganha forma.'},
  {id:'sites-05-design',from:506,to:665,text:'Páginas claras, com design profissional e conteúdo organizado.'},
  {id:'sites-06-dispositivos',from:676,to:814,text:'Tudo em um só lugar, no celular e no computador.'},
  {id:'sites-07-projeto',from:827,to:1040,text:'A gente entende seu negócio e cria um site pensado para apresentar sua empresa do seu jeito.'},
  {id:'sites-08-contato',from:1055,to:1210,text:'Peça seu site à Teslinha Suporte. Chame no WhatsApp.'},
];

export function assembleSiteNarration(cues:readonly NarrationCue[],clips:readonly Int16Array[],sampleRate=48000):Int16Array {
  if(!Number.isInteger(sampleRate)||sampleRate<=0||cues.length!==clips.length)throw new Error('Áudio ou taxa de amostragem inválidos.');
  const output=new Int16Array(Math.round(SITES_FRAMES/SITES_FPS*sampleRate));
  let previousEnd=0;
  for(let i=0;i<cues.length;i++) {
    const cue=cues[i],clip=clips[i];
    if(!Number.isInteger(cue.from)||!Number.isInteger(cue.to)||cue.from<previousEnd||cue.to<=cue.from||cue.to>SITES_FRAMES||!cue.text.trim())throw new Error(`Janela inválida: ${cue.id}`);
    const start=Math.round(cue.from*sampleRate/SITES_FPS),limit=Math.round(cue.to*sampleRate/SITES_FPS);
    if(!clip.length||start+clip.length>limit)throw new Error(`Fala ${cue.id} excede a janela; não será truncada.`);
    output.set(clip,start);
    previousEnd=cue.to;
  }
  return output;
}
