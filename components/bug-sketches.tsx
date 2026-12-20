type Pose = { hit?: boolean };

function DogHead() {
  return (
    <g>
      <path fill="var(--paper)" d="M99 90C93 97 89 125 69 124C39 121 65 76 87 64Q82 55 96 39L109 31Q121 26 131 29Q136 32 143 46C162 52 172 84 180 100L180 108L164 108L163 100Q164 114 150 123Q144 129 129 126" />
      <path className="blink" d="M108 69h.4M139 64h.5" strokeWidth="9.5" />
      <path fill="currentColor" d="M127 96Q126 85 142 85Q156 84 151 96Q145 104 131 101Z" />
    </g>
  );
}

export function Dog({ hit }: Pose) {
  return (
    <svg className={hit ? "ink dog bonked" : "ink dog"} viewBox="0 0 190 208" aria-hidden="true" strokeWidth="8.6">
      <g className="bug-stance">
        <path className="dog-tail" d="M46 138Q26 143 14 102Q6 109 9 139Q14 148 34 149" />
        <path fill="var(--paper)" d="M71 124Q53 130 41 141Q28 150 31 180Q41 199 65 196L65 166L70 193Q86 198 85 182L85 162L97 162L105 158Q112 156 112 179Q113 195 136 182L135 155L146 185L162 185L162 106" />
        <DogHead />
      </g>
      {hit && (
        <g className="bug-down" strokeWidth="6.4">
          <path d="M113 177Q120 186 111 198Q136 202 139 176"/>
          <path fill="var(--paper)" d="M65 106L151 104L150 119L136 126Q166 129 165 143Q165 156 145 156L144 167L176 164Q183 185 160 188L131 190Q102 190 78 173L60 148" />
          <g transform="translate(-10 224) scale(.73) rotate(-90)"><DogHead /></g>
        </g>
      )}
    </svg>
  );
}

function BabyHead() {
  return (
    <g>
      <path fill="var(--paper)" d="M87 51C76 51 54 76 52 83L52 100Q54 112 60 115Q64 126 81 132Q108 138 121 124Q131 115 132 104L131 87Q130 73 117 63Q99 45 87 51Z" />
      <path className="baby-curl" d="M88 55Q79 53 76 44Q74 27 94 29L95 37Q78 36 78 21Q78 16 92 9" />
      <path className="blink" d="M90 79h.2M102 78h.2" strokeWidth="5.6"/>
      <path d="M59 108L61 117M84 117Q93 117 99 119Q109 120 113 113" />
    </g>
  );
}

export function Baby({ hit }: Pose) {
  return (
    <svg className={hit ? "ink baby bonked" : "ink baby"} viewBox="0 0 190 208" aria-hidden="true" strokeWidth="5.4">
      <g className="bug-stance">
        <path d="M78 167L64 187L54 187M104 175Q114 197 121 197L131 197" />
        <path className="baby-arm" d="M61 144Q51 144 40 148"/>
        <path className="baby-arm" d="M124 141L148 141" />
        <path fill="var(--paper)" d="M68 123Q58 141 62 154Q74 177 101 174Q113 177 121 156Q129 139 122 129L114 121Z" />
        <BabyHead />
      </g>
      {hit && (
        <g className="bug-down">
          <path d="M111 140L110 117M144 145L176 128L176 119M147 169L167 191L177 187"/>
          <path fill="var(--paper)" d="M99 142Q111 126 144 137Q159 145 151 174Q134 191 103 177Z"/>
          <path d="M124 172Q125 193 110 199"/>
          <g transform="translate(1 238) scale(.82) rotate(-90)"><BabyHead /></g>
        </g>
      )}
    </svg>
  );
}
