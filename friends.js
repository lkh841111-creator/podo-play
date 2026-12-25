(() => {
  'use strict';
  let serial = 0;
  const palettes = {
    cat:   ['#ffda92', '#ffb568', '#ed8e52', '#ffefd0', '#ffd9a2'],
    bunny: ['#fffdf0', '#ffefd8', '#f6d6bb', '#fffcf2', '#ffe8d5'],
    pup:   ['#f4c085', '#dd945f', '#bb6c4b', '#fff6dc', '#ffdfb0']
  };
  const mirror = svg => svg + '<g transform="translate(360 0) scale(-1 1)">' + svg + '</g>';

  // Each drawing owns its paint servers so the same friend can also appear on a button.
  window.friendArt = (kind = 'cat') => {
    if (kind !== 'bunny' && kind !== 'pup') kind = 'cat';
    const cat = kind === 'cat', pup = kind === 'pup', rabbit = kind === 'bunny';
    const [light, fur, dark, cream, shade] = palettes[kind];
    const id = 'pal' + (++serial);
    const paint = key => 'url(#' + id + key + ')';
    const gradient = (key, a, b) => `<linearGradient id="${id + key}" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    const head = cat
      ? 'M45 121 Q33 71 47 27 Q52 11 68 17 Q99 25 128 52 Q180 39 232 52 Q261 25 292 17 Q308 11 313 27 Q327 71 315 121 C347 193 312 244 180 244 C48 244 13 193 45 121Z'
      : rabbit
      ? 'M44 117 C62 77 111 59 180 59 C249 59 298 77 316 117 C352 197 305 244 180 244 C55 244 8 197 44 117Z'
      : 'M44 117 C60 69 111 46 180 46 C249 46 300 69 316 117 C352 197 305 244 180 244 C55 244 8 197 44 117Z';
    const suit = 'M122 221 Q180 210 238 221 C260 249 275 291 251 325 Q234 344 180 344 Q126 344 109 325 C85 291 100 249 122 221Z';
    const back = cat ? `
      <path fill="${paint('fur')}" d="M247 303 Q287 311 291 282 C295 255 284 253 297 240 C310 228 328 237 332 255 C343 307 305 350 245 335Z"/>
      <path stroke="none" fill="${dark}" d="M295 261 Q310 245 330 254 L332 264 Q316 257 295 269Z M292 290 Q309 281 330 290 L326 301 Q310 289 288 297Z"/>`
      : rabbit ? '<path fill="#fffdf4" d="M257 295 Q264 277 281 284 Q299 281 300 298 Q313 310 300 321 Q294 337 273 330 L247 322Z"/>'
      : '<path fill="#fff7dd" d="M247 306 Q288 315 300 271 Q305 255 317 265 C350 302 306 350 247 335Z"/>';
    const ears = rabbit ? `
      <g class="bf-ear">
        <path fill="${paint('fur')}" d="M84 102 C40 45 51 5 82 6 C112 7 134 63 145 84Z"/>
        <path fill="#ffb3af" stroke="none" d="M96 85 C60 43 68 19 82 23 Q100 24 124 77Z"/>
      </g>
      <path fill="${paint('fur')}" d="M215 88 C244 -47 336 2 276 101Z"/>
      <path fill="#ffb3af" stroke="none" d="M237 75 C258 -4 307 10 260 88Z"/>` : '';
    const markings = cat ? `
      ${mirror(`<path fill="#ff9f94" d="M63 94 Q55 64 62 40 Q64 34 71 37 Q92 44 106 64 Q83 74 63 94Z"/>
        <path fill="#ffcbc0" d="M62 83 Q67 71 83 76 L63 94Z"/>
        <path fill="${dark}" d="M34 139 Q76 126 77 137 Q77 145 32 152Z M30 160 Q69 150 70 161 Q69 168 31 172Z"/>
        <path fill="${dark}" d="M130 45 Q136 78 150 83 Q165 89 154 42Z"/>`)}
      <path fill="${dark}" d="M164 39 C163 63 172 97 181 97 C192 96 198 62 196 39Z"/>
      <path fill="${cream}" d="M28 197 Q104 223 146 174 Q180 143 214 174 Q256 223 332 197 L308 254 H52Z"/>`
      : pup ? `
      <path fill="${cream}" d="M160 35 C176 85 160 154 132 178 Q88 212 30 190 L44 251 H318 L332 190 Q272 212 228 178 C200 154 184 85 200 35Z"/>`
      : `<ellipse fill="${cream}" cx="180" cy="185" rx="42" ry="32"/>`;
    const floppy = pup ? mirror(`
      <path fill="${paint('ear')}" d="M99 65 C76 36 32 51 16 105 C1 153 28 174 55 150 C69 138 89 113 99 84"/>
      <path stroke="#e9a478" stroke-width="6" fill="none" d="M29 109 Q38 80 57 71"/>`) : '';
    const brow = `<g fill="none" stroke="#774435" stroke-width="5">
      ${mirror(`<path class="bf-brow" d="M105 120 Q115 114 125 118"/><path class="bf-worry" d="M105 121 Q122 119 128 110"/>`)}</g>`;
    const eye = `<g class="bf-open">
      <ellipse fill="${paint('eye')}" cx="116" cy="155" rx="16.5" ry="19.5"/>
      <path fill="#b7774c" d="M105 163 Q116 169 127 162 Q116 179 105 163Z"/>
      <circle cx="110.5" cy="148" r="5.7" fill="white"/><circle cx="122" cy="157" r="2.7" fill="white"/>
    </g>
    <g fill="none" stroke="#573332" stroke-width="6.5">
      <path class="bf-joy" d="M98 159 Q115 131 133 157"/>
      <path class="bf-shut" d="M98 151 Q115 170 133 153"/>
      <path class="bf-doze" d="M100 154 Q116 161 131 155"/>
    </g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" class="buddy buddy-${kind}" aria-hidden="true" focusable="false">
      <defs>
        ${gradient('fur', light, fur)}
        ${gradient('ear', '#c4805c', '#9e5a41')}
        ${gradient('paw', cream, shade)}
        ${gradient('eye', '#432b2c', '#72422f')}
        ${gradient('cheek', '#ff9885', '#ffb29b')}
        ${gradient('suit', '#9de9cf', '#5dc5ae')}
        ${gradient('star', '#fff694', '#ffb02d')}
        <clipPath id="${id}head"><path d="${head}"/></clipPath>
        <clipPath id="${id}suit"><path d="${suit}"/></clipPath>
      </defs>
      <style>
        .buddy .bf-open { transform-origin:116px 155px; animation:bf-blink 4.7s infinite; }
        .buddy .bf-ear { transform-origin:114px 84px; animation:bf-flip 6.5s infinite; }
        .buddy .bf-drop { transform-origin:184px 175px; animation:bf-bob 1.45s ease-in-out infinite; }
        @keyframes bf-blink { 0%,43%,47%,100%{transform:scaleY(1)} 45%{transform:scaleY(.08)} }
        @keyframes bf-flip { 0%,66%,78%,100%{transform:rotate(0deg)} 69%,75%{transform:rotate(-7deg)} 72%{transform:rotate(2deg)} }
        @keyframes bf-bob { 0%,100%{transform:scale(.87)} 50%{transform:scale(1.08)} }
        .buddy .bf-worry,.buddy .bf-drop,.buddy .bf-joy,.buddy .bf-doze,.buddy .bf-shut,.buddy .bf-o,.buddy .bf-small {display:none}
        [data-mood="sniffle"] .bf-brow,[data-mood="sleepy"] .bf-brow,
        [data-mood="happy"] .bf-open,[data-mood="asleep"] .bf-open,[data-mood="sleepy"] .bf-open,
        [data-mood="sniffle"] .bf-smile,[data-mood="hungry"] .bf-smile,[data-mood="happy"] .bf-smile,[data-mood="sleepy"] .bf-smile {display:none}
        [data-mood="sniffle"] .bf-worry,[data-mood="sleepy"] .bf-worry,[data-mood="sniffle"] .bf-drop,
        [data-mood="happy"] .bf-joy,[data-mood="asleep"] .bf-shut,[data-mood="sleepy"] .bf-doze,
        [data-mood="sniffle"] .bf-small,[data-mood="hungry"] .bf-o,[data-mood="sleepy"] .bf-o {display:inline}
        [data-mood="asleep"] .bf-ear {animation:none}
        @media(prefers-reduced-motion:reduce){ .buddy .bf-open,.buddy .bf-ear,.buddy .bf-drop{animation:none} }
      </style>
      <g stroke="#633c34" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        ${back}
        <path fill="${paint('suit')}" d="${suit}"/>
        <g clip-path="${paint('suit')}" fill="none" stroke="#d2fbdc" stroke-width="10">
          <path d="M95 260 Q180 278 265 260 M95 284 Q180 302 265 284 M95 308 Q180 326 265 308"/>
          <path fill="#459687" stroke="none" opacity=".4" d="M93 216 H269 V253 Q180 272 93 253ZM99 310 Q180 353 261 310 V349 H99Z"/>
        </g>
        ${mirror(`<path fill="#52c7aa" stroke-width="4" d="M117 232 L129 270 Q132 283 144 280 Q157 277 152 264 L143 231Z"/>
          <circle cx="141" cy="269" r="7" fill="#ffdc61" stroke-width="3"/>
          <path fill="${paint('fur')}" d="M109 220 C70 238 70 297 103 297 C126 297 129 274 123 257"/>
          <path fill="none" stroke-width="3.5" d="M93 294 Q91 288 94 284 M105 296 Q103 290 106 287"/>`)}
        <path fill="${paint('star')}" stroke="#a25b2c" stroke-width="3.8" d="M173 270 Q180 257 187 270 L192 280 L204 282 Q218 284 208 295 L200 303 L202 315 Q204 327 192 322 L180 316 L168 322 Q156 327 158 315 L160 303 L152 295 Q142 284 156 282 L168 280Z"/>
        <path fill="none" stroke-width="4" d="M173 294v2 M187 294v2"/>
        <path fill="none" stroke-width="2.7" d="M177 301q3 4 6 0"/>
        ${mirror(`<g transform="rotate(-21 107 316)">
          <ellipse fill="${paint('paw')}" cx="107" cy="315" rx="32" ry="35"/>
          <g fill="#f59885" stroke="none">
            <circle cx="93" cy="306" r="4.8"/><circle cx="107" cy="302" r="5.2"/><circle cx="121" cy="306" r="4.8"/>
            <path d="M92 324 Q94 312 107 312 Q120 312 122 324 Q124 334 114 332 Q107 330 100 332 Q90 334 92 324Z"/>
          </g></g>`)}
        ${ears}
        <path fill="${paint('fur')}" d="${head}"/>
        <g clip-path="${paint('head')}" stroke="none">
          ${markings}
          <path fill="#a3593a" opacity=".16" d="M28 142 C38 259 322 259 332 142 L341 250 H19Z"/>
          ${pup ? '' : `<path fill="none" stroke="#fff" opacity=".42" stroke-width="7" d="M82 103 Q94 89 110 82"/>
          <circle fill="white" opacity=".5" cx="73" cy="116" r="4"/>`}
        </g>
        <path fill="none" d="${head}"/>
        ${floppy}
        ${rabbit ? `<g transform="translate(104 72) rotate(-14)" stroke-width="4.5">
          <path fill="#ff998b" d="M-11 -11 C-12 -29 12 -29 11 -11 C30 -16 33 7 17 8 C26 25 4 31 0 17 C-5 31 -26 25 -17 8 C-34 7 -30 -16 -11 -11Z"/>
          <circle r="8.5" fill="#ffe27c" stroke-width="3.5"/>
        </g>` : ''}
        ${brow}
        <g stroke="none">
          ${mirror(`<ellipse cx="84" cy="184" rx="26" ry="15" fill="${paint('cheek')}"/>
            <path stroke="#fff0ce" opacity=".89" stroke-width="4" d="M78 181l-3 6 M88 181l-3 6"/>`)}
          ${eye}<g transform="translate(128 0)">${eye}</g>
          ${cat ? mirror('<path stroke="#794333" stroke-width="4.8" d="M50 176 L21 169 M50 188 L22 196"/>') : ''}
        </g>
        <g fill="none" stroke-width="4.6">
          <path class="bf-smile" d="M161 186 Q167 199 180 186 Q193 199 199 186"/>
          <path class="bf-small" d="M168 195 Q179 188 190 195"/>
          <ellipse class="bf-o" cx="180" cy="195" rx="12" ry="13.5" fill="#ed7771"/>
          <g class="bf-joy">
            <path fill="#84453e" d="M159 186 Q180 191 201 186 Q199 207 180 208 Q161 207 159 186Z"/>
            <path fill="#ff9087" stroke="none" d="M166 198 Q180 189 194 198 Q180 213 166 198Z"/>
          </g>
        </g>
        <g stroke="none">
          <path fill="${rabbit ? '#bc6959' : '#613933'}" transform="translate(180 172) scale(${pup ? 1.33 : 1})" d="M-10 0 C-14 -9 14 -9 10 0 Q0 14 -10 0Z"/>
          <ellipse fill="#fff" opacity=".6" cx="176" cy="169.5" rx="3.5" ry="1.7"/>
        </g>
        <g class="bf-drop">
          <path fill="#a4e6ef" stroke="#56859b" stroke-width="3.5" d="M187 176 C183 194 198 200 205 191 C212 181 196 181 187 176Z"/>
          <circle cx="200" cy="188" r="3.5" stroke="none" fill="white"/>
        </g>
      </g>
    </svg>`;
  };
})();
