// Each prop is drawn in a 120-unit square. No SVG references or shared IDs.
(() => {
  'use strict';
  const ink = '#633c34', white = '#fff', cream = '#fff6d9';
  const path = (d, fill = 'none', stroke = ink, width = 4) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const paint = (d, color = white) => path(d, color, 'none');
  const line = (d, color = white, width = 4) => path(d, 'none', color, width);
  const oval = (x, y, rx, ry, fill, stroke = 'none', width = 4) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const dot = (x, y, r, color = white) => oval(x, y, r, r, color);
  const star = (x, y, size, color = '#ffe773', stroke = 'none', width = 2) =>
    `<g transform="translate(${x} ${y}) scale(${size / 20})">` +
    path('M-2-9 Q0-12 2-9 L4-5 9-4 Q12-3 10 0 L6 4 7 8 Q7 11 4 10 L0 8 -4 10 Q-7 11-7 8 L-6 4 -10 0 Q-12-3-9-4 L-4-5Z', color, stroke, width) + '</g>';
  const glint = (x, y, r, fill = white) =>
    `<g transform="translate(${x} ${y}) scale(${r / 10})">` +
    paint('M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10', fill) + '</g>';
  const bubble = (x, y, r) => oval(x, y, r, r, '#b9effd', ink, 3.5)
    + line(`M${x - r * .59} ${y}q0 ${-r * .48} ${r * .56} ${-r * .62}`, white, Math.max(2.5, r * .34));
  const props = {
    tissue:
      path('M8 64Q8 60 12 56L23 45Q26 42 32 42H88Q94 42 97 45L108 56Q112 60 112 64V92Q112 103 101 103H19Q8 103 8 92Z', '#74daca')
      + paint('M10 64Q10 59 16 55L25 46Q28 44 32 44H88Q92 44 95 46L106 57Q110 61 110 64Z', '#b5f6db')
      + paint('M110 65V92Q110 101 101 101H19Q11 101 10 92Q12 94 18 94H93Q102 94 102 85V65Z', '#46bdbb')
      + line('M10 64H110M31 54H89', ink, 3.5)
      + path('M40 54Q38 38 25 30Q22 27 26 25Q40 18 57 22Q65 24 71 19Q82 11 96 20Q100 23 96 26Q84 36 81 54Z', '#fffcf4')
      + paint('M57 52Q53 40 46 34Q57 39 63 49Q73 28 88 30Q81 40 79 52Z', '#d4eaf1')
      + line('M32 54H88', ink, 3.5)
      + [24,48,72,96].map(x => dot(x,77,4,cream)).join('')
      + [36,60,84].map(x => dot(x,90,4,cream)).join('')
      + line('M18 58L25 51',white,3),

    water:
      line('M57 39V24Q57 14 68 14H84',ink,16)
      + line('M57 39V24Q57 14 68 14H84','#ff938a',8)
      + line('M60 18Q62 15 68 15',white,2.7)
      + line('M34 54H23C5 54 9 85 34 87M86 54H97C115 54 111 85 86 87',ink,14)
      + line('M34 54H23C5 54 9 85 34 87M86 54H97C115 54 111 85 86 87','#73c7fd',7)
      + path('M27 46L31 93Q32 108 46 108H74Q88 108 89 93L93 46Z','#effffe')
      + paint('M29.7 55H90.4L90 63H30Z','#c5e9ef')
      + paint('M32 69C48 58 65 79 88 67L85 94Q84 104 74 104H46Q36 104 35 94Z','#82e1f6')
      + paint('M36 97Q39 104 46 104H74Q84 104 85 94L87 69L80 71L78 90Q77 97 69 97Z','#4cc2eb')
      + line('M39 61L41 82',white,5) + dot(42,90,2.4)
      + star(62,84,21,'#ffeb7b','#b97845',2)
      + path('M21 46Q25 28 44 28H76Q95 28 99 46V49Q99 55 92 55H28Q21 55 21 49Z','#86d4ff')
      + paint('M23 46H97V49Q97 53 92 53H28Q23 53 23 49Z','#45aade')
      + line('M33 40Q36 35 44 35H50',white,4.5),

    blanket:
      path('M25 41H101Q110 41 110 51V86Q110 101 96 101H26C1 101 1 65 26 65H95','#a08ada')
      + path('M23 73H91V93H23Q15 93 15 83Q15 73 23 73Z','#f7dcf8',ink,3)
      + line('M26 83H73','#cc9bd9',3)
      + path('M99 68H24Q10 68 10 53V36Q10 20 25 20H92C115 20 119 56 99 68Z','#c6a9ff')
      + paint('M12 49Q13 60 26 59H91C107 59 110 42 104 31Q114 51 98 66H24Q12 66 12 53Z','#ae8cea')
      + path('M40 20H100Q112 20 112 35V84Q112 93 103 93H56Q46 93 46 84V35Q46 24 40 20Z','#c7a7ff')
      + paint('M110 36V84Q110 91 103 91H56Q48 91 48 84V80H98Q103 80 103 74V32Q103 24 99 22Q110 22 110 36Z','#aa8be9')
      + line('M54 84H58M65 84H69M76 84H80M87 84H91M98 84H102',cream,2.5)
      + star(79,51,31,'#ffe572','#93576a',2)
      + star(27,44,16,cream) + glint(60,34,8) + glint(96,68,7)
      + dot(60,65,3) + dot(97,34,3) + line('M18 33Q19 27 26 27H32',white,3.5),

    soup:
      line('M28 36C35 28 20 26 29 16M49 31C57 20 40 19 50 8M69 34Q74 30 69 24','#d6815e',4.5)
      + path('M38 89V99Q38 108 59 108Q80 108 80 99V89Z','#f48474')
      + path('M8 60C11 115 105 115 108 60Z','#ff9783')
      + paint('M18 78Q69 106 101 72C91 105 36 111 18 78Z','#e9635c')
      + oval(58,59,50,20,'#fff1da',ink)
      + oval(58,61,44,14,'#ffcd72')
      + paint('M18 66Q20 54 35 56Q41 46 56 52Q72 45 80 55Q95 54 98 67Q64 84 18 66Z','#fff5c7')
      + path('M64 65Q57 54 73 49L98 20C107 10 119 23 109 32L84 54Q83 63 77 65','#9fdae7')
      + line('M79 49L104 24',white,3.5)
      + paint('M48 70Q56 55 66 62Q75 56 82 67L81 70Z','#fff5c7')
      + line('M36 59L40 61M67 69L70 67','#ff824c',6)
      + line('M51 63L54 59M29 65L31 65','#83b953',5)
      + line('M59 88q-8-5-9-1q-1 4 9 9q10-5 9-9q-1-4-9 1',cream,2),

    milk:
      '<g transform="rotate(22 60 60)">'
      + path('M37 47Q29 51 29 63V98Q29 112 43 112H77Q91 112 91 98V63Q91 51 83 47Z','#d6f3f6')
      + paint('M31 66Q43 61 59 66Q75 71 89 66V98Q89 110 77 110H43Q31 110 31 98Z','#fff7da')
      + paint('M31 97Q33 102 41 102H71Q80 102 80 94V68L89 66V98Q89 110 77 110H43Q31 110 31 98Z','#f9dcab')
      + path('M39 34Q38 23 48 19Q51 17 51 12C51-1 69-1 69 12Q69 17 72 19Q82 23 81 34Z','#ffce8a')
      + line('M57 12Q57 8 60 8',cream,3.5)
      + line('M40 58Q37 60 37 67V87',white,5)
      + line('M71 62H81M75 73H81M71 84H81M75 95H81','#906350',3.8)
      + star(54,82,19,'#ffad7a','#d97951',1.6)
      + path('M36 29H84Q91 29 91 36V42Q91 50 84 50H36Q29 50 29 42V36Q29 29 36 29Z','#7edecf')
      + paint('M31 41Q32 44 40 44H78Q85 44 85 37V31Q89 32 89 36V42Q89 48 84 48H36Q31 48 31 41Z','#42b9b9')
      + line('M39 36H47M56 36H57M66 36H67',white,4)
      + '</g>',

    apple:
      path('M59 40C77 27 102 34 106 57C111 82 93 116 73 111Q60 107 48 111C26 118 8 80 14 56C18 35 41 27 59 40Z','#ff665d')
      + paint('M21 86C54 116 97 86 94 41C117 58 99 115 73 109Q60 105 48 109Q33 113 21 86Z','#e7474e')
      + paint('M29 55Q39 39 56 45Q69 48 77 40Q69 59 56 55Q37 48 29 55Z','#ff8a75')
      + line('M48 46Q59 53 70 46','#913937',3.5)
      + line('M60 47Q62 28 49 15',ink,9)
      + line('M59 34Q57 24 49 15','#ae7351',3)
      + path('M58 32Q62 5 96 9Q98 35 58 32Z','#a1da62')
      + paint('M62 30Q83 30 92 17Q88 32 62 30Z','#64ba60')
      + line('M60 32L79 21','#527538',3.4)
      + line('M27 65Q27 53 38 49','#fff7dc',7) + dot(28,76,3.4,'#fff7dc'),

    duck:
      path('M27 67C13 54 18 20 45 17C70 14 84 40 72 59Q90 62 102 51Q110 44 111 56C115 80 102 104 63 104C34 104 14 92 27 67Z','#ffe05c')
      + paint('M22 47Q25 64 48 65Q34 71 32 84Q53 107 94 86Q105 80 109 68Q108 101 64 102Q13 102 29 67Q22 60 22 47Z','#ffbd40')
      + path('M26 47Q19 51 13 49Q4 48 8 58Q14 70 31 63Q44 57 36 50Q33 47 26 47Z','#ff9448')
      + dot(43,43,6,ink) + dot(41.5,41,1.8)
      + oval(56,55,8,5,'#ff9b76')
      + path('M48 78C56 60 74 77 86 68Q94 62 92 76C88 97 56 97 48 87','#ffcb45',ink,3.5)
      + line('M55 79Q60 74 67 76','#fff29c',4.5)
      + line('M31 34Q35 26 45 26',cream,5.5),

    soap:
      '<g transform="rotate(-12 60 72)">'
      + path('M12 62Q12 51 25 47L66 36Q76 34 84 40L104 55Q110 60 110 68V80Q110 94 96 97L56 106Q44 109 33 101L18 90Q12 86 12 77Z','#f690af')
      + paint('M49 88L108 66V80Q108 92 96 95L56 104Q51 105 49 104Z','#eb729a')
      + path('M19 72Q3 54 25 47L66 36Q76 34 84 40L104 55Q119 69 95 75L54 85Q44 87 36 82Z','#ffbed0',ink,3.4)
      + line('M22 62Q20 56 31 54L42 51',white,4.5)
      + path('M55 56C42 44 29 63 57 71C86 62 68 45 55 56Z','#ff91aa','#e57594',3)
      + '</g>'
      + path('M13 67C2 61 7 48 17 47C14 35 30 28 36 39C46 37 50 56 38 58Q36 69 25 65Q21 72 13 67Z','#edfcff',ink,3.5)
      + paint('M10 59Q18 63 22 57Q36 60 41 49Q43 55 36 57Q35 67 24 63Q16 72 10 59Z','#a8eaff')
      + bubble(49,23,11) + bubble(85,32,14) + bubble(105,12,6),

    towel:
      path('M21 27Q21 17 31 17H97Q108 17 108 30V75Q108 84 98 84H22Z','#ffb73e')
      + path('M97 17Q86 17 86 30V98Q86 106 78 106H19Q11 106 11 98V30Q11 17 24 17Z','#ffdf70')
      + paint('M75 104H19Q13 104 13 98H70Q76 98 76 91V30Q76 23 81 19H90Q84 23 84 30V98Q84 104 75 104Z','#f7bc53')
      + line('M14 82H83M14 92H83',cream,5)
      + line('M20 39V32Q20 25 28 25H36','#fff7c4',5)
      + [0,60,120,180,240,300].map(angle => `<g transform="rotate(${angle} 48 51)">` + oval(48,40,7.7,9,white) + '</g>').join('')
      + dot(48,51,7.5,'#ff9463') + glint(23,65,8,cream)
      + line('M94 30V70','#ffdb71',3),

    bear:
      oval(29,24,16,16,'#e8a76a',ink) + oval(91,24,16,16,'#e8a76a',ink)
      + dot(29,24,8,'#bd7149') + dot(91,24,8,'#bd7149')
      + path('M39 62Q18 60 13 77Q11 93 31 88L34 101Q60 114 86 101L89 88Q109 93 107 77Q102 60 81 62Z','#df965f')
      + oval(60,89,17,15,'#ffe3b8')
      + oval(32,96,15,16,'#eab17c',ink) + oval(88,96,15,16,'#eab17c',ink)
      + oval(32,98,8,8,'#ffdfb7') + oval(88,98,8,8,'#ffdfb7')
      + path('M60 12C88 12 103 35 99 53C95 71 76 74 60 74C44 74 25 71 21 53C17 35 32 12 60 12Z','#edb37d')
      + paint('M24 54Q57 78 97 48Q96 72 60 72Q30 72 24 54Z','#db935b')
      + oval(60,53,17,13,'#fff0cc')
      + dot(42,42,4.7,ink) + dot(78,42,4.7,ink) + dot(41,40.5,1.4) + dot(77,40.5,1.4)
      + oval(34,52,6,4,'#fb9082') + oval(86,52,6,4,'#fb9082')
      + oval(60,49,6,4.5,ink)
      + line('M60 51V55Q56 60 52 56M60 55Q64 60 68 56',ink,2.8)
      + path('M60 76Q38 61 43 80Q40 93 60 82Q80 93 77 80Q82 61 60 76Z','#ff8474',ink,3.5)
      + oval(60,79,5,5,'#ffb676',ink,2.5)
      + line('M42 24Q46 21 51 21','#ffdda6',4.5),

    book:
      path('M8 28Q8 23 15 23H105Q112 23 112 28V91Q112 97 105 97H71Q60 106 49 97H15Q8 97 8 91Z','#66cabc')
      + path('M16 22Q16 18 21 18Q48 15 60 26Q72 15 99 18Q104 18 104 22V83Q104 88 99 88Q75 86 60 94Q45 86 21 88Q16 88 16 83Z','#fff4cc')
      + paint('M49 22Q55 24 60 29L60 92L49 87Z','#f5d49e')
      + paint('M70 22Q65 24 60 29L60 92L70 87Z','#ffdda5')
      + line('M60 26V93',ink,3.5)
      + path('M22 68L22 32Q22 28 26 28Q44 27 52 34V72Q40 67 22 68Z','#99e1f4','none')
      + paint('M22 58Q36 45 52 62V72Q40 67 22 68Z','#8dc873')
      + dot(32,39,6,'#ffe469')
      + path('M29 52L38 44L47 52V62H29Z','#fff7e5','#936245',2.5)
      + line('M27 52L38 42L49 52','#e76555',4.5)
      + line('M37 58V61','#ab6247',4)
      + line('M25 77Q37 76 48 79M73 38Q82 34 95 35M73 48Q83 44 91 45','#bb8f66',3.5)
      + star(84,67,21,'#ffcd5d','#bd7045',2.4),

    moon:
      path('M51 10C-8 25 2 100 58 100Q97 100 107 61Q108 53 101 57C73 73 44 48 56 16Q59 8 51 10Z','#ffe376')
      + paint('M15 45Q21 84 56 86Q87 89 103 60Q97 96 59 98Q11 96 15 45Z','#ffba58')
      + line('M23 42Q27 28 40 23','#fffacf',6)
      + line('M29 57Q34 63 39 57M60 66Q65 72 70 66',ink,3.7)
      + line('M43 67Q46 72 51 69',ink,3.2)
      + oval(29,66,6,4,'#ff9c81') + oval(68,76,6,4,'#ff9c81')
      + star(84,31,34,'#ffb5ad',ink,2.3)
      + glint(106,12,8,'#e49743')
      + path('M37 94H80Q89 94 92 103Q95 112 85 112H32Q22 112 25 103Q28 94 37 94Z','#a39bef')
      + line('M36 101H46','#ede8ff',3.5) + dot(72,103,4,'#fff5b8'),
  };
  window.itemArt = key => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round">${Object.prototype.hasOwnProperty.call(props, key) ? props[key] : ''}</svg>`;
})();
