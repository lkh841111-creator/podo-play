(() => {
const svg=(cls,v,body)=>'<svg class="'+cls+'" viewBox="'+v+'" fill="none" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
const daisy=(x,y,r=1)=>'<g transform="translate('+x+' '+y+') scale('+r+')">'+Array.from({length:6},(_,i)=>'<ellipse cy="-13" rx="9" ry="13" fill="#fffef5" transform="rotate('+i*60+')"/>').join('')+'<circle r="10" fill="#ffb744"/></g>';
const flags=svg('flags','0 0 640 125',`
  <path d="M-20 14Q310 175 660 -18" stroke="#916842" opacity=".5" stroke-width="5"/>
  ${['#ff8886','#ffcc51','#78c8e5','#ff9ca7','#ffce55','#9c92d7','#ff8c70','#ffca60','#75cbe2'].map((fill,i)=>{
   const x=18+i*73, t=(x+20)/680,y=14+322*t-354*t*t;
   return '<g transform="translate('+x+' '+y+') rotate('+Math.atan((322-708*t)/680)*57+')"><path d="M-28 0H28L6 46Q0 55-6 46Z" fill="'+fill+'" stroke="#fff6d9" stroke-width="3"/><circle r="5" cy="15" fill="#fff" opacity=".66"/></g>'
  }).join('')}`);
const windowArt=svg('window','0 0 340 308',`
  <defs>
    <clipPath id="pane"><rect x="30" y="31" width="280" height="239" rx="28"/></clipPath>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#78cef5"/><stop offset="1" stop-color="#e0fcff"/></linearGradient>
    <path id="curtain" d="M9 25Q10 12 26 14H95Q100 99 57 164Q82 210 75 258Q54 280 40 260Q20 278 6 260L18 163Q-4 109 9 25Z"/>
  </defs>
  <rect x="19" y="27" width="303" height="264" rx="40" fill="#7ebbae" opacity=".36"/>
  <rect x="22" y="16" width="297" height="268" rx="38" fill="#fffcde" stroke="#c9925c" stroke-width="5"/>
  <g clip-path="url(#pane)">
    <rect x="30" y="31" width="280" height="239" fill="url(#sky)"/>
    <g class="day">
    <circle cx="225" cy="92" r="35" fill="#ffdb54" stroke="#fffcad" stroke-width="6"/>
    <path d="M212 87v4m25-4v4m-18 9q6 6 12 0" stroke="#ac6c3e" stroke-width="4"/>
    <path d="M65 120c-28-3-18-36 3-34 5-32 49-33 56 0 28-6 38 32 12 34Z M220 175c-29-4-22-32 3-32 3-31 46-31 52 0 27-9 38 30 12 32Z" fill="#fff"/>
    </g>
    <g class="night"><rect x="30" y="31" width="280" height="239" fill="#4f5eac"/>
    <path fill="#ffec8c" d="M235 60a35 35 0 1 0 24 51q-36 0-24-51"/>
    <path d="M100 105h16m-8-8v16M246 184h12m-6-6v12M121 61h8m-4-4v8" stroke="#fff1b5" stroke-width="5"/></g>
    <path d="M5 220Q110 142 211 222Q300 180 340 239V300H5Z" fill="#97d88d"/>
    <path d="M0 265Q33 193 94 235Q130 197 184 243Q238 182 310 207L340 298H0" fill="#64c197"/>
    ${daisy(115,239,.28)+daisy(225,230,.3)+daisy(250,246,.2)}
    <path d="M170 25V270M23 148H312" stroke="#fff8dc" stroke-width="12"/>
  </g>
  <rect x="9" y="267" width="322" height="23" rx="10" fill="#fbcc82" stroke="#bc7f4e" stroke-width="5"/>
  <path d="M18 274H316" stroke="#ffecad" stroke-width="5"/>
  <path d="M14 16H326" stroke="#aa7543" stroke-width="10"/>
  ${[0,1].map(i=>'<g '+(i?'transform="translate(340 0) scale(-1 1)"':'')+'> <use href="#curtain" fill="#ffab97" stroke="#cf7363" stroke-width="4"/><path d="M68 29q-1 75-32 130L48 245M35 34q-6 57 0 92" stroke="#fa907e" stroke-width="10"/><rect x="11" y="157" width="54" height="18" rx="8" fill="#ffdf74" stroke="#d08158" stroke-width="4"/>'+daisy(59,67,.38)+daisy(31,115,.27)+daisy(35,211,.35)+'</g>').join('')}`);
const chest=svg('chest','0 0 348 325',`
  <ellipse cx="172" cy="302" rx="170" ry="18" fill="#b46a41" opacity=".16"/>
  <g stroke="#ac7147" stroke-width="5">
  <path d="M34 267v30q0 15 20 8l10-37M273 268l12 35q17 7 19-6v-35" fill="#d68e55"/>
  <rect x="20" y="133" width="302" height="153" rx="18" fill="#f4b66c"/>
  <rect x="33" y="161" width="276" height="110" rx="13" fill="#ad7149"/>
  <rect x="175" y="161" width="134" height="110" rx="13" fill="#ffda95"/>
  <circle cx="242" cy="212" r="13" fill="#fff4cd"/>
  <path d="M47 261v-76h29v76" fill="#82d3c2"/><path d="M76 261v-91h28v91" fill="#ff9992"/><path d="M107 180l26-7 21 82-26 7Z" fill="#f6cd6f"/>
  <path d="M54 197h15m14-12h14m24 8 10-2" stroke="#fff"/>
  <rect x="8" y="123" width="327" height="28" rx="12" fill="#ffd082"/>
  <path d="M24 131H315" stroke="#ffedab"/>
  </g>
  <g stroke-width="4">
  <path d="M231 103q-6-40 18-72m-17 61q-4-33-32-50" stroke="#508e63"/>
  <path d="M231 88Q234 40 291 52Q293 93 231 88ZM233 78Q185 97 179 59Q211 43 233 78Z" fill="#7fca82" stroke="#509861"/>
  ${daisy(249,30,.99)+daisy(195,35,.66)}
  <path d="M194 83H271L262 119Q232 132 203 119Z" fill="#fb9875" stroke="#b76c50"/>
  <rect x="187" y="76" width="91" height="17" rx="7" fill="#ffbf8c" stroke="#b76c50"/>
  <g stroke="#ab7242"><rect x="45" y="69" width="61" height="54" rx="9" fill="#ffd55b"/><rect x="106" y="78" width="50" height="45" rx="8" fill="#87d0df"/><rect x="81" y="23" width="55" height="53" rx="10" fill="#ffa29a" transform="rotate(9 108 49)"/></g>
  <circle cx="76" cy="96" r="12" fill="#fff8d8"/><path d="M105 34L122 60H91Z M121 90H142V111H121Z" fill="#fff8d8"/>
  </g>`);
const rug=svg('rug','0 0 740 198',`
  <ellipse cx="370" cy="103" rx="364" ry="93" fill="#cc755d" opacity=".33"/>
  <ellipse cx="370" cy="96" rx="365" ry="91" fill="#ffa399" stroke="#d5786e" stroke-width="4"/>
  <ellipse cx="370" cy="91" rx="346" ry="79" stroke="#ffdfb5" stroke-width="5" stroke-dasharray="12 15"/>
  <ellipse cx="370" cy="90" rx="318" ry="66" fill="#ffc3aa"/>
  ${daisy(105,95,.84)+daisy(632,95,.84)+daisy(548,134,.56)+daisy(190,134,.56)}
  <ellipse cx="370" cy="91" rx="165" ry="37" fill="#a6524e" opacity=".25"/>`);
document.querySelector('#room').innerHTML='<div class="wall"></div><div class="floor"></div>'+flags+flags.replace('class="flags"','class="flags right"')+windowArt+chest+'<div class="dusk"></div>'+rug;
})();
