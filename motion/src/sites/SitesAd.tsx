import React from 'react';
import {loadFont as loadBrico} from '@remotion/google-fonts/BricolageGrotesque';
import {loadFont as loadSerif} from '@remotion/google-fonts/InstrumentSerif';
import {AbsoluteFill, Easing, Html5Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {brand, colors, audioConfig} from '../config';
import {SiteDemo} from './SiteDemo';
import {findSiteScene, SITE_SCENES, SITES_FRAMES, SiteScene} from './storyboard';
import {SITE_NARRATION_CUES, SITE_NARRATION_SOURCE} from './narration';

const {fontFamily:BR}=loadBrico('normal',{weights:['800'],subsets:['latin','latin-ext']});
const {fontFamily:SERIF}=loadSerif('italic',{weights:['400'],subsets:['latin','latin-ext']});
const ease=Easing.bezier(.16,1,.3,1);
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const tween=(frame:number,a:number,b:number)=>interpolate(frame,[a,b],[0,1],{...clamp,easing:ease});

function Logo({size=170}: {size?:number}) {
  return <div style={{display:'flex',alignItems:'center',gap:18}}><img src={staticFile(brand.logo)} style={{width:size,height:size,objectFit:'contain'}}/><div style={{color:'white',lineHeight:1}}><div style={{fontFamily:'Manrope, sans-serif',fontWeight:800,fontSize:size*.31,letterSpacing:-2}}>Teslinha</div><div style={{fontFamily:'Manrope, sans-serif',fontWeight:800,fontSize:size*.11,letterSpacing:size*.07,marginTop:7}}>SUPORTE</div></div></div>;
}

function Lettering({scene,local}: {scene:SiteScene;local:number}) {
  const quick=scene.end-scene.start<=38;
  const first=tween(local,0,quick?6:13);
  const second=tween(local,quick?1:10,quick?8:24);
  const short=scene.kind==='showcase';
  const headingSize=short?94:scene.headline.length>23?82:112;
  const accentSize=scene.kind==='reveal'?83:short?116:126;
  return <div style={{position:'absolute',left:95,right:95,bottom:short?205:490,display:'flex',alignItems:'center',flexDirection:'column',textAlign:'center',zIndex:4}}>
    <div style={{fontFamily:BR,fontWeight:800,fontSize:headingSize,lineHeight:.99,letterSpacing:'-.045em',color:'white',textShadow:'0 9px 32px #06132B99',opacity:first,filter:`blur(${(1-first)*12}px)`,transform:`scale(${1.12-.12*first})`,maxWidth:890}}>{scene.headline}</div>
    {scene.accent&&<div style={{fontFamily:SERIF,fontStyle:'italic',fontSize:accentSize,lineHeight:1,color:colors.sky,textShadow:'0 8px 27px #06132B',opacity:second,filter:`blur(${(1-second)*13}px)`,transform:`scale(${1.16-.16*second})`,maxWidth:890}}>{scene.accent}</div>}
  </div>;
}

function Problem({scene,local}: {scene:SiteScene;local:number}) {
  const p=tween(local,0,27);
  const cards=['Quem somos','Serviços','Contato'];
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 30%, #17336A 0%, ${colors.navy} 61%)`}}>
    <div style={{position:'absolute',width:780,height:780,border:'4px solid #075BFF88',borderRadius:'50%',left:150,top:430,transform:`scale(${.76+.3*p})`,opacity:.7}}/>
    {scene.id==='perfil'||scene.id==='cliente'?<div style={{position:'absolute',left:210,top:310,width:660,height:790,borderRadius:48,background:'#F5F8FF',boxShadow:'0 60px 120px #0008',padding:55,transform:`translateY(${(1-p)*160}px) rotate(${(1-p)*-6}deg)`}}>
      <div style={{width:190,height:190,borderRadius:'50%',background:'linear-gradient(135deg,#075BFF,#55B8FF)',margin:'20px auto 35px'}}/>
      <div style={{width:340,height:27,borderRadius:20,background:'#101B36',margin:'0 auto 25px'}}/>
      <div style={{width:440,height:19,borderRadius:20,background:'#B6C9E8',margin:'0 auto 60px'}}/>
      {cards.map((c,i)=><div key={c} style={{height:95,marginBottom:18,borderRadius:30,background:i===0?'#075BFF':'#DCE8FF',display:'grid',placeItems:'center',color:i===0?'white':'#101B36',fontFamily:'Manrope, sans-serif',fontSize:31,fontWeight:800}}>{c}</div>)}
    </div>:scene.id==='link'?<div style={{position:'absolute',left:140,top:390,width:800,display:'flex',flexDirection:'column',gap:25,transform:`translateY(${(1-p)*180}px)`}}>{cards.map((c,i)=><div key={c} style={{height:175,borderRadius:38,background:i===1?'#075BFF':'#101B36',border:'2px solid #55B8FF66',display:'flex',alignItems:'center',padding:'0 55px',fontFamily:'Manrope, sans-serif',fontSize:50,fontWeight:800,color:'white'}}>{c}<span style={{marginLeft:'auto'}}>↗</span></div>)}</div>:<div style={{position:'absolute',left:110,top:350,right:110,display:'flex',gap:18,transform:`translateY(${(1-p)*160}px)`}}>{['Sua história','Seus serviços','Seu contato'].map((c,i)=><div key={c} style={{width:274,height:410,borderRadius:35,background:i===1?'#075BFF':'#101B36',border:'2px solid #55B8FF66',padding:30,color:'white',fontFamily:'Manrope, sans-serif',fontSize:40,fontWeight:800,display:'flex',alignItems:'end'}}>{c}</div>)}</div>}
    <div style={{position:'absolute',left:85,top:135,transform:'scale(.62)',transformOrigin:'left top'}}><Logo/></div>
    <AbsoluteFill style={{background:'linear-gradient(180deg,transparent 40%,#050B1A 76%)'}}/>
    <Lettering scene={scene} local={local}/>
  </AbsoluteFill>;
}

function Showcase({scene,local,frame}: {scene:SiteScene;local:number;frame:number}) {
  const zoom=interpolate(local,[0,Math.max(1,scene.end-scene.start)],[1.06,1.0],clamp);
  const mobile=scene.id==='site-h';
  return <AbsoluteFill style={{background:colors.navy}}>
    <div style={{position:'absolute',top:mobile?112:100,left:mobile?285:90,transform:`scale(${zoom})`,transformOrigin:'center 35%'}}><SiteDemo demo={scene.demo!} frame={frame} mobile={mobile}/></div>
    <AbsoluteFill style={{background:'linear-gradient(180deg,transparent 41%,#050B1A55 65%,#050B1A 80%)'}}/>
    <div style={{position:'absolute',left:95,top:mobile?1380:112,padding:'13px 24px',borderRadius:26,background:'#050B1ACF',border:'1px solid #55B8FF66',color:'white',fontFamily:'Manrope, sans-serif',fontWeight:700,fontSize:23,zIndex:5}}>{scene.notice}</div>
    <Lettering scene={scene} local={local}/>
  </AbsoluteFill>;
}

function Benefit({scene,local}: {scene:SiteScene;local:number}) {
  const p=tween(local,0,24);
  return <AbsoluteFill style={{background:`radial-gradient(circle at 60% 45%,#164EAA 0%,${colors.navy} 58%)`}}>
    <div style={{position:'absolute',left:110,top:300,width:860,height:860,borderRadius:'50%',border:'5px solid #55B8FF99',transform:`scale(${.6+.45*p})`}}/>
    {scene.id==='responsivo'?<div style={{position:'absolute',left:335,top:355,width:410,height:790,borderRadius:65,border:'17px solid #55B8FF',background:'#F2F6FF',boxShadow:'0 40px 100px #0008',transform:`rotate(${(1-p)*-16}deg) scale(${.75+.25*p})`,display:'grid',placeItems:'center'}}><div style={{width:280,height:270,borderRadius:35,background:'linear-gradient(145deg,#075BFF,#55B8FF)'}}/></div>:<div style={{position:'absolute',left:180,top:340,width:720,height:750,borderRadius:40,background:'#F2F6FF',boxShadow:'0 55px 110px #0009',transform:`rotate(${(1-p)*-10}deg) scale(${.8+.2*p})`,padding:35}}><div style={{height:70,borderRadius:18,background:'#DCE8FF'}}/><div style={{height:270,marginTop:24,borderRadius:24,background:'linear-gradient(120deg,#075BFF,#55B8FF)'}}/><div style={{display:'flex',gap:18,marginTop:24}}>{[0,1,2].map(i=><div key={i} style={{width:200,height:150,borderRadius:20,background:'#DCE8FF'}}/>)}</div></div>}
    <AbsoluteFill style={{background:'linear-gradient(180deg,transparent 45%,#050B1A 77%)'}}/>
    <Lettering scene={scene} local={local}/>
  </AbsoluteFill>;
}

function Ending({scene,local}: {scene:SiteScene;local:number}) {
  const p=tween(local,0,22);
  const q=tween(local,22,46);
  return <AbsoluteFill style={{background:`radial-gradient(circle at 50% 45%,#153B81 0%,${colors.navy} 62%)`,alignItems:'center'}}>
    <div style={{position:'absolute',width:950,height:950,top:300,left:65,borderRadius:'50%',border:'6px solid #075BFF99',transform:`scale(${.5+.5*p})`,opacity:p}}/>
    <div style={{position:'absolute',top:390,transform:`scale(${.75+.25*p})`,opacity:p}}><Logo size={270}/></div>
    <div style={{position:'absolute',top:860,left:100,right:100,textAlign:'center',color:'white',fontFamily:BR,fontWeight:800,fontSize:82,lineHeight:1.04,letterSpacing:'-.035em',opacity:q}}>{scene.headline}</div>
    <div style={{position:'absolute',top:1150,padding:'28px 46px',borderRadius:55,background:colors.blue,color:'white',fontFamily:'Manrope, sans-serif',fontSize:42,fontWeight:800,opacity:q,transform:`translateY(${(1-q)*70}px)`}}>WhatsApp {scene.contact}</div>
    <div style={{position:'absolute',bottom:230,color:colors.sky,fontFamily:SERIF,fontStyle:'italic',fontSize:76,opacity:q}}>Vamos conversar?</div>
  </AbsoluteFill>;
}

function SceneContent({scene,frame}: {scene:SiteScene;frame:number}) {
  const local=frame-scene.start;
  if(scene.kind==='showcase')return <Showcase scene={scene} local={local} frame={frame}/>;
  if(scene.kind==='ending')return <Ending scene={scene} local={local}/>;
  if(scene.kind==='benefit')return <Benefit scene={scene} local={local}/>;
  if(scene.kind==='reveal')return <AbsoluteFill style={{background:colors.navy,alignItems:'center'}}><div style={{position:'absolute',top:420,transform:`scale(${.7+.3*tween(local,0,22)})`}}><Logo size={270}/></div><Lettering scene={scene} local={local}/></AbsoluteFill>;
  return <Problem scene={scene} local={local}/>;
}

function entrance(scene:SiteScene,local:number): React.CSSProperties {
  const p=tween(local,0,Math.min(scene.end-scene.start<=38?8:16,scene.end-scene.start-1));
  switch(scene.enter) {
    case 'fade': return {opacity:p};
    case 'whip': return {opacity:p,transform:`scale(${.84+.16*p})`,filter:`blur(${(1-p)*18}px)`};
    case 'up': return {transform:`translateY(${(1-p)*1920}px)`};
    case 'circle': return {clipPath:`circle(${p*1480}px at 540px 960px)`};
    case 'left': return {transform:`translateX(${(1-p)*1080}px)`};
    case 'right': return {transform:`translateX(${(p-1)*1080}px)`};
    case 'punch': return {opacity:p,transform:`scale(${1.3-.3*p})`};
    case 'split': return {clipPath:`inset(${(1-p)*50}% 0 ${(1-p)*50}% 0)`};
    case 'blur': return {opacity:p,filter:`blur(${(1-p)*18}px)`};
  }
}

export function SiteFrame({frame}: {frame:number}) {
  const scene=findSiteScene(frame)??SITE_SCENES[SITE_SCENES.length-1];
  const index=SITE_SCENES.indexOf(scene);
  const previous=index>0&&frame-scene.start<17?SITE_SCENES[index-1]:undefined;
  return <AbsoluteFill style={{background:colors.navy,overflow:'hidden'}}>
    {previous&&<AbsoluteFill style={{zIndex:0,isolation:'isolate'}}><SceneContent scene={previous} frame={frame}/></AbsoluteFill>}
    <AbsoluteFill style={{...entrance(scene,frame-scene.start),overflow:'hidden',zIndex:1,isolation:'isolate'}}><SceneContent scene={scene} frame={frame}/></AbsoluteFill>
  </AbsoluteFill>;
}

export function SitesAd({narration=true}: {narration?:boolean}) {
  const frame=useCurrentFrame();
  return <AbsoluteFill><SiteFrame frame={frame}/><Html5Audio src={staticFile(audioConfig.music!)} loop volume={f=>sitesMusicVolume(f,narration)}/>{narration&&<Html5Audio src={staticFile(SITE_NARRATION_SOURCE)} volume={1}/>}</AbsoluteFill>;
}

export function sitesMusicVolume(frame:number,narration=false): number {
  const fade=interpolate(frame,[0,45,SITES_FRAMES-45,SITES_FRAMES-1],[0,1,1,0],clamp);
  if(!narration)return .55*fade;
  let voicePresence=0;
  for(const cue of SITE_NARRATION_CUES)voicePresence=Math.max(voicePresence,interpolate(frame,[cue.from-6,cue.from,cue.to,cue.to+9],[0,1,1,0],clamp));
  return (.28-.14*voicePresence)*fade;
}
