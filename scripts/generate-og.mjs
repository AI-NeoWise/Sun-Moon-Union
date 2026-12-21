import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const serif = "'SimSun', 'NSimSun', 'Songti SC', 'Noto Serif SC', serif";
const sans = "'Microsoft YaHei', 'PingFang SC', 'Noto Sans SC', sans-serif";
const mono = "'IBM Plex Mono', 'Consolas', monospace";

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop stop-color="#f8f6f1"/>
      <stop offset="1" stop-color="#efece4"/>
    </linearGradient>
    <radialGradient id="glowSun" cx="0.5" cy="0.5" r="0.5">
      <stop stop-color="#f6b24a" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#f6b24a" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowMoon" cx="0.5" cy="0.5" r="0.5">
      <stop stop-color="#4256c9" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#4256c9" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sunGrad" x1="800" y1="210" x2="990" y2="420" gradientUnits="userSpaceOnUse">
      <stop stop-color="#ffd88a"/>
      <stop offset="0.55" stop-color="#f2a83c"/>
      <stop offset="1" stop-color="#e08a22"/>
    </linearGradient>
    <linearGradient id="moonGrad" x1="880" y1="200" x2="1070" y2="430" gradientUnits="userSpaceOnUse">
      <stop stop-color="#7d8cf6"/>
      <stop offset="1" stop-color="#2f40b0"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="72" y1="300" x2="640" y2="390" gradientUnits="userSpaceOnUse">
      <stop stop-color="#4256c9"/>
      <stop offset="0.6" stop-color="#6a5fd0"/>
      <stop offset="1" stop-color="#e3952b"/>
    </linearGradient>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="#131725" opacity="0.22"/>
    </pattern>
    <radialGradient id="dotsFade" cx="0.72" cy="0.45" r="0.75">
      <stop stop-color="#f6f4ef" stop-opacity="0"/>
      <stop offset="0.7" stop-color="#f6f4ef" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#f6f4ef" stop-opacity="1"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#dots)"/>
  <rect width="1200" height="630" fill="url(#dotsFade)"/>
  <circle cx="1110" cy="60" r="330" fill="url(#glowSun)"/>
  <circle cx="40" cy="610" r="360" fill="url(#glowMoon)"/>

  <!-- Brand -->
  <g>
    <circle cx="90" cy="84" r="19" fill="url(#sunGrad)"/>
    <circle cx="109" cy="84" r="19" fill="url(#moonGrad)"/>
    <path d="M109 65a19 19 0 0 1 0 38" fill="none" stroke="#ffffff" stroke-opacity="0.3" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="121" cy="65" r="2.2" fill="#f6b24a"/>
    <text x="146" y="86" font-family="${serif}" font-size="30" font-weight="700" letter-spacing="2" fill="#131725">日月联盟</text>
    <text x="147" y="107" font-family="${mono}" font-size="11.5" letter-spacing="3.2" fill="#596075">SUN-MOON UNION</text>
  </g>
  <text x="1128" y="88" text-anchor="end" font-family="${mono}" font-size="12" letter-spacing="2.4" fill="#596075">TECH EXCHANGE · BUSINESS · TRAFFIC</text>

  <!-- Headline -->
  <text x="72" y="272" font-family="${serif}" font-size="108" font-weight="700" letter-spacing="2" fill="#131725">各自发光，</text>
  <text x="72" y="392" font-family="${serif}" font-size="108" font-weight="700" letter-spacing="2" fill="url(#titleGrad)">彼此照亮。</text>

  <!-- Subtitle -->
  <text x="74" y="462" font-family="${sans}" font-size="25" fill="#303649">一个主张「产品与知识产权独立、流量共享」的</text>
  <text x="74" y="502" font-family="${sans}" font-size="25" fill="#303649">技术交流与商业合作社区。</text>

  <!-- Pills -->
  <g font-family="${sans}" font-size="16" font-weight="600" fill="#303649">
    <rect x="74" y="540" width="112" height="40" rx="20" fill="#ffffff" fill-opacity="0.72" stroke="#131725" stroke-opacity="0.12"/>
    <circle cx="98" cy="560" r="4" fill="#e3952b"/>
    <text x="112" y="565">技术交流</text>

    <rect x="200" y="540" width="112" height="40" rx="20" fill="#ffffff" fill-opacity="0.72" stroke="#131725" stroke-opacity="0.12"/>
    <circle cx="224" cy="560" r="4" fill="#4256c9"/>
    <text x="238" y="565">商业合作</text>

    <rect x="326" y="540" width="112" height="40" rx="20" fill="#ffffff" fill-opacity="0.72" stroke="#131725" stroke-opacity="0.12"/>
    <circle cx="350" cy="560" r="4" fill="#e3952b"/>
    <text x="364" y="565">流量共享</text>
  </g>

  <!-- Orbit visual -->
  <g>
    <circle cx="932" cy="312" r="208" fill="none" stroke="#4256c9" stroke-opacity="0.28" stroke-width="1.6" stroke-dasharray="4 10"/>
    <circle cx="932" cy="312" r="164" fill="none" stroke="#4256c9" stroke-opacity="0.16" stroke-width="1.4"/>
    <circle cx="932" cy="312" r="120" fill="#ffffff" fill-opacity="0.35"/>
    <circle cx="896" cy="312" r="118" fill="url(#sunGrad)"/>
    <circle cx="974" cy="312" r="118" fill="url(#moonGrad)" fill-opacity="0.93"/>
    <path d="M974 194a118 118 0 0 1 0 236" fill="none" stroke="#ffffff" stroke-opacity="0.3" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="1064" cy="152" r="8" fill="#f6b24a"/>
    <circle cx="1064" cy="152" r="15" fill="none" stroke="#f6b24a" stroke-opacity="0.35" stroke-width="2"/>
    <circle cx="786" cy="438" r="6" fill="#ffffff"/>
    <circle cx="786" cy="438" r="12" fill="none" stroke="#ffffff" stroke-opacity="0.6" stroke-width="1.6"/>
    <circle cx="1012" cy="462" r="4.5" fill="#96a2ff"/>
    <circle cx="836" cy="182" r="4" fill="#f6b24a" fill-opacity="0.9"/>
  </g>

  <!-- Footer -->
  <text x="74" y="612" font-family="${mono}" font-size="12.5" letter-spacing="2.2" fill="#868ca0">HELLO@SUNMOONUNION.ORG</text>
  <text x="1128" y="612" text-anchor="end" font-family="${mono}" font-size="14" letter-spacing="1.6" fill="#4256c9">sunmoonunion.org</text>
</svg>
`;

await sharp(Buffer.from(svg)).png().toFile(join(root, "public", "og.png"));
console.log("Generated public/og.png");
