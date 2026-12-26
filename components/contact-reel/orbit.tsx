import { at, between, Caption, ease, Flash, type Frame, Grip, Ground, Hero, ink, mix, move, paper, type Point, progress, Star, track } from "./ink";

function Saucer({ t }: Frame) {
  const dizzy = between(t,7.7,15.2);
  return <g fill={paper}>
    <path d="M-54-3Q-53-70-6-71Q55-78 56 2Z"/>
    <path d="M-43-29q5-21 21-26m-15 28 3-7" strokeWidth="3"/>
    <g transform={at([3,-25],dizzy*Math.sin(t*11)*23)}>
      <path d="M-8 25C-47-20-16-35 8-30Q42-25 13 22Z"/>
      {!dizzy ? <path d="M-18-14Q-5-15-3-2Q-17 1-18-14ZM19-15Q8-14 4-2Q20 0 19-15Z" fill={ink}/>
        : <path d="M-17-15l11 11m0-12-11 12M7-16l10 11m0-11L7-4" strokeWidth="3.2"/>}
      <path d={dizzy?"M-7 9Q2-4 9 8":"M-6 6q6 4 13-1"} strokeWidth="3.3"/>
    </g>
    <path d="M-98 3Q-17-28 95 1Q27 65-66 29Z" fill={ink}/>
    <path d="M-98 3Q-24-28 95 1Q115 18 0 18Q-92 20-98 3Z"/>
    {[-63,-32,0,32,63].map((x,i)=><circle key={x} cx={x} cy={4} r={5} strokeWidth="3" fill={(i+Math.floor(t*5))%3===0?ink:paper}/>)}
    <path d="M-24 37q20-13 50-1l-2 7-47 1Z"/>
  </g>;
}

export function Orbit({ t }: Frame) {
  const arrive = ease(t,0,2.13);
  const pull = between(t,2.44,6.01,1.12);
  const grab = ease(t,4.48,5.34);
  const pinch = ease(t,5.4,5.89);
  const yo = ease(t,5.85,7.21);
  const flick = ease(t,12.58,13.22);
  const leave = ease(t,13.22,15.23);
  const heroScale = track(t,[0,.9],[2.1,.69],[4.1,.53],[5,.57],[6.53,.92]);
  const x = 158 - yo*41;
  const y = 318 - pull*53;
  const bounce = between(t,6.8,12.76,.47)*Math.sin((t-7.2)*5.5);
  const catchHand: Point = [210,174];
  const spinHand: Point = [286+18*bounce,143+18*bounce];
  const throwHand = move(spinHand,[236,101],flick,12);
  const hand = move(move([x+53,y-53],move(catchHand,throwHand,yo),grab),[185,239],ease(t,13.57,15.35));
  const bob = Math.sin(t*4);
  const start = move([566,171],[162,74+bob*4],arrive,62);
  const swing = ease(t,8.22,8.86)-ease(t,11.89,12.68);
  const turn = Math.PI*4*ease(t,8.49,12.41);
  const trick: Point = [hand[0]+Math.sin(turn)*103,hand[1]+mix(79-64*bounce,98*Math.cos(turn),swing)];
  const disc = move(start,trick,yo,-49);
  const end: Point = [261,233];
  const launch = move(move(disc,end,flick),[544,14],leave,58);
  const small = mix(.83,.44,yo);
  const angle = (1-arrive)*-33 + 4*bob - turn*180/Math.PI - flick*48 - leave*870;
  const [sx,sy] = launch;
  const width = between(t,2.12,5.98,.4)*(1-pinch);
  return <>
    <Ground/>
    {[[43,54],[251,85],[427,142],[67,197],[367,46],[390,254],[320,188]].map(([a,b],i)=>
      <Star key={i} x={a} y={b} size={.51+.28*Math.sin(t*3+i*13)}/>)}
    {width>0 && <g strokeWidth="3.1" strokeDasharray="9 7" strokeDashoffset={t*88}>
      <path d={`M${sx-18*width} ${sy+31}L${sx-125*width} 311M${sx+18*width} ${sy+31}L${sx+125*width} 311`}/>
      <ellipse cx={sx} cy="309" rx={125*width} ry={10*width}/>
      {[0,1,2].map(i=><path key={i} transform={at([sx,295-((t*94+55*i)%155)],0,width)} d="M-85 3l7-8 8 9m138 0 7-9 7 8" strokeDasharray="none"/>)}
    </g>}
    {t>4.93 && t<13.48 && <path d={`M${hand.join(" ")}Q${mix(hand[0],sx,.5)+12*bounce} ${mix(hand[1],sy,.5)+5} ${sx} ${sy}`} strokeWidth="3.3" opacity={between(t,4.93,13.48,.26)}/>}
    <Hero x={x} y={y} scale={heroScale} right={hand} lean={bounce*11+flick*15} step={pull*bob*18}
      left={[x-69,y-65-78*pull]} crouch={between(t,5.72,6.34,.3)*24+12*flick*(1-leave)}
      tilt={-17*arrive+yo*20+12*bounce-16*leave}
      mood={t<2.4?"smirk":t<4.32?"shock":t<5.99?"focus":t<8.4?"grin":t<12.9?"shades":t<13.4?"effort":"smirk"}/>
    {grab>.86 && t<13.36 && <Grip where={hand}/>}
    <g transform={at(launch,angle,small)}><Saucer t={t}/></g>
    {swing>0 && <g transform={at(hand,-turn*180/Math.PI,swing)} strokeWidth="3">
      <path d="M-97 47Q-147-44-54-103M-108 52q-19-29-13-72M66-83q60 43 33 122"/>
    </g>}
    <g transform="translate(212 175)"><Flash p={progress(t,5.23,5.76)} size={.61}/></g>
    <g transform="translate(268 222)"><Flash p={progress(t,13.16,13.68)} size={.73}/></g>
    <Caption x={357} y={154} amount={between(t,2.55,4.73)}>Take me to</Caption>
    <Caption x={362} y={191} amount={between(t,3.07,4.73)}>your lead.</Caption>
    <Caption x={351} y={140} amount={ease(t,14.89,15.4)}>I am the lead.</Caption>
  </>;
}
