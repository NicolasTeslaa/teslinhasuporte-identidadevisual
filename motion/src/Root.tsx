import React from 'react';
import {Composition, Folder} from 'remotion';
import {Commercial, IndependentScene, defaultProps} from './Commercial';
import {timeline, video, brand} from './config';
import {SitesAd} from './sites/SitesAd';
import {SITES_FPS, SITES_FRAMES} from './sites/storyboard';
export function Root() {
  return <>
    <Composition id="TeslinhaCommercial" component={Commercial} width={video.width} height={video.height} fps={video.fps} durationInFrames={video.frames} defaultProps={defaultProps}/>
    <Composition id="TeslinhaSites" component={SitesAd} width={1080} height={1920} fps={SITES_FPS} durationInFrames={SITES_FRAMES}/>
    <Folder name="Cenas">{timeline.map((entry,i)=><Composition key={i} id={`Cena${String(i+1).padStart(2,'0')}`} component={IndependentScene} width={video.width} height={video.height} fps={video.fps} durationInFrames={entry.nominal} defaultProps={{index:i,contact:brand.contact}}/>)}</Folder>
  </>;
}
