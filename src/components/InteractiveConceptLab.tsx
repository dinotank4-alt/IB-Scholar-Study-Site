import { useState } from 'react';
import { LanguageLearningCoach } from './LanguageLearningCoach';

export type InteractiveLabId =
  | 'nuclear-atom'
  | 'mass-spec'
  | 'ideal-gas'
  | 'ped-tax'
  | 'bohr-shift'
  | 'shm-wave'
  | 'derivative-tangent'
  | 'break-even'
  | 'french-coach'
  | 'mandarin-coach'
  | 'spanish-coach';

const ELEMENT_SYMBOLS: Record<number, { symbol: string; name: string }> = {
  1: { symbol: 'H', name: 'Hydrogen' },
  2: { symbol: 'He', name: 'Helium' },
  3: { symbol: 'Li', name: 'Lithium' },
  4: { symbol: 'Be', name: 'Beryllium' },
  5: { symbol: 'B', name: 'Boron' },
  6: { symbol: 'C', name: 'Carbon' },
  7: { symbol: 'N', name: 'Nitrogen' },
  8: { symbol: 'O', name: 'Oxygen' },
  9: { symbol: 'F', name: 'Fluorine' },
  10: { symbol: 'Ne', name: 'Neon' },
  11: { symbol: 'Na', name: 'Sodium' },
  12: { symbol: 'Mg', name: 'Magnesium' },
};

const SVG_FONT = '"Plus Jakarta Sans", system-ui, sans-serif';

function NuclearAtomLab() {
  const [protons, setProtons] = useState(6);
  const [neutrons, setNeutrons] = useState(6);
  const [electrons, setElectrons] = useState(6);

  const element = ELEMENT_SYMBOLS[protons] ?? { symbol: 'X', name: 'Element' };
  const massNumber = protons + neutrons;
  const charge = protons - electrons;
  const chargeLabel =
    charge === 0 ? 'Neutral atom' : charge > 0 ? `+${charge} Cation` : `${charge} Anion`;
  const formattedCharge =
    charge === 0
      ? ''
      : charge === 1
      ? '+'
      : charge === -1
      ? '−'
      : charge > 0
      ? `${charge}+`
      : `${Math.abs(charge)}−`;

  const innerShell = Math.min(2, electrons);
  const outerShell = Math.max(0, Math.min(8, electrons - 2));
  const thirdShell = Math.max(0, electrons - 10);

  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <p className="text-xs font-bold text-indigo-600">
            Interactive Concept Lab
          </p>
          <h5 className="text-base font-bold text-slate-900 mt-0.5">
            Nuclear Atom &amp; Nuclide Notation Builder
          </h5>
        </div>
        <span className="text-xs font-bold text-slate-900 tabular-nums">
          {element.name}-{massNumber} · {chargeLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-5 items-center">
        {/* Visual Atom + AZX Notation */}
        <div className="md:col-span-5 flex flex-col items-center justify-center bg-white border border-slate-200 rounded-lg p-5">
          <svg
            viewBox="0 0 180 180"
            className="w-40 h-40"
            role="img"
            aria-label={`${element.name} atom diagram with ${protons} protons, ${neutrons} neutrons, and ${electrons} electrons`}
          >
            <circle cx="90" cy="90" r="34" fill="none" stroke="#A3A3A3" strokeWidth="1.2" />
            {outerShell > 0 && (
              <circle cx="90" cy="90" r="56" fill="none" stroke="#A3A3A3" strokeWidth="1.2" />
            )}
            {thirdShell > 0 && (
              <circle cx="90" cy="90" r="76" fill="none" stroke="#A3A3A3" strokeWidth="1.2" />
            )}
            {/* Nucleus */}
            <circle cx="90" cy="90" r="18" fill="#000000" />
            <text
              x="90"
              y="88"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontFamily={SVG_FONT}
              fontWeight="700"
            >
              {protons}p+
            </text>
            <text
              x="90"
              y="100"
              textAnchor="middle"
              fill="#D4D4D4"
              fontSize="8.5"
              fontFamily={SVG_FONT}
            >
              {neutrons}n0
            </text>

            {/* Shell 1 electrons */}
            {Array.from({ length: innerShell }).map((_, i) => {
              const angle = (i * Math.PI * 2) / Math.max(innerShell, 1) - Math.PI / 2;
              return (
                <circle
                  key={`s1-${i}`}
                  cx={90 + 34 * Math.cos(angle)}
                  cy={90 + 34 * Math.sin(angle)}
                  r="4"
                  fill="#000000"
                />
              );
            })}
            {/* Shell 2 electrons */}
            {Array.from({ length: outerShell }).map((_, i) => {
              const angle = (i * Math.PI * 2) / Math.max(outerShell, 1) - Math.PI / 2;
              return (
                <circle
                  key={`s2-${i}`}
                  cx={90 + 56 * Math.cos(angle)}
                  cy={90 + 56 * Math.sin(angle)}
                  r="4"
                  fill="#404040"
                />
              );
            })}
            {/* Shell 3 electrons */}
            {Array.from({ length: thirdShell }).map((_, i) => {
              const angle = (i * Math.PI * 2) / Math.max(thirdShell, 1) - Math.PI / 2;
              return (
                <circle
                  key={`s3-${i}`}
                  cx={90 + 76 * Math.cos(angle)}
                  cy={90 + 76 * Math.sin(angle)}
                  r="4"
                  fill="#737373"
                />
              );
            })}
          </svg>

          <div className="mt-3 flex items-center gap-1 text-slate-900">
            <div className="flex flex-col text-right text-xs leading-tight text-neutral-700 pr-0.5 tabular-nums">
              <span title="Mass Number (A)">{massNumber}</span>
              <span title="Atomic Number (Z)">{protons}</span>
            </div>
            <span className="text-3xl font-bold leading-none">{element.symbol}</span>
            {formattedCharge && (
              <span className="text-sm font-bold text-slate-900 self-start -mt-1">
                {formattedCharge}
              </span>
            )}
          </div>
          <p className="text-[11px] text-neutral-700 mt-1.5 text-center">
            Mass Number A = {massNumber} · Atomic Number Z = {protons}
          </p>
        </div>

        {/* Sliders */}
        <div className="md:col-span-7 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-900">
              <label htmlFor="lab-protons">Protons (Z — defines element identity)</label>
              <span className="tabular-nums">{protons} p⁺</span>
            </div>
            <input
              id="lab-protons"
              type="range"
              min={1}
              max={12}
              value={protons}
              onChange={(e) => setProtons(Number(e.target.value))}
              className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-900">
              <label htmlFor="lab-neutrons">Neutrons (N — creates isotopes)</label>
              <span className="tabular-nums">{neutrons} n⁰</span>
            </div>
            <input
              id="lab-neutrons"
              type="range"
              min={0}
              max={14}
              value={neutrons}
              onChange={(e) => setNeutrons(Number(e.target.value))}
              className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-900">
              <label htmlFor="lab-electrons">Electrons (e⁻ — determines net ionic charge)</label>
              <span className="tabular-nums">{electrons} e⁻</span>
            </div>
            <input
              id="lab-electrons"
              type="range"
              min={0}
              max={14}
              value={electrons}
              onChange={(e) => setElectrons(Number(e.target.value))}
              className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
            />
          </div>

          <p className="text-xs text-slate-900 pt-2 border-t border-slate-200/80 leading-relaxed">
            Changing neutrons alters mass number <strong className="font-bold">A</strong> (creating
            a different isotope of {element.name}) while chemical reactivity remains virtually
            unchanged because electron configuration stays identical.
          </p>
        </div>
      </div>
    </div>
  );
}

function MassSpecLab() {
  const [abundanceCl35, setAbundanceCl35] = useState(75.8);
  const abundanceCl37 = Number((100 - abundanceCl35).toFixed(1));
  const ar = (35 * abundanceCl35 + 37 * abundanceCl37) / 100;

  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <p className="text-xs font-bold text-indigo-600">
            Interactive Concept Lab
          </p>
          <h5 className="text-base font-bold text-slate-900 mt-0.5">
            Mass Spectrometry &amp; Relative Atomic Mass (A_r) Simulator
          </h5>
        </div>
        <span className="text-sm font-bold text-slate-900 tabular-nums">A_r = {ar.toFixed(2)}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-5 items-center">
        {/* Live Mass Spectrum Bar Chart */}
        <div className="md:col-span-6 bg-white border border-slate-200 rounded-lg p-4">
          <p className="text-[11px] font-bold text-neutral-700 mb-2">
            Simulated Chlorine Mass Spectrum (% Abundance vs. m/z)
          </p>
          <svg
            viewBox="0 0 240 130"
            className="w-full h-32"
            role="img"
            aria-label="Simulated chlorine mass spectrum"
          >
            <line x1="32" y1="105" x2="225" y2="105" stroke="#525252" strokeWidth="1.2" />
            <line x1="32" y1="15" x2="32" y2="105" stroke="#525252" strokeWidth="1.2" />
            {/* 35Cl Peak */}
            <rect
              x="80"
              y={105 - abundanceCl35 * 0.85}
              width="26"
              height={abundanceCl35 * 0.85}
              fill="#000000"
              rx="1"
            />
            <text
              x="93"
              y={Math.max(12, 99 - abundanceCl35 * 0.85)}
              textAnchor="middle"
              fontSize="9.5"
              fill="#000000"
              fontFamily={SVG_FONT}
            >
              {abundanceCl35.toFixed(1)}%
            </text>
            <text x="93" y="120" textAnchor="middle" fontSize="10" fill="#000000" fontFamily={SVG_FONT}>
              35
            </text>
            {/* 37Cl Peak */}
            <rect
              x="154"
              y={105 - abundanceCl37 * 0.85}
              width="26"
              height={abundanceCl37 * 0.85}
              fill="#525252"
              rx="1"
            />
            <text
              x="167"
              y={Math.max(12, 99 - abundanceCl37 * 0.85)}
              textAnchor="middle"
              fontSize="9.5"
              fill="#000000"
              fontFamily={SVG_FONT}
            >
              {abundanceCl37.toFixed(1)}%
            </text>
            <text x="167" y="120" textAnchor="middle" fontSize="10" fill="#000000" fontFamily={SVG_FONT}>
              37
            </text>
            <text x="215" y="120" textAnchor="end" fontSize="9" fill="#404040" fontFamily={SVG_FONT}>
              m/z
            </text>
          </svg>
        </div>

        <div className="md:col-span-6 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-900">
              <label htmlFor="lab-cl35">³⁵Cl Abundance (Natural = 75.8%)</label>
              <span className="tabular-nums">{abundanceCl35.toFixed(1)}%</span>
            </div>
            <input
              id="lab-cl35"
              type="range"
              min={0}
              max={100}
              step={0.1}
              value={abundanceCl35}
              onChange={(e) => setAbundanceCl35(Number(e.target.value))}
              className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
            />
          </div>

          <div className="bg-white border border-slate-200 rounded-md p-3 text-xs text-slate-900 space-y-1 tabular-nums">
            <p>
              A_r = [(35 × {abundanceCl35.toFixed(1)}) + (37 × {abundanceCl37.toFixed(1)})] / 100
            </p>
            <p className="font-bold text-slate-900">= {ar.toFixed(2)} (Natural Cl = 35.45)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IdealGasLab() {
  const [moles, setMoles] = useState(1.0);
  const [tempK, setTempK] = useState(298);
  const [volDm3, setVolDm3] = useState(24.8);
  const pressureKpa = (moles * 8.314 * tempK) / volDm3;

  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <p className="text-xs font-bold text-indigo-600">
            Interactive Concept Lab
          </p>
          <h5 className="text-base font-bold text-slate-900 mt-0.5">
            Ideal Gas Equation (PV = nRT) Live Explorer
          </h5>
        </div>
        <span className="text-sm font-bold text-slate-900 tabular-nums">
          P = {pressureKpa.toFixed(1)} kPa
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-900">
            <label htmlFor="gas-n">Moles (n)</label>
            <span className="tabular-nums">{moles.toFixed(1)} mol</span>
          </div>
          <input
            id="gas-n"
            type="range"
            min={0.5}
            max={4.0}
            step={0.1}
            value={moles}
            onChange={(e) => setMoles(Number(e.target.value))}
            className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-900">
            <label htmlFor="gas-t">Temperature (T)</label>
            <span className="tabular-nums">
              {tempK} K ({(tempK - 273.15).toFixed(0)}°C)
            </span>
          </div>
          <input
            id="gas-t"
            type="range"
            min={150}
            max={600}
            step={5}
            value={tempK}
            onChange={(e) => setTempK(Number(e.target.value))}
            className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-900">
            <label htmlFor="gas-v">Volume (V)</label>
            <span className="tabular-nums">{volDm3.toFixed(1)} dm³</span>
          </div>
          <input
            id="gas-v"
            type="range"
            min={5}
            max={50}
            step={0.5}
            value={volDm3}
            onChange={(e) => setVolDm3(Number(e.target.value))}
            className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
          />
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-900 leading-relaxed">
        Notice: when P is in <strong className="font-bold">kPa</strong> and V is in{' '}
        <strong className="font-bold">dm³</strong>, the 10³ factors cancel so P × V = n × 8.314 × T
        directly. Real gases deviate most when T drops low and P climbs high.
      </p>
    </div>
  );
}

function PedTaxLab() {
  const [pedMag, setPedMag] = useState(0.4);
  const [pes, setPes] = useState(1.2);

  const consumerShare = Math.round((pes / (pedMag + pes)) * 100);
  const producerShare = 100 - consumerShare;

  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <p className="text-xs font-bold text-indigo-600">
            Interactive Concept Lab
          </p>
          <h5 className="text-base font-bold text-slate-900 mt-0.5">
            Indirect Tax Incidence Split (|PED| vs. PES)
          </h5>
        </div>
        <span className="text-xs font-bold text-slate-900 tabular-nums">
          Consumers {consumerShare}% · Producers {producerShare}%
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-900">
            <label htmlFor="lab-ped">Demand Elasticity |PED|</label>
            <span className="tabular-nums">
              {pedMag.toFixed(1)} ({pedMag < 1 ? 'Inelastic' : pedMag > 1 ? 'Elastic' : 'Unit'})
            </span>
          </div>
          <input
            id="lab-ped"
            type="range"
            min={0.1}
            max={3.0}
            step={0.1}
            value={pedMag}
            onChange={(e) => setPedMag(Number(e.target.value))}
            className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-900">
            <label htmlFor="lab-pes">Supply Elasticity PES</label>
            <span className="tabular-nums">
              {pes.toFixed(1)} ({pes < 1 ? 'Inelastic' : pes > 1 ? 'Elastic' : 'Unit'})
            </span>
          </div>
          <input
            id="lab-pes"
            type="range"
            min={0.1}
            max={3.0}
            step={0.1}
            value={pes}
            onChange={(e) => setPes(Number(e.target.value))}
            className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="mt-5">
        <div className="h-7 w-full rounded-md overflow-hidden flex border border-black/25 text-xs font-bold">
          <div
            className="bg-black text-white flex items-center justify-center transition-all duration-150 tabular-nums"
            style={{ width: `${consumerShare}%` }}
          >
            {consumerShare >= 18 ? `Consumer ${consumerShare}%` : ''}
          </div>
          <div
            className="bg-neutral-500 text-white flex items-center justify-center transition-all duration-150 tabular-nums"
            style={{ width: `${producerShare}%` }}
          >
            {producerShare >= 18 ? `Producer ${producerShare}%` : ''}
          </div>
        </div>
        <p className="text-xs text-slate-900 mt-2.5 leading-relaxed">
          Rule: The MORE inelastic side absorbs the larger share of an indirect tax. Currently{' '}
          <strong className="font-bold">
            {consumerShare > producerShare
              ? 'consumers bear the majority'
              : producerShare > consumerShare
              ? 'producers bear the majority'
              : 'both sides share the tax equally'}
          </strong>
          .
        </p>
      </div>
    </div>
  );
}

function BohrShiftLab() {
  const [ph, setPh] = useState(7.4);
  const p50 = 27 + (7.4 - ph) * 40;
  const hillSat = (po2: number) =>
    (Math.pow(po2, 2.7) / (Math.pow(po2, 2.7) + Math.pow(p50, 2.7))) * 100;
  const satAtTissue = hillSat(40);

  const buildPath = (p50Val: number) => {
    const pts: string[] = [];
    for (let po2 = 0; po2 <= 100; po2 += 4) {
      const s = (Math.pow(po2, 2.7) / (Math.pow(po2, 2.7) + Math.pow(p50Val, 2.7))) * 100;
      const x = 30 + po2 * 1.9;
      const y = 110 - s * 0.9;
      pts.push(`${po2 === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <p className="text-xs font-bold text-indigo-600">
            Interactive Concept Lab
          </p>
          <h5 className="text-base font-bold text-slate-900 mt-0.5">
            The Bohr Shift: Blood pH &amp; Hemoglobin O₂ Saturation
          </h5>
        </div>
        <span className="text-xs font-bold tabular-nums text-slate-900">
          pH {ph.toFixed(2)} · O₂ sat at 40 mmHg: {satAtTissue.toFixed(0)}%
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-4 items-center">
        <div className="md:col-span-7 bg-white border border-slate-200 rounded-lg p-3">
          <svg
            viewBox="0 0 240 130"
            className="w-full h-36"
            role="img"
            aria-label="Oxygen dissociation curve"
          >
            <line x1="30" y1="110" x2="225" y2="110" stroke="#525252" strokeWidth="1" />
            <line x1="30" y1="15" x2="30" y2="110" stroke="#525252" strokeWidth="1" />
            {/* Resting reference curve */}
            <path d={buildPath(27)} fill="none" stroke="#737373" strokeWidth="1.5" strokeDasharray="3 3" />
            {/* Active shifted curve */}
            <path d={buildPath(p50)} fill="none" stroke={ph < 7.3 ? '#7F1D1D' : '#000000'} strokeWidth="2.2" />
            {/* Tissue PO2 = 40 mmHg marker */}
            <line x1={30 + 40 * 1.9} y1="18" x2={30 + 40 * 1.9} y2="110" stroke="#A3A3A3" strokeDasharray="2 2" />
            <circle cx={30 + 40 * 1.9} cy={110 - satAtTissue * 0.9} r="4" fill={ph < 7.3 ? '#7F1D1D' : '#000000'} />
            <text x="125" y="125" textAnchor="middle" fontSize="9" fill="#000000" fontFamily={SVG_FONT}>
              Partial Pressure of O₂ (mmHg)
            </text>
            <text
              x="10"
              y="65"
              textAnchor="middle"
              fontSize="9"
              fill="#000000"
              fontFamily={SVG_FONT}
              transform="rotate(-90 10 65)"
            >
              % HbO₂
            </text>
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-900">
              <label htmlFor="lab-ph">Blood pH (CO₂ / H⁺ Load)</label>
              <span className="tabular-nums">{ph.toFixed(2)}</span>
            </div>
            <input
              id="lab-ph"
              type="range"
              min={7.05}
              max={7.5}
              step={0.05}
              value={ph}
              onChange={(e) => setPh(Number(e.target.value))}
              className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
            />
          </div>
          <p className="text-xs text-slate-900 leading-relaxed">
            {ph < 7.35
              ? 'ELEVATED CO₂ / ACIDIC: Curve shifts right — hemoglobin affinity drops so actively respiring muscle receives extra unloaded O₂.'
              : 'NOMINAL RESTING STATE: High hemoglobin O₂ affinity retains oxygen cleanly until tissues demand more.'}
          </p>
        </div>
      </div>
    </div>
  );
}

function ShmWaveLab() {
  const [amplitude, setAmplitude] = useState(0.8);
  const [omega, setOmega] = useState(2.0);
  const [xRatio, setXRatio] = useState(0.5);

  const x = amplitude * xRatio;
  const maxE = 0.5 * omega * omega * amplitude * amplitude;
  const ep = 0.5 * omega * omega * x * x;
  const ek = Math.max(0, maxE - ep);
  const epPct = maxE > 0 ? Math.round((ep / maxE) * 100) : 0;
  const ekPct = 100 - epPct;

  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <p className="text-xs font-bold text-indigo-600">
            Interactive Concept Lab
          </p>
          <h5 className="text-base font-bold text-slate-900 mt-0.5">
            SHM Displacement &amp; Kinetic / Potential Energy Exchange
          </h5>
        </div>
        <span className="text-xs font-bold text-slate-900 tabular-nums">
          a = {(-omega * omega * x).toFixed(2)} m s⁻²
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-900">
            <label htmlFor="shm-x">Position (x / x₀)</label>
            <span className="tabular-nums">{x.toFixed(2)} m</span>
          </div>
          <input
            id="shm-x"
            type="range"
            min={-1}
            max={1}
            step={0.05}
            value={xRatio}
            onChange={(e) => setXRatio(Number(e.target.value))}
            className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-900">
            <label htmlFor="shm-a">Amplitude (x₀)</label>
            <span className="tabular-nums">{amplitude.toFixed(1)} m</span>
          </div>
          <input
            id="shm-a"
            type="range"
            min={0.2}
            max={1.5}
            step={0.1}
            value={amplitude}
            onChange={(e) => setAmplitude(Number(e.target.value))}
            className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
          />
        </div>
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-900">
            <label htmlFor="shm-w">Angular Freq (ω)</label>
            <span className="tabular-nums">{omega.toFixed(1)} rad/s</span>
          </div>
          <input
            id="shm-w"
            type="range"
            min={1.0}
            max={4.0}
            step={0.2}
            value={omega}
            onChange={(e) => setOmega(Number(e.target.value))}
            className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="mt-4">
        <div className="h-6 w-full rounded-md overflow-hidden flex border border-black/25 text-[11px] font-bold">
          <div
            className="bg-black text-white flex items-center justify-center transition-all duration-150 tabular-nums"
            style={{ width: `${ekPct}%` }}
          >
            {ekPct >= 20 ? `Ek ${ekPct}%` : ''}
          </div>
          <div
            className="bg-neutral-500 text-white flex items-center justify-center transition-all duration-150 tabular-nums"
            style={{ width: `${epPct}%` }}
          >
            {epPct >= 20 ? `Ep ${epPct}%` : ''}
          </div>
        </div>
        <p className="text-xs text-slate-900 mt-2">
          Total Energy stays constant ({maxE.toFixed(2)} J/kg): Ek = {ek.toFixed(2)} J/kg, Ep ={' '}
          {ep.toFixed(2)} J/kg. Acceleration always points opposite to displacement x.
        </p>
      </div>
    </div>
  );
}

function DerivativeTangentLab() {
  const [xVal, setXVal] = useState(1.0);
  const f = (x: number) => 0.25 * x * x * x - 0.75 * x;
  const fPrime = (x: number) => 0.75 * x * x - 0.75;
  const fDoublePrime = (x: number) => 1.5 * x;

  const yVal = f(xVal);
  const slope = fPrime(xVal);
  const concavity = fDoublePrime(xVal);

  const toSvgX = (x: number) => 120 + x * 42;
  const toSvgY = (y: number) => 70 - y * 28;

  const curvePoints: string[] = [];
  for (let x = -2.4; x <= 2.4; x += 0.1) {
    curvePoints.push(`${x === -2.4 ? 'M' : 'L'}${toSvgX(x).toFixed(1)},${toSvgY(f(x)).toFixed(1)}`);
  }

  const tX1 = xVal - 0.8;
  const tX2 = xVal + 0.8;
  const tY1 = yVal + slope * (tX1 - xVal);
  const tY2 = yVal + slope * (tX2 - xVal);

  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <p className="text-xs font-bold text-indigo-600">
            Interactive Concept Lab
          </p>
          <h5 className="text-base font-bold text-slate-900 mt-0.5">
            First &amp; Second Derivative Explorer: f(x) = ¼x³ − ¾x
          </h5>
        </div>
        <span className="text-xs font-bold text-slate-900 tabular-nums">
          f&apos;({xVal.toFixed(1)}) = {slope.toFixed(2)} · f&apos;&apos; = {concavity.toFixed(2)}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-4 items-center">
        <div className="md:col-span-7 bg-white border border-slate-200 rounded-lg p-3">
          <svg
            viewBox="0 0 240 140"
            className="w-full h-36"
            role="img"
            aria-label="Cubic curve with interactive tangent line"
          >
            <line x1="15" y1="70" x2="225" y2="70" stroke="#A3A3A3" strokeWidth="1" />
            <line x1="120" y1="10" x2="120" y2="130" stroke="#A3A3A3" strokeWidth="1" />
            <path d={curvePoints.join(' ')} fill="none" stroke="#000000" strokeWidth="2" />
            <line
              x1={toSvgX(tX1)}
              y1={toSvgY(tY1)}
              x2={toSvgX(tX2)}
              y2={toSvgY(tY2)}
              stroke="#525252"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <circle cx={toSvgX(xVal)} cy={toSvgY(yVal)} r="4.5" fill="#000000" />
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-900">
              <label htmlFor="calc-x">Move Point x</label>
              <span className="tabular-nums">x = {xVal.toFixed(1)}</span>
            </div>
            <input
              id="calc-x"
              type="range"
              min={-2.0}
              max={2.0}
              step={0.1}
              value={xVal}
              onChange={(e) => setXVal(Number(e.target.value))}
              className="w-full mt-1.5 accent-indigo-600 cursor-pointer"
            />
          </div>
          <p className="text-xs text-slate-900 leading-relaxed">
            {Math.abs(slope) < 0.08
              ? concavity > 0
                ? "STATIONARY LOCAL MINIMUM: f'(x) = 0 and f''(x) > 0 (concave up)."
                : "STATIONARY LOCAL MAXIMUM: f'(x) = 0 and f''(x) < 0 (concave down)."
              : Math.abs(concavity) < 0.08
              ? "POINT OF INFLECTION at x = 0: f''(x) = 0 and concavity switches from negative to positive."
              : concavity > 0
              ? "Concave up (f''(x) > 0): tangent slope is increasing."
              : "Concave down (f''(x) < 0): tangent slope is decreasing."}
          </p>
        </div>
      </div>
    </div>
  );
}

function BreakEvenLab() {
  const [fixedCosts, setFixedCosts] = useState(40000);
  const [price, setPrice] = useState(120);
  const [variableCost, setVariableCost] = useState(70);
  const [output, setOutput] = useState(1100);

  const contribution = Math.max(5, price - variableCost);
  const beq = Math.ceil(fixedCosts / contribution);
  const marginOfSafety = output - beq;
  const totalRevenue = price * output;
  const totalCost = fixedCosts + variableCost * output;
  const profit = totalRevenue - totalCost;

  const maxQ = Math.max(2000, beq * 1.4, output * 1.2);
  const maxMoney = Math.max(price * maxQ, fixedCosts + variableCost * maxQ, 1);

  const toX = (q: number) => 48 + (q / maxQ) * 280;
  const toY = (m: number) => 176 - (m / maxMoney) * 144;

  const beqX = toX(beq);
  const beqY = toY(price * beq);
  const outX = toX(output);

  return (
    <div className="bg-slate-50/90 border border-slate-200 rounded-2xl p-5 md:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200/80">
        <div>
          <p className="text-xs font-bold text-indigo-600">
            Interactive Concept Lab
          </p>
          <h5 className="text-base font-bold text-slate-900 mt-0.5">
            Break-Even Output &amp; Margin of Safety Simulator
          </h5>
        </div>
        <span className="text-xs font-bold text-slate-900 tabular-nums">
          BEQ = {beq.toLocaleString()} units · {profit >= 0 ? 'Profit' : 'Loss'} $
          {Math.abs(profit).toLocaleString()}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-4">
          <svg
            viewBox="0 0 350 205"
            className="w-full h-auto"
            role="img"
            aria-label="Break-even revenue and total cost graph"
          >
            {/* Axes */}
            <line x1="48" y1="24" x2="48" y2="176" stroke="#525252" strokeWidth="1.5" />
            <line x1="48" y1="176" x2="332" y2="176" stroke="#525252" strokeWidth="1.5" />

            {/* Fixed Costs line */}
            <line
              x1="48"
              y1={toY(fixedCosts)}
              x2="328"
              y2={toY(fixedCosts)}
              stroke="#737373"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <text x="54" y={toY(fixedCosts) - 4} fontSize="9.5" fill="#404040" fontFamily={SVG_FONT}>
              Fixed Costs (${(fixedCosts / 1000).toFixed(0)}k)
            </text>

            {/* Total Cost line */}
            <line
              x1="48"
              y1={toY(fixedCosts)}
              x2="328"
              y2={toY(fixedCosts + variableCost * maxQ)}
              stroke="#525252"
              strokeWidth="2.2"
              strokeDasharray="6 3"
            />
            <text
              x="294"
              y={Math.max(20, toY(fixedCosts + variableCost * maxQ) - 6)}
              fontSize="10"
              fontWeight="700"
              fill="#404040"
              fontFamily={SVG_FONT}
            >
              TC
            </text>

            {/* Total Revenue line */}
            <line
              x1="48"
              y1="176"
              x2="328"
              y2={toY(price * maxQ)}
              stroke="#000000"
              strokeWidth="2.4"
            />
            <text
              x="294"
              y={Math.max(16, toY(price * maxQ) + 12)}
              fontSize="10"
              fontWeight="700"
              fill="#000000"
              fontFamily={SVG_FONT}
            >
              TR
            </text>

            {/* Current Output Vertical Marker */}
            <line
              x1={outX}
              y1="28"
              x2={outX}
              y2="176"
              stroke={profit >= 0 ? '#14532D' : '#7F1D1D'}
              strokeWidth="1.4"
              strokeDasharray="3 3"
            />

            {/* Break-Even Point Intersection */}
            <circle cx={beqX} cy={beqY} r="5" fill="#000000" stroke="#FFFFFF" strokeWidth="1.5" />
            <text
              x={Math.min(beqX + 8, 250)}
              y={Math.max(beqY - 8, 28)}
              fontSize="10"
              fontWeight="700"
              fill="#000000"
              fontFamily={SVG_FONT}
            >
              BEQ ({beq})
            </text>

            {/* Axis Labels */}
            <text x="170" y="196" fontSize="10" fill="#000000" textAnchor="middle" fontFamily={SVG_FONT}>
              Output (Units)
            </text>
            <text
              x="16"
              y="102"
              fontSize="10"
              fill="#000000"
              textAnchor="middle"
              fontFamily={SVG_FONT}
              transform="rotate(-90 16 102)"
            >
              Revenue / Cost ($)
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3.5">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-bold text-slate-900">Fixed Costs (FC)</span>
              <span className="font-bold text-slate-900 tabular-nums">
                ${fixedCosts.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={10000}
              max={80000}
              step={2500}
              value={fixedCosts}
              onChange={(e) => setFixedCosts(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-bold text-slate-900">Selling Price (P)</span>
              <span className="font-bold text-slate-900 tabular-nums">${price} / unit</span>
            </div>
            <input
              type="range"
              min={80}
              max={200}
              step={5}
              value={price}
              onChange={(e) => setPrice(Math.max(variableCost + 10, Number(e.target.value)))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-bold text-slate-900">Variable Cost (VC)</span>
              <span className="font-bold text-slate-900 tabular-nums">${variableCost} / unit</span>
            </div>
            <input
              type="range"
              min={20}
              max={150}
              step={5}
              value={variableCost}
              onChange={(e) => setVariableCost(Math.min(price - 10, Number(e.target.value)))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-bold text-slate-900">Current Output (Q)</span>
              <span className="font-bold text-slate-900 tabular-nums">
                {output.toLocaleString()} units
              </span>
            </div>
            <input
              type="range"
              min={200}
              max={2000}
              step={50}
              value={output}
              onChange={(e) => setOutput(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          <div className="pt-3 border-t border-slate-200/80 grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <p className="text-neutral-700">Unit Contribution</p>
              <p className="font-bold text-slate-900 mt-0.5 tabular-nums">${contribution}/unit</p>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <p className="text-neutral-700">Margin of Safety</p>
              <p
                className={`font-bold mt-0.5 tabular-nums ${
                  marginOfSafety >= 0 ? 'text-[#14532D]' : 'text-[#7F1D1D]'
                }`}
              >
                {marginOfSafety >= 0 ? '+' : ''}
                {marginOfSafety.toLocaleString()} units
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InteractiveConceptLab({
  labId,
  topicId,
}: {
  labId: InteractiveLabId;
  topicId?: string;
}) {
  switch (labId) {
    case 'nuclear-atom':
      return <NuclearAtomLab />;
    case 'mass-spec':
      return <MassSpecLab />;
    case 'ideal-gas':
      return <IdealGasLab />;
    case 'ped-tax':
      return <PedTaxLab />;
    case 'bohr-shift':
      return <BohrShiftLab />;
    case 'shm-wave':
      return <ShmWaveLab />;
    case 'derivative-tangent':
      return <DerivativeTangentLab />;
    case 'break-even':
      return <BreakEvenLab />;
    case 'french-coach':
      return <LanguageLearningCoach topicId={topicId ?? 'frb-1'} />;
    case 'mandarin-coach':
      return <LanguageLearningCoach topicId={topicId ?? 'mnb-1'} />;
    case 'spanish-coach':
      return <LanguageLearningCoach topicId={topicId ?? 'spb-1'} />;
  }
}
