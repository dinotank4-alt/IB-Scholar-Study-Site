import type { ReactNode } from 'react';
import type { DojoFormulaOrFramework } from '../data/dojoContentTypes';

export type DiagramKey =
  | 'chem-atomic'
  | 'chem-bonding'
  | 'chem-periodic'
  | 'chem-enthalpy'
  | 'chem-kinetics'
  | 'chem-acid-redox'
  | 'bio-cell'
  | 'bio-dna'
  | 'bio-enzyme'
  | 'bio-energy'
  | 'bio-neuron'
  | 'phys-mechanics'
  | 'phys-thermo'
  | 'phys-waves'
  | 'phys-fields'
  | 'phys-quantum'
  | 'math-series'
  | 'math-trig'
  | 'math-stats'
  | 'math-calculus'
  | 'econ-micro'
  | 'econ-macro'
  | 'econ-trade'
  | 'bm-breakeven'
  | 'bm-strategy'
  | 'psych-memory'
  | 'hist-causation'
  | 'lang-rhetoric'
  | 'va-process';

interface DiagramMeta {
  key: DiagramKey;
  title: string;
  caption: string;
  render: () => ReactNode;
}

const FONT = 'Plus Jakarta Sans, system-ui, sans-serif';

const DIAGRAMS: Record<DiagramKey, Omit<DiagramMeta, 'key'>> = {
  'chem-atomic': {
    title: 'Atomic Orbitals & Subshell Energy Ladder',
    caption: 'Electrons fill lowest-energy subshells first (Aufbau principle) while valence electrons determine reactivity.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Atomic shells and subshell energy ladder">
        {/* Left: Bohr Atomic Shell Model */}
        <g transform="translate(125, 110)">
          <circle r="76" fill="#FAF9F6" stroke="#111" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle r="50" fill="none" stroke="#111" strokeWidth="1.6" />
          <circle r="26" fill="none" stroke="#111" strokeWidth="1.6" />
          <circle r="11" fill="#111" />
          <text y="4" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold" fontFamily={FONT}>p⁺/n⁰</text>
          {/* Electrons */}
          {[0, 180].map((a) => (
            <circle key={`n1-${a}`} cx={26 * Math.cos((a * Math.PI) / 180)} cy={26 * Math.sin((a * Math.PI) / 180)} r="4" fill="#1D4ED8" stroke="#111" strokeWidth="1.2" />
          ))}
          {[45, 135, 225, 315, 90, 270].map((a) => (
            <circle key={`n2-${a}`} cx={50 * Math.cos((a * Math.PI) / 180)} cy={50 * Math.sin((a * Math.PI) / 180)} r="4" fill="#1D4ED8" stroke="#111" strokeWidth="1.2" />
          ))}
          <circle cx="76" cy="0" r="4.5" fill="#B45309" stroke="#111" strokeWidth="1.4" />
          <text x="0" y="96" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Shell Model (n = 1, 2, 3)</text>
        </g>

        {/* Divider */}
        <line x1="255" y1="22" x2="255" y2="198" stroke="#111" strokeOpacity="0.15" strokeWidth="1" />

        {/* Right: Subshell Energy Ladder */}
        <g transform="translate(285, 18)">
          <line x1="24" y1="168" x2="24" y2="14" stroke="#111" strokeWidth="2" />
          <polygon points="24,8 19,18 29,18" fill="#111" />
          <text x="12" y="95" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 12 95)">Energy</text>

          {[
            { label: '1s', y: 156, x: 58, boxes: 1, arrows: '↑↓' },
            { label: '2s', y: 128, x: 58, boxes: 1, arrows: '↑↓' },
            { label: '2p', y: 102, x: 112, boxes: 3, arrows: '↑↓' },
            { label: '3s', y: 76, x: 58, boxes: 1, arrows: '↑↓' },
            { label: '3p', y: 50, x: 112, boxes: 3, arrows: '↑ ' },
            { label: '4s', y: 26, x: 58, boxes: 1, arrows: '↑ ' },
          ].map((lvl) => (
            <g key={lvl.label}>
              <text x={lvl.x - 10} y={lvl.y + 4} textAnchor="end" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>{lvl.label}</text>
              {Array.from({ length: lvl.boxes }).map((_, bIdx) => (
                <g key={bIdx} transform={`translate(${lvl.x + bIdx * 28}, ${lvl.y - 11})`}>
                  <rect width="24" height="20" rx="3" fill="#FFF" stroke="#111" strokeWidth="1.5" />
                  <text x="12" y="14" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>{lvl.arrows}</text>
                </g>
              ))}
            </g>
          ))}
          <text x="125" y="188" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Aufbau Filling Order (1s → 2s → 2p → 3s → 3p → 4s)</text>
        </g>
      </svg>
    ),
  },

  'chem-bonding': {
    title: 'Bonding Models & VSEPR Tetrahedral Geometry',
    caption: 'Electron domains repel to maximize separation: 4 bonding domains produce a 109.5° tetrahedral shape.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Ionic lattice, covalent bond, and tetrahedral VSEPR model">
        {/* Ionic Lattice */}
        <g transform="translate(30, 32)">
          <rect x="0" y="0" width="140" height="140" rx="10" fill="#FAF9F6" stroke="#111" strokeOpacity="0.2" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const isPos = (r + c) % 2 === 0;
              return (
                <g key={`${r}-${c}`} transform={`translate(${32 + c * 38}, ${32 + r * 38})`}>
                  <circle r={isPos ? 11 : 14} fill={isPos ? '#111' : '#FFF'} stroke="#111" strokeWidth="1.8" />
                  <text y="4" textAnchor="middle" fill={isPos ? '#FFF' : '#111'} fontSize="10" fontWeight="bold" fontFamily={FONT}>
                    {isPos ? '+' : '−'}
                  </text>
                </g>
              );
            })
          )}
          <text x="70" y="164" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Ionic Lattice</text>
        </g>

        {/* Covalent Shared Pair */}
        <g transform="translate(205, 32)">
          <rect x="0" y="0" width="150" height="140" rx="10" fill="#FAF9F6" stroke="#111" strokeOpacity="0.2" />
          <circle cx="52" cy="70" r="36" fill="none" stroke="#111" strokeWidth="1.8" />
          <circle cx="98" cy="70" r="36" fill="none" stroke="#111" strokeWidth="1.8" />
          <circle cx="75" cy="61" r="4.5" fill="#1D4ED8" stroke="#111" strokeWidth="1.2" />
          <circle cx="75" cy="79" r="4.5" fill="#1D4ED8" stroke="#111" strokeWidth="1.2" />
          <text x="42" y="74" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT}>H</text>
          <text x="108" y="74" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT}>H</text>
          <text x="75" y="124" textAnchor="middle" fill="#444" fontSize="10" fontFamily={FONT}>Shared e⁻ pair</text>
          <text x="75" y="164" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Covalent Bond</text>
        </g>

        {/* VSEPR Tetrahedral */}
        <g transform="translate(388, 32)">
          <rect x="0" y="0" width="144" height="140" rx="10" fill="#FAF9F6" stroke="#111" strokeOpacity="0.2" />
          <line x1="72" y1="70" x2="72" y2="26" stroke="#111" strokeWidth="2.4" />
          <line x1="72" y1="70" x2="32" y2="96" stroke="#111" strokeWidth="2.4" />
          <polygon points="72,70 112,92 104,104" fill="#111" />
          <line x1="72" y1="70" x2="96" y2="114" stroke="#111" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="72" cy="70" r="12" fill="#111" />
          <text x="72" y="74" textAnchor="middle" fill="#FFF" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>C</text>
          {[
            [72, 22],
            [28, 99],
            [111, 99],
            [98, 118],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="9" fill="#FFF" stroke="#111" strokeWidth="1.8" />
              <text x={x} y={y + 3.5} textAnchor="middle" fill="#111" fontSize="9.5" fontWeight="bold" fontFamily={FONT}>H</text>
            </g>
          ))}
          <text x="48" y="49" fill="#B45309" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>109.5°</text>
          <text x="72" y="164" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>VSEPR Tetrahedral</text>
        </g>
      </svg>
    ),
  },

  'chem-periodic': {
    title: 'Periodic Table Trend Map (Period & Group)',
    caption: 'Across a period, effective nuclear charge rises (smaller radius, higher IE & EN). Down a group, extra electron shells increase shielding.',
    render: () => (
      <svg viewBox="0 0 560 215" className="w-full h-auto" role="img" aria-label="Periodic table trends diagram">
        {/* Top horizontal trend arrow */}
        <line x1="90" y1="26" x2="465" y2="26" stroke="#111" strokeWidth="2.2" />
        <polygon points="472,26 462,21 462,31" fill="#111" />
        <text x="280" y="18" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>
          Ionization Energy (IE) ↑ · Electronegativity (EN) ↑ · Atomic Radius ↓
        </text>

        {/* Left vertical trend arrow */}
        <line x1="48" y1="54" x2="48" y2="174" stroke="#111" strokeWidth="2.2" />
        <polygon points="48,182 43,172 53,172" fill="#111" />
        <text x="26" y="118" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 26 118)">
          Radius ↑ · Shells ↑ · IE ↓
        </text>

        {/* Schematic Periodic Blocks */}
        <rect x="85" y="48" width="76" height="132" rx="6" fill="#FAF9F6" stroke="#111" strokeWidth="1.8" />
        <text x="123" y="112" textAnchor="middle" fill="#111" fontSize="13" fontWeight="bold" fontFamily={FONT}>s-block</text>
        <text x="123" y="128" textAnchor="middle" fill="#555" fontSize="10" fontFamily={FONT}>Groups 1–2</text>

        <rect x="169" y="88" width="182" height="92" rx="6" fill="#F3F1EA" stroke="#111" strokeWidth="1.8" />
        <text x="260" y="132" textAnchor="middle" fill="#111" fontSize="13" fontWeight="bold" fontFamily={FONT}>d-block (Transition)</text>
        <text x="260" y="148" textAnchor="middle" fill="#555" fontSize="10" fontFamily={FONT}>Variable oxidation states · Colored ions</text>

        <rect x="359" y="48" width="128" height="132" rx="6" fill="#FAF9F6" stroke="#111" strokeWidth="1.8" />
        <text x="423" y="112" textAnchor="middle" fill="#111" fontSize="13" fontWeight="bold" fontFamily={FONT}>p-block</text>
        <text x="423" y="128" textAnchor="middle" fill="#555" fontSize="10" fontFamily={FONT}>Groups 13–18 (F max EN)</text>

        <text x="285" y="202" textAnchor="middle" fill="#444" fontSize="10.5" fontFamily={FONT}>
          Higher nuclear charge pulls valence electrons tighter across a period; shielding dominates down a group.
        </text>
      </svg>
    ),
  },

  'chem-enthalpy': {
    title: 'Reaction Enthalpy Profile & Catalyst Pathway',
    caption: 'A catalyst lowers activation energy (Ea) via an alternative route without changing overall enthalpy change (ΔH).',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Exothermic enthalpy energy profile with catalyst">
        {/* Axes */}
        <line x1="64" y1="24" x2="64" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="64" y1="184" x2="520" y2="184" stroke="#111" strokeWidth="2.2" />
        <text x="24" y="106" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 24 106)">Enthalpy (H)</text>
        <text x="292" y="206" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT}>Reaction Coordinate</text>

        {/* Reactants & Products levels */}
        <line x1="82" y1="96" x2="178" y2="96" stroke="#111" strokeWidth="2.8" />
        <text x="130" y="88" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Reactants</text>

        <line x1="395" y1="154" x2="495" y2="154" stroke="#111" strokeWidth="2.8" />
        <text x="445" y="146" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Products</text>

        {/* Uncatalyzed curve */}
        <path d="M178 96 C235 96, 250 28, 290 28 C332 28, 345 154, 395 154" fill="none" stroke="#111" strokeWidth="2.6" />
        <text x="290" y="20" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Transition State</text>

        {/* Catalyzed curve */}
        <path d="M178 96 C235 96, 255 62, 290 62 C328 62, 348 154, 395 154" fill="none" stroke="#1D4ED8" strokeWidth="2.2" strokeDasharray="6 4" />
        <text x="366" y="64" fill="#1D4ED8" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>With Catalyst (lower Ea)</text>

        {/* Ea vertical marker */}
        <line x1="178" y1="96" x2="310" y2="96" stroke="#111" strokeOpacity="0.35" strokeDasharray="3 3" />
        <line x1="290" y1="96" x2="290" y2="32" stroke="#B45309" strokeWidth="2" />
        <polygon points="290,28 286,36 294,36" fill="#B45309" />
        <text x="282" y="68" textAnchor="end" fill="#B45309" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Ea</text>

        {/* Delta H arrow */}
        <line x1="422" y1="96" x2="422" y2="150" stroke="#166534" strokeWidth="2.2" />
        <polygon points="422,154 418,146 426,146" fill="#166534" />
        <line x1="310" y1="96" x2="430" y2="96" stroke="#111" strokeOpacity="0.25" strokeDasharray="3 3" />
        <text x="432" y="128" fill="#166534" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>ΔH &lt; 0 (Exothermic)</text>
      </svg>
    ),
  },

  'chem-kinetics': {
    title: 'Maxwell–Boltzmann Energy Distribution (T₁ vs. T₂)',
    caption: 'Raising temperature shifts the peak right and flattens it, greatly increasing the shaded fraction of particles with E ≥ Ea.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Maxwell-Boltzmann distribution curve">
        <line x1="60" y1="22" x2="60" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="60" y1="184" x2="520" y2="184" stroke="#111" strokeWidth="2.2" />
        <text x="24" y="104" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 24 104)">Number of Particles</text>
        <text x="290" y="206" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Kinetic Energy (E)</text>

        {/* Shaded area E >= Ea under T2 */}
        <path d="M360 184 L360 132 C400 156, 445 174, 505 182 L505 184 Z" fill="#FDE68A" fillOpacity="0.7" />
        {/* Curve T1 (cooler, sharper) */}
        <path d="M60 184 C110 182, 130 34, 180 34 C230 34, 275 152, 360 172 C415 182, 465 183, 505 184" fill="none" stroke="#111" strokeWidth="2.6" />
        <text x="180" y="26" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>T₁ (Lower Temp)</text>

        {/* Curve T2 (hotter, flatter & shifted right) */}
        <path d="M60 184 C120 182, 170 76, 240 76 C305 76, 345 126, 390 152 C430 173, 470 180, 505 182" fill="none" stroke="#1D4ED8" strokeWidth="2.4" strokeDasharray="6 3" />
        <text x="262" y="68" fill="#1D4ED8" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>T₂ (Higher Temp)</text>

        {/* Ea line */}
        <line x1="360" y1="36" x2="360" y2="184" stroke="#B45309" strokeWidth="2.2" />
        <text x="366" y="48" fill="#B45309" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Activation Energy (Ea)</text>
        <text x="434" y="150" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Successful Collisions</text>
      </svg>
    ),
  },

  'chem-acid-redox': {
    title: 'Acid–Base Titration Curve & Voltaic Cell Electron Flow',
    caption: 'Strong/weak titration curves reveal buffer & equivalence zones; in voltaic cells, electrons flow from anode (oxidation) to cathode (reduction).',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Titration curve and voltaic cell diagram">
        {/* Left: Titration Curve */}
        <g transform="translate(22, 16)">
          <line x1="34" y1="12" x2="34" y2="164" stroke="#111" strokeWidth="2" />
          <line x1="34" y1="164" x2="236" y2="164" stroke="#111" strokeWidth="2" />
          <text x="14" y="88" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 14 88)">pH</text>
          <text x="136" y="184" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Volume of Base Added</text>
          {/* Buffer zone highlight */}
          <rect x="64" y="102" width="48" height="36" rx="4" fill="#FEF3C7" stroke="#B45309" strokeDasharray="3 2" />
          <text x="88" y="150" textAnchor="middle" fill="#B45309" fontSize="9.5" fontWeight="bold" fontFamily={FONT}>Buffer (pH = pKa)</text>
          {/* S-curve */}
          <path d="M36 138 C70 124, 118 118, 134 106 C144 96, 146 44, 158 34 C174 22, 204 20, 230 20" fill="none" stroke="#111" strokeWidth="2.6" />
          <circle cx="145" cy="72" r="4.5" fill="#1D4ED8" stroke="#111" strokeWidth="1.4" />
          <text x="155" y="74" fill="#1D4ED8" fontSize="10" fontWeight="bold" fontFamily={FONT}>Equivalence Pt</text>
        </g>

        <line x1="278" y1="20" x2="278" y2="196" stroke="#111" strokeOpacity="0.15" />

        {/* Right: Voltaic Cell */}
        <g transform="translate(298, 24)">
          {/* Wire & Voltmeter */}
          <path d="M52 46 L52 14 L188 14 L188 46" fill="none" stroke="#111" strokeWidth="2" />
          <circle cx="120" cy="14" r="12" fill="#FFF" stroke="#111" strokeWidth="2" />
          <text x="120" y="18" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>V</text>
          <text x="84" y="10" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="bold" fontFamily={FONT}>e⁻ →</text>
          <text x="156" y="10" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="bold" fontFamily={FONT}>e⁻ →</text>

          {/* Two Beakers */}
          <rect x="20" y="64" width="76" height="86" rx="4" fill="#FAF9F6" stroke="#111" strokeWidth="1.8" />
          <rect x="144" y="64" width="76" height="86" rx="4" fill="#FAF9F6" stroke="#111" strokeWidth="1.8" />

          {/* Electrodes */}
          <rect x="46" y="46" width="12" height="72" fill="#555" stroke="#111" strokeWidth="1.5" />
          <rect x="182" y="46" width="12" height="72" fill="#B45309" stroke="#111" strokeWidth="1.5" />

          {/* Salt bridge */}
          <path d="M78 106 L78 52 L162 52 L162 106" fill="none" stroke="#111" strokeWidth="8" strokeLinejoin="round" />
          <path d="M78 106 L78 52 L162 52 L162 106" fill="none" stroke="#FFF" strokeWidth="5" strokeLinejoin="round" />
          <text x="120" y="46" textAnchor="middle" fill="#111" fontSize="9.5" fontWeight="bold" fontFamily={FONT}>Salt Bridge</text>

          <text x="58" y="168" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Anode (−) Ox</text>
          <text x="182" y="168" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Cathode (+) Red</text>
        </g>
      </svg>
    ),
  },

  'bio-cell': {
    title: 'Fluid Mosaic Model of the Plasma Membrane',
    caption: 'Amphipathic phospholipids form a selectively permeable bilayer embedded with transport channels, pumps, and glycoproteins.',
    render: () => (
      <svg viewBox="0 0 560 215" className="w-full h-auto" role="img" aria-label="Fluid mosaic phospholipid bilayer diagram">
        <text x="280" y="20" textAnchor="middle" fill="#555" fontSize="11" fontWeight="bold" fontFamily={FONT}>Extracellular Fluid (Hydrophilic Exterior)</text>

        {/* Phospholipids top & bottom rows */}
        {Array.from({ length: 16 }).map((_, i) => {
          const x = 44 + i * 31;
          if (i === 4 || i === 5 || i === 11 || i === 12) return null;
          return (
            <g key={i}>
              <circle cx={x} cy="56" r="10" fill="#FAF9F6" stroke="#111" strokeWidth="1.8" />
              <path d={`M${x - 4} 66 Q${x - 6} 82 ${x - 3} 96 M${x + 4} 66 Q${x + 6} 82 ${x + 3} 96`} stroke="#111" strokeWidth="1.5" />
              <circle cx={x} cy="152" r="10" fill="#FAF9F6" stroke="#111" strokeWidth="1.8" />
              <path d={`M${x - 4} 142 Q${x - 6} 126 ${x - 3} 112 M${x + 4} 142 Q${x + 6} 126 ${x + 3} 112`} stroke="#111" strokeWidth="1.5" />
            </g>
          );
        })}

        {/* Channel Protein */}
        <rect x="155" y="42" width="56" height="124" rx="16" fill="#E5E7EB" stroke="#111" strokeWidth="2.2" />
        <rect x="174" y="42" width="18" height="124" fill="#FFF" stroke="#111" strokeWidth="1.4" />
        <path d="M183 32 L183 176" stroke="#1D4ED8" strokeWidth="2.2" strokeDasharray="4 3" />
        <polygon points="183,182 178,172 188,172" fill="#1D4ED8" />
        <text x="183" y="198" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Channel Protein</text>

        {/* Glycoprotein + Active Pump */}
        <rect x="372" y="44" width="56" height="120" rx="14" fill="#FEF3C7" stroke="#111" strokeWidth="2.2" />
        <text x="400" y="108" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>ATP Pump</text>
        <path d="M400 44 L400 28 L412 22 M400 32 L388 24" stroke="#166534" strokeWidth="2.2" strokeLinecap="round" />
        <text x="400" y="198" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Active Transport</text>

        {/* Labels */}
        <text x="72" y="108" fill="#111" fontSize="10" fontWeight="bold" fontFamily={FONT}>Hydrophobic Tails</text>
        <text x="282" y="198" textAnchor="middle" fill="#555" fontSize="11" fontWeight="bold" fontFamily={FONT}>Cytoplasm (Intracellular)</text>
      </svg>
    ),
  },

  'bio-dna': {
    title: 'Central Dogma: DNA → Transcription → Translation',
    caption: 'Genetic information flows from DNA base sequences in the nucleus to mRNA codons decoded by ribosomes into polypeptides.',
    render: () => (
      <svg viewBox="0 0 560 210" className="w-full h-auto" role="img" aria-label="DNA transcription and translation diagram">
        {[
          { x: 24, title: '1. DNA Template', sub: '3′-TAC GGA CGT-5′', detail: 'Double helix inside nucleus', fill: '#FAF9F6' },
          { x: 204, title: '2. mRNA Transcript', sub: '5′-AUG CCU GCA-3′', detail: 'RNA polymerase builds codons', fill: '#FEF3C7' },
          { x: 384, title: '3. Polypeptide', sub: 'Met — Pro — Ala', detail: 'tRNA anticodons at ribosome', fill: '#FAF9F6' },
        ].map((box) => (
          <g key={box.title} transform={`translate(${box.x}, 48)`}>
            <rect width="152" height="108" rx="12" fill={box.fill} stroke="#111" strokeWidth="2" />
            <text x="76" y="28" textAnchor="middle" fill="#111" fontSize="12.5" fontWeight="bold" fontFamily={FONT}>{box.title}</text>
            <rect x="14" y="42" width="124" height="28" rx="6" fill="#FFF" stroke="#111" strokeWidth="1.4" />
            <text x="76" y="60" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="bold" fontFamily={FONT}>{box.sub}</text>
            <text x="76" y="90" textAnchor="middle" fill="#444" fontSize="10" fontFamily={FONT}>{box.detail}</text>
          </g>
        ))}

        {/* Arrows */}
        <line x1="176" y1="102" x2="198" y2="102" stroke="#111" strokeWidth="2.4" />
        <polygon points="204,102 195,97 195,107" fill="#111" />
        <text x="190" y="34" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Transcription</text>

        <line x1="356" y1="102" x2="378" y2="102" stroke="#111" strokeWidth="2.4" />
        <polygon points="384,102 375,97 375,107" fill="#111" />
        <text x="370" y="34" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Translation</text>

        <text x="280" y="186" textAnchor="middle" fill="#444" fontSize="10.5" fontFamily={FONT}>
          Complementary base pairing: A–U, T–A, C–G · Triplet codons specify amino acid sequence.
        </text>
      </svg>
    ),
  },

  'bio-enzyme': {
    title: 'Enzyme Catalysis & Inhibition Kinetics',
    caption: 'Competitive inhibitors raise apparent Km without lowering Vmax; non-competitive inhibitors bind allosterically and reduce Vmax.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Enzyme inhibition rate versus substrate concentration graph">
        <line x1="68" y1="22" x2="68" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="68" y1="184" x2="515" y2="184" stroke="#111" strokeWidth="2.2" />
        <text x="24" y="104" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 24 104)">Reaction Rate (v)</text>
        <text x="292" y="206" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Substrate Concentration [S]</text>

        {/* Vmax reference */}
        <line x1="68" y1="42" x2="495" y2="42" stroke="#111" strokeOpacity="0.3" strokeDasharray="4 4" />
        <text x="60" y="46" textAnchor="end" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Vmax</text>

        {/* Normal curve */}
        <path d="M68 184 C112 72, 180 46, 490 44" fill="none" stroke="#111" strokeWidth="2.8" />
        <text x="395" y="36" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>No Inhibitor</text>

        {/* Competitive inhibitor */}
        <path d="M68 184 C170 112, 270 58, 490 49" fill="none" stroke="#1D4ED8" strokeWidth="2.3" strokeDasharray="6 3" />
        <text x="366" y="72" fill="#1D4ED8" fontSize="11" fontWeight="bold" fontFamily={FONT}>Competitive (reaches Vmax)</text>

        {/* Non-competitive inhibitor */}
        <path d="M68 184 C130 120, 220 106, 490 104" fill="none" stroke="#B45309" strokeWidth="2.4" />
        <text x="366" y="122" fill="#B45309" fontSize="11" fontWeight="bold" fontFamily={FONT}>Non-Competitive (lower Vmax)</text>
      </svg>
    ),
  },

  'bio-energy': {
    title: 'Photosynthesis ↔ Cellular Respiration & 10% Energy Pyramid',
    caption: 'Matter cycles continuously between chloroplasts and mitochondria, while ecosystem energy flows linearly with ~90% lost as heat per trophic level.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Photosynthesis respiration cycle and trophic energy pyramid">
        {/* Left: Chloroplast-Mitochondrion Cycle */}
        <g transform="translate(22, 22)">
          <rect x="44" y="12" width="168" height="44" rx="10" fill="#ECFDF5" stroke="#111" strokeWidth="2" />
          <text x="128" y="32" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Chloroplast (Photosynthesis)</text>
          <text x="128" y="47" textAnchor="middle" fill="#166534" fontSize="9.5" fontFamily={FONT}>Light + CO₂ + H₂O → Glucose + O₂</text>

          <rect x="44" y="126" width="168" height="44" rx="10" fill="#FEF3C7" stroke="#111" strokeWidth="2" />
          <text x="128" y="146" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Mitochondrion (Respiration)</text>
          <text x="128" y="161" textAnchor="middle" fill="#B45309" fontSize="9.5" fontFamily={FONT}>Glucose + O₂ → CO₂ + H₂O + ATP</text>

          <path d="M214 34 C244 58, 244 122, 214 146" fill="none" stroke="#111" strokeWidth="2" />
          <polygon points="212,148 220,141 222,150" fill="#111" />
          <text x="242" y="92" fill="#111" fontSize="10" fontWeight="bold" fontFamily={FONT}>O₂ + C₆H₁₂O₆</text>

          <path d="M42 146 C12 122, 12 58, 42 34" fill="none" stroke="#111" strokeWidth="2" />
          <polygon points="44,32 34,36 39,43" fill="#111" />
          <text x="2" y="92" fill="#111" fontSize="10" fontWeight="bold" fontFamily={FONT}>CO₂ + H₂O</text>
        </g>

        {/* Right: Trophic Energy Pyramid */}
        <g transform="translate(335, 22)">
          <polygon points="105,14 75,54 135,54" fill="#111" />
          <text x="105" y="44" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="bold" fontFamily={FONT}>10 kJ</text>
          <polygon points="75,56 50,96 160,96 135,56" fill="#444" stroke="#FFF" />
          <text x="105" y="81" textAnchor="middle" fill="#FFF" fontSize="10" fontWeight="bold" fontFamily={FONT}>2° Consumers · 100 kJ</text>
          <polygon points="50,98 25,138 185,138 160,98" fill="#D6D3CD" stroke="#111" />
          <text x="105" y="123" textAnchor="middle" fill="#111" fontSize="10" fontWeight="bold" fontFamily={FONT}>1° Consumers · 1,000 kJ</text>
          <polygon points="25,140 0,180 210,180 185,140" fill="#FAF9F6" stroke="#111" strokeWidth="1.6" />
          <text x="105" y="165" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Producers · 10,000 kJ</text>
        </g>
      </svg>
    ),
  },

  'bio-neuron': {
    title: 'Neuron Action Potential Membrane Graph',
    caption: 'Crossing threshold (−55 mV) opens voltage-gated Na⁺ channels (depolarization to +40 mV); K⁺ efflux restores resting potential (−70 mV).',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Action potential membrane potential versus time graph">
        <line x1="74" y1="20" x2="74" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="74" y1="184" x2="520" y2="184" stroke="#111" strokeWidth="2.2" />
        <text x="22" y="102" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 22 102)">Membrane Potential (mV)</text>
        <text x="296" y="206" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Time (ms)</text>

        {/* Reference levels */}
        <line x1="74" y1="42" x2="510" y2="42" stroke="#111" strokeOpacity="0.18" strokeDasharray="3 3" />
        <text x="66" y="46" textAnchor="end" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>+40</text>
        <line x1="74" y1="128" x2="510" y2="128" stroke="#B45309" strokeOpacity="0.55" strokeDasharray="5 4" />
        <text x="66" y="132" textAnchor="end" fill="#B45309" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>−55</text>
        <text x="66" y="152" textAnchor="end" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>−70</text>

        {/* Action potential waveform */}
        <path
          d="M74 148 L155 148 C176 148, 184 134, 194 128 C206 98, 224 42, 238 42 C254 42, 276 126, 294 166 C306 176, 326 164, 348 148 L508 148"
          fill="none"
          stroke="#111"
          strokeWidth="2.8"
        />
        <text x="118" y="140" textAnchor="middle" fill="#444" fontSize="10" fontWeight="bold" fontFamily={FONT}>Resting</text>
        <text x="184" y="88" textAnchor="end" fill="#1D4ED8" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Depolarization (Na⁺ in)</text>
        <text x="272" y="88" fill="#166534" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Repolarization (K⁺ out)</text>
        <text x="320" y="178" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="bold" fontFamily={FONT}>Refractory Undershoot</text>
      </svg>
    ),
  },

  'phys-mechanics': {
    title: 'Inclined Plane Free-Body Diagram & Velocity–Time Graph',
    caption: 'Resolve weight into mg sinθ (parallel) and mg cosθ (perpendicular); on a v–t graph, gradient equals acceleration and area equals displacement.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Inclined plane free-body diagram and velocity time graph">
        {/* Left: Inclined Plane */}
        <g transform="translate(24, 24)">
          <polygon points="18,162 232,162 232,68" fill="#FAF9F6" stroke="#111" strokeWidth="2" />
          <text x="68" y="154" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>θ</text>
          {/* Block */}
          <g transform="translate(136, 102) rotate(-23.5)">
            <rect x="-22" y="-22" width="44" height="24" rx="3" fill="#FFF" stroke="#111" strokeWidth="2" />
            {/* Normal Force N */}
            <line x1="0" y1="-22" x2="0" y2="-66" stroke="#1D4ED8" strokeWidth="2.4" />
            <polygon points="0,-72 -5,-62 5,-62" fill="#1D4ED8" />
            <text x="8" y="-58" fill="#1D4ED8" fontSize="11" fontWeight="bold" fontFamily={FONT}>N</text>
            {/* Friction */}
            <line x1="22" y1="-10" x2="58" y2="-10" stroke="#B45309" strokeWidth="2.2" />
            <polygon points="64,-10 54,-15 54,-5" fill="#B45309" />
            <text x="48" y="-17" fill="#B45309" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>f</text>
          </g>
          {/* Vertical mg */}
          <line x1="136" y1="100" x2="136" y2="156" stroke="#111" strokeWidth="2.4" />
          <polygon points="136,162 131,152 141,152" fill="#111" />
          <text x="144" y="152" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>mg</text>
          <text x="125" y="182" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Free-Body Force Resolution</text>
        </g>

        <line x1="286" y1="22" x2="286" y2="196" stroke="#111" strokeOpacity="0.15" />

        {/* Right: v-t Graph */}
        <g transform="translate(310, 24)">
          <line x1="30" y1="12" x2="30" y2="158" stroke="#111" strokeWidth="2" />
          <line x1="30" y1="158" x2="224" y2="158" stroke="#111" strokeWidth="2" />
          <polygon points="30,118 198,38 198,158 30,158" fill="#FEF3C7" fillOpacity="0.65" />
          <line x1="30" y1="118" x2="198" y2="38" stroke="#111" strokeWidth="2.8" />
          <text x="16" y="84" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 16 84)">v (m/s)</text>
          <text x="128" y="178" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Time t (s)</text>
          <text x="110" y="64" fill="#1D4ED8" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Slope = a = Δv/Δt</text>
          <text x="124" y="128" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Area = Displacement (s)</text>
        </g>
      </svg>
    ),
  },

  'phys-thermo': {
    title: 'Thermodynamic P–V Cycle Diagram',
    caption: 'The enclosed area inside a clockwise P–V cycle represents net mechanical work done by the gas (W = ∮ P dV).',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Thermodynamic P-V cycle diagram">
        <line x1="76" y1="22" x2="76" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="76" y1="184" x2="500" y2="184" stroke="#111" strokeWidth="2.2" />
        <text x="32" y="102" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 32 102)">Pressure (P)</text>
        <text x="288" y="206" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT}>Volume (V)</text>

        {/* Cycle loop */}
        <path
          d="M150 56 L360 56 C380 96, 415 128, 442 146 L150 146 Z"
          fill="#FEF3C7"
          fillOpacity="0.65"
          stroke="#111"
          strokeWidth="2.6"
        />
        <text x="275" y="110" textAnchor="middle" fill="#111" fontSize="12.5" fontWeight="bold" fontFamily={FONT}>Net Work Done = Area</text>
        <text x="255" y="46" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="bold" fontFamily={FONT}>Isobaric Expansion (Q in) →</text>
        <text x="415" y="96" fill="#B45309" fontSize="11" fontWeight="bold" fontFamily={FONT}>Adiabatic</text>
        <text x="285" y="164" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="bold" fontFamily={FONT}>← Isothermal / Isobaric Compression</text>
        <text x="140" y="106" textAnchor="end" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Isochoric ↑</text>
      </svg>
    ),
  },

  'phys-waves': {
    title: 'Transverse Wave & Standing Wave Harmonics',
    caption: 'Wavelength λ spans one full oscillation; amplitude A measures peak displacement from equilibrium (energy ∝ A²).',
    render: () => (
      <svg viewBox="0 0 560 215" className="w-full h-auto" role="img" aria-label="Transverse wave wavelength and amplitude diagram">
        <line x1="48" y1="108" x2="520" y2="108" stroke="#111" strokeOpacity="0.45" strokeDasharray="5 4" />
        <line x1="48" y1="26" x2="48" y2="190" stroke="#111" strokeWidth="2" />
        {/* Sine wave */}
        <path
          d="M48 108 C88 28, 128 28, 168 108 C208 188, 248 188, 288 108 C328 28, 368 28, 408 108 C448 188, 488 188, 518 128"
          fill="none"
          stroke="#111"
          strokeWidth="2.8"
        />
        {/* Standing wave reflection */}
        <path
          d="M48 108 C88 188, 128 188, 168 108 C208 28, 248 28, 288 108 C328 188, 368 188, 408 108 C448 28, 488 28, 518 88"
          fill="none"
          stroke="#1D4ED8"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        {/* Wavelength bracket */}
        <line x1="108" y1="36" x2="348" y2="36" stroke="#1D4ED8" strokeWidth="2" />
        <line x1="108" y1="30" x2="108" y2="48" stroke="#1D4ED8" strokeWidth="1.8" />
        <line x1="348" y1="30" x2="348" y2="48" stroke="#1D4ED8" strokeWidth="1.8" />
        <text x="228" y="28" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="bold" fontFamily={FONT}>Wavelength (λ)</text>

        {/* Amplitude */}
        <line x1="108" y1="108" x2="108" y2="50" stroke="#B45309" strokeWidth="2.2" />
        <text x="116" y="84" fill="#B45309" fontSize="12" fontWeight="bold" fontFamily={FONT}>Amplitude (A)</text>

        {/* Nodes */}
        {[48, 168, 288, 408].map((nx) => (
          <circle key={nx} cx={nx} cy="108" r="4.5" fill="#111" />
        ))}
        <text x="288" y="202" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>
          Nodes (N, zero displacement) · Antinodes (max displacement) · v = fλ
        </text>
      </svg>
    ),
  },

  'phys-fields': {
    title: 'Electric Dipole Field Lines & Circuit Law Schematic',
    caption: 'Field lines point away from positive charges toward negative charges; denser lines indicate stronger field strength E.',
    render: () => (
      <svg viewBox="0 0 560 215" className="w-full h-auto" role="img" aria-label="Electric field dipole and Ohm's law circuit">
        {/* Left: Electric Dipole */}
        <g transform="translate(22, 18)">
          <path d="M68 88 C98 44, 158 44, 188 88" fill="none" stroke="#111" strokeWidth="1.8" />
          <path d="M68 88 C98 132, 158 132, 188 88" fill="none" stroke="#111" strokeWidth="1.8" />
          <path d="M68 88 C100 18, 156 18, 188 88" fill="none" stroke="#111" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M68 88 C100 158, 156 158, 188 88" fill="none" stroke="#111" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="82" y1="88" x2="174" y2="88" stroke="#111" strokeWidth="2" />
          <polygon points="134,88 124,83 124,93" fill="#111" />
          <circle cx="68" cy="88" r="16" fill="#111" />
          <text x="68" y="93" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="bold" fontFamily={FONT}>+</text>
          <circle cx="188" cy="88" r="16" fill="#FFF" stroke="#111" strokeWidth="2.4" />
          <text x="188" y="93" textAnchor="middle" fill="#111" fontSize="16" fontWeight="bold" fontFamily={FONT}>−</text>
          <text x="128" y="182" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Electric Field (E = F/q)</text>
        </g>

        <line x1="278" y1="20" x2="278" y2="195" stroke="#111" strokeOpacity="0.15" />

        {/* Right: Circuit Schematic */}
        <g transform="translate(306, 28)">
          <rect x="34" y="24" width="176" height="106" fill="none" stroke="#111" strokeWidth="2.2" />
          {/* Battery */}
          <rect x="24" y="64" width="20" height="26" fill="#FAF9F6" />
          <line x1="20" y1="70" x2="48" y2="70" stroke="#111" strokeWidth="2.4" />
          <line x1="27" y1="82" x2="41" y2="82" stroke="#111" strokeWidth="4" />
          <text x="10" y="80" textAnchor="end" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>ε</text>
          {/* Resistor R1 */}
          <rect x="92" y="14" width="60" height="20" fill="#FFF" stroke="#111" strokeWidth="2" />
          <text x="122" y="28" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>R₁</text>
          {/* Resistor R2 */}
          <rect x="92" y="120" width="60" height="20" fill="#FFF" stroke="#111" strokeWidth="2" />
          <text x="122" y="134" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>R₂</text>
          <text x="122" y="80" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="bold" fontFamily={FONT}>V = IR · P = VI</text>
          <text x="122" y="172" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Kirchhoff Loop &amp; Ohm’s Law</text>
        </g>
      </svg>
    ),
  },

  'phys-quantum': {
    title: 'Atomic Photon Transitions & Exponential Half-Life Decay',
    caption: 'Discrete electron jumps emit photons of energy E = hf = hc/λ; radioactive nuclei decay exponentially by half every T½.',
    render: () => (
      <svg viewBox="0 0 560 215" className="w-full h-auto" role="img" aria-label="Atomic energy levels and half-life decay curve">
        {/* Left: Energy Levels */}
        <g transform="translate(24, 18)">
          {[
            { n: 'n = 4', y: 24 },
            { n: 'n = 3', y: 52 },
            { n: 'n = 2', y: 94 },
            { n: 'n = 1', y: 154 },
          ].map((lvl) => (
            <g key={lvl.n}>
              <line x1="48" y1={lvl.y} x2="210" y2={lvl.y} stroke="#111" strokeWidth="2.2" />
              <text x="40" y={lvl.y + 4} textAnchor="end" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>{lvl.n}</text>
            </g>
          ))}
          <line x1="126" y1="24" x2="126" y2="90" stroke="#1D4ED8" strokeWidth="2.4" />
          <polygon points="126,94 121,85 131,85" fill="#1D4ED8" />
          <text x="136" y="64" fill="#1D4ED8" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Photon hf = ΔE</text>
          <text x="126" y="182" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Discrete Energy Transitions</text>
        </g>

        <line x1="274" y1="20" x2="274" y2="195" stroke="#111" strokeOpacity="0.15" />

        {/* Right: Half-life decay */}
        <g transform="translate(298, 20)">
          <line x1="36" y1="12" x2="36" y2="158" stroke="#111" strokeWidth="2" />
          <line x1="36" y1="158" x2="236" y2="158" stroke="#111" strokeWidth="2" />
          <path d="M36 26 C72 86, 114 124, 230 150" fill="none" stroke="#111" strokeWidth="2.6" />
          <circle cx="36" cy="26" r="4" fill="#111" />
          <circle cx="96" cy="92" r="4" fill="#B45309" />
          <circle cx="156" cy="125" r="4" fill="#B45309" />
          <line x1="36" y1="92" x2="96" y2="92" stroke="#B45309" strokeDasharray="3 3" />
          <line x1="96" y1="92" x2="96" y2="158" stroke="#B45309" strokeDasharray="3 3" />
          <text x="28" y="30" textAnchor="end" fill="#111" fontSize="10" fontWeight="bold" fontFamily={FONT}>N₀</text>
          <text x="28" y="96" textAnchor="end" fill="#B45309" fontSize="10" fontWeight="bold" fontFamily={FONT}>N₀/2</text>
          <text x="96" y="172" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="bold" fontFamily={FONT}>T½</text>
          <text x="156" y="172" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="bold" fontFamily={FONT}>2T½</text>
          <text x="136" y="186" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>N(t) = N₀ e⁻λᵗ</text>
        </g>
      </svg>
    ),
  },

  'math-series': {
    title: 'Complex Argand Plane & Geometric Convergence',
    caption: 'A complex number z = a + bi has modulus r = √(a² + b²) and argument θ; geometric series converge when |r| < 1.',
    render: () => (
      <svg viewBox="0 0 560 215" className="w-full h-auto" role="img" aria-label="Argand plane complex vector diagram">
        <g transform="translate(50, 20)">
          <line x1="30" y1="150" x2="220" y2="150" stroke="#111" strokeWidth="2" />
          <line x1="56" y1="12" x2="56" y2="170" stroke="#111" strokeWidth="2" />
          <line x1="56" y1="150" x2="176" y2="54" stroke="#1D4ED8" strokeWidth="2.8" />
          <circle cx="176" cy="54" r="4.5" fill="#1D4ED8" />
          <line x1="176" y1="54" x2="176" y2="150" stroke="#111" strokeDasharray="4 3" />
          <text x="184" y="50" fill="#1D4ED8" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>z = a + bi</text>
          <text x="116" y="166" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Real (a = r cosθ)</text>
          <text x="208" y="106" textAnchor="middle" fill="#111" fontSize="10.5" fontFamily={FONT}>b = r sinθ</text>
          <text x="108" y="92" fill="#1D4ED8" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>r = |z|</text>
          <text x="86" y="142" fill="#B45309" fontSize="11" fontWeight="bold" fontFamily={FONT}>θ</text>
        </g>

        <line x1="292" y1="20" x2="292" y2="194" stroke="#111" strokeOpacity="0.15" />

        <g transform="translate(320, 26)">
          <rect x="0" y="12" width="208" height="142" rx="10" fill="#FAF9F6" stroke="#111" strokeWidth="1.6" />
          <text x="104" y="38" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT}>Geometric Sum to Infinity</text>
          {/* Decreasing bars */}
          {[96, 48, 24, 12, 6].map((h, i) => (
            <rect key={i} x={24 + i * 32} y={136 - h * 0.8} width="22" height={h * 0.8} rx="2" fill={i === 0 ? '#111' : '#D6D3CD'} stroke="#111" />
          ))}
          <text x="104" y="176" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>S∞ = u₁ / (1 − r)  (|r| &lt; 1)</text>
        </g>
      </svg>
    ),
  },

  'math-trig': {
    title: 'Unit Circle Mapped to Trigonometric Sine Wave',
    caption: 'The vertical y-coordinate of a point rotating at angle θ on the unit circle directly traces y = sin(θ).',
    render: () => (
      <svg viewBox="0 0 560 215" className="w-full h-auto" role="img" aria-label="Unit circle mapped to sine wave">
        {/* Unit Circle */}
        <g transform="translate(112, 108)">
          <line x1="-82" y1="0" x2="82" y2="0" stroke="#111" strokeWidth="1.6" />
          <line x1="0" y1="-82" x2="0" y2="82" stroke="#111" strokeWidth="1.6" />
          <circle r="66" fill="#FAF9F6" stroke="#111" strokeWidth="2.2" />
          <line x1="0" y1="0" x2="46.7" y2="-46.7" stroke="#1D4ED8" strokeWidth="2.6" />
          <line x1="46.7" y1="-46.7" x2="46.7" y2="0" stroke="#B45309" strokeWidth="2.2" />
          <circle cx="46.7" cy="-46.7" r="4.5" fill="#1D4ED8" />
          <text x="20" y="-6" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>θ</text>
          <text x="58" y="-22" fill="#B45309" fontSize="10" fontWeight="bold" fontFamily={FONT}>sinθ</text>
          <text x="0" y="96" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Unit Circle (r = 1)</text>
        </g>

        {/* Horizontal projection dashed line */}
        <line x1="159" y1="61" x2="275" y2="61" stroke="#B45309" strokeWidth="1.8" strokeDasharray="5 3" />

        {/* Sine Graph */}
        <g transform="translate(245, 108)">
          <line x1="0" y1="0" x2="290" y2="0" stroke="#111" strokeWidth="1.8" />
          <line x1="0" y1="-76" x2="0" y2="76" stroke="#111" strokeWidth="1.8" />
          <path d="M0 0 C35 -88, 95 -88, 130 0 C165 88, 225 88, 260 0" fill="none" stroke="#111" strokeWidth="2.8" />
          <circle cx="30" cy="-47" r="4.5" fill="#1D4ED8" />
          <text x="65" y="16" textAnchor="middle" fill="#555" fontSize="10" fontFamily={FONT}>π/2</text>
          <text x="130" y="16" textAnchor="middle" fill="#555" fontSize="10" fontFamily={FONT}>π</text>
          <text x="260" y="16" textAnchor="middle" fill="#555" fontSize="10" fontFamily={FONT}>2π</text>
          <text x="140" y="96" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>y = a sin(bx) + d</text>
        </g>
      </svg>
    ),
  },

  'math-stats': {
    title: 'Normal Distribution Bell Curve (68% – 95% – 99.7%)',
    caption: 'Symmetrical around mean μ; standardize any value with Z = (X − μ) / σ to compute exact tail probabilities.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Normal distribution bell curve with standard deviations">
        {/* Shaded ±1 sigma */}
        <path d="M210 176 L210 92 C238 42, 260 32, 280 32 C300 32, 322 42, 350 92 L350 176 Z" fill="#FEF3C7" fillOpacity="0.8" />
        {/* Full bell curve */}
        <path d="M56 176 C120 174, 158 158, 190 120 C222 76, 248 32, 280 32 C312 32, 338 76, 370 120 C402 158, 440 174, 504 176" fill="none" stroke="#111" strokeWidth="2.8" />
        <line x1="44" y1="176" x2="516" y2="176" stroke="#111" strokeWidth="2" />

        {/* Mean & sigma lines */}
        <line x1="280" y1="32" x2="280" y2="176" stroke="#111" strokeWidth="1.6" strokeDasharray="4 3" />
        <line x1="210" y1="92" x2="210" y2="176" stroke="#B45309" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="350" y1="92" x2="350" y2="176" stroke="#B45309" strokeWidth="1.5" strokeDasharray="3 3" />

        {[
          { x: 140, lbl: 'μ−2σ' },
          { x: 210, lbl: 'μ−1σ' },
          { x: 280, lbl: 'μ' },
          { x: 350, lbl: 'μ+1σ' },
          { x: 420, lbl: 'μ+2σ' },
        ].map((t) => (
          <text key={t.lbl} x={t.x} y="194" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>{t.lbl}</text>
        ))}

        <text x="280" y="128" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="bold" fontFamily={FONT}>68.3%</text>
        <text x="280" y="20" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>X ~ N(μ, σ²) · 95% within ±2σ</text>
      </svg>
    ),
  },

  'math-calculus': {
    title: 'Derivative Tangent Slope & Definite Integral Area',
    caption: 'Differentiation gives instantaneous rate of change (tangent slope f′(x)); integration accumulates exact signed area ∫ f(x) dx.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Derivative tangent line and definite integral shaded area">
        <line x1="60" y1="22" x2="60" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="60" y1="184" x2="516" y2="184" stroke="#111" strokeWidth="2.2" />

        {/* Shaded integral area from a to b */}
        <path d="M270 184 L270 86 C320 68, 370 58, 430 46 L430 184 Z" fill="#FEF3C7" fillOpacity="0.75" />
        <line x1="270" y1="86" x2="270" y2="184" stroke="#B45309" strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="430" y1="46" x2="430" y2="184" stroke="#B45309" strokeWidth="1.8" strokeDasharray="4 3" />

        {/* Curve f(x) */}
        <path d="M74 166 C135 152, 185 118, 270 86 C330 64, 385 56, 488 34" fill="none" stroke="#111" strokeWidth="2.8" />

        {/* Tangent line at x0 */}
        <line x1="115" y1="168" x2="265" y2="66" stroke="#1D4ED8" strokeWidth="2.4" />
        <circle cx="192" cy="116" r="5" fill="#1D4ED8" />
        <text x="178" y="96" textAnchor="end" fill="#1D4ED8" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Tangent Slope = f′(x₀)</text>

        <text x="350" y="132" textAnchor="middle" fill="#111" fontSize="12.5" fontWeight="bold" fontFamily={FONT}>Area = ∫ f(x) dx</text>
        <text x="270" y="200" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="bold" fontFamily={FONT}>a</text>
        <text x="430" y="200" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="bold" fontFamily={FONT}>b</text>
        <text x="490" y="28" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>y = f(x)</text>
      </svg>
    ),
  },

  'econ-micro': {
    title: 'Supply & Demand Equilibrium Shift & Welfare Surplus',
    caption: 'A leftward supply shift (e.g., indirect tax) raises equilibrium price from P₁ to P₂, lowers quantity Q₁ → Q₂, and creates deadweight loss.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Supply and demand shift diagram">
        <line x1="84" y1="22" x2="84" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="84" y1="184" x2="480" y2="184" stroke="#111" strokeWidth="2.2" />
        <text x="42" y="102" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 42 102)">Price ($)</text>
        <text x="282" y="206" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT}>Quantity (Q)</text>

        {/* Demand curve */}
        <line x1="126" y1="36" x2="438" y2="168" stroke="#111" strokeWidth="2.8" />
        <text x="446" y="172" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT}>D = MPB</text>

        {/* Supply S1 */}
        <line x1="142" y1="168" x2="424" y2="44" stroke="#111" strokeWidth="2.6" />
        <text x="432" y="46" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT}>S₁</text>

        {/* Shifted Supply S2 */}
        <line x1="112" y1="138" x2="360" y2="28" stroke="#1D4ED8" strokeWidth="2.4" strokeDasharray="6 3" />
        <text x="368" y="32" fill="#1D4ED8" fontSize="12" fontWeight="bold" fontFamily={FONT}>S₂ (+ tax)</text>

        {/* Equilibrium E1 & E2 */}
        <circle cx="282" cy="102" r="4.5" fill="#111" />
        <line x1="84" y1="102" x2="282" y2="102" stroke="#111" strokeOpacity="0.4" strokeDasharray="3 3" />
        <line x1="282" y1="102" x2="282" y2="184" stroke="#111" strokeOpacity="0.4" strokeDasharray="3 3" />
        <text x="74" y="106" textAnchor="end" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>P₁</text>
        <text x="282" y="198" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Q₁</text>

        <circle cx="242" cy="85" r="4.5" fill="#1D4ED8" />
        <line x1="84" y1="85" x2="242" y2="85" stroke="#1D4ED8" strokeOpacity="0.6" strokeDasharray="3 3" />
        <line x1="242" y1="85" x2="242" y2="184" stroke="#1D4ED8" strokeOpacity="0.6" strokeDasharray="3 3" />
        <text x="74" y="88" textAnchor="end" fill="#1D4ED8" fontSize="11" fontWeight="bold" fontFamily={FONT}>P₂</text>
        <text x="242" y="198" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="bold" fontFamily={FONT}>Q₂</text>

        {/* DWL triangle */}
        <polygon points="242,85 282,102 242,124" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
        <text x="206" y="128" textAnchor="end" fill="#B45309" fontSize="10" fontWeight="bold" fontFamily={FONT}>Welfare Loss</text>
      </svg>
    ),
  },

  'econ-macro': {
    title: 'Macroeconomic AD–AS Model (LRAS, SRAS & AD Shift)',
    caption: 'Rightward AD shift (AD₁ → AD₂) expands Real GDP (Y₁ → Y₂) while creating demand-pull inflationary pressure (PL₁ → PL₂).',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="AD-AS macroeconomic model">
        <line x1="84" y1="22" x2="84" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="84" y1="184" x2="486" y2="184" stroke="#111" strokeWidth="2.2" />
        <text x="36" y="102" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 36 102)">Price Level (PL)</text>
        <text x="284" y="206" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Real GDP (Y)</text>

        {/* LRAS */}
        <line x1="330" y1="24" x2="330" y2="184" stroke="#166534" strokeWidth="2.6" />
        <text x="330" y="18" textAnchor="middle" fill="#166534" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>LRAS (Yf)</text>

        {/* SRAS */}
        <line x1="130" y1="164" x2="432" y2="44" stroke="#111" strokeWidth="2.6" />
        <text x="440" y="48" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>SRAS</text>

        {/* AD1 & AD2 */}
        <line x1="136" y1="48" x2="366" y2="168" stroke="#111" strokeWidth="2.6" />
        <text x="372" y="172" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>AD₁</text>

        <line x1="202" y1="36" x2="432" y2="156" stroke="#1D4ED8" strokeWidth="2.4" strokeDasharray="6 3" />
        <text x="438" y="160" fill="#1D4ED8" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>AD₂</text>

        {/* Equilibria */}
        <circle cx="264" cy="112" r="4.5" fill="#111" />
        <circle cx="305" cy="92" r="4.5" fill="#1D4ED8" />
        <line x1="264" y1="112" x2="264" y2="184" stroke="#111" strokeDasharray="3 3" />
        <line x1="305" y1="92" x2="305" y2="184" stroke="#1D4ED8" strokeDasharray="3 3" />
        <text x="264" y="198" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Y₁</text>
        <text x="305" y="198" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Y₂</text>
      </svg>
    ),
  },

  'econ-trade': {
    title: 'International Trade Tariff Model',
    caption: 'A tariff lifts domestic price from Pw to Pw+t, boosting domestic output (Q₁→Q₂), cutting imports (Q₃−Q₂), and creating tariff revenue + deadweight loss.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="International trade tariff diagram">
        <line x1="78" y1="22" x2="78" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="78" y1="184" x2="490" y2="184" stroke="#111" strokeWidth="2.2" />
        <text x="34" y="102" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 34 102)">Price ($)</text>
        <text x="284" y="206" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Quantity</text>

        {/* Domestic S and D */}
        <line x1="110" y1="168" x2="390" y2="34" stroke="#111" strokeWidth="2.4" />
        <text x="398" y="38" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>S domestic</text>
        <line x1="138" y1="30" x2="458" y2="168" stroke="#111" strokeWidth="2.4" />
        <text x="462" y="172" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>D domestic</text>

        {/* World Price & Tariff Price */}
        <line x1="78" y1="138" x2="460" y2="138" stroke="#111" strokeWidth="2" />
        <text x="72" y="142" textAnchor="end" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Pw</text>
        <line x1="78" y1="108" x2="460" y2="108" stroke="#1D4ED8" strokeWidth="2.2" strokeDasharray="5 3" />
        <text x="72" y="112" textAnchor="end" fill="#1D4ED8" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Pw+t</text>

        {/* Tariff Revenue box */}
        <rect x="234" y="108" width="84" height="30" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
        <text x="276" y="127" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontWeight="bold" fontFamily={FONT}>Tariff Rev</text>

        {/* DWL triangles */}
        <polygon points="172,138 234,108 234,138" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.2" />
        <polygon points="318,108 318,138 388,138" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.2" />
        <text x="352" y="132" textAnchor="middle" fill="#B45309" fontSize="9.5" fontWeight="bold" fontFamily={FONT}>DWL</text>
      </svg>
    ),
  },

  'bm-breakeven': {
    title: 'Break-Even Chart & Margin of Safety',
    caption: 'Break-even output occurs where Total Revenue (TR) crosses Total Cost (TC). Every unit sold past BEQ builds the Margin of Safety.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Business break-even chart">
        <line x1="78" y1="22" x2="78" y2="184" stroke="#111" strokeWidth="2.2" />
        <line x1="78" y1="184" x2="500" y2="184" stroke="#111" strokeWidth="2.2" />
        <text x="30" y="102" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT} transform="rotate(-90 30 102)">Costs / Revenue ($)</text>
        <text x="290" y="206" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Output (Units)</text>

        {/* Profit & Loss shading */}
        <polygon points="78,184 78,134 274,106" fill="#FEE2E2" fillOpacity="0.5" />
        <polygon points="274,106 472,30 472,78" fill="#DCFCE7" fillOpacity="0.65" />

        {/* Fixed Cost line */}
        <line x1="78" y1="134" x2="472" y2="134" stroke="#555" strokeWidth="1.8" strokeDasharray="5 4" />
        <text x="478" y="138" fill="#555" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>FC</text>

        {/* Total Cost line */}
        <line x1="78" y1="134" x2="472" y2="78" stroke="#111" strokeWidth="2.6" />
        <text x="478" y="82" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>TC</text>

        {/* Total Revenue line */}
        <line x1="78" y1="184" x2="472" y2="30" stroke="#1D4ED8" strokeWidth="2.8" />
        <text x="478" y="34" fill="#1D4ED8" fontSize="11" fontWeight="bold" fontFamily={FONT}>TR</text>

        {/* Break-even point */}
        <circle cx="274" cy="106" r="5" fill="#111" />
        <line x1="274" y1="106" x2="274" y2="184" stroke="#111" strokeDasharray="3 3" />
        <text x="274" y="198" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>BEQ</text>

        {/* Margin of safety bracket */}
        <line x1="274" y1="168" x2="396" y2="168" stroke="#166534" strokeWidth="2.4" />
        <line x1="396" y1="158" x2="396" y2="184" stroke="#166534" strokeWidth="1.8" strokeDasharray="3 2" />
        <text x="335" y="162" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="bold" fontFamily={FONT}>Margin of Safety</text>
        <text x="415" y="64" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="bold" fontFamily={FONT}>Profit</text>
        <text x="148" y="148" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="bold" fontFamily={FONT}>Loss</text>
      </svg>
    ),
  },

  'bm-strategy': {
    title: 'Product Life Cycle & Ansoff Growth Matrix',
    caption: 'Align marketing mix and extension strategies to each life-cycle phase, and match growth risk across existing vs. new markets & products.',
    render: () => (
      <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="Product life cycle curve and Ansoff matrix">
        {/* Left: Product Life Cycle */}
        <g transform="translate(20, 22)">
          <line x1="30" y1="14" x2="30" y2="158" stroke="#111" strokeWidth="2" />
          <line x1="30" y1="158" x2="256" y2="158" stroke="#111" strokeWidth="2" />
          <path d="M32 152 C68 148, 92 78, 134 48 C168 32, 198 42, 246 112" fill="none" stroke="#111" strokeWidth="2.8" />
          <path d="M188 44 C210 38, 226 26, 250 22" fill="none" stroke="#166534" strokeWidth="2.2" strokeDasharray="5 3" />
          <text x="218" y="18" textAnchor="middle" fill="#166534" fontSize="9.5" fontWeight="bold" fontFamily={FONT}>Extension</text>
          <text x="58" y="174" textAnchor="middle" fill="#555" fontSize="9.5" fontFamily={FONT}>Intro</text>
          <text x="108" y="174" textAnchor="middle" fill="#555" fontSize="9.5" fontFamily={FONT}>Growth</text>
          <text x="166" y="174" textAnchor="middle" fill="#555" fontSize="9.5" fontFamily={FONT}>Maturity</text>
          <text x="224" y="174" textAnchor="middle" fill="#555" fontSize="9.5" fontFamily={FONT}>Decline</text>
          <text x="142" y="190" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Product Life Cycle</text>
        </g>

        <line x1="292" y1="20" x2="292" y2="196" stroke="#111" strokeOpacity="0.15" />

        {/* Right: Ansoff 2x2 Grid */}
        <g transform="translate(316, 28)">
          <text x="108" y="10" textAnchor="middle" fill="#555" fontSize="10" fontWeight="bold" fontFamily={FONT}>Existing Product   |   New Product</text>
          <rect x="8" y="20" width="100" height="62" fill="#ECFDF5" stroke="#111" strokeWidth="1.6" />
          <text x="58" y="48" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Market Penetration</text>
          <text x="58" y="64" textAnchor="middle" fill="#166534" fontSize="9.5" fontFamily={FONT}>Lowest Risk</text>

          <rect x="108" y="20" width="100" height="62" fill="#FEF3C7" stroke="#111" strokeWidth="1.6" />
          <text x="158" y="48" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Product Dev.</text>
          <text x="158" y="64" textAnchor="middle" fill="#B45309" fontSize="9.5" fontFamily={FONT}>Medium Risk</text>

          <rect x="8" y="82" width="100" height="62" fill="#FEF3C7" stroke="#111" strokeWidth="1.6" />
          <text x="58" y="110" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Market Dev.</text>
          <text x="58" y="126" textAnchor="middle" fill="#B45309" fontSize="9.5" fontFamily={FONT}>Medium Risk</text>

          <rect x="108" y="82" width="100" height="62" fill="#FEE2E2" stroke="#111" strokeWidth="1.6" />
          <text x="158" y="110" textAnchor="middle" fill="#111" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Diversification</text>
          <text x="158" y="126" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontFamily={FONT}>Highest Risk</text>

          <text x="108" y="172" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Ansoff Growth Matrix</text>
        </g>
      </svg>
    ),
  },

  'psych-memory': {
    title: 'Multi-Store Memory Model (Atkinson & Shiffrin)',
    caption: 'Information passes from Sensory Register via selective attention into Short-Term Memory; rehearsal encodes it into Long-Term Memory.',
    render: () => (
      <svg viewBox="0 0 560 205" className="w-full h-auto" role="img" aria-label="Multi-Store Model of Memory diagram">
        {[
          { x: 24, title: 'Sensory Register', sub: 'Duration: < 1 sec', cap: 'Modality-specific', fill: '#FAF9F6' },
          { x: 204, title: 'Short-Term Memory', sub: 'Duration: 15–30 sec', cap: 'Capacity: 7 ± 2 items', fill: '#FEF3C7' },
          { x: 384, title: 'Long-Term Memory', sub: 'Duration: Potentially ∞', cap: 'Capacity: Unlimited', fill: '#FAF9F6' },
        ].map((box) => (
          <g key={box.title} transform={`translate(${box.x}, 54)`}>
            <rect width="152" height="92" rx="10" fill={box.fill} stroke="#111" strokeWidth="2" />
            <text x="76" y="28" textAnchor="middle" fill="#111" fontSize="12" fontWeight="bold" fontFamily={FONT}>{box.title}</text>
            <text x="76" y="52" textAnchor="middle" fill="#111" fontSize="10.5" fontFamily={FONT}>{box.sub}</text>
            <text x="76" y="72" textAnchor="middle" fill="#555" fontSize="10" fontFamily={FONT}>{box.cap}</text>
          </g>
        ))}

        {/* Attention arrow */}
        <line x1="176" y1="100" x2="198" y2="100" stroke="#111" strokeWidth="2.2" />
        <polygon points="204,100 195,95 195,105" fill="#111" />
        <text x="190" y="42" textAnchor="middle" fill="#1D4ED8" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Attention</text>

        {/* Rehearsal & Retrieval arrows */}
        <line x1="356" y1="86" x2="378" y2="86" stroke="#111" strokeWidth="2.2" />
        <polygon points="384,86 375,81 375,91" fill="#111" />
        <text x="370" y="42" textAnchor="middle" fill="#166534" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Encoding</text>

        <line x1="384" y1="116" x2="362" y2="116" stroke="#111" strokeWidth="2" strokeDasharray="4 2" />
        <polygon points="356,116 365,111 365,121" fill="#111" />
        <text x="370" y="166" textAnchor="middle" fill="#555" fontSize="10" fontWeight="bold" fontFamily={FONT}>Retrieval</text>

        {/* Rehearsal loop on STM */}
        <path d="M248 54 C248 24, 312 24, 312 54" fill="none" stroke="#B45309" strokeWidth="2" />
        <polygon points="312,54 307,46 317,46" fill="#B45309" />
        <text x="280" y="20" textAnchor="middle" fill="#B45309" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Maintenance Rehearsal</text>
      </svg>
    ),
  },

  'hist-causation': {
    title: 'Historical Causation Chain & OPCVL Evaluation Lens',
    caption: 'Top IB History essays weigh structural long-term causes against short-term catalysts and test every source through Origin, Purpose, Content, Value & Limitations.',
    render: () => (
      <svg viewBox="0 0 560 205" className="w-full h-auto" role="img" aria-label="Historical causation chain and OPCVL diagram">
        {[
          { x: 18, step: 'Long-Term', desc: 'Structural & ideological roots', fill: '#FAF9F6' },
          { x: 152, step: 'Short-Term', desc: 'Escalating crises & alliances', fill: '#FEF3C7' },
          { x: 286, step: 'Trigger Event', desc: 'Immediate catalyst / turning pt', fill: '#111', dark: true },
          { x: 420, step: 'Consequence', desc: 'Continuity vs. lasting change', fill: '#FAF9F6' },
        ].map((node, i) => (
          <g key={node.step} transform={`translate(${node.x}, 32)`}>
            <rect width="120" height="78" rx="10" fill={node.fill} stroke="#111" strokeWidth="2" />
            <text x="60" y="32" textAnchor="middle" fill={node.dark ? '#FFF' : '#111'} fontSize="12" fontWeight="bold" fontFamily={FONT}>{node.step}</text>
            <text x="60" y="54" textAnchor="middle" fill={node.dark ? '#E5E7EB' : '#444'} fontSize="9.5" fontFamily={FONT}>{node.desc}</text>
            {i < 3 && (
              <>
                <line x1="120" y1="39" x2="131" y2="39" stroke="#111" strokeWidth="2.2" />
                <polygon points="134,39 127,35 127,43" fill="#111" />
              </>
            )}
          </g>
        ))}

        {/* OPCVL bar */}
        <rect x="40" y="134" width="480" height="48" rx="10" fill="#FAF9F6" stroke="#111" strokeWidth="1.6" />
        <text x="280" y="154" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>
          Paper 1 Source Evaluation: Origin · Purpose · Content → Value &amp; Limitations
        </text>
        <text x="280" y="172" textAnchor="middle" fill="#555" fontSize="10" fontFamily={FONT}>
          Weigh multiple historian perspectives (historiography) to reach Band 7 synthesis.
        </text>
      </svg>
    ),
  },

  'lang-rhetoric': {
    title: 'Rhetorical Triangle & IB Text-Type Communication Model',
    caption: 'Every high-scoring Paper 1 response aligns Writer persona, Audience register, Purpose, and authentic Text-Type conventions.',
    render: () => (
      <svg viewBox="0 0 560 215" className="w-full h-auto" role="img" aria-label="Rhetorical triangle and IB text-type model">
        {/* Triangle */}
        <polygon points="280,32 138,168 422,168" fill="#FAF9F6" stroke="#111" strokeWidth="2.4" strokeLinejoin="round" />
        {/* Center Circle */}
        <circle cx="280" cy="122" r="38" fill="#FEF3C7" stroke="#111" strokeWidth="2" />
        <text x="280" y="118" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Text Type &amp;</text>
        <text x="280" y="133" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Register</text>

        {/* Vertices */}
        <rect x="218" y="10" width="124" height="30" rx="8" fill="#111" />
        <text x="280" y="29" textAnchor="middle" fill="#FFF" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Author / Persona</text>

        <rect x="44" y="156" width="134" height="34" rx="8" fill="#FFF" stroke="#111" strokeWidth="2" />
        <text x="111" y="177" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Target Audience</text>

        <rect x="382" y="156" width="134" height="34" rx="8" fill="#FFF" stroke="#111" strokeWidth="2" />
        <text x="449" y="177" textAnchor="middle" fill="#111" fontSize="11.5" fontWeight="bold" fontFamily={FONT}>Purpose &amp; Context</text>

        <text x="172" y="96" textAnchor="end" fill="#1D4ED8" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Tone &amp; Pronouns</text>
        <text x="388" y="96" fill="#166534" fontSize="10.5" fontWeight="bold" fontFamily={FONT}>Stylistic Choices</text>
      </svg>
    ),
  },

  'va-process': {
    title: 'IB Visual Arts Iterative Studio Process Cycle',
    caption: 'Band 7 Process Portfolios document continuous creative cycles—linking artist research, material experiments, critique, and curatorial resolution.',
    render: () => (
      <svg viewBox="0 0 560 210" className="w-full h-auto" role="img" aria-label="Visual Arts studio process cycle">
        <circle cx="280" cy="105" r="64" fill="none" stroke="#111" strokeWidth="2" strokeDasharray="6 4" />
        {[
          { x: 214, y: 16, label: '1. Cultural Inquiry', sub: 'Artist & context study' },
          { x: 356, y: 84, label: '2. Experimentation', sub: 'Media & technique trials' },
          { x: 214, y: 156, label: '3. Critical Reflection', sub: 'Annotate failures & pivots' },
          { x: 64, y: 84, label: '4. Curatorial Resolution', sub: 'Cohesive exhibition work' },
        ].map((item) => (
          <g key={item.label} transform={`translate(${item.x}, ${item.y})`}>
            <rect width="136" height="44" rx="10" fill="#FAF9F6" stroke="#111" strokeWidth="2" />
            <text x="68" y="20" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>{item.label}</text>
            <text x="68" y="34" textAnchor="middle" fill="#555" fontSize="9.5" fontFamily={FONT}>{item.sub}</text>
          </g>
        ))}
        <text x="280" y="109" textAnchor="middle" fill="#111" fontSize="11" fontWeight="bold" fontFamily={FONT}>Iterative Loop</text>
      </svg>
    ),
  },
};

export function resolveDiagramKey(subjectId: string, topicId: string, lessonTitle: string): DiagramKey {
  const t = topicId.toLowerCase();
  const title = lessonTitle.toLowerCase();

  if (subjectId === 'chemistry') {
    if (t.startsWith('chem-s1')) return 'chem-atomic';
    if (t.startsWith('chem-s2')) return 'chem-bonding';
    if (t.startsWith('chem-s3')) return 'chem-periodic';
    if (t.startsWith('chem-r1')) return 'chem-enthalpy';
    if (t.startsWith('chem-r2')) return 'chem-kinetics';
    if (t.startsWith('chem-r3')) return 'chem-acid-redox';
    return 'chem-enthalpy';
  }
  if (subjectId === 'biology') {
    if (
      title.includes('dna') ||
      title.includes('rna') ||
      title.includes('transcription') ||
      title.includes('translation') ||
      title.includes('gene') ||
      title.includes('mutation') ||
      title.includes('replication') ||
      title.includes('inherit') ||
      title.includes('nucleic')
    ) {
      return 'bio-dna';
    }
    if (
      title.includes('enzyme') ||
      title.includes('inhibitor') ||
      title.includes('metabolism') ||
      title.includes('catalys') ||
      title.includes('protein') ||
      title.includes('active site')
    ) {
      return 'bio-enzyme';
    }
    if (
      title.includes('photosynthesis') ||
      title.includes('respiration') ||
      title.includes('ecosystem') ||
      title.includes('trophic') ||
      title.includes('carbon') ||
      title.includes('energy') ||
      title.includes('atp')
    ) {
      return 'bio-energy';
    }
    if (
      title.includes('neuron') ||
      title.includes('synapse') ||
      title.includes('homeostasis') ||
      title.includes('hormone') ||
      title.includes('nervous') ||
      title.includes('immune') ||
      title.includes('reflex') ||
      title.includes('signalling') ||
      title.includes('signaling')
    ) {
      return 'bio-neuron';
    }
    if (t.startsWith('bio-4')) return 'bio-dna';
    if (t.startsWith('bio-3')) return 'bio-energy';
    if (t.startsWith('bio-2')) return 'bio-enzyme';
    return 'bio-cell';
  }
  if (subjectId === 'physics') {
    if (t.startsWith('phys-1') || t.startsWith('phys-a')) return 'phys-mechanics';
    if (t.startsWith('phys-2') || t.startsWith('phys-b')) return 'phys-thermo';
    if (t.startsWith('phys-3') || t.startsWith('phys-c')) return 'phys-waves';
    if (t.startsWith('phys-4') || t.startsWith('phys-d')) return 'phys-fields';
    return 'phys-quantum';
  }
  if (subjectId === 'math-aa') {
    if (t.startsWith('math-1')) return 'math-series';
    if (t.startsWith('math-2') || t.startsWith('math-3')) return 'math-trig';
    if (t.startsWith('math-4')) return 'math-stats';
    return 'math-calculus';
  }
  if (subjectId === 'economics') {
    if (t.startsWith('econ-1') || t.startsWith('econ-2')) return 'econ-micro';
    if (t.startsWith('econ-3')) return 'econ-macro';
    return 'econ-trade';
  }
  if (subjectId === 'business-management') {
    if (t.startsWith('bm-3') || t.startsWith('bm-5') || title.includes('break-even') || title.includes('cash')) return 'bm-breakeven';
    return 'bm-strategy';
  }
  if (subjectId === 'psychology') return 'psych-memory';
  if (subjectId === 'history') return 'hist-causation';
  if (subjectId === 'visual-arts') return 'va-process';
  return 'lang-rhetoric';
}

interface LessonDiagramProps {
  subjectId: string;
  topicId: string;
  lessonTitle: string;
  formulasOrFrameworks?: DojoFormulaOrFramework[];
  showModelFlow?: boolean;
  className?: string;
}

/**
 * Crisp, textbook-style annotated SVG visual diagram & dynamic model blueprint for IB lessons.
 */
export function LessonDiagram({
  subjectId,
  topicId,
  lessonTitle,
  formulasOrFrameworks = [],
  showModelFlow = false,
  className = '',
}: LessonDiagramProps) {
  const key = resolveDiagramKey(subjectId, topicId, lessonTitle);
  const meta = DIAGRAMS[key];
  const primaryModel = formulasOrFrameworks[0];

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Visual Subject Diagram Card */}
      <figure className="rounded-2xl border-2 border-indigo-100 bg-white overflow-hidden shadow-xs">
        <div className="px-4 py-2.5 bg-indigo-50/75 border-b border-indigo-100 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-indigo-950">Visual Diagram · {meta.title}</span>
          <span className="text-[11px] font-semibold text-indigo-600">IB Conceptual Model</span>
        </div>
        <div className="p-4 sm:p-5 bg-white">{meta.render()}</div>
        <figcaption className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 text-xs text-slate-700 leading-relaxed">
          {meta.caption}
        </figcaption>
      </figure>

      {/* Dynamic Formula / Conceptual Model Flow Blueprint (when teaching models) */}
      {showModelFlow && primaryModel && (
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/45 p-4 sm:p-5">
          <p className="text-xs font-bold text-indigo-950 mb-3">
            Model Blueprint · How to Use {primaryModel.label}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
            <div className="p-3.5 rounded-xl bg-sky-50/80 border border-sky-200">
              <p className="text-[11px] font-bold text-sky-700">1. Given / Context</p>
              <p className="mt-1 text-xs font-bold text-slate-900 leading-snug">{lessonTitle}</p>
              <p className="mt-1 text-[11px] text-slate-600 leading-relaxed">
                Identify known variables, axes, or command terms from the question.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-indigo-600 text-white border border-indigo-600 shadow-xs">
              <p className="text-[11px] font-bold text-indigo-200">2. Governing Model</p>
              <p className="mt-1 text-xs sm:text-sm font-bold leading-snug font-mono">
                {primaryModel.expression}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200">
              <p className="text-[11px] font-bold text-emerald-700">3. Exam Justification</p>
              <p className="mt-1 text-xs text-slate-800 leading-relaxed">{primaryModel.note}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
