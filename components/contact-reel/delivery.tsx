import { at, between, Caption, ease, Flash, type Frame, Grip, Ground, Hero, ink, Letter, mix, move, paper, Plane, type Point, progress, rotate, Star, track } from "./ink";

export type FormBox = { center: Point; w: number; h: number; below: boolean };
export const defaultBox: FormBox = { center: [757, 135], w: 410, h: 355, below: false };

// Only the form's dimensions leave the DOM. Never read or copy a visitor's input.
function Sheet({ w, h, below, fold }: Omit<FormBox, "center"> & { fold: number }) {
  const corners: Point[] = [[-1,-1],[-.43,-1],[.04,-1],[.62,-1],[1,-1],[1,-.34],[1,.36],[1,1],[.28,1],[-.36,1],[-1,1],[-1,.38],[-1,-.1]];
  const ball: Point[] = [[-17,-14],[-6,-23],[4,-19],[16,-18],[21,-10],[20,-4],[26,7],[15,19],[5,19],[-6,24],[-20,15],[-19,6],[-25,-5]];
  return <g>
    <polygon points={corners.map(([x,y],i) => move([x*w/2,y*h/2],ball[i],fold).join(",")).join(" ")} fill={paper}/>
    {fold < .43 && <g transform={`scale(${w/300*(1-fold)} ${h/300*(1-fold)})`} opacity={1-ease(fold,0,.43)} strokeWidth="2.4">
      <g stroke="none" fill={ink} fontFamily="var(--pencil)" fontSize="22" fontWeight="700">
        <text x="-131" y="-117">Name</text><text x={below?-131:12} y={below?-63:-117}>Email</text>
        <text x="-131" y={below?-8:-38}>Message</text>
      </g>
      <path d={below?"M-131-106h258v25h-258zM-131-53h260v25h-260zM-131 0h261v72h-260Z":"M-131-101l115 1v33l-115-1zM13-101h117v34H13zM-130-24l260 1V72l-260-1Z"}/>
      <path d="M-130 93l153-3v37l-153 3Z" fill={ink}/>
      <text x="-118" y="118" fontFamily="var(--pencil)" fontSize="21" stroke="none" fill={paper}>Send message ↗</text>
    </g>}
    <path d="M-18-12l12 12-5 10m17-27L-6 0l16 3 5 13m-5-13 10-8M-13 15l9-3 4 5" opacity={fold} transform={`scale(${1+2*fold*(1-fold)})`} strokeWidth="3"/>
  </g>;
}

function SpamOffice({ t, x, hit }: Frame & { x: number; hit: number }) {
  const rise = ease(t,6.7 + (x-300)/280,8.2 + (x-300)/280);
  const crush = track(t,[hit,0],[hit+.54,1],[hit+.75,.88],[hit+.96,1]);
  const angle = track(t,[hit,0],[hit+.2,6],[hit+.48,-3],[hit+.72,0]);
  if (!rise) return null;
  return <g transform={at([x,318],angle)} strokeWidth="3.8">
    <g transform={`scale(1 ${rise*(1-.89*crush)})`}>
      <path d="M-30 0l-1-212 58-3 4 215Z" fill={paper}/>
      <path d="M27-215l11 7 2 207H30Z" fill={ink}/>
      <path d="M-14-214v-9h17v8m-9-8 1-30m-5 10 12-1"/>
      {[0,1,2,3,4,5,6].map(i=><path key={i} transform={`translate(0 ${-171+i*25})`} d="M-25 0h48M-19 6h8v11h-8Zm15 0h8v11h-8Zm15 0h8v11h-8Z" strokeWidth="2.4" fill={i%3===0?ink:paper}/>)}
      <text x="-2" y="-182" fill={ink} stroke="none" fontFamily="var(--marker)" fontWeight="700" fontSize="20" textAnchor="middle">SPAM</text>
    </g>
    <path d="M-34-6l70-4-64-6 72-3-83-5 79-4" opacity={crush}/>
    <g transform="translate(0 -206)"><Flash p={progress(t,hit,hit+.45)} size={.71}/></g>
    {Array.from({length:7},(_,i)=>{
      const f = progress(t,hit+.16+i*.057,hit+1.96+i*.09);
      if (!f || f===1) return null;
      const pt = move([0,-166+12*i],[Math.sin(i*9+3)*93,-8],f,95+i*7);
      return <g key={i} transform={at(pt,f*(430+i*42),.35)} opacity={between(f,0,1,.09)}><Letter seal={false}/></g>;
    })}
  </g>;
}

export function Delivery({ t, box = defaultBox }: Frame & { box?: FormBox }) {
  const reach = ease(t,.86,1.92);
  const pull = ease(t,2.03,3.64);
  const fold = track(t,[3.8,0],[4.17,.38],[4.34,.31],[4.81,.76],[4.96,.69],[5.52,1]);
  const lift = ease(t,5.7,6.65);
  const throwStart = 8.32;
  const wind = ease(t,6.7,7.82);
  const fling = ease(t,7.87,throwStart);
  const release = ease(t,8.5,9.8);
  const lean = track(t,[0,0],[1.93,28],[3.68,-9],[5.56,10],[6.55,-4],[7.85,-32],[8.34,40],[9.5,6],[12,0]);
  const crouch = track(t,[.96,0],[1.93,17],[3.7,0],[5.52,19],[6.71,0],[7.86,28],[8.36,0],[8.67,12],[9.8,0]);
  const tilt = track(t,[0,-5],[1.6,box.below?17:7],[3.6,4],[5.5,14],[6.7,-8],[7.8,-12],[8.4,9],[9.43,-11],[11.3,4],[12.8,0],[13.6,-8]);
  const w = mix(box.w,182,pull), h = mix(box.h,177,pull);
  const sheet = move(move(box.center,[319,180],pull),[224,223],fold);
  const sheetAngle = -7*pull*(1-fold);
  const edge: Point = [mix(box.below?0:-w/2,-22,fold),mix(box.below?-h/2:0,0,fold)];
  const liftPos = move([224,223],[223,137],lift,6);
  const windPos = move(liftPos,[36,153],wind,109);
  const launch = move(windPos,[244,138],fling,109);
  const flight = progress(t,throwStart,10.44);
  const ricochet = progress(t,10.44,11.35);
  const ball = t < 10.44 ? move(launch,[305,106],flight,78) : move([305,106],[397,108],ricochet,73);
  const ballSize = (1+.42*Math.sin(flight*Math.PI)-.44*flight)*(1-ease(t,11.35,11.47));
  const hand: Point = t < 5.52
    ? move([215,193],rotate(sheet,sheetAngle,edge[0],edge[1]),reach)
    : move([launch[0]-22,launch[1]],[175,255],release);
  const support = between(t,3.4,6.24,.53);
  const left = move([86-36*fling*(1-release),243],rotate(sheet,sheetAngle,-mix(64,14,fold),mix(83,19,fold)),support);
  const glasses = t<.74 || t>12.91;
  return <>
    <Ground/>
    <g opacity={1-ease(t,.3,1)}>
      <path d="M43 208C-3 93 80 11 223 67S438 71 414 48C376 11 363 112 420 126" strokeDasharray="6 10" strokeWidth="3"/>
      <Star x={245} y={112}/><Star x={402} y={213} size={.75}/>
      <g transform={at(move([315,158],[416,69],ease(t,0,1),29),-12-t*12,.92-.45*ease(t,0,1))}><Plane/></g>
      <Caption x={337} y={265} size={29}>Psst. Watch this.</Caption>
    </g>
    <SpamOffice t={t} x={305} hit={10.44}/><SpamOffice t={t} x={397} hit={11.35}/>
    <Hero x={129} lean={lean} left={left} right={hand} tilt={tilt} crouch={crouch}
      mood={glasses?"shades":t<2?"smirk":t<3.45?"effort":t<4?"shock":t<5.6?"effort":t<7?"grin":t<8.43?"focus":t<11.4?"smirk":"zen"}/>
    {t>=1.85 && t<5.52 && <g transform={at(sheet,sheetAngle)} opacity={ease(t,1.85,2.02)}>
      <Sheet w={w} h={h} below={box.below} fold={fold}/>
    </g>}
    {t>=5.52 && t<11.47 && <g transform={at(ball,wind*-98+fling*218+flight*580+ricochet*330,ballSize)}>
      <Sheet w={w} h={h} below={false} fold={1}/>
    </g>}
    {t>=1.85 && t<8.35 && <Grip where={hand}/>}
    {support>.93 && <Grip where={left}/>}
    {t>8.25 && t<10.44 && <path d="M222 152Q254 16 290 46" strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress(t,8.25,9.32)} opacity={1-ease(t,9.33,10.43)}/>}
    <Caption x={352} y={65} amount={between(t,3.84,5.72)}>KRSHH!</Caption>
    <Caption x={345} y={178} size={38} amount={ease(t,13.03,13.63)}>Inbox zero.</Caption>
    {t>13 && <><Star x={248} y={111} size={between(t,13.19,15.88,.55)}/><Star x={436} y={207} size={between(t,13.55,15.43,.51)}/></>}
  </>;
}
