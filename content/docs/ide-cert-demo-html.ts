/** Inlined demo HTML for Institute of Design Excellence A4 Landscape Certificate preview */
export const demoHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Certificate of Completion — Institute of Design Excellence</title>
<style>
  @page { size: A4 landscape; margin: 0; }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: #0d2554;
    --royal: #1a3a8c;
    --gold: #b8922a;
    --gold-light: #d4aa44;
    --gold-pale: #f0dfa0;
    --cream: #faf8f2;
    --parchment: #f5f0e4;
  }

  body {
    width: 1123px;
    height: 794px;
    background: #d8d4cc;
    font-family: 'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif;
  }

  .page {
    width: 1123px;
    height: 794px;
    background: var(--parchment);
    position: relative;
    overflow: hidden;
  }

  .bg-texture {
    position: absolute; inset: 0;
    background:
      radial-gradient(ellipse 900px 600px at 50% 48%, rgba(240,235,215,1) 0%, rgba(230,222,195,0.6) 60%, transparent 100%);
  }

  .watermark {
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.055;
    pointer-events: none;
  }

  .cert-tag {
    font-size: 9px;
    letter-spacing: 5px;
    text-transform: uppercase;
    color: #b8922a;
    font-family: 'Palatino Linotype', Palatino, Georgia, serif;
    margin-bottom: 2px;
  }

  .frame-svg {
    position: absolute;
    top: 0; left: 0;
    width: 1123px;
    height: 794px;
    pointer-events: none;
  }

  .content {
    position: absolute;
    top: 108px; left: 108px; right: 108px; bottom: 90px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    z-index: 20;
    padding-top: 6px;
  }

  .cert-title {
    font-size: 66px;
    font-weight: 400;
    color: var(--navy);
    letter-spacing: 20px;
    text-transform: uppercase;
    font-family: 'Palatino Linotype', Palatino, Georgia, serif;
    margin-bottom: 0px;
    text-align: center;
    line-height: 1;
  }

  .title-underline {
    width: 520px;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--gold), var(--navy), var(--gold), transparent);
    margin: 6px auto 8px;
  }

  .subtitle-italic {
    font-size: 21px;
    color: var(--royal);
    font-style: italic;
    margin-bottom: 5px;
    letter-spacing: 0.5px;
  }

  .divider-row {
    display: flex;
    align-items: center;
    width: 560px;
    margin-bottom: 7px;
  }
  .divider-line { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, var(--gold), transparent); }
  .divider-gem { font-size: 12px; color: var(--gold); padding: 0 14px; }

  .presented-text {
    font-size: 10px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #666;
    margin-bottom: 5px;
    font-family: 'Palatino Linotype', Palatino, Georgia, serif;
  }

  .recipient-name {
    font-size: 54px;
    color: var(--navy);
    font-style: italic;
    margin-bottom: 6px;
    letter-spacing: 1.5px;
    text-align: center;
    line-height: 1.1;
  }

  .achievement-label {
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 3.5px;
    text-transform: uppercase;
    color: var(--navy);
    margin-bottom: 6px;
    font-family: 'Palatino Linotype', Palatino, Georgia, serif;
  }

  .cert-desc {
    font-size: 11px;
    color: #444;
    text-align: center;
    letter-spacing: 1.8px;
    text-transform: uppercase;
    line-height: 1.8;
    max-width: 560px;
    margin-bottom: 8px;
    font-family: 'Palatino Linotype', Palatino, Georgia, serif;
  }

  .cert-footer {
    width: 820px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-top: auto;
    padding-bottom: 4px;
  }

  .footer-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 200px;
  }
  .footer-label {
    font-size: 8.5px;
    letter-spacing: 3.5px;
    text-transform: uppercase;
    color: #888;
    font-family: 'Palatino Linotype', Palatino, Georgia, serif;
    margin-bottom: 4px;
  }
  .footer-value {
    font-size: 16px;
    color: var(--navy);
    font-style: italic;
    border-top: 1px solid var(--gold);
    width: 100%;
    text-align: center;
    padding-top: 4px;
    letter-spacing: 0.5px;
  }
</style>
</head>
<body>
<div class="page">

  <div class="bg-texture"></div>

  <div class="watermark">
    <svg width="700" height="560" viewBox="0 0 700 560" xmlns="http://www.w3.org/2000/svg">
      <g fill="none" stroke="#0d2554" stroke-width="0.7">
        <ellipse cx="350" cy="280" rx="30" ry="20"/><ellipse cx="350" cy="280" rx="50" ry="35"/>
        <ellipse cx="350" cy="280" rx="70" ry="50"/><ellipse cx="350" cy="280" rx="90" ry="65"/>
        <ellipse cx="350" cy="280" rx="110" ry="80"/><ellipse cx="350" cy="280" rx="130" ry="95"/>
        <ellipse cx="350" cy="280" rx="150" ry="110"/><ellipse cx="350" cy="280" rx="170" ry="125"/>
        <ellipse cx="350" cy="280" rx="190" ry="140"/><ellipse cx="350" cy="280" rx="210" ry="155"/>
        <ellipse cx="350" cy="280" rx="230" ry="170"/><ellipse cx="350" cy="280" rx="250" ry="185"/>
        <ellipse cx="350" cy="280" rx="270" ry="200"/>
        <ellipse cx="350" cy="280" rx="130" ry="95" transform="rotate(15 350 280)"/>
        <ellipse cx="350" cy="280" rx="130" ry="95" transform="rotate(30 350 280)"/>
        <ellipse cx="350" cy="280" rx="130" ry="95" transform="rotate(45 350 280)"/>
        <ellipse cx="350" cy="280" rx="130" ry="95" transform="rotate(60 350 280)"/>
        <ellipse cx="350" cy="280" rx="130" ry="95" transform="rotate(75 350 280)"/>
        <ellipse cx="350" cy="280" rx="130" ry="95" transform="rotate(90 350 280)"/>
        <ellipse cx="350" cy="280" rx="170" ry="125" transform="rotate(20 350 280)"/>
        <ellipse cx="350" cy="280" rx="170" ry="125" transform="rotate(40 350 280)"/>
        <ellipse cx="350" cy="280" rx="170" ry="125" transform="rotate(60 350 280)"/>
        <ellipse cx="350" cy="280" rx="170" ry="125" transform="rotate(80 350 280)"/>
        <ellipse cx="350" cy="280" rx="210" ry="155" transform="rotate(25 350 280)"/>
        <ellipse cx="350" cy="280" rx="210" ry="155" transform="rotate(50 350 280)"/>
        <ellipse cx="350" cy="280" rx="210" ry="155" transform="rotate(75 350 280)"/>
        <line x1="350" y1="80" x2="350" y2="480"/>
        <line x1="150" y1="280" x2="550" y2="280"/>
        <line x1="209" y1="139" x2="491" y2="421"/>
        <line x1="491" y1="139" x2="209" y2="421"/>
        <line x1="179" y1="210" x2="521" y2="350"/>
        <line x1="521" y1="210" x2="179" y2="350"/>
        <line x1="168" y1="248" x2="532" y2="312"/>
        <line x1="532" y1="248" x2="168" y2="312"/>
      </g>
    </svg>
  </div>

  <svg class="frame-svg" viewBox="0 0 1123 794" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="goldH" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#b8922a" stop-opacity="0.3"/>
        <stop offset="20%" stop-color="#d4aa44"/>
        <stop offset="50%" stop-color="#b8922a"/>
        <stop offset="80%" stop-color="#d4aa44"/>
        <stop offset="100%" stop-color="#b8922a" stop-opacity="0.3"/>
      </linearGradient>
      <linearGradient id="goldV" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#b8922a" stop-opacity="0.3"/>
        <stop offset="20%" stop-color="#d4aa44"/>
        <stop offset="50%" stop-color="#b8922a"/>
        <stop offset="80%" stop-color="#d4aa44"/>
        <stop offset="100%" stop-color="#b8922a" stop-opacity="0.3"/>
      </linearGradient>
      <linearGradient id="navyH" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#0d2554" stop-opacity="0.2"/>
        <stop offset="15%" stop-color="#0d2554"/>
        <stop offset="85%" stop-color="#0d2554"/>
        <stop offset="100%" stop-color="#0d2554" stop-opacity="0.2"/>
      </linearGradient>
      <linearGradient id="navyV" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0d2554" stop-opacity="0.2"/>
        <stop offset="15%" stop-color="#0d2554"/>
        <stop offset="85%" stop-color="#0d2554"/>
        <stop offset="100%" stop-color="#0d2554" stop-opacity="0.2"/>
      </linearGradient>
      <radialGradient id="waxOuter" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#e05050"/>
        <stop offset="45%" stop-color="#c02828"/>
        <stop offset="80%" stop-color="#8b1010"/>
        <stop offset="100%" stop-color="#600808"/>
      </radialGradient>
      <radialGradient id="waxShine" cx="30%" cy="25%" r="45%">
        <stop offset="0%" stop-color="rgba(255,220,220,0.55)"/>
        <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
      </radialGradient>
      <radialGradient id="waxInner" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#cc2222"/>
        <stop offset="100%" stop-color="#8b1010"/>
      </radialGradient>

      <pattern id="bandTop" x="0" y="0" width="18" height="12" patternUnits="userSpaceOnUse">
        <path d="M0,6 C1.5,2 3,0 4.5,2 C6,4 6,8 7.5,9 C9,10 10.5,9 10.5,6 C10.5,3 9,2 10.5,1 C12,0 13.5,2 13.5,6 C13.5,10 12,12 13.5,11 C15,10 16.5,8 18,6" stroke="#0d2554" fill="none" stroke-width="1.1" stroke-linecap="round"/>
        <circle cx="4.5" cy="6" r="1" fill="#0d2554" opacity="0.7"/>
        <circle cx="13.5" cy="6" r="1" fill="#0d2554" opacity="0.7"/>
      </pattern>
      <pattern id="bandBot" x="0" y="0" width="18" height="12" patternUnits="userSpaceOnUse">
        <path d="M0,6 C1.5,2 3,0 4.5,2 C6,4 6,8 7.5,9 C9,10 10.5,9 10.5,6 C10.5,3 9,2 10.5,1 C12,0 13.5,2 13.5,6 C13.5,10 12,12 13.5,11 C15,10 16.5,8 18,6" stroke="#0d2554" fill="none" stroke-width="1.1" stroke-linecap="round"/>
        <circle cx="4.5" cy="6" r="1" fill="#0d2554" opacity="0.7"/>
        <circle cx="13.5" cy="6" r="1" fill="#0d2554" opacity="0.7"/>
      </pattern>
      <pattern id="bandLeft" x="0" y="0" width="12" height="18" patternUnits="userSpaceOnUse">
        <path d="M6,0 C2,1.5 0,3 2,4.5 C4,6 8,6 9,7.5 C10,9 9,10.5 6,10.5 C3,10.5 2,9 1,10.5 C0,12 2,13.5 6,13.5 C10,13.5 12,12 11,13.5 C10,15 8,16.5 6,18" stroke="#0d2554" fill="none" stroke-width="1.1" stroke-linecap="round"/>
        <circle cx="6" cy="4.5" r="1" fill="#0d2554" opacity="0.7"/>
        <circle cx="6" cy="13.5" r="1" fill="#0d2554" opacity="0.7"/>
      </pattern>
      <pattern id="bandRight" x="0" y="0" width="12" height="18" patternUnits="userSpaceOnUse">
        <path d="M6,0 C2,1.5 0,3 2,4.5 C4,6 8,6 9,7.5 C10,9 9,10.5 6,10.5 C3,10.5 2,9 1,10.5 C0,12 2,13.5 6,13.5 C10,13.5 12,12 11,13.5 C10,15 8,16.5 6,18" stroke="#0d2554" fill="none" stroke-width="1.1" stroke-linecap="round"/>
        <circle cx="6" cy="4.5" r="1" fill="#0d2554" opacity="0.7"/>
        <circle cx="6" cy="13.5" r="1" fill="#0d2554" opacity="0.7"/>
      </pattern>

      <pattern id="goldChainH" x="0" y="0" width="12" height="6" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.8" fill="none" stroke="#b8922a" stroke-width="0.8"/>
        <circle cx="9" cy="3" r="1.8" fill="none" stroke="#b8922a" stroke-width="0.8"/>
        <line x1="4.8" y1="3" x2="7.2" y2="3" stroke="#b8922a" stroke-width="0.6"/>
        <circle cx="3" cy="3" r="0.7" fill="#b8922a"/>
        <circle cx="9" cy="3" r="0.7" fill="#b8922a"/>
      </pattern>
      <pattern id="goldChainV" x="0" y="0" width="6" height="12" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1.8" fill="none" stroke="#b8922a" stroke-width="0.8"/>
        <circle cx="3" cy="9" r="1.8" fill="none" stroke="#b8922a" stroke-width="0.8"/>
        <line x1="3" y1="4.8" x2="3" y2="7.2" stroke="#b8922a" stroke-width="0.6"/>
        <circle cx="3" cy="3" r="0.7" fill="#b8922a"/>
        <circle cx="3" cy="9" r="0.7" fill="#b8922a"/>
      </pattern>

      <pattern id="microDot" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="0.4" fill="#0d2554" opacity="0.3"/>
        <circle cx="3" cy="3" r="0.4" fill="#0d2554" opacity="0.3"/>
      </pattern>
    </defs>

    <rect x="10" y="10" width="1103" height="774" fill="none" stroke="url(#goldH)" stroke-width="1.5"/>
    <rect x="12" y="12" width="1099" height="28" fill="url(#microDot)"/>
    <rect x="12" y="754" width="1099" height="28" fill="url(#microDot)"/>
    <rect x="12" y="12" width="28" height="770" fill="url(#microDot)"/>
    <rect x="1083" y="12" width="28" height="770" fill="url(#microDot)"/>
    <rect x="14" y="14" width="1095" height="766" fill="none" stroke="#0d2554" stroke-width="3.5"/>
    <rect x="18" y="18" width="1087" height="758" fill="none" stroke="#0d2554" stroke-width="0.8"/>
    <rect x="20" y="20" width="1083" height="6" fill="url(#goldChainH)"/>
    <rect x="20" y="768" width="1083" height="6" fill="url(#goldChainH)"/>
    <rect x="20" y="20" width="6" height="754" fill="url(#goldChainV)"/>
    <rect x="1097" y="20" width="6" height="754" fill="url(#goldChainV)"/>
    <rect x="27" y="27" width="1069" height="740" fill="none" stroke="url(#goldH)" stroke-width="1.2"/>
    <rect x="32" y="32" width="1059" height="12" fill="url(#bandTop)"/>
    <rect x="32" y="750" width="1059" height="12" fill="url(#bandBot)"/>
    <rect x="32" y="32" width="12" height="730" fill="url(#bandLeft)"/>
    <rect x="1079" y="32" width="12" height="730" fill="url(#bandRight)"/>
    <rect x="46" y="46" width="1031" height="702" fill="none" stroke="#0d2554" stroke-width="1.8"/>
    <rect x="49" y="49" width="1025" height="696" fill="none" stroke="#0d2554" stroke-width="0.6"/>
    <rect x="52" y="52" width="1019" height="6" fill="url(#goldChainH)"/>
    <rect x="52" y="736" width="1019" height="6" fill="url(#goldChainH)"/>
    <rect x="52" y="52" width="6" height="690" fill="url(#goldChainV)"/>
    <rect x="1065" y="52" width="6" height="690" fill="url(#goldChainV)"/>
    <rect x="59" y="59" width="1005" height="676" fill="none" stroke="url(#goldH)" stroke-width="1"/>
    <rect x="62" y="62" width="999" height="670" fill="none" stroke="#0d2554" stroke-width="0.5" stroke-dasharray="3,4"/>

    <g transform="translate(14, 14)">
      <path d="M0,0 L90,0 L90,6 L6,6 L6,90 L0,90 Z" fill="#0d2554" opacity="0.08"/>
      <rect x="0" y="0" width="90" height="90" fill="none" stroke="#0d2554" stroke-width="0.5"/>
      <line x1="0" y1="0" x2="90" y2="90" stroke="#0d2554" stroke-width="0.4" opacity="0.2"/>
      <circle cx="45" cy="45" r="32" fill="#faf8f2" stroke="#0d2554" stroke-width="1.5"/>
      <circle cx="45" cy="45" r="28" fill="none" stroke="#b8922a" stroke-width="0.8"/>
      <circle cx="45" cy="45" r="24" fill="none" stroke="#0d2554" stroke-width="0.6"/>
      <circle cx="45" cy="45" r="20" fill="none" stroke="#b8922a" stroke-width="0.5" stroke-dasharray="2,2"/>
      <path d="M45,22 C45,22 40,26 40,30 C40,34 42,36 45,36 C48,36 50,34 50,30 C50,26 45,22 45,22Z" fill="#0d2554" opacity="0.7"/>
      <path d="M45,68 C45,68 40,64 40,60 C40,56 42,54 45,54 C48,54 50,56 50,60 C50,64 45,68 45,68Z" fill="#0d2554" opacity="0.7"/>
      <path d="M22,45 C22,45 26,40 30,40 C34,40 36,42 36,45 C36,48 34,50 30,50 C26,50 22,45 22,45Z" fill="#0d2554" opacity="0.7"/>
      <path d="M68,45 C68,45 64,40 60,40 C56,40 54,42 54,45 C54,48 56,50 60,50 C64,50 68,45 68,45Z" fill="#0d2554" opacity="0.7"/>
      <path d="M33,33 L37,29 L41,33 L37,37Z" fill="#b8922a"/>
      <path d="M57,33 L53,29 L49,33 L53,37Z" fill="#b8922a"/>
      <path d="M33,57 L37,53 L41,57 L37,61Z" fill="#b8922a"/>
      <path d="M57,57 L53,53 L49,57 L53,61Z" fill="#b8922a"/>
      <line x1="45" y1="38" x2="45" y2="52" stroke="#0d2554" stroke-width="1.5"/>
      <line x1="38" y1="45" x2="52" y2="45" stroke="#0d2554" stroke-width="1.5"/>
      <circle cx="45" cy="45" r="4" fill="#0d2554"/>
      <circle cx="45" cy="45" r="2" fill="#b8922a"/>
      <path d="M0,60 L8,60 L8,55" fill="none" stroke="#0d2554" stroke-width="1.2"/>
      <path d="M60,0 L60,8 L55,8" fill="none" stroke="#0d2554" stroke-width="1.2"/>
      <path d="M8,75 C12,68 18,65 22,70 C18,72 14,76 8,75Z" fill="#0d2554" opacity="0.5"/>
      <path d="M75,8 C68,12 65,18 70,22 C72,18 76,14 75,8Z" fill="#0d2554" opacity="0.5"/>
    </g>

    <g transform="translate(1019, 14) scale(-1,1) translate(-90, 0)">
      <path d="M0,0 L90,0 L90,6 L6,6 L6,90 L0,90 Z" fill="#0d2554" opacity="0.08"/>
      <rect x="0" y="0" width="90" height="90" fill="none" stroke="#0d2554" stroke-width="0.5"/>
      <line x1="0" y1="0" x2="90" y2="90" stroke="#0d2554" stroke-width="0.4" opacity="0.2"/>
      <circle cx="45" cy="45" r="32" fill="#faf8f2" stroke="#0d2554" stroke-width="1.5"/>
      <circle cx="45" cy="45" r="28" fill="none" stroke="#b8922a" stroke-width="0.8"/>
      <circle cx="45" cy="45" r="24" fill="none" stroke="#0d2554" stroke-width="0.6"/>
      <circle cx="45" cy="45" r="20" fill="none" stroke="#b8922a" stroke-width="0.5" stroke-dasharray="2,2"/>
      <path d="M45,22 C45,22 40,26 40,30 C40,34 42,36 45,36 C48,36 50,34 50,30 C50,26 45,22 45,22Z" fill="#0d2554" opacity="0.7"/>
      <path d="M45,68 C45,68 40,64 40,60 C40,56 42,54 45,54 C48,54 50,56 50,60 C50,64 45,68 45,68Z" fill="#0d2554" opacity="0.7"/>
      <path d="M22,45 C22,45 26,40 30,40 C34,40 36,42 36,45 C36,48 34,50 30,50 C26,50 22,45 22,45Z" fill="#0d2554" opacity="0.7"/>
      <path d="M68,45 C68,45 64,40 60,40 C56,40 54,42 54,45 C54,48 56,50 60,50 C64,50 68,45 68,45Z" fill="#0d2554" opacity="0.7"/>
      <path d="M33,33 L37,29 L41,33 L37,37Z" fill="#b8922a"/>
      <path d="M57,33 L53,29 L49,33 L53,37Z" fill="#b8922a"/>
      <path d="M33,57 L37,53 L41,57 L37,61Z" fill="#b8922a"/>
      <path d="M57,57 L53,53 L49,57 L53,61Z" fill="#b8922a"/>
      <line x1="45" y1="38" x2="45" y2="52" stroke="#0d2554" stroke-width="1.5"/>
      <line x1="38" y1="45" x2="52" y2="45" stroke="#0d2554" stroke-width="1.5"/>
      <circle cx="45" cy="45" r="4" fill="#0d2554"/>
      <circle cx="45" cy="45" r="2" fill="#b8922a"/>
      <path d="M0,60 L8,60 L8,55" fill="none" stroke="#0d2554" stroke-width="1.2"/>
      <path d="M60,0 L60,8 L55,8" fill="none" stroke="#0d2554" stroke-width="1.2"/>
      <path d="M8,75 C12,68 18,65 22,70 C18,72 14,76 8,75Z" fill="#0d2554" opacity="0.5"/>
      <path d="M75,8 C68,12 65,18 70,22 C72,18 76,14 75,8Z" fill="#0d2554" opacity="0.5"/>
    </g>

    <g transform="translate(14, 690) scale(1,-1) translate(0,-90)">
      <path d="M0,0 L90,0 L90,6 L6,6 L6,90 L0,90 Z" fill="#0d2554" opacity="0.08"/>
      <rect x="0" y="0" width="90" height="90" fill="none" stroke="#0d2554" stroke-width="0.5"/>
      <line x1="0" y1="0" x2="90" y2="90" stroke="#0d2554" stroke-width="0.4" opacity="0.2"/>
      <circle cx="45" cy="45" r="32" fill="#faf8f2" stroke="#0d2554" stroke-width="1.5"/>
      <circle cx="45" cy="45" r="28" fill="none" stroke="#b8922a" stroke-width="0.8"/>
      <circle cx="45" cy="45" r="24" fill="none" stroke="#0d2554" stroke-width="0.6"/>
      <circle cx="45" cy="45" r="20" fill="none" stroke="#b8922a" stroke-width="0.5" stroke-dasharray="2,2"/>
      <path d="M45,22 C45,22 40,26 40,30 C40,34 42,36 45,36 C48,36 50,34 50,30 C50,26 45,22 45,22Z" fill="#0d2554" opacity="0.7"/>
      <path d="M45,68 C45,68 40,64 40,60 C40,56 42,54 45,54 C48,54 50,56 50,60 C50,64 45,68 45,68Z" fill="#0d2554" opacity="0.7"/>
      <path d="M22,45 C22,45 26,40 30,40 C34,40 36,42 36,45 C36,48 34,50 30,50 C26,50 22,45 22,45Z" fill="#0d2554" opacity="0.7"/>
      <path d="M68,45 C68,45 64,40 60,40 C56,40 54,42 54,45 C54,48 56,50 60,50 C64,50 68,45 68,45Z" fill="#0d2554" opacity="0.7"/>
      <path d="M33,33 L37,29 L41,33 L37,37Z" fill="#b8922a"/>
      <path d="M57,33 L53,29 L49,33 L53,37Z" fill="#b8922a"/>
      <path d="M33,57 L37,53 L41,57 L37,61Z" fill="#b8922a"/>
      <path d="M57,57 L53,53 L49,57 L53,61Z" fill="#b8922a"/>
      <line x1="45" y1="38" x2="45" y2="52" stroke="#0d2554" stroke-width="1.5"/>
      <line x1="38" y1="45" x2="52" y2="45" stroke="#0d2554" stroke-width="1.5"/>
      <circle cx="45" cy="45" r="4" fill="#0d2554"/>
      <circle cx="45" cy="45" r="2" fill="#b8922a"/>
      <path d="M0,60 L8,60 L8,55" fill="none" stroke="#0d2554" stroke-width="1.2"/>
      <path d="M60,0 L60,8 L55,8" fill="none" stroke="#0d2554" stroke-width="1.2"/>
      <path d="M8,75 C12,68 18,65 22,70 C18,72 14,76 8,75Z" fill="#0d2554" opacity="0.5"/>
      <path d="M75,8 C68,12 65,18 70,22 C72,18 76,14 75,8Z" fill="#0d2554" opacity="0.5"/>
    </g>

    <g transform="translate(1019, 690) scale(-1,-1) translate(-90, -90)">
      <path d="M0,0 L90,0 L90,6 L6,6 L6,90 L0,90 Z" fill="#0d2554" opacity="0.08"/>
      <rect x="0" y="0" width="90" height="90" fill="none" stroke="#0d2554" stroke-width="0.5"/>
      <line x1="0" y1="0" x2="90" y2="90" stroke="#0d2554" stroke-width="0.4" opacity="0.2"/>
      <circle cx="45" cy="45" r="32" fill="#faf8f2" stroke="#0d2554" stroke-width="1.5"/>
      <circle cx="45" cy="45" r="28" fill="none" stroke="#b8922a" stroke-width="0.8"/>
      <circle cx="45" cy="45" r="24" fill="none" stroke="#0d2554" stroke-width="0.6"/>
      <circle cx="45" cy="45" r="20" fill="none" stroke="#b8922a" stroke-width="0.5" stroke-dasharray="2,2"/>
      <path d="M45,22 C45,22 40,26 40,30 C40,34 42,36 45,36 C48,36 50,34 50,30 C50,26 45,22 45,22Z" fill="#0d2554" opacity="0.7"/>
      <path d="M45,68 C45,68 40,64 40,60 C40,56 42,54 45,54 C48,54 50,56 50,60 C50,64 45,68 45,68Z" fill="#0d2554" opacity="0.7"/>
      <path d="M22,45 C22,45 26,40 30,40 C34,40 36,42 36,45 C36,48 34,50 30,50 C26,50 22,45 22,45Z" fill="#0d2554" opacity="0.7"/>
      <path d="M68,45 C68,45 64,40 60,40 C56,40 54,42 54,45 C54,48 56,50 60,50 C64,50 68,45 68,45Z" fill="#0d2554" opacity="0.7"/>
      <path d="M33,33 L37,29 L41,33 L37,37Z" fill="#b8922a"/>
      <path d="M57,33 L53,29 L49,33 L53,37Z" fill="#b8922a"/>
      <path d="M33,57 L37,53 L41,57 L37,61Z" fill="#b8922a"/>
      <path d="M57,57 L53,53 L49,57 L53,61Z" fill="#b8922a"/>
      <line x1="45" y1="38" x2="45" y2="52" stroke="#0d2554" stroke-width="1.5"/>
      <line x1="38" y1="45" x2="52" y2="45" stroke="#0d2554" stroke-width="1.5"/>
      <circle cx="45" cy="45" r="4" fill="#0d2554"/>
      <circle cx="45" cy="45" r="2" fill="#b8922a"/>
      <path d="M0,60 L8,60 L8,55" fill="none" stroke="#0d2554" stroke-width="1.2"/>
      <path d="M60,0 L60,8 L55,8" fill="none" stroke="#0d2554" stroke-width="1.2"/>
      <path d="M8,75 C12,68 18,65 22,70 C18,72 14,76 8,75Z" fill="#0d2554" opacity="0.5"/>
      <path d="M75,8 C68,12 65,18 70,22 C72,18 76,14 75,8Z" fill="#0d2554" opacity="0.5"/>
    </g>

    <g transform="translate(511, 10)">
      <path d="M-50,0 L-30,0 L-20,14 L0,8 L20,14 L30,0 L50,0" fill="none" stroke="#0d2554" stroke-width="1.5"/>
      <path d="M-18,4 C-10,0 0,0 0,0 C0,0 10,0 18,4" fill="none" stroke="#b8922a" stroke-width="1"/>
      <circle cx="0" cy="8" r="5" fill="#0d2554"/>
      <circle cx="0" cy="8" r="3" fill="#b8922a"/>
      <circle cx="0" cy="8" r="1.5" fill="#faf8f2"/>
    </g>
    <g transform="translate(511, 784)">
      <path d="M-50,0 L-30,0 L-20,-14 L0,-8 L20,-14 L30,0 L50,0" fill="none" stroke="#0d2554" stroke-width="1.5"/>
      <path d="M-18,-4 C-10,0 0,0 0,0 C0,0 10,0 18,-4" fill="none" stroke="#b8922a" stroke-width="1"/>
      <circle cx="0" cy="-8" r="5" fill="#0d2554"/>
      <circle cx="0" cy="-8" r="3" fill="#b8922a"/>
      <circle cx="0" cy="-8" r="1.5" fill="#faf8f2"/>
    </g>
    <g transform="translate(10, 397)">
      <path d="M0,-50 L0,-30 L14,-20 L8,0 L14,20 L0,30 L0,50" fill="none" stroke="#0d2554" stroke-width="1.5"/>
      <path d="M4,-18 C0,-10 0,0 0,0 C0,0 0,10 4,18" fill="none" stroke="#b8922a" stroke-width="1"/>
      <circle cx="8" cy="0" r="5" fill="#0d2554"/>
      <circle cx="8" cy="0" r="3" fill="#b8922a"/>
      <circle cx="8" cy="0" r="1.5" fill="#faf8f2"/>
    </g>
    <g transform="translate(1113, 397)">
      <path d="M0,-50 L0,-30 L-14,-20 L-8,0 L-14,20 L0,30 L0,50" fill="none" stroke="#0d2554" stroke-width="1.5"/>
      <path d="M-4,-18 C0,-10 0,0 0,0 C0,0 0,10 -4,18" fill="none" stroke="#b8922a" stroke-width="1"/>
      <circle cx="-8" cy="0" r="5" fill="#0d2554"/>
      <circle cx="-8" cy="0" r="3" fill="#b8922a"/>
      <circle cx="-8" cy="0" r="1.5" fill="#faf8f2"/>
    </g>

    <g fill="none" stroke="#0d2554" stroke-width="0.55" opacity="0.45">
      <path d="M104,22 C116,18 128,26 140,22 C152,18 164,26 176,22 C188,18 200,26 212,22 C224,18 236,26 248,22 C260,18 272,26 284,22 C296,18 308,26 320,22 C332,18 344,26 356,22 C368,18 380,26 392,22 C404,18 416,26 428,22 C440,18 452,26 464,22 C476,18 488,26 500,22 C512,18 524,26 536,22 C548,18 560,26 572,22 C584,18 596,26 608,22 C620,18 632,26 644,22 C656,18 668,26 680,22 C692,18 704,26 716,22 C728,18 740,26 752,22 C764,18 776,26 788,22 C800,18 812,26 824,22 C836,18 848,26 860,22 C872,18 884,26 896,22 C908,18 920,26 932,22 C944,18 956,26 968,22 C980,18 992,26 1004,22 C1016,18 1019,22 1019,22"/>
      <path d="M104,25 C116,21 128,29 140,25 C152,21 164,29 176,25 C188,21 200,29 212,25 C224,21 236,29 248,25 C260,21 272,29 284,25 C296,21 308,29 320,25 C332,21 344,29 356,25 C368,21 380,29 392,25 C404,21 416,29 428,25 C440,21 452,29 464,25 C476,21 488,29 500,25 C512,21 524,29 536,25 C548,21 560,29 572,25 C584,21 596,29 608,25 C620,21 632,29 644,25 C656,21 668,29 680,25 C692,21 704,29 716,25 C728,21 740,29 752,25 C764,21 776,29 788,25 C800,21 812,29 824,25 C836,21 848,29 860,25 C872,21 884,29 896,25 C908,21 920,29 932,25 C944,21 956,29 968,25 C980,21 992,29 1004,25 C1016,21 1019,25 1019,25"/>
    </g>
    <g fill="none" stroke="#0d2554" stroke-width="0.55" opacity="0.45">
      <path d="M104,769 C116,765 128,773 140,769 C152,765 164,773 176,769 C188,765 200,773 212,769 C224,765 236,773 248,769 C260,765 272,773 284,769 C296,765 308,773 320,769 C332,765 344,773 356,769 C368,765 380,773 392,769 C404,765 416,773 428,769 C440,765 452,773 464,769 C476,765 488,773 500,769 C512,765 524,773 536,769 C548,765 560,773 572,769 C584,765 596,773 608,769 C620,765 632,773 644,769 C656,765 668,773 680,769 C692,765 704,773 716,769 C728,765 740,773 752,769 C764,765 776,773 788,769 C800,765 812,773 824,769 C836,765 848,773 860,769 C872,765 884,773 896,769 C908,765 920,773 932,769 C944,765 956,773 968,769 C980,765 992,773 1004,769 C1016,765 1019,769 1019,769"/>
      <path d="M104,772 C116,768 128,776 140,772 C152,768 164,776 176,772 C188,768 200,776 212,772 C224,768 236,776 248,772 C260,768 272,776 284,772 C296,768 308,776 320,772 C332,768 344,776 356,772 C368,768 380,776 392,772 C404,768 416,776 428,772 C440,768 452,776 464,772 C476,768 488,776 500,772 C512,768 524,776 536,772 C548,768 560,776 572,772 C584,768 596,776 608,772 C620,768 632,776 644,772 C656,768 668,776 680,772 C692,768 704,776 716,772 C728,768 740,776 752,772 C764,768 776,776 788,772 C800,768 812,776 824,772 C836,768 848,776 860,772 C872,768 884,776 896,772 C908,768 920,776 932,772 C944,768 956,776 968,772 C980,768 992,776 1004,772 C1016,768 1019,772 1019,772"/>
    </g>

    <g transform="translate(509, 670)">
      <path d="M52,5 L55,14 L64,9 L65,18 L74,15 L72,24 L82,24 L78,32 L88,35 L82,42 L91,47 L83,52 L90,59 L81,62 L86,70 L76,70 L79,79 L69,77 L69,86 L60,82 L58,92 L52,87 L46,92 L44,82 L35,86 L35,77 L25,79 L28,70 L18,70 L23,62 L14,59 L21,52 L13,47 L22,42 L16,35 L26,32 L22,24 L32,24 L30,15 L39,18 L40,9 L49,14 Z" fill="url(#waxOuter)"/>
      <circle cx="52" cy="48" r="34" fill="url(#waxOuter)"/>
      <circle cx="52" cy="48" r="34" fill="url(#waxShine)"/>
      <circle cx="52" cy="48" r="30" fill="none" stroke="rgba(150,20,20,0.5)" stroke-width="1.8"/>
      <circle cx="52" cy="48" r="25" fill="none" stroke="rgba(180,40,40,0.4)" stroke-width="1.2"/>
      <circle cx="52" cy="48" r="19" fill="none" stroke="rgba(180,40,40,0.35)" stroke-width="0.8"/>
      <polygon points="52,30 55.5,41.5 67.5,41.5 58,49 61.5,60.5 52,53 42.5,60.5 46,49 36.5,41.5 48.5,41.5" fill="rgba(140,10,10,0.6)" stroke="rgba(220,120,120,0.5)" stroke-width="0.8"/>
      <circle cx="52" cy="48" r="12" fill="url(#waxInner)"/>
      <text x="52" y="53" font-size="12" font-family="Palatino Linotype,Palatino,Georgia,serif" font-weight="bold" fill="rgba(255,200,200,0.95)" text-anchor="middle" letter-spacing="1">✦</text>
    </g>
  </svg>

  <div class="content">
    <div class="cert-tag">Certificate of Completion</div>
    <div class="cert-title">Certificate</div>
    <div class="title-underline"></div>
    <div class="subtitle-italic">This is to certify that</div>
    <div class="divider-row">
      <div class="divider-line"></div>
      <div class="divider-gem">
        <svg width="32" height="18" viewBox="0 0 32 18" xmlns="http://www.w3.org/2000/svg">
          <path d="M16,2 C12,2 7,6 7,9 C7,12 12,16 16,16 C20,16 25,12 25,9 C25,6 20,2 16,2Z" fill="none" stroke="#b8922a" stroke-width="1.2"/>
          <path d="M2,9 C4,5 6,4 9,7" fill="none" stroke="#b8922a" stroke-width="1"/>
          <path d="M30,9 C28,5 26,4 23,7" fill="none" stroke="#b8922a" stroke-width="1"/>
          <circle cx="16" cy="9" r="3.5" fill="#0d2554"/>
          <circle cx="16" cy="9" r="1.8" fill="#b8922a"/>
        </svg>
      </div>
      <div class="divider-line"></div>
    </div>
    <div class="recipient-name">Alexandra M. Richardson</div>
    <div class="achievement-label">has successfully completed the course</div>
    <div class="cert-desc" style="font-size:15px; letter-spacing:2px; color:#0d2554; font-style:italic; font-weight:400; margin-bottom:4px;">Advanced Product Design &amp; User Experience Strategy</div>
    <div class="cert-desc" style="font-size:10px; letter-spacing:1.5px; max-width:580px; margin-bottom:0;">A comprehensive 48-hour program covering UX research methodologies, interaction design principles,<br>prototyping, usability testing, and design systems — offered by the Institute of Design Excellence.</div>
    <div style="margin-bottom:6px; font-size:8px; letter-spacing:2.5px; text-transform:uppercase; color:#aaa; font-family:'Palatino Linotype',Palatino,Georgia,serif;">Certificate ID: IDE-2026-0301-7842 &nbsp;·&nbsp; Credential: 48 Credit Hours &nbsp;·&nbsp; Grade: Distinction</div>
    <div class="cert-footer">
      <div class="footer-block">
        <div class="footer-label">Date of Completion</div>
        <div class="footer-value">March 01, 2026</div>
      </div>
      <div style="width:110px;"></div>
      <div class="footer-block">
        <div class="footer-label">Program Director</div>
        <div class="footer-value" style="font-style:italic; font-size:17px;">Dr. James Harlow</div>
      </div>
    </div>
  </div>
</div>
</body>
</html>`;
