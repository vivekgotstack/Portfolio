import { sourceMark } from "@/lib/portfolio";
import { replies, type Cue } from "@/lib/message-reactions";
import { OpHead } from "./op-art";
import "./message-reply.css";

const ink = "currentColor";
const paper = "var(--paper)";

function Face({ cue }: { cue: Cue }) {
  const calm = cue === "thanks" || cue === "namaste" || cue === "coffee";
  const startled = cue === "hello" || cue === "bug" || cue === "deadline";
  const sleepy = cue === "morning" || cue === "afternoon";
  const grin = cue === "hi" || cue === "hire" || cue === "howdy";
  return <g className="reply-head">
    <g transform="translate(-124 -37)"><OpHead/></g>
    {calm ? <path d="M144 124q11 17 24 0m26-1q12 17 25-2"/> :
      startled ? <>
        <path d="M137 128a21 23 0 1 0 42-1 21 23 0 1 0-42 1m44-2a21 22 0 1 0 42-1 21 22 0 1 0-42 1" fill={paper} strokeWidth="6"/>
        <path d="M150 131v1m44-1v1" strokeWidth="10"/>
      </> : cue === "greetings" ? <path fill={ink} d="M141 113q27 1 32 28-31 1-32-28Zm82-4q-27 3-30 30 29-1 30-30Z"/> :
      sleepy ? <path d="M143 127l26 2m21 0 26-3m-60 4v5m46-5v4m-54 10 14 3m39-1 12-4" strokeWidth="6"/> :
      <g strokeWidth="11">
        <path d="M157 129v1"/>
        {cue === "hola" ? <path strokeWidth="7" d="M211 117l-17 12 18 4"/> : <path d="M205 127v1"/>}
      </g>}
    {grin ? <path d="M150 163q23 9 71-7-33 48-71 7Z" strokeWidth="6"/> :
      cue === "hello" || cue === "afternoon" ? <ellipse cx="179" cy="171" rx="11" ry="14" fill={ink}/> :
      cue === "deadline" || cue === "morning" ? <path d="M158 177q21-14 49-8"/> :
      <path d="M154 168q28 12 55-4m-4-3 8 7" strokeWidth="7"/>}
    {cue === "thanks" && <path className="reply-draw" d="M140 151l7-9m3 10 6-8m61 5 7-10m3 10 6-9" strokeWidth="4.8"/>}
    {cue === "sup" && <path className="reply-brow" d="M189 105q16-14 31-3"/>}
    {cue === "hey" && <g className="reply-shades">
      <path fill={ink} d="M125 118l50 3 7 7 7-10 52-5 27 11-27-6q-6 55-50 16l-5-4-10 1q-36 37-51-13Z"/>
      <path stroke={paper} strokeWidth="5" d="M140 135l10-11m51 10 10-12m-2 14 12-14"/>
    </g>}
    {cue === "howdy" && <g className="reply-hat">
      <path fill={paper} d="M128 76Q135-2 161 21Q189 39 221 17Q248 7 252 78Z"/>
      <path fill={ink} d="M81 46Q119 85 294 48Q313 109 151 92Q90 96 81 46Z"/>
      <path stroke={paper} d="M127 78l67-3" strokeWidth="4"/>
    </g>}
    {cue === "yo" && <>
      <path d="M117 135C86 6 289-3 278 132" strokeWidth="10"/>
      <path fill={ink} d="M122 100Q87 88 101 153L125 157ZM269 94Q305 84 295 151L270 156Z"/>
    </>}
  </g>;
}

function Prop({ cue }: { cue: Cue }) {
  switch (cue) {
    case "please":
      return <>
        <path className="reply-draw" d="M13 207l93-21-79 8 75 12" strokeWidth="6"/>
        <g className="reply-pencil">
          <path d="M24 184l4-25 57-85 20 14-62 85Z" fill={paper}/>
          <path d="M32 157l11 14M76 88l19 14m-61 64-4 9m19-31 25-37"/>
        </g>
      </>;
    case "thanks":
      return <g fill={ink}>
        <path className="reply-heart" d="M69 126C-21 71 46 33 65 70C100 34 130 81 69 126Z"/>
        <path className="reply-heart reply-late" d="M297 92C247 63 281 42 294 63C310 39 332 64 297 92Z"/>
      </g>;
    case "hi":
      return <>
        <path d="M146 207Q65 231 67 152"/>
        <g className="reply-wave">
          <path fill={paper} d="M48 161Q28 156 23 112Q21 91 36 110L43 122L39 77Q39 61 52 72L60 110L61 65Q66 49 75 65L76 111L85 82Q97 73 98 92L91 135Q89 160 68 165Z"/>
          <path d="M53 124q21 6 14 19" strokeWidth="5"/>
        </g>
        <path className="reply-draw" d="M12 88L7 61m17 3-5-15M90 49l11-22m-1 36 16-13" strokeWidth="6"/>
      </>;
    case "hello":
      return <>
        <path d="M96 184q-23 1-17 18t-17 10q-18-5-11-15t15 3q2 18-33 20" strokeWidth="6"/>
        <g className="reply-phone">
          <path d="M101 65Q48 58 61 130Q71 200 130 189L121 156L95 158Q75 140 81 104L107 101Z" fill={ink}/>
          <path d="M98 63l9 40 15-3-10-41ZM116 154l13 39 17-8-14-36Z" fill={paper}/>
        </g>
        <path className="reply-draw" d="M39 77Q12 113 43 151M18 76Q-4 115 20 148" strokeWidth="6"/>
      </>;
    case "hey":
      return <path className="reply-glint" fill={paper} d="M236 72Q233 102 207 105Q234 109 237 138Q238 107 269 103Q239 103 236 72Z" strokeWidth="5"/>;
    case "yo":
      return <g className="reply-float">
        <path d="M38 136L31 71L83 49L88 115M32 87l51-21"/>
        <path fill={ink} d="M38 133q-1 23-26 11-3-20 26-11ZM88 110q-5 25-25 12-2-19 25-12Z"/>
      </g>;
    case "namaste":
      return <g className="reply-rise">
        <path d="M115 224Q124 201 148 195L167 156Q180 133 183 159Q188 130 200 157L216 193Q241 203 247 223" fill={paper}/>
        <path d="M183 157v56m-31 9 31-12 32 11M121 174l-9-13m133 14 11-12" strokeWidth="6"/>
      </g>;
    case "hola":
      return <g className="reply-rose">
        <path d="M169 171Q90 160 63 116M99 146q-23-69 12-5M83 139q-43 25-51-7Z"/>
        <path d="M71 126Q27 130 21 103Q7 78 28 72Q33 41 61 58Q98 47 94 78Q110 107 71 126Z" fill={paper}/>
        <path d="M58 104Q25 87 49 76Q83 68 76 90L61 91" strokeWidth="6"/>
      </g>;
    case "sup":
      return <path className="reply-rise" d="M21 194l23-42 19 7 31-80-31 15m31-15 9 33" strokeWidth="10"/>;
    case "greetings":
      return <g className="reply-signal">
        <path d="M166 71l-29-37m89 34 27-37"/>
        <circle cx="132" cy="29" r="12" fill={ink}/><circle cx="256" cy="27" r="12" fill={ink}/>
        <path d="M100 57Q79 31 100 10M281 6q20 21 4 45" strokeWidth="6"/>
      </g>;
    case "morning":
      return <g className="reply-rise">
        <circle cx="60" cy="140" r="33" fill={paper}/>
        <path d="M59 88l-1-18m0 116v23m-47-66H5m103-3 6-1m-93-38-9-12m84 12 12-16m-9 94 8 11m-89-13-9 12" strokeWidth="6"/>
      </g>;
    case "afternoon":
      return <g className="reply-float" strokeWidth="7">
        <path d="M14 129l39-4-36 40 43-7M64 79l30-5-24 35 33-5M34 44l19-5-15 23 22-4"/>
      </g>;
    case "evening":
      return <g className="reply-rise">
        <path fill={paper} d="M71 69C-12 69-11 185 100 159Q34 140 71 69Z"/>
        <path d="M292 80v36m-18-18 35-1M96 47v24M85 59h23" strokeWidth="6"/>
      </g>;
    case "coffee":
      return <>
        <path d="M89 156q37-18 28 13-9 16-32 16M20 141l77-3-10 68-59 1Z" fill={paper}/>
        <path className="reply-steam" d="M44 121C15 95 62 92 39 65M72 121Q62 106 75 89T73 56" strokeWidth="6"/>
      </>;
    case "bug":
      return <g className="reply-bug">
        <path d="M41 162l-17-9m16 24-23 6m30 8-13 12m45-42 15-14m-11 30 19 6m-24 9 13 14M52 144l-14-22m28 19 15-24" strokeWidth="6"/>
        <path d="M39 172C40 128 86 133 85 172C87 207 34 207 39 172Z" fill={ink}/>
        <path d="M53 156l1 1m13-1 1 1m-7 15v17" strokeWidth="6" stroke={paper}/>
      </g>;
    case "hire":
      return <g className="reply-rise">
        <path d="M79 202V100m0 0q-48 9-41-25 33-14 41 13 12-27 42-13 8 32-42 25" fill={ink}/>
        <circle cx="79" cy="90" r="11" fill={paper}/>
      </g>;
    case "deadline":
      return <g className="reply-clock">
        <circle cx="62" cy="147" r="44" fill={paper}/>
        <path d="M15 107q-1-33 29-21ZM78 85q27-16 29 21ZM36 186l-11 17m58-17 12 15" fill={ink}/>
        <path d="M62 115l-1 32 21 10" strokeWidth="7"/>
      </g>;
    case "sorry":
      return <g className="reply-flag">
        <path d="M39 207L22 54M24 63Q46 38 98 66L109 121Q55 94 29 117Z" fill={paper}/>
      </g>;
  }
}

export function MessageReply({ cue }: { cue?: Cue }) {
  return (
    <span className="message-reply" role="status" aria-atomic="true">
      {cue && <span className="reply-slip" key={cue}>
        <span className="reply-line">
          {cue === "please" && <span className="sr-only">Removed “please”. Undo is available. </span>}
          {replies[cue]}
        </span>
        <svg data-source={sourceMark} viewBox="0 0 332 238" className="ink" strokeWidth="8" aria-hidden="true">
          <g className={"reply-character pose-" + cue}>
            <path d="M140 220q9-29 32-30h62q20 0 27 30" fill={paper}/>
            <Face cue={cue}/>
            <Prop cue={cue}/>
            <g fill={paper} strokeWidth="6.5">
              {cue !== "hi" && cue !== "hello" && cue !== "namaste" &&
                <path d="M108 223q-1-25 23-22 22-3 20 22l-42 1m14-11v10m13-10v9"/>}
              {cue !== "namaste" && <path d="M237 222q1-25 23-23 25 0 21 24l-44 1m14-12v10m14-10v9"/>}
            </g>
          </g>
        </svg>
      </span>}
    </span>
  );
}
