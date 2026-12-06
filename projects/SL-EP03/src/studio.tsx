import type {ReactNode} from 'react';
import {
  AbsoluteFill, Audio, Composition, Easing, Sequence, interpolate,
  registerRoot, staticFile, useCurrentFrame,
} from 'remotion';
import lesson from '../content-package.json';
import timeline from './timeline.json';

const {width, height, fps} = lesson.config;
type Scene = typeof lesson.scenes[number];
type Timing = typeof timeline[number];
const ink = '#f1f5f9';
const muted = '#a9c1db';
const blue = '#62b8ff';
const amber = '#fbbf45';
const rise = (f: number, start: number, span = 18) => interpolate(f, [start, start + span], [0, 1], {
  easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
});

const SVG = ({children, label}: {children: ReactNode; label: string}) =>
  <svg width="100%" height="100%" viewBox="0 0 1100 630" fill={ink} fontSize="29" role="img" aria-label={label}>
    {children}
  </svg>;

const Arrow = ({from, to, y, color}: {from: number; to: number; y: number; color: string}) =>
  <path d={`M${from} ${y}H${to}m-17 -12 17 12 -17 12`} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round"/>;

const Clipping = ({scene, progress}: {scene: Scene; progress: number}) => {
  const x = (v: number) => 550 + 220 * v;
  const y = (v: number) => 306 - 130 * v;
  const ticks = [-1.5, -1, 0, 1, 1.5];
  const limits = [-1, 1];
  return <SVG label="Kurva transfer saturasi, dengan saturasi pada minus satu dan plus satu volt">
    {ticks.map(v => <g key={v} fill={muted} fontSize="22">
      <line x1={x(v)} y1="90" x2={x(v)} y2="525" stroke="#294361" />
      <text x={x(v)} y="562" textAnchor="middle">{v.toLocaleString('id-ID')}</text>
    </g>)}
    {limits.map(v => <g key={v} fill={muted} fontSize="22">
      <path d={`M135 ${y(v)}H965`} stroke="#294361" strokeDasharray="8 8"/>
      <text x="121" y={y(v)+8} textAnchor="end">{v}</text>
    </g>)}
    <path d="M135 306H965M550 90V525" stroke="#a3bfdc" strokeWidth="2"/>
    <text x="935" y="602" textAnchor="end">Masukan x (V)</text>
    <text x="136" y="67">Keluaran y (V)</text>
    <path d={`M${x(-1.65)} ${y(-1)}H${x(-1)}L${x(1)} ${y(1)}H${x(1.65)}`} fill="none" stroke={blue} strokeWidth="7" strokeLinecap="round"/>
    <path d={`M${x(-1.55)} ${y(-1.55)}L${x(1.55)} ${y(1.55)}`} fill="none" stroke="#7292af" strokeWidth="2" strokeDasharray="8 8"/>
    <g opacity={progress}>
      <path d={`M${x(1.5)} ${y(0)}V${y(1)}H${x(0)}`} fill="none" stroke={amber} strokeDasharray="7 7" strokeWidth="3"/>
      <circle cx={x(1.5)} cy={y(1)} r="11" fill={amber}/>
      <text x={x(1.5)-10} y={y(1)+46} fill={amber} textAnchor="end">1,50 V → 1,00 V</text>
      {scene.id.endsWith('-02') && <text x="255" y={y(-1)+49} fill={muted}>Batas bawah −1 V</text>}
    </g>
  </SVG>;
};

const Block = ({detail, progress}: {detail: string[]; progress: number}) =>
  <SVG label={detail.join(' menjadi ')}>
    <g opacity={.4 + .6 * progress}>
      <text x="145" y="320" textAnchor="middle" fill={blue} fontSize="35">{detail[0]}</text>
      <Arrow from={252} to={365} y={308} color={blue}/>
      <rect x="396" y="221" width="304" height="174" rx="25" fill="#173859" stroke="#467bad" strokeWidth="3"/>
      <text x="548" y="327" textAnchor="middle" fontSize="53" fontWeight="700">{detail[1]}</text>
      <Arrow from={731} to={844} y={308} color={amber}/>
      <text x="962" y="320" textAnchor="middle" fill={amber} fontSize="35">{detail[2]}</text>
    </g>
    <text x="145" y="384" textAnchor="middle" fill={muted}>Masukan</text>
    <text x="962" y="384" textAnchor="middle" fill={muted}>Keluaran</text>
  </SVG>;

const Samples = ({scene, progress}: {scene: Scene; progress: number}) => {
  const positions = [-2, -1, 0, 1, 2];
  const x = (n: number) => 550 + n * 166;
  if (scene.indices) {
    return <SVG label="Sampel masa lalu, sekarang, dan masa depan">
      <Arrow from={157} to={974} y={320} color={muted}/>
      <text x="980" y="328" fill={muted}>n</text>
      {positions.map(k => {
        const active = scene.indices?.includes(k);
        return <g key={k}>
          <circle cx={x(k)} cy="320" r={active ? 10 + 6 * progress : 7} fill={active ? amber : '#527595'}/>
          <text x={x(k)} y="383" textAnchor="middle" fill={active ? amber : muted}>{k < 0 ? `n−${-k}` : k > 0 ? `n+${k}` : 'n'}</text>
        </g>;
      })}
      <text x={x(-1)} y="244" textAnchor="middle" fill={muted}>Masa lalu</text>
      <text x={x(0)} y="244" textAnchor="middle" fill={ink}>Sekarang</text>
      <text x={x(1)} y="244" textAnchor="middle" fill={muted}>Masa depan</text>
      <text x="550" y="493" fill={amber} textAnchor="middle" opacity={progress}>● Sampel yang dibaca</text>
    </SVG>;
  }
  const [nTop, vTop, nBottom, vBottom] = scene.stem ?? [0, 0, 0, 0];
  const panels = [{n:nTop,v:vTop,y:245,color:blue}, {n:nBottom,v:vBottom,y:516,color:amber}];
  return <SVG label={scene.detail.join('. ')}>
    {panels.map(({n,v,y,color}, panel) => <g key={y} opacity={panel === 0 ? 1 : progress}>
      <text x="158" y={y-128} fill={color} fontSize="29">{scene.detail[panel]}</text>
      <Arrow from={158} to={964} y={y} color={muted}/>
      <text x="979" y={y+9} fill={muted}>n</text>
      <text x="138" y={y-84} textAnchor="end" fontSize="22" fill={muted}>1</text>
      <path d={`M156 ${y-91}H948`} stroke="#335372" strokeDasharray="6 8"/>
      {positions.map(k => <g key={k}>
        <circle cx={x(k)} cy={y} r="5" fill={color}/>
        <text x={x(k)} y={y+45} textAnchor="middle" fill={muted} fontSize="24">{k}</text>
      </g>)}
      {v>0 && <g stroke={color} fill={color}><path d={`M${x(n)} ${y}v${-91*v}`} strokeWidth="6"/><circle cx={x(n)} cy={y-91*v} r="9"/></g>}
    </g>)}
  </SVG>;
};

const Comparison = ({detail, f, cue}: {detail: string[]; f: number; cue: number}) =>
  <div style={{display:'grid',gap:22,width:'90%',margin:'0 auto'}}>
    {detail.map((entry,i) => {
      const p=rise(f, i===0?10:cue);
      const color=i===0?blue:amber;
      return <div key={entry} style={{
        opacity:p, transform:`translateX(${22*(1-p)}px)`, borderLeft:`6px solid ${color}`,
        background:'#122842', borderRadius:18, padding:'31px 36px', minHeight:100,
        display:'flex', alignItems:'center', color, fontSize:41, fontWeight:650, lineHeight:1.2,
      }}>{entry}</div>;
    })}
  </div>;

const Shot = ({scene,time}: {scene: Scene; time: Timing}) => {
  const frame=useCurrentFrame();
  const entrance=rise(frame,0);
  const cue=time.captions[1]?.start ?? Math.floor(time.speech*.42);
  const progress=rise(frame,cue);
  const caption=time.captions.find(c=>c.start<=frame && frame<c.end);
  const countdown=scene.pause && frame>=time.speech ? Math.ceil((time.frames-frame)/fps) : 0;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 76% 45%, #152f50, #0a1628 75%)',color:ink,fontFamily:'Arial, sans-serif',padding:'58px 72px'}}>
    <header style={{display:'flex',justifyContent:'space-between',fontSize:26,color:muted}}>
      <span>SISTEM LINEAR · PERTEMUAN 3</span><span>SISTEM DAN SIFATNYA</span>
    </header>
    <main style={{display:'grid',gridTemplateColumns:'30% 70%',height:755,alignItems:'center'}}>
      <section style={{paddingRight:36,opacity:entrance,transform:`translateY(${15*(1-entrance)}px)`}}>
        <div style={{color:blue,fontSize:29,fontWeight:700,marginBottom:24}}>{scene.group}</div>
        <div style={{fontSize:scene.on_screen_text.length>48?43:53,lineHeight:1.17,fontWeight:750}}>{scene.on_screen_text}</div>
        <div style={{width:130*rise(frame,12),height:5,background:amber,marginTop:25}}/>
        {countdown>0 && <div style={{fontSize:42,color:amber,marginTop:29,fontVariantNumeric:'tabular-nums'}}>Prediksi · {countdown} s</div>}
      </section>
      <section style={{height:640,display:'grid',alignItems:'center',opacity:rise(frame,4)}}>
        {scene.kind==='clip' ? <Clipping scene={scene} progress={progress}/> :
          scene.kind==='block' ? <Block detail={scene.detail} progress={progress}/> :
          scene.kind==='stem'||scene.kind==='indices' ? <Samples scene={scene} progress={progress}/> :
          <Comparison detail={scene.detail} f={frame} cue={cue}/>}
      </section>
    </main>
    <footer style={{position:'absolute',left:140,right:140,bottom:54,height:123,display:'grid',placeItems:'center',textAlign:'center'}}>
      {caption && <span style={{background:'#030813',padding:'14px 27px',borderRadius:12,maxWidth:1490,fontSize:36,lineHeight:1.23}}>{caption.text}</span>}
    </footer>
    <Audio src={staticFile(`audio/${time.file}`)}/>
  </AbsoluteFill>;
};

let cursor=0;
const items=timeline.map((time,index)=>{
  const from=cursor;
  cursor+=time.frames;
  return {scene:lesson.scenes[index],time,from};
});
const Episode=()=> <AbsoluteFill>{items.map(({scene,time,from})=>
  <Sequence key={scene.id} name={scene.id} from={from} durationInFrames={time.frames}>
    <Shot scene={scene} time={time}/>
  </Sequence>
)}</AbsoluteFill>;

registerRoot(()=> <Composition id="SL-EP03" component={Episode} width={width} height={height} fps={fps} durationInFrames={cursor}/>);
