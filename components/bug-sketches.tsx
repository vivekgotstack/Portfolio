import type { ReactNode } from "react";
import "./bug-sketches.css";

type Pose = { hit?: boolean };

function Pancake({ children }: { children: ReactNode }) {
  return (
    <g className="bug-down" strokeWidth="5.4">
      <g fill="#bd1c21" stroke="none">
        <path className="squash-blot" d="M43 183Q8 188 18 193Q20 195 40 194Q24 202 48 202Q66 202 76 196Q103 196 107 190L86 183Z"/>
        <path className="squash-dot-left" d="M17 174Q3 167 5 161Q14 153 17 174Z"/>
        <path className="squash-dot-right" d="M157 159Q164 139 171 147Q177 153 157 159Z"/>
        <path d="M12 198q9-4 11 1t-11 3q-6-2 0-4"/>
      </g>
      <g className="squash-bounce">{children}</g>
    </g>
  );
}

export function GrannyPancake() {
  return (
    <Pancake>
      <path d="M130 179L168 166L170 158M135 185L175 184L181 177M52 183L9 186" />
      <path fill="var(--paper)" d="M78 174Q130 152 148 170L153 187Q131 194 90 190Z"/>
      <path fill="var(--paper)" d="M32 163L36 179Q44 195 92 188Q127 189 123 164L112 145L55 142Z"/>
      <path fill="var(--paper)" d="M32 174Q13 162 23 151Q30 137 63 139Q93 123 118 138Q124 144 130 144L129 151L111 154L80 149L67 146Q56 159 32 158Z"/>
      <path d="M67 146Q99 146 108 140M94 167Q108 175 93 174" strokeWidth="3.6"/>
      <path d="M77 179Q84 171 90 178Q88 187 77 181Z" fill="currentColor"/>
      <path d="M116 186Q128 196 149 196" />
      <path className="squash-cane" d="M113 194Q113 184 103 188Q97 190 102 199L179 195M178 191L179 200"/>
      <g className="squash-specs">
        <path d="M34 157L54 160M84 159L95 157"/>
        <path fill="var(--paper)" d="M54 159C57 146 86 147 84 160C81 174 54 177 54 159ZM94 157C95 141 120 141 122 154Q124 166 111 168Q94 171 94 157Z"/>
        <path d="M69 160v1m38-5v1" strokeWidth="6.6" />
      </g>
    </Pancake>
  );
}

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
        <Pancake>
          <g strokeWidth="6.6" fill="var(--paper)">
            <path className="squash-tail" d="M134 169Q170 167 174 130Q191 158 159 179Z"/>
            <path d="M91 164Q135 154 149 170L170 169Q185 175 176 186L130 188Q102 194 86 186Z"/>
            <path d="M49 152Q70 138 102 147Q133 160 151 176Q146 191 119 184L111 176Q109 193 56 188Q38 187 37 173Q20 184 11 177Q10 163 49 152Z"/>
            <path d="M33 184Q17 182 19 193L55 193L60 187M98 186L100 196L135 194Q136 182 121 185"/>
          </g>
          <path d="M51 162Q56 148 70 155Q80 167 67 171Q51 174 51 162ZM82 160Q87 148 100 155Q109 168 94 170Q81 171 82 160Z" strokeWidth="4"/>
          <path d="M61 161v1m30-2v1" strokeWidth="6.5"/>
          <path fill="currentColor" d="M65 177Q69 171 87 175L84 181Q66 184 65 177Z" />
          <path fill="var(--paper)" d="M76 184Q75 201 88 197Q94 193 89 185Z" strokeWidth="4"/>
        </Pancake>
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
        <Pancake>
          <path d="M59 181L9 184M119 179L181 177M121 185L149 198L165 195M52 184L29 197L18 194"/>
          <path fill="var(--paper)" d="M38 176Q104 140 147 173Q162 190 114 191Q46 198 38 176Z"/>
          <path fill="var(--paper)" d="M86 142Q32 140 24 167Q20 188 83 187Q136 188 139 167Q133 141 86 142Z"/>
          <path className="squash-curl" d="M83 145Q65 134 72 121Q81 112 88 120Q88 130 76 121Q67 108 85 100" />
          <path d="M67 161v1m17-2v1" strokeWidth="7"/>
          <path d="M58 153l10-3m15 0 9 2M65 177Q71 166 85 174Q88 182 72 181Z" strokeWidth="4" />
        </Pancake>
      )}
    </svg>
  );
}
