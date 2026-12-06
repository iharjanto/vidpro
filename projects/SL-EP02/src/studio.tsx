import {AbsoluteFill, Audio, Composition, Easing, Sequence, interpolate, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import timeline from './timeline.json';

const ink = '#f1f5f9';
const blue = '#60a5fa';
const gold = '#fbbf24';
const grid = '#334155';
const tx = (t: number) => 88 + (t + 3) * 117;
const vy = (v: number) => 370 - v * 106;
const ease = (f: number, start: number, end: number) =>
  interpolate(f, [start, end], [0, 1], {easing: Easing.out(Easing.cubic), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

type Pulse = {left: number; right: number; height: number; startHeight?: number};
const original: Pulse = {left: 0, right: 2, height: 1};
const targets: Record<number, Pulse> = {
  4: {...original, height: 2}, 5: {...original, height: -1}, 6: {...original, height: 2},
  9: {left: 2, right: 4, height: 1}, 10: {left: 2, right: 4, height: 1},
  11: {left: 2, right: 4, height: 1}, 12: {left: -2, right: 0, height: 1},
  15: {left: 0, right: 1, height: 1}, 16: {left: 0, right: 4, height: 1},
  17: {left: -2, right: 0, height: 1}, 19: {left: 0, right: 1, height: 1},
  23: {left: 2, right: 3, height: 1}, 24: {left: 2, right: 3, height: 1},
  25: {left: 2, right: 3, height: 1}, 28: {left: -1, right: 1, height: 1},
  29: {left: -1, right: 1, height: 1},
};

const PulseTrace = ({pulse, color, dashed = false}: {pulse: Pulse; color: string; dashed?: boolean}) => (
  <polyline fill="none" stroke={color} strokeWidth={dashed ? 4 : 7} strokeDasharray={dashed ? '12 9' : undefined}
    points={[[ -3,0 ],[pulse.left,0],[pulse.left,pulse.startHeight ?? pulse.height],[pulse.right,pulse.height],[pulse.right,0],[5,0]].map(([t,v]) => `${tx(t)},${vy(v)}`).join(' ')} />
);

const Axis = ({discrete}: {discrete: boolean}) => <>
  {[-3,-2,-1,0,1,2,3,4,5].map(t => <g key={t}>
    <path d={`M${tx(t)} 102V540`} stroke={t === 0 ? '#89a1bd' : grid} strokeWidth={t === 0 ? 2 : 1} />
    <text x={tx(t)} y={574} textAnchor="middle">{t}</text>
  </g>)}
  {[-1,0,1,2].map(v => <g key={v}>
    <path d={`M88 ${vy(v)}H1024`} stroke={v === 0 ? '#89a1bd' : grid} strokeWidth={v === 0 ? 2 : 1} />
    <text x={65} y={vy(v)+8} textAnchor="end">{v}</text>
  </g>)}
  <text x={88} y={86}>{discrete ? 'Amplitudo' : 'Tegangan (V)'}</text>
  <text x={1024} y={617} textAnchor="end">{discrete ? 'Indeks n' : 'Waktu t (s)'}</text>
</>;

const labels: Record<number, string> = {
  1:'Pulsa sensor', 2:'Tepi naik dan tepi turun', 3:'Pulsa acuan', 4:'Penguatan amplitudo',
  5:'Refleksi amplitudo', 6:'Amplitudo berubah, waktu tetap', 7:'Operasi vertikal',
  8:'Baca argumen', 9:'Tepi awal', 10:'Tepi akhir', 11:'Tunda dua detik',
  12:'Majukan dua detik', 13:'Pergeseran diskrit', 14:'Dua kali waktu', 15:'Kompresi waktu',
  16:'Peregangan waktu', 17:'Refleksi waktu', 18:'Tanjakan memperlihatkan arah',
  19:'Periksa skala dan orientasi', 20:'Prediksi sebelum menghitung', 21:'Syarat pulsa aktif',
  22:'Tambah empat', 23:'Bagi dua', 24:'Substitusi kedua tepi', 25:'Kompresi lalu geser',
  26:'Peta titik jangkar', 27:'Latihan pembalikan dan geser', 28:'Peta dua tepi',
  29:'Pulsa hasil', 30:'Dari isyarat ke sistem',
};

const Graph = ({shot, f, duration}: {shot: number; f: number; duration: number}) => {
  const beat = Math.max(28, Math.round(duration * .38));
  const progress = ease(f, beat, beat + 21);
  const target = targets[shot];
  const ramp = shot === 18;
  const discrete = shot === 13;
  const endpoints = shot === 2 || shot === 3 ? [0,2] : shot === 9 ? [2] :
    shot === 10 ? [4] : shot === 28 ? [1,-1] : target ? [target.left,target.right] : [];
  return <svg viewBox="0 0 1100 655" width="100%" height="100%" fill={ink} fontSize="25" aria-label={labels[shot]}>
    {shot === 30 ? <>
      <text x="100" y="333" fontSize="38">x(t)</text>
      <path d="M215 321H365l-22 -14m22 14 -22 14 M735 321H885l-22 -14m22 14 -22 14" fill="none" stroke={gold} strokeWidth="6"/>
      <rect x="384" y="245" width="332" height="152" rx="20" fill="#172e48" stroke={blue} strokeWidth="3"/>
      <text x="550" y="333" fontSize="42" textAnchor="middle">Sistem</text><text x="913" y="333" fontSize="38">y(t)</text>
      <text x="100" y="397">Masukan</text><text x="913" y="397">Keluaran</text>
    </> : <>
      <Axis discrete={discrete} />
      {discrete ? [-3,-2,-1,0,1,2,3,4,5].map(n => <g key={n}>
        <circle cx={tx(n)} cy={vy(0)} r="5" fill={blue}/>
        {(n===0 || n===2) && <g opacity={n === 0 ? 1 : progress} stroke={n===0 ? blue : gold} fill={n===0 ? blue : gold}>
          <line x1={tx(n)} x2={tx(n)} y1={vy(0)} y2={vy(1)} strokeWidth="6"/><circle cx={tx(n)} cy={vy(1)} r="8"/>
        </g>}
      </g>) : <>
        <PulseTrace pulse={ramp ? {...original,startHeight:0,height:2} : original} color={blue} dashed={Boolean(target) || ramp}/>
        {shot===1 && <g opacity={progress} fill={gold}><text x={tx(-2)} y="174" textAnchor="middle">← lebih awal?</text><text x={tx(3.4)} y="174" textAnchor="middle">lebih lambat? →</text></g>}
        {shot===6 && <g opacity={progress}><PulseTrace pulse={{...original,height:-1}} color="#fda4af"/></g>}
        {shot===25 && <g opacity={ease(f,10,25)}><PulseTrace pulse={{left:0,right:1,height:1}} color="#fda4af" dashed/></g>}
        {ramp && <g opacity={progress}><PulseTrace pulse={{left:-2,right:0,startHeight:2,height:0}} color={gold}/><circle cx={tx(-2)} cy={vy(2)} r="8" fill={gold}/></g>}
        {target && ![9,10,28].includes(shot) && <g opacity={progress}><PulseTrace pulse={target} color={gold}/></g>}
        {endpoints.map((t,i) => <g key={t} opacity={ease(f,beat+i*10,beat+18+i*10)}>
          <line x1={tx(t)} x2={tx(t)} y1="109" y2="542" stroke={gold} strokeDasharray="6 7"/>
          <text x={tx(t)} y="133" textAnchor="middle" fill={gold}>{t} s</text>
        </g>)}
      </>}
      <circle cx="620" cy="77" r="6" fill={blue}/><text x="638" y="86">Acuan</text>
      {(target || ramp || discrete) && <g opacity={progress}><circle cx="808" cy="77" r="6" fill={gold}/><text x="826" y="86">Hasil</text></g>}
    </>}
  </svg>;
};

const Shot = ({item, number}: {item: typeof timeline[number]; number: number}) => {
  const f = useCurrentFrame();
  const entrance = ease(f, 0, 16);
  const accent = ease(f, 10, 25);
  const caption = item.captions.find(c => c.start <= f && f < c.end);
  const remaining = item.quiz && f >= item.speech ? Math.ceil((item.frames - f) / 30) : 0;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 76% 38%, #142744, #0a1426 72%)',color:ink,fontFamily:'Arial, sans-serif',padding:'56px 72px'}}>
    <Audio src={staticFile(`audio/${item.file}`)} />
    <header style={{display:'flex',justifyContent:'space-between',color:'#a7bad1',fontSize:26}}>
      <span>SISTEM LINEAR · PERTEMUAN 2</span><span>OPERASI ISYARAT</span>
    </header>
    <main style={{display:'grid',gridTemplateColumns:'30% 70%',alignItems:'center',height:775,gap:0}}>
      <section style={{paddingRight:28,opacity:entrance,transform:`translateY(${18 * (1-entrance)}px)`}}>
        <div style={{color:blue,fontSize:29,fontWeight:700,marginBottom:22}}>{labels[number]}</div>
        <div style={{fontSize:53,lineHeight:1.16,fontWeight:700}}>{item.point}</div>
        <div style={{width:136*accent,height:5,background:gold,marginTop:25}}/>
        {remaining > 0 && <div style={{color:gold,fontSize:44,marginTop:32,fontVariantNumeric:'tabular-nums'}}>Prediksi · {remaining} s</div>}
      </section>
      <section style={{height:690,opacity:ease(f,3,18)}}><Graph shot={number} f={f} duration={item.speech}/></section>
    </main>
    <footer style={{position:'absolute',left:160,right:160,bottom:56,height:116,display:'grid',placeItems:'center',textAlign:'center'}}>
      {caption && <span style={{padding:'15px 30px',background:'#030813',borderRadius:12,fontSize:37,lineHeight:1.24,maxWidth:1470}}>{caption.text}</span>}
    </footer>
  </AbsoluteFill>;
};

let cursor = 0;
const shots = timeline.map((item,index) => {
  const from = cursor;
  cursor += item.frames;
  return {item,index,from};
});
export const totalFrames = cursor;
export const Episode = () => <AbsoluteFill>{shots.map(({item,index,from}) =>
  <Sequence key={item.id} name={item.id} from={from} durationInFrames={item.frames}>
    <Shot item={item} number={index+1}/>
  </Sequence>
)}</AbsoluteFill>;

registerRoot(() => <Composition id="SL-EP02" component={Episode} width={1920} height={1080} fps={30} durationInFrames={totalFrames}/>);
