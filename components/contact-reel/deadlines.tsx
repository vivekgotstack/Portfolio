import { at, between, Caption, ease, Flash, type Frame, Grip, Ground, Hero, ink, move, paper, type Point, progress, Star, track } from "./ink";

function Skull({ panic }: { panic: boolean }) {
  return <g fill={paper} strokeWidth="4">
    <path d="M-27 24C-71 9-50-54-4-50C47-54 64 13 28 21L24 43L-21 46Z"/>
    {panic ? <path d="M-38-6a17 18 0 1 0 34-1a17 18 0 1 0-34 1M4-7a17 18 0 1 0 34 1a17 18 0 1 0-34-1M-27-8h1m14 0h1M-20 31q16-17 34-3"/> :
      <path d="M-37-14L-5-5Q-34 24-37-14ZM34-18L6-5Q36 20 34-18Z" fill={ink}/>}
    <path d="M-3 15l4-7 5 8ZM-12 34l1 11m10-11 1 11m10-12v10"/>
    {panic && <path d="M13-7h1m-42 0h1" strokeWidth="7"/>}
  </g>;
}

function Scythe() {
  return <g fill={paper}>
    <path d="M-2 68L-8-138L1-139L6 67Z"/>
    <path d="M-9-131Q77-151 127-64Q63-112-8-105Z"/>
    <path d="M9-119q57-5 96 34M55-119l8-8m1 9 7-6M-5 25l10-4m-10-5 10-4" strokeWidth="2.5"/>
  </g>;
}

function Alarm({ t }: Frame) {
  return <g fill={paper}>
    <path d="M-33-31q-5-29 24-12ZM7-43q20-19 29 10ZM-17 24l-11 12m43-13 11 12"/>
    <circle r="34"/>
    <path d="M-25 0h5m20 20v5M20 0h4M0-25v5M-12 4L0 0" strokeWidth="3.4"/>
    <path d="M0 0V-17" transform={`rotate(${Math.floor(t*8)*32})`}/>
  </g>;
}

export function Deadlines({ t }: Frame) {
  const approach = ease(t,0,2.39), float = Math.sin(t*4)*5;
  const strike = 8.66;
  const fold = ease(t,8.79,10.16);
  const ghost: Point = [558-193*approach,136+float];
  const snatch = ease(t,3.37,4.29);
  const pull = ease(t,4.49,5.46);
  const wind = ease(t,5.56,7.87), swing = ease(t,8.06,8.94);
  const relax = ease(t,9.2,10.67);
  const start: Point = [ghost[0]-92,ghost[1]+79];
  const grip = move(move(move(move(start,[212,187],pull,11),[181,172],wind,20),[282,204],swing),[211,240],relax);
  const hand = move([172,244],grip,snatch);
  const shaftAngle = track(t,[0,-6],[4.4,-6],[5.6,17],[7.87,-76],[8.06,-76],[8.66,33],[8.98,91],[10.65,-7]);
  const launch = progress(t,strike,11.86);
  const moon: Point = [374,82];
  const skull = move(launch?[365,136+Math.sin(strike*4)*5]:ghost,moon,launch,55);
  skull[0] += Math.sin(Math.PI*2*launch)*57;
  const blend = ease(t,11.71,12.5);
  const shake = between(t,8.55,9.2,.25)*Math.sin(t*51)*4;
  const lean = track(t,[0,-4],[3.29,0],[4.34,29],[5.69,-6],[7.9,-27],[8.84,42],[9.38,17],[10.65,0]);
  return <g transform={`translate(${shake} 0)`}>
    <Ground/>
    <g opacity={ease(t,10.06,12.01)}>
      {[[75,86],[231,42],[294,101],[447,48],[425,155],[56,245],[295,37]].map(([x,y],i)=>
        <Star key={i} x={x} y={y} size={.78+.25*Math.sin(t*4+i)}/>)}
    </g>
    {fold<1 && <g transform={`translate(${ghost[0]} 315) scale(1 ${1-fold*.93}) translate(0 ${ghost[1]-315})`} opacity={1-ease(t,9.82,10.87)}>
      <path d="M-74 169Q-54 116-69 31Q-76-61-10-77L-24-98Q82-74 66 40Q52 113 86 168L49 149 45 166 12 153-8 173-27 158-53 172-51 149Z" fill={ink}/>
      <path d="M-52 110l7-32M42 95l4 31m-39-8 2 22M-53-32q10-24 34-30" stroke={paper} strokeWidth="3.2"/>
      <path d={`M-55 97l-35 ${-18+pull*40}`} strokeWidth="17"/>
      <g transform={at([23,98],float)}><Alarm t={t}/></g>
    </g>}
    <path d="M285 317q24-27 57-9 38-18 59-4 33-1 49 12Z" opacity={fold} fill={ink}/>
    <g transform={at(grip,shaftAngle)}><Scythe/></g>
    <Hero x={123+18*snatch} lean={lean} tilt={lean*.38-15*relax}
      crouch={wind*(1-swing)*27+between(t,8.53,9.75,.51)*18}
      left={[70-22*swing,239-wind*31+relax*39]} right={hand}
      mood={t<2.39?"smirk":t<3.26?"shock":t<5?"focus":t<6?"grin":t<8.36?"focus":t<9.16?"effort":"shades"}/>
    <Grip where={grip} tilt={shaftAngle}/>
    {blend<1 && <g transform={at(skull,launch*1080,1-.47*launch)} opacity={1-blend}><Skull panic={t>4.45}/></g>}
    <g transform={at(moon,10,blend)}>
      <path d="M14-53C-71-48-60 71 32 44Q-29 24 14-53Z" fill={paper}/>
      <path d="M-26 0q5 6 11 0m-13 16q12 10 20 1m-20-43 7-5" strokeWidth="3.4"/>
    </g>
    <g transform="translate(349 139)"><Flash p={progress(t,strike,strike+.53)} size={1.18}/></g>
    <g transform={at(moon)}><Flash p={progress(t,11.72,12.32)} size={.8}/></g>
    <path d="M180 61Q325 7 398 200M266 49q54 6 109 83" strokeWidth="3" opacity={between(t,8.36,9.04)}/>
    <Caption x={164} y={40} amount={between(t,1.61,3.81)}>Time’s up.</Caption>
    <Caption x={351} y={202} size={28} amount={ease(t,12.37,12.94)}>Another deadline</Caption>
    <Caption x={352} y={254} size={41} amount={ease(t,13.25,13.91)}>killed.</Caption>
  </g>;
}
