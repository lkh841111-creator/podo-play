// Overlays in the same coordinate space as friends.js.
(() => {
  'use strict';
  const paired = fragment => fragment + '<g transform="translate(360 0) scale(-1 1)">' + fragment + '</g>';
  const star = (x, y, s, angle) => `<path transform="translate(${x} ${y}) rotate(${angle}) scale(${s})"
    fill="#ffe985" stroke="#985769" stroke-width="3.4" d="M-4-16Q0-23 4-16L8-9L16-8Q24-7 18 0L12 6L13 14Q14 21 8 18L0 14L-8 18Q-14 21-13 14L-12 6L-18 0Q-24-7-16-8L-8-9Z"/>`;
  const bubble = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r/15})">
    <circle r="15" fill="#c6f4fc" stroke="#558ea9" stroke-width="3"/>
    <path fill="#92e1f3" stroke="none" d="M-12 5Q1 13 13-4C16 9-4 22-12 5Z"/>
    <path fill="none" stroke="#fff" stroke-width="4" d="M-9-1Q-8-8-1-9"/>
    <circle cx="7" cy="4" r="2.5" stroke="none" fill="white"/></g>`;
  const art = {
    blanket: `
      <path fill="#c9afff" d="M43 248Q180 268 317 248C337 246 341 271 343 299L347 329Q351 352 321 352H39Q9 352 13 329L17 299Q21 249 43 248Z"/>
      <path fill="#ad8ce9" stroke="none" d="M24 272L334 265L341 316Q347 349 321 349H39Q14 349 15 329Q25 338 41 338H301Q332 338 324 306L317 282Q180 306 24 272Z"/>
      <path fill="#e2ceff" d="M44 232Q180 251 316 232C346 227 352 266 324 271Q180 296 36 271C8 266 14 227 44 232Z"/>
      <path stroke="#fff8e9" stroke-width="4" stroke-dasharray="7 11" fill="none" d="M35 259Q180 284 325 259"/>
      <path fill="none" stroke="#f8eaff" stroke-width="6" d="M34 244Q39 240 53 243L80 246"/>
      ${star(71,304,1.12,-10)}${star(179,313,1.13,9)}${star(284,306,1.12,16)}
      <g fill="#fff9e9" stroke="none">
        ${paired('<path d="M121 290Q122 304 135 306Q123 307 121 322Q119 307 107 306Q119 304 121 290Z"/><circle cx="39" cy="324" r="5"/><circle cx="148" cy="329" r="4"/>')}
      </g>`,
    bath: `
      ${paired('<path fill="#ffd477" d="M52 317Q21 356 52 356Q72 356 84 331Z"/>')}
      <path fill="#85d9f5" d="M17 263Q20 309 45 330Q63 352 96 352H264Q297 352 315 330Q340 309 343 263Z"/>
      <path fill="#53b8e7" stroke="none" d="M25 290Q52 334 92 334H259Q309 334 325 275H339Q329 349 263 349H96Q43 349 25 290Z"/>
      <path fill="#5bbde8" stroke="none" d="M24 290Q180 305 335 290L338 275H22Z"/>
      <path fill="#a5f3fa" stroke="#468cad" stroke-width="4" d="M25 263C44 232 79 258 101 248C120 238 154 261 176 252C207 239 227 262 255 250Q305 229 334 257L337 278H26Z"/>
      <path fill="none" stroke="white" stroke-width="4.5" d="M121 259Q142 266 159 261M197 264Q211 255 232 262"/>
      <path fill="#b1edff" d="M20 254Q180 277 340 254C360 251 363 279 342 282Q180 305 18 282C-3 279 0 251 20 254Z"/>
      <path fill="none" stroke="white" stroke-width="6" d="M94 273L116 275M136 276Q180 279 239 275"/>
      <path fill="#f5ffff" stroke="#6594ab" stroke-width="4" d="M23 259C6 240 27 220 43 231C51 199 96 210 94 238C120 229 128 264 104 268C98 288 69 287 65 269C55 287 24 282 23 259Z
        M252 257C239 242 256 222 274 229C283 199 319 204 321 230C348 218 361 257 335 266C332 289 310 297 294 280Q270 287 268 268Q250 271 252 257Z"/>
      <path fill="#b6eefa" stroke="none" d="M25 255Q43 269 60 255Q82 279 104 259Q85 297 66 265Q40 294 25 255Z
        M255 251Q270 265 283 251Q307 279 337 250Q335 265 328 267Q325 292 295 277Q270 284 270 265Q251 269 255 251Z"/>
      ${bubble(27,201,11)}${bubble(330,193,16)}${bubble(238,244,9)}
      ${star(180,318,.89,-7)}
      <g stroke="none" fill="#e9fcff">${paired('<circle cx="134" cy="317" r="5"/><circle cx="112" cy="312" r="3.5"/>')}</g>`,
    foam: `
      <g stroke="#6394ab" stroke-width="4.2" fill="#f7ffff">
        <path d="M108 77C92 62 106 38 127 42C119 17 144 3 162 17C178-9 218 3 218 32C235 21 259 36 255 56C286 75 259 105 238 90C232 115 203 117 198 94Q175 110 157 88C141 103 114 100 108 77Z"/>
        <path d="M44 197C21 179 44 152 62 165C75 144 101 168 86 183C102 201 76 218 63 202Q47 211 44 197Z
          M278 194C263 185 273 167 286 170C300 145 323 169 314 182C333 191 323 213 306 210Q287 224 278 194Z"/>
      </g>
      <path fill="#b8edfc" stroke="none" d="M104 60Q123 77 142 66Q164 88 186 72Q207 90 227 73Q252 88 263 70Q264 98 236 87Q223 127 199 90Q176 107 157 85Q128 111 110 76Z
        M38 178Q59 201 84 182Q98 211 63 199Q39 210 38 178Z
        M280 188Q297 201 320 191Q329 210 304 208Q288 221 280 188Z"/>
      ${bubble(125,85,11)}${bubble(188,53,16)}${bubble(232,14,10)}${bubble(96,32,8)}${bubble(32,152,9)}${bubble(327,157,8)}`,
    wipe: `
      <path fill="#fffef6" d="M118 152Q115 143 126 144Q178 155 225 137Q234 133 234 143Q231 173 246 199Q251 207 240 207Q189 204 144 218Q134 222 134 210Q135 183 118 152Z"/>
      <path fill="#d5eef6" stroke="none" d="M128 158Q144 182 149 204Q163 187 163 166Q172 188 164 207L141 215Q137 214 137 209Q136 182 128 158ZM194 204Q218 193 211 160Q222 179 231 201Z"/>
      <path fill="none" stroke="#bcdde8" stroke-width="3" stroke-dasharray="4 6" d="M129 154Q185 163 225 147Q224 176 235 194"/> `,
    bib: `
      <path fill="#ffdb67" d="M117 240Q180 253 243 240L249 274Q252 297 232 303Q229 322 207 320Q180 340 153 320Q131 322 128 303Q108 297 111 274Z"/>
      <path fill="#ffb94c" stroke="none" d="M114 270Q114 293 136 293Q138 314 157 310Q180 327 203 310Q222 314 224 293Q246 293 246 270Q250 294 230 301Q226 319 207 317Q180 337 153 317Q134 319 130 301Q110 295 114 270Z"/>
      <path fill="none" stroke="#fff9d6" stroke-dasharray="5 8" stroke-width="4" d="M126 255Q113 292 139 293Q140 310 158 308Q180 325 202 308Q220 310 221 293Q247 292 234 255"/>
      <path fill="#ff9080" stroke-width="3.5" d="M180 273C156 248 133 283 180 304C227 283 204 248 180 273Z"/>
      <path fill="none" stroke="#ffedc6" stroke-width="4" d="M163 278Q163 273 168 273"/> `
  };
  window.propArt = key => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 360" aria-hidden="true" focusable="false" pointer-events="none" stroke-linejoin="round" stroke-linecap="round" stroke="#633c34" stroke-width="5.5">${Object.prototype.hasOwnProperty.call(art, key) ? art[key] : ''}</svg>`;
})();
