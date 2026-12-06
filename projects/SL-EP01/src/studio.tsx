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

const teachingPoints: readonly (readonly string[])[] = [
  [
    "Satu besaran, dua representasi.",
    "Bandingkan kurva dan nilai yang dicatat."
  ],
  [
    "Kurva biru menunjukkan model tegangan.",
    "Titik oranye menunjukkan waktu pencatatan."
  ],
  [
    "Besaran yang diamati adalah tegangan.",
    "Sumbu vertikal menggunakan satuan volt."
  ],
  [
    "Waktu t dapat bernilai real.",
    "Kurva memberi nilai di antara tanda sumbu."
  ],
  [
    "Indeks n mengambil nilai bulat.",
    "Setiap indeks menunjuk satu sampel."
  ],
  [
    "Ts adalah selang antar sampel.",
    "Jika Ts = 0,125 s, maka n = 2 berarti t = 0,250 s."
  ],
  [
    "Nilai pecahan tetap bisa muncul.",
    "Sampling memilih waktu evaluasi."
  ],
  [
    "Amplitudo 2 V dan frekuensi 2 Hz.",
    "Dua siklus berlangsung dalam satu detik."
  ],
  [
    "Puncak +2 V dan lembah −2 V.",
    "Selisih puncak ke puncak = 4 V."
  ],
  [
    "f = 2 Hz memberi T = 0,5 s.",
    "Ukur antara dua titik dengan fase sama."
  ],
  [
    "n = 0 → t = 0 s",
    "x[0] = 2 sin(0) = 0 V"
  ],
  [
    "n = 1 → t = 0,125 s",
    "x[1] = 2 sin(π/2) = 2 V"
  ],
  [
    "n = 2 → t = 0,250 s",
    "x[2] = 2 sin(π) = 0 V"
  ],
  [
    "n = 3 → t = 0,375 s",
    "x[3] = 2 sin(3π/2) = −2 V"
  ],
  [
    "n: 0 · 1 · 2 · 3 · 4",
    "x[n] (V): 0 · 2 · 0 · −2 · 0",
    "Sampel n = 4 membuka siklus berikutnya."
  ],
  [
    "Sebelum t = 0, nilainya 0.",
    "Sesudah t = 0, nilainya tetap 1."
  ],
  [
    "Tepi naik pada t = 0 s.",
    "Tepi turun pada t = 1 s.",
    "Lebar pulsa = 1 s."
  ],
  [
    "δ[0] = 1",
    "δ[n] = 0 untuk n ≠ 0."
  ],
  [
    "Panah menandai lokasi impuls pada t = 0.",
    "Angka 1 menyatakan luas total impuls."
  ],
  [
    "Nilai awal = 2.",
    "Kurva mendekati nol seiring waktu."
  ],
  [
    "Periode T = 0,5 s.",
    "Interval baru Ts = 0,0625 s.",
    "Hitung T ÷ Ts sebelum jawaban muncul."
  ],
  [
    "T ÷ Ts = 0,5 ÷ 0,0625 = 8.",
    "Satu periode memuat indeks 0 sampai 7."
  ],
  [
    "Gunakan Ts = 0,25 s.",
    "Hitung pada t = 0; 0,25; 0,50 s.",
    "Bandingkan ketiga sampel dengan kurva."
  ]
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
  const tx=wave?([0,.25,.5,.75,1]):[-1,0,1,2,3];
  const base=kind==='sample'||kind==='question'||kind==='answer'?theme.reference:blue;
  const work = kind==='step'?[[-1,0],[0,0],[0,1],[3,1]]:kind==='pulse'?[[-1,0],[0,0],[0,1],[1,1],[1,0],[3,0]]:pts.map(p=>[p*3,2*Math.exp(-p*4)]);
  const delta=kind==='impulse'||kind==='dirac';
  return <svg width="100%" height="auto" viewBox="0 0 1510 530" role="img" aria-label={kind}>
    <rect x="3" y="3" width="1495" height="520" rx="25" fill={theme.paper} stroke={grid} strokeWidth="3"/>
    {[-2,-1,0,1,2].map(v=><g key={v}><line x1="128" x2="1388" y1={y(v)} y2={y(v)} stroke={v===0?navy:grid} strokeWidth={v===0?2:1}/><text x="104" y={y(v)+9} textAnchor="end" fontSize="33" fill={navy}>{v}</text></g>)}
    {tx.map(v=><g key={v}><line x1={x(v)} x2={x(v)} y1="104" y2="474" stroke={grid}/><text x={x(v)} y="507" textAnchor="middle" fontSize="33" fill={navy}>{kind==='impulse'?v:String(v).replace('.',',')}</text></g>)}
    <text x="47" y="74" fontSize="34" fontWeight="700" fill={navy}>{wave?'Tegangan (V)':'Amplitudo'}</text>
    <text x="1465" y="507" fontSize="29" textAnchor="end" fill={navy}>{kind==='impulse'?'n':'t (s)'}</text>
    {wave&&<polyline points={plot(pts.map(t=>[t,sine(t)]))} fill="none" stroke={base} strokeWidth="6" {...strokeReveal}/>}
    {delta? <g>{kind==='impulse'&&tx.filter(t=>t!==0).map(t=><circle key={t} cx={x(t)} cy={y(0)} r="6" fill={amber}/>)}<line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(1)} stroke={amber} strokeWidth="6"/>{kind==='dirac'?<><path d={'M '+(x(0)-11)+' '+(y(1)+16)+' L '+x(0)+' '+(y(1)-6)+' L '+(x(0)+11)+' '+(y(1)+16)+' Z'} fill={amber}/><text x={x(0)+30} y={y(1)} fill={amber} fontSize="35">Luas = 1</text></>:<circle cx={x(0)} cy={y(1)} r="10" fill={amber}/>}</g>:!wave&&<polyline points={plot(work)} stroke={blue} strokeWidth="6" fill="none" {...strokeReveal}/>}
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
      <text x={x(.25)} y="51" textAnchor="middle" fill={amber} fontSize="34">T = 0,5 s</text>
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

function TeachingCue({cue,focus,keyword,speechEnd,points}:{cue:Cue;focus:number;keyword:string;speechEnd:number;points:readonly string[]}) {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const enter=spring({frame:frame-focus,fps,config:theme.entrance});
  const exit=1-reveal(frame,cue.frames-fps*.22,fps*.22);
  const sweep=reveal(frame,focus+fps*.14,fps*.41);
  const questionHold=cue.kind==='question'&&frame>=speechEnd;
  return <aside style={{boxSizing:'border-box',alignSelf:'center',padding:'30px 27px',minWidth:0,
    background:theme.paper,border:'2px solid '+theme.grid,borderRadius:24,opacity:exit}}>
    <span style={{position:'relative',isolation:'isolate',fontVariantNumeric:'tabular-nums',
      display:'inline-block',fontSize:33,fontWeight:700,color:amber,padding:'7px 13px',opacity:enter,
      translate:'0 '+(13*(1-enter)-6*(1-exit))+'px',scale:.96+.04*enter}}>
      <span style={{position:'absolute',inset:0,zIndex:-1,background:theme.highlight,borderRadius:12,
        scale:sweep+' 1',transformOrigin:'left center'}}/>
      {questionHold?'Waktu untuk menjawab: '+Math.ceil((cue.frames-frame)/fps)+' dtk':keyword}
    </span>
    <ul style={{margin:'24px 0 0',paddingLeft:34,display:'grid',gap:15}}>
      {points.map((point,index)=>{
        const show=reveal(frame,focus+fps*(.22+index*.46),fps*.42);
        return <li key={point} style={{fontSize:33,lineHeight:1.24,opacity:show,translate:'0 '+10*(1-show)+'px',
          fontVariantNumeric:'tabular-nums'}}>{point}</li>;
      })}
    </ul>
  </aside>;
}

function Captions({captions}:{captions:Cue['captions']}) {
  const frame=useCurrentFrame();
  const caption=captions.find(({start,end})=>frame>=start&&frame<end);
  return <div style={{position:'absolute',left:180,right:180,bottom:56,textAlign:'center',fontSize:39,lineHeight:1.23}}>
    {caption&&<span style={{background:navy,color:theme.paper,padding:'6px 14px',boxDecorationBreak:'clone'}}>{caption.text}</span>}
  </div>;
}

const objects = {
  sensor: {label:'Sensor', shape:<><rect x="6" y="10" width="26" height="20" rx="5"/><path d="M32 20h9m-23 5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"/></>},
  scope: {label:'Osiloskop', shape:<><rect x="4" y="7" width="40" height="28" rx="5"/><path d="M9 22h5l4-7 5 12 5-6h4m4-5h3m-3 9h3m-18 10v5m-7 0h14"/></>},
  logger: {label:'Pencatat sampel', shape:<><rect x="8" y="6" width="32" height="34" rx="4"/><path d="M15 15h18m-18 8h11m-11 8h18"/></>},
  switch: {label:'Sakelar', shape:<><circle cx="11" cy="24" r="3"/><circle cx="37" cy="24" r="3"/><path d="M2 24h6m6-1 17-12m9 13h6"/></>},
} as const;

type ObjectName=keyof typeof objects;

function ContextIcons({index,focus}:{index:number;focus:number}) {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const items:readonly ObjectName[]=index===0?['sensor','scope','logger']:
    index===1?['sensor','logger']:index===15?['switch']:[];
  if(!items.length)return null;
  return <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:24,marginBottom:23}}>
    {items.map((item,order)=>{
      const progress=reveal(frame,focus+order*fps*.16,fps*.35);
      return <div key={item} style={{display:'flex',alignItems:'center',gap:11,fontSize:28,fontWeight:700,
        padding:'8px 14px',background:theme.paper,borderRadius:14,opacity:progress,translate:'0 '+12*(1-progress)+'px'}}>
        <svg width="43" height="43" viewBox="0 0 48 46" fill="none" stroke={blue}
          strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{objects[item].shape}</svg>
        <span>{objects[item].label}</span>
      </div>;
    })}
  </div>;
}

function Plot({kind,focus,index}:{kind:string;focus:number;index:number}) {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  return <div style={{minWidth:0,alignSelf:'center'}}><ContextIcons index={index} focus={focus}/><Graph kind={kind} frame={frame} focus={focus} fps={fps}/></div>;
}

function Shot({cue,index}:{cue:Cue;index:number}) {
  const [fraction,keyword]=emphasis[index];
  const speechEnd=cue.captions.at(-1)?.end??cue.frames;
  const focus=Math.round(speechEnd*fraction);
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at 9% 0%, ${theme.sky}, transparent 43%), radial-gradient(ellipse at 98% 94%, ${theme.sand}, transparent 32%), ${theme.base}`,
    color:navy,fontFamily:theme.font,padding:'62px 110px'}}>
    <div style={{fontSize:31,fontWeight:700,color:blue}}>Sistem Linear &middot; Pertemuan 1</div>
    <LessonTitle title={cue.title}/>
    <div style={{display:'grid',gridTemplateColumns:'minmax(0,7fr) minmax(0,3fr)',gap:30,
      position:'absolute',top:265,left:110,right:110,bottom:195}}>
      <Plot kind={cue.kind} focus={focus} index={index}/>
      <TeachingCue cue={cue} focus={focus} keyword={keyword} speechEnd={speechEnd} points={teachingPoints[index]}/>
    </div>
    <Captions captions={cue.captions}/>
    <Audio src={staticFile('audio/'+cue.file)}/>
  </AbsoluteFill>;
}
const Episode=()=> <Series>{cues.map((cue,index)=><Series.Sequence key={cue.file} name={cue.file.replace('.wav','')+' '+cue.title} durationInFrames={cue.frames}><Shot cue={cue} index={index}/></Series.Sequence>)}</Series>;
const Root=()=> <Composition id="SL-EP01" component={Episode} width={1920} height={1080} fps={30} durationInFrames={cues.reduce((n,c)=>n+c.frames,0)}/>;
registerRoot(Root);

