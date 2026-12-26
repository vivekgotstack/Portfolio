import { at, between, Caption, ease, Flash, type Frame, Grip, Ground, Hero, ink, Letter, mix, move, paper, progress, track } from "./ink";

function Mailbox({ t }: Frame) {
  const awake = ease(t,1.22,2.01);
  const snap = track(t,[1.4,0],[2.6,1],[2.99,.89],[3.18,0],[3.57,.55],[3.71,0],[4.08,.4],[4.27,0],[5.37,0],[6.41,.72],[7.32,1],[7.68,.19],[7.86,0]);
  const crush = ease(t,7.75,7.99);
  const lunge = track(t,[1.5,0],[2.54,.28],[3.16,1],[3.69,.82],[4.3,.64],[5,0],[6.35,.29],[7.56,0]);
  const x = 351 - 69*lunge;
  return <g transform={at([x,318])}>
    <g transform={`scale(${1+.15*crush} ${1-.94*crush})`}>
      <path d="M-16 0l3-93h26L15 0Z" fill={paper}/>
      <path d="M-7-50v40m6-36v18m4-48 2 22" strokeWidth="2.6"/>
      <g transform="translate(0 -111)">
        <path d={`M-69 0L-61 ${-74*snap}L70 ${-24*snap}V27L-74 26Z`} fill={ink}/>
        <g opacity={awake} fill={paper} strokeWidth="3.4">
          <path d="M-70 12L-62-9L-51 10L-39-9L-30 10L-14-8L-5 10L7-9L19 13Z"/>
          <path d="M-45 9q-8-28 35-23 21-2 34 24Z" opacity={snap}/>
        </g>
        <path d="M-78 8L72 7L74 40L-65 39Q-79 34-78 8Z" fill={paper}/>
        <path d="M-58 23l6 6m5-7 7 7m4-6 6 6" strokeWidth="2.7"/>
        <g transform={`rotate(${snap*31} 64 1)`}>
          <path d="M-74-4l9 23 13-19 9 18 12-21 14 21 10-22 11 22 14-23Z" fill={paper} opacity={awake}/>
          <path d="M-77-2Q-81-80-34-81L30-82Q75-85 72-3Z" fill={paper}/>
          <path d="M-41-81Q5-79-1-3M-66-18l50 1M-70-12h60"/>
          <g transform={`rotate(${(1-awake)*79} 31 -40)`}>
            <path d="M31-37L29-109l38-1-2 23H30" fill={ink}/><circle cx="31" cy="-37" r="6" fill={paper}/>
          </g>
          <path d="M-61-42v1m36-1v1" strokeWidth="8"/>
          <path d="M-69-57l22 10m13-1 21-11" opacity={awake}/>
        </g>
      </g>
    </g>
  </g>;
}

function Stamp() {
  return <g fill={paper}>
    <path d="M-14 38Q-5 1-24-12C-52-61 46-62 24-13Q7 0 14 38Z" fill={ink}/>
    <path d="M-17-23q0-12 15-11" stroke={paper}/>
    <path d="M-83 57l11-23 144-2 12 24Z"/>
    <path d="M-82 57l165-1-1 11-165 2Z" fill={ink}/>
    <path d="M-65 43h12m8 0h9M47 44l12-1" strokeWidth="3"/>
  </g>;
}

export function Sender({ t }: Frame) {
  const bite = ease(t,2.88,3.19), recoil = between(t,3.1,5.4,.52);
  const offer = move([202,217],[255,185],ease(t,0,1.42),15);
  const gone = ease(t,3.16,3.34);
  const steal = move(offer,[293,211],bite);
  const take = ease(t,4.8,5.56), lift = ease(t,5.58,6.87);
  const stamp = move(move([185,233],[267,159],take,9),[330,74],lift,15);
  const smash = progress(t,7.45,7.99);
  const up = ease(t,8.46,9.85);
  const pos = move(move(stamp,[350,235],smash*smash),[239,131],up,40);
  const scale = (1-ease(t,9.75,10.34))*take;
  const tilt = mix(-25,5,lift)*(1-smash)-up*22;
  const right = move(move(move(offer,[180,170],recoil),pos,take),[185,246],ease(t,9.78,10.61));
  const send = ease(t,11.8,13.14);
  const aim = move([351,297],[255,187],ease(t,9.22,10.84),36);
  const letter = move(aim,[566,66],send,15);
  const lean = track(t,[0,0],[1.47,25],[3,9],[3.43,-28],[4.84,0],[6.65,20],[7.5,9],[7.99,41],[8.7,29],[9.83,5],[11.66,-8],[12.29,24],[13.6,0]);
  const crouch = track(t,[0,0],[2.88,4],[3.3,22],[5,0],[7.47,0],[8,32],[9.4,3],[11.83,13],[12.45,0]);
  const give = between(t,10.03,13.95,.78);
  const finish = move([202,204],[309,155],ease(t,11.8,12.31));
  const hand = move(right,finish,give);
  const x = 126 + between(t,5.1,10.64,1.02)*38 + between(t,10.8,13.8,1.15)*22;
  return <>
    <Ground/>
    {t<9.68 && <g opacity={1-ease(t,9.2,9.68)}><Mailbox t={t}/></g>}
    <Hero x={x} lean={lean} crouch={crouch} tilt={-9*recoil+lean*.25}
      left={[77-38*recoil,245-52*recoil]} right={hand}
      mood={t<2.45?"grin":t<4.11?"shock":t<7.48?"focus":t<8.46?"effort":t<11.9?"smirk":"shades"}/>
    {t<3.34 && <g transform={at(steal,-12+21*bite,.66*(1-gone))}><Letter/></g>}
    <g transform="translate(238 205)"><Flash p={progress(t,3.07,3.52)} size={.6}/></g>
    <Caption x={310} y={66} size={42} amount={between(t,3.17,4.84)}>CHOMP.</Caption>
    <g transform="translate(350 296)"><Flash p={progress(t,7.86,8.51)} size={1.3}/></g>
    {scale>0 && <g transform={at(pos,tilt,scale)}><Stamp/></g>}
    {scale>.6 && <Grip where={pos} tilt={tilt}/>}
    {t>9.2 && <g transform={at(letter,-9*ease(t,9.2,10.8)-19*send,1.21*ease(t,9.2,10.14))}>
      <Letter seal={false}/>
      <g transform="translate(23 -21) rotate(5)" strokeWidth="2.4">
        <path d="M-4-8h24v25H-4Z" strokeDasharray="3 2" fill={paper}/>
        <path d="M0 9V6C0-5 15-6 15 6V9Zm6-10 2 9M1 13h13"/>
      </g>
    </g>}
    <path d="M252 192l123-40m-93 48 136-45m-60-11 62-23" opacity={between(t,12.26,13.61,.39)} strokeWidth="3.3"/>
    <Caption x={343} y={93} size={37} amount={between(t,8.04,9.45)}>DENIED</Caption>
    <Caption x={342} y={145} size={32} amount={ease(t,13.1,13.57)}>Bite me.</Caption>
    <Caption x={347} y={185} size={26} amount={ease(t,13.59,14.05)}>Postage paid.</Caption>
  </>;
}
