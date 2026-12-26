import { at, between, Caption, ease, type Frame, Ground, Hero, ink, Letter, mix, move, paper, Plane, Star, track } from "./ink";

function Sky({ t }: Frame) {
  const speed = Math.pow(Math.max(0,t-5),1.7)*13;
  const altitude = between(t,6,14.9,2.45);
  return <>
    <g opacity={1-ease(t,4.97,6.06)}><Ground/></g>
    <g opacity={between(t,5.26,10,1.27)} transform={`translate(0 ${altitude*93})`}>
      {Array.from({length:14},(_,i)=>{
        const h = 72+(i*89)%106;
        const x = 495-(i*44+speed*2.7)%616;
        return <g key={i} transform={at([x,361-h])} strokeWidth="3.2" fill={paper}>
          <path d={`M0 192V0l45 1 2 191M19 0v-16m-4 5h7`}/>
          {[0,1,2,3,4,5].map(j=><path key={j} transform={`translate(0 ${j*23})`} d="M7 9h9v10H7ZM27 8h10v10H27Z" fill={(j+i)%3===0?ink:paper}/>)}
        </g>;
      })}
    </g>
    <g opacity={between(t,4.8,11.1,.78)} strokeWidth="3.4">
      {[0,1,2].map(i=><g key={i} transform={at([560-(speed*5+227*i)%730,60+59*i+altitude*81],-4,.84+i*.2)}>
        <path d="M-64 5q-7-22 19-21 12-49 45-22 27-9 31 18 40-5 29 20Z" fill={paper}/>
        <path d="M-45 12h26m9 0 15-1"/>
      </g>)}
    </g>
    <g opacity={between(t,8.48,14.01,1.12)}>
      {Array.from({length:17},(_,i)=><Star key={i} x={518-(i*113+speed*.6)%550} y={29+(i*147)%283} size={.58+Math.sin(t*5+i)*.24}/>)}
      <g transform={at([651-(t-8)*154,93],t*7)}>
        <circle r="56" fill={paper}/>
        <path d="M-42-32Q-133 0-58 15Q24 36 94 17Q131 3 49-20C156 41-172 3-42-32Z" fill={ink} strokeWidth="3"/>
        <path d="M-29-20v3m29-2v3m-17 45q16-10 29-2m13-63 8 6" strokeWidth="5.4"/>
      </g>
    </g>
    {t>5 && t<14 && <g strokeWidth="3" opacity={between(t,5,14,1)}>
      {Array.from({length:8},(_,i)=><path key={i} transform={at([480-(i*131+speed*19)%650,37+(i*137)%290],-3)} d="M0 0h53m9-1h12"/>)}
    </g>}
  </>;
}

function Signature({ t }: Frame) {
  if (t <= 13.51) return null;
  return <g transform="translate(53 152) rotate(-7)" strokeWidth="7">
    <path pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t,13.51,16.78)}
      d="M0 4C38-45 68-20 49 15Q36 57 39 105Q81-9 150-31Q104 5 109 79Q157 31 141 62Q118 118 173 56Q157 138 201 43Q199 96 230 73C299 22 222 25 221 79Q234 125 300 6C329-65 287-42 280 88Q303 24 334 55Q333 68 287 68Q326 116 367 65"/>
    <path d="M150 28l3-6m226 58h1" opacity={ease(t,16.57,16.94)} strokeWidth="12"/>
    {t>16.7 && <path d="M65 125Q236 97 373 110L266 123" strokeWidth="4.5" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(t,16.7,17.37)}/>}
  </g>;
}

export function AirMail({ t }: Frame) {
  const raise = ease(t,0,1.31);
  const fold = ease(t,1.63,3.32);
  const board = ease(t,3.52,4.73);
  const launch = ease(t,5.08,6.84);
  const dive = between(t,8.44,11.5,1.32);
  const exit = ease(t,12.25,13.96);
  const float = launch*Math.sin(t*3.5);
  const start = move([224,218],[291,161],raise,19);
  const runway = move(start,[305,281],fold,-5);
  const plane = move(move(runway,[233,225+float*13+dive*31],launch,17),[727,54],exit,65);
  const bank = -raise*13*(1-fold) - between(t,5.07,6.94,.9)*14 + float*4 + dive*10 - exit*14;
  const zoom = (1.31+.05*float)*(1-.46*exit);
  const bodyScale = mix(.91,.61,board);
  const hero = move([125,318],[-8,-19],board,64);
  const bend = track(t,[0,0],[2.71,6],[3.53,30],[4.02,2],[4.74,27],[5.2,19],[6.91,4],[8.66,18],[10.33,1],[12,19],[12.68,4]);
  const right = move(move([start[0]-43,start[1]], [197,249],fold),[68,-99+float*18],board);
  const left = move([85,237],[-98,-102-float*13],board);
  const rel = move([0,0],plane,board);
  // Move both feet and the fuselage into the same rotating coordinate system.
  const wide = between(t,1.56,3.33,.83);
  return <>
    <Sky t={t}/>
    <Signature t={t}/>
    <g transform={`translate(${rel.join(" ")}) rotate(${bank*board}) scale(${1-exit*.46})`}>
      <Hero x={hero[0]} y={hero[1]} scale={bodyScale} lean={12*raise+float*13} tilt={4-12*launch+float*6}
        crouch={bend} step={between(t,3.69,4.63,.35)*26}
        left={left} right={right} mood={t<1?"smirk":t<3.53?"focus":t<4.53?"effort":t<6.01?"grin":t<10.24?"shades":t<11.89?"zen":"shades"}/>
    </g>
    {fold<1 && <g transform={at(plane,bank,1+wide*.67)} opacity={1-ease(fold,.43,1)}>
      <Letter/>
      <path d={`M-50-30L0 ${6-73*wide}L50-32L0 6Z`} opacity={wide} fill={paper}/>
    </g>}
    {fold>0 && <g transform={at(plane,bank,zoom*fold)}>
      <Plane/>
      <path d="M-110-3h-56m78 15-44 2m12 10-104 2" opacity={launch} strokeWidth="3.5"/>
    </g>}
    <Caption x={332} y={83} size={33} amount={between(t,.6,2.21)}>First class?</Caption>
    <Caption x={351} y={70} size={34} amount={between(t,3.17,5.6)}>Screw it.</Caption>
    <Caption x={335} y={110} size={29} amount={between(t,3.73,5.6)}>I’ll fly it.</Caption>
    <Caption x={232} y={67} size={28} angle={-4} amount={ease(t,13.92,14.57)}>Signed, sealed, sent.</Caption>
    {t>16.95 && <><Star x={91} y={260} size={ease(t,16.95,17.34)}/><Star x={396} y={105} size={ease(t,17.29,17.76)}/></>}
  </>;
}
