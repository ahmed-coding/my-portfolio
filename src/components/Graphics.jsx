const paths = {
  arrow: 'M5 19 19 5M5 5h14v14',
  right: 'M3 12h18M14 5l7 7-7 7',
  down: 'M12 3v17m-7-7 7 7 7-7',
  up: 'M12 21V4m-7 7 7-7 7 7',
  download: 'M12 2v13M7 10l5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20Z',
  mail: 'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3Zm-2 2 9 7 9-7',
  menu: 'M3 7h18M3 17h18',
  close: 'm5 5 14 14M19 5 5 19',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM17.4 6.6h.1',
  telegram: 'M21.9 3.8 18.8 20c-.2 1.1-.9 1.4-1.9.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.3L6.1 13.3l-5-1.6c-1.1-.3-1.1-1.1.2-1.6L20.4 2.7c1-.4 1.7.2 1.5 1.1Z',
  whatsapp: 'M12 1a11 11 0 0 0-9.5 16.5L1 23l5.7-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-5.1 16.4l-3.1.8.8-3A9 9 0 0 1 12 3ZM8 6.9c-.6 0-1.6 1.3-1.6 2.6 0 1.7 1.6 4 3.4 5.5 2.3 1.9 4.4 2.6 5.5 2.3.9-.2 2-1 2.1-2.1.1-.5.1-.7-.2-.9l-2.5-1.2c-.3-.1-.5-.1-.7.2l-1 1.2c-.1.2-.3.2-.6.1-1.4-.7-2.7-1.8-3.3-3.1-.1-.2 0-.4.2-.6l.7-.9c.2-.2.2-.4.1-.7l-.9-2.1c-.1-.3-.3-.3-.6-.3Z',
  copy: 'M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM15 4V3H5a2 2 0 0 0-2 2v10h1',
  check: 'm4 12 5 5 11-11',
  code: 'm6 7-5 5 5 5m12-10 5 5-5 5M14 3l-4 18',
  spark: 'm10 3 2.5 7.5L20 13l-7.5 2.5L10 23l-2.5-7.5L0 13l7.5-2.5L10 3Zm9-2v6m-3-3h6',
  server: 'M5 3h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm0 11h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2ZM7 6.5h.5M7 17.5h.5',
  screen: 'M5 3h14q3 0 3 3v9q0 2-2 2H4q-2 0-2-2V6q0-3 3-3Zm7 14v4m-5 0h10',
  layers: 'm12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  shield: 'M12 2c3 2 6 3 9 3 0 10-2 13-9 17C5 18 3 15 3 5c3 0 6-1 9-3Zm-4 10 3 3 5-6',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
}

export function Icon({ name, size = 20 }) {
  const solid = ['github', 'linkedin', 'whatsapp', 'telegram'].includes(name)
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={solid ? 'currentColor' : 'none'}
      stroke={solid ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {name === 'github' ? (
        <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.8-.25.8-.56v-2.17c-3.24.71-3.93-1.38-3.93-1.38-.53-1.35-1.3-1.71-1.3-1.71-1.05-.72.08-.7.08-.7 1.17.09 1.78 1.2 1.78 1.2 1.03 1.78 2.72 1.27 3.4.97.1-.75.4-1.27.74-1.56-2.58-.3-5.3-1.29-5.3-5.74 0-1.27.46-2.31 1.2-3.12-.12-.3-.52-1.49.12-3.09 0 0 .97-.31 3.2 1.2a11.2 11.2 0 0 1 5.82 0c2.22-1.51 3.19-1.2 3.19-1.2.64 1.6.24 2.79.12 3.09.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.06.79 2.15v3.21c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
      ) : name === 'linkedin' ? (
        <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.3 8.1h3.3v10.6H4.3ZM6 3.9a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Zm3.7 5.2h3.1v1.5h.05a3.5 3.5 0 0 1 3.2-1.8c3.4 0 4 2.2 4 5.1v5.8h-3.3v-5.2c0-1.2 0-2.8-1.74-2.8S13 13 13 14.4v5.3H9.7Z" />
      ) : <path fillRule="evenodd" d={paths[name]} />}
    </svg>
  )
}

export function Mark() {
  return (
    <svg aria-hidden="true" width="47" height="31" viewBox="0 0 62 36" fill="currentColor">
      <path fillRule="evenodd" d="M0 35 18 1h9l3.6 29L38 1h8l-3.1 13h8L54 1h8l-8.5 34h-8l3.4-14h-8l-3.5 14H23l-.8-6h-10L9 35H0Zm15.8-13h5.6l-1.1-9.5L15.8 22Z" />
    </svg>
  )
}

// The traces use the same projection as the three layers of the hardware illustration.
export function Stack({ base }) {
  function tilt(event) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - .5
    const y = (event.clientY - box.top) / box.height - .5
    event.currentTarget.style.setProperty('--tilt', `rotateX(${-y * 12}deg) rotateY(${x * 16}deg)`)
  }
  const circuits = [
    'M305 268 146 192H78L14 162', 'M330 267 155 183v-54L85 95',
    'M302 340 151 268H91L2 225', 'M261 336 146 281H52',
    'M287 390 135 463v48L9 571', 'M268 380 117 453v36L-5 548',
    'M456 243 586 181v-42L747 62', 'M485 250 607 192v-38l116-55',
    'M521 294 663 226h65l95-46', 'M505 357 635 419h82l118 57',
    'M489 363 656 443v37l142 68', 'M488 383 638 455v49l107 51',
    'M476 423 578 472v61l120 58', 'M271 412 191 451v62L21 595',
    'M362 449 274 491v56l-129 62', 'M414 464 505 508v51l159 76',
  ]
  const nodes = [[146,192],[155,129],[91,268],[135,511],[117,453],[586,139],[607,192],[663,226],[717,419],[656,480],[578,533],[191,451],[505,559],[274,547]]
  return (
    <div className="stack" aria-hidden="true">
      <svg viewBox="0 0 800 650" className="traces" fill="none">
        <defs>
          <pattern id="grid" width="132" height="64" patternUnits="userSpaceOnUse">
            <path d="M0 32 66 0l66 32-66 32Z" stroke="currentColor" strokeWidth=".8" opacity=".21" />
            <circle cx="66" r="2" fill="currentColor" opacity=".38" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {circuits.map((d, i) => <path key={d} d={d} stroke="currentColor" opacity={i % 3 ? '.46' : '.9'} />)}
        {circuits.filter((_, i) => i % 3 === 0).map((d, i) =>
          <path key={d} d={d} pathLength="100" className="signal" style={{ animationDelay: `${-i * 1.3}s` }} />)}
        {nodes.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 3 ? 2 : 3} fill="#bafa58" className={i % 3 ? '' : 'light'} />)}
        <path d="M221 85h12m-6-6v12m471 222h12m-6-6v12M138 365h12m-6-6v12m405-264h12m-6-6v12M365 578h12m-6-6v12" stroke="#bafa58" />
      </svg>
      <div className="chip" onPointerMove={tilt} onPointerLeave={event => event.currentTarget.style.removeProperty('--tilt')}>
        <img src={`${base}stack.webp`} srcSet={`${base}stack-small.webp 760w, ${base}stack.webp 1320w`}
          sizes="(max-width: 740px) 90vw, (max-width: 1400px) 42vw, 590px"
          width="1320" height="1320" alt="" fetchpriority="high" />
      </div>
    </div>
  )
}
