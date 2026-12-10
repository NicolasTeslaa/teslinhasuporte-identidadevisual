import React from 'react';
import {interpolate} from 'remotion';
import type {SiteScene} from './storyboard';

type DemoKey = NonNullable<SiteScene['demo']>;
const demos: Record<DemoKey, {name:string; eyebrow:string; title:string; description:string; action:string; service:string; color:string; soft:string; icon:string}> = {
  studio: {name:'Estúdio Aurora', eyebrow:'ESTÚDIO CRIATIVO', title:'Ideias que ganham forma.', description:'Identidade, imagem e experiências para marcas que querem se destacar.', action:'Conheça nosso trabalho', service:'Projetos com personalidade', color:'#133F9A', soft:'#DCE9FF', icon:'✳'},
  cafe: {name:'Café do Bairro', eyebrow:'CAFÉ • ENCONTROS', title:'Uma pausa feita para você.', description:'Café especial, boas conversas e um lugar para chamar de seu.', action:'Explore o cardápio', service:'Um lugar para se encontrar', color:'#164B74', soft:'#D9EFFF', icon:'◉'},
  clinic: {name:'Clínica Horizonte', eyebrow:'CUIDADO • BEM-ESTAR', title:'Cuidar começa por ouvir.', description:'Um espaço acolhedor para acompanhar cada etapa do seu bem-estar.', action:'Entre em contato', service:'Atendimento com atenção', color:'#075BFF', soft:'#E6F4FF', icon:'✦'},
  office: {name:'Oficina Forma', eyebrow:'SOLUÇÕES PARA SEU ESPAÇO', title:'Seu projeto começa aqui.', description:'Planejamento, execução e cuidado em cada detalhe do seu ambiente.', action:'Fale sobre seu projeto', service:'Do plano à realização', color:'#113C87', soft:'#DCE8FF', icon:'◆'},
};

export function SiteDemo({demo, frame, mobile=false}: {demo:DemoKey; frame:number; mobile?:boolean}) {
  const item=demos[demo];
  const float=Math.sin(frame/21)*9;
  const reveal=interpolate(frame,[0,20],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <div style={{width:mobile?510:900,height:mobile?1100:1280,overflow:'hidden',borderRadius:mobile?54:32,background:'#FFFFFF',color:'#102449',boxShadow:'0 55px 110px #00000070',border:mobile?'14px solid #152746':'1px solid #B7C9ED',position:'relative',fontFamily:'Manrope, sans-serif'}}>
    {!mobile&&<div style={{height:56,borderBottom:'1px solid #DFE9F9',display:'flex',alignItems:'center',gap:10,paddingLeft:27,background:'#F8FBFF'}}><span style={{width:13,height:13,borderRadius:'50%',background:'#FFB1B6'}}/><span style={{width:13,height:13,borderRadius:'50%',background:'#FFE1A1'}}/><span style={{width:13,height:13,borderRadius:'50%',background:'#A9E2C0'}}/><div style={{marginLeft:120,width:430,padding:'6px 18px',borderRadius:9,background:'#EAF1FC',color:'#72809C',fontSize:14,textAlign:'center'}}>exemplo de site</div></div>}
    <div style={{height:mobile?108:96,display:'flex',alignItems:'center',justifyContent:'space-between',padding:mobile?'0 38px':'0 55px'}}>
      <div style={{display:'flex',alignItems:'center',gap:16,fontWeight:800,fontSize:mobile?29:31}}><span style={{width:45,height:45,display:'grid',placeItems:'center',borderRadius:14,background:item.color,color:'white',fontSize:25}}>{item.icon}</span>{item.name}</div>
      <div style={{fontSize:mobile?27:19,fontWeight:700,color:item.color}}>{mobile?'☰':'Início   Serviços   Sobre   Contato'}</div>
    </div>
    <div style={{margin:mobile?'0 24px':'0 36px',height:mobile?600:690,borderRadius:mobile?26:28,background:`linear-gradient(137deg, ${item.soft} 0%, #F4F9FF 58%, #D5E7FF 100%)`,position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',right:mobile?-120:-80,top:mobile?215:100,width:mobile?460:580,height:mobile?460:580,borderRadius:'50%',background:item.color,opacity:.09}}/>
      <div style={{position:'absolute',right:mobile?20:25,top:mobile?460:260,width:mobile?250:270,height:mobile?250:270,borderRadius:mobile?60:80,background:`linear-gradient(145deg, ${item.color}, #55B8FF)`,transform:`rotate(-14deg) translateY(${float}px)`,boxShadow:'0 40px 75px #075BFF35',display:'grid',placeItems:'center',color:'white',fontSize:mobile?155:175,fontWeight:700}}>{item.icon}</div>
      <div style={{position:'absolute',top:mobile?48:76,left:mobile?32:50,right:mobile?28:290,opacity:reveal}}>
        <div style={{fontSize:mobile?17:19,fontWeight:800,letterSpacing:3,color:item.color}}>{item.eyebrow}</div>
        <div style={{fontFamily:'Bricolage Grotesque, Manrope, sans-serif',fontSize:mobile?54:69,lineHeight:1.04,fontWeight:800,letterSpacing:-2,marginTop:25,maxWidth:mobile?390:540}}>{item.title}</div>
        <div style={{fontSize:mobile?22:23,lineHeight:1.4,maxWidth:mobile?400:450,marginTop:25}}>{item.description}</div>
        <div style={{display:'inline-flex',marginTop:34,padding:mobile?'18px 24px':'20px 27px',borderRadius:40,background:item.color,color:'white',fontSize:mobile?18:20,fontWeight:800}}>{item.action} <span style={{marginLeft:18}}>↗</span></div>
      </div>
    </div>
    <div style={{padding:mobile?'44px 33px':'55px 55px'}}>
      <div style={{fontSize:mobile?18:20,fontWeight:800,color:item.color,letterSpacing:2}}>O QUE FAZEMOS</div>
      <div style={{fontFamily:'Bricolage Grotesque, Manrope, sans-serif',fontSize:mobile?40:50,fontWeight:800,lineHeight:1.1,marginTop:13}}>{item.service}</div>
      <div style={{display:'flex',gap:14,marginTop:28}}>{['Apresentação','Serviços','Contato'].map(label=><div key={label} style={{background:item.soft,color:item.color,borderRadius:15,padding:mobile?'13px 15px':'15px 20px',fontSize:mobile?16:20,fontWeight:700}}>{label}</div>)}</div>
    </div>
  </div>;
}
