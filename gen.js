/* Variant generators for the questions written for this site (not the sheet problems).
   Each generator returns a fresh version with new values: question text, options, answer,
   explanation, mistake feedback, and label substitutions for its circuit diagram. */
(function () {
const R = Math.random;
const pick = a => a[Math.floor(R() * a.length)];
const pick2 = a => { const x = pick(a); let y = pick(a); let n = 0; while (y === x && n++ < 50) y = pick(a); return [x, y]; };
const fx = v => { if (!isFinite(v)) return '?'; const a = Math.abs(v); if (a === 0) return '0'; const d = a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3; return String(Number(v.toFixed(d))).replace('-', '−'); };
const PFX = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
const eng = (v, u) => { const a = Math.abs(v); if (a === 0) return '0 ' + u; for (const [m, p] of PFX) if (a >= m * 0.9995) return fx(v / m) + ' ' + p + u; return fx(v / 1e-12) + ' p' + u; };
const om = v => eng(v, 'Ω'), vo = v => eng(v, 'V'), am = v => eng(v, 'A'), wa = v => eng(v, 'W'), se = v => eng(v, 's');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* ans: correct text; alts: [[text, mistake], ...] */
function mk({ q, img, subs, ans, alts, why, extra }) {
  const seen = new Set([ans]); const good = [];
  for (const [t, m] of alts) if (!seen.has(t) && good.length < 3) { seen.add(t); good.push([t, m]); }
  if (good.length < 3 && !mk.lax) throw new Error('retry');
  const fill = ['None of these', 'Cannot be determined', 'Zero'];
  for (const t of fill) if (good.length < 3 && !seen.has(t)) { seen.add(t); good.push([t, 'Recheck the method step by step.']); }
  const opts = shuffle([[ans, null], ...good]);
  const o = opts.map(x => x[0]), a = opts.findIndex(x => x[1] === null), miss = {};
  opts.forEach((x, i) => { if (i !== a) miss[i] = x[1]; });
  return Object.assign({ q, img, subs, o, a, why, miss }, extra || {});
}
const par = (a, b) => a * b / (a + b);
const G = {};

/* ---------- Foundations ---------- */
const divI = (img, cap, capKey) => () => {
  const [r1, r2] = pick2([1, 2, 3, 4, 6, 8, 10, 12]); const I = pick([6, 9, 10, 12, 15, 18, 20, 24]) * 1e-3;
  const ok = I * r2 / (r1 + r2);
  return mk({ q: `A ${am(I)} source feeds ${r1} kΩ ∥ ${r2} kΩ. What is the current in the ${r1} kΩ resistor?`, img,
    subs: [[capKey.I, am(I)], [capKey.a, r1 + ' kΩ'], [capKey.b, r2 + ' kΩ'], [cap, cap.replace(capKey.a, r1 + ' kΩ')]],
    ans: am(ok), alts: [[am(I * r1 / (r1 + r2)), 'You put the resistor itself on top. In a current divider the OTHER resistor goes on top.'], [am(I / 2), 'Current only splits equally when the resistors are equal.'], [am(I), 'That is the total current; it divides between the two branches.']],
    why: `I = ${am(I)} × ${r2}/(${r1} + ${r2}) = ${am(ok)}. The smaller resistor carries the larger share.` });
};
G['found.ex.1.0'] = divI('f1', 'Problem 1: current in the 3 kΩ resistor', { I: '12 mA', a: '3 kΩ', b: '6 kΩ' });
G['found.ex.1.1'] = () => {
  const [r1, r2] = pick2([1, 2, 3, 4, 5, 6, 8, 10]); const E = pick([6, 9, 10, 12, 15, 18, 20, 24, 30]);
  const ok = E * r2 / (r1 + r2);
  return mk({ q: `${E} V is applied across ${r1} kΩ and ${r2} kΩ in series. What is the voltage across the ${r2} kΩ resistor?`, img: 'f2',
    subs: [['24 V', E + ' V'], ['2 kΩ', r1 + ' kΩ'], ['6 kΩ', r2 + ' kΩ'], ['Problem 2: voltage across the 6 kΩ resistor', `Problem 2: voltage across the ${r2} kΩ resistor`]],
    ans: vo(ok), alts: [[vo(E * r1 / (r1 + r2)), 'That is the voltage across the other resistor: wrong one on top.'], [vo(E), 'The source voltage is shared between both resistors.'], [vo(E / 2), 'Voltage only splits equally when the resistors are equal.']],
    why: `V = ${E} × ${r2}/(${r1} + ${r2}) = ${vo(ok)}.` });
};
G['found.quiz.0'] = () => {
  const [rb, rc] = pick([[6, 3], [12, 6], [4, 4], [10, 15], [12, 4], [20, 5], [6, 12], [8, 8], [9, 18]]); const ra = pick([2, 3, 4, 5, 8, 10]);
  const ok = ra + par(rb, rc);
  return mk({ q: 'What is the total resistance seen from a–b?', img: 'f3', subs: [['4 Ω', ra + ' Ω'], ['6 Ω', rb + ' Ω'], ['3 Ω', rc + ' Ω']],
    ans: om(ok), alts: [[om(ra + rb + rc), 'You added all three in series. The two right-hand resistors share both nodes, so they are in parallel.'], [om(1 / (1 / ra + 1 / rb + 1 / rc)), 'You put all three in parallel. The first resistor carries the whole current, so it is in series.'], [om(ra + (rb + rc) / 2), 'Combine the parallel pair with product over sum.']],
    why: `${rb} ∥ ${rc} = ${om(par(rb, rc))}, plus ${ra} Ω in series = ${om(ok)}.` });
};
G['found.quiz.1'] = () => pick([
  () => mk({ q: 'When you “turn off” sources to find R<sub>Th</sub>, what happens to them?', ans: 'V source → short, I source → open', alts: [['V source → open, I source → short', 'This is reversed, and it is the most common Thévenin mistake.'], ['Both become shorts', 'A current source set to 0 A carries no current: an open.'], ['Both become opens', 'A voltage source set to 0 V is a wire.']], why: 'A voltage source set to 0 V is a wire; a current source set to 0 A is a break.' }),
  () => mk({ q: 'To find R<sub>N</sub> for a Norton equivalent, an ideal current source is replaced by…', ans: 'An open circuit', alts: [['A short circuit', 'That is what happens to a voltage source.'], ['A 1 Ω resistor', 'Turning a source off leaves no resistance behind.'], ['It stays in the circuit', 'Every independent source is turned off for R<sub>N</sub>.']], why: 'A current source turned off carries 0 A, which is an open circuit.' }),
  () => mk({ q: 'In superposition, an ideal voltage source that is turned off behaves like…', ans: 'A short circuit (a wire)', alts: [['An open circuit', 'That is what happens to a current source.'], ['A resistor equal to E', 'A turned-off source has no voltage and no resistance.'], ['It stays connected at half voltage', 'Turned off means 0 V.']], why: 'Turning a voltage source off sets its voltage to 0 V, which is a wire.' })
])();
G['found.quiz.2'] = () => pick([
  () => mk({ q: 'In a battery symbol, which plate is the + terminal?', ans: 'The long thin line', alts: [['The short thick line', 'The short thick plate is −.'], ['Whichever is on top', 'Batteries can be drawn upside down; read the plates.'], ['It depends on the circuit', 'The symbol always defines the polarity.']], why: 'Long thin = +, short thick = −.' }),
  () => mk({ q: 'A battery is drawn with its short thick plate on top. Which end is +?', ans: 'The bottom end', alts: [['The top end', 'The short thick plate is −, so the top is −.'], ['Either end', 'The plates define the polarity.'], ['It depends on the load', 'Polarity comes from the symbol, not the load.']], why: 'Short thick = −, so the long thin plate at the bottom is +.' })
])();
G['found.quiz.3'] = () => {
  const [r1, r2] = pick2([1, 2, 3, 4, 6]); const V = pick([6, 9, 12, 15, 18, 24]);
  const ok = V / ((r1 + r2) * 1e3);
  return mk({ q: `${V} V across ${r1} kΩ and ${r2} kΩ in series. What is the current?`, ans: am(ok),
    alts: [[am(V / (r1 * 1e3)), `You used only ${r1} kΩ.`], [am(V / (r2 * 1e3)), `You used only ${r2} kΩ.`], [am(V / (par(r1, r2) * 1e3)), 'Series resistances add; you combined them in parallel.']],
    why: `Series: R = ${r1 + r2} kΩ, so I = ${V}/${r1 + r2}k = ${am(ok)}.` });
};

/* ---------- Chapter 8 ---------- */
G['ch8.ex.1.0'] = () => {
  const E = pick([6, 8, 10, 12, 15, 18, 20, 24, 30]), r = pick([2, 3, 4, 5, 6]);
  return mk({ q: 'Convert this source into an equivalent current source.', img: 'c8q3', subs: [['12 V', E + ' V'], ['4 Ω', r + ' Ω']],
    ans: `${am(E / r)} with ${r} Ω in parallel`, alts: [[`${am(E / r)} with ${r} Ω in series`, 'A current source always gets its resistor in parallel.'], [`${am(E * r)} with ${r} Ω in parallel`, 'You multiplied E × R instead of dividing.'], [`${am(E / r)} with ${om(1 / r)} in parallel`, 'The resistance keeps its value; only its position changes.']],
    why: `I = E/R = ${E}/${r} = ${am(E / r)}, and the same ${r} Ω moves to parallel.` });
};
G['ch8.ex.1.1'] = () => {
  const up = pick([4, 5, 6, 7, 8, 9, 10]), dn = pick([1, 2, 3]); const [ra, rb] = pick([[3, 6], [4, 4], [6, 12], [2, 2], [10, 15], [4, 12], [3, 3]]);
  const rp = par(ra, rb), ok = (up - dn) * rp;
  return mk({ q: 'Reduce to one source and find V.', img: 'c8l1', subs: [['6 A', up + ' A'], ['2 A', dn + ' A'], ['3 Ω', ra + ' Ω'], ['6 Ω', rb + ' Ω']],
    ans: vo(ok), alts: [[vo((up + dn) * rp), `You added the sources. The ${dn} A points the other way, so subtract.`], [vo((up - dn) * Math.max(ra, rb)), 'The resistors are in parallel; combine them first.'], [vo(dn * rp), 'You used only one source.']],
    why: `${up} − ${dn} = ${up - dn} A up, and ${ra} ∥ ${rb} = ${om(rp)}, so V = ${vo(ok)}.` });
};
G['ch8.ex.2.0'] = () => {
  const r = pick([9, 12, 15, 18, 24, 27, 30, 36, 45, 60]);
  return mk({ q: 'Convert this Δ to a Y. What is each Y arm?', img: 'c8q1', subs: [['30 Ω', r + ' Ω'], ['30 Ω', r + ' Ω'], ['30 Ω', r + ' Ω']],
    ans: om(r / 3), alts: [[om(3 * r), 'That is the opposite conversion (Y → Δ multiplies by 3).'], [om(r), 'The values change when you convert.'], [om(r / 2), 'You divided by 2 instead of 3.']],
    why: `(${r} × ${r})/(${r} + ${r} + ${r}) = ${om(r / 3)}, which is R<sub>Δ</sub>/3.` });
};
G['ch8.ex.3.0'] = () => {
  const r1 = pick([2, 3, 4, 5, 6]), k = pick([2, 3, 1.5]), r2 = pick([4, 6, 8, 10, 12]); const r3 = r1 * k, ok = r2 * r3 / r1;
  return mk({ q: 'Find the R4 that balances this bridge.', img: 'c8q2', subs: [['R1 = 4 Ω', `R1 = ${fx(r1)} Ω`], ['R2 = 6 Ω', `R2 = ${fx(r2)} Ω`], ['R3 = 8 Ω', `R3 = ${fx(r3)} Ω`]],
    ans: om(ok), alts: [[om(r2 * r1 / r3), 'You inverted the ratio (R1/R3 = R4/R2).'], [om(r2), 'R4 = R2 only works if R1 = R3.'], [om(r1 * r3 / r2), 'Check the cross-multiplication: R1·R4 = R2·R3.']],
    why: `R1/R3 = R2/R4 → ${fx(r1)}/${fx(r3)} = ${fx(r2)}/R4 → R4 = ${om(ok)}.` });
};
G['ch8.quiz.0'] = () => {
  const R0 = pick([2, 3, 4, 6, 8, 10]), I = pick([1, 2, 3, 4, 5, 6]); const v1 = I * 2 * R0 / 3;
  return mk({ q: 'Write the nodal equations and find V1.', img: 'c8q4', subs: [['2 A', I + ' A'], ['4 Ω', R0 + ' Ω'], ['4 Ω', R0 + ' Ω'], ['4 Ω', R0 + ' Ω']],
    ans: vo(v1), alts: [[vo(I * R0), `${vo(I * R0)} means you ignored the V2 branch.`], [vo(v1 / 2), 'That is V2, not V1.'], [vo(I * R0 / 2), 'You treated V2 as ground (0 V); V2 is a node of its own.']],
    why: `V1(2/${R0}) − V2/${R0} = ${I} and V2(2/${R0}) − V1/${R0} = 0, so V2 = V1/2 and V1 = ${vo(v1)}.` });
};
G['ch8.quiz.1'] = () => {
  const r1 = pick([2, 3, 4, 5]), k = pick([2, 1.5, 3]), m = pick([2, 1.5, 3]); const r3 = r1 * k, r2 = r1 * m, r4 = r2 * k;
  const E = pick([10, 12, 18, 20, 24]), rs = pick([1, 2, 3, 4]); const rp = par(r1 + r3, r2 + r4), ok = E / (rs + rp);
  return mk({ q: `Find the current supplied by the ${E} V source.`, img: 'circ1',
    subs: [['12 V', E + ' V'], ['Rs = 2 Ω', `Rs = ${rs} Ω`], ['R1 = 3 Ω', `R1 = ${fx(r1)} Ω`], ['R2 = 6 Ω', `R2 = ${fx(r2)} Ω`], ['R3 = 6 Ω', `R3 = ${fx(r3)} Ω`], ['R4 = 12 Ω', `R4 = ${fx(r4)} Ω`]],
    ans: am(ok), alts: [[am(E / rp), 'You ignored the source resistor R<sub>s</sub>.'], [am(E / (rs + r1 + r3)), 'You used only one side of the bridge.'], [am(E / (rs + r2 + r4)), 'You used only one side of the bridge.']],
    why: `R1/R3 = R2/R4, so it is balanced and R5 carries 0. (${fx(r1 + r3)}) ∥ (${fx(r2 + r4)}) = ${om(rp)}, plus R<sub>s</sub>: I = ${am(ok)}.` });
};
G['ch8.quiz.2'] = () => {
  const E1 = pick([8, 10, 12, 15, 20]), E2 = pick([2, 3, 4, 5, 6]), R1 = pick([1, 2, 3, 4]), R2 = pick([2, 3, 4, 6]), R3 = pick([1, 2, 3, 4]);
  const a = R1 + R2, b = -R2, c = -R2, d = R2 + R3, det = a * d - b * c; const I1 = (E1 * d - b * (-E2)) / det, I2 = (a * (-E2) - c * E1) / det, I = I1 - I2;
  return mk({ q: `Find the current through the ${R2} Ω resistor (positive = downward).`, img: 'circ4', subs: [['10 V', E1 + ' V'], ['R1 = 2 Ω', `R1 = ${R1} Ω`], ['R2 = 4 Ω', `R2 = ${R2} Ω`], ['R3 = 2 Ω', `R3 = ${R3} Ω`], ['4 V', E2 + ' V']],
    ans: am(I), alts: [[am(I1), `${am(I1)} is I₁ alone. A shared resistor carries I₁ − I₂.`], [am(I2), `${am(I2)} is I₂ alone.`], [am(I1 + I2), 'Mesh currents in a shared resistor subtract (I₁ − I₂).']],
    why: `Mesh: ${R1 + R2}I₁ − ${R2}I₂ = ${E1} and ${R2 + R3}I₂ − ${R2}I₁ = −${E2}, so I₁ = ${am(I1)}, I₂ = ${am(I2)}, and I = I₁ − I₂ = ${am(I)}.` });
};
G['ch8.quiz.3'] = () => {
  const E = pick([10, 12, 15, 18, 20, 24]), ra = pick([1, 2, 3, 4]), rb = pick([2, 3, 4, 6]), Is = pick([1, 2, 3]);
  const i1 = (E - rb * Is) / (ra + rb), i2 = i1 + Is; const j1 = (E + rb * Is) / (ra + rb), j2 = j1 - Is;
  return mk({ q: 'Supermesh: find I1 and I2 (both clockwise).', img: 'supermesh', subs: [['12 V', E + ' V'], ['2 Ω', ra + ' Ω'], ['2 A', Is + ' A'], ['4 Ω', rb + ' Ω']],
    ans: `I1 = ${am(i1)}, I2 = ${am(i2)}`, alts: [[`I1 = ${am(i2)}, I2 = ${am(i1)}`, 'You swapped the two mesh currents.'], [`I1 = ${am(j1)}, I2 = ${am(j2)}`, `Constraint sign reversed: the arrow points up, so I2 − I1 = +${Is}.`], [`I1 = ${am(E / ra)}, I2 = ${am(Is)}`, 'You can’t write KVL through the current source; use the supermesh.']],
    why: `KVL around the outside: ${E} = ${ra}I1 + ${rb}I2. The source points up, so I2 − I1 = ${Is}. Then I1 = ${am(i1)}, I2 = ${am(i2)}.` });
};
G['ch8.quiz.4'] = () => {
  const Is = pick([1, 2, 3, 4]), ra = pick([2, 3, 4, 5, 6]), E = pick([1, 2, 3, 4, 5]), rb = pick([2, 4, 5, 6, 8]);
  const v1 = (Is + E / rb) / (1 / ra + 1 / rb), w1 = (Is - E / rb) / (1 / ra + 1 / rb);
  return mk({ q: 'Supernode: find V1.', img: 'supernode', subs: [['3 A', Is + ' A'], ['2 Ω', ra + ' Ω'], ['2 V', E + ' V'], ['4 Ω', rb + ' Ω']],
    ans: vo(v1), alts: [[vo(Is * ra), `${vo(Is * ra)} = ${Is} A × ${ra} Ω ignores the V2 branch.`], [vo(v1 - E), 'That is V2.'], [vo(w1), 'Constraint reversed: V1 − V2 = +E (V1 is the + side).']],
    why: `KCL on the bubble: ${Is} = V1/${ra} + V2/${rb}, with V1 = V2 + ${E}. So V1 = ${vo(v1)} and V2 = ${vo(v1 - E)}.` });
};

/* ---------- Chapter 9 ---------- */
G['ch9.ex.1.0'] = () => {
  const E = pick([6, 8, 10, 12, 15, 20]), [r1, r2] = pick([[5, 5], [4, 4], [6, 3], [2, 2], [10, 10], [4, 12], [3, 6]]), Is = pick([1, 2, 3]);
  const a = E * r2 / (r1 + r2), b = Is * par(r1, r2);
  return mk({ q: 'Use superposition to find V<sub>X</sub>.', img: 'c9q4', subs: [['10 V', E + ' V'], ['5 Ω', r1 + ' Ω'], ['5 Ω', r2 + ' Ω'], ['2 A', Is + ' A']],
    ans: vo(a + b), alts: [[vo(a), 'You only counted the voltage source.'], [vo(b), 'You only counted the current source.'], [vo(a + Is * r2), 'With the current source alone the voltage source is a short, so the two resistors are in parallel.']],
    why: `${E} V alone: ${E} × ${r2}/${r1 + r2} = ${vo(a)}. ${Is} A alone: ${Is} × (${r1} ∥ ${r2}) = ${vo(b)}. Total ${vo(a + b)}.` });
};
const thevBase = () => { const E = pick([12, 18, 24, 30, 36]), [r1, r2] = pick([[6, 12], [3, 6], [4, 4], [2, 6], [10, 15], [6, 3], [4, 12]]); return { E, r1, r2, eth: E * r2 / (r1 + r2), rth: par(r1, r2) }; };
const thSubs = t => [['24 V', t.E + ' V'], ['R1 = 6 Ω', `R1 = ${t.r1} Ω`], ['R2 = 12 Ω', `R2 = ${t.r2} Ω`]];
const ET = (e, r) => `E<sub>Th</sub> = ${vo(e)}, R<sub>Th</sub> = ${om(r)}`;
G['ch9.ex.2.0'] = () => { const t = thevBase();
  return mk({ q: 'Find the Thévenin equivalent across a–b.', img: 'c9q1', subs: thSubs(t), ans: ET(t.eth, t.rth),
    alts: [[ET(t.E, t.r1 + t.r2), 'E<sub>Th</sub> is a divider output, not the source, and R<sub>Th</sub> isn’t a series sum.'], [ET(t.E * t.r1 / (t.r1 + t.r2), t.rth), 'That voltage is across R1, not across a–b.'], [ET(t.eth, t.r1 + t.r2), 'With the source shorted, R1 and R2 are in parallel.']],
    why: `R<sub>Th</sub> = ${t.r1} ∥ ${t.r2} = ${om(t.rth)}. E<sub>Th</sub> = ${t.E} × ${t.r2}/${t.r1 + t.r2} = ${vo(t.eth)}.` }); };
const NT = (i, r) => `I<sub>N</sub> = ${am(i)}, R<sub>N</sub> = ${om(r)}`;
G['ch9.ex.2.1'] = () => { const t = thevBase(), iN = t.E / t.r1;
  return mk({ q: 'Same kind of circuit: what is the Norton equivalent across a–b?', img: 'c9q1', subs: thSubs(t), ans: NT(iN, t.rth),
    alts: [[NT(t.E / (t.r1 + t.r2), t.rth), 'Shorting a–b removes R2 from the path.'], [NT(t.E / t.r2, t.r2), 'The short is in parallel with R2, so R2 carries nothing.'], [NT(iN, t.r1 + t.r2), 'R<sub>N</sub> always equals R<sub>Th</sub>.']],
    why: `Short a–b: I<sub>N</sub> = ${t.E}/${t.r1} = ${am(iN)}. R<sub>N</sub> = R<sub>Th</sub> = ${om(t.rth)}. Check: I<sub>N</sub>R<sub>N</sub> = ${vo(iN * t.rth)} = E<sub>Th</sub>.` }); };
G['ch9.ex.3.0'] = () => { const E = pick([8, 10, 12, 16, 20, 24]), r = pick([2, 4, 5, 8, 10]);
  const P = E * E / (4 * r);
  return mk({ q: `For E<sub>Th</sub> = ${E} V, R<sub>Th</sub> = ${r} Ω, what is the maximum load power?`, ans: `${wa(P)} at R<sub>L</sub> = ${r} Ω`,
    alts: [[`${wa(E * E / r)} at R<sub>L</sub> = ${r} Ω`, 'You forgot the 4 in the denominator.'], [`${wa(E * E / (2 * r))} at R<sub>L</sub> = ${2 * r} Ω`, 'The load must equal R<sub>Th</sub>, not double it.'], [`${wa(P)} at R<sub>L</sub> = ${3 * r} Ω`, 'Match R<sub>Th</sub>.']],
    why: `R<sub>L</sub> = R<sub>Th</sub> = ${r} Ω, P = ${E}²/(4 × ${r}) = ${wa(P)}.` }); };
G['ch9.quiz.0'] = () => { const E = pick([12, 18, 24, 30]), [r1, r2] = pick([[3, 6], [6, 3], [4, 4], [6, 12], [2, 2]]), r3 = pick([1, 2, 3, 4]), rl = pick([2, 3, 4, 5, 6]);
  const eth = E * r2 / (r1 + r2), rth = par(r1, r2) + r3, ok = eth / (rth + rl);
  return mk({ q: `Use Thévenin across R<sub>L</sub> to find the current in R<sub>L</sub> = ${rl} Ω.`, img: 'circ2', subs: [['18 V', E + ' V'], ['R1 = 3 Ω', `R1 = ${r1} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['R3 = 2 Ω', `R3 = ${r3} Ω`], ['RL = 4 Ω', `RL = ${rl} Ω`]],
    ans: am(ok), alts: [[am(eth / (par(r1, r2) + rl)), 'You left R3 out of R<sub>Th</sub>.'], [am(E / (rth + rl)), 'E<sub>Th</sub> is the voltage across R2 (no current in R3), not the source.'], [am(eth / rth), 'You forgot R<sub>L</sub> in the denominator.']],
    why: `R<sub>Th</sub> = (${r1} ∥ ${r2}) + ${r3} = ${om(rth)}. E<sub>Th</sub> = ${E} × ${r2}/${r1 + r2} = ${vo(eth)}. I = ${vo(eth)}/(${om(rth)} + ${rl} Ω) = ${am(ok)}.` }); };
G['ch9.quiz.1'] = () => { const E = pick([6, 9, 12, 18, 24]), [r1, r2] = pick([[6, 3], [3, 6], [4, 4], [2, 6], [8, 4]]), Is = pick([1, 2, 3, 4]);
  const a = E / (r1 + r2), b = Is * r1 / (r1 + r2);
  return mk({ q: `Find the current through the ${r2} Ω resistor (downward).`, img: 'circ3', subs: [['12 V', E + ' V'], ['R1 = 6 Ω', `R1 = ${r1} Ω`], ['R2 = 3 Ω', `R2 = ${r2} Ω`], ['3 A', Is + ' A']],
    ans: am(a + b), alts: [[am(a), 'Only the voltage source’s contribution.'], [am(b), 'Only the current source’s contribution.'], [am(Math.abs(a - b)), 'You subtracted; both contributions point down.']],
    why: `${E} V alone: ${E}/${r1 + r2} = ${am(a)}. ${Is} A alone: ${Is} × ${r1}/${r1 + r2} = ${am(b)}. Total ${am(a + b)}.` }); };
const powTrap = () => { const [i1, i2] = pick2([1, 2, 3, 4]), r = pick([2, 5, 10, 20]);
  return mk({ q: `Superposition gives ${i1} A and ${i2} A (same direction) in a ${r} Ω resistor. What power does it dissipate?`, ans: wa((i1 + i2) ** 2 * r),
    alts: [[wa(i1 * i1 * r + i2 * i2 * r), 'You added the powers. Power is not linear.'], [wa((i1 + i2) * r), 'P = I²R, not I·R.'], [wa(Math.max(i1, i2) ** 2 * r), 'That is only one contribution.']],
    why: `Add currents first: ${i1 + i2} A, so P = ${i1 + i2}² × ${r} = ${wa((i1 + i2) ** 2 * r)}.` }); };
G['ch9.quiz.2'] = powTrap;
G['ch9.quiz.3'] = () => { const I = pick([1, 2, 3, 4, 5]), r = pick([2, 4, 5, 8, 10, 12]);
  const P = I * I * r / 4;
  return mk({ q: `A Norton circuit has I<sub>N</sub> = ${I} A, R<sub>N</sub> = ${r} Ω. What is the maximum load power?`, img: 'c9l1', subs: [['I_N = 3 A', `I_N = ${I} A`], ['R_N = 8 Ω', `R_N = ${r} Ω`]],
    ans: wa(P), alts: [[wa(I * I * r), 'You forgot to divide by 4.'], [wa(I * I * r / 2), 'Divide by 4, not 2.'], [wa(I * r / 4), 'Check the formula: I<sub>N</sub>²R<sub>N</sub>/4.']],
    why: `R<sub>L</sub> = ${r} Ω, P = ${I}² × ${r}/4 = ${wa(P)}.` }); };
G['ch9.quiz.4'] = () => pick([
  () => mk({ q: 'A fixed load is fed through a variable SERIES resistor. For maximum load power, the variable resistor should be…', ans: '0 Ω', alts: [['Equal to the load', 'Matching applies only when you vary the load itself.'], ['Equal to R<sub>Th</sub>', 'Same trap: R<sub>L</sub> = R<sub>Th</sub> is about choosing the load.'], ['As large as possible', 'A large series resistor starves the load.']], why: 'With a fixed load, series resistance only wastes voltage. Make it 0 Ω.' }),
  () => mk({ q: 'A fixed load has a variable resistor connected in PARALLEL (shunt) across the supply path. For maximum load power, the shunt should be…', ans: '∞ (an open circuit)', alts: [['0 Ω', '0 Ω would short the load path.'], ['Equal to the load', 'Matching applies only when you vary the load itself.'], ['Equal to R<sub>Th</sub>', 'Same trap: R<sub>L</sub> = R<sub>Th</sub> is about choosing the load.']], why: 'A shunt resistor diverts current from the fixed load, so remove it (open).' })
])();

/* ---------- Chapter 10 ---------- */
const vct = () => { let vi = pick([0, 2, 4, 6, 8, 10, 12, 15, 20]), vf = pick([2, 4, 5, 8, 10, 12, 16, 20]); if (vi === vf) vf = vi + 6; const t = pick([1, 2, 3, 4, 5]);
  const d = vi - vf, sg = d >= 0 ? '+' : '−', e = `e<sup>−t/${t}</sup>`, f = v => `${fx(v)}`;
  return mk({ q: `v<sub>C</sub> starts at ${vi} V, its final value is ${vf} V, and τ = ${t} s. Which is v<sub>C</sub>(t)?`,
    ans: `${f(vf)} ${sg} ${f(Math.abs(d))}${e} V`,
    alts: [[`${f(vi)}${e} V`, `That decays to 0 V, but the final value is ${vf} V.`], [`${f(vi)} ${d >= 0 ? '−' : '+'} ${f(Math.abs(d))}${e} V`, 'You swapped the initial and final values.'], [`${f(vf)} + ${f(vi)}${e} V`, 'The coefficient is (initial − final).']],
    why: `${vf} + (${vi} − ${vf})e<sup>−t/${t}</sup>. Check: ${vi} V at t = 0 and ${vf} V at t → ∞.` }); };
G['ch10.ex.1.0'] = vct;
G['ch10.ex.1.1'] = () => { const r = pick([1, 2, 4, 5, 10]), c = pick([10, 20, 50, 100]); const tau = r * 1e3 * c * 1e-6;
  return mk({ q: 'How long does this capacitor take to charge fully?', img: 'c10q5', subs: [['R = 2 kΩ', `R = ${r} kΩ`], ['C = 50 µF', `C = ${c} µF`]],
    ans: se(5 * tau), alts: [[se(tau), 'That is one τ; “fully charged” means about 5τ.'], [se(10 * tau), 'About 5τ is enough (99.3%).'], [se(2.5 * tau), '2.5τ is only about 92%.']],
    why: `τ = ${r} kΩ × ${c} µF = ${se(tau)}. Fully charged ≈ 5τ = ${se(5 * tau)}.` }); };
const capSeries = (img, base, labels) => () => { const E = pick([6, 9, 12, 18, 24, 30]); const [c1, c2] = pick([[2, 6], [3, 6], [1, 2], [4, 12], [2, 3], [6, 3], [1, 4]]);
  const v1 = E * c2 / (c1 + c2), ct = par(c1, c2);
  return mk({ q: `${E} V across ${c1} µF and ${c2} µF in series. Find the voltage across the ${c1} µF capacitor.`, img, subs: [[labels[0], E + ' V'], [labels[1], (labels[1].startsWith('C1') ? 'C1 = ' : '') + c1 + ' µF'], [labels[2], (labels[2].startsWith('C2') ? 'C2 = ' : '') + c2 + ' µF']],
    ans: vo(v1), alts: [[vo(E - v1), 'That is the other capacitor’s voltage. The smaller capacitor gets the larger voltage.'], [vo(E / 2), 'Series capacitors split voltage equally only when they are equal.'], [vo(E), 'The source voltage is shared.']],
    why: `C<sub>T</sub> = (${c1} × ${c2})/${c1 + c2} = ${fx(ct)} µF, Q = ${fx(ct)}µ × ${E} = ${fx(ct * E)} µC, V = Q/${c1}µ = ${vo(v1)}.` }); };
G['ch10.ex.2.0'] = capSeries('c10l3', 0, ['24 V', '2 µF', '6 µF']);
G['ch10.ex.3.0'] = () => { const c = pick([1, 2, 3, 4, 5, 8, 10]); const i = c * 1e-6 * 5000;
  return mk({ q: `For the graph above on a ${c} µF capacitor, what is i<sub>C</sub> during the ramp?`, ans: am(i),
    alts: [[am(2 * i), 'Check the slope: 10 V/2 ms = 5000 V/s.'], [am(i / 2), 'Check the slope: 10 V/2 ms = 5000 V/s.'], ['0 A', 'Only the flat part has zero current.']],
    why: `Slope = 10 V/2 ms = 5000 V/s, so i = ${c}µ × 5000 = ${am(i)}. When the line is flat, i = 0.` }); };
G['ch10.quiz.0'] = () => { const E = pick([10, 12, 20, 24, 30]), [r1, r2] = pick([[10, 10], [5, 20], [20, 5], [4, 4], [10, 40]]), c = pick([10, 20, 50]);
  const vf = E * r2 / (r1 + r2), rth = par(r1, r2), tau = rth * 1e3 * c * 1e-6, k = 1 - Math.exp(-1);
  return mk({ q: `The capacitor starts uncharged and the switch closes at t = 0. Find v<sub>C</sub> at t = ${se(tau)}.`, img: 'circ5', subs: [['20 V', E + ' V'], ['R1 = 10 kΩ', `R1 = ${r1} kΩ`], ['R2 = 10 kΩ', `R2 = ${r2} kΩ`], ['C = 20 µF', `C = ${c} µF`]],
    ans: vo(k * vf), alts: [[vo(k * E), 'You used the source voltage and ignored R2: take the Thévenin equivalent seen by C.'], [vo(vf), 'That is the final value, reached only after about 5τ.'], [vo((1 - k) * vf), 'That is the remaining gap, not v<sub>C</sub>.']],
    why: `Final value = ${E} × ${r2}/${r1 + r2} = ${vo(vf)}. R<sub>Th</sub> = ${r1}k ∥ ${r2}k = ${fx(rth)} kΩ, τ = ${se(tau)}. At t = τ: 0.632 × ${vo(vf)} = ${vo(k * vf)}.` }); };
G['ch10.quiz.1'] = () => { const A = pick([0.005, 0.01, 0.02, 0.05]), d = pick([0.5, 1, 2]) * 1e-3, er = pick([2, 3, 4, 5, 6]); const C = er * 8.85e-12 * A / d;
  return mk({ q: `Parallel plates: A = ${A} m², d = ${d * 1e3} mm, ε<sub>r</sub> = ${er}. Find C.`, ans: eng(C, 'F'),
    alts: [[eng(C / er, 'F'), 'You left out ε<sub>r</sub>.'], [eng(C * 100, 'F'), 'Check the powers of ten (d in metres).'], [eng(C / 100, 'F'), 'Check the powers of ten (A in m²).']],
    why: `C = ε<sub>r</sub>ε₀A/d = ${er} × 8.85×10⁻¹² × ${A}/${fx(d)} = ${eng(C, 'F')}.` }); };
G['ch10.quiz.2'] = () => { const a = pick([1, 2, 3, 4, 5, 6, 8]), b = pick([0, 2, 5, 7]), z = pick([1, 2, 3, 4, 5]); const pf = (a * 10 + b) * 10 ** z;
  return mk({ q: `What is a capacitor marked ${a}${b}${z}?`, ans: eng(pf * 1e-12, 'F'),
    alts: [[`${a}${b}${z} pF`, 'The third digit is a multiplier (number of zeros).'], [eng(pf * 1e-11, 'F'), 'You added one zero too many.'], [eng(pf * 1e-9, 'F'), 'The code is in pF, not nF.']],
    why: `${a}${b} followed by ${z} zero${z > 1 ? 's' : ''} = ${pf.toLocaleString('en-US')} pF = ${eng(pf * 1e-12, 'F')}.` }); };
G['ch10.quiz.3'] = () => { const E = pick([10, 20, 24, 40]), f = pick([0.5, 0.75, 0.8, 0.9]), t = pick([1, 2, 5, 10]); const x = E * f, T = t * Math.log(1 / (1 - f));
  return mk({ q: `v<sub>C</sub> = ${E}(1 − e<sup>−t/${t} ms</sup>) V. When does v<sub>C</sub> reach ${fx(x)} V?`, ans: `${fx(T)} ms`,
    alts: [[`${fx(t * f)} ms`, 'The curve is exponential, not linear.'], [`${fx(t * Math.log(f / (1 - f)))} ms`.replace('-', '−'), 'The ratio is (x<sub>i</sub> − x<sub>f</sub>)/(x − x<sub>f</sub>).'], [`${fx(4 * t)} ms`, '4τ is about 98%.']],
    why: `e<sup>−t/τ</sup> = ${fx(E - x)}/${E} = ${fx(1 - f)}, so t = ${t} ms × ln(${fx(1 / (1 - f))}) = ${fx(T)} ms.` }); };
G['ch10.quiz.4'] = () => { const ra = pick([6, 10, 12, 20]), [rb, rc] = pick([[120, 80], [60, 30], [40, 40], [30, 60], [100, 25]]), c = pick([0.1, 0.2, 0.5, 1]); const rth = ra + par(rb, rc);
  return mk({ q: `With the source off, a capacitor sees ${ra} Ω in series with (${rb} ∥ ${rc}) Ω. C = ${c} mF. Find τ.`, ans: se(rth * c * 1e-3),
    alts: [[se((ra + rb + rc) * c * 1e-3), 'You added all three in series.'], [se(ra * c * 1e-3), `You used only ${ra} Ω.`], [se(par(rb, rc) * c * 1e-3), `You forgot the ${ra} Ω.`]],
    why: `R<sub>Th</sub> = ${ra} + ${fx(par(rb, rc))} = ${fx(rth)} Ω, τ = ${fx(rth)} × ${c} mF = ${se(rth * c * 1e-3)}.` }); };

/* ---------- Chapter 11 ---------- */
const rlTau = (img, subsKeys) => () => { const L = pick([20, 50, 60, 100, 120, 200, 250]), r = pick([1, 2, 3, 4, 5, 10]); const t = L * 1e-3 / (r * 1e3);
  return mk({ q: 'Find τ for this RL circuit.', img, subs: [[subsKeys[0], `R = ${r} kΩ`], [subsKeys[1], `L = ${L} mH`]],
    ans: se(t), alts: [[se(L * 1e-3 * r * 1e3), 'You multiplied L × R. For RL you divide.'], [se(t * 1000), 'Check the units: mH/kΩ gives µs.'], [se(r * 1e3 / (L * 1e-3)), 'You inverted it (R/L).']],
    why: `τ = L/R = ${L} mH/${r} kΩ = ${se(t)}.` }); };
G['ch11.ex.1.0'] = rlTau('c10q2', ['R = 3 kΩ', 'L = 60 mH']);
const spike = (img, k) => () => { const i = pick(k.i), r = pick(k.r); const v = -i * r;
  return mk({ q: 'Find v<sub>L</sub> at t = 0⁺ after the switch opens.', img, subs: [[k.il, `i_L = ${k.fi(i)}`], [k.rl, k.fr(r)]],
    ans: vo(v), alts: [['0 V', 'The inductor current can’t stop instantly.'], [vo(-i / r), 'You divided instead of multiplying (v = i·R).'], ['It depends on the source voltage', 'After the switch opens, only i<sub>L</sub> and the new path matter.']],
    why: `i<sub>L</sub> can’t jump, so ${k.fi(i)} flows through ${k.fr(r)}: v<sub>L</sub> = −${vo(-v)}, negative because the current is decaying.` }); };
G['ch11.ex.2.0'] = spike('c10q3', { i: [2e-3, 3e-3, 4e-3, 5e-3, 8e-3], r: [2e3, 5e3, 10e3, 20e3], il: 'i_L = 5 mA', rl: '10 kΩ', fi: am, fr: om });
G['ch11.ex.3.0'] = () => { const L = pick([1, 2, 3, 5, 8, 10]); const v = L * 2;
  return mk({ q: `For the graph above with L = ${L} H, what is v<sub>L</sub> during the ramp?`, ans: vo(v),
    alts: [[vo(v / 1000), 'Convert the units: 4 mA/2 ms = 2 A/s.'], [vo(L), 'Check the slope: 2 A/s, not 1 A/s.'], ['0 V', 'Only the flat part has zero voltage.']],
    why: `Δi/Δt = 4 mA/2 ms = 2 A/s, so v = ${L} × 2 = ${vo(v)}. Flat part: 0 V.` }); };
const steady = (img, k) => () => { const E = pick([12, 18, 24, 30, 36]), [r1, r2] = pick([[2, 4], [4, 8], [3, 6], [2, 10], [6, 6], [1, 5]]); const I = E / (r1 + r2), vc = I * r2;
  const S = (i, v) => `I = ${am(i)}, V<sub>C</sub> = ${vo(v)}`;
  return mk({ q: 'DC steady state: find I and V<sub>C</sub>.', img, subs: [[k[0], E + ' V'], [k[1], r1 + ' Ω'], [k[2], r2 + ' Ω']],
    ans: S(I, vc), alts: [[S(0, E), 'You treated L as an open. In DC steady state it is a wire.'], [S(E / r1, 0), 'You treated C as a short, which bypasses the resistor beside it.'], [S(I, 0), 'C sits in parallel with that resistor, so it has the same voltage.']],
    why: `L = wire, C = open: I = ${E}/(${r1} + ${r2}) = ${am(I)}, V<sub>C</sub> = ${am(I)} × ${r2} = ${vo(vc)}.` }); };
G['ch11.ex.3.1'] = steady('steady', ['12 V', '2 Ω', '4 Ω']);
G['ch11.quiz.0'] = () => { const E = pick([12, 24, 36, 48]), r1 = pick([2, 3, 4, 6]), r2 = pick([6, 8, 12, 16]), L = pick([1, 2, 3, 4]);
  const I0 = E / r1, a = r2 / L, b = (r1 + r2) / L, e = x => `e<sup>−${fx(x)}t</sup>`;
  return mk({ q: 'The switch was closed for a long time and opens at t = 0. Find i<sub>L</sub>(t).', img: 'circ6', subs: [['24 V', E + ' V'], ['R1 = 4 Ω', `R1 = ${r1} Ω`], ['R2 = 12 Ω', `R2 = ${r2} Ω`], ['L = 3 H', `L = ${L} H`]],
    ans: `${fx(I0)}${e(a)} A`, alts: [[`${fx(I0)}${e(b)} A`, 'You included R1 in the discharge path, but the switch cut it off.'], [`${fx(E / (r1 + r2))}${e(a)} A`, 'Before switching, L shorts R2, so i<sub>L</sub> = E/R1.'], [`${fx(I0)}(1 − ${e(a)}) A`, 'That is a rising curve; here the current decays.']],
    why: `Before: L shorts R2, so i<sub>L</sub> = ${E}/${r1} = ${am(I0)}. After: loop through L and R2 only, τ = ${L}/${r2} = ${se(L / r2)}.` }); };
G['ch11.quiz.1'] = () => { const N = pick([50, 100, 200, 300]), A = pick([0.5, 1, 2, 4]), l = pick([1, 2, 4, 5]); const L = N * N * 4 * Math.PI * 1e-7 * A * 1e-4 / (l * 1e-2);
  return mk({ q: `An air-core coil has N = ${N}, A = ${A} cm², l = ${l} cm. Find L.`, ans: eng(L, 'H'),
    alts: [[eng(L * 100, 'H'), 'Check the units: 1 cm² = 10⁻⁴ m².'], [eng(L / N, 'H'), 'Remember to square N.'], [eng(L / 100, 'H'), 'Check the units: l in metres.']],
    why: `L = N²μ₀A/l = ${N}² × 4π×10⁻⁷ × ${A}×10⁻⁴ / ${l / 100} = ${eng(L, 'H')}.` }); };
G['ch11.quiz.2'] = () => { const [a, b] = pick([[6, 3], [4, 4], [12, 6], [10, 15], [2, 6], [8, 8], [3, 6]]); const p = par(a, b);
  return mk({ q: `${a} H and ${b} H inductors in parallel. What is L<sub>T</sub>?`, ans: eng(p, 'H'),
    alts: [[eng(a + b, 'H'), 'That is series.'], [eng((a + b) / 2 === p ? (a + b) / 3 : (a + b) / 2, 'H'), 'Parallel inductors combine like parallel resistors.'], [eng(a * b, 'H'), 'Divide the product by the sum.']],
    why: `Parallel inductors combine like resistors: ${a} × ${b}/${a + b} = ${eng(p, 'H')}.` }); };
G['ch11.quiz.3'] = () => { const L = pick([0.2, 0.5, 1, 2, 4]), I = pick([1, 2, 3, 4]); const W = 0.5 * L * I * I;
  return mk({ q: `A ${L} H inductor carries ${I} A. How much energy does it store?`, ans: eng(W, 'J'),
    alts: [[eng(2 * W, 'J'), 'You forgot the ½.'], [eng(0.5 * L * I, 'J'), 'You forgot to square I.'], [eng(4 * W, 'J'), 'W = ½LI², not 2LI².']],
    why: `W = ½ × ${L} × ${I}² = ${eng(W, 'J')}.` }); };
G['ch11.quiz.4'] = () => pick([
  () => mk({ q: 'Just after a switch closes on an inductor with no initial current, the inductor acts like…', ans: 'An open circuit', alts: [['A short circuit', 'That is its behaviour after a long time.'], ['A resistor', 'An ideal inductor has no resistance.'], ['A 0 V source', '0 V is a short; that is the steady state.']], why: 'i<sub>L</sub> was 0 and can’t jump, so at t = 0⁺ no current flows: an open.' }),
  () => mk({ q: 'Just after a switch closes on an uncharged capacitor, the capacitor acts like…', ans: 'A short circuit', alts: [['An open circuit', 'That is its behaviour after a long time.'], ['A resistor', 'An ideal capacitor has no resistance.'], ['A current source', 'v<sub>C</sub> = 0 at t = 0⁺, which is a short.']], why: 'v<sub>C</sub> was 0 and can’t jump, so at t = 0⁺ it has 0 V across it: a short.' }),
  () => mk({ q: 'In DC steady state (a long time after switching), an inductor acts like…', ans: 'A short circuit (a wire)', alts: [['An open circuit', 'That is a capacitor in steady state.'], ['A current source of 0 A', 'In steady state it carries whatever current the circuit sets.'], ['A resistor of value L', 'Inductance is not resistance.']], why: 'di/dt = 0 in steady state, so v<sub>L</sub> = 0: a wire.' }),
  () => mk({ q: 'In DC steady state (a long time after switching), a capacitor acts like…', ans: 'An open circuit', alts: [['A short circuit', 'That is an inductor in steady state.'], ['A voltage source of 0 V', 'In steady state it holds whatever voltage the circuit sets.'], ['A resistor of value C', 'Capacitance is not resistance.']], why: 'dv/dt = 0 in steady state, so i<sub>C</sub> = 0: an open.' })
])();

/* ---------- Final exam (topic, section, video, look-for and fix come from the base question) ---------- */
G['exam.0'] = () => { const [r1, r2] = pick2([1, 2, 3, 4, 6, 8, 12]); const I = pick([6, 9, 12, 15, 18]) * 1e-3; const ok = I * r1 / (r1 + r2);
  return mk({ q: `A ${am(I)} source feeds ${r1} kΩ ∥ ${r2} kΩ. Find the current in the ${r2} kΩ resistor.`, img: 'e1', subs: [['9 mA', am(I)], ['2 kΩ', r1 + ' kΩ'], ['4 kΩ', r2 + ' kΩ'], ['Find the current in the 4 kΩ resistor', `Find the current in the ${r2} kΩ resistor`]],
    ans: am(ok), alts: [[am(I * r2 / (r1 + r2)), `You put the ${r2} kΩ itself on top of the divider.`], [am(I / 2), 'Current splits equally only for equal resistors.'], [am(I), 'That is the total current before it divides.']],
    why: `I = ${am(I)} × ${r1}/(${r1} + ${r2}) = ${am(ok)}.` }); };
G['exam.1'] = () => { const ab = pick([3, 4, 6, 8, 10]), bc = pick([4, 6, 8, 12]), ca = pick([6, 8, 12, 16]); const S = ab + bc + ca, ra = ab * ca / S;
  return mk({ q: 'Find the Y arm R<sub>a</sub> for this Δ.', img: 'e2', subs: [['R_ab = 6 Ω', `R_ab = ${ab} Ω`], ['R_bc = 6 Ω', `R_bc = ${bc} Ω`], ['R_ca = 12 Ω', `R_ca = ${ca} Ω`]],
    ans: om(ra), alts: [[om(ab * bc / S), 'You multiplied the two sides that don’t both touch corner a.'], [om(ab), 'You picked a side value instead of applying the formula.'], [om(S / 3), 'R/3 only works when all three sides are equal.']],
    why: `R<sub>a</sub> = R<sub>ab</sub>·R<sub>ca</sub>/ΣR = ${ab} × ${ca}/${S} = ${om(ra)}.` }); };
G['exam.2'] = () => { const E = pick([6, 9, 12, 18, 24]), r1 = pick([1, 2, 3, 4]), [r2, r3] = pick([[6, 3], [4, 4], [3, 6], [12, 6], [6, 12]]); const rp = par(r2, r3), I = E / (r1 + rp), i2 = I * r3 / (r2 + r3);
  return mk({ q: 'Find the current in R2.', img: 'e4', subs: [['12 V', E + ' V'], ['R1 = 3 Ω', `R1 = ${r1} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['R3 = 3 Ω', `R3 = ${r3} Ω`]],
    ans: am(i2), alts: [[am(I), `${am(I)} is the source current I₁; R2 is shared, so it carries I₁ − I₂.`], [am(I - i2), `${am(I - i2)} is I₂, the current in R3.`], [am(E / r1), `${E}/${r1} ignores R2 and R3.`]],
    why: `${r2} ∥ ${r3} = ${om(rp)}, total ${om(r1 + rp)}, I = ${am(I)}. Divider: I<sub>R2</sub> = ${am(I)} × ${r3}/${r2 + r3} = ${am(i2)}.` }); };
G['exam.3'] = () => { const R0 = pick([1, 2, 3, 4, 6]), I = pick([3, 4, 6, 9, 12]); const v1 = I * 2 * R0 / 3;
  return mk({ q: 'Use nodal analysis to find V1.', img: 'e5', subs: [['6 A', I + ' A'], ['2 Ω', R0 + ' Ω'], ['2 Ω', R0 + ' Ω'], ['2 Ω', R0 + ' Ω']],
    ans: vo(v1), alts: [[vo(I * R0 / 2), 'You treated V2 as 0 V (ground).'], [vo(I * R0), `${I} A × ${R0} Ω ignores the right branch.`], [vo(v1 / 2), 'That is V2.']],
    why: `V1(2/${R0}) − V2/${R0} = ${I} and V2(2/${R0}) − V1/${R0} = 0, so V2 = V1/2 and V1 = ${vo(v1)}.` }); };
G['exam.4'] = () => { const Is = pick([1, 2, 3]), r = pick([2, 4, 5, 10]), E = pick([2, 4, 5, 6, 10]); if (Is * r <= E) throw new Error('retry'); const v2 = (Is * r - E) / 2, v1 = v2 + E; const w2 = (Is * r + E) / 2, w1 = w2 - E;
  return mk({ q: 'Use a supernode to find V1.', img: 'e6', subs: [['2 A', Is + ' A'], ['5 Ω', r + ' Ω'], ['5 V', E + ' V'], ['5 Ω', r + ' Ω']],
    ans: vo(v1), alts: [[vo(Is * r), `${Is} A × ${r} Ω ignores the V2 branch.`], [vo(Is * r / 2), `You left out the ${E} V source (that would make V1 = V2).`], [vo(v2), 'That is V2.']],
    why: `KCL on the bubble: ${Is} = V1/${r} + V2/${r} with V1 = V2 + ${E}. Then V2 = ${vo(v2)}, V1 = ${vo(v1)}.` }); };
G['exam.5'] = () => { const E = pick([9, 12, 18, 24]), [r1, r2] = pick([[6, 3], [3, 6], [4, 4], [2, 6], [8, 4]]), Is = pick([1, 2, 3, 4]); const a = E / (r1 + r2), b = Is * r1 / (r1 + r2);
  return mk({ q: `Use superposition to find I in the ${r2} Ω resistor.`, img: 'e7', subs: [['18 V', E + ' V'], ['6 Ω', r1 + ' Ω'], ['3 Ω', r2 + ' Ω'], ['3 A', Is + ' A'], ['Superposition: find I in the 3 Ω resistor', `Superposition: find I in the ${r2} Ω resistor`]],
    ans: am(a + b), alts: [[am(Math.max(a, b)), 'You counted only one source.'], [am(Math.abs(a - b)), 'You subtracted; both contributions point down.'], [am(Is), `With the ${Is} A alone it divides; not all of it goes through this resistor.`]],
    why: `${E} V alone: ${E}/${r1 + r2} = ${am(a)} down. ${Is} A alone: ${Is} × ${r1}/${r1 + r2} = ${am(b)} down. Total ${am(a + b)}.` }); };
G['exam.6'] = powTrap;
G['exam.7'] = () => { const E = pick([12, 18, 24, 30, 36]), [r1, r2] = pick([[10, 15], [6, 12], [4, 4], [3, 6], [12, 6]]), r3 = pick([2, 3, 4, 5]); const eth = E * r2 / (r1 + r2), rth = par(r1, r2) + r3;
  return mk({ q: 'Find the Thévenin equivalent at a–b.', img: 'e9', subs: [['30 V', E + ' V'], ['R1 = 10 Ω', `R1 = ${r1} Ω`], ['R2 = 15 Ω', `R2 = ${r2} Ω`], ['R3 = 4 Ω', `R3 = ${r3} Ω`]],
    ans: ET(eth, rth), alts: [[ET(E, r1 + r2 + r3), 'E<sub>Th</sub> is the open-circuit voltage at a–b, not the source; R<sub>Th</sub> is not a series sum.'], [ET(eth, r1 + r2 + r3), 'With the source shorted, R1 and R2 are in parallel.'], [ET(E * r1 / (r1 + r2), par(r1, r2)), 'You used the voltage across R1 and forgot R3.']],
    why: `R<sub>Th</sub> = (${r1} ∥ ${r2}) + ${r3} = ${om(rth)}. E<sub>Th</sub> = ${E} × ${r2}/${r1 + r2} = ${vo(eth)} (no current in R3).` }); };
G['exam.8'] = () => { const E = pick([10, 12, 18, 20, 24]), r = pick([2, 4, 5, 8, 10]); const P = E * E / (4 * r);
  return mk({ q: `For a network with E<sub>Th</sub> = ${E} V and R<sub>Th</sub> = ${r} Ω, what is the maximum load power?`, ans: `${wa(P)} at ${r} Ω`,
    alts: [[`${wa(4 * P)} at ${r} Ω`, 'You forgot the 4 in E²/(4R<sub>Th</sub>).'], [`${wa(P)} at ${3 * r} Ω`, 'Match R<sub>Th</sub>.'], [`${wa(2 * P)} at ${r} Ω`, 'You divided by 2 instead of 4.']],
    why: `R<sub>L</sub> = R<sub>Th</sub> = ${r} Ω, P = ${E}²/(4 × ${r}) = ${wa(P)}.` }); };
G['exam.9'] = () => { let [r1, r2] = pick([[4, 4], [2, 6], [6, 3], [10, 10], [3, 6], [8, 2]]); const c = pick([10, 20, 25, 50]); const rp = par(r1, r2);
  const alts = [[se(r1 * 1e3 * c * 1e-6), 'You used only R1; R2 is in parallel as seen from C.'], [se((r1 + r2) * 1e3 * c * 1e-6), 'You added R1 and R2 in series.'], [se(r2 * 1e3 * c * 1e-6), 'You used only R2.'], [se(2 * rp * 1e3 * c * 1e-6), 'Check the parallel combination.']];
  return mk({ q: 'The switch closes at t = 0. Find τ.', img: 'e12', subs: [['R1 = 4 kΩ', `R1 = ${r1} kΩ`], ['R2 = 4 kΩ', `R2 = ${r2} kΩ`], ['C = 25 µF', `C = ${c} µF`]],
    ans: se(rp * 1e3 * c * 1e-6), alts, why: `Sources off, C sees ${r1}k ∥ ${r2}k = ${fx(rp)} kΩ. τ = ${fx(rp)}k × ${c} µF = ${se(rp * 1e3 * c * 1e-6)}.` }); };
G['exam.10'] = vct;
G['exam.11'] = rlTau('e14', ['R = 4 kΩ', 'L = 200 mH']);
G['exam.12'] = spike('e15', { i: [1, 2, 3, 4, 5], r: [5, 10, 20, 50], il: 'i_L = 3 A', rl: '20 Ω', fi: am, fr: om });
G['exam.13'] = steady('e16', ['24 V', '4 Ω', '8 Ω']);
G['exam.14'] = capSeries('e17', 0, ['18 V', '3 µF', '6 µF']);
/* ================= Different-idea pools =================
   Each key gets its original generator plus several related question types.
   Retakes rotate through them, so a retake is usually a different kind of question on the same topic. */
const NI = null; const R_ = Math.random; // no diagram
const X = (q, ans, alts, why, img, subs) => mk({ q, img: img || NI, subs: subs || [], ans, alts, why });
const k = v => om(v * 1e3);
const ex = (v, d = 2) => fx(v);
const IDEAS = {};
const add = (key, ...fns) => { IDEAS[key] = (IDEAS[key] || []).concat(fns); };

/* ---------- Dividers / series-parallel ---------- */
const DIV = [
  () => { const [a, b, c] = [pick([1, 2, 3, 4]), pick([2, 4, 5, 6]), pick([1, 3, 6, 8])], E = pick([12, 18, 24, 30, 36]), S = a + b + c, v = E * b / S;
    return X(`${E} V is applied across ${a} kΩ, ${b} kΩ and ${c} kΩ in series. What is the voltage across the ${b} kΩ resistor?`, vo(v),
      [[vo(E * b / (a + b)), `You left out the ${c} kΩ resistor; all three share the voltage.`], [vo(E / 3), 'Voltage splits equally only when the resistors are equal.'], [vo(E * (S - b) / S), 'That is the voltage across the other two resistors together.']],
      `V = ${E} × ${b}/(${a} + ${b} + ${c}) = ${vo(v)}.`); },
  () => { const [r1, r2] = pick2([1, 2, 3, 4, 6, 12]), i1 = pick([2, 3, 4, 6]) * 1e-3, I = i1 * (r1 + r2) / r2;
    return X(`Two resistors, ${r1} kΩ and ${r2} kΩ, are in parallel. The ${r1} kΩ resistor carries ${am(i1)}. What is the total current?`, am(I),
      [[am(i1 * (r1 + r2) / r1), 'You divided by the wrong resistor. Use V = I₁R₁, then add both branch currents.'], [am(2 * i1), 'Doubling only works when the branches are equal.'], [am(i1 * r2 / r1), `That is the current in the ${r2} kΩ branch alone.`]],
      `V = ${am(i1)} × ${r1} kΩ = ${vo(i1 * r1 * 1e3)}. The ${r2} kΩ branch carries ${am(i1 * r1 / r2)}. Total = ${am(I)}.`); },
  () => { const r1 = pick([1, 2, 3, 4, 6]), r2 = pick([2, 3, 4, 6, 8, 12]), E = pick([12, 18, 24, 30]), V = E * r2 / (r1 + r2);
    return X(`A divider has ${E} V across R1 = ${r1} kΩ in series with R2. What R2 gives ${fx(V)} V across R2?`, k(r2),
      [[k(r1 * (E - V) / V), 'You inverted the ratio: R2/R1 = V<sub>R2</sub>/V<sub>R1</sub>.'], [k(r1 * V / E), 'Divide by the voltage across R1, not by E.'], [k(r1 + r2), 'That would be the total resistance.']],
      `V<sub>R1</sub> = ${E} − ${fx(V)} = ${fx(E - V)} V. Same current, so R2 = R1 × ${fx(V)}/${fx(E - V)} = ${k(r2)}.`); },
  () => { const r1 = pick([2, 4, 6, 10]), r2 = pick([2, 3, 5, 8, 10]), E = pick([10, 12, 20, 24]), I = E / (r1 + r2), P = I * I * r2;
    return X(`${E} V drives ${r1} Ω and ${r2} Ω in series. How much power does the ${r2} Ω resistor dissipate?`, wa(P),
      [[wa(E * E / r2), `You used the full ${E} V across ${r2} Ω, but it only gets part of it.`], [wa(E * I), 'That is the total power from the source.'], [wa(I * r2), 'P = I²R, not I·R.']],
      `I = ${E}/${r1 + r2} = ${am(I)}, P = I²R = ${am(I)}² × ${r2} = ${wa(P)}.`); },
  () => { const [a, b, c] = pick([[2, 3, 6], [4, 4, 2], [3, 6, 6], [2, 4, 4], [6, 12, 4]]), I = pick([6, 12, 18, 24]) * 1e-3, G = 1 / a + 1 / b + 1 / c, i = I * (1 / a) / G;
    return X(`A ${am(I)} source feeds ${a} kΩ ∥ ${b} kΩ ∥ ${c} kΩ. What current flows in the ${a} kΩ resistor?`, am(i),
      [[am(I * a / (a + b + c)), 'With three branches, use conductances: I<sub>k</sub> = I·G<sub>k</sub>/ΣG.'], [am(I / 3), 'Equal split only for equal resistors.'], [am(I * (b + c) / (a + b + c)), 'The two-resistor shortcut does not extend to three branches like this.']],
      `V = I × (${a}∥${b}∥${c}) = ${am(I)} × ${fx(1 / G)} kΩ = ${vo(I / G * 1e3)}, so I = V/${a} kΩ = ${am(i)}.`); }
];
const divPairV = (img, keys, capOld) => () => { const [r1, r2] = pick2([1, 2, 3, 4, 6, 8, 12]), I = pick([6, 9, 12, 15, 18, 24]) * 1e-3, V = I * par(r1, r2) * 1e3;
  return X(`A ${am(I)} source feeds ${r1} kΩ ∥ ${r2} kΩ. What voltage appears across the pair?`, vo(V),
    [[vo(I * (r1 + r2) * 1e3), 'The resistors are in parallel, not series.'], [vo(I * r1 * 1e3), 'You used one resistor; the source sees both.'], [vo(I * r2 * 1e3), 'You used one resistor; the source sees both.']],
    `R = ${r1} ∥ ${r2} = ${fx(par(r1, r2))} kΩ, V = ${am(I)} × ${fx(par(r1, r2))} kΩ = ${vo(V)}.`, img,
    [[keys[0], am(I)], [keys[1], r1 + ' kΩ'], [keys[2], r2 + ' kΩ'], ['I = ?', 'V = ?'], [capOld, 'Find the voltage across the parallel pair']]); };
const divSeriesI = () => { const [r1, r2] = pick2([1, 2, 3, 4, 5, 6, 8]), E = pick([6, 9, 12, 18, 24]), I = E / ((r1 + r2) * 1e3);
  return X(`${E} V across ${r1} kΩ and ${r2} kΩ in series: what current flows, and what is the voltage across the ${r1} kΩ resistor?`, `${am(I)}, ${vo(I * r1 * 1e3)}`,
    [[`${am(E / (r1 * 1e3))}, ${vo(E)}`, `The ${r1} kΩ resistor doesn't get the full ${E} V.`], [`${am(I)}, ${vo(I * r2 * 1e3)}`, 'Right current, but that voltage belongs to the other resistor.'], [`${am(E / (par(r1, r2) * 1e3))}, ${vo(E / 2)}`, 'Series resistors add; they are not in parallel.']],
    `I = ${E}/${r1 + r2} kΩ = ${am(I)}. V = ${am(I)} × ${r1} kΩ = ${vo(I * r1 * 1e3)}.`, 'f2',
    [['24 V', E + ' V'], ['2 kΩ', r1 + ' kΩ'], ['6 kΩ', r2 + ' kΩ'], ['V = ?', ''], ['Problem 2: voltage across the 6 kΩ resistor', `Find I and the voltage across ${r1} kΩ`]]); };
add('found.ex.1.0', ...DIV, divPairV('f1', ['12 mA', '3 kΩ', '6 kΩ'], 'Problem 1: current in the 3 kΩ resistor'));
add('found.ex.1.1', ...DIV, divSeriesI);
add('exam.0', ...DIV, divPairV('e1', ['9 mA', '2 kΩ', '4 kΩ'], 'Find the current in the 4 kΩ resistor'));

const REQ = [
  () => { const [a, b, c] = pick([[2, 3, 6], [4, 4, 2], [6, 6, 3], [12, 6, 4], [10, 10, 5], [3, 6, 2]]), R = 1 / (1 / a + 1 / b + 1 / c);
    return X(`What is the total resistance of ${a} Ω, ${b} Ω and ${c} Ω all in parallel?`, om(R),
      [[om(a + b + c), 'That is series.'], [om(a * b * c / (a + b + c)), 'Product over sum only works for two resistors.'], [om((a + b + c) / 3), 'That is the average, not the parallel combination.']],
      `1/R = 1/${a} + 1/${b} + 1/${c} = ${fx(1 / R)} S, so R = ${om(R)}. It is always smaller than the smallest resistor.`); },
  () => { const [rx, r] = pick([[6, 3], [12, 6], [10, 15], [4, 12], [20, 5], [6, 12], [8, 8]]), T = par(rx, r);
    return X(`What resistor must be placed in parallel with ${rx} Ω to get ${fx(T)} Ω?`, om(r),
      [[om(rx - T), 'Parallel resistances don’t subtract.'], [om(rx * T / (rx + T)), 'You combined them in parallel again instead of solving for R.'], [om(2 * T), 'That only works when the two are equal.']],
      `1/R = 1/${fx(T)} − 1/${rx}, so R = ${rx} × ${fx(T)}/(${rx} − ${fx(T)}) = ${om(r)}.`); },
  () => { const [r1, r2, r3, r4] = [pick([1, 2, 3, 4]), pick([6, 12, 4]), pick([2, 4, 6]), pick([2, 4, 6])], R = r1 + par(r2, r3 + r4);
    return X(`A ladder: ${r1} Ω in series with [${r2} Ω ∥ (${r3} Ω + ${r4} Ω)]. What is R<sub>T</sub>?`, om(R),
      [[om(r1 + r2 + r3 + r4), 'Not everything is in series.'], [om(r1 + par(par(r2, r3), r4)), 'Combine from the far end: the inner two are in series first.'], [om(par(r1 + r2, r3 + r4)), `The ${r1} Ω carries the full current, so it is in series.`]],
      `${r3} + ${r4} = ${r3 + r4} Ω, ∥ ${r2} Ω = ${om(par(r2, r3 + r4))}, + ${r1} Ω = ${om(R)}. Work inward from the end farthest from the source.`); },
  () => { const [rb, rc] = pick([[6, 3], [12, 6], [4, 4], [10, 15], [12, 4], [6, 12]]), ra = pick([2, 3, 4, 5, 8]), E = pick([12, 18, 24, 30]), R = ra + par(rb, rc), I = E / R;
    return X(`${E} V is applied across a–b. How much current does the source supply?`, am(I),
      [[am(E / (ra + rb + rc)), 'Two of the resistors are in parallel, not series.'], [am(E / ra), `You used only the ${ra} Ω.`], [am(E / par(rb, rc)), `You forgot the ${ra} Ω in series.`]],
      `R<sub>T</sub> = ${ra} + (${rb} ∥ ${rc}) = ${om(R)}, I = ${E}/${fx(R)} = ${am(I)}.`, 'f3',
      [['4 Ω', ra + ' Ω'], ['6 Ω', rb + ' Ω'], ['3 Ω', rc + ' Ω'], ['R_T →', ''], ['Problem 3: total resistance seen from a–b', `${E} V applied across a–b: find the current`]]); },
  () => { const [r1, r2] = pick2([1, 2, 3, 4, 6]), V = pick([6, 9, 12, 18]), P = V * V / ((r1 + r2) * 1e3);
    return X(`${V} V across ${r1} kΩ and ${r2} kΩ in series. What total power does the source deliver?`, wa(P),
      [[wa(V * V / (r1 * 1e3)), `You used only the ${r1} kΩ.`], [wa(V * V / (par(r1, r2) * 1e3)), 'Series resistors add.'], [wa(V / ((r1 + r2) * 1e3)), 'That is the current, not the power (P = V²/R).']],
      `P = V²/R<sub>T</sub> = ${V}²/${r1 + r2} kΩ = ${wa(P)}.`); }
];
add('found.quiz.0', ...REQ);
add('found.quiz.3', ...REQ);

const C1 = (q, ans, alts, why) => () => X(q, ans, alts, why);
add('found.quiz.1',
  C1('From outside, an ideal voltage source with a resistor in PARALLEL across it looks like…', 'Just the voltage source', [['The voltage source with that resistor in series', 'The parallel resistor never changes the terminal voltage.'], ['A current source', 'Only a source WITH SERIES resistance converts that way.'], ['An open circuit', 'An ideal source still sets the voltage.']], 'An ideal voltage source fixes the terminal voltage no matter what sits across it, so the parallel R only adds source current.'),
  C1('From outside, an ideal current source with a resistor in SERIES with it looks like…', 'Just the current source', [['The current source with that resistor in parallel', 'The series resistor can’t change the current an ideal source forces.'], ['A voltage source', 'Only a current source with PARALLEL resistance converts.'], ['A short circuit', 'It still forces its current.']], 'An ideal current source forces its current through anything in series, so that resistor doesn’t change what the rest of the circuit sees.'),
  C1('In superposition, a dependent (controlled) source is…', 'Left on: only independent sources are turned off', [['Turned off like the others', 'A dependent source depends on circuit variables; it stays in.'], ['Replaced by a short', 'Only independent voltage sources are shorted.'], ['Replaced by an open', 'Only independent current sources are opened.']], 'Only independent sources are switched off one at a time. Dependent sources stay in every sub-circuit.'),
  C1('An ideal ammeter in a circuit behaves like…', 'A short circuit (0 Ω)', [['An open circuit', 'That is an ideal voltmeter.'], ['A 1 kΩ resistor', 'An ideal meter adds no resistance.'], ['A current source', 'It measures current; it doesn’t force it.']], 'An ammeter goes in series, so ideally it adds no resistance: a short. A voltmeter goes in parallel and is ideally open.'));
add('found.quiz.2',
  C1('Current enters the + side of a resistor’s voltage. The resistor is…', 'Absorbing power', [['Delivering power', 'Resistors always absorb; delivering is for sources.'], ['Neither', 'P = VI is positive here.'], ['It depends on the size of R', 'The sign follows the reference directions, not R.']], 'Passive sign convention: current into the + terminal means P = VI > 0, absorbed.'),
  C1('Going clockwise around a loop you pass through a battery from − to +. In KVL that term is…', 'A voltage rise (+E)', [['A voltage drop (−E)', 'Going − to + gains potential: a rise.'], ['Nothing (0 V)', 'The battery still contributes E.'], ['E divided by the loop resistance', 'KVL adds voltages, not currents.']], 'Entering at − and leaving at + raises the potential by E. Just stay consistent around the loop.'),
  C1('KCL says that at any node…', 'Total current in = total current out', [['Total voltage in = total voltage out', 'KCL is about currents; KVL is about voltages.'], ['Every branch carries the same current', 'That is series elements, not a node.'], ['Current in = 0', 'Currents flow; only their algebraic sum is zero.']], 'Charge can’t pile up at a node, so the currents entering equal the currents leaving.'),
  C1('A current source arrow points UP. Inside the source, current flows…', 'Bottom to top, leaving through the top terminal', [['Top to bottom', 'The arrow shows the direction of the current.'], ['Either way', 'The arrow fixes it.'], ['It depends on the load', 'An ideal current source forces its direction.']], 'The arrow is the current’s direction: up through the source, out of the top terminal into the circuit.'));

/* ---------- Ch 8: conversions ---------- */
const CONV = [
  () => { const I = pick([2, 3, 4, 5, 6]), r = pick([2, 3, 4, 5, 6, 8]);
    return X(`Convert a ${I} A current source with ${r} Ω in parallel into a voltage source.`, `${vo(I * r)} with ${r} Ω in series`,
      [[`${vo(I * r)} with ${r} Ω in parallel`, 'A voltage source gets its resistor in series.'], [`${vo(I / r)} with ${r} Ω in series`, 'E = I × R, not I/R.'], [`${vo(I * r)} with no resistor`, 'The resistance moves; it doesn’t disappear.']],
      `E = I·R = ${I} × ${r} = ${vo(I * r)}, with the same ${r} Ω moved into series.`); },
  () => { const E1 = pick([12, 15, 18, 24]), E2 = pick([3, 4, 6, 9]), R = pick([2, 3, 4, 6]), aid = R_() < 0.5, I = (aid ? E1 + E2 : E1 - E2) / R;
    return X(`Two batteries, ${E1} V and ${E2} V, are in series ${aid ? 'aiding (+ to −)' : 'opposing (+ to +)'} with ${R} Ω. What current flows?`, am(I),
      [[am((aid ? E1 - E2 : E1 + E2) / R), aid ? 'They aid, so the voltages add.' : 'They oppose, so subtract.'], [am(E1 / R), `You ignored the ${E2} V battery.`], [am(Math.max(E1, E2) / R / 2), 'Combine the sources first, then I = E/R.']],
      `${aid ? 'Aiding' : 'Opposing'}: E = ${E1} ${aid ? '+' : '−'} ${E2} = ${aid ? E1 + E2 : E1 - E2} V, I = ${am(I)}.`); },
  () => { const E = pick([12, 18, 24, 30]), rs = pick([2, 3, 4, 6]), rl = pick([2, 3, 6, 8, 12]), IL = E / (rs + rl);
    return X(`A ${E} V source with ${rs} Ω internal resistance feeds ${rl} Ω. Convert to a current source and find the load current.`, am(IL),
      [[am(E / rs), `${am(E / rs)} is the source current I = E/R<sub>s</sub>; it then divides with the load.`], [am(E / rl), 'You ignored the internal resistance.'], [am(E / rs * rl / (rs + rl)), 'In the divider the OTHER resistor goes on top.']],
      `I = ${E}/${rs} = ${am(E / rs)} ∥ ${rs} Ω. Divider: I<sub>L</sub> = ${am(E / rs)} × ${rs}/(${rs} + ${rl}) = ${am(IL)}, the same as E/(R<sub>s</sub> + R<sub>L</sub>).`); },
  C1('Can an ideal voltage source with NO series resistance be converted into a current source?', 'No: it would need infinite current', [['Yes, with I = E/0', 'Dividing by zero means it can’t be done.'], ['Yes, with R = 1 Ω', 'You can’t invent a resistor.'], ['Only if E is small', 'The size of E doesn’t matter.']], 'Conversion needs a series resistance: I = E/R. With R = 0 there is no equivalent current source.')
];
add('ch8.ex.1.0', ...CONV, () => { const E = pick([10, 12, 18, 24]), r = pick([2, 3, 4, 6]), rl = pick([2, 4, 6, 8]), I = E / (r + rl);
  return X(`A ${rl} Ω load is connected across a–b. What current does it draw?`, am(I),
    [[am(E / rl), 'You ignored the source’s own resistance.'], [am(E / r), 'That is the short-circuit current (a–b shorted).'], [am(E / (r + rl) * r / rl), 'Series circuit: one current, I = E/(R + R<sub>L</sub>).']],
    `Series loop: I = ${E}/(${r} + ${rl}) = ${am(I)}.`, 'c8q3', [['12 V', E + ' V'], ['4 Ω', r + ' Ω'], ['Problem 3: convert to an equivalent current source', `Connect ${rl} Ω across a–b: find the current`]]); });
add('ch8.ex.1.1', ...CONV, () => { const up = pick([4, 5, 6, 8, 9]), dn = pick([1, 2, 3]), [ra, rb] = pick([[3, 6], [4, 4], [6, 12], [4, 12], [6, 3]]), V = (up - dn) * par(ra, rb);
  return X(`Find the current in the ${rb} Ω resistor.`, am(V / rb),
    [[am(V / ra), `That is the current in the ${ra} Ω resistor.`], [am(up - dn), 'That is the net source current before it divides.'], [am((up + dn) * par(ra, rb) / rb), `The ${dn} A source opposes the other, so subtract.`]],
    `Net source ${up - dn} A, V = ${up - dn} × (${ra} ∥ ${rb}) = ${vo(V)}, I = ${vo(V)}/${rb} Ω = ${am(V / rb)}.`, 'c8l1',
    [['6 A', up + ' A'], ['2 A', dn + ' A'], ['3 Ω', ra + ' Ω'], ['6 Ω', rb + ' Ω'], ['Problem 1: reduce to one source, find V', `Find the current in the ${rb} Ω resistor`]]); });

/* ---------- Ch 8: Δ–Y ---------- */
const DY = [
  () => { const r = pick([2, 3, 4, 5, 6, 8, 10]); return X(`A Y has three equal ${r} Ω arms. Convert it to a Δ. What is each Δ side?`, om(3 * r),
    [[om(r / 3), 'That is Δ → Y. Going Y → Δ multiplies by 3.'], [om(r), 'The values change when you convert.'], [om(2 * r), 'R<sub>Δ</sub> = 3R<sub>Y</sub>.']], `R<sub>Δ</sub> = 3R<sub>Y</sub> = ${om(3 * r)}.`); },
  () => { const a = pick([2, 3, 4, 6]), b = pick([2, 3, 6]), c = pick([1, 2, 4]), N = a * b + b * c + c * a;
    return X(`A Y has R<sub>a</sub> = ${a} Ω, R<sub>b</sub> = ${b} Ω, R<sub>c</sub> = ${c} Ω. Find the Δ side R<sub>ab</sub> (between a and b).`, om(N / c),
      [[om(N / a), 'Divide by the arm OPPOSITE side ab, which is R<sub>c</sub>.'], [om(a + b), 'That is just the path a–b through the Y, not the Δ side.'], [om(a * b / c), 'The numerator is the sum of all three pair products.']],
      `R<sub>ab</sub> = (R<sub>a</sub>R<sub>b</sub> + R<sub>b</sub>R<sub>c</sub> + R<sub>c</sub>R<sub>a</sub>)/R<sub>c</sub> = ${N}/${c} = ${om(N / c)}.`); },
  () => { const r = pick([3, 6, 9, 12, 15, 30]); return X(`Three equal ${r} Ω resistors form a Δ. What resistance is measured between two of its corners?`, om(2 * r / 3),
    [[om(r), 'The other two sides form a parallel path.'], [om(3 * r), 'They are not all in series.'], [om(r / 3), 'That is the Y arm, not the corner-to-corner resistance.']],
    `One side (${r} Ω) in parallel with the other two in series (${2 * r} Ω): ${r} ∥ ${2 * r} = ${om(2 * r / 3)}.`); },
  () => { const r = pick([2, 3, 4, 5, 10]); return X(`Three equal ${r} Ω resistors form a Y. What resistance is measured between two of its outer terminals?`, om(2 * r),
    [[om(3 * r), 'Only two arms lie on the path.'], [om(r), 'The current passes through two arms.'], [om(r / 2), 'The arms are in series on that path.']],
    `Between two terminals the path goes through two arms in series: ${om(2 * r)}. The third arm leads nowhere.`); },
  C1('When do you NEED a Δ–Y conversion?', 'When no resistors are simply in series or parallel (like an unbalanced bridge)', [['Whenever a circuit has three resistors', 'Only when series/parallel reduction gets stuck.'], ['In every bridge circuit', 'A balanced bridge needs no conversion.'], ['Only with current sources', 'It is a resistor-network tool.']], 'Δ–Y turns a stuck network into one you can reduce with series/parallel steps.')
];
add('ch8.ex.2.0', ...DY);
add('exam.1', ...DY.slice(0, 4), () => { const ab = pick([3, 4, 6, 8]), bc = pick([4, 6, 8, 12]), ca = pick([6, 8, 12]), S = ab + bc + ca, which = pick(['b', 'c']);
  const v = which === 'b' ? ab * bc / S : bc * ca / S, wrong = which === 'b' ? ab * ca / S : ab * bc / S;
  return X(`Find the Y arm R<sub>${which}</sub> for this Δ.`, om(v),
    [[om(wrong), `Use the two sides that touch corner ${which}.`], [om(S / 3), 'R/3 only works when all sides are equal.'], [om(which === 'b' ? bc : ca), 'Apply the formula; the arm isn’t one of the sides.']],
    `R<sub>${which}</sub> = (product of the two sides touching ${which})/ΣR = ${om(v)}.`, 'e2',
    [['R_ab = 6 Ω', `R_ab = ${ab} Ω`], ['R_bc = 6 Ω', `R_bc = ${bc} Ω`], ['R_ca = 12 Ω', `R_ca = ${ca} Ω`], ['Find the Y arm R_a (the arm at corner a)', `Find the Y arm R_${which} (the arm at corner ${which})`]]); });

/* ---------- Ch 8: bridge ---------- */
const BR = [
  () => { const r1 = pick([2, 3, 4, 6]), r3 = r1 * pick([2, 1.5, 3]), r2 = pick([4, 6, 8, 10]), bal = R_() < 0.5, r4 = bal ? r2 * r3 / r1 : r2 * r3 / r1 + pick([2, 3, 4]);
    return X(`A bridge has R1 = ${fx(r1)} Ω, R3 = ${fx(r3)} Ω (one side) and R2 = ${fx(r2)} Ω, R4 = ${fx(r4)} Ω (other side). Is it balanced?`, bal ? 'Yes: R1/R3 = R2/R4, so I<sub>5</sub> = 0' : 'No: R1/R3 ≠ R2/R4, so current flows in R5',
      [[bal ? 'No: R1/R3 ≠ R2/R4, so current flows in R5' : 'Yes: R1/R3 = R2/R4, so I<sub>5</sub> = 0', `Compare the ratios: ${fx(r1 / r3)} vs ${fx(r2 / r4)}.`], ['It depends on the source voltage', 'Balance depends only on the resistor ratios.'], ['It depends on R5', 'R5 doesn’t affect whether the bridge is balanced.']],
      `R1/R3 = ${fx(r1 / r3)}, R2/R4 = ${fx(r2 / r4)}. ${bal ? 'Equal, so balanced.' : 'Different, so not balanced.'}`); },
  () => { const r1 = pick([2, 3, 4]), k2 = pick([2, 3]), r2 = pick([2, 4, 6]), r3 = r1 * k2, r4 = r2 * k2, R = par(r1 + r3, r2 + r4);
    return X(`A balanced bridge: R1 = ${r1} Ω, R3 = ${r3} Ω on one side; R2 = ${r2} Ω, R4 = ${r4} Ω on the other; R5 = 10 Ω in the middle. What resistance does the source see?`, om(R),
      [[om(r1 + r2 + r3 + r4), 'The two sides are in parallel.'], [om(par(r1, r2) + par(r3, r4) + 10), 'Balanced means R5 carries nothing, so remove it.'], [om(par(r1, r3) + par(r2, r4)), 'Each side is a series pair; the sides are in parallel.']],
      `Balanced, so drop R5: (${r1} + ${r3}) ∥ (${r2} + ${r4}) = ${om(R)}.`); },
  () => { const r1 = pick([2, 3, 4, 6]), r3 = pick([2, 4, 6, 12]), E = pick([12, 18, 24]), V = E * r3 / (r1 + r3);
    return X(`In a balanced bridge driven by ${E} V, one side has R1 = ${r1} Ω (top) and R3 = ${r3} Ω (bottom). What is the voltage at the middle node (across R3)?`, vo(V),
      [[vo(E * r1 / (r1 + r3)), 'That is across R1.'], [vo(E / 2), 'Halfway only if R1 = R3.'], ['0 V', 'Zero is the voltage ACROSS R5, not at the node.']],
      `Divider: ${E} × ${r3}/(${r1} + ${r3}) = ${vo(V)}. The other middle node has the same voltage, which is why R5 carries 0 A.`); }
];
add('ch8.ex.3.0', ...BR,
  C1('A bridge is NOT balanced. How do you find the current in R5?', 'Δ–Y conversion, mesh or nodal analysis', [['Remove R5 and use series–parallel', 'Removing R5 only works when it carries no current (balanced).'], ['Short R5', 'Nothing justifies shorting it.'], ['I<sub>5</sub> = E/R5', 'R5 sees only the difference between the two middle-node voltages.']], 'Unbalanced means the middle nodes are at different voltages, so R5 carries current and the network won’t reduce by series–parallel.'),
  () => { const r1 = pick([2, 3, 4]), r3 = pick([4, 6, 8]), r2 = pick([3, 6, 9]), r4 = pick([6, 9, 12]), E = pick([12, 24]), va = E * r3 / (r1 + r3), vb = E * r4 / (r2 + r4);
    if (Math.abs(va - vb) < 0.5) throw new Error('retry');
    return X(`With R5 removed, a ${E} V bridge has R1 = ${r1} Ω over R3 = ${r3} Ω on one side and R2 = ${r2} Ω over R4 = ${r4} Ω on the other. What voltage would R5 see?`, vo(Math.abs(va - vb)),
      [[vo(va), 'That is one middle node; R5 sees the DIFFERENCE.'], [vo(va + vb), 'Subtract the two node voltages.'], ['0 V', `Only if the ratios match (${fx(r1 / r3)} vs ${fx(r2 / r4)}).`]],
      `Left middle: ${E} × ${r3}/${r1 + r3} = ${vo(va)}. Right middle: ${E} × ${r4}/${r2 + r4} = ${vo(vb)}. Difference ${vo(Math.abs(va - vb))}, so the bridge is unbalanced.`); });
add('ch8.quiz.1', ...BR, () => { const r1 = pick([2, 3, 4]), km = pick([2, 1.5]), m = pick([2, 3]), r3 = r1 * km, r2 = r1 * m, r4 = r2 * km, E = pick([12, 18, 24]), rs = pick([1, 2, 3]);
  const I = E / (rs + par(r1 + r3, r2 + r4)), i1 = I * (r2 + r4) / (r1 + r3 + r2 + r4);
  return X(`Find the current through R1.`, am(i1),
    [[am(I), 'That is the total source current; it splits between the two sides.'], [am(I - i1), 'That is the current in the R2–R4 side.'], [am(E / (rs + r1 + r3)), 'The other side is in parallel; find the total current first.']],
    `Balanced, so R5 carries 0. Total I = ${am(I)}. The R1–R3 side gets ${am(I)} × ${fx(r2 + r4)}/${fx(r1 + r3 + r2 + r4)} = ${am(i1)}.`, 'circ1',
    [['12 V', E + ' V'], ['Rs = 2 Ω', `Rs = ${rs} Ω`], ['R1 = 3 Ω', `R1 = ${fx(r1)} Ω`], ['R2 = 6 Ω', `R2 = ${fx(r2)} Ω`], ['R3 = 6 Ω', `R3 = ${fx(r3)} Ω`], ['R4 = 12 Ω', `R4 = ${fx(r4)} Ω`]]); });

/* ---------- Ch 8: nodal / mesh ---------- */
const NM = [
  () => { const E1 = pick([10, 12, 18, 24]), E2 = pick([4, 6, 8, 12]), [r1, r2, r3] = pick([[2, 2, 4], [4, 4, 2], [2, 4, 4], [6, 3, 2], [4, 2, 4]]), V = (E1 / r1 + E2 / r2) / (1 / r1 + 1 / r2 + 1 / r3);
    return X(`One node connects to ${E1} V through ${r1} Ω, to ${E2} V through ${r2} Ω, and to ground through ${r3} Ω. Find the node voltage.`, vo(V),
      [[vo((E1 + E2) / 2), 'Average of the sources ignores the resistors.'], [vo((E1 / r1 + E2 / r2) / (1 / r1 + 1 / r2)), `You left out the ${r3} Ω to ground.`], [vo(E1 * r3 / (r1 + r3)), `You ignored the ${E2} V branch.`]],
      `KCL: (V − ${E1})/${r1} + (V − ${E2})/${r2} + V/${r3} = 0 → V = ${vo(V)}.`); },
  () => { const V1 = pick([12, 10, 8, 15]), V2 = pick([4, 6, 3, 9]), R = pick([2, 3, 4, 5]), I = (V1 - V2) / R;
    return X(`Node voltages are V1 = ${V1} V and V2 = ${V2} V. What current flows from node 1 to node 2 through ${R} Ω?`, am(I),
      [[am(V1 / R), 'Use the voltage DIFFERENCE across the resistor.'], [am((V1 + V2) / R), 'Subtract, don’t add.'], [am(-I), 'Current flows from the higher node to the lower one.']],
      `I = (V1 − V2)/R = (${V1} − ${V2})/${R} = ${am(I)}.`); },
  () => { const n = pick([3, 4, 5]); return X(`A circuit has ${n} nodes, one chosen as reference, and no voltage sources. How many nodal equations do you need?`, String(n - 1),
    [[String(n), 'The reference node needs no equation (it is 0 V).'], [String(n - 2), 'Only the reference node is excluded.'], [String(n + 1), 'Count the non-reference nodes.']],
    `One equation per non-reference node: ${n} − 1 = ${n - 1}.`); },
  () => { const E1 = pick([12, 18, 24]), E2 = pick([3, 6, 9]), [a, b, c] = pick([[2, 3, 1], [1, 2, 3], [2, 2, 2], [4, 1, 1]]), I = (E1 - E2) / (a + b + c);
    return X(`A single loop has ${E1} V and ${E2} V opposing each other, and ${a} Ω, ${b} Ω, ${c} Ω. Find the loop current.`, am(I),
      [[am((E1 + E2) / (a + b + c)), 'The sources oppose, so subtract.'], [am(E1 / (a + b + c)), `You ignored the ${E2} V source.`], [am((E1 - E2) / Math.max(a, b, c)), 'All the resistors are in series around the loop.']],
      `KVL: ${E1} − ${E2} = I(${a} + ${b} + ${c}) → I = ${am(I)}.`); },
  C1('A current source sits on an OUTER branch (only one mesh passes through it). That mesh current…', 'Equals the source current (with the right sign)', [['Must be found from a supermesh', 'Supermesh is for a source SHARED by two meshes.'], ['Is zero', 'The source forces a current.'], ['Equals the source current times R', 'Mesh currents are currents.']], 'Only one mesh current flows through it, so that mesh current is the source value: one fewer unknown.'),
  C1('When a voltage source connects two non-reference nodes, you…', 'Form a supernode: KCL around both nodes plus V1 − V2 = E', [['Write KCL at each node through the source', 'You can’t write the source current with Ohm’s law.'], ['Short the source', 'That is only for finding R<sub>Th</sub>.'], ['Use a supermesh', 'Supermesh is for current sources in mesh analysis.']], 'Its current is unknown, so wrap both nodes in one bubble and add the source equation as the constraint.')
];
const nodeLadder = (img, keys, cap) => () => { const R0 = pick([2, 3, 4, 6]), I = pick([2, 3, 4, 6]), v1 = I * 2 * R0 / 3, v2 = v1 / 2, which = pick(['V2', 'mid', 'P']);
  const subs = [[keys[0], I + ' A'], [keys[1], R0 + ' Ω'], [keys[1], R0 + ' Ω'], [keys[1], R0 + ' Ω']];
  if (which === 'V2') return X('Use nodal analysis to find V2.', vo(v2), [[vo(v1), 'That is V1.'], [vo(I * R0 / 2), 'You treated V1 as fixed by the source alone.'], [vo(I * R0), 'Write both node equations; V2 depends on V1.']],
    `Solving the two node equations: V1 = ${vo(v1)}, and V2 = V1/2 = ${vo(v2)}.`, img, subs.concat([[cap, 'Find V2']]));
  if (which === 'mid') return X('Find the current through the resistor between V1 and V2.', am((v1 - v2) / R0), [[am(v1 / R0), 'Use V1 − V2 across that resistor.'], [am(I), 'The source current splits at node 1.'], [am(I / 2), 'Find V1 and V2 first.']],
    `V1 = ${vo(v1)}, V2 = ${vo(v2)}, I = (V1 − V2)/${R0} = ${am((v1 - v2) / R0)}.`, img, subs.concat([[cap, 'Find the current between V1 and V2']]));
  return X('How much power does the current source deliver?', wa(I * v1), [[wa(I * I * R0), 'Use P = V·I with the voltage across the source (V1).'], [wa(I * v2), 'The source sits at node 1, so use V1.'], [wa(I * I * R0 / 3), 'P<sub>source</sub> = I × V1.']],
    `P = I × V1 = ${I} × ${vo(v1)} = ${wa(I * v1)}.`, img, subs.concat([[cap, 'Find the power from the source']])); };
add('ch8.quiz.0', ...NM, nodeLadder('c8q4', ['2 A', '4 Ω'], 'Problem 4: write the nodal equations, find V1'));
add('exam.3', ...NM, nodeLadder('e5', ['6 A', '2 Ω'], 'Nodal analysis: find V1'));
add('ch8.quiz.2', ...NM, () => { const E1 = pick([10, 12, 15]), E2 = pick([2, 4, 6]), R1 = pick([1, 2, 3]), R2 = pick([2, 4, 6]), R3 = pick([1, 2, 3]);
  const a = R1 + R2, d = R2 + R3, det = a * d - R2 * R2, I1 = (E1 * d - R2 * E2) / det, I2 = (-a * E2 + R2 * E1) / det;
  return X(`Find the current supplied by the ${E1} V source (mesh current I₁).`, am(I1),
    [[am(I1 - I2), 'That is the current in the shared resistor.'], [am(E1 / (R1 + R2)), 'Mesh 2 also affects I₁; solve both equations.'], [am(I2), 'That is I₂.']],
    `${a}I₁ − ${R2}I₂ = ${E1} and −${R2}I₁ + ${d}I₂ = −${E2} → I₁ = ${am(I1)}, I₂ = ${am(I2)}.`, 'circ4',
    [['10 V', E1 + ' V'], ['R1 = 2 Ω', `R1 = ${R1} Ω`], ['R2 = 4 Ω', `R2 = ${R2} Ω`], ['R3 = 2 Ω', `R3 = ${R3} Ω`], ['4 V', E2 + ' V']]); });
add('exam.2', ...NM, () => { const E = pick([9, 12, 18, 24]), r1 = pick([1, 2, 3, 4]), [r2, r3] = pick([[6, 3], [4, 4], [3, 6], [12, 6]]), I = E / (r1 + par(r2, r3)), i3 = I * r2 / (r2 + r3);
  return X('Find the current in R3 (and the power it dissipates).', `${am(i3)}, ${wa(i3 * i3 * r3)}`,
    [[`${am(I)}, ${wa(I * I * r3)}`, 'R3 gets only its share of the source current.'], [`${am(I - i3)}, ${wa((I - i3) ** 2 * r3)}`, 'That is the current in R2.'], [`${am(i3)}, ${wa(i3 * r3)}`, 'P = I²R.']],
    `I = ${E}/(${r1} + ${r2}∥${r3}) = ${am(I)}. I<sub>R3</sub> = ${am(I)} × ${r2}/${r2 + r3} = ${am(i3)}, P = ${wa(i3 * i3 * r3)}.`, 'e4',
    [['12 V', E + ' V'], ['R1 = 3 Ω', `R1 = ${r1} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['R3 = 3 Ω', `R3 = ${r3} Ω`], ['Find the current in R2 (mesh or series–parallel)', 'Find the current in R3 and its power']]); });
add('ch8.quiz.3', ...NM, () => { const E = pick([12, 18, 24]), ra = pick([1, 2, 3]), rb = pick([2, 4, 6]), Is = pick([1, 2, 3]), i1 = (E - rb * Is) / (ra + rb), i2 = i1 + Is;
  if (i1 <= 0) throw new Error('retry');
  return X(`Find the voltage across the ${rb} Ω resistor.`, vo(rb * i2),
    [[vo(rb * i1), 'That resistor carries I2, not I1.'], [vo(E), 'The 12 V is shared around the outer loop.'], [vo(rb * Is), `${Is} A is only the difference I2 − I1.`]],
    `Supermesh: ${E} = ${ra}I1 + ${rb}I2 with I2 − I1 = ${Is} → I2 = ${am(i2)}, V = ${rb} × ${am(i2)} = ${vo(rb * i2)}.`, 'supermesh',
    [['12 V', E + ' V'], ['2 Ω', ra + ' Ω'], ['2 A', Is + ' A'], ['4 Ω', rb + ' Ω'], ['Problem 2: find I1 and I2 (both clockwise)', `Find the voltage across the ${rb} Ω resistor`]]); });
const snode = (img, keys, cap, f) => () => { const Is = pick([2, 3, 4]), ra = pick([2, 4, 5]), E = pick([1, 2, 4, 5]), rb = f ? ra : pick([2, 4, 5, 6]), v1 = (Is + E / rb) / (1 / ra + 1 / rb), v2 = v1 - E;
  if (v2 <= 0) throw new Error('retry');
  return X(`Find V2 and the current through the resistor at V2.`, `${vo(v2)}, ${am(v2 / rb)}`,
    [[`${vo(v1)}, ${am(v1 / rb)}`, 'Those use V1; V2 = V1 − E.'], [`${vo(v1 + E)}, ${am((v1 + E) / rb)}`, 'V1 is the + side, so V2 = V1 − E.'], [`${vo(v2)}, ${am(Is)}`, 'The source current splits between both resistors.']],
    `Supernode: ${Is} = V1/${ra} + V2/${rb}, V1 = V2 + ${E} → V2 = ${vo(v2)}, I = ${am(v2 / rb)}.`, img,
    [[keys[0], Is + ' A'], [keys[1], ra + ' Ω'], [keys[2], E + ' V'], [keys[3], rb + ' Ω'], [cap, 'Find V2 and the current at V2']]); };
add('ch8.quiz.4', ...NM, snode('supernode', ['3 A', '2 Ω', '2 V', '4 Ω'], 'Problem 3: find V1 and V2 (bubble V1, the 2 V source and V2)'));
add('exam.4', ...NM, snode('e6', ['2 A', '5 Ω', '5 V', '5 Ω'], 'Supernode: find V1', true));

/* ---------- Ch 9: superposition ---------- */
const SUP = [
  () => { const E1 = pick([12, 18, 24]), E2 = pick([6, 12]), [r1, r2, r3] = pick([[2, 2, 2], [4, 4, 2], [3, 6, 2], [6, 3, 6]]), V = (E1 / r1 + E2 / r2) / (1 / r1 + 1 / r2 + 1 / r3), a = E1 / r1 / (1 / r1 + 1 / r2 + 1 / r3) / r3, b = E2 / r2 / (1 / r1 + 1 / r2 + 1 / r3) / r3;
    return X(`${E1} V feeds a middle node through ${r1} Ω, ${E2} V feeds it through ${r2} Ω, and ${r3} Ω goes from the node to ground. Use superposition to find the current in ${r3} Ω.`, am(V / r3),
      [[am(a), `That is only the ${E1} V source’s share.`], [am(b), `That is only the ${E2} V source’s share.`], [am((E1 + E2) / (r1 + r2 + r3)), 'Each source sees the other resistors in series–parallel; work each case separately.']],
      `${E1} V alone gives ${am(a)}, ${E2} V alone gives ${am(b)}. Same direction, so I = ${am(V / r3)}.`); },
  () => { const a = pick([2, 3, 4, 5]), b = pick([1, 2, 3]), r = pick([2, 4, 5]);
    return X(`In a ${r} Ω resistor, source 1 alone gives ${a} A downward and source 2 alone gives ${b} A upward. What is the actual current and power?`, `${am(a - b)} down, ${wa((a - b) ** 2 * r)}`,
      [[`${am(a + b)} down, ${wa((a + b) ** 2 * r)}`, 'Opposite directions subtract.'], [`${am(a - b)} down, ${wa(a * a * r - b * b * r)}`, 'Find the net current first, then I²R.'], [`${am(a - b)} down, ${wa(a * a * r + b * b * r)}`, 'Power doesn’t superpose.']],
      `Net = ${a} − ${b} = ${am(a - b)} down, P = ${am(a - b)}² × ${r} = ${wa((a - b) ** 2 * r)}.`); },
  C1('Superposition can be used directly to find…', 'Currents and voltages (in linear circuits)', [['Power', 'Power is I²R, which isn’t linear.'], ['Energy stored', 'Energy depends on squares too.'], ['Anything, in any circuit', 'It needs a linear circuit.']], 'Add currents or voltages from each source, then compute power from the total.'),
  C1('When finding one source’s contribution, the OTHER current sources are replaced by…', 'Open circuits', [['Short circuits', 'Shorts are for voltage sources.'], ['Resistors equal to I', 'A source turned off leaves nothing behind.'], ['Nothing; they stay', 'Only one independent source is on at a time.']], 'A current source set to 0 A carries no current: an open.')
];
add('ch9.ex.1.0', ...SUP, () => { const E = pick([6, 10, 12, 20]), [r1, r2] = pick([[5, 5], [4, 4], [6, 3], [2, 6]]), Is = pick([1, 2, 3]), a = E * r2 / (r1 + r2), b = Is * par(r1, r2), which = pick(['E', 'I']);
  return X(`What does the ${which === 'E' ? E + ' V source' : Is + ' A source'} ALONE contribute to V<sub>X</sub>?`, vo(which === 'E' ? a : b),
    [[vo(which === 'E' ? b : a), 'That is the other source’s contribution.'], [vo(a + b), 'That is the total from both.'], [vo(which === 'E' ? E : Is * r2), which === 'E' ? 'The voltage divides between the two resistors.' : 'With the voltage source shorted, the resistors are in parallel.']],
    which === 'E' ? `Current source opened: divider ${E} × ${r2}/${r1 + r2} = ${vo(a)}.` : `Voltage source shorted: ${Is} × (${r1} ∥ ${r2}) = ${vo(b)}.`, 'c9q4',
    [['10 V', E + ' V'], ['5 Ω', r1 + ' Ω'], ['5 Ω', r2 + ' Ω'], ['2 A', Is + ' A'], ['Problem 4: find V_X by superposition', 'Find one source’s contribution to V_X']]); });
const supCirc = (img, keys, cap) => () => { const E = pick([9, 12, 18]), [r1, r2] = pick([[6, 3], [3, 6], [4, 4], [2, 6]]), Is = pick([1, 2, 3]), a = E / (r1 + r2), b = Is * r1 / (r1 + r2), V = (a + b) * r2;
  return X(`Find the voltage across R2 (${r2} Ω).`, vo(V),
    [[vo(a * r2), 'Only the voltage source’s share.'], [vo(b * r2), 'Only the current source’s share.'], [vo(E), 'R2 doesn’t get the full source voltage.']],
    `I<sub>R2</sub> = ${am(a)} + ${am(b)} = ${am(a + b)}, V = ${am(a + b)} × ${r2} = ${vo(V)}.`, img,
    [[keys[0], E + ' V'], [keys[1], (keys[1].startsWith('R1') ? 'R1 = ' : '') + r1 + ' Ω'], [keys[2], (keys[2].startsWith('R2') ? 'R2 = ' : '') + r2 + ' Ω'], [keys[3], Is + ' A']].concat(cap ? [[cap, 'Superposition: find V across the right resistor'], ['I ↓', 'V ?']] : [])); };
add('ch9.quiz.1', ...SUP, supCirc('circ3', ['12 V', 'R1 = 6 Ω', 'R2 = 3 Ω', '3 A']));
add('exam.5', ...SUP, supCirc('e7', ['18 V', '6 Ω', '3 Ω', '3 A'], 'Superposition: find I in the 3 Ω resistor'));
const PTRAP = [SUP[1], SUP[2], () => { const [v1, v2] = pick2([2, 3, 4, 6]), r = pick([2, 4, 8]);
  return X(`Superposition gives ${v1} V and ${v2} V (same polarity) across a ${r} Ω resistor. What power does it dissipate?`, wa((v1 + v2) ** 2 / r),
    [[wa((v1 * v1 + v2 * v2) / r), 'Add the voltages first; powers don’t add.'], [wa((v1 + v2) / r), 'That is the current.'], [wa((v1 + v2) ** 2 * r), 'P = V²/R.']],
    `V = ${v1 + v2} V, P = ${v1 + v2}²/${r} = ${wa((v1 + v2) ** 2 / r)}.`); }];
add('ch9.quiz.2', ...PTRAP); add('exam.6', ...PTRAP);

/* ---------- Ch 9: Thévenin / Norton / max power ---------- */
const TH = [
  () => { const E = pick([12, 18, 24, 30]), r = pick([2, 3, 4, 6]); return X(`Convert E<sub>Th</sub> = ${E} V, R<sub>Th</sub> = ${r} Ω into a Norton equivalent.`, NT(E / r, r),
    [[NT(E * r, r), 'I<sub>N</sub> = E<sub>Th</sub>/R<sub>Th</sub>.'], [NT(E / r, 1 / r), 'The resistance stays the same.'], [NT(E, r), 'The short-circuit current is E/R.']], `I<sub>N</sub> = ${E}/${r} = ${am(E / r)}, R<sub>N</sub> = ${r} Ω.`); },
  () => { const Voc = pick([10, 12, 15, 20, 24]), r = pick([2, 4, 5]); const Isc = Voc / r; return X(`A network measures ${Voc} V with its terminals open and ${fx(Isc)} A with them shorted. What is R<sub>Th</sub>?`, om(r),
    [[om(Voc * Isc), 'Divide, don’t multiply.'], [om(Isc / Voc), 'R = V<sub>oc</sub>/I<sub>sc</sub>.'], [om(Voc), 'That is E<sub>Th</sub>.']], `R<sub>Th</sub> = V<sub>oc</sub>/I<sub>sc</sub> = ${Voc}/${fx(Isc)} = ${om(r)}.`); },
  () => { const E = pick([12, 18, 24]), r = pick([2, 3, 4, 6]), I = pick([1, 1.5, 2]); const RL = E / I - r; if (RL <= 0) throw new Error('retry');
    return X(`E<sub>Th</sub> = ${E} V, R<sub>Th</sub> = ${r} Ω. What load gives a load current of ${am(I)}?`, om(RL),
      [[om(E / I), 'That is the TOTAL resistance; subtract R<sub>Th</sub>.'], [om(r), 'Matching gives max power, not this current.'], [om(E / I + r), 'Subtract R<sub>Th</sub>, don’t add it.']], `R<sub>Th</sub> + R<sub>L</sub> = ${E}/${I} = ${fx(E / I)} Ω, so R<sub>L</sub> = ${om(RL)}.`); },
  () => { const E = pick([12, 20, 24]), r = pick([2, 4, 6]), rl = pick([2, 4, 6, 10, 12]); const V = E * rl / (r + rl);
    return X(`E<sub>Th</sub> = ${E} V, R<sub>Th</sub> = ${r} Ω drives a ${rl} Ω load. What is the load voltage?`, vo(V),
      [[vo(E), 'Some voltage drops across R<sub>Th</sub>.'], [vo(E * r / (r + rl)), 'That is the drop across R<sub>Th</sub>.'], [vo(E / 2), 'Half only when R<sub>L</sub> = R<sub>Th</sub>.']], `V<sub>L</sub> = ${E} × ${rl}/(${r} + ${rl}) = ${vo(V)}.`); }
];
const thLoad = () => { const t = thevBase(), rl = pick([2, 4, 6, 8, 12]), I = t.eth / (t.rth + rl);
  return X(`A ${rl} Ω load is connected across a–b. What current does it draw?`, am(I),
    [[am(t.E / (t.r1 + rl)), 'Find the Thévenin equivalent first; R2 shares the current.'], [am(t.eth / rl), 'You forgot R<sub>Th</sub>.'], [am(t.E / (t.r1 + t.r2 + rl)), 'The load is in parallel with R2, not in series with both.']],
    `E<sub>Th</sub> = ${vo(t.eth)}, R<sub>Th</sub> = ${om(t.rth)}, I = ${vo(t.eth)}/(${fx(t.rth)} + ${rl}) = ${am(I)}.`, 'c9q1', thSubs(t).concat([['Problems 1–3: Thévenin, max power and Norton across a–b', `A ${rl} Ω load across a–b: find its current`]])); };
add('ch9.ex.2.0', ...TH, thLoad); add('ch9.ex.2.1', ...TH, thLoad);
add('ch9.quiz.0', ...TH, () => { const E = pick([12, 18, 24]), [r1, r2] = pick([[3, 6], [6, 3], [4, 4], [6, 12]]), r3 = pick([1, 2, 3]), rl = pick([2, 4, 6]), eth = E * r2 / (r1 + r2), rth = par(r1, r2) + r3, I = eth / (rth + rl);
  return X(`Find the power delivered to R<sub>L</sub> = ${rl} Ω.`, wa(I * I * rl),
    [[wa(eth * eth / (4 * rth)), 'That is the MAX power, reached only if R<sub>L</sub> = R<sub>Th</sub>.'], [wa(I * rl), 'P = I²R.'], [wa((E / (rth + rl)) ** 2 * rl), 'Use E<sub>Th</sub>, not the source voltage.']],
    `E<sub>Th</sub> = ${vo(eth)}, R<sub>Th</sub> = ${om(rth)}, I = ${am(I)}, P = I²R<sub>L</sub> = ${wa(I * I * rl)}.`, 'circ2',
    [['18 V', E + ' V'], ['R1 = 3 Ω', `R1 = ${r1} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['R3 = 2 Ω', `R3 = ${r3} Ω`], ['RL = 4 Ω', `RL = ${rl} Ω`]]); });
add('exam.7', ...TH, () => { const E = pick([12, 18, 24, 30]), [r1, r2] = pick([[10, 15], [6, 12], [4, 4], [3, 6]]), r3 = pick([2, 3, 4]), eth = E * r2 / (r1 + r2), rth = par(r1, r2) + r3;
  return X('Find the Norton equivalent at a–b.', NT(eth / rth, rth),
    [[NT(E / r1, rth), 'Shorting a–b: the current through R3 divides from R2, not E/R1.'], [NT(eth / rth, r1 + r2 + r3), 'R<sub>N</sub> = R<sub>Th</sub>: the source is shorted, so R1 ∥ R2, plus R3.'], [NT(E / (r1 + r2 + r3), rth), 'I<sub>N</sub> = E<sub>Th</sub>/R<sub>Th</sub>.']],
    `E<sub>Th</sub> = ${vo(eth)}, R<sub>Th</sub> = ${om(rth)}, I<sub>N</sub> = ${am(eth / rth)}.`, 'e9',
    [['30 V', E + ' V'], ['R1 = 10 Ω', `R1 = ${r1} Ω`], ['R2 = 15 Ω', `R2 = ${r2} Ω`], ['R3 = 4 Ω', `R3 = ${r3} Ω`], ['Find the Thévenin equivalent at a–b', 'Find the Norton equivalent at a–b']]); });
const MP = [
  () => { const E = pick([12, 18, 24]), r = pick([2, 3, 4, 6]), kk = pick([2, 3, 0.5]); const RL = kk * r, P = E * E * RL / (r + RL) ** 2;
    return X(`E<sub>Th</sub> = ${E} V, R<sub>Th</sub> = ${r} Ω. What power reaches a ${fx(RL)} Ω load?`, wa(P),
      [[wa(E * E / (4 * r)), 'That is the maximum, only when R<sub>L</sub> = R<sub>Th</sub>.'], [wa(E * E / RL), 'Some voltage drops across R<sub>Th</sub>.'], [wa(E * E / (r + RL)), 'That is the total power from the source.']],
      `I = ${E}/(${r} + ${fx(RL)}) = ${am(E / (r + RL))}, P = I²R<sub>L</sub> = ${wa(P)}. Less than the max ${wa(E * E / (4 * r))}.`); },
  () => { const kk = pick([1, 2, 3, 4, 9]); return X(`What is the efficiency when R<sub>L</sub> = ${kk === 1 ? '' : kk}R<sub>Th</sub>?`, `${fx(100 * kk / (1 + kk))}%`,
    [[`${fx(100 / (1 + kk))}%`, 'Efficiency = R<sub>L</sub>/(R<sub>L</sub> + R<sub>Th</sub>).'], ['100%', 'Some power is always lost in R<sub>Th</sub>.'], [kk === 1 ? '25%' : '50%', kk === 1 ? 'Half the power reaches the load.' : '50% is only at R<sub>L</sub> = R<sub>Th</sub>.']],
    `η = R<sub>L</sub>/(R<sub>L</sub> + R<sub>Th</sub>) = ${kk}/${kk + 1} = ${fx(100 * kk / (1 + kk))}%.`); },
  () => { const [r1, r2] = pick([[6, 3], [4, 12], [10, 10], [6, 12]]), r3 = pick([0, 1, 2, 4]); const R = par(r1, r2) + r3;
    return X(`A source with R1 = ${r1} Ω in series, R2 = ${r2} Ω across the output${r3 ? `, then R3 = ${r3} Ω in series to the terminals` : ''}. What load gets maximum power?`, om(R),
      [[om(r1 + r2 + r3), 'With the source shorted, R1 and R2 are in parallel.'], [om(r2 + r3), 'R1 also connects across once the source is shorted.'], [om(r1), 'Find R<sub>Th</sub> of the whole network.']],
      `R<sub>L</sub> = R<sub>Th</sub> = ${r1} ∥ ${r2}${r3 ? ` + ${r3}` : ''} = ${om(R)}.`); }
];
add('ch9.ex.3.0', ...MP); add('exam.8', ...MP);
add('ch9.quiz.3', ...MP, () => { const I = pick([2, 3, 4, 6]), r = pick([4, 6, 8, 10]);
  return X('At maximum power, what are the load current and load voltage?', `${am(I / 2)}, ${vo(I * r / 2)}`,
    [[`${am(I)}, ${vo(I * r)}`, 'At R<sub>L</sub> = R<sub>N</sub> the current splits in half.'], [`${am(I / 2)}, ${vo(I * r)}`, 'V = (I/2) × R<sub>L</sub>.'], [`${am(I / 4)}, ${vo(I * r / 4)}`, 'Equal resistors split the current in half.']],
    `R<sub>L</sub> = ${r} Ω equals R<sub>N</sub>, so I<sub>L</sub> = ${am(I / 2)} and V = ${am(I / 2)} × ${r} = ${vo(I * r / 2)}.`, 'c9l1', [['I_N = 3 A', `I_N = ${I} A`], ['R_N = 8 Ω', `R_N = ${r} Ω`], ['Problem 1: R_L for maximum power, and that power', 'At maximum power: find I_L and V_L']]); });
add('ch9.quiz.4', MP[1],
  C1('Maximum power transfer (R<sub>L</sub> = R<sub>Th</sub>) gives…', 'The most power to the load, at only 50% efficiency', [['The highest efficiency', 'Efficiency keeps rising as R<sub>L</sub> grows.'], ['100% efficiency', 'Half is lost in R<sub>Th</sub>.'], ['The largest load current', 'The largest current is with R<sub>L</sub> = 0.']], 'Matched loads get the most power, but R<sub>Th</sub> burns an equal amount.'),
  C1('For the highest EFFICIENCY, the load should be…', 'Much larger than R<sub>Th</sub>', [['Equal to R<sub>Th</sub>', 'That maximizes power, not efficiency.'], ['Much smaller than R<sub>Th</sub>', 'Then most power is lost in R<sub>Th</sub>.'], ['0 Ω (a short)', 'A short gets no power at all.']], 'η = R<sub>L</sub>/(R<sub>L</sub> + R<sub>Th</sub>) approaches 100% as R<sub>L</sub> ≫ R<sub>Th</sub>. Power companies work this way.'));

/* ---------- Ch 10: capacitors ---------- */
const CAP = [
  () => { const r = pick([1, 2, 5, 10]), c = pick([10, 20, 47, 100]); const t = r * 1e3 * c * 1e-6;
    return X(`What is τ for R = ${r} kΩ and C = ${c} µF?`, se(t), [[se(t * 5), 'That is 5τ, the full-charge time.'], [se(r * 1e3 / (c * 1e-6)), 'τ = R × C.'], [se(t / 1000), 'Check kΩ × µF = ms.']], `τ = ${r} kΩ × ${c} µF = ${se(t)}.`); },
  () => { const E = pick([10, 12, 20, 24]), n = pick([1, 2, 3]); const v = E * (1 - Math.exp(-n));
    return X(`An uncharged capacitor charges toward ${E} V. What is v<sub>C</sub> after ${n}τ?`, vo(v),
      [[vo(E * Math.exp(-n)), 'That is the remaining gap, not v<sub>C</sub>.'], [vo(E * n / 5), 'The rise is exponential, not linear.'], [vo(E), 'Full charge takes about 5τ.']], `v<sub>C</sub> = ${E}(1 − e<sup>−${n}</sup>) = ${vo(v)}.`); },
  () => { const E = pick([10, 12, 20, 24]), R = pick([1, 2, 4, 5]); return X(`An uncharged capacitor in series with ${R} kΩ is switched onto ${E} V. What is i<sub>C</sub> at t = 0⁺?`, am(E / (R * 1e3)),
    [['0 A', 'An uncharged capacitor acts as a SHORT at t = 0⁺, not an open.'], [am(E / (R * 1e3) * 0.368), 'That is the current after one τ.'], [am(E / (R * 1e3) / 5), 'At t = 0⁺ all of E is across R.']], `v<sub>C</sub>(0⁺) = 0, so all ${E} V is across R: i = ${E}/${R} kΩ = ${am(E / (R * 1e3))}.`); },
  () => { const V0 = pick([10, 12, 20, 24]), t = pick([1, 2, 5]), n = pick([1, 2]); const v = V0 * Math.exp(-n);
    return X(`A capacitor charged to ${V0} V discharges with τ = ${t} ms. What is v<sub>C</sub> at t = ${n * t} ms?`, vo(v),
      [[vo(V0 * (1 - Math.exp(-n))), 'That is a charging curve; here it decays.'], [vo(V0 / (n + 1)), 'Use e<sup>−t/τ</sup>.'], ['0 V', 'It takes about 5τ to fully discharge.']], `v = ${V0}e<sup>−${n * t}/${t}</sup> = ${V0}e<sup>−${n}</sup> = ${vo(v)}.`); },
  () => { const [c1, c2] = pick([[2, 4], [10, 22], [1, 3], [4.7, 10]]), V = pick([6, 10, 12]); return X(`${c1} µF and ${c2} µF are in PARALLEL across ${V} V. What is the total charge?`, eng((c1 + c2) * 1e-6 * V, 'C'),
    [[eng(par(c1, c2) * 1e-6 * V, 'C'), 'Parallel capacitors ADD.'], [eng(c1 * 1e-6 * V, 'C'), 'That is one capacitor’s charge.'], [eng((c1 + c2) * 1e-6 / V, 'C'), 'Q = CV.']], `C<sub>T</sub> = ${fx(c1 + c2)} µF, Q = ${fx(c1 + c2)} µF × ${V} V = ${eng((c1 + c2) * 1e-6 * V, 'C')}.`); },
  () => { const C = pick([10, 47, 100, 220]), V = pick([5, 10, 12, 20]); const W = 0.5 * C * 1e-6 * V * V;
    return X(`How much energy does a ${C} µF capacitor store at ${V} V?`, eng(W, 'J'), [[eng(2 * W, 'J'), 'You forgot the ½.'], [eng(0.5 * C * 1e-6 * V, 'J'), 'Square V.'], [eng(C * 1e-6 * V, 'J'), 'That is the charge Q (in C), not energy.']], `W = ½CV² = ½ × ${C} µF × ${V}² = ${eng(W, 'J')}.`); },
  C1('If the plate spacing d of a capacitor is doubled (all else equal), C…', 'Halves', [['Doubles', 'C = εA/d, so C goes DOWN when d goes up.'], ['Stays the same', 'C depends on d.'], ['Quarters', 'C is proportional to 1/d, not 1/d².']], 'C = εA/d: double d, half the capacitance.')
];
add('ch10.ex.1.0', ...CAP); add('exam.10', ...CAP);
add('ch10.ex.1.1', ...CAP, () => { const r = pick([1, 2, 5]), c = pick([10, 20, 50, 100]), E = pick([10, 12, 20, 24]); const t = r * 1e3 * c * 1e-6;
  return X(`With E = ${E} V, what is v<sub>C</sub> one τ after the switch closes, and when is that?`, `${vo(0.632 * E)} at ${se(t)}`,
    [[`${vo(0.368 * E)} at ${se(t)}`, '36.8% is what is LEFT to charge, not v<sub>C</sub>.'], [`${vo(E)} at ${se(t)}`, 'Full charge takes about 5τ.'], [`${vo(0.632 * E)} at ${se(5 * t)}`, 'One τ = RC, not 5RC.']],
    `τ = RC = ${se(t)}; after one τ, v<sub>C</sub> = 63.2% × ${E} = ${vo(0.632 * E)}.`, 'c10q5', [['E', E + ' V'], ['R = 2 kΩ', `R = ${r} kΩ`], ['C = 50 µF', `C = ${c} µF`], ['Problem 5: how long to fully charge?', 'Find v_C after one τ']]); });
const capSeries2 = (img, labels) => () => { const E = pick([6, 12, 18, 24]), [c1, c2] = pick([[2, 6], [3, 6], [1, 2], [4, 12], [6, 3]]), ct = par(c1, c2);
  return X(`Find the total capacitance and the charge on each capacitor.`, `${fx(ct)} µF, ${eng(ct * E * 1e-6, 'C')}`,
    [[`${fx(c1 + c2)} µF, ${eng((c1 + c2) * E * 1e-6, 'C')}`, 'Series capacitors combine like PARALLEL resistors.'], [`${fx(ct)} µF, ${eng(ct * E * 1e-6 / 2, 'C')}`, 'Series capacitors all carry the SAME charge.'], [`${fx(ct)} µF, ${eng(c1 * E * 1e-6, 'C')}`, 'Q = C<sub>T</sub>E, not C1·E.']],
    `C<sub>T</sub> = ${c1}×${c2}/${c1 + c2} = ${fx(ct)} µF. Series means equal charge: Q = ${fx(ct)} µF × ${E} V = ${eng(ct * E * 1e-6, 'C')}.`, img,
    [[labels[0], E + ' V'], [labels[1], c1 + ' µF'], [labels[2], c2 + ' µF'], [labels[3], 'Find C_T and the charge on each']]); };
add('ch10.ex.2.0', ...CAP.slice(4), capSeries2('c10l3', ['24 V', '2 µF', '6 µF', 'Problem 3: find Q and the voltage on each capacitor']));
add('exam.14', ...CAP.slice(4), capSeries2('e17', ['18 V', '3 µF', '6 µF', 'Find the voltage across the 3 µF capacitor']));
add('ch10.ex.3.0',
  () => { const c = pick([1, 2, 4, 5, 10]); return X(`For the graph above on a ${c} µF capacitor, what is i<sub>C</sub> while v<sub>C</sub> is flat?`, '0 A',
    [[am(c * 1e-6 * 5000), 'That is during the ramp. A flat line has zero slope.'], [am(c * 1e-6 * 10), 'i = C·dv/dt, and dv/dt = 0 here.'], ['It can’t be found', 'Zero slope means zero current.']], 'i = C·dv/dt and the slope is 0, so i = 0. A capacitor at constant voltage acts like an open.'); },
  () => { const c = pick([1, 2, 4, 5, 10]); return X(`For the graph above on a ${c} µF capacitor, how much charge is stored once v<sub>C</sub> reaches 10 V?`, eng(c * 1e-6 * 10, 'C'),
    [[eng(c * 1e-6 * 5, 'C'), 'Use the final voltage, 10 V.'], [eng(0.5 * c * 1e-6 * 100, 'C'), 'That is the energy formula.'], [eng(c * 1e-6 / 10, 'C'), 'Q = CV.']], `Q = CV = ${c} µF × 10 V = ${eng(c * 1e-6 * 10, 'C')}.`); },
  () => { const c = pick([1, 2, 4, 5, 10]); return X(`For the graph above on a ${c} µF capacitor, how much energy is stored at 10 V?`, eng(0.5 * c * 1e-6 * 100, 'J'),
    [[eng(c * 1e-6 * 100, 'J'), 'You forgot the ½.'], [eng(0.5 * c * 1e-6 * 10, 'J'), 'Square the voltage.'], [eng(0.5 * c * 1e-6 * 25, 'J'), 'Use 10 V, not 5 V.']], `W = ½CV² = ½ × ${c} µF × 10² = ${eng(0.5 * c * 1e-6 * 100, 'J')}.`); });
add('ch10.quiz.0', ...CAP.slice(0, 4), () => { const E = pick([10, 12, 20, 24]), [r1, r2] = pick([[10, 10], [5, 20], [20, 5], [4, 4]]), c = pick([10, 20, 50]), which = pick(['i0', 'vf']);
  const subs = [['20 V', E + ' V'], ['R1 = 10 kΩ', `R1 = ${r1} kΩ`], ['R2 = 10 kΩ', `R2 = ${r2} kΩ`], ['C = 20 µF', `C = ${c} µF`]];
  if (which === 'i0') return X('What current does the source supply at t = 0⁺ (capacitor uncharged)?', am(E / (r1 * 1e3)),
    [[am(E / ((r1 + r2) * 1e3)), 'At t = 0⁺ the capacitor is a short across R2.'], ['0 A', 'An uncharged capacitor is a short, not an open, at t = 0⁺.'], [am(E / (par(r1, r2) * 1e3)), 'R2 is shorted out, so only R1 limits the current.']],
    `At t = 0⁺, C is a short across R2, so I = ${E}/${r1} kΩ = ${am(E / (r1 * 1e3))}.`, 'circ5', subs);
  return X('What is the final (steady-state) capacitor voltage?', vo(E * r2 / (r1 + r2)),
    [[vo(E), 'In steady state C is open, and R1–R2 form a divider.'], [vo(E * r1 / (r1 + r2)), 'That is across R1.'], ['0 V', 'The capacitor charges up to the voltage across R2.']],
    `C → open: v<sub>C</sub>(∞) = ${E} × ${r2}/(${r1} + ${r2}) = ${vo(E * r2 / (r1 + r2))}.`, 'circ5', subs); });
add('ch10.quiz.1', CAP[6], CAP[4], CAP[5]);
add('ch10.quiz.2', CAP[6], CAP[5], () => { const n = pick([2, 3, 4]), c = pick([10, 20, 30, 60]); return X(`${n} identical ${c} µF capacitors in SERIES. What is C<sub>T</sub>?`, eng(c / n * 1e-6, 'F'),
  [[eng(c * n * 1e-6, 'F'), 'That is parallel.'], [eng(c * 1e-6, 'F'), 'Series capacitance is smaller than each one.'], [eng(c / (n * n) * 1e-6, 'F'), 'For n equal capacitors in series, C/n.']], `Equal capacitors in series: C/n = ${c}/${n} = ${fx(c / n)} µF.`); });
add('ch10.quiz.3', ...CAP.slice(1, 4));
add('ch10.quiz.4', CAP[0], CAP[1], () => { const [r1, r2] = pick([[4, 4], [6, 3], [10, 10], [2, 6]]), c = pick([10, 20, 50]), rp = par(r1, r2);
  return X(`During DISCHARGE, the source is disconnected and C (${c} µF) discharges through ${r1} kΩ and ${r2} kΩ in SERIES. During charging it saw ${r1} kΩ ∥ ${r2} kΩ. Find both τ values.`, `${se(rp * c * 1e-3)} charging, ${se((r1 + r2) * c * 1e-3)} discharging`,
    [[`${se((r1 + r2) * c * 1e-3)} charging, ${se(rp * c * 1e-3)} discharging`, 'Swapped.'], [`${se(rp * c * 1e-3)} for both`, 'Each phase has its own R<sub>Th</sub>.'], [`${se(r1 * c * 1e-3)} for both`, 'Use R<sub>Th</sub> seen by C in each phase.']],
    `Charging: ${fx(rp)} kΩ × ${c} µF = ${se(rp * c * 1e-3)}. Discharging: ${r1 + r2} kΩ × ${c} µF = ${se((r1 + r2) * c * 1e-3)}.`); });
add('exam.9', ...CAP.slice(0, 4), () => { const E = pick([10, 12, 20]), [r1, r2] = pick([[4, 4], [2, 6], [6, 3], [10, 10]]), c = pick([10, 25, 50]);
  return X('What is the final capacitor voltage?', vo(E * r2 / (r1 + r2)), [[vo(E), 'R1 and R2 divide the voltage once C is open.'], [vo(E * r1 / (r1 + r2)), 'That is across R1.'], ['0 V', 'C charges to the voltage across R2.']],
    `Steady state, C = open: v<sub>C</sub> = ${E} × ${r2}/${r1 + r2} = ${vo(E * r2 / (r1 + r2))}.`, 'e12',
    [['10 V', E + ' V'], ['R1 = 4 kΩ', `R1 = ${r1} kΩ`], ['R2 = 4 kΩ', `R2 = ${r2} kΩ`], ['C = 25 µF', `C = ${c} µF`], ['Find τ for the charging phase', 'Find the final capacitor voltage']]); });

/* ---------- Ch 11: inductors ---------- */
const IND = [
  () => { const E = pick([10, 12, 20, 24]), R = pick([2, 4, 5, 10]), L = pick([1, 2, 5]); const If = E / R;
    return X(`An RL circuit (${R} Ω, ${L} H) is switched onto ${E} V with no initial current. What is i<sub>L</sub> after one τ?`, am(0.632 * If),
      [[am(If), 'The final value takes about 5τ.'], [am(0.368 * If), '36.8% is what is left to rise.'], [am(0.632 * E / L), 'The final current is E/R.']], `i<sub>L</sub>(∞) = ${E}/${R} = ${am(If)}, after one τ: 63.2% → ${am(0.632 * If)}.`); },
  () => { const E = pick([10, 12, 24]); return X(`An RL circuit is switched onto ${E} V with no initial current. What is v<sub>L</sub> at t = 0⁺?`, vo(E),
    [['0 V', 'At t = 0⁺ the inductor is an OPEN, so it takes the whole source voltage.'], [vo(E / 2), 'No current yet, so no drop across R.'], [vo(0.632 * E), 'That is a time-constant value, not t = 0⁺.']], `i<sub>L</sub>(0⁺) = 0, so v<sub>R</sub> = 0 and v<sub>L</sub> = ${E} V.`); },
  () => { const [a, b] = pick2([2, 3, 4, 5, 6, 10]); return X(`${a} H and ${b} H in SERIES (no mutual coupling). What is L<sub>T</sub>?`, eng(a + b, 'H'),
    [[eng(par(a, b), 'H'), 'That is parallel.'], [eng(a * b, 'H'), 'Series inductors simply add.'], [eng(Math.max(a, b), 'H'), 'Both add.']], `Series inductors add like resistors: ${a} + ${b} = ${eng(a + b, 'H')}.`); },
  C1('If the number of turns of a coil is doubled (same core and size), L…', 'Becomes 4 times larger', [['Doubles', 'L ∝ N², not N.'], ['Halves', 'More turns means more inductance.'], ['Stays the same', 'L depends on N.']], 'L = N²μA/l, so 2N gives 4L.'),
  C1('Right after a switch moves, which quantity can NOT change instantly?', 'The inductor current i<sub>L</sub>', [['The inductor voltage v<sub>L</sub>', 'v<sub>L</sub> can jump; that is the spike.'], ['The resistor current', 'Resistor currents can jump.'], ['The source current', 'It can jump too.']], 'v = L·di/dt: an instant change in i would need infinite voltage.'),
  () => { const L = pick([0.1, 0.2, 0.5, 1]), I = pick([2, 3, 4]), t = pick([1, 2, 5]) * 1e-3; return X(`A ${L} H inductor current falls from ${I} A to 0 in ${eng(t, 's')} (linearly). What is the average v<sub>L</sub>?`, vo(-L * I / t),
    [[vo(L * I / t), 'The current is decreasing, so v<sub>L</sub> is negative.'], [vo(-L * I), 'Divide by Δt.'], [vo(-L * I * t), 'v = L·Δi/Δt.']], `v<sub>L</sub> = L·Δi/Δt = ${L} × (−${I})/${eng(t, 's')} = ${vo(-L * I / t)}.`); }
];
add('ch11.ex.1.0', ...IND, () => { const L = pick([20, 50, 100, 200]), R = pick([1, 2, 4, 5]), E = pick([10, 12, 20]);
  return X('What is the final current, and roughly how long until it gets there?', `${am(E / (R * 1e3))} after about ${se(5 * L * 1e-3 / (R * 1e3))}`,
    [[`${am(E / (R * 1e3))} after about ${se(L * 1e-3 / (R * 1e3))}`, 'One τ only reaches 63.2%; use about 5τ.'], [`0 A after about ${se(5 * L * 1e-3 / (R * 1e3))}`, 'In steady state L is a wire, so I = E/R.'], [`${am(E * L * 1e-3)} after about ${se(5 * L * 1e-3 / (R * 1e3))}`, 'The final current is E/R.']],
    `I<sub>final</sub> = ${E}/${R} kΩ = ${am(E / (R * 1e3))}, reached after about 5τ = 5 × ${se(L * 1e-3 / (R * 1e3))}.`, 'c10q2',
    [['E', E + ' V'], ['R = 3 kΩ', `R = ${R} kΩ`], ['L = 60 mH', `L = ${L} mH`], ['Problem 2: find τ', 'Find the final current and settling time']]); });
add('exam.11', ...IND, () => { const L = pick([50, 100, 200, 500]), R = pick([1, 2, 4, 5]), E = pick([10, 12, 20]);
  return X('What is v<sub>L</sub> at t = 0⁺, and what is i<sub>L</sub> after one τ?', `${vo(E)}, ${am(0.632 * E / (R * 1e3))}`,
    [[`0 V, ${am(0.632 * E / (R * 1e3))}`, 'At t = 0⁺, L is open and takes all of E.'], [`${vo(E)}, ${am(E / (R * 1e3))}`, 'After one τ it has only reached 63.2%.'], [`${vo(E)}, ${am(0.368 * E / (R * 1e3))}`, '36.8% is what is left to rise.']],
    `v<sub>L</sub>(0⁺) = E = ${E} V. i<sub>L</sub>(τ) = 0.632 × ${E}/${R} kΩ = ${am(0.632 * E / (R * 1e3))}.`, 'e14',
    [['E', E + ' V'], ['R = 4 kΩ', `R = ${R} kΩ`], ['L = 200 mH', `L = ${L} mH`], ['Find τ', 'Find v_L(0⁺) and i_L after one τ']]); });
const spikeE = (img, k2) => () => { const i = pick(k2.i), r = pick(k2.r), L = pick(k2.L), which = pick(['tau', 'W']);
  const subs = [[k2.il, `i_L = ${am(i)}`], [k2.rl, om(r)], ['L', `L = ${eng(L, 'H')}`]];
  if (which === 'tau') return X('After the switch opens, how long does the current take to die out (about 5τ)?', se(5 * L / r),
    [[se(L / r), 'That is one τ; dying out takes about 5τ.'], [se(5 * L * r), 'τ = L/R.'], [se(5 * r / L), 'τ = L/R, not R/L.']], `τ = L/R = ${eng(L, 'H')}/${om(r)} = ${se(L / r)}, so about 5τ = ${se(5 * L / r)}.`, img, subs.concat([[k2.cap, 'How long until i_L dies out?']]));
  return X('How much energy does the inductor dump into the resistor after the switch opens?', eng(0.5 * L * i * i, 'J'),
    [[eng(L * i * i, 'J'), 'You forgot the ½.'], [eng(0.5 * L * i, 'J'), 'Square the current.'], [eng(i * i * r, 'J'), 'That is the initial power (W), not the energy.']], `All the stored energy ends up in R: W = ½Li² = ½ × ${eng(L, 'H')} × ${am(i)}² = ${eng(0.5 * L * i * i, 'J')}.`, img, subs.concat([[k2.cap, 'Energy released after opening']])); };
add('ch11.ex.2.0', ...IND, spikeE('c10q3', { i: [2e-3, 5e-3, 10e-3], r: [1e3, 2e3, 10e3], L: [0.05, 0.1, 0.2], il: 'i_L = 5 mA', rl: '10 kΩ', cap: 'Problem 3: v_L at t = 0⁺ after the switch opens' }));
add('exam.12', ...IND, spikeE('e15', { i: [1, 2, 3, 4], r: [5, 10, 20], L: [0.5, 1, 2], il: 'i_L = 3 A', rl: '20 Ω', cap: 'Find v_L at t = 0⁺' }));
add('ch11.ex.3.0',
  () => { const L = pick([1, 2, 5, 10]); return X(`For the graph above with L = ${L} H, what is v<sub>L</sub> where i<sub>L</sub> is flat?`, '0 V',
    [[vo(2 * L), 'That is during the ramp. Flat current means zero slope.'], [vo(L * 4e-3), 'v = L·di/dt, and di/dt = 0.'], ['It can’t be found', 'Zero slope means zero voltage.']], 'v<sub>L</sub> = L·di/dt and the slope is 0, so v<sub>L</sub> = 0. A steady current sees the inductor as a wire.'); },
  () => { const L = pick([1, 2, 5, 10]); return X(`For the graph above with L = ${L} H, how much energy is stored at the peak current (4 mA)?`, eng(0.5 * L * 16e-6, 'J'),
    [[eng(L * 16e-6, 'J'), 'You forgot the ½.'], [eng(0.5 * L * 4e-3, 'J'), 'Square the current.'], [eng(0.5 * L * 4e-6, 'J'), 'Use 4 mA = 0.004 A, squared.']], `W = ½Li² = ½ × ${L} × (4 mA)² = ${eng(0.5 * L * 16e-6, 'J')}.`); });
const steady2 = (img, keys, cap, Lk, Ck) => () => { const E = pick([12, 18, 24]), [r1, r2] = pick([[2, 4], [4, 8], [3, 6], [6, 6]]), L = pick([0.5, 1, 2]), C = pick([10, 20, 100]), I = E / (r1 + r2), Vc = I * r2, which = pick(['WL', 'WC']);
  const subs = [[keys[0], E + ' V'], [keys[1], r1 + ' Ω'], [keys[2], r2 + ' Ω'], [Lk, `L = ${L} H`], [Ck, `C = ${C} µF`]];
  if (which === 'WL') return X('In DC steady state, how much energy is stored in the inductor?', eng(0.5 * L * I * I, 'J'),
    [['0 J', 'Steady current flows through L, so it stores ½LI².'], [eng(L * I * I, 'J'), 'You forgot the ½.'], [eng(0.5 * L * (E / r1) ** 2, 'J'), 'Both resistors are in the path; I = E/(R1 + R2).']], `L = wire, C = open: I = ${am(I)}, W<sub>L</sub> = ½ × ${L} × ${am(I)}² = ${eng(0.5 * L * I * I, 'J')}.`, img, subs.concat([[cap, 'Steady state: energy in L']]));
  return X('In DC steady state, how much energy is stored in the capacitor?', eng(0.5 * C * 1e-6 * Vc * Vc, 'J'),
    [['0 J', 'C is open but still charged to the voltage across its resistor.'], [eng(0.5 * C * 1e-6 * E * E, 'J'), 'C only sees the voltage across the resistor next to it.'], [eng(C * 1e-6 * Vc * Vc, 'J'), 'You forgot the ½.']], `I = ${am(I)}, V<sub>C</sub> = ${vo(Vc)}, W<sub>C</sub> = ½ × ${C} µF × ${vo(Vc)}² = ${eng(0.5 * C * 1e-6 * Vc * Vc, 'J')}.`, img, subs.concat([[cap, 'Steady state: energy in C']])); };
add('ch11.ex.3.1', IND[4], IND[1], steady2('steady', ['12 V', '2 Ω', '4 Ω'], 'Problem 8: DC steady state. Find I, V_C, W_L, W_C', 'L = 0.5 H', 'C = 10 µF'));
add('exam.13', IND[4], IND[1], steady2('e16', ['24 V', '4 Ω', '8 Ω'], 'DC steady state: find I and V_C', 'L', 'C'));
add('ch11.quiz.0', ...IND.slice(0, 2), () => { const E = pick([12, 24, 36]), r1 = pick([2, 3, 4, 6]), r2 = pick([6, 8, 12]), L = pick([1, 2, 3]), I0 = E / r1;
  return X('Find v<sub>L</sub> right after the switch opens (t = 0⁺).', vo(-I0 * r2),
    [['0 V', 'The current keeps flowing through R2, so there is a voltage.'], [vo(E), 'The source is disconnected after opening.'], [vo(-I0 * (r1 + r2)), 'Only R2 is in the discharge loop.']],
    `i<sub>L</sub>(0⁺) = ${E}/${r1} = ${am(I0)} flows through R2: v<sub>L</sub> = −${am(I0)} × ${r2} = ${vo(-I0 * r2)}.`, 'circ6',
    [['24 V', E + ' V'], ['R1 = 4 Ω', `R1 = ${r1} Ω`], ['R2 = 12 Ω', `R2 = ${r2} Ω`], ['L = 3 H', `L = ${L} H`]]); });
add('ch11.quiz.1', IND[3], IND[2]);
add('ch11.quiz.2', IND[2], IND[3], () => { const n = pick([2, 3, 4]), l = pick([6, 12, 24]); return X(`${n} identical ${l} mH inductors in PARALLEL. What is L<sub>T</sub>?`, eng(l / n * 1e-3, 'H'),
  [[eng(l * n * 1e-3, 'H'), 'That is series.'], [eng(l * 1e-3, 'H'), 'Parallel inductance is smaller than each one.'], [eng(l / (n * n) * 1e-3, 'H'), 'For n equal ones in parallel: L/n.']], `Equal inductors in parallel: ${l}/${n} = ${fx(l / n)} mH.`); });
add('ch11.quiz.3', IND[5], CAP[5]);
add('ch11.quiz.4', IND[4], IND[1]);

/* ================= Question types with their own circuits ================= */
const S2 = (pairs) => pairs.map(([a, b]) => [a, b]);
const CI = {};
CI.ladder = () => { const r1 = pick([1, 2, 3, 4]), r2 = pick([3, 6, 12]), r3 = pick([1, 2, 4]), r4 = pick([2, 4, 6]), E = pick([12, 18, 24, 30, 36]);
  const R34 = r3 + r4, Rp = par(r2, R34), I = E / (r1 + Rp), I4 = I * r2 / (r2 + R34);
  return X('Find the current I4 in R4.', am(I4),
    [[am(I), 'That is the total current from the source; it splits at the R2 node.'], [am(I * R34 / (r2 + R34)), 'That is the current in R2.'], [am(E / (r1 + r3 + r4)), 'You ignored the R2 branch.']],
    `R3 + R4 = ${R34} Ω, ∥ R2 = ${om(Rp)}, + R1 → R<sub>T</sub> = ${om(r1 + Rp)}. I = ${am(I)}. Divider: I4 = ${am(I)} × ${r2}/(${r2} + ${R34}) = ${am(I4)}.`, 'n_ladder',
    [['E = 24 V', `E = ${E} V`], ['R1 = 2 Ω', `R1 = ${r1} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['R3 = 1 Ω', `R3 = ${r3} Ω`], ['R4 = 2 Ω', `R4 = ${r4} Ω`]]); };
CI.ladderRT = () => { const r1 = pick([1, 2, 3, 4]), r2 = pick([3, 6, 12]), r3 = pick([1, 2, 4]), r4 = pick([2, 4, 6]), R = r1 + par(r2, r3 + r4);
  return X('What total resistance does the source see?', om(R),
    [[om(r1 + r2 + r3 + r4), 'R2 is a shunt branch, not in series.'], [om(r1 + par(r2, r3) + r4), 'R3 and R4 are in series with each other first; that pair is in parallel with R2.'], [om(par(r1 + r2, r3 + r4)), 'R1 carries the full current, so it is in series.']],
    `Start at the far end: R3 + R4 = ${r3 + r4} Ω, ∥ R2 = ${om(par(r2, r3 + r4))}, + R1 = ${om(R)}.`, 'n_ladder',
    [['R1 = 2 Ω', `R1 = ${r1} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['R3 = 1 Ω', `R3 = ${r3} Ω`], ['R4 = 2 Ω', `R4 = ${r4} Ω`], ['I4', ''], ['Ladder: find the current I4 in R4', 'Ladder: find R_T seen by the source']]); };
CI.vdiv = () => { const r1 = pick([1, 2, 3, 4]), r2 = pick([1, 2, 3, 5]), r3 = pick([1, 2, 4, 6]), E = pick([12, 18, 24, 30]), S = r1 + r2 + r3, va = E * (r2 + r3) / S, vb = E * r3 / S;
  const A = (a, b) => `V<sub>a</sub> = ${vo(a)}, V<sub>b</sub> = ${vo(b)}`;
  return X('Find the node voltages V<sub>a</sub> and V<sub>b</sub>, measured to ground.', A(va, vb),
    [[A(E * r2 / S, vb), 'A node voltage to ground includes EVERY resistor below that node.'], [A(E * r1 / S, E * (r1 + r2) / S), 'You measured from the top; ground is at the bottom.'], [A(2 * E / 3, E / 3), 'Equal thirds only if the resistors are equal.']],
    `Current I = ${E}/${S} kΩ. V<sub>a</sub> = I(R2 + R3) = ${vo(va)}, V<sub>b</sub> = I·R3 = ${vo(vb)}.`, 'n_vdiv',
    [['E = 30 V', `E = ${E} V`], ['R1 = 2 kΩ', `R1 = ${r1} kΩ`], ['R2 = 3 kΩ', `R2 = ${r2} kΩ`], ['R3 = 1 kΩ', `R3 = ${r3} kΩ`]]); };
CI.mixed = () => { const r1 = pick([2, 3, 4, 6]), [r2, r3] = pick([[6, 12], [6, 3], [4, 4], [12, 4], [3, 6]]), E = pick([12, 18, 24, 30]), Rp = par(r2, r3), V = E * Rp / (r1 + Rp);
  return X('Find V3, the voltage across R3.', vo(V),
    [[vo(E * r3 / (r1 + r3)), 'R2 is in parallel with R3; combine them first.'], [vo(E * r1 / (r1 + Rp)), 'That is the voltage across R1.'], [vo(E), 'R1 takes part of the voltage.']],
    `R2 ∥ R3 = ${om(Rp)}. Divider: V3 = ${E} × ${fx(Rp)}/(${r1} + ${fx(Rp)}) = ${vo(V)}. R2 and R3 share this voltage.`, 'n_mixed',
    [['E = 18 V', `E = ${E} V`], ['R1 = 4 Ω', `R1 = ${r1} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['R3 = 12 Ω', `R3 = ${r3} Ω`]]); };
CI.mixedP = () => { const r1 = pick([2, 3, 4, 6]), [r2, r3] = pick([[6, 12], [6, 3], [4, 4], [12, 4]]), E = pick([12, 18, 24]), Rp = par(r2, r3), V = E * Rp / (r1 + Rp), P = V * V / r3;
  return X('How much power does R3 dissipate?', wa(P),
    [[wa(E * E / r3), 'R3 doesn’t get the full source voltage.'], [wa(V * V / Rp), 'That is the power in R2 and R3 together.'], [wa(V / r3), 'That is the current, not the power.']],
    `V3 = ${vo(V)} (divider with R2 ∥ R3 = ${om(Rp)}). P = V²/R3 = ${wa(P)}.`, 'n_mixed',
    [['E = 18 V', `E = ${E} V`], ['R1 = 4 Ω', `R1 = ${r1} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['R3 = 12 Ω', `R3 = ${r3} Ω`], ['Find V3, the voltage across R3', 'Find the power in R3']]); };
CI.short = () => { const r1 = pick([2, 3, 4, 5]), r2 = pick([3, 6, 12]), r3 = pick([2, 3, 6]), r4 = pick([1, 2, 5, 8]);
  return X('Find R<sub>ab</sub>. Notice the wire on the right.', om(r1 + r4),
    [[om(r1 + par(r2, r3) + r4), 'The wire is in parallel with R2 and R3, so it shorts them both out (0 Ω).'], [om(r1 + r2 + r3 + r4), 'R2 and R3 aren’t in series, and they are shorted anyway.'], [om(par(r2, r3)), 'R1 and R4 still carry the current; only the parallel group is shorted.']],
    `R2, R3 and the wire all sit between the same two nodes. Anything in parallel with a wire is 0 Ω, so R<sub>ab</sub> = ${r1} + ${r4} = ${om(r1 + r4)}.`, 'n_short',
    [['R1 = 4 Ω', `R1 = ${r1} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['R3 = 3 Ω', `R3 = ${r3} Ω`], ['R4 = 5 Ω', `R4 = ${r4} Ω`]]); };
CI.kvl = () => { const E1 = pick([20, 24, 30, 36]), E2 = pick([4, 6, 8, 10]), V1 = pick([3, 5, 6, 9]); const Vx = E1 - V1 - E2; if (Vx <= 0) throw new Error('retry');
  return X('Use KVL to find V<sub>x</sub> (polarity as marked).', vo(Vx),
    [[vo(E1 + E2 - V1), 'E2’s + terminal faces the same way as E1’s, so it opposes going around the loop.'], [vo(E1 - V1), 'You left E2 out of the loop.'], [vo(E1 + V1 - E2), 'Going clockwise you meet V1’s + side first, so it is a drop, not a rise.']],
    `Clockwise from the bottom-left: +${E1} − ${V1} − ${E2} − V<sub>x</sub> = 0, so V<sub>x</sub> = ${vo(Vx)}.`, 'n_kvl',
    [['E1 = 24 V', `E1 = ${E1} V`], ['V1 = 6 V', `V1 = ${V1} V`], ['E2 = 8 V', `E2 = ${E2} V`]]); };
CI.kcl = () => { const I1 = pick([3, 4, 5, 6, 8]), I3 = pick([1, 2, 3, 4]), I2 = pick([1, 2, 3, 5]); const I4 = I1 + I3 - I2; if (I4 <= 0) throw new Error('retry');
  return X('Use KCL to find I4.', am(I4),
    [[am(I1 + I2 + I3), 'I2 LEAVES the node; it doesn’t add to what goes in.'], [am(Math.abs(I1 - I3 - I2)), 'I3 points INTO the node.'], [am(I1 + I3), 'Both I2 and I4 leave; I2 takes its share.']],
    `In: I1 + I3 = ${I1 + I3} A. Out: I2 + I4. So I4 = ${I1 + I3} − ${I2} = ${am(I4)}.`, 'n_kcl',
    [['I1 = 5 A', `I1 = ${I1} A`], ['I2 = 3 A', `I2 = ${I2} A`], ['I3 = 4 A', `I3 = ${I3} A`]]); };
CI.conv2 = () => { const E1 = pick([10, 12, 18, 24]), E2 = pick([4, 6, 9, 12]), r1 = pick([2, 3, 4, 6]), r2 = pick([2, 3, 6]), rl = pick([3, 4, 6, 12]);
  const V = (E1 / r1 + E2 / r2) / (1 / r1 + 1 / r2 + 1 / rl);
  return X('Convert both sources to current sources, then find the load voltage V.', vo(V),
    [[vo((E1 + E2) / 2), 'Averaging ignores the resistors.'], [vo((E1 / r1 + E2 / r2) / (1 / r1 + 1 / r2)), 'You left out R<sub>L</sub>; it is in parallel too.'], [vo(E1 * rl / (r1 + rl)), 'You ignored E2.']],
    `I<sub>1</sub> = ${E1}/${r1} = ${am(E1 / r1)}, I<sub>2</sub> = ${E2}/${r2} = ${am(E2 / r2)}. All resistors end up in parallel: ${r1} ∥ ${r2} ∥ ${rl} = ${om(1 / (1 / r1 + 1 / r2 + 1 / rl))}. V = ${am(E1 / r1 + E2 / r2)} × that = ${vo(V)}.`, 'n_conv2',
    [['E1 = 12 V', `E1 = ${E1} V`], ['R1 = 3 Ω', `R1 = ${r1} Ω`], ['RL = 6 Ω', `RL = ${rl} Ω`], ['R2 = 6 Ω', `R2 = ${r2} Ω`], ['E2 = 6 V', `E2 = ${E2} V`]]); };
CI.isloop = () => { const Is = pick([2, 3, 4, 5]), r1 = pick([2, 3, 4, 6]), r2 = pick([1, 2, 3, 4]), E = pick([2, 4, 6, 8]); const Eq = Is * r1; if (Eq <= E) throw new Error('retry'); const I = (Eq - E) / (r1 + r2);
  return X('Convert the current source, then find I.', am(I),
    [[am((Eq + E) / (r1 + r2)), 'E’s + side faces the converted source’s + side, so they oppose.'], [am(Eq / (r1 + r2)), 'You left E out.'], [am((Eq - E) / r2), 'After conversion R1 is in SERIES with R2.']],
    `${Is} A ∥ ${r1} Ω → ${vo(Eq)} in series with ${r1} Ω. Single loop: I = (${fx(Eq)} − ${E})/(${r1} + ${r2}) = ${am(I)}.`, 'n_isloop',
    [['I = 3 A', `I = ${Is} A`], ['R1 = 4 Ω', `R1 = ${r1} Ω`], ['R2 = 2 Ω', `R2 = ${r2} Ω`], ['E = 6 V', `E = ${E} V`]]); };
CI.dynet = () => { const a = pick([3, 6, 9, 12]), [c, d] = pick2([1, 2, 3, 4, 5, 6]), y = a / 3, R = y + par(y + c, y + d);
  return X('The top triangle R1–R2–R5 is an equal Δ. Use Δ → Y to find R<sub>T</sub> seen by E.', om(R),
    [[om(par(a + c, a + d)), 'Removing R5 only works for a balanced bridge; this one isn’t.'], [om(3 * a + par(3 * a + c, 3 * a + d)), 'Δ → Y DIVIDES by 3 (Y arms = R/3).'], [om(y + par(c, d)), 'Each Y arm stays in series with the resistor below it.']],
    `Y arms = ${a}/3 = ${om(y)}. Top arm in series with [(${fx(y)} + ${c}) ∥ (${fx(y)} + ${d})] = ${om(y)} + ${om(par(y + c, y + d))} = ${om(R)}.`, 'n_dynet',
    [['R1 = 6 Ω', `R1 = ${a} Ω`], ['R2 = 6 Ω', `R2 = ${a} Ω`], ['R3 = 2 Ω', `R3 = ${c} Ω`], ['R4 = 4 Ω', `R4 = ${d} Ω`], ['R5 = 6 Ω', `R5 = ${a} Ω`]]); };
CI.meshcs = () => { const E = pick([10, 12, 18, 24]), r1 = pick([1, 2, 3, 4]), r2 = pick([2, 4, 6]), r3 = pick([1, 3, 5]), Is = pick([1, 2, 3]); const I1 = (E + r2 * Is) / (r1 + r2);
  return X('Find the mesh current I1.', am(I1),
    [[am((E - r2 * Is) / (r1 + r2)), 'The source arrow points down, so clockwise I2 = +Is; the shared term is −R2·I2.'], [am(E / (r1 + r2)), 'You ignored mesh 2: I2 = Is flows through R2 too.'], [am((E + r2 * Is) / (r1 + r2 + r3)), 'R3 is only in mesh 2; it doesn’t appear in mesh 1’s equation.']],
    `Outer-branch current source: I2 = ${Is} A. Mesh 1: ${E} = ${r1}I1 + ${r2}(I1 − ${Is}) → I1 = ${am(I1)}. R3 doesn’t matter.`, 'n_meshcs',
    [['E = 12 V', `E = ${E} V`], ['R1 = 2 Ω', `R1 = ${r1} Ω`], ['R2 = 4 Ω', `R2 = ${r2} Ω`], ['R3 = 3 Ω', `R3 = ${r3} Ω`], ['Is = 2 A', `Is = ${Is} A`]]); };
CI.nodal2 = () => { const I1 = pick([2, 3, 4, 6]), I2 = pick([1, 2, 3]), r1 = pick([2, 4]), r2 = pick([2, 4, 6]), r3 = pick([2, 4]);
  const a = 1 / r1 + 1 / r2, b = -1 / r2, d = 1 / r2 + 1 / r3, det = a * d - b * b, v1 = (I1 * d - b * I2) / det, v2 = (a * I2 - b * I1) / det;
  const A = (x, y) => `V1 = ${vo(x)}, V2 = ${vo(y)}`;
  return X('Find V1 and V2.', A(v1, v2),
    [[A(I1 * r1, I2 * r3), 'The nodes are linked by R2; each source affects both voltages.'], [A(v2, v1), 'Swapped.'], [A((I1 + I2) * par(r1, r3), (I1 + I2) * par(r1, r3)), 'V1 = V2 only if R2 were a wire.']],
    `Node 1: V1(1/${r1} + 1/${r2}) − V2/${r2} = ${I1}. Node 2: V2(1/${r2} + 1/${r3}) − V1/${r2} = ${I2}. Solving: ${A(v1, v2)}.`, 'n_nodal2',
    [['I1 = 4 A', `I1 = ${I1} A`], ['R1 = 2 Ω', `R1 = ${r1} Ω`], ['R2 = 4 Ω', `R2 = ${r2} Ω`], ['R3 = 4 Ω', `R3 = ${r3} Ω`], ['I2 = 2 A', `I2 = ${I2} A`]]); };
CI.sup2 = () => { const E1 = pick([12, 18, 24]), E2 = pick([6, 9, 12]), [r1, r2, r3] = pick([[2, 2, 4], [4, 4, 2], [3, 6, 2], [2, 4, 4], [6, 3, 6]]); const g = 1 / r1 + 1 / r2 + 1 / r3, a = E1 / r1 / g / r3, b = E2 / r2 / g / r3;
  return X('Use superposition to find I3.', am(a + b),
    [[am(a), `Only E1’s part (E2 shorted).`], [am(b), `Only E2’s part (E1 shorted).`], [am((E1 + E2) / (r1 + r2 + r3)), 'Each source sees the other two resistors in PARALLEL, not everything in series.']],
    `E1 alone: R2 ∥ R3, divider → I3' = ${am(a)}. E2 alone: R1 ∥ R3 → I3'' = ${am(b)}. Both push down: I3 = ${am(a + b)}.`, 'n_sup2',
    [['E1 = 12 V', `E1 = ${E1} V`], ['R1 = 2 Ω', `R1 = ${r1} Ω`], ['R3 = 4 Ω', `R3 = ${r3} Ω`], ['R2 = 2 Ω', `R2 = ${r2} Ω`], ['E2 = 6 V', `E2 = ${E2} V`]]); };
CI.supis = () => { const E = pick([6, 10, 12, 20]), [r1, r2] = pick([[5, 5], [4, 4], [2, 6], [6, 3], [10, 10]]), r3 = pick([2, 5, 10, 20]), Is = pick([1, 2, 3]); const a = E * r2 / (r1 + r2), b = Is * par(r1, r2);
  return X('Use superposition to find V2.', vo(a + b),
    [[vo(a), 'Only the voltage source’s part.'], [vo(b), 'Only the current source’s part.'], [vo((E / r1 + Is) / (1 / r1 + 1 / r2 + 1 / r3)), 'R3 is in SERIES with an ideal current source, so it changes nothing.']],
    `E alone (Is open): ${E} × ${r2}/(${r1} + ${r2}) = ${vo(a)}. Is alone (E shorted): ${Is} × (${r1} ∥ ${r2}) = ${vo(b)}. V2 = ${vo(a + b)}. R3 never matters.`, 'n_supis',
    [['E = 10 V', `E = ${E} V`], ['R1 = 5 Ω', `R1 = ${r1} Ω`], ['R2 = 5 Ω', `R2 = ${r2} Ω`], ['R3 = 10 Ω', `R3 = ${r3} Ω`], ['Is = 2 A', `Is = ${Is} A`]]); };
CI.this = () => { const Is = pick([1, 2, 3, 4]), r1 = pick([2, 4, 6, 8]), r2 = pick([1, 2, 3, 5]);
  return X('Find the Thévenin equivalent at a–b.', ET(Is * r1, r1 + r2),
    [[ET(Is * r1, par(r1, r2)), 'With the current source OPEN, R1 and R2 are in series from a–b.'], [ET(Is * (r1 + r2), r1 + r2), 'With a–b open no current flows in R2, so it drops nothing.'], [ET(Is * r2, r2), 'All of Is flows through R1 when a–b is open.']],
    `R<sub>Th</sub>: source open → R1 + R2 = ${om(r1 + r2)}. E<sub>Th</sub>: all ${Is} A flows in R1 → ${vo(Is * r1)}; R2 carries nothing.`, 'n_this',
    [['Is = 3 A', `Is = ${Is} A`], ['R1 = 4 Ω', `R1 = ${r1} Ω`], ['R2 = 2 Ω', `R2 = ${r2} Ω`]]); };
CI.thbr = () => { const E = pick([12, 18, 24, 30]), r1 = pick([2, 3, 6]), r2 = pick([3, 6, 12]), r3 = pick([3, 6, 4]), r4 = pick([2, 6, 4]); const va = E * r3 / (r1 + r3), vb = E * r4 / (r2 + r4), e = Math.abs(va - vb); if (e < 0.3) throw new Error('retry');
  const rth = par(r1, r3) + par(r2, r4);
  return X('With the middle resistor removed, find the Thévenin equivalent between a and b (E<sub>Th</sub> as a magnitude).', ET(e, rth),
    [[ET(e, par(r1, r2) + par(r3, r4)), 'With E shorted, top and bottom join: a sees R1 ∥ R3, b sees R2 ∥ R4.'], [ET(va + vb, rth), 'E<sub>Th</sub> is the DIFFERENCE V<sub>a</sub> − V<sub>b</sub>.'], [ET(e, r1 + r2 + r3 + r4), 'R<sub>Th</sub> isn’t a series sum.']],
    `V<sub>a</sub> = ${E} × ${r3}/${r1 + r3} = ${vo(va)}, V<sub>b</sub> = ${E} × ${r4}/${r2 + r4} = ${vo(vb)}, E<sub>Th</sub> = ${vo(e)}. R<sub>Th</sub> = (${r1} ∥ ${r3}) + (${r2} ∥ ${r4}) = ${om(rth)}.`, 'n_thbr',
    [['E = 18 V', `E = ${E} V`], ['R1 = 6 Ω', `R1 = ${r1} Ω`], ['R2 = 3 Ω', `R2 = ${r2} Ω`], ['R3 = 3 Ω', `R3 = ${r3} Ω`], ['R4 = 6 Ω', `R4 = ${r4} Ω`]]); };
CI.norton = () => { const E = pick([12, 18, 24, 36]), r1 = pick([2, 3, 4, 6]), r2 = pick([4, 6, 12]), r3 = pick([1, 2, 3, 4]); const Itot = E / (r1 + par(r2, r3)), IN = Itot * r2 / (r2 + r3), RN = par(r1, r2) + r3;
  return X('Find the Norton equivalent at a–b.', NT(IN, RN),
    [[NT(E / r1, RN), 'With a–b shorted, R2 and R3 share the current; it isn’t just E/R1.'], [NT(IN, r1 + r2 + r3), 'Source shorted: R1 ∥ R2, then + R3.'], [NT(E / (r1 + r3), RN), 'R2 still takes part of the current.']],
    `Short a–b: R3 ∥ R2 = ${om(par(r2, r3))}, I = ${E}/(${r1} + ${fx(par(r2, r3))}) = ${am(Itot)}, I<sub>N</sub> = ${am(Itot)} × ${r2}/(${r2} + ${r3}) = ${am(IN)}. R<sub>N</sub> = (${r1} ∥ ${r2}) + ${r3} = ${om(RN)}.`, 'n_norton',
    [['E = 24 V', `E = ${E} V`], ['R1 = 4 Ω', `R1 = ${r1} Ω`], ['R2 = 12 Ω', `R2 = ${r2} Ω`], ['R3 = 3 Ω', `R3 = ${r3} Ω`]]); };
CI.mpt2 = () => { const Is = pick([2, 3, 4, 5]), r1 = pick([2, 4, 6, 8]), r2 = pick([1, 2, 4]); const rth = r1 + r2, eth = Is * r1, P = eth * eth / (4 * rth);
  const A = (r, p) => `R<sub>L</sub> = ${om(r)}, P = ${wa(p)}`;
  return X('Choose R<sub>L</sub> for maximum power. What is that power?', A(rth, P),
    [[A(par(r1, r2), eth * eth / (4 * par(r1, r2))), 'Source OPEN for R<sub>Th</sub>: R1 and R2 are in series.'], [A(rth, eth * eth / rth), 'You forgot the 4 in E²/(4R).'], [A(r1, Is * Is * r1 / 4), 'R<sub>Th</sub> includes R2.']],
    `R<sub>Th</sub> = ${r1} + ${r2} = ${om(rth)}, E<sub>Th</sub> = ${Is} × ${r1} = ${vo(eth)}. P<sub>max</sub> = ${fx(eth)}²/(4 × ${rth}) = ${wa(P)}.`, 'n_mpt2',
    [['Is = 4 A', `Is = ${Is} A`], ['R1 = 6 Ω', `R1 = ${r1} Ω`], ['R2 = 2 Ω', `R2 = ${r2} Ω`]]); };
CI.ccombo = () => { const c1 = pick([2, 3, 4, 6, 12]), c2 = pick([1, 2, 3, 4]), c3 = pick([1, 2, 3, 5]), E = pick([6, 9, 12, 18, 24]); const c23 = c2 + c3, ct = par(c1, c23), v1 = E * c23 / (c1 + c23);
  const A = (c, v) => `C<sub>T</sub> = ${fx(c)} µF, V<sub>C1</sub> = ${vo(v)}`;
  return X('Find C<sub>T</sub> and the voltage across C1.', A(ct, v1),
    [[A(c1 + c23, E), 'C1 is in SERIES with the C2 ∥ C3 group.'], [A(ct, E * c1 / (c1 + c23)), 'In series, the SMALLER capacitance takes the bigger voltage.'], [A(par(par(c1, c2), c3), v1), 'C2 and C3 are in parallel: they add.']],
    `C2 ∥ C3 = ${c23} µF. In series with C1: ${c1} × ${c23}/(${c1} + ${c23}) = ${fx(ct)} µF. V<sub>C1</sub> = ${E} × ${c23}/(${c1} + ${c23}) = ${vo(v1)}.`, 'n_ccombo',
    [['E = 12 V', `E = ${E} V`], ['C1 = 6 µF', `C1 = ${c1} µF`], ['C2 = 2 µF', `C2 = ${c2} µF`], ['C3 = 1 µF', `C3 = ${c3} µF`]]); };
CI.disch = () => { const E = pick([10, 12, 20, 24]), [r1, r2] = pick([[4, 4], [2, 6], [6, 3], [10, 10], [3, 6]]), c = pick([10, 20, 50]), n = pick([1, 2]); const tau = par(r1, r2) * c, t = n * tau;
  return X(`The switch has been closed a long time and opens at t = 0. Find v<sub>C</sub> at t = ${fx(t)} ms.`, vo(E * Math.exp(-n)),
    [[vo(E * Math.exp(-t / (r1 * c))), 'C discharges through BOTH resistors in parallel.'], [vo(E * Math.exp(-t / ((r1 + r2) * c))), 'R1 and R2 are in parallel with C, not in series.'], [vo(E * (1 - Math.exp(-n))), 'This is a discharge, not a charge.']],
    `Before: v<sub>C</sub> = ${E} V. After: τ = (${r1} ∥ ${r2}) kΩ × ${c} µF = ${fx(tau)} ms. v = ${E}e<sup>−${fx(t)}/${fx(tau)}</sup> = ${vo(E * Math.exp(-n))}.`, 'n_disch',
    [['E = 20 V', `E = ${E} V`], ['R1 = 4 kΩ', `R1 = ${r1} kΩ`], ['R2 = 4 kΩ', `R2 = ${r2} kΩ`], ['C = 10 µF', `C = ${c} µF`]]); };
CI.cinit = () => { const E = pick([12, 18, 20, 24]), V0 = pick([2, 4, 5, 6, 8]), R = pick([1, 2, 4, 5]), c = pick([10, 20, 50]), which = pick(['i', 'v']);
  const subs = [['E = 12 V', `E = ${E} V`], ['R = 2 kΩ', `R = ${R} kΩ`], ['C = 50 µF', `C = ${c} µF`], ['The capacitor already holds v_C(0) = 4 V. The switch closes at t = 0.', `The capacitor already holds v_C(0) = ${V0} V. The switch closes at t = 0.`]];
  if (which === 'i') return X('What current flows at t = 0⁺?', am((E - V0) / (R * 1e3)),
    [[am(E / (R * 1e3)), `The capacitor already holds ${V0} V, so R only sees E − ${V0}.`], [am(V0 / (R * 1e3)), 'R sees the DIFFERENCE between E and v<sub>C</sub>.'], ['0 A', 'v<sub>C</sub> is below E, so current flows.']],
    `v<sub>C</sub> can’t jump, so v<sub>R</sub>(0⁺) = ${E} − ${V0} = ${E - V0} V, i = ${E - V0}/${R} kΩ = ${am((E - V0) / (R * 1e3))}.`, 'n_cinit', subs);
  return X(`What is v<sub>C</sub> one τ (${se(R * c * 1e-3)}) after the switch closes?`, vo(V0 + 0.632 * (E - V0)),
    [[vo(0.632 * E), 'It starts at the initial value, not 0 V.'], [vo(V0 + 0.368 * (E - V0)), 'After one τ, 63.2% of the change is done.'], [vo(E), 'Full charge takes about 5τ.']],
    `v = ${E} + (${V0} − ${E})e<sup>−1</sup> = ${V0} + 0.632 × ${E - V0} = ${vo(V0 + 0.632 * (E - V0))}.`, 'n_cinit', subs); };
CI.lcombo = () => { const l1 = pick([1, 2, 4, 5]), [l2, l3] = pick([[6, 3], [4, 4], [12, 6], [2, 6], [10, 15]]), LT = l1 + par(l2, l3);
  return X('Find L<sub>T</sub> between a and b.', eng(LT, 'H'),
    [[eng(l1 + l2 + l3, 'H'), 'L2 and L3 are in parallel.'], [eng(par(l1, l2 + l3), 'H'), 'L1 carries the full current: series.'], [eng(par(par(l1, l2), l3), 'H'), 'Only L2 and L3 are in parallel.']],
    `Inductors combine like resistors: L2 ∥ L3 = ${eng(par(l2, l3), 'H')}, + L1 = ${eng(LT, 'H')}.`, 'n_lcombo',
    [['L1 = 4 H', `L1 = ${l1} H`], ['L2 = 6 H', `L2 = ${l2} H`], ['L3 = 3 H', `L3 = ${l3} H`]]); };
CI.rl2 = () => { const E = pick([12, 24, 36]), r1 = pick([2, 3, 4, 6]), r2 = pick([6, 12, 4]), L = pick([1, 2, 3]); const rt = par(r1, r2), tau = L / rt, If = E / r1;
  const A = (t, i) => `τ = ${se(t)}, i<sub>L</sub>(∞) = ${am(i)}`;
  return X('Find τ and the final inductor current.', A(tau, If),
    [[A(L / r1, If), 'Sources off: R1 and R2 are in parallel as seen by L.'], [A(L / (r1 + r2), E / (r1 + r2)), 'In steady state L shorts R2, and τ uses R1 ∥ R2.'], [A(tau, E / (r1 + r2)), 'In steady state L is a wire across R2, so i<sub>L</sub> = E/R1.']],
    `R<sub>Th</sub> seen by L = ${r1} ∥ ${r2} = ${om(rt)}, τ = ${L}/${fx(rt)} = ${se(tau)}. Steady state: L shorts R2 → i<sub>L</sub> = ${E}/${r1} = ${am(If)}.`, 'n_rl2',
    [['E = 24 V', `E = ${E} V`], ['R1 = 4 Ω', `R1 = ${r1} Ω`], ['R2 = 12 Ω', `R2 = ${r2} Ω`], ['L = 3 H', `L = ${L} H`]]); };
CI.rlshort = () => { const E = pick([12, 18, 24]), r1 = pick([2, 3, 4, 6]), r2 = pick([2, 4, 6]), L = pick([1, 2, 4]); const i0 = E / (r1 + r2), f = E / r1, k = r1 / L;
  const form = (a, b, kk) => `${fx(a)} − ${fx(a - b)}e<sup>−${fx(kk)}t</sup> A`;
  return X('The switch shorts R2 at t = 0. Find i<sub>L</sub>(t).', form(f, i0, k),
    [[form(f, i0, (r1 + r2) / L), 'After the switch closes, R2 is shorted: τ = L/R1.'], [form(f, 0, k), `i<sub>L</sub> starts at ${am(i0)}, not 0.`], [form(E / (r1 + r2), i0, k), `The final current is E/R1 = ${am(f)}.`]],
    `i(0) = ${E}/(${r1} + ${r2}) = ${am(i0)}, i(∞) = ${E}/${r1} = ${am(f)}, τ = ${L}/${r1} = ${se(1 / k)}. i = ${fx(f)} + (${fx(i0)} − ${fx(f)})e<sup>−t/τ</sup>.`, 'n_rlshort',
    [['E = 12 V', `E = ${E} V`], ['R1 = 2 Ω', `R1 = ${r1} Ω`], ['R2 = 4 Ω', `R2 = ${r2} Ω`], ['L = 2 H', `L = ${L} H`]]); };
/* put circuit types into the pools (and replace text-only duplicates) */
const swapIn = (arr, i, fn) => { const old = arr[i]; arr[i] = fn; for (const k of Object.keys(IDEAS)) IDEAS[k] = IDEAS[k].map(f => f === old ? fn : f); };
swapIn(SUP, 0, CI.sup2);          // text two-source version → its circuit
swapIn(DIV, 4, CI.ladder);         // three-branch text → ladder circuit
swapIn(NM, 0, CI.conv2);           // Millman text → circuit
swapIn(REQ, 2, CI.ladderRT);       // ladder text → circuit
for (const k of ['found.ex.1.0', 'found.ex.1.1', 'exam.0']) add(k, CI.vdiv, CI.mixed, CI.mixedP);
for (const k of ['found.quiz.0', 'found.quiz.3']) add(k, CI.short, CI.mixed);
add('found.quiz.2', CI.kvl, CI.kcl); add('found.quiz.1', CI.kcl, CI.short);
for (const k of ['ch8.ex.1.0', 'ch8.ex.1.1']) add(k, CI.conv2, CI.isloop);
for (const k of ['ch8.ex.2.0', 'exam.1']) add(k, CI.dynet);
for (const k of ['ch8.ex.3.0', 'ch8.quiz.1']) add(k, CI.dynet, CI.thbr);
for (const k of ['ch8.quiz.0', 'ch8.quiz.2', 'ch8.quiz.3', 'ch8.quiz.4', 'exam.2', 'exam.3', 'exam.4']) add(k, CI.meshcs, CI.nodal2, CI.kvl);
for (const k of ['ch9.ex.1.0', 'ch9.quiz.1', 'exam.5']) add(k, CI.supis);
for (const k of ['ch9.quiz.2', 'exam.6']) add(k, CI.sup2, CI.supis);
for (const k of ['ch9.ex.2.0', 'ch9.ex.2.1', 'ch9.quiz.0', 'exam.7']) add(k, CI.this, CI.thbr, CI.norton);
for (const k of ['ch9.ex.3.0', 'ch9.quiz.3', 'exam.8']) add(k, CI.mpt2);
add('ch9.quiz.4', CI.mpt2);
for (const k of ['ch10.ex.1.0', 'ch10.ex.1.1', 'ch10.quiz.0', 'ch10.quiz.3', 'ch10.quiz.4', 'exam.9', 'exam.10']) add(k, CI.disch, CI.cinit);
for (const k of ['ch10.ex.2.0', 'exam.14', 'ch10.quiz.1', 'ch10.quiz.2']) add(k, CI.ccombo);
for (const k of ['ch11.ex.1.0', 'ch11.ex.2.0', 'ch11.ex.3.1', 'ch11.quiz.0', 'ch11.quiz.4', 'exam.11', 'exam.12', 'exam.13']) add(k, CI.rl2, CI.rlshort);
for (const k of ['ch11.quiz.1', 'ch11.quiz.2', 'ch11.quiz.3']) add(k, CI.lcombo, CI.rl2);
add('ch10.ex.3.0', CI.cinit, CI.ccombo, CI.disch); add('ch11.ex.3.0', CI.lcombo, CI.rlshort, CI.rl2);

/* Deal question TYPES from a shuffled deck per question: every click is a different
   type until all have been used, then the deck reshuffles (never repeating the last one).
   A type that needs re-rolling re-rolls its own numbers; it never falls back to another type. */
const reroll = f => () => { for (let i = 0; i < 80; i++) { try { return f(); } catch (e) { if (e.message !== 'retry') throw e; } } mk.lax = true; try { return f(); } finally { mk.lax = false; } };
const DECK = {}, LAST = {};
for (const key of Object.keys(IDEAS)) {
  const base = G[key]; if (!base) continue;
  const pool = [base, ...IDEAS[key]].map(reroll);
  // which types draw a circuit? (sample each once)
  const hasCirc = pool.map(f => { try { return !!f().img; } catch (e) { return false; } });
  G[key] = () => {
    if (!DECK[key] || !DECK[key].length) {
      const last = LAST[key] === undefined ? 0 : LAST[key];          // the base type is what you saw first
      const idx = pool.map((_, i) => i).filter(i => i !== last);
      // circuit questions first (each a different circuit/idea), then the short concept/number ones
      DECK[key] = shuffle(idx.filter(i => hasCirc[i])).concat(shuffle(idx.filter(i => !hasCirc[i])));
      if (LAST[key] !== undefined) DECK[key].push(last);
    }
    const i = DECK[key].shift(); LAST[key] = i; return pool[i]();
  };
  G[key].types = pool.length;
}
/* Re-roll values until four distinct, meaningful options come out. */
for (const k of Object.keys(G)) { if (IDEAS[k]) continue; const f = G[k]; G[k] = () => { for (let i = 0; i < 60; i++) { try { return f(); } catch (e) { if (e.message !== 'retry') throw e; } } mk.lax = true; try { return f(); } finally { mk.lax = false; } }; }
window.GEN = G;
})();
