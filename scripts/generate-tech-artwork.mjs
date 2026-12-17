import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = path.join(root, 'public', 'images', 'tech');

const colors = {
  cobalt: '#2454d6',
  blue: '#5c8dff',
  sky: '#a9c9ee',
  violet: '#8b72e8',
  orange: '#f07b4f',
  lime: '#dced7a',
  ink: '#081326',
  panel: '#101f38',
  line: '#7fa7ff',
};

const defs = (id) => `
  <defs>
    <radialGradient id="${id}-aura" cx="50%" cy="46%" r="58%">
      <stop offset="0" stop-color="${colors.cobalt}" stop-opacity=".34"/>
      <stop offset=".48" stop-color="${colors.violet}" stop-opacity=".14"/>
      <stop offset="1" stop-color="${colors.ink}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${id}-shadow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#020713" stop-opacity=".72"/>
      <stop offset=".55" stop-color="#020713" stop-opacity=".38"/>
      <stop offset="1" stop-color="#020713" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${id}-cobalt" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#9dbdff"/>
      <stop offset=".38" stop-color="${colors.cobalt}"/>
      <stop offset="1" stop-color="#132b70"/>
    </linearGradient>
    <linearGradient id="${id}-violet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ded4ff"/>
      <stop offset=".42" stop-color="${colors.violet}"/>
      <stop offset="1" stop-color="#39216f"/>
    </linearGradient>
    <linearGradient id="${id}-orange" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffd0ad"/>
      <stop offset=".45" stop-color="${colors.orange}"/>
      <stop offset="1" stop-color="#8f3524"/>
    </linearGradient>
    <linearGradient id="${id}-lime" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f6ffd0"/>
      <stop offset=".48" stop-color="${colors.lime}"/>
      <stop offset="1" stop-color="#75851f"/>
    </linearGradient>
    <linearGradient id="${id}-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#233b61" stop-opacity=".92"/>
      <stop offset=".52" stop-color="#12233f" stop-opacity=".9"/>
      <stop offset="1" stop-color="#0a162a" stop-opacity=".96"/>
    </linearGradient>
    <linearGradient id="${id}-edge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#d8e8ff" stop-opacity=".8"/>
      <stop offset=".5" stop-color="${colors.blue}" stop-opacity=".3"/>
      <stop offset="1" stop-color="${colors.violet}" stop-opacity=".7"/>
    </linearGradient>
    <pattern id="${id}-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#7fa7ff" stroke-opacity=".1" stroke-width=".8"/>
      <circle cx="1" cy="1" r="1" fill="#a9c9ee" fill-opacity=".18"/>
    </pattern>
    <symbol id="${id}-cube" viewBox="0 0 120 132">
      <path d="M60 5 112 37 60 69 8 37 60 5Z" fill="var(--cube-top, url(#${id}-cobalt))"/>
      <path d="M8 37 60 69V127L8 95V37Z" fill="var(--cube-side, #1b3f9f)"/>
      <path d="M60 69 112 37V95L60 127V69Z" fill="var(--cube-dark, #10275f)"/>
      <path d="M60 5 112 37 60 69 8 37 60 5Z" fill="#fff" fill-opacity=".08"/>
      <path d="M18 42 59 69V116M61 70 102 43V93" fill="none" stroke="#dbeafe" stroke-opacity=".24" stroke-width="1.4"/>
      <path d="M60 5 112 37 60 69 8 37 60 5Z" fill="none" stroke="url(#${id}-edge)" stroke-width="1.4"/>
    </symbol>
  </defs>`;

const label = (id, x, y, text, color = colors.sky, size = 10) => `
  <text x="${x}" y="${y}" fill="${color}" font-family="Manrope, Arial, sans-serif" font-size="${size}" font-weight="800" letter-spacing="1.6">${text}</text>`;

const node = (id, x, y, color = colors.blue, r = 4) => `
  <g>
    <circle cx="${x}" cy="${y}" r="${r * 3.2}" fill="${color}" opacity=".07"/>
    <circle cx="${x}" cy="${y}" r="${r * 2}" fill="${color}" opacity=".14"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>
    <circle cx="${x}" cy="${y}" r="${r + 3}" fill="none" stroke="${color}" stroke-opacity=".38"/>
  </g>`;

const panel = (id, x, y, width, height, title, accent = colors.blue) => `
  <g>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="12" fill="url(#${id}-glass)" stroke="url(#${id}-edge)" stroke-width="1.2"/>
    <path d="M${x + 14} ${y + 34}H${x + width - 14}" stroke="#a9c9ee" stroke-opacity=".16"/>
    <circle cx="${x + 17}" cy="${y + 17}" r="3" fill="${accent}"/>
    <circle cx="${x + 27}" cy="${y + 17}" r="3" fill="${colors.sky}" opacity=".42"/>
    <circle cx="${x + 37}" cy="${y + 17}" r="3" fill="${colors.sky}" opacity=".2"/>
    ${label(id, x + 52, y + 21, title, '#dbeafe', 8)}
  </g>`;

const common = (id, content) => `
<svg xmlns="http://www.w3.org/2000/svg" width="720" height="600" viewBox="0 0 720 600" fill="none" role="img" aria-label="Illustrative Overdott technology ecosystem" focusable="false">
  ${defs(id)}
  <ellipse cx="360" cy="292" rx="344" ry="286" fill="url(#${id}-aura)"/>
  <rect x="36" y="24" width="648" height="548" rx="28" fill="url(#${id}-grid)" opacity=".58"/>
  <g opacity=".62">
    <ellipse cx="360" cy="296" rx="294" ry="204" stroke="url(#${id}-edge)" stroke-width="1"/>
    <ellipse cx="360" cy="296" rx="236" ry="158" stroke="#7fa7ff" stroke-opacity=".2" stroke-dasharray="3 9"/>
    <path d="M82 214C154 68 496 48 634 190M104 398C202 526 514 532 628 382" stroke="#8b72e8" stroke-opacity=".24"/>
  </g>
  ${content}
</svg>`;

const hero = (id) => common(id, `
  <g>
    <path d="M208 151C270 170 302 205 326 238M518 143C452 167 420 204 397 237M210 423C270 398 303 367 329 337M516 423C451 401 420 367 396 338" stroke="url(#${id}-edge)" stroke-width="1.6"/>
  </g>
  ${node(id, 263, 183, colors.orange)}
  ${node(id, 463, 181, colors.lime)}
  ${node(id, 267, 393, colors.violet)}
  ${node(id, 461, 393, colors.blue)}
  <ellipse cx="360" cy="474" rx="154" ry="27" fill="url(#${id}-shadow)"/>
  <g>
    <path d="M274 352 360 307 446 352 360 398 274 352Z" fill="#122b5e" stroke="url(#${id}-edge)"/>
    <path d="M274 352V378L360 424V398L274 352Z" fill="#0d2150"/>
    <path d="M446 352V378L360 424V398L446 352Z" fill="#091a3d"/>
    <use href="#${id}-cube" x="285" y="178" width="150" height="165" style="--cube-top:#a9c9ee;--cube-side:#2454d6;--cube-dark:#173da8"/>
    <path d="M310 241H410M310 284H410" stroke="#dbeafe" stroke-opacity=".34" stroke-width="2" stroke-linecap="round"/>
    <circle cx="360" cy="215" r="7" fill="${colors.lime}"/>
  </g>
  ${panel(id, 58, 92, 176, 104, 'SOFTWARE', colors.blue)}
  <path d="M80 164H128M147 164H198M80 177H171" stroke="#7fa7ff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
  <path d="m178 151-10 13 10 13" fill="none" stroke="${colors.lime}" stroke-width="2"/>
  ${panel(id, 486, 86, 176, 104, 'SECURITY', colors.orange)}
  <path d="M576 137 596 145V161C596 174 588 183 576 190 564 183 556 174 556 161V145L576 137Z" fill="${colors.cobalt}" fill-opacity=".42" stroke="${colors.sky}"/>
  <path d="m567 159 7 7 12-14" fill="none" stroke="${colors.lime}" stroke-width="2.5" stroke-linecap="round"/>
  ${panel(id, 48, 374, 188, 112, 'AUTOMATION', colors.lime)}
  <g stroke="${colors.lime}" stroke-width="1.8"><path d="M78 438H108L126 418H153L174 438H211"/><path d="M78 454H119L141 433H181"/></g>
  ${node(id, 78, 438, colors.lime, 3)}${node(id, 126, 418, colors.blue, 3)}${node(id, 211, 438, colors.orange, 3)}
  ${panel(id, 488, 370, 182, 112, 'IT SERVICES', colors.violet)}
  <g fill="#162b50" stroke="#7fa7ff" stroke-opacity=".48"><rect x="514" y="420" width="130" height="15" rx="4"/><rect x="514" y="442" width="130" height="15" rx="4"/><rect x="514" y="464" width="130" height="10" rx="4"/></g>
  <circle cx="527" cy="427" r="2.5" fill="${colors.lime}"/><circle cx="527" cy="449" r="2.5" fill="${colors.blue}"/>
  ${label(id, 60, 548, 'CONNECTED BY DESIGN', colors.sky, 8)}
  ${label(id, 548, 548, 'OVERDOTT', '#dbeafe', 8)}
`);

const software = (id) => common(id, `
  ${node(id, 144, 154, colors.orange)}${node(id, 579, 161, colors.lime)}${node(id, 132, 434, colors.violet)}${node(id, 589, 425, colors.blue)}
  <path d="M144 154C198 154 214 192 238 213M579 161C529 164 507 190 486 214M132 434C188 425 207 397 231 372M589 425C537 421 513 393 491 370" stroke="url(#${id}-edge)" stroke-width="1.5"/>
  <ellipse cx="360" cy="472" rx="192" ry="25" fill="url(#${id}-shadow)"/>
  <g>
    <rect x="164" y="126" width="392" height="292" rx="16" fill="url(#${id}-glass)" stroke="url(#${id}-edge)" stroke-width="1.4"/>
    <path d="M164 170H556" stroke="#a9c9ee" stroke-opacity=".18"/>
    <circle cx="185" cy="148" r="4" fill="${colors.orange}"/><circle cx="199" cy="148" r="4" fill="${colors.lime}"/><circle cx="213" cy="148" r="4" fill="${colors.blue}"/>
    ${label(id, 238, 152, 'APPLICATION WORKSPACE', colors.sky, 8)}
    <rect x="182" y="190" width="92" height="207" rx="8" fill="#0a1629" stroke="#7fa7ff" stroke-opacity=".16"/>
    <rect x="198" y="210" width="58" height="7" rx="3.5" fill="${colors.blue}"/>
    <rect x="198" y="232" width="46" height="5" rx="2.5" fill="#7fa7ff" opacity=".3"/>
    <rect x="198" y="250" width="54" height="5" rx="2.5" fill="#7fa7ff" opacity=".2"/>
    <rect x="198" y="268" width="40" height="5" rx="2.5" fill="#7fa7ff" opacity=".2"/>
    <rect x="294" y="190" width="244" height="42" rx="8" fill="#18315c" stroke="#7fa7ff" stroke-opacity=".18"/>
    <rect x="310" y="204" width="92" height="8" rx="4" fill="#dbeafe" opacity=".78"/>
    <rect x="310" y="218" width="148" height="4" rx="2" fill="#7fa7ff" opacity=".28"/>
    <g fill="#102342" stroke="#7fa7ff" stroke-opacity=".2"><rect x="294" y="248" width="114" height="70" rx="8"/><rect x="424" y="248" width="114" height="70" rx="8"/><rect x="294" y="334" width="244" height="63" rx="8"/></g>
    <path d="M312 299 336 281 359 289 384 267M444 302 467 280 491 291 519 269" stroke="${colors.lime}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="310" y="351" width="74" height="7" rx="3.5" fill="${colors.blue}"/>
    <rect x="310" y="369" width="174" height="5" rx="2.5" fill="#7fa7ff" opacity=".25"/>
  </g>
  <g>${panel(id, 60, 82, 126, 70, 'EXPERIENCE', colors.blue)}${panel(id, 536, 82, 126, 70, 'INTEGRATE', colors.lime)}</g>
  ${label(id, 60, 548, 'MODULAR SOFTWARE · WEB · INTEGRATIONS', colors.sky, 8)}
`);

const automation = (id) => common(id, `
  <g stroke="url(#${id}-edge)" stroke-width="1.8">
    <path d="M360 278 194 170M360 278 526 170M360 278 190 414M360 278 530 414M360 278 360 98M360 278 360 472"/>
    <path d="M194 170 360 98 526 170M190 414 360 472 530 414" stroke-opacity=".42"/>
  </g>
  ${node(id, 360, 98, colors.orange)}${node(id, 194, 170, colors.blue)}${node(id, 526, 170, colors.lime)}${node(id, 190, 414, colors.violet)}${node(id, 530, 414, colors.orange)}${node(id, 360, 472, colors.blue)}
  <circle cx="360" cy="278" r="116" fill="#0b1931" fill-opacity=".78" stroke="url(#${id}-edge)" stroke-width="1.4"/>
  <circle cx="360" cy="278" r="92" fill="none" stroke="#7fa7ff" stroke-opacity=".18" stroke-dasharray="4 8"/>
  <circle cx="360" cy="278" r="55" fill="url(#${id}-cobalt)" fill-opacity=".32" stroke="${colors.blue}" stroke-opacity=".54"/>
  <path d="M334 278H386M360 252V304" stroke="#dbeafe" stroke-opacity=".72" stroke-width="2" stroke-linecap="round"/>
  <circle cx="360" cy="278" r="8" fill="${colors.lime}"/>
  ${label(id, 325, 326, 'WORKFLOW', '#dbeafe', 9)}
  ${panel(id, 92, 102, 142, 76, 'CAPTURE', colors.blue)}
  ${panel(id, 486, 102, 142, 76, 'ROUTE', colors.lime)}
  ${panel(id, 86, 424, 150, 76, 'APPROVE', colors.violet)}
  ${panel(id, 484, 424, 150, 76, 'REPORT', colors.orange)}
  ${label(id, 60, 548, 'CONNECTED PROCESS · CLEAR HAND-OFFS', colors.sky, 8)}
`);

const cybersecurity = (id) => common(id, `
  <g stroke="url(#${id}-edge)" fill="none">
    <path d="M210 166 306 219M510 166 414 219M202 420 306 350M518 420 414 350" stroke-width="1.5"/>
    <circle cx="360" cy="284" r="196" stroke-opacity=".24"/>
    <circle cx="360" cy="284" r="156" stroke-opacity=".18" stroke-dasharray="4 9"/>
  </g>
  ${node(id, 202, 160, colors.orange)}${node(id, 518, 160, colors.lime)}${node(id, 196, 426, colors.blue)}${node(id, 524, 426, colors.violet)}
  <ellipse cx="360" cy="478" rx="130" ry="22" fill="url(#${id}-shadow)"/>
  <g>
    <path d="M360 104 470 151V259C470 338 425 398 360 438 295 398 250 338 250 259V151L360 104Z" fill="url(#${id}-cobalt)" fill-opacity=".48" stroke="url(#${id}-edge)" stroke-width="1.8"/>
    <path d="M360 128 444 166V260C444 324 408 375 360 409 312 375 276 324 276 260V166L360 128Z" fill="#0a1730" fill-opacity=".66" stroke="#7fa7ff" stroke-opacity=".28"/>
    <path d="m316 271 31 31 59-67" fill="none" stroke="${colors.lime}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${panel(id, 62, 106, 158, 88, 'IDENTITY', colors.blue)}
  <circle cx="105" cy="163" r="13" fill="none" stroke="${colors.sky}"/><path d="M84 184c3-15 13-22 21-22s18 7 21 22" fill="none" stroke="${colors.sky}"/>
  ${panel(id, 500, 106, 158, 88, 'ENDPOINTS', colors.lime)}
  <rect x="548" y="149" width="54" height="31" rx="4" fill="none" stroke="${colors.sky}"/><path d="M575 180v12M558 192h34" stroke="${colors.sky}"/>
  ${panel(id, 66, 410, 158, 88, 'DATA', colors.violet)}
  <ellipse cx="145" cy="452" rx="20" ry="7" fill="none" stroke="${colors.sky}"/><path d="M125 452v18c0 10 40 10 40 0v-18M125 470v18c0 10 40 10 40 0v-18" fill="none" stroke="${colors.sky}"/>
  ${panel(id, 496, 410, 162, 88, 'VISIBILITY', colors.orange)}
  <path d="M545 472v-18M563 472v-29M581 472v-39M599 472v-23" stroke="${colors.lime}" stroke-width="5" stroke-linecap="round"/>
  ${label(id, 60, 548, 'LAYERED PROTECTION · PRACTICAL CONTROLS', colors.sky, 8)}
`);

const itsm = (id) => common(id, `
  ${node(id, 154, 166, colors.blue)}${node(id, 566, 166, colors.lime)}${node(id, 150, 422, colors.orange)}${node(id, 570, 422, colors.violet)}
  <path d="M154 166C206 166 222 192 244 216M566 166C514 166 498 192 476 216M150 422C204 416 220 391 244 366M570 422C516 416 500 391 476 366" stroke="url(#${id}-edge)" stroke-width="1.5"/>
  <ellipse cx="360" cy="478" rx="190" ry="24" fill="url(#${id}-shadow)"/>
  <g>
    <rect x="176" y="126" width="368" height="292" rx="16" fill="url(#${id}-glass)" stroke="url(#${id}-edge)" stroke-width="1.4"/>
    <path d="M176 172H544" stroke="#a9c9ee" stroke-opacity=".18"/>
    ${label(id, 198, 153, 'SERVICE WORKSPACE', colors.sky, 8)}
    <rect x="194" y="192" width="104" height="206" rx="8" fill="#0a1629" stroke="#7fa7ff" stroke-opacity=".16"/>
    <rect x="210" y="212" width="70" height="7" rx="3.5" fill="${colors.blue}"/>
    <rect x="210" y="238" width="54" height="5" rx="2.5" fill="#7fa7ff" opacity=".26"/>
    <rect x="210" y="258" width="64" height="5" rx="2.5" fill="#7fa7ff" opacity=".2"/>
    <rect x="210" y="278" width="48" height="5" rx="2.5" fill="#7fa7ff" opacity=".2"/>
    <g fill="#122847" stroke="#7fa7ff" stroke-opacity=".18"><rect x="316" y="192" width="210" height="52" rx="8"/><rect x="316" y="258" width="210" height="52" rx="8"/><rect x="316" y="324" width="210" height="74" rx="8"/></g>
    <circle cx="336" cy="210" r="5" fill="${colors.lime}"/><circle cx="336" cy="276" r="5" fill="${colors.blue}"/><circle cx="336" cy="344" r="5" fill="${colors.orange}"/>
    <rect x="352" y="205" width="98" height="7" rx="3.5" fill="#dbeafe" opacity=".7"/>
    <rect x="352" y="220" width="146" height="4" rx="2" fill="#7fa7ff" opacity=".24"/>
    <rect x="352" y="271" width="82" height="7" rx="3.5" fill="#dbeafe" opacity=".58"/>
    <rect x="352" y="286" width="132" height="4" rx="2" fill="#7fa7ff" opacity=".2"/>
    <rect x="334" y="345" width="82" height="7" rx="3.5" fill="${colors.lime}" opacity=".8"/>
    <rect x="334" y="363" width="170" height="5" rx="2.5" fill="#7fa7ff" opacity=".22"/>
  </g>
  ${panel(id, 60, 104, 140, 76, 'REQUEST', colors.blue)}
  ${panel(id, 520, 104, 140, 76, 'TRIAGE', colors.lime)}
  ${panel(id, 56, 424, 148, 76, 'RESOLVE', colors.orange)}
  ${panel(id, 516, 424, 148, 76, 'REVIEW', colors.violet)}
  ${label(id, 60, 548, 'SERVICE LIFECYCLE · CLEAR OWNERSHIP', colors.sky, 8)}
`);

const web = (id) => common(id, `
  ${node(id, 132, 178, colors.orange)}${node(id, 588, 178, colors.lime)}${node(id, 128, 420, colors.violet)}${node(id, 592, 420, colors.blue)}
  <path d="M132 178C190 178 206 204 230 226M588 178C530 178 514 204 490 226M128 420C186 414 206 390 230 368M592 420C534 414 514 390 490 368" stroke="url(#${id}-edge)" stroke-width="1.5"/>
  <ellipse cx="360" cy="486" rx="204" ry="24" fill="url(#${id}-shadow)"/>
  <g>
    <rect x="138" y="104" width="444" height="326" rx="16" fill="url(#${id}-glass)" stroke="url(#${id}-edge)" stroke-width="1.4"/>
    <path d="M138 154H582" stroke="#a9c9ee" stroke-opacity=".18"/>
    <circle cx="160" cy="129" r="4" fill="${colors.orange}"/><circle cx="175" cy="129" r="4" fill="${colors.lime}"/><circle cx="190" cy="129" r="4" fill="${colors.blue}"/>
    <rect x="222" y="119" width="264" height="20" rx="10" fill="#09162a" stroke="#7fa7ff" stroke-opacity=".14"/>
    <rect x="160" y="176" width="402" height="126" rx="10" fill="#132b56" stroke="#7fa7ff" stroke-opacity=".16"/>
    <circle cx="474" cy="238" r="54" fill="url(#${id}-violet)" opacity=".72"/>
    <circle cx="474" cy="238" r="34" fill="url(#${id}-cobalt)" opacity=".86"/>
    <rect x="184" y="198" width="172" height="13" rx="6.5" fill="#e8f1ff" opacity=".9"/>
    <rect x="184" y="224" width="212" height="7" rx="3.5" fill="#a9c9ee" opacity=".48"/>
    <rect x="184" y="242" width="182" height="7" rx="3.5" fill="#a9c9ee" opacity=".3"/>
    <rect x="184" y="268" width="84" height="20" rx="5" fill="${colors.lime}"/>
    <g fill="#0d1d37" stroke="#7fa7ff" stroke-opacity=".16"><rect x="160" y="320" width="124" height="88" rx="8"/><rect x="298" y="320" width="124" height="88" rx="8"/><rect x="436" y="320" width="126" height="88" rx="8"/></g>
    <rect x="176" y="338" width="52" height="7" rx="3.5" fill="${colors.blue}"/><rect x="176" y="358" width="82" height="5" rx="2.5" fill="#7fa7ff" opacity=".28"/>
    <rect x="314" y="338" width="58" height="7" rx="3.5" fill="${colors.orange}"/><rect x="314" y="358" width="86" height="5" rx="2.5" fill="#7fa7ff" opacity=".28"/>
    <rect x="452" y="338" width="64" height="7" rx="3.5" fill="${colors.lime}"/><rect x="452" y="358" width="82" height="5" rx="2.5" fill="#7fa7ff" opacity=".28"/>
  </g>
  ${panel(id, 54, 104, 136, 76, 'RESPONSIVE', colors.blue)}
  ${panel(id, 530, 104, 136, 76, 'ACCESSIBLE', colors.lime)}
  ${panel(id, 50, 424, 144, 76, 'MAINTAINABLE', colors.violet)}
  ${panel(id, 526, 424, 144, 76, 'CONNECTED', colors.orange)}
  ${label(id, 60, 548, 'DIGITAL EXPERIENCE · DESIGNED AROUND BUSINESS', colors.sky, 8)}
`);

const erp = (id) => common(id, `
  <g stroke="url(#${id}-edge)" stroke-width="1.6">
    <path d="M216 174 303 239M504 174 417 239M216 414 303 337M504 414 417 337"/>
    <path d="M216 174C272 114 448 114 504 174M216 414C272 474 448 474 504 414" stroke-opacity=".44"/>
  </g>
  ${node(id, 216, 174, colors.blue)}${node(id, 504, 174, colors.lime)}${node(id, 216, 414, colors.orange)}${node(id, 504, 414, colors.violet)}
  <ellipse cx="360" cy="476" rx="142" ry="24" fill="url(#${id}-shadow)"/>
  <g>
    <path d="M274 356 360 309 446 356 360 404 274 356Z" fill="#142c5e" stroke="url(#${id}-edge)"/>
    <path d="M274 356V382L360 430V404L274 356Z" fill="#0d2150"/>
    <path d="M446 356V382L360 430V404L446 356Z" fill="#091a3d"/>
    <use href="#${id}-cube" x="286" y="184" width="148" height="163" style="--cube-top:#a9c9ee;--cube-side:#2454d6;--cube-dark:#173da8"/>
    <path d="M314 244H406M314 284H406" stroke="#dbeafe" stroke-opacity=".36" stroke-width="2" stroke-linecap="round"/>
  </g>
  ${panel(id, 82, 116, 174, 96, 'FINANCE', colors.blue)}
  <path d="M104 181h40l10-18 13 31 16-23 17 10h28" fill="none" stroke="${colors.lime}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  ${panel(id, 464, 116, 174, 96, 'PEOPLE', colors.violet)}
  <circle cx="535" cy="165" r="11" fill="none" stroke="${colors.sky}"/><circle cx="571" cy="165" r="11" fill="none" stroke="${colors.sky}"/><path d="M514 190c2-15 11-21 21-21s19 6 21 21M550 190c2-15 11-21 21-21s19 6 21 21" fill="none" stroke="${colors.sky}"/>
  ${panel(id, 78, 374, 180, 100, 'PROJECTS', colors.orange)}
  <g fill="none" stroke="${colors.sky}"><rect x="104" y="425" width="12" height="12" rx="2"/><rect x="139" y="425" width="12" height="12" rx="2"/><rect x="174" y="425" width="12" height="12" rx="2"/><rect x="209" y="425" width="12" height="12" rx="2"/></g>
  <path d="M116 425v-9h23v9M151 425v-9h23v9M186 425v-9h23" stroke="${colors.lime}"/>
  ${panel(id, 462, 374, 180, 100, 'PROCUREMENT', colors.lime)}
  <path d="M525 455h34l-6-23h-22l-6 23ZM539 432v-13h26v13M546 419v-7h12v7" fill="none" stroke="${colors.sky}" stroke-width="1.6"/>
  ${label(id, 60, 548, 'MODULAR BUSINESS SOFTWARE · CONNECTED OPERATIONS', colors.sky, 8)}
`);

const artwork = { hero, software, automation, cybersecurity, itsm, web, erp };
await mkdir(outputDir, { recursive: true });
for (const [variant, render] of Object.entries(artwork)) {
  const svg = render(`tech-${variant}-v2`)
    .split('\n')
    .map(line => line.trimEnd())
    .join('\n')
    .trim() + '\n';
  await writeFile(path.join(outputDir, `${variant}-v2.svg`), svg, 'utf8');
  process.stdout.write(`${variant}-v2.svg ${Buffer.byteLength(svg)} bytes\n`);
}
