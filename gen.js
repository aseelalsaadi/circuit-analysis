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
/* Re-roll values until four distinct, meaningful options come out. */
for (const k of Object.keys(G)) { const f = G[k]; G[k] = () => { for (let i = 0; i < 60; i++) { try { return f(); } catch (e) { if (e.message !== 'retry') throw e; } } mk.lax = true; try { return f(); } finally { mk.lax = false; } }; }
window.GEN = G;
})();
