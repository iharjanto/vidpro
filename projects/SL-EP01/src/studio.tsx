import React from 'react';
import {AbsoluteFill, Audio, Composition, Series, registerRoot, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing, spring} from 'remotion';
import cues from './timeline.json';

const theme={
  ink:'#14213d', signal:'#2366cc', focus:'#ad5200', grid:'#dbe6f3',
  paper:'#fff', base:'#eef4fc', sky:'#cfe2ff', sand:'#ffe7c4',
  highlight:'#fff2dc', reference:'#7d9bbd', font:'Arial, sans-serif',
  entrance:{damping:22, stiffness:195, mass:.8, overshootClamping:true},
};
const {ink:navy, signal:blue, focus:amber, grid}=theme;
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
  const isStudy=kind==='sample'||kind==='answer'||special>=0;
  const strokeReveal={pathLength:1,strokeDasharray:1,strokeDashoffset:isStudy?0:1-trace};
  const tx=wave?(kind==='answer'?[0,.25,.5,.75,1]:[0,.125,.25,.375,.5,.625,.75,.875,1]):[-1,0,1,2,3];
  const base=kind==='sample'||kind==='question'||kind==='answer'?theme.reference:blue;
  const work = kind==='step'?[[-1,0],[0,0],[0,1],[3,1]]:kind==='pulse'?[[-1,0],[0,0],[0,1],[1,1],[1,0],[3,0]]:pts.map(p=>[p*3,2*Math.exp(-p*4)]);
  const delta=kind==='impulse'||kind==='dirac';
  return <svg width="1510" height="530" viewBox="0 0 1510 530" role="img" aria-label={kind}>
    <rect x="3" y="3" width="1495" height="520" rx="25" fill={theme.paper} stroke={grid} strokeWidth="3"/>
    {[-2,-1,0,1,2].map(v=><g key={v}><line x1="128" x2="1388" y1={y(v)} y2={y(v)} stroke={v===0?navy:grid} strokeWidth={v===0?2:1}/><text x="104" y={y(v)+9} textAnchor="end" fontSize="24" fill={navy}>{v}</text></g>)}
    {tx.map(v=><g key={v}><line x1={x(v)} x2={x(v)} y1="104" y2="474" stroke={grid}/><text x={x(v)} y="507" textAnchor="middle" fontSize="24" fill={navy}>{kind==='impulse'?v:String(v).replace('.',',')}</text></g>)}
    <text x="47" y="74" fontSize="27" fontWeight="700" fill={navy}>{wave?'Tegangan (V)':'Amplitudo'}</text>
    <text x="1465" y="507" fontSize="23" textAnchor="end" fill={navy}>{kind==='impulse'?'n':'t (s)'}</text>
    {wave&&<polyline points={plot(pts.map(t=>[t,sine(t)]))} fill="none" stroke={base} strokeWidth="6" {...strokeReveal}/>}
    {delta? <g>{kind==='impulse'&&tx.filter(t=>t!==0).map(t=><circle key={t} cx={x(t)} cy={y(0)} r="6" fill={amber}/>)}<line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(1)} stroke={amber} strokeWidth="6"/>{kind==='dirac'?<><path d={'M '+(x(0)-11)+' '+(y(1)+16)+' L '+x(0)+' '+(y(1)-6)+' L '+(x(0)+11)+' '+(y(1)+16)+' Z'} fill={amber}/><text x={x(0)+30} y={y(1)} fill={amber} fontSize="28">Luas = 1</text></>:<circle cx={x(0)} cy={y(1)} r="10" fill={amber}/>}</g>:!wave&&<polyline points={plot(work)} stroke={blue} strokeWidth="6" fill="none" {...strokeReveal}/>}
    {showSamples&&Array.from({length:dots+1},(_,n)=>n).filter(n=>special<0||n<=special).map(n=>{
      const t=n/dots;
      const active=n===special;
      const amount=special>=0?(active?mark:1):reveal(frame,(kind==='answer'?focus:fps*.4)+n*fps*.11,fps*.32);
      const tip=y(sine(t)*amount);
      return <g key={n} opacity={amount}>
        {active&&<line x1={x(t)} x2={x(t)} y1="112" y2="474" stroke={amber} strokeWidth="2" strokeDasharray="7 7" opacity=".55"/>}
        <line x1={x(t)} x2={x(t)} y1={y(0)} y2={tip} stroke={amber} strokeWidth="4"/>
        {active&&<circle cx={x(t)} cy={tip} r={16+10*amount+2*Math.sin(Math.max(0,frame-focus)/fps*4)} fill="none" stroke={amber} opacity=".32" strokeWidth="3"/>}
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

function LessonTitle({title}:{title:string}) {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const enter=spring({frame,fps,config:theme.entrance});
  return <h1 style={{fontSize:76,margin:'32px 0 12px',lineHeight:1.03,letterSpacing:-1.9,
    opacity:enter,translate:'0 '+20*(1-enter)+'px',scale:.98+.02*enter,transformOrigin:'left center'}}>{title}</h1>;
}

function TeachingCue({cue,focus,keyword,speechEnd}:{cue:Cue;focus:number;keyword:string;speechEnd:number}) {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const enter=spring({frame:frame-focus,fps,config:theme.entrance});
  const exit=1-reveal(frame,cue.frames-fps*.22,fps*.22);
  const sweep=reveal(frame,focus+fps*.14,fps*.41);
  const questionHold=cue.kind==='question'&&frame>=speechEnd;
  const note=reveal(frame,focus+fps*.22,fps*.42);
  return <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:22,marginTop:12,minHeight:55,opacity:exit}}>
    <span style={{position:'relative',isolation:'isolate',fontVariantNumeric:'tabular-nums',
      fontSize:32,fontWeight:700,color:amber,padding:'7px 17px',opacity:enter,
      translate:'0 '+(13*(1-enter)-6*(1-exit))+'px',scale:.96+.04*enter}}>
      <span style={{position:'absolute',inset:0,zIndex:-1,background:theme.highlight,borderRadius:12,
        scale:sweep+' 1',transformOrigin:'left center'}}/>
      {questionHold?'Waktu untuk menjawab: '+Math.ceil((cue.frames-frame)/fps)+' dtk':keyword}
    </span>
    {cue.note&&cue.note!==keyword&&<span style={{fontSize:28,color:blue,opacity:note,translate:'0 '+8*(1-note)+'px'}}>{cue.note}</span>}
  </div>;
}

function Captions({captions}:{captions:Cue['captions']}) {
  const frame=useCurrentFrame();
  const caption=captions.find(({start,end})=>frame>=start&&frame<end);
  return <div style={{position:'absolute',left:180,right:180,bottom:56,textAlign:'center',fontSize:39,lineHeight:1.23}}>
    {caption&&<span style={{background:navy,color:theme.paper,padding:'6px 14px',boxDecorationBreak:'clone'}}>{caption.text}</span>}
  </div>;
}

function Plot({kind,focus}:{kind:string;focus:number}) {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  return <div style={{marginTop:31,alignSelf:'center'}}><Graph kind={kind} frame={frame} focus={focus} fps={fps}/></div>;
}

function Shot({cue,index}:{cue:Cue;index:number}) {
  const [fraction,keyword]=emphasis[index];
  const speechEnd=cue.captions.at(-1)?.end??cue.frames;
  const focus=Math.round(speechEnd*fraction);
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at 9% 0%, ${theme.sky}, transparent 43%), radial-gradient(ellipse at 98% 94%, ${theme.sand}, transparent 32%), ${theme.base}`,
    color:navy,fontFamily:theme.font,padding:'62px 110px'}}>
    <div style={{fontSize:31,fontWeight:700,color:blue}}>Sistem Linear &middot; Pertemuan 1</div>
    <LessonTitle title={cue.title}/>
    <Plot kind={cue.kind} focus={focus}/>
    <TeachingCue cue={cue} focus={focus} keyword={keyword} speechEnd={speechEnd}/>
    <Captions captions={cue.captions}/>
    <Audio src={staticFile('audio/'+cue.file)}/>
  </AbsoluteFill>;
}
const Episode=()=> <Series>{cues.map((cue,index)=><Series.Sequence key={cue.file} name={cue.file.replace('.wav','')+' '+cue.title} durationInFrames={cue.frames}><Shot cue={cue} index={index}/></Series.Sequence>)}</Series>;
const Root=()=> <Composition id="SL-EP01" component={Episode} width={1920} height={1080} fps={30} durationInFrames={cues.reduce((n,c)=>n+c.frames,0)}/>;
registerRoot(Root);

