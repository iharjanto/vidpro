import React from 'react';
import {AbsoluteFill, Audio, Composition, Series, registerRoot, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import cues from './timeline.json';

const navy='#14213d', blue='#2366cc', amber='#ad5200', grid='#dbe6f3';
const sine=(t:number)=>2*Math.sin(4*Math.PI*t);
type Cue=typeof cues[number];

// Timing is relative to each shot's existing speech and excludes the quiz hold.
const emphasis: ReadonlyArray<readonly [number, string]> = [
  [.30,'Satu sinyal, dua tampilan'], [.34,'Titik waktu dipilih'], [.40,'Informasi: tegangan sensor'],
  [.32,'Nilai untuk setiap t'], [.32,'n = 0, 1, 2, …'], [.42,'t = n × Ts'], [.49,'1,4 V juga bisa'],
  [.61,'2 V · 2 Hz'], [.55,'Puncak = 2 V'], [.41,'T = 1/f = 0,5 s'],
  [.67,'x[0] = 0 V'], [.62,'x[1] = 2 V'], [.67,'x[2] = 0 V'], [.63,'x[3] = −2 V'],
  [.50,'0 → 2 → 0 → −2 → 0'], [.32,'Naik, lalu tetap'], [.57,'Lebar = tepi turun − tepi naik'],
  [.45,'δ[0] = 1'], [.61,'Luas = 1'], [.41,'Meluruh menuju nol'],
  [.54,'Tₛ dibagi dua'], [.25,'0,5 / 0,0625 = 8'], [.40,'Coba hitung x[0], x[1], x[2]'],
];

const reveal = (frame:number, start:number, duration:number) =>
  interpolate(frame, [start,start+duration], [0,1], {
    extrapolateLeft:'clamp', extrapolateRight:'clamp', easing:Easing.out(Easing.cubic),
  });


function Graph({kind, frame, focus, fps}:{kind:string;frame:number;focus:number;fps:number}) {
  const trace=reveal(frame,0,fps*1.2);
  const mark=reveal(frame,focus,fps*.55);
  const strokeReveal={pathLength:1,strokeDasharray:1,strokeDashoffset:1-trace};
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
    {wave&&<polyline points={plot(pts.map(t=>[t,sine(t)]))} fill="none" stroke={base} strokeWidth="6" {...strokeReveal}/>}
    {delta? <g>{kind==='impulse'&&tx.filter(t=>t!==0).map(t=><circle key={t} cx={x(t)} cy={y(0)} r="6" fill={amber}/>)}<line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(1)} stroke={amber} strokeWidth="6"/>{kind==='dirac'?<><path d={'M '+(x(0)-11)+' '+(y(1)+16)+' L '+x(0)+' '+(y(1)-6)+' L '+(x(0)+11)+' '+(y(1)+16)+' Z'} fill={amber}/><text x={x(0)+30} y={y(1)} fill={amber} fontSize="28">Luas = 1</text></>:<circle cx={x(0)} cy={y(1)} r="10" fill={amber}/>}</g>:!wave&&<polyline points={plot(work)} stroke={blue} strokeWidth="6" fill="none" {...strokeReveal}/>}
    {showSamples&&Array.from({length:dots+1},(_,n)=>n).filter(n=>special<0||n<=special).map(n=>{
      const t=n/dots;
      const active=n===special;
      const amount=special>=0?(active?mark:1):reveal(frame,fps*.4+n*fps*.085,fps*.3);
      const tip=y(sine(t)*amount);
      return <g key={n} opacity={amount}>
        {active&&<line x1={x(t)} x2={x(t)} y1="112" y2="474" stroke={amber} strokeWidth="2" strokeDasharray="7 7" opacity=".55"/>}
        <line x1={x(t)} x2={x(t)} y1={y(0)} y2={tip} stroke={amber} strokeWidth="4"/>
        {active&&<circle cx={x(t)} cy={tip} r={16+10*amount} fill="none" stroke={amber} opacity=".32" strokeWidth="3"/>}
        <circle cx={x(t)} cy={tip} r={active?12:7} fill={amber}/>
      </g>;
    })}
    {kind==='period'&&<g opacity={mark}>
      <line x1={x(0)} x2={x(.5)*mark+x(0)*(1-mark)} y1="66" y2="66" stroke={amber} strokeWidth="4"/>
      {[0,.5].map(t=><line key={t} x1={x(t)} x2={x(t)} y1="61" y2="93" stroke={amber} strokeWidth="4"/>)}
      <text x={x(.25)} y="51" textAnchor="middle" fill={amber} fontSize="27">T = 0,5 s</text>
    </g>}
  </svg>;
}

function Shot({cue}:{cue:Cue}) {
  const f=useCurrentFrame(),{fps}=useVideoConfig();
  const index=Number(cue.file.slice(1,3))-1;
  const [fraction,keyword]=emphasis[index];
  const speechEnd=cue.captions.at(-1)?.end??cue.frames;
  const focus=Math.round(speechEnd*fraction);
  const enter=reveal(f,0,fps*.42);
  const highlight=reveal(f,focus,fps*.45);
  const questionHold=cue.kind==='question'&&f>=speechEnd;
  const caption=cue.captions.find(c=>f>=c.start&&f<c.end);
  return <AbsoluteFill style={{background:'#eef4fc',color:navy,fontFamily:'Arial, sans-serif',padding:'62px 110px'}}>
    <div style={{fontSize:31,fontWeight:700,color:blue}}>Sistem Linear · Pertemuan 1</div>
    <h1 style={{fontSize:78,margin:'32px 0 12px',lineHeight:1.03,opacity:enter,transform:'translateY('+14*(1-enter)+'px)'}}>{cue.title}</h1>
    <div style={{marginTop:31,alignSelf:'center'}}><Graph kind={cue.kind} frame={f} focus={focus} fps={fps}/></div>
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:22,marginTop:12,minHeight:55}}>
      <span style={{fontSize:32,fontWeight:700,color:amber,background:'#fff2dc',borderRadius:12,padding:'7px 17px',
        opacity:highlight,transform:'translateY('+12*(1-highlight)+'px)'}}>
        {questionHold?'Waktu untuk menjawab · '+Math.ceil((cue.frames-f)/fps)+' dtk':keyword}
      </span>
      {cue.note&&<span style={{fontSize:28,color:blue,opacity:highlight}}>{cue.note}</span>}
    </div>
    <div style={{position:'absolute',left:180,right:180,bottom:56,textAlign:'center',fontSize:39,lineHeight:1.23}}>
      {caption&&<span style={{background:navy,color:'white',padding:'6px 14px',boxDecorationBreak:'clone'}}>{caption.text}</span>}
    </div>
    <Audio src={staticFile('audio/'+cue.file)}/>
  </AbsoluteFill>;
}
const Episode=()=> <Series>{cues.map(cue=><Series.Sequence key={cue.file} durationInFrames={cue.frames}><Shot cue={cue}/></Series.Sequence>)}</Series>;
const Root=()=> <Composition id="SL-EP01" component={Episode} width={1920} height={1080} fps={30} durationInFrames={cues.reduce((n,c)=>n+c.frames,0)}/>;
registerRoot(Root);

