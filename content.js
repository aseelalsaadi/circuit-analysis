window.V = {
  vdiv: ['Voltage divider circuit explained', 'https://www.youtube.com/watch?v=JGXdi7XcQi8'],
  cdiv: ['Current dividers explained', 'https://www.youtube.com/watch?v=PpfOH_uBKCw'],
  src: ['The complete guide to source transformation', 'https://www.youtube.com/watch?v=C5kr0uDR_so'],
  dy: ['Delta to wye and wye to delta transformations', 'https://www.youtube.com/watch?v=XtciQU4KMSg'],
  bridge: ['Bridge circuit equivalent resistance using a Δ–Y transform', 'https://www.youtube.com/watch?v=TIVcNNpPn_w'],
  mesh: ['Mesh analysis for circuits explained', 'https://www.youtube.com/watch?v=eQpc2QRFv7Y'],
  smesh: ['Mesh analysis and supermesh: worked example', 'https://www.youtube.com/watch?v=Inb9gOG2Avo'],
  nodal: ['The complete guide to nodal analysis', 'https://www.youtube.com/watch?v=JptsfzvKbuo'],
  snode: ['Supernode analysis explained', 'https://www.youtube.com/watch?v=khtZubT9K8E'],
  sup: ['Superposition theorem', 'https://www.youtube.com/watch?v=EX52BuZxpQM'],
  thev: ['The complete guide to Thévenin’s theorem', 'https://www.youtube.com/watch?v=-X7otqsma4Q'],
  thev2: ['Thévenin’s theorem: circuit analysis', 'https://www.youtube.com/watch?v=zTDgziJC-q8'],
  norton: ['Norton’s theorem and maximum power transfer', 'https://www.youtube.com/watch?v=ALF4b0AFvXU'],
  mpt: ['Maximum power transfer theorem', 'https://www.youtube.com/watch?v=8CA6ZNXgI-Y'],
  rc: ['RC circuits: time constant, charging and discharging', 'https://www.youtube.com/watch?v=PLQrPqYlPmI'],
  rc2: ['Capacitor charge and discharge times (RC time constant)', 'https://www.youtube.com/watch?v=mllC-hiBepY'],
  trans: ['Transient analysis: first-order RC and RL circuits', 'https://www.youtube.com/watch?v=KylJ2v1_c-o'],
  rl: ['RL circuits: charging an inductor', 'https://www.youtube.com/watch?v=OeaSZPTYClA'],
  rl2: ['RL circuit problem: time constant and i(t)', 'https://www.youtube.com/watch?v=qqh81jEVJ4I']
};

/* Question fields: q, img, o (options), a (correct index), why, miss {index: mistake}, look, fix, vid, sec */
window.CH = [
{
  id: 'found', code: 'F', title: 'Foundations', sub: 'The five tools under every method',
  learn: ['Ohm’s law, KCL and KVL', 'Series and parallel', 'Voltage and current dividers', 'Battery polarity and turning sources off'],
  vids: ['vdiv', 'cdiv'],
  secs: [
    { id: 'tools', t: 'The five tools', html: `
<p>If circuits feel hard, one of these five is usually shaky. Every method in Chapters 8–11 is just these five used in an organised way.</p>
<ol>
<li><b>Ohm’s law:</b> V = IR. Current flows from + to − through a resistor, so the end where current enters is the + end.</li>
<li><b>KCL (nodes):</b> current in = current out at every node. Nodal analysis writes this down.</li>
<li><b>KVL (loops):</b> rises = drops around any closed loop. Mesh analysis writes this down.</li>
<li><b>Series and parallel:</b> series resistors add. Two in parallel: product over sum, R1R2/(R1 + R2).</li>
<li><b>Dividers:</b> the two shortcuts you use in nearly every problem (next section).</li>
</ol>
<div class="eq"><div class="eqr">R<sub>T</sub> = R<sub>1</sub> + R<sub>2</sub> + …   (series)</div><div class="eqr">R<sub>T</sub> = <span class="fr"><span>R<sub>1</sub>R<sub>2</sub></span><span>R<sub>1</sub> + R<sub>2</sub></span></span>   (two in parallel)</div></div>` },
    { id: 'div', t: 'Voltage and current dividers', html: `
<p><b>Voltage divider (series):</b> V<sub>x</sub> = E · R<sub>x</sub> / R<sub>total</sub>. The bigger resistor takes the bigger share of the voltage.</p>
<div class="eq"><div class="eqr">V<sub>out</sub> = V<sub>in</sub> <span class="bp"><span class="pa">(</span><span class="fr"><span>R<sub>2</sub></span><span>R<sub>1</sub> + R<sub>2</sub></span></span><span class="pa">)</span></span></div><div class="eqc">voltage across R<sub>2</sub></div></div>
<p><b>Current divider (two in parallel):</b> I<sub>1</sub> = I · R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>). The <em>other</em> resistor goes on top, because current prefers the easier (smaller) path.</p>
<div class="eq"><div class="eqr">I<sub>1</sub> = I <span class="bp"><span class="pa">(</span><span class="fr"><span>R<sub>2</sub></span><span>R<sub>1</sub> + R<sub>2</sub></span></span><span class="pa">)</span></span></div><div class="eqc">the OTHER resistor goes on top</div></div>`,
      img: 'dividers', ex: [
      { q: 'A 12 mA source feeds 3 kΩ ∥ 6 kΩ. What is the current in the 3 kΩ resistor?', img: 'f1', o: ['4 mA', '8 mA', '6 mA', '12 mA'], a: 1,
        why: 'I = 12 × 6/(3 + 6) = 8 mA. The smaller resistor carries the larger share.', miss: { 0: 'You put the 3 kΩ itself on top. In a current divider the OTHER resistor goes on top.', 2: 'Current only splits equally when the resistors are equal.', 3: 'That is the total current; it divides between the two branches.' } },
      { q: '24 V is applied across 2 kΩ and 6 kΩ in series. What is the voltage across the 6 kΩ resistor?', img: 'f2', o: ['6 V', '18 V', '24 V', '12 V'], a: 1,
        why: 'V = 24 × 6/(2 + 6) = 18 V.', miss: { 0: 'That is the voltage across the 2 kΩ: you used the wrong resistor on top.', 2: 'The source voltage is shared between both resistors.', 3: 'Voltage only splits equally when the resistors are equal.' } }
    ] },
    { id: 'signs', t: 'Sources and signs', html: `
<p><b>Battery symbol:</b> the long thin line is +, the short thick line is −. Several sheet problems draw batteries upside down on purpose, so check every symbol before you start.</p>
<p><b>Turning a source off</b> (used in superposition, Thévenin and Norton): a voltage source becomes a <b>short</b> (a wire, 0 V). A current source becomes an <b>open</b> (removed, 0 A).</p>
<p><b>Sign rule:</b> pick a direction for every unknown current and stick to it. A negative answer just means it really flows the other way.</p>` }
  ],
  quiz: [
    { q: 'What is the total resistance seen from a–b?', img: 'f3', o: ['6 Ω', '13 Ω', '1.33 Ω', '9 Ω'], a: 0,
      why: '6 ∥ 3 = 18/9 = 2 Ω, plus the 4 Ω in series = 6 Ω.', miss: { 1: 'You added all three in series. The 6 Ω and 3 Ω share both nodes, so they are in parallel.', 2: 'You put all three in parallel. The 4 Ω carries the whole current, so it is in series.', 3: 'You added 6 + 3 instead of combining them in parallel.' } },
    { q: 'When you “turn off” sources to find R<sub>Th</sub>, what happens to them?', o: ['V source → short, I source → open', 'V source → open, I source → short', 'Both become shorts', 'Both become opens'], a: 0,
      why: 'Turning off a voltage source sets its voltage to 0, which is a wire. Turning off a current source sets its current to 0, which is a break.', miss: { 1: 'This is reversed, and it is the most common Thévenin mistake.', 2: 'A current source set to 0 A carries no current, so it is an open, not a short.', 3: 'A voltage source set to 0 V has no voltage across it, which is a wire.' } },
    { q: 'In a battery symbol, which plate is the + terminal?', o: ['The long thin line', 'The short thick line', 'Whichever is on top', 'It depends on the circuit'], a: 0,
      why: 'Long thin = +, short thick = −. Orientation on the page does not matter.', miss: { 1: 'The short thick plate is −.', 2: 'Batteries can be drawn upside down; read the plates, not the position.', 3: 'The symbol always defines the polarity.' } },
    { q: '9 V across 1 kΩ and 2 kΩ in series. What is the current?', o: ['3 mA', '9 mA', '4.5 mA', '6 mA'], a: 0,
      why: 'Series: R = 3 kΩ, so I = 9/3k = 3 mA.', miss: { 1: 'You used only 1 kΩ.', 2: 'You used only 2 kΩ.', 3: 'Series resistances add, so the total is 3 kΩ.' } }
  ]
},
{
  id: 'ch8', code: '8', title: 'Chapter 8 · Methods of analysis', sub: 'Source conversion, Δ–Y, bridges, mesh and nodal',
  learn: ['What a current source is and how to convert sources', 'Δ–Y conversion and balanced bridges', 'Mesh analysis and supermesh', 'Nodal analysis and supernode'],
  vids: ['src', 'dy', 'bridge', 'mesh', 'smesh', 'nodal', 'snode'],
  secs: [
    { id: 'idea', t: 'The idea behind it', html: `
<p><b>What a current source is.</b> A battery fixes the <em>voltage</em> and lets the circuit decide the current. A current source fixes the <em>current</em> in its branch, and the circuit decides the voltage across it. That is why you can’t write KVL straight through one: its voltage is unknown.</p>
<p><b>Why mesh and nodal work.</b> Both are just KVL and KCL written in an organised way. Mesh picks one current per window; KVL around each window gives exactly enough equations. Nodal picks one voltage per node; every resistor current is (V<sub>a</sub> − V<sub>b</sub>)/R, so KCL at each node gives exactly enough equations. Choose the method with fewer equations.</p>
<p><b>Why Δ–Y works.</b> A triangle and a star can have the same resistance between every pair of corners. If they match at all three pairs, the rest of the circuit can’t tell them apart.</p>
<p><b>Why a balanced bridge has no middle current.</b> Each side is a voltage divider. When both sides divide in the same ratio, the two middle nodes sit at the same voltage, so no current flows through R5.</p>` },
    { id: 'conv', t: 'Source conversion and combining sources', html: `
<p>A voltage source E with series R is equivalent, at its two terminals, to a current source I = E/R with the <b>same R in parallel</b>. The arrow points out of the + terminal.</p>
<div class="eq"><div class="eqr">I = <span class="fr"><span>E</span><span>R</span></span>    R stays the same, moves to parallel</div></div>
<p><b>Combining:</b> current sources in parallel add (subtract those pointing the other way), and their parallel resistors combine. Current sources of different values can’t be in series (that breaks KCL). Voltage sources of different values can’t be in parallel (that breaks KVL).</p>`,
      img: 'conversion', ex: [
      { q: 'Convert this source into an equivalent current source.', img: 'c8q3', o: ['3 A with 4 Ω in parallel', '3 A with 4 Ω in series', '48 A with 4 Ω in parallel', '3 A with 0.25 Ω in parallel'], a: 0,
        why: 'I = E/R = 12/4 = 3 A, and the same 4 Ω moves to parallel.', miss: { 1: 'A current source always gets its resistor in parallel.', 2: 'You multiplied E × R instead of dividing.', 3: 'The resistance keeps its value; only its position changes.' } },
      { q: 'Reduce to one source and find V.', img: 'c8l1', o: ['8 V', '16 V', '24 V', '4 V'], a: 0,
        why: '6 − 2 = 4 A up, and 3 ∥ 6 = 2 Ω, so V = 4 × 2 = 8 V.', miss: { 1: 'You added the sources (6 + 2). The 2 A points the other way, so subtract.', 2: 'You used 6 Ω only; the resistors are in parallel.', 3: 'You used the 2 A source alone or halved the result.' } }
    ] },
    { id: 'dy', t: 'Δ–Y (π–T) conversion', html: `
<p>Use it when a triangle of resistors blocks series/parallel reduction.</p>
<p><b>Δ → Y:</b> R<sub>a</sub> = (product of the two Δ sides touching corner a) / (sum of all three sides).<br><b>Y → Δ:</b> R<sub>ab</sub> = (R<sub>a</sub>R<sub>b</sub> + R<sub>b</sub>R<sub>c</sub> + R<sub>c</sub>R<sub>a</sub>) / (the Y arm opposite side ab).<br><b>All equal:</b> R<sub>Y</sub> = R<sub>Δ</sub>/3 and R<sub>Δ</sub> = 3R<sub>Y</sub>.</p>
<div class="eq"><div class="eqr">R<sub>a</sub> = <span class="fr"><span>R<sub>ab</sub> R<sub>ca</sub></span><span>R<sub>ab</sub> + R<sub>bc</sub> + R<sub>ca</sub></span></span></div><div class="eqr">R<sub>ab</sub> = <span class="fr"><span>R<sub>a</sub>R<sub>b</sub> + R<sub>b</sub>R<sub>c</sub> + R<sub>c</sub>R<sub>a</sub></span><span>R<sub>c</sub></span></span></div><div class="eqr">R<sub>Y</sub> = <span class="fr"><span>R<sub>Δ</sub></span><span>3</span></span></div></div>
<p>Label the three corners, convert on the same corners, redraw, then reduce series/parallel.</p>`,
      img: 'deltay', ex: [
      { q: 'Convert this Δ to a Y. What is each Y arm?', img: 'c8q1', o: ['90 Ω', '30 Ω', '10 Ω', '15 Ω'], a: 2,
        why: '(30 × 30)/(30 + 30 + 30) = 10 Ω, which is R<sub>Δ</sub>/3.', miss: { 0: '90 Ω is the opposite conversion (Y → Δ multiplies by 3).', 1: 'The values change when you convert.', 3: 'You divided by 2 instead of 3.' } }
    ] },
    { id: 'bridge', t: 'Bridges', html: `
<p>A bridge is <b>balanced</b> when R1/R3 = R2/R4. Then the middle resistor R5 carries zero current: delete it and use series/parallel. Always check the ratio first, because it turns a long problem into a 30-second one. If it isn’t balanced, use Δ–Y, mesh or nodal.</p>
<div class="eq"><div class="eqr"><span class="fr"><span>R<sub>1</sub></span><span>R<sub>3</sub></span></span> = <span class="fr"><span>R<sub>2</sub></span><span>R<sub>4</sub></span></span>  ⟹  I<sub>5</sub> = 0</div></div>`,
      img: 'bridge', ex: [
      { q: 'Find the R4 that balances this bridge.', img: 'c8q2', o: ['3 Ω', '12 Ω', '6 Ω', '16 Ω'], a: 1,
        why: 'R1/R3 = R2/R4 → 4/8 = 6/R4 → R4 = 12 Ω.', miss: { 0: 'You inverted the ratio (R1/R3 = R4/R2).', 2: 'Equal to R2 only works if R1 = R3.', 3: 'Check the cross-multiplication: 4·R4 = 8·6.' } }
    ] },
    { id: 'mesh', t: 'Mesh analysis and supermesh', html: `
<ol><li>Draw a clockwise current in every window.</li>
<li>KVL per window: (sum of its resistors)·I<sub>own</sub> − (shared resistor)·I<sub>neighbour</sub> = sources pushing clockwise.</li>
<li>A source counts + if your loop current leaves its + terminal.</li>
<li>Current in a shared resistor = I<sub>own</sub> − I<sub>neighbour</sub>.</li></ol>
<p><b>Supermesh</b> (a current source shared by two meshes): open the source, write ONE KVL around the combined loop, and add the constraint I<sub>a</sub> − I<sub>b</sub> = source current (sign from its arrow).</p>
<p><b>Branch-current analysis</b> (the older method): give every branch a current, write KCL at (nodes − 1) nodes and KVL around enough loops. It needs more equations but gives the same answers.</p>`,
      img: 'mesh', img2: 'supermesh' },
    { id: 'nodal', t: 'Nodal analysis and supernode', html: `
<ol><li>Pick ground (usually the bottom wire) and name the other nodes V1, V2, …</li>
<li>At each node: sum of (V<sub>node</sub> − V<sub>other</sub>)/R = current from sources entering.</li>
<div class="eq"><div class="eqr">Σ <span class="fr"><span>V<sub>node</sub> − V<sub>other</sub></span><span>R</span></span> = I<sub>in</sub></div></div>
<li>Format version: V1(1/R<sub>a</sub> + 1/R<sub>b</sub> + …) − V2(1/R<sub>shared</sub>) = I<sub>in</sub>.</li>
<li>A voltage source with series R? Convert it to a current source first.</li></ol>
<p><b>Supernode</b> (a voltage source between two non-ground nodes): bubble both nodes and the source, write ONE KCL for everything leaving the bubble, and add V<sub>a</sub> − V<sub>b</sub> = E.</p>
<p><b>Mesh or nodal?</b> Mostly voltage sources → mesh. Mostly current sources → nodal. Or count the equations and pick the smaller set.</p>`,
      img: 'supernode' }
  ],
  quiz: [
    { q: 'Write the nodal equations and find V1.', img: 'c8q4', o: ['5.33 V', '8 V', '4 V', '2.67 V'], a: 0,
      why: 'V1(1/4 + 1/4) − V2/4 = 2 and V2(1/4 + 1/4) − V1/4 = 0, so V2 = V1/2 and 3V1/8 = 2: V1 = 5.33 V.', miss: { 1: '8 V means you ignored the V2 branch (2 A × 4 Ω).', 2: 'Check the second equation: V2 = V1/2, not V1 − 2.', 3: '2.67 V is V2, not V1.' } },
    { q: 'Find the current supplied by the 12 V source.', img: 'circ1', o: ['1.5 A', '1.2 A', '0.67 A', '2 A'], a: 0,
      why: 'R1/R3 = 3/6 = R2/R4 = 6/12, so it is balanced and R5 carries 0. Left 9 Ω ∥ right 18 Ω = 6 Ω, plus Rs = 8 Ω: I = 1.5 A.', miss: { 1: 'You included R5 as if current flowed through it. Check the balance ratio first.', 2: '0.67 A is 12/18: you used only one side of the bridge.', 3: '2 A ignores the 2 Ω source resistor.' } },
    { q: 'Find the current through the 4 Ω resistor.', img: 'circ4', o: ['2.2 A', '0.8 A', '1.4 A', '3 A'], a: 2,
      why: 'Mesh: 6I₁ − 4I₂ = 10 and 6I₂ − 4I₁ = −4, so I₁ = 2.2 A, I₂ = 0.8 A, and I = I₁ − I₂ = 1.4 A.', miss: { 0: '2.2 A is I₁ alone. A shared resistor carries I₁ − I₂.', 1: '0.8 A is I₂ alone.', 3: 'Check the E2 sign: the loop current enters its + terminal, so it is −4.' } },
    { q: 'Supermesh: find I1 and I2 (both clockwise).', img: 'supermesh', o: ['I1 = 0.67 A, I2 = 2.67 A', 'I1 = 2 A, I2 = 0 A', 'I1 = 6 A, I2 = 3 A', 'I1 = 2.67 A, I2 = 0.67 A'], a: 0,
      why: 'KVL around the outside: 12 = 2I1 + 4I2. The source points up, so I2 − I1 = 2. Then 12 = 6I1 + 8, I1 = 0.67 A, I2 = 2.67 A.', miss: { 1: 'You can’t write KVL through the current source; use the supermesh.', 2: 'You treated each mesh separately and ignored the constraint.', 3: 'Constraint sign reversed: the arrow points up, so I2 − I1 = +2.' } },
    { q: 'Supernode: find V1.', img: 'supernode', o: ['4.67 V', '6 V', '2.67 V', '3 V'], a: 0,
      why: 'KCL on the bubble: 3 = V1/2 + V2/4, with V1 = V2 + 2. So 3 = 1 + 0.75V2, V2 = 2.67 V and V1 = 4.67 V.', miss: { 1: '6 V = 3 A × 2 Ω ignores the 4 Ω branch.', 2: '2.67 V is V2.', 3: 'Use the constraint V1 − V2 = 2 V.' } }
  ]
},
{
  id: 'ch9', code: '9', title: 'Chapter 9 · Network theorems', sub: 'Superposition, Thévenin, Norton, maximum power',
  learn: ['Why linear circuits allow superposition', 'Thévenin and Norton equivalents', 'Maximum power transfer and its traps', 'Measuring R<sub>Th</sub> in the lab'],
  vids: ['sup', 'thev', 'thev2', 'norton', 'mpt'],
  secs: [
    { id: 'idea', t: 'The idea behind it', html: `
<p><b>Linearity is the key.</b> In a circuit of resistors and sources, every current and voltage is a linear combination of the sources. Doubling a source doubles its effect, and two sources’ effects add. That is superposition. Power is I²R, which is not linear, so powers don’t add.</p>
<p><b>Why Thévenin works.</b> Seen from two terminals, any linear network gives a straight line V = E<sub>Th</sub> − I·R<sub>Th</sub>. With no current drawn, V = E<sub>Th</sub>; the slope is R<sub>Th</sub>, the resistance looking in with the sources off. One battery plus one resistor makes the same line. Norton is the same line described by its short-circuit current, I<sub>N</sub> = E<sub>Th</sub>/R<sub>Th</sub>.</p>
<div class="eq"><div class="eqr">V = E<sub>Th</sub> − I·R<sub>Th</sub></div><div class="eqr">I<sub>N</sub> = <span class="fr"><span>E<sub>Th</sub></span><span>R<sub>Th</sub></span></span></div></div>
<p><b>Why max power is at R<sub>L</sub> = R<sub>Th</sub>.</b> A tiny R<sub>L</sub> gives lots of current but no voltage; a huge one gives voltage but no current. Power = V·I peaks in between, exactly at R<sub>L</sub> = R<sub>Th</sub>, where half the power is lost in R<sub>Th</sub>.</p>` },
    { id: 'sup', t: 'Superposition', html: `
<ol><li>Keep ONE source on; turn the others off (V → short, I → open).</li>
<li>Find the quantity you want from that source and mark its direction.</li>
<li>Repeat for each source, then add: same direction adds, opposite subtracts.</li></ol>
<p class="trap">Trap: never add powers. Add currents first, then use P = I²R.</p>`,
      img: 'superposition', ex: [
      { q: 'Use superposition to find V<sub>X</sub>.', img: 'c9q4', o: ['5 V', '10 V', '15 V', '7.5 V'], a: 1,
        why: '10 V alone (2 A open): 10 × 5/10 = 5 V. 2 A alone (10 V shorted): 2 × (5 ∥ 5) = 5 V. Total 10 V.', miss: { 0: 'You only counted one source.', 2: 'With the current source alone, the 10 V source becomes a short, so the two 5 Ω resistors are in parallel (2.5 Ω).', 3: 'Check each part separately: both give 5 V.' } }
    ] },
    { id: 'thev', t: 'Thévenin', html: `
<ol><li><b>Remove</b> the load and <b>label</b> terminals a and b.</li>
<li><b>R<sub>Th</sub>:</b> sources off; find the resistance looking in from a–b.</li>
<li><b>E<sub>Th</sub>:</b> sources on, load still removed; E<sub>Th</sub> = open-circuit V<sub>ab</sub>. A resistor leading to an open terminal carries no current, so it has no drop.</li>
<li>Put the load back: I<sub>L</sub> = E<sub>Th</sub>/(R<sub>Th</sub> + R<sub>L</sub>).</li></ol>
<div class="eq"><div class="eqr">I<sub>L</sub> = <span class="fr"><span>E<sub>Th</sub></span><span>R<sub>Th</sub> + R<sub>L</sub></span></span></div></div>`,
      img: 'thevenin', ex: [
      { q: 'Find the Thévenin equivalent across a–b.', img: 'c9q1', o: ['E<sub>Th</sub> = 16 V, R<sub>Th</sub> = 4 Ω', 'E<sub>Th</sub> = 24 V, R<sub>Th</sub> = 18 Ω', 'E<sub>Th</sub> = 8 V, R<sub>Th</sub> = 4 Ω', 'E<sub>Th</sub> = 16 V, R<sub>Th</sub> = 18 Ω'], a: 0,
        why: 'R<sub>Th</sub> = 6 ∥ 12 = 4 Ω (the source shorted puts them in parallel). E<sub>Th</sub> = 24 × 12/18 = 16 V.', miss: { 1: 'E<sub>Th</sub> is a divider output, not the source voltage, and R<sub>Th</sub> isn’t a series sum.', 2: '8 V is across the 6 Ω, not across a–b.', 3: 'With the source shorted, 6 Ω and 12 Ω are in parallel, not series.' } },
      { q: 'Same circuit: what is the Norton equivalent?', img: 'c9q1', o: ['I<sub>N</sub> = 4 A, R<sub>N</sub> = 4 Ω', 'I<sub>N</sub> = 2 A, R<sub>N</sub> = 4 Ω', 'I<sub>N</sub> = 1.33 A, R<sub>N</sub> = 12 Ω', 'I<sub>N</sub> = 4 A, R<sub>N</sub> = 18 Ω'], a: 0,
        why: 'Short a–b: R2 is bypassed, so I<sub>N</sub> = 24/6 = 4 A. R<sub>N</sub> = R<sub>Th</sub> = 4 Ω. Check: 4 × 4 = 16 V = E<sub>Th</sub>.', miss: { 1: 'Shorting a–b removes R2 from the path.', 2: 'The short is in parallel with R2, so R2 carries nothing.', 3: 'R<sub>N</sub> is always equal to R<sub>Th</sub>.' } }
    ] },
    { id: 'mpt', t: 'Maximum power transfer', html: `
<p>The load gets maximum power when R<sub>L</sub> = R<sub>Th</sub> (or R<sub>N</sub>). Then P<sub>max</sub> = E<sub>Th</sub>²/(4R<sub>Th</sub>) = I<sub>N</sub>²R<sub>N</sub>/4, and the efficiency is only 50%.</p>
<div class="eq"><div class="eqr">R<sub>L</sub> = R<sub>Th</sub></div><div class="eqr">P<sub>max</sub> = <span class="fr"><span>E<sub>Th</sub>²</span><span>4R<sub>Th</sub></span></span> = <span class="fr"><span>I<sub>N</sub>²R<sub>N</sub></span><span>4</span></span></div></div>
<p class="trap">Trap: this applies only when the load itself varies. With a fixed load, a variable resistor in series should be 0 Ω and one in shunt should be ∞ (open).</p>
<p><b>Lab measurements:</b> E<sub>Th</sub> = voltmeter across open a–b. R<sub>Th</sub> = ohmmeter with the sources off, or E<sub>Th</sub>/I<sub>sc</sub>, or a pot adjusted until the voltage is E<sub>Th</sub>/2.</p>`,
      img: 'maxpower', ex: [
      { q: 'For E<sub>Th</sub> = 16 V, R<sub>Th</sub> = 4 Ω, what is the maximum load power?', o: ['16 W at R<sub>L</sub> = 4 Ω', '64 W at R<sub>L</sub> = 4 Ω', '32 W at R<sub>L</sub> = 8 Ω', '16 W at R<sub>L</sub> = 12 Ω'], a: 0,
        why: 'R<sub>L</sub> = 4 Ω, P = 16²/(4 × 4) = 16 W.', miss: { 1: 'You forgot the 4 in the denominator (E²/R<sub>Th</sub>).', 2: 'The load must equal R<sub>Th</sub>, not double it.', 3: 'Match R<sub>Th</sub>, not the original R2.' } }
    ] }
  ],
  quiz: [
    { q: 'Use Thévenin across R<sub>L</sub> to find the current in R<sub>L</sub> = 4 Ω.', img: 'circ2', o: ['2 A', '1.5 A', '1 A', '3 A'], a: 1,
      why: 'R<sub>Th</sub> = (3 ∥ 6) + 2 = 4 Ω. E<sub>Th</sub> = 18 × 6/9 = 12 V. I = 12/8 = 1.5 A.', miss: { 0: 'You left out R3 from R<sub>Th</sub>.', 2: 'Check E<sub>Th</sub>: no current flows in R3 with the load removed, so E<sub>Th</sub> is the voltage across R2.', 3: 'You forgot R<sub>Th</sub> in the denominator.' } },
    { q: 'Find the current through the 3 Ω resistor (downward).', img: 'circ3', o: ['1.33 A', '2 A', '3.33 A', '0.67 A'], a: 2,
      why: '12 V alone: 12/9 = 1.33 A. 3 A alone: 3 × 6/9 = 2 A. Both point down, so the total is 3.33 A.', miss: { 0: 'Only the 12 V contribution.', 1: 'Only the 3 A contribution.', 3: 'You subtracted; both contributions point down.' } },
    { q: 'Superposition gives 1 A and 2 A (same direction) in a 10 Ω resistor. What power does it dissipate?', o: ['50 W', '30 W', '90 W', '40 W'], a: 2,
      why: 'Add currents first: 3 A, so P = 3² × 10 = 90 W.', miss: { 0: 'You added the powers (10 + 40). Power is not linear.', 1: 'P = I²R, not I·R.', 3: 'That is only the 2 A part.' } },
    { q: 'A Norton circuit has I<sub>N</sub> = 3 A, R<sub>N</sub> = 8 Ω. What is the maximum load power?', img: 'c9l1', o: ['18 W', '72 W', '36 W', '9 W'], a: 0,
      why: 'R<sub>L</sub> = 8 Ω, P = 3² × 8/4 = 18 W.', miss: { 1: 'You forgot to divide by 4.', 2: 'You divided by 2 instead of 4.', 3: 'Check the formula: I<sub>N</sub>²R<sub>N</sub>/4.' } },
    { q: 'A fixed 100 Ω load is fed through a variable series resistor. For maximum load power, the variable resistor should be…', o: ['0 Ω', 'Equal to 100 Ω', 'Equal to R<sub>Th</sub>', 'As large as possible'], a: 0,
      why: 'With a fixed load, any series resistance only wastes voltage. Make it 0 Ω.', miss: { 1: 'Matching applies only when you vary the load itself.', 2: 'Same trap: R<sub>L</sub> = R<sub>Th</sub> is about choosing the load.', 3: 'A large series resistor starves the load of current.' } }
  ]
},
{
  id: 'ch10', code: '10', title: 'Chapter 10 · Capacitors', sub: 'Capacitance, RC transients, series and parallel',
  learn: ['What capacitance is and why v<sub>C</sub> can’t jump', 'The universal transient formula', 'R<sub>Th</sub> for τ, series and parallel capacitors', 'i<sub>C</sub> from slopes, label codes, finding the time'],
  vids: ['rc', 'rc2', 'trans'],
  secs: [
    { id: 'idea', t: 'The idea behind it', html: `
<p><b>What a capacitor does.</b> Two plates separated by an insulator store charge: V = Q/C. The field between the plates is E = V/d. For parallel plates, C = εA/d with ε = ε<sub>r</sub> × 8.85 × 10⁻¹² F/m.</p>
<div class="eq"><div class="eqr">C = <span class="fr"><span>Q</span><span>V</span></span></div><div class="eqr">C = <span class="fr"><span>ε A</span><span>d</span></span></div></div>
<p><b>Why v<sub>C</sub> can’t jump.</b> Changing the voltage means moving charge, and moving charge takes current: i<sub>C</sub> = C·dv/dt. An instant jump would need infinite current. So v<sub>C</sub> just before switching = v<sub>C</sub> just after.</p>
<div class="eq"><div class="eqr">i<sub>C</sub> = C <span class="fr"><span>dv</span><span>dt</span></span></div></div>
<p><b>Why the curve is exponential.</b> The charging current is driven by the remaining gap, (E − v<sub>C</sub>)/R. As the gap shrinks, the current shrinks, so the cap fills more slowly. “Rate proportional to what’s left” is an exponential, with τ = RC.</p>
<p><b>Why C is an open in DC steady state.</b> When v<sub>C</sub> stops changing, dv/dt = 0, so i<sub>C</sub> = 0.</p>` },
    { id: 'method', t: 'The universal transient method', html: `
<div class="eq"><div class="eqr">x(t) = x<sub>final</sub> + <span class="bp"><span class="pa">(</span>x<sub>initial</sub> − x<sub>final</sub><span class="pa">)</span></span> e<sup>−t/τ</sup></div><div class="eqc">the universal transient formula</div></div>
<ol><li><b>Initial:</b> circuit before switching, settled: C = open. Find v<sub>C</sub>(0); it carries over.</li>
<li><b>Final:</b> circuit after switching, settled: C = open. Find v<sub>C</sub>(∞).</li>
<li><b>τ:</b> after switching, sources off, R<sub>Th</sub> seen by C: τ = R<sub>Th</sub>C.</li>
<li><b>Plug in.</b> Then i<sub>C</sub> = C·dv<sub>C</sub>/dt.</li></ol>
<p>After 1τ the change is 63.2% done, after 3τ 95%, after 5τ 99.3% (“fully” charged). Time to a value: t = τ · ln[(x<sub>i</sub> − x<sub>f</sub>)/(x − x<sub>f</sub>)].</p>
<div class="eq"><div class="eqr">τ = R<sub>Th</sub> C</div><div class="eqr">t = τ · ln <span class="bp"><span class="pa">(</span><span class="fr"><span>x<sub>i</sub> − x<sub>f</sub></span><span>x − x<sub>f</sub></span></span><span class="pa">)</span></span></div></div>`,
      img: 'states', img2: 'rc', ex: [
      { q: 'v<sub>C</sub> starts at 12 V, the final value is 4 V, and τ = 2 s. Which is v<sub>C</sub>(t)?', o: ['4 + 8e<sup>−t/2</sup> V', '12e<sup>−t/2</sup> V', '12 − 8e<sup>−t/2</sup> V', '4 + 12e<sup>−t/2</sup> V'], a: 0,
        why: '4 + (12 − 4)e<sup>−t/2</sup>. Check: 12 V at t = 0 and 4 V at t → ∞.', miss: { 1: 'That decays to 0 V, but the final value is 4 V.', 2: 'At t → ∞ this gives 12 V; you swapped initial and final.', 3: 'At t = 0 this gives 16 V; the coefficient is (initial − final).' } },
      { q: 'How long does this capacitor take to charge fully?', img: 'c10q5', o: ['0.5 s', '0.1 s', '1 s', '0.25 s'], a: 0,
        why: 'τ = 2 kΩ × 50 µF = 100 ms. Fully charged ≈ 5τ = 0.5 s.', miss: { 1: 'That is one τ; “fully charged” means about 5τ.', 2: 'Check the units: 2k × 50µ = 0.1 s per τ.', 3: '0.25 s is 2.5τ, only about 92%.' } }
    ] },
    { id: 'combine', t: 'Series and parallel capacitors', html: `
<p><b>Parallel:</b> C<sub>T</sub> = C1 + C2, and they share the same V.<br><b>Series:</b> 1/C<sub>T</sub> = 1/C1 + 1/C2 (like parallel resistors), and they all carry the <b>same charge Q</b>. Q = C<sub>T</sub>E, then each V = Q/C, so the smaller capacitor gets the bigger voltage.</p>
<div class="eq"><div class="eqr"><span class="fr"><span>1</span><span>C<sub>T</sub></span></span> = <span class="fr"><span>1</span><span>C<sub>1</sub></span></span> + <span class="fr"><span>1</span><span>C<sub>2</sub></span></span>   (series)</div><div class="eqr">V = <span class="fr"><span>Q</span><span>C</span></span>     W = <span class="fr"><span>1</span><span>2</span></span> C V²</div></div>
<p><b>Energy:</b> W = ½CV². <b>Labels:</b> a 3-digit code is in pF: two digits then that many zeros. 104 = 0.1 µF.</p>`,
      ex: [
      { q: 'Find the voltage across the 2 µF capacitor.', img: 'c10l3', o: ['18 V', '6 V', '12 V', '24 V'], a: 0,
        why: 'C<sub>T</sub> = (2 × 6)/8 = 1.5 µF, Q = 1.5µ × 24 = 36 µC, V = 36µ/2µ = 18 V.', miss: { 1: 'That is the 6 µF voltage. The smaller capacitor gets the larger voltage.', 2: 'Series capacitors don’t split voltage equally unless they are equal.', 3: 'The 24 V is shared between both capacitors.' } }
    ] },
    { id: 'slope', t: 'i<sub>C</sub> from a voltage graph', html: `
<p>i<sub>C</sub> = C × (slope of v<sub>C</sub>). A straight ramp gives a constant current; a flat line gives zero; a vertical jump is impossible.</p>`,
      img: 'c10l2', ex: [
      { q: 'For the graph above on a 4 µF capacitor, what is i<sub>C</sub> during the ramp?', o: ['20 mA', '40 mA', '5 mA', '0 A'], a: 0,
        why: 'Slope = 10 V/2 ms = 5000 V/s, so i = 4µ × 5000 = 20 mA. When the line is flat, i = 0.', miss: { 1: 'Check the slope: 10/0.002 = 5000 V/s.', 2: 'You used 1 ms or a different C.', 3: 'Only the flat part has zero current.' } }
    ] }
  ],
  quiz: [
    { q: 'The capacitor starts uncharged and the switch closes at t = 0. Find v<sub>C</sub> at t = 100 ms.', img: 'circ5', o: ['12.6 V', '6.32 V', '10 V', '3.68 V'], a: 1,
      why: 'Final value = 10 V (divider). R<sub>Th</sub> = 10k ∥ 10k = 5 kΩ, τ = 100 ms. At t = τ: 0.632 × 10 = 6.32 V.', miss: { 0: 'You used 20 V and ignored R2. Take the Thévenin equivalent seen by C.', 2: 'That is the final value, reached only after about 5τ.', 3: '3.68 V is the remaining gap, not v<sub>C</sub>.' } },
    { q: 'Parallel plates: A = 0.01 m², d = 1 mm, ε<sub>r</sub> = 5. Find C.', o: ['443 pF', '88.5 pF', '44.3 nF', '4.43 pF'], a: 0,
      why: 'C = 5 × 8.85×10⁻¹² × 0.01/0.001 = 4.43×10⁻¹⁰ F = 443 pF.', miss: { 1: 'You left out ε<sub>r</sub> = 5.', 2: 'Check the powers of ten (d = 10⁻³ m).', 3: 'You divided by d twice or used d in metres incorrectly.' } },
    { q: 'What is a capacitor marked 473?', o: ['47 nF', '473 pF', '4.7 µF', '47 µF'], a: 0,
      why: '47 followed by 3 zeros = 47 000 pF = 47 nF.', miss: { 1: 'The third digit is a multiplier (number of zeros).', 2: '4.7 µF would be 475.', 3: 'The code is in pF, not nF.' } },
    { q: 'v<sub>C</sub> = 20(1 − e<sup>−t/2 ms</sup>) V. When does v<sub>C</sub> reach 15 V?', o: ['2.77 ms', '1.5 ms', '0.58 ms', '8 ms'], a: 0,
      why: 'e<sup>−t/τ</sup> = 5/20 = 0.25, so t = 2 ms × ln 4 = 2.77 ms.', miss: { 1: 'The curve is exponential, not linear.', 2: 'You used ln(4/3): the ratio is (x<sub>i</sub> − x<sub>f</sub>)/(x − x<sub>f</sub>) = 20/5.', 3: '8 ms is 4τ, about 98%.' } },
    { q: 'Source off, a capacitor sees 12 Ω in series with (120 ∥ 80) Ω. C = 0.5 mF. Find τ.', o: ['30 ms', '106 ms', '6 ms', '24 ms'], a: 0,
      why: 'R<sub>Th</sub> = 12 + 48 = 60 Ω, τ = 60 × 0.5 mF = 30 ms.', miss: { 1: 'You added all three resistors in series.', 2: 'You used only 12 Ω.', 3: 'You used only the 48 Ω parallel part.' } }
  ]
},
{
  id: 'ch11', code: '11', title: 'Chapter 11 · Inductors', sub: 'Inductance, RL transients, spikes and steady state',
  learn: ['Flux, Faraday’s law and L = N²μA/l', 'RL transients with τ = L/R', 'Two-phase problems and the voltage spike', 'Series/parallel L, energy, DC steady state'],
  vids: ['rl', 'rl2', 'trans'],
  secs: [
    { id: 'idea', t: 'The idea behind it', html: `
<p><b>What an inductor does.</b> A coil stores energy in a magnetic field. Flux Φ is in webers; flux density B = Φ/A in teslas. For a coil, L = N²μA/l with μ = μ<sub>r</sub> × 4π × 10⁻⁷, so L grows with the square of the turns.</p>
<div class="eq"><div class="eqr">L = <span class="fr"><span>N² μ A</span><span>l</span></span></div></div>
<p><b>Why i<sub>L</sub> can’t jump.</b> Changing the current changes the field, which induces a voltage that fights the change (Faraday/Lenz): v<sub>L</sub> = L·di/dt. An instant change would need infinite voltage.</p>
<div class="eq"><div class="eqr">v<sub>L</sub> = L <span class="fr"><span>di</span><span>dt</span></span></div></div>
<p><b>Why L is a wire in DC steady state.</b> When i<sub>L</sub> stops changing, di/dt = 0, so v<sub>L</sub> = 0.</p>
<p>It is the mirror image of the capacitor: swap v ↔ i and C ↔ L, and τ = L/R (divide!).</p>` },
    { id: 'rl', t: 'RL transients', html: `
<p>Same 4 steps as Chapter 10, with x = i<sub>L</sub> and L = short when settled. τ = L/R<sub>Th</sub>.</p>
<p>Storage phase: i<sub>L</sub> = (E/R)(1 − e<sup>−t/τ</sup>), v<sub>L</sub> = E·e<sup>−t/τ</sup>. With an initial current, use the universal formula and find v<sub>L</sub>(0⁺) by KVL.</p>
<div class="eq"><div class="eqr">τ = <span class="fr"><span>L</span><span>R<sub>Th</sub></span></span></div><div class="eqr">i<sub>L</sub> = <span class="fr"><span>E</span><span>R</span></span> <span class="bp"><span class="pa">(</span>1 − e<sup>−t/τ</sup><span class="pa">)</span></span></div></div>`,
      img: 'rl', ex: [
      { q: 'Find τ for this circuit.', img: 'c10q2', o: ['20 µs', '180 s', '20 ms', '50 µs'], a: 0,
        why: 'τ = L/R = 0.06/3000 = 20 µs.', miss: { 1: 'You multiplied L × R (the RC habit). For RL you divide.', 2: 'Check the units: mH/kΩ gives µs.', 3: 'You inverted it (R/L).' } }
    ] },
    { id: 'spike', t: 'Two-phase problems and the voltage spike', html: `
<p>Do phase 1 normally. Evaluate i<sub>L</sub> at the moment of the second switch; that is the initial value for phase 2, with a <b>new τ</b> (the resistance usually changes) and a new time origin.</p>
<p>When a switch opens, the inductor forces its current through whatever path is left: v<sub>L</sub>(0⁺) = −i<sub>L</sub> × R<sub>new</sub>. It can be much bigger than the source voltage.</p>
<div class="eq"><div class="eqr">v<sub>L</sub>(0⁺) = −i<sub>L</sub> × R<sub>new</sub></div></div>`,
      ex: [
      { q: 'Find v<sub>L</sub> at t = 0⁺ after the switch opens.', img: 'c10q3', o: ['−50 V', '0 V', '−5 V', 'It depends on E'], a: 0,
        why: 'i<sub>L</sub> can’t jump, so 5 mA flows through 10 kΩ: |v<sub>L</sub>| = 50 V, negative because the current is decaying.', miss: { 1: 'The current doesn’t stop instantly; the inductor keeps it flowing.', 2: 'Check the units: 5 mA × 10 kΩ = 50 V.', 3: 'After the switch opens, only i<sub>L</sub> and the new path matter.' } }
    ] },
    { id: 'more', t: 'Slopes, combinations, energy and steady state', html: `
<p><b>v<sub>L</sub> from a current graph:</b> v<sub>L</sub> = L × Δi/Δt on each straight segment; a flat segment gives 0.</p>
<p><b>Combining:</b> series L<sub>T</sub> = L1 + L2 (like resistors); parallel 1/L<sub>T</sub> = 1/L1 + 1/L2. <b>Energy:</b> W = ½LI².</p>
<div class="eq"><div class="eqr">v<sub>L</sub> = L <span class="fr"><span>Δi</span><span>Δt</span></span></div><div class="eqr"><span class="fr"><span>1</span><span>L<sub>T</sub></span></span> = <span class="fr"><span>1</span><span>L<sub>1</sub></span></span> + <span class="fr"><span>1</span><span>L<sub>2</sub></span></span>     W = <span class="fr"><span>1</span><span>2</span></span> L I²</div></div>
<p><b>DC steady state with L and C:</b> every L becomes a wire and every C becomes an open, then solve the resistive circuit.</p>`,
      img: 'c10l6', ex: [
      { q: 'For the graph above with L = 5 H, what is v<sub>L</sub> during the ramp?', o: ['10 V', '20 mV', '2.5 V', '0 V'], a: 0,
        why: 'Δi/Δt = 4 mA/2 ms = 2 A/s, so v = 5 × 2 = 10 V. Flat part: 0 V.', miss: { 1: 'Convert the units: 4 mA/2 ms = 2 A/s.', 2: 'Check the slope; you may have halved it.', 3: 'Only the flat part has zero voltage.' } },
      { q: 'DC steady state: find I and V<sub>C</sub>.', img: 'steady', o: ['I = 2 A, V<sub>C</sub> = 8 V', 'I = 0 A, V<sub>C</sub> = 12 V', 'I = 6 A, V<sub>C</sub> = 0 V', 'I = 2 A, V<sub>C</sub> = 0 V'], a: 0,
        why: 'L is a wire and C is open: I = 12/(2 + 4) = 2 A, V<sub>C</sub> = 2 × 4 = 8 V.', miss: { 1: 'You treated L as an open. In steady state an inductor is a wire.', 2: 'You treated C as a short, which bypasses the 4 Ω.', 3: 'C sits in parallel with the 4 Ω, so it has the same 8 V.' } }
    ] }
  ],
  quiz: [
    { q: 'The switch was closed for a long time and opens at t = 0. Find i<sub>L</sub>(t).', img: 'circ6', o: ['6e<sup>−4t</sup> A', '6e<sup>−5.33t</sup> A', '1.5e<sup>−4t</sup> A', '6(1 − e<sup>−4t</sup>) A'], a: 0,
      why: 'Before: L shorts R2, so i<sub>L</sub> = 24/4 = 6 A. After: loop through L and R2 only, τ = 3/12 = 0.25 s.', miss: { 1: 'You included R1 in the discharge path, but the switch cut it off.', 2: '1.5 A = 24/16 treats R2 as carrying current before switching; L was shorting it.', 3: 'That is a rising curve; the current decays here.' } },
    { q: 'An air-core coil has N = 100, A = 1 cm², l = 2 cm. Find L.', o: ['62.8 µH', '628 µH', '0.628 µH', '6.28 mH'], a: 0,
      why: 'L = 100² × 4π×10⁻⁷ × 10⁻⁴ / 0.02 = 62.8 µH.', miss: { 1: 'Check A = 1 cm² = 10⁻⁴ m².', 2: 'Remember to square N.', 3: 'Check l = 2 cm = 0.02 m.' } },
    { q: '6 H and 3 H inductors in parallel. What is L<sub>T</sub>?', o: ['2 H', '9 H', '4.5 H', '18 H'], a: 0,
      why: 'Parallel inductors combine like resistors: 6 × 3/9 = 2 H.', miss: { 1: 'That is series.', 2: 'That is the average, not the parallel combination.', 3: 'That is the product only.' } },
    { q: 'A 0.5 H inductor carries 2 A. How much energy does it store?', o: ['1 J', '2 J', '0.5 J', '4 J'], a: 0,
      why: 'W = ½ × 0.5 × 2² = 1 J.', miss: { 1: 'You forgot the ½.', 2: 'You forgot to square I.', 3: 'You used 2·L·I² instead of ½·L·I².' } },
    { q: 'Just after a switch closes on an inductor with no initial current, the inductor acts like…', o: ['An open circuit', 'A short circuit', 'A resistor', 'A voltage source of 0 V'], a: 0,
      why: 'i<sub>L</sub> was 0 and can’t jump, so at t = 0⁺ no current flows through it: an open.', miss: { 1: 'That is its behaviour after a long time.', 2: 'An ideal inductor has no resistance.', 3: '0 V is a short; that is the steady state.' } }
  ]
}
];

window.EXAM = [
  { q: 'A 9 mA source feeds 2 kΩ ∥ 4 kΩ. Find the current in the 4 kΩ resistor.', img: 'e1', o: ['3 mA', '6 mA', '4.5 mA', '9 mA'], a: 0, topic: 'Dividers', sec: 'found', vid: 'cdiv',
    why: 'I = 9 × 2/(2 + 4) = 3 mA.', miss: { 1: 'You put the 4 kΩ itself on top of the divider.', 2: 'Current splits equally only for equal resistors.', 3: 'That is the total current before it divides.' },
    look: 'In a current divider, the larger resistor gets the smaller current.', fix: 'Write I₁ = I·R₂/(R₁ + R₂) and say out loud “other one on top” before plugging in.' },
  { q: 'Find the Y arm R<sub>a</sub> for this Δ.', img: 'e2', o: ['3 Ω', '1.5 Ω', '6 Ω', '12 Ω'], a: 0, topic: 'Δ–Y', sec: 'ch8', vid: 'dy',
    why: 'R<sub>a</sub> = R<sub>ab</sub>·R<sub>ca</sub>/ΣR = 6 × 12/24 = 3 Ω.', miss: { 1: 'You multiplied the two sides that don’t touch corner a (R<sub>ab</sub>·R<sub>bc</sub>).', 2: 'You picked a side value instead of applying the formula.', 3: 'You picked a side value instead of applying the formula.' },
    look: 'The Y arm at a corner uses the two Δ sides that touch that corner.', fix: 'Label the corners on the drawing first, then highlight the two sides meeting at the corner you need.' },
  { q: 'Find the current in R2.', img: 'e4', o: ['0.8 A', '2.4 A', '1.6 A', '4 A'], a: 0, topic: 'Mesh analysis', sec: 'ch8', vid: 'mesh',
    why: 'Mesh: 9I₁ − 6I₂ = 12 and 9I₂ − 6I₁ = 0, so I₁ = 2.4 A, I₂ = 1.6 A, I<sub>R2</sub> = 0.8 A. (Or: 6 ∥ 3 = 2 Ω, total 5 Ω, 2.4 A, V = 4.8 V, 4.8/6 = 0.8 A.)', miss: { 1: '2.4 A is the source current I₁; R2 is shared, so it carries I₁ − I₂.', 2: '1.6 A is I₂, the current in R3.', 3: '4 A = 12/3 ignores R2 and R3.' },
    look: 'A shared resistor carries the difference of the two mesh currents.', fix: 'After solving, write the current in every resistor explicitly; check it with a quick series/parallel calculation.' },
  { q: 'Use nodal analysis to find V1.', img: 'e5', o: ['8 V', '6 V', '12 V', '4 V'], a: 0, topic: 'Nodal analysis', sec: 'ch8', vid: 'nodal',
    why: 'V1(½ + ½) − V2/2 = 6 and V2(½ + ½) − V1/2 = 0, so V2 = V1/2 and 0.75V1 = 6: V1 = 8 V.', miss: { 1: 'You treated V2 as 0 V (ground).', 2: '12 V = 6 A × 2 Ω ignores the right branch.', 3: '4 V is V2.' },
    look: 'Every resistor touching a node appears in that node’s equation.', fix: 'For each node, list every resistor touching it before writing the equation, and use the format V(sum of 1/R) − neighbours/R = I<sub>in</sub>.' },
  { q: 'Use a supernode to find V1.', img: 'e6', o: ['7.5 V', '10 V', '5 V', '2.5 V'], a: 0, topic: 'Supernode', sec: 'ch8', vid: 'snode',
    why: 'KCL on the bubble: 2 = V1/5 + V2/5 with V1 = V2 + 5. Then 10 = 2V2 + 5, V2 = 2.5 V, V1 = 7.5 V.', miss: { 1: '10 V = 2 A × 5 Ω ignores the V2 branch.', 2: 'You may have reversed the constraint (V2 − V1 = 5).', 3: '2.5 V is V2.' },
    look: 'A voltage source between two non-ground nodes means supernode: one KCL plus one constraint.', fix: 'Draw the bubble, write KCL for every current leaving it, then write V(+) − V(−) = E from the plates.' },
  { q: 'Use superposition to find I in the 3 Ω resistor.', img: 'e7', o: ['4 A', '2 A', '0 A', '6 A'], a: 0, topic: 'Superposition', sec: 'ch9', vid: 'sup',
    why: '18 V alone: 18/9 = 2 A down. 3 A alone: 3 × 6/9 = 2 A down. Same direction: 4 A.', miss: { 1: 'You counted only one source.', 2: 'You subtracted; both contributions point down.', 3: 'With the 3 A alone, it divides between 6 Ω and 3 Ω; not all 3 A goes through the 3 Ω.' },
    look: 'Mark the direction of each contribution on the drawing before adding.', fix: 'Redraw the circuit once per source (V → short, I → open), solve each, then add with signs.' },
  { q: 'Superposition gives 2 A and 1 A (same direction) in a 5 Ω resistor. What power does it dissipate?', o: ['45 W', '25 W', '15 W', '5 W'], a: 0, topic: 'Superposition', sec: 'ch9', vid: 'sup',
    why: 'Total current 3 A, so P = 9 × 5 = 45 W.', miss: { 1: 'You added powers (20 + 5). Superposition never works for power.', 2: 'P = I²R, not I·R.', 3: 'That is only the 1 A contribution.' },
    look: 'Any power question after superposition.', fix: 'Always find the total current or voltage first, then compute power once.' },
  { q: 'Find the Thévenin equivalent at a–b.', img: 'e9', o: ['E<sub>Th</sub> = 18 V, R<sub>Th</sub> = 10 Ω', 'E<sub>Th</sub> = 30 V, R<sub>Th</sub> = 29 Ω', 'E<sub>Th</sub> = 18 V, R<sub>Th</sub> = 29 Ω', 'E<sub>Th</sub> = 12 V, R<sub>Th</sub> = 6 Ω'], a: 0, topic: 'Thévenin', sec: 'ch9', vid: 'thev',
    why: 'R<sub>Th</sub> = (10 ∥ 15) + 4 = 10 Ω. E<sub>Th</sub> = 30 × 15/25 = 18 V (no current in R3).', miss: { 1: 'E<sub>Th</sub> is the open-circuit voltage at a–b, not the source; and R<sub>Th</sub> is not a series sum.', 2: 'With the source shorted, R1 and R2 are in parallel.', 3: 'You used the voltage across R1 and forgot R3.' },
    look: 'With the source shorted, which resistors become parallel? Which resistor carries no current when a–b is open?', fix: 'Redraw twice: once with sources off (for R<sub>Th</sub>), once with the load removed (for E<sub>Th</sub>).' },
  { q: 'For the same network (E<sub>Th</sub> = 18 V, R<sub>Th</sub> = 10 Ω), what is the maximum load power?', o: ['8.1 W at 10 Ω', '32.4 W at 10 Ω', '8.1 W at 29 Ω', '16.2 W at 10 Ω'], a: 0, topic: 'Maximum power', sec: 'ch9', vid: 'mpt',
    why: 'R<sub>L</sub> = R<sub>Th</sub> = 10 Ω, P = 18²/(4 × 10) = 8.1 W.', miss: { 1: 'You forgot the 4 in E²/(4R<sub>Th</sub>).', 2: 'Match R<sub>Th</sub>, not the sum of all resistors.', 3: 'You divided by 2 instead of 4.' },
    look: 'Max power always uses R<sub>Th</sub>, so find Thévenin first.', fix: 'Memorise P<sub>max</sub> = E²/(4R<sub>Th</sub>) and check it with P = I²R at I = E/(2R<sub>Th</sub>).' },
  { q: 'The switch closes at t = 0. Find τ.', img: 'e12', o: ['50 ms', '100 ms', '200 ms', '25 ms'], a: 0, topic: 'RC transients', sec: 'ch10', vid: 'trans',
    why: 'Sources off, C sees 4k ∥ 4k = 2 kΩ. τ = 2k × 25 µF = 50 ms.', miss: { 1: 'You used only R1; R2 is in parallel as seen from C.', 2: 'You added R1 and R2 in series.', 3: 'Check the multiplication: 2000 × 25×10⁻⁶ = 0.05 s.' },
    look: 'τ always uses R<sub>Th</sub> seen from the capacitor’s terminals after switching.', fix: 'Remove C, short the source, and find the resistance between C’s two terminals.' },
  { q: 'v<sub>C</sub> starts at 2 V, its final value is 10 V, and τ = 3 s. Which is v<sub>C</sub>(t)?', o: ['10 − 8e<sup>−t/3</sup> V', '2 + 8e<sup>−t/3</sup> V', '10e<sup>−t/3</sup> V', '10 − 10e<sup>−t/3</sup> V'], a: 0, topic: 'RC transients', sec: 'ch10', vid: 'rc',
    why: '10 + (2 − 10)e<sup>−t/3</sup> = 10 − 8e<sup>−t/3</sup>.', miss: { 1: 'At t → ∞ this gives 2 V; you swapped initial and final.', 2: 'This decays to 0; the final value is 10 V.', 3: 'At t = 0 this gives 0 V, but the cap starts at 2 V.' },
    look: 'Check t = 0 (initial) and t → ∞ (final) in your answer.', fix: 'Write x(t) = x<sub>f</sub> + (x<sub>i</sub> − x<sub>f</sub>)e<sup>−t/τ</sup> every time, then plug in both checks.' },
  { q: 'Find τ for this RL circuit.', img: 'e14', o: ['50 µs', '800 s', '50 ms', '20 µs'], a: 0, topic: 'RL transients', sec: 'ch11', vid: 'rl',
    why: 'τ = L/R = 0.2/4000 = 50 µs.', miss: { 1: 'You multiplied L × R. For RL you divide.', 2: 'Check the units: H/Ω = s, and 0.2/4000 = 5 × 10⁻⁵ s.', 3: 'You inverted the ratio.' },
    look: 'RL: divide (L/R). RC: multiply (RC).', fix: 'Say “RL divides” whenever you see a coil; then check that the answer is small for big R.' },
  { q: 'The switch opens at t = 0 with i<sub>L</sub> = 3 A. Find v<sub>L</sub>(0⁺).', img: 'e15', o: ['−60 V', '0 V', '−0.15 V', 'Equal to −E'], a: 0, topic: 'RL transients', sec: 'ch11', vid: 'rl2',
    why: 'i<sub>L</sub> stays 3 A and must flow through 20 Ω: v<sub>L</sub> = −3 × 20 = −60 V.', miss: { 1: 'The inductor current can’t stop instantly.', 2: 'You divided 3/20 instead of multiplying.', 3: 'After the switch opens, the source is no longer in the loop.' },
    look: 'When a switch opens on an inductor, find i<sub>L</sub> just before and the new resistance after.', fix: 'Draw the circuit after switching, keep i<sub>L</sub> as a current source, and apply Ohm’s law to the new path.' },
  { q: 'DC steady state: find I and V<sub>C</sub>.', img: 'e16', o: ['I = 2 A, V<sub>C</sub> = 16 V', 'I = 0 A, V<sub>C</sub> = 24 V', 'I = 6 A, V<sub>C</sub> = 0 V', 'I = 3 A, V<sub>C</sub> = 24 V'], a: 0, topic: 'Steady state', sec: 'ch11', vid: 'trans',
    why: 'L = wire, C = open: I = 24/(4 + 8) = 2 A, V<sub>C</sub> = 2 × 8 = 16 V.', miss: { 1: 'You treated L as an open. In DC steady state it is a wire.', 2: 'You treated C as a short, which removes the 8 Ω.', 3: 'You ignored the 4 Ω and mixed up the voltages.' },
    look: 'DC steady state: L = wire, C = open.', fix: 'Redraw the circuit with those replacements before writing any equation.' },
  { q: 'Find the voltage across the 3 µF capacitor.', img: 'e17', o: ['12 V', '6 V', '9 V', '18 V'], a: 0, topic: 'Capacitor combinations', sec: 'ch10', vid: 'rc2',
    why: 'C<sub>T</sub> = 3 × 6/9 = 2 µF, Q = 2µ × 18 = 36 µC, V = 36µ/3µ = 12 V.', miss: { 1: 'That is the 6 µF voltage. The smaller capacitor gets the bigger voltage.', 2: 'Series caps split equally only when they are equal.', 3: 'The source voltage is shared.' },
    look: 'Series capacitors share the same charge Q, not the same voltage.', fix: 'Find C<sub>T</sub>, then Q = C<sub>T</sub>E, then V = Q/C for each.' }
];
