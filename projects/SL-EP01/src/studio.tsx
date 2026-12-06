import React from 'react';
import {AbsoluteFill, Audio, Composition, Series, registerRoot, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import cues from './timeline.json';

const navy='#14213d', blue='#2366cc', amber='#ad5200', grid='#dbe6f3';
const sine=(t:number)=>2*Math.sin(4*Math.PI*t);
type Cue=typeof cues[number];

function Graph({kind}:{kind:string}) {
  const waves=['scope','period','sample','s0','s1','s2','s3','question','answer'];
  const wave=waves.includes(kind);
  const min=wave?0:-1, max=wave?1:3;
  const x=(t:number)=>128+(t-min)/(max-min)*1240;
  const y=(v:number)=>300-v*80;
  const pts=Array.from({length:241},(_,i)=>i/240);
  const plot=(arr:number[][])=>arr.map(([t,v])=>x(t)+','+y(v)).join(' ');
  const dots=kind==='answer'?16:8;
  const showSamples=['sample','s0','s1','s2','s3','question','answer'].includes(kind);
  const special=/^s[0-3]$/.test(kind)?Number(kind[1]):-1;
  const tx=wave?(kind==='answer'?[0,.25,.5,.75,1]:[0,.125,.25,.375,.5,.625,.75,.875,1]):[-1,0,1,2,3];
  const base=kind==='sample'||kind==='question'||kind==='answer'?'#7d9bbd':blue;
  const work = kind==='step'?[[-1,0],[0,0],[0,1],[3,1]]:kind==='pulse'?[[-1,0],[0,0],[0,1],[1,1],[1,0],[3,0]]:pts.map(p=>[p*3,2*Math.exp(-p*4)]);
  const delta=kind==='impulse'||kind==='dirac';
  return <svg width="1510" height="530" viewBox="0 0 1510 530" role="img" aria-label={kind}>
    <rect x="3" y="3" width="1495" height="520" rx="25" fill="white" stroke={grid} strokeWidth="3"/>
    {[-2,-1,0,1,2].map(v=><g key={v}><line x1="128" x2="1388" y1={y(v)} y2={y(v)} stroke={v===0?navy:grid} strokeWidth={v===0?2:1}/><text x="104" y={y(v)+9} textAnchor="end" fontSize="24" fill={navy}>{v}</text></g>)}
    {tx.map(v=><g key={v}><line x1={x(v)} x2={x(v)} y1="104" y2="474" stroke={grid}/><text x={x(v)} y="507" textAnchor="middle" fontSize="24" fill={navy}>{kind==='impulse'?v:String(v).replace('.',',')}</text></g>)}
    <text x="47" y="74" fontSize="27" fontWeight="700" fill={navy}>{wave?'Tegangan (V)':'Amplitudo'}</text>
    <text x="1465" y="507" fontSize="23" textAnchor="end" fill={navy}>{kind==='impulse'?'n':'t (s)'}</text>
    {wave&&<polyline points={plot(pts.map(t=>[t,sine(t)]))} fill="none" stroke={base} strokeWidth="6"/>}
    {delta? <g>{kind==='impulse'&&tx.filter(t=>t!==0).map(t=><circle key={t} cx={x(t)} cy={y(0)} r="6" fill={amber}/>)}<line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(1)} stroke={amber} strokeWidth="6"/>{kind==='dirac'?<><path d={'M '+(x(0)-11)+' '+(y(1)+16)+' L '+x(0)+' '+(y(1)-6)+' L '+(x(0)+11)+' '+(y(1)+16)+' Z'} fill={amber}/><text x={x(0)+30} y={y(1)} fill={amber} fontSize="28">Luas = 1</text></>:<circle cx={x(0)} cy={y(1)} r="10" fill={amber}/>}</g>:!wave&&<polyline points={plot(work)} stroke={blue} strokeWidth="6" fill="none"/>}
    {showSamples&&Array.from({length:dots+1},(_,n)=>n).filter(n=>special<0||n<=special).map(n=>{const t=n/dots;return <g key={n}><line x1={x(t)} x2={x(t)} y1={y(0)} y2={y(sine(t))} stroke={amber} strokeWidth="4"/><circle cx={x(t)} cy={y(sine(t))} r={n===special?13:8} fill={amber}/></g>})}
    {kind==='period'&&<g><path d={'M '+x(0)+' 83 V 62 H '+x(.5)+' V 83'} fill="none" stroke={amber} strokeWidth="4"/><text x={x(.25)} y="51" textAnchor="middle" fill={amber} fontSize="27">T = 0,5 s</text></g>}
  </svg>;
}

function Shot({cue}:{cue:Cue}) {
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  const opacity=interpolate(f,[0,Math.round(fps*.3)],[0,1],{extrapolateRight:'clamp'});
  const caption=cue.captions.find(c=>f>=c.start&&f<c.end);
  return <AbsoluteFill style={{background:'#eef4fc',color:navy,fontFamily:'Arial, sans-serif',padding:'62px 110px'}}>
    <div style={{fontSize:31,fontWeight:700,color:blue}}>Sistem Linear · Pertemuan 1</div>
    <h1 style={{fontSize:78,margin:'32px 0 12px',lineHeight:1.03}}>{cue.title}</h1>
    <div style={{marginTop:31,opacity,alignSelf:'center'}}><Graph kind={cue.kind}/></div>
    <div style={{margin:'18px 0 0',fontSize:28,textAlign:'center',color:cue.kind==='answer'?amber:blue}}>{cue.note}</div>
    <div style={{position:'absolute',left:180,right:180,bottom:56,textAlign:'center',fontSize:39,lineHeight:1.23}}>
      {caption&&<span style={{background:navy,color:'white',padding:'6px 14px',boxDecorationBreak:'clone'}}>{caption.text}</span>}
    </div>
    <Audio src={staticFile('audio/'+cue.file)}/>
  </AbsoluteFill>;
}
const Episode=()=> <Series>{cues.map(cue=><Series.Sequence key={cue.file} durationInFrames={cue.frames}><Shot cue={cue}/></Series.Sequence>)}</Series>;
const Root=()=> <Composition id="SL-EP01" component={Episode} width={1920} height={1080} fps={30} durationInFrames={cues.reduce((n,c)=>n+c.frames,0)}/>;
registerRoot(Root);

