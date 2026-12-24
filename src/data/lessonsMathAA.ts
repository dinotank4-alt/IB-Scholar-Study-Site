import { buildSubtopicLessonMap, type CompactSectionSpec } from './syllabusBuilder';

/**
 * Complete IBDP Mathematics: Analysis & Approaches (First Assessment 2021) Syllabus Lessons
 * 5 Topics · 25 Grouped Sections · 51 SL Subtopics · 32 HL-Only Subtopics · 83 Total HL Subtopics
 */
const MATH_AA_SPECS: CompactSectionSpec[] = [
  // ═══════════════════════════════════════════════════════════════════════════
  // TOPIC 1: NUMBER & ALGEBRA (5 sections · 9 SL + 7 HL = 16)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'math-1',
    subIndex: 0,
    title: '1.1–1.4 Standard form, sequences, series & financial math',
    summary:
      'Scientific notation, arithmetic and geometric progressions, sigma notation, and compound interest formulas model discrete growth and decay.',
    concepts: [
      {
        heading: 'SL 1.1 Operations with numbers in scientific notation (a × 10^k)',
        detail:
          'Express any positive number in standard form a × 10^k with 1 ≤ a < 10 and integer k to compare astronomical or microscopic magnitudes cleanly and avoid calculator overflow.',
      },
      {
        heading: 'SL 1.2 Arithmetic sequences, series & sigma notation',
        detail:
          'Arithmetic sequences add a constant common difference d: un = u₁ + (n − 1)d, with partial sum Sn = (n/2)[2u₁ + (n − 1)d] = (n/2)(u₁ + un), compactly written using Σ notation.',
      },
      {
        heading: 'SL 1.3 Geometric sequences, finite series & infinite convergence',
        detail:
          'Geometric sequences multiply by constant ratio r: un = u₁r^(n−1) and Sn = u₁(r^n − 1)/(r − 1). When |r| < 1, the infinite sum converges cleanly to S∞ = u₁ / (1 − r).',
      },
      {
        heading: 'SL 1.4 Financial applications: compound interest & depreciation',
        detail:
          'Future value obeys FV = PV(1 + r/(100k))^(kn) for nominal annual rate r% compounded k times per year, alongside annual depreciation and GDC Finance Solver amortization problems.',
      },
    ],
    workedExample: {
      scenario: 'Find the sum to infinity of the geometric series 12 + 8 + 16/3 + ...',
      analysis: 'u₁ = 12 and r = 8/12 = 2/3. Since |2/3| < 1, S∞ = 12 / (1 − 2/3) = 12 / (1/3) = 36.',
    },
    markschemeChecklist: [
      'Always verify |r| < 1 explicitly before invoking S∞ = u₁/(1 − r).',
      'Show clear algebraic setup before using GDC TVM Finance Solver on Paper 2.',
    ],
    quickCheck: {
      question: 'For which values of common ratio r does an infinite geometric series converge to a finite sum?',
      options: ['r > 1', '|r| < 1 (i.e., −1 < r < 1)', 'Any positive integer r'],
      correctIndex: 1,
      explanation: 'Only when |r| < 1 do successive terms shrink toward zero fast enough for S∞ = u₁/(1 − r) to converge.',
    },
  },
  {
    topicId: 'math-1',
    subIndex: 1,
    title: '1.5–1.9 Exponents, logarithms, deductive proof & binomial theorem',
    summary:
      'Exponent/logarithm laws invert growth equations, deductive algebraic proofs establish universal identities, and the Binomial Theorem expands powers cleanly.',
    concepts: [
      {
        heading: 'SL 1.5 Laws of exponents & introduction to logarithms',
        detail:
          'Logarithms invert exponents: a^x = b ⇔ x = log_a(b) for a > 0, a ≠ 1, b > 0, with natural log ln(x) = log_e(x) and common log log₁₀(x).',
      },
      {
        heading: 'SL 1.6 Simple deductive algebraic proof',
        detail:
          'Deductive proof starts from the left-hand side (LHS) and applies valid algebraic identities step by step to reach the right-hand side (RHS)—never assuming the result by manipulating both sides simultaneously.',
      },
      {
        heading: 'SL 1.7 Laws of logarithms & change-of-base formula',
        detail:
          'Master product log(xy) = log x + log y, quotient log(x/y) = log x − log y, power log(x^m) = m log x, and change-of-base log_a(b) = ln(b)/ln(a). Always reject extraneous negative log arguments!',
      },
      {
        heading: 'SL 1.8 Solving exponential equations with logarithms',
        detail:
          'Take ln or log of both sides to bring unknown exponents down linearly, or recognize hidden quadratic forms like e^(2x) − 5e^x + 6 = 0 via substitution u = e^x.',
      },
      {
        heading: 'SL 1.9 Binomial Theorem for positive integer n',
        detail:
          '(a + b)^n = Σ C(n, r) a^(n−r) b^r using Pascal’s triangle or nCr = n! / [r!(n − r)!]. Isolate any specific x^k term quickly by matching the power exponent first.',
      },
    ],
    workedExample: {
      scenario: 'Find the term independent of x in (2x − 1/x²)⁶.',
      analysis: 'General term: C(6, r)(2x)^(6−r)(−x⁻²)^r = C(6, r)2^(6−r)(−1)^r x^(6−3r). Set 6 − 3r = 0 -> r = 2. Term = C(6, 2)(2⁴)(1) = 15 × 16 = 240.',
    },
    markschemeChecklist: [
      'Check every logarithm equation solution against domain x > 0 to discard extraneous roots.',
      'In deductive proofs, transform LHS → RHS cleanly without circular reasoning.',
    ],
    quickCheck: {
      question: 'Simplify 2 log₃(x) − log₃(y) into a single logarithm.',
      options: ['log₃(x² / y)', 'log₃(2x − y)', 'log₃(x²y)'],
      correctIndex: 0,
      explanation: 'Power law gives log₃(x²), then quotient law subtracts log₃(y) to yield log₃(x²/y).',
    },
  },
  {
    topicId: 'math-1',
    subIndex: 2,
    title: '1.10–1.11 Permutations, combinations & partial fractions (HL)',
    summary:
      'Combinatorial counting principles, generalized fractional/negative binomial series, and partial fraction decomposition extend HL algebraic mastery.',
    concepts: [
      {
        heading: 'HL 1.10 Counting principles, permutations (nPr), combinations (nCr) & generalized binomial',
        hlOnly: true,
        detail:
          'Permutations count ordered arrangements nPr = n!/(n−r)!; combinations count unordered selections nCr. For rational/negative n, (1 + x)^n = 1 + nx + n(n−1)x²/2! + ... converges when |x| < 1.',
      },
      {
        heading: 'HL 1.11 Partial fraction decomposition',
        hlOnly: true,
        detail:
          'Split proper rational expressions P(x)/[(ax+b)(cx+d)] into A/(ax+b) + B/(cx+d) (performing polynomial division first if improper) to enable integration and series expansion.',
      },
    ],
    workedExample: {
      scenario: 'Express (5x + 1) / [(x − 1)(x + 2)] in partial fractions.',
      analysis: '5x + 1 = A(x + 2) + B(x − 1). Setting x = 1 gives 6 = 3A -> A = 2; setting x = −2 gives −9 = −3B -> B = 3 -> 2/(x − 1) + 3/(x + 2).',
    },
    markschemeChecklist: [
      'Always state the convergence condition (e.g., |kx| < 1) for generalized HL binomial expansions.',
      'Check numerator degree < denominator degree before setting up partial fractions.',
    ],
    quickCheck: {
      question: 'How many distinct 3-person committees can be chosen from 8 students (order does not matter)?',
      options: ['336 (8P3)', '56 (8C3)', '24 (8 × 3)'],
      correctIndex: 1,
      explanation: 'Because committee roles are unordered, use combinations: 8C3 = (8 × 7 × 6) / 6 = 56.',
    },
  },
  {
    topicId: 'math-1',
    subIndex: 3,
    title: '1.12–1.14 Complex numbers, polar/Euler forms & De Moivre (HL)',
    summary:
      'Complex numbers extend algebra onto the 2D Argand plane, uniting trigonometry and exponentials through Euler’s form and De Moivre’s Theorem.',
    concepts: [
      {
        heading: 'HL 1.12 Complex numbers in Cartesian form & conjugates',
        hlOnly: true,
        detail:
          'With i² = −1, complex numbers z = a + bi obey conjugate properties z·z* = a² + b² and ensure non-real roots of real-coefficient polynomials ALWAYS appear in conjugate pairs.',
      },
      {
        heading: 'HL 1.13 Modulus-argument (polar) & Euler exponential forms',
        hlOnly: true,
        detail:
          'On the Argand diagram, z = r(cos θ + i sin θ) = re^(iθ) with modulus r = √(a² + b²) and principal argument −π < θ ≤ π, turning multiplication into scaling radii and adding angles.',
      },
      {
        heading: 'HL 1.14 De Moivre’s Theorem & nth roots of complex numbers',
        hlOnly: true,
        detail:
          '[r(cos θ + i sin θ)]^n = r^n(cos nθ + i sin nθ) proves trig multiple-angle identities and finds all n equally spaced roots of z^n = w by adding 2πk/n to the argument for k = 0, 1, ..., n − 1.',
      },
    ],
    workedExample: {
      scenario: 'Convert z = −1 + i√3 into Euler form re^(iθ).',
      analysis: 'r = √(1 + 3) = 2. In Quadrant II, θ = π − π/3 = 2π/3. Thus z = 2e^(i 2π/3).',
    },
    markschemeChecklist: [
      'Always sketch z on an Argand diagram first to place θ in the exact right quadrant.',
      'Check that principal argument lies in (−π, π].',
    ],
    quickCheck: {
      question: 'If a real-coefficient cubic polynomial has roots x = 2 and x = 1 − 3i, what must its third root be?',
      options: ['x = 1 + 3i (complex conjugate pair)', 'x = −1 − 3i', 'x = −2'],
      correctIndex: 0,
      explanation: 'By the Conjugate Root Theorem, non-real roots of polynomials with real coefficients always occur in conjugate pairs.',
    },
  },
  {
    topicId: 'math-1',
    subIndex: 4,
    title: '1.15–1.16 Proof by induction, contradiction & linear systems (HL)',
    summary:
      'Rigorous HL proofs by mathematical induction and contradiction pair with Gaussian row reduction to classify unique, infinite, or inconsistent 3×3 systems.',
    concepts: [
      {
        heading: 'HL 1.15 Proof by mathematical induction, contradiction & counterexample',
        hlOnly: true,
        detail:
          'Induction proves statements P(n) for all n ≥ n₀ via 4 explicit steps: Base Case -> Inductive Hypothesis (assume P(k)) -> Inductive Step (prove P(k+1)) -> Formal Conclusion. Contradiction assumes the negation to derive an absurdity; one counterexample disproves a universal claim.',
      },
      {
        heading: 'HL 1.16 Systems of linear equations (up to 3×3) & row reduction',
        hlOnly: true,
        detail:
          'Use Gaussian elimination to reduce 3×3 systems into row-echelon form, diagnosing a unique point solution, infinitely many solutions (0 = 0, express parametrically with t), or inconsistency (0 = nonzero).',
      },
    ],
    workedExample: {
      scenario: 'During row reduction of a 3×3 system, the bottom row becomes [0  0  (k − 2) | (k² − 4)]. For which k are there infinitely many solutions?',
      analysis: 'Setting both sides to zero: k − 2 = 0 AND k² − 4 = 0 gives k = 2 (producing 0z = 0, infinite solutions along a line).',
    },
    markschemeChecklist: [
      'In induction, NEVER write "let n = k be true" without saying "ASSUME true for n = k"—and always include the closing sentence.',
      'Express infinite solutions parametrically (x, y, z in terms of λ or t).',
    ],
    quickCheck: {
      question: 'What does obtaining the row [0  0  0 | 5] during Gaussian elimination of a 3×3 system prove?',
      options: [
        'The system is inconsistent and has NO solution.',
        'The system has infinitely many solutions.',
        'The unique solution is z = 5.',
      ],
      correctIndex: 0,
      explanation: '0z = 5 is impossible, proving the three planes do not share any common intersection point.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TOPIC 2: FUNCTIONS (5 sections · 11 SL + 5 HL = 16)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'math-2',
    subIndex: 0,
    title: '2.1–2.4 Straight lines, functions, domains, inverses & graphs',
    summary:
      'Linear equations, function mappings, domain/range restrictions, inverse reflections across y = x, and key graph features build the language of functions.',
    concepts: [
      {
        heading: 'SL 2.1 Equations of straight lines, gradients & perpendicularity',
        detail:
          'Master y = mx + c, ax + by + d = 0, and y − y₁ = m(x − x₁). Parallel lines share equal gradient m₁ = m₂; perpendicular lines obey m₁m₂ = −1.',
      },
      {
        heading: 'SL 2.2 Concept of a function, domain, range & mapping',
        detail:
          'A function assigns each input x in the domain to exactly ONE output f(x) in the range (passes the vertical line test). Restrict domains to avoid dividing by zero or taking even roots of negatives.',
      },
      {
        heading: 'SL 2.3 Graphs of functions & GDC intersection/extrema features',
        detail:
          'Identify x- and y-intercepts, local maxima/minima, symmetry axes, and intersection points both algebraically and graphically on GDC.',
      },
      {
        heading: 'SL 2.4 Inverse functions f⁻¹(x) & reflection across y = x',
        detail:
          'An inverse exists only for one-to-one functions (horizontal line test). Swapping x and y swaps domain and range and reflects the graph geometrically across the line y = x.',
      },
    ],
    workedExample: {
      scenario: 'Find the inverse of f(x) = (2x − 3) / 5 and state where y = f(x) and y = f⁻¹(x) intersect.',
      analysis: 'y = (2x − 3)/5 -> x = (5y + 3)/2 -> f⁻¹(x) = (5x + 3)/2. Setting f(x) = x gives (2x − 3)/5 = x -> x = −1, so intersection is (−1, −1).',
    },
    markschemeChecklist: [
      'Remember Domain(f⁻¹) = Range(f) and Range(f⁻¹) = Domain(f).',
      'Always check whether a function is self-inverse (f(f(x)) = x).',
    ],
    quickCheck: {
      question: 'Which geometric transformation maps the graph of y = f(x) onto its inverse y = f⁻¹(x)?',
      options: ['Reflection in the x-axis', 'Reflection in the line y = x', 'Translation 1 unit upward'],
      correctIndex: 1,
      explanation: 'Swapping coordinates (x, y) → (y, x) reflects every point across the diagonal y = x.',
    },
  },
  {
    topicId: 'math-2',
    subIndex: 1,
    title: '2.5–2.8 Composites, quadratics, rational functions & inequalities',
    summary:
      'Composite chaining, quadratic vertex/discriminant analysis, hyperbolic asymptotes, and sign-chart inequalities govern non-linear algebra.',
    concepts: [
      {
        heading: 'SL 2.5 Composite functions (f ∘ g)(x) & identity functions',
        detail:
          'Evaluate (f ∘ g)(x) = f(g(x)) from inside out; generally f(g(x)) ≠ g(f(x)). For a composite to be defined, the range of g must lie inside the domain of f.',
      },
      {
        heading: 'SL 2.6 Quadratic functions: vertex, factored & standard forms',
        detail:
          'Convert ax² + bx + c into vertex form a(x − h)² + k (axis of symmetry x = −b/2a) and factored form a(x − p)(x − q) to read turning points and intercepts directly.',
      },
      {
        heading: 'SL 2.7 Quadratic formula, discriminant Δ = b² − 4ac & inequalities',
        detail:
          'Discriminant Δ = b² − 4ac classifies real roots: Δ > 0 (two distinct), Δ = 0 (one repeated tangent), Δ < 0 (no real roots). Solve quadratic inequalities by sketching the parabola rather than guessing signs.',
      },
      {
        heading: 'SL 2.8 Reciprocal & linear-rational functions (ax + b)/(cx + d)',
        detail:
          'Rational functions f(x) = (ax + b)/(cx + d) exhibit a vertical asymptote where cx + d = 0 (x = −d/c) and a horizontal asymptote at y = a/c as x → ±∞.',
      },
    ],
    workedExample: {
      scenario: 'Find k such that kx² + 4x + k = 0 has two distinct real roots (k ≠ 0).',
      analysis: 'Δ = 4² − 4(k)(k) > 0 -> 16 − 4k² > 0 -> k² < 4 -> −2 < k < 2 (k ≠ 0).',
    },
    markschemeChecklist: [
      'Always sketch or draw a sign chart for quadratic inequalities (e.g., k² < 4 gives −2 < k < 2, NOT k < ±2!).',
      'Write asymptotes as EQUATIONS (x = 2, y = 3), never bare numbers.',
    ],
    quickCheck: {
      question: 'What are the vertical and horizontal asymptotes of f(x) = (6x − 1) / (2x + 4)?',
      options: ['x = −2 and y = 3', 'x = 2 and y = −1/4', 'x = 3 and y = −2'],
      correctIndex: 0,
      explanation: 'Denominator 2x + 4 = 0 gives vertical asymptote x = −2; ratio of leading coefficients 6/2 gives horizontal asymptote y = 3.',
    },
  },
  {
    topicId: 'math-2',
    subIndex: 2,
    title: '2.9–2.11 Exponential/log functions & graph transformations',
    summary:
      'Exponential and logarithmic curves invert each other across y = x, while systematic translations, stretches, and reflections reshape any base graph.',
    concepts: [
      {
        heading: 'SL 2.9 Exponential & logarithmic functions & asymptotes',
        detail:
          'y = a^x (a > 0) passes through (0, 1) with horizontal asymptote y = 0; its inverse y = log_a(x) passes through (1, 0) with vertical asymptote x = 0 and domain x > 0.',
      },
      {
        heading: 'SL 2.10 Solving equations graphically & analytically',
        detail:
          'Solve f(x) = g(x) by finding exact algebraic roots when possible or GDC intersections to 3 s.f. (reporting all solutions inside the specified domain).',
      },
      {
        heading: 'SL 2.11 Graph transformations: translations, reflections & stretches',
        detail:
          'Outside changes affect y intuitively: f(x) + b shifts up, pf(x) stretches vertically, −f(x) reflects in x-axis. Inside changes act OPPOSITELY on x: f(x − a) shifts RIGHT, f(qx) stretches horizontally by 1/q.',
      },
    ],
    workedExample: {
      scenario: 'Describe the two transformations mapping y = f(x) to y = 3f(2x) − 1.',
      analysis:
        'Horizontal stretch by scale factor ½ parallel to the x-axis, vertical stretch by scale factor 3 parallel to the y-axis, followed by vertical translation 1 unit down.',
    },
    markschemeChecklist: [
      'Always state exact IB transformation language: "stretch scale factor k parallel to the x/y-axis" and "translation by vector (a, b)".',
      'Watch order of combined transformations carefully when mixing shifts and stretches along the same axis!',
    ],
    quickCheck: {
      question: 'How does replacing x with (x + 4) inside f(x) transform the graph of y = f(x)?',
      options: ['Translates 4 units to the LEFT', 'Translates 4 units to the RIGHT', 'Translates 4 units UP'],
      correctIndex: 0,
      explanation: 'Inside horizontal shifts move opposite to the sign: f(x + 4) shifts every point by (−4, 0).',
    },
  },
  {
    topicId: 'math-2',
    subIndex: 3,
    title: '2.12–2.14 Polynomial factor/remainder theorems & roots (HL)',
    summary:
      'Factor/Remainder theorems, Vieta’s sum-and-product root formulas, and quadratic-denominator rational graphs deepen HL polynomial algebra.',
    concepts: [
      {
        heading: 'HL 2.12 Factor & Remainder Theorems & polynomial division',
        hlOnly: true,
        detail:
          'Dividing polynomial P(x) by (ax − b) leaves remainder P(b/a). If P(b/a) = 0, then (ax − b) is an exact factor—enabling systematic factorization of cubics and quartics.',
      },
      {
        heading: 'HL 2.13 Fundamental Theorem of Algebra & Vieta’s root relations',
        hlOnly: true,
        detail:
          'Every degree-n polynomial has n complex roots (counting multiplicity). For an x^n + a(n−1)x^(n−1) + ... + a₀ = 0, sum of roots = −a(n−1)/an and product of roots = (−1)^n a₀/an.',
      },
      {
        heading: 'HL 2.14 Rational functions with quadratic terms & oblique asymptotes',
        hlOnly: true,
        detail:
          'Graph (ax + b)/(cx² + dx + e) and (ax² + bx + c)/(dx + e) by identifying vertical asymptotes, oblique (slant) asymptotes via polynomial division, and stationary points.',
      },
    ],
    workedExample: {
      scenario: 'Find the sum and product of all roots of 2x³ − 7x² + x + 10 = 0 without solving it.',
      analysis: 'Sum of roots = −(−7)/2 = 7/2; Product of roots = (−1)³(10)/2 = −5.',
    },
    markschemeChecklist: [
      'Remember the alternating (−1)^n sign on Vieta’s product of roots!',
      'Find oblique asymptotes cleanly via long division: quotient linear term y = mx + c.',
    ],
    quickCheck: {
      question: 'When P(x) = x³ − 2x² + 5x − 4 is divided by (x − 2), what is the remainder?',
      options: ['6', '0', '−4'],
      correctIndex: 0,
      explanation: 'By the Remainder Theorem, remainder = P(2) = 8 − 8 + 10 − 4 = 6.',
    },
  },
  {
    topicId: 'math-2',
    subIndex: 4,
    title: '2.15–2.16 Odd/even functions, modulus & reciprocal graphs (HL)',
    summary:
      'Parity symmetry, absolute-value inequalities, and reciprocal/squared graph transformations unlock rapid HL curve sketching.',
    concepts: [
      {
        heading: 'HL 2.15 Odd/even symmetry & inverse domain restrictions',
        hlOnly: true,
        detail:
          'Even functions satisfy f(−x) = f(x) (y-axis reflection symmetry); odd functions satisfy f(−x) = −f(x) (180° origin rotational symmetry). Many-to-one curves become invertible once restricted to monotonic branches.',
      },
      {
        heading: 'HL 2.16 Modulus |f(x)|, f(|x|), reciprocal 1/f(x) & [f(x)]² graphs',
        hlOnly: true,
        detail:
          '|f(x)| reflects negative y portions upward; f(|x|) discards x < 0 and mirrors x ≥ 0 across the y-axis; 1/f(x) swaps zeros into vertical asymptotes, turns maxima into minima, and preserves invariant points at y = ±1.',
      },
    ],
    workedExample: {
      scenario: 'Where are the invariant points unchanged when transforming y = f(x) into y = 1/f(x)?',
      analysis: 'Setting f(x) = 1/f(x) gives [f(x)]² = 1 -> every point where y = 1 or y = −1 stays fixed.',
    },
    markschemeChecklist: [
      'Always test parity algebraically by substituting −x into f(x), never just by one numerical point.',
      'Check critical corners/asymptotes when solving modulus inequalities |ax + b| < |cx + d|.',
    ],
    quickCheck: {
      question: 'If y = f(x) has a local maximum at (3, 4), what feature appears on y = 1/f(x) at x = 3?',
      options: ['A local minimum at (3, ¼)', 'A vertical asymptote at x = 3', 'A local maximum at (3, −4)'],
      correctIndex: 0,
      explanation: 'Taking reciprocals of positive values flips a local peak into a local trough at (3, 1/4).',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TOPIC 3: GEOMETRY & TRIGONOMETRY (5 sections · 8 SL + 10 HL = 18)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'math-3',
    subIndex: 0,
    title: '3.1–3.4 3D geometry, sine/cosine rules & radians',
    summary:
      '3D coordinates, solids, non-right triangle laws, and radian arc/sector formulas connect spatial geometry to circular motion.',
    concepts: [
      {
        heading: 'SL 3.1 3D distance, midpoints & volume/surface area of solids',
        detail:
          '3D distance = √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²]; compute volumes and surface areas of pyramids, cones, spheres, hemispheres, and composite solids.',
      },
      {
        heading: 'SL 3.2 Sine rule, cosine rule & triangle area (½ab sin C)',
        detail:
          'Use sine rule a/sin A = b/sin B (watching the ambiguous obtuse-angle case!), cosine rule c² = a² + b² − 2ab cos C, and Area = ½ab sin C.',
      },
      {
        heading: 'SL 3.3 Angles of elevation, depression & 3D trigonometry',
        detail:
          'Drop perpendiculars to identify right triangles inside 3D boxes, pyramids, and bearing navigation diagrams.',
      },
      {
        heading: 'SL 3.4 Radian measure, arc length (l = rθ) & sector area (A = ½r²θ)',
        detail:
          'π radians = 180°. Radians simplify circular geometry directly to arc length l = rθ and sector area A = ½r²θ (with segment area = ½r²(θ − sin θ)).',
      },
    ],
    workedExample: {
      scenario: 'A circle of radius 6 cm has a central angle of 1.5 radians. Compute arc length and sector area.',
      analysis: 'l = 6 × 1.5 = 9.0 cm; Sector area = ½ × 6² × 1.5 = 27.0 cm².',
    },
    markschemeChecklist: [
      'Always check the ambiguous case (180° − θ) when using sine rule to find an unknown angle opposite a longer side.',
      'Ensure θ is strictly in RADIANS before applying l = rθ or A = ½r²θ.',
    ],
    quickCheck: {
      question: 'What is the exact radian equivalent of 150°?',
      options: ['5π / 6', '3π / 4', '2π / 3'],
      correctIndex: 0,
      explanation: '150° × (π / 180°) = 5π/6 radians.',
    },
  },
  {
    topicId: 'math-3',
    subIndex: 1,
    title: '3.5–3.8 Unit circle, trig identities & trig equations',
    summary:
      'Unit-circle symmetry, Pythagorean and double-angle identities, and sinusoidal wave modeling unlock all SL trigonometric equations.',
    concepts: [
      {
        heading: 'SL 3.5 Unit circle definitions & exact special angles',
        detail:
          'On the unit circle, (cos θ, sin θ) gives exact values for 0, π/6, π/4, π/3, π/2 and signs across all four quadrants (ASTC).',
      },
      {
        heading: 'SL 3.6 Pythagorean & double-angle identities',
        detail:
          'Use sin²θ + cos²θ = 1, tan θ = sin θ/cos θ, sin 2θ = 2 sin θ cos θ, and cos 2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ to simplify expressions and solve quadratics.',
      },
      {
        heading: 'SL 3.7 Circular functions: amplitude, period & phase shift',
        detail:
          'For y = a sin(b(x − c)) + d: amplitude = |a|, period = 2π/b, principal axis y = d, horizontal phase shift = c.',
      },
      {
        heading: 'SL 3.8 Solving trigonometric equations on finite intervals',
        detail:
          'Adjust the domain first for multiple angles (e.g., 0 ≤ x ≤ 2π -> 0 ≤ 2x ≤ 4π) so no secondary quadrant solutions are missed.',
      },
    ],
    workedExample: {
      scenario: 'Solve 2 sin²x − sin x = 0 for 0 ≤ x ≤ 2π.',
      analysis: 'Factor: sin x(2 sin x − 1) = 0 -> sin x = 0 (x = 0, π, 2π) or sin x = ½ (x = π/6, 5π/6). Five solutions total.',
    },
    markschemeChecklist: [
      'NEVER divide both sides of a trig equation by sin x or cos x—factor instead or you lose solutions!',
      'Adjust the interval before dividing by b when solving sin(bx) = k.',
    ],
    quickCheck: {
      question: 'What is the period of y = 4 cos(3x) + 2?',
      options: ['2π / 3', '6π', '4π'],
      correctIndex: 0,
      explanation: 'Period = 2π / b = 2π / 3.',
    },
  },
  {
    topicId: 'math-3',
    subIndex: 2,
    title: '3.9–3.11 Reciprocal/inverse trig & compound-angle identities (HL)',
    summary:
      'Secant, cosecant, cotangent, inverse trig domains, and compound-angle formulas power advanced HL proofs and calculus.',
    concepts: [
      {
        heading: 'HL 3.9 Reciprocal trig functions: sec, csc, cot & Pythagorean variants',
        hlOnly: true,
        detail:
          'sec θ = 1/cos θ, csc θ = 1/sin θ, cot θ = 1/tan θ, satisfying 1 + tan²θ = sec²θ and 1 + cot²θ = csc²θ.',
      },
      {
        heading: 'HL 3.10 Compound-angle & double-angle tan identities',
        hlOnly: true,
        detail:
          'Expand sin(A ± B), cos(A ± B), and tan(A ± B) to compute exact angles like sin(75°) = sin(45° + 30°) and prove trigonometric identities.',
      },
      {
        heading: 'HL 3.11 Inverse trig functions: arcsin, arccos, arctan',
        hlOnly: true,
        detail:
          'Restricted principal ranges guarantee one-to-one inverses: arcsin ∈ [−π/2, π/2], arccos ∈ [0, π], arctan ∈ (−π/2, π/2).',
      },
    ],
    workedExample: {
      scenario: 'Find exact value of cos(15°) using cos(45° − 30°).',
      analysis: 'cos 45° cos 30° + sin 45° sin 30° = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2) / 4.',
    },
    markschemeChecklist: [
      'Memorize exact principal ranges of arcsin [−π/2, π/2], arccos [0, π], and arctan (−π/2, π/2)—examiners frequently test negative inputs like arccos(−½) = 2π/3.',
      'In trig identity proofs, work strictly from one side (LHS → RHS) and state exact special-angle values without calculator decimals.',
      'Check domain restrictions where reciprocal functions sec θ, csc θ, or cot θ have vertical asymptotes.',
    ],
    quickCheck: {
      question: 'What is the exact value of arccos(−½) in radians?',
      options: ['−π / 3', '2π / 3', '4π / 3'],
      correctIndex: 1,
      explanation: 'Because the principal range of arccos is [0, π], arccos(−½) lies in Quadrant II at 2π/3.',
    },
  },
  {
    topicId: 'math-3',
    subIndex: 3,
    title: '3.12–3.15 3D vectors, scalar product & vector lines (HL)',
    summary:
      'Vector algebra, dot products, and parametric 3D lines track angles, collisions, and skew geometry in space.',
    concepts: [
      {
        heading: 'HL 3.12 Algebraic & geometric vectors in 2D and 3D',
        hlOnly: true,
        detail:
          'Represent vectors in column or i, j, k form; magnitude |v| = √(v₁² + v₂² + v₃²); unit vector v̂ = v / |v|; displacement AB = b − a.',
      },
      {
        heading: 'HL 3.13 Scalar (dot) product & angle between vectors',
        hlOnly: true,
        detail:
          'v · w = v₁w₁ + v₂w₂ + v₃w₃ = |v||w| cos θ. Non-zero vectors are perpendicular if and only if v · w = 0.',
      },
      {
        heading: 'HL 3.14 Vector, parametric & Cartesian equations of a line',
        hlOnly: true,
        detail:
          'Line passing through point a along direction b obeys r = a + λb, modeling constant-velocity 3D kinematics when λ = time t.',
      },
      {
        heading: 'HL 3.15 Coincident, parallel, intersecting & skew lines',
        hlOnly: true,
        detail:
          'Check direction vectors first (parallel vs. non-parallel). For non-parallel 3D lines, solve two coordinate equations for λ and μ and verify in the third—failure proves the lines are SKEW.',
      },
    ],
    workedExample: {
      scenario: 'Find k so that u = (2, k, −1) and v = (3, −2, 4) are perpendicular.',
      analysis: 'u · v = 6 − 2k − 4 = 0 -> 2k = 2 -> k = 1.',
    },
    markschemeChecklist: [
      'Use DIFFERENT parameter letters (λ and μ) when testing if two lines intersect!',
      'Compute the ACUTE angle between two lines using |d₁ · d₂| / (|d₁||d₂|).',
    ],
    quickCheck: {
      question: 'Two non-parallel lines in 3D space fail to satisfy the third coordinate equation after solving the first two. How are they classified?',
      options: ['Coincident', 'Skew lines', 'Perpendicular intersecting lines'],
      correctIndex: 1,
      explanation: 'Skew lines in 3D are neither parallel nor intersecting.',
    },
  },
  {
    topicId: 'math-3',
    subIndex: 4,
    title: '3.16–3.18 Vector cross product, planes & intersections (HL)',
    summary:
      'Cross products construct normal vectors and parallelogram areas, anchoring 3D plane equations and shortest-distance projections.',
    concepts: [
      {
        heading: 'HL 3.16 Vector (cross) product & triangle/parallelogram area',
        hlOnly: true,
        detail:
          'v × w produces a vector perpendicular to BOTH v and w with magnitude |v × w| = |v||w| sin θ = parallelogram area (half gives triangle area). Note v × w = −(w × v).',
      },
      {
        heading: 'HL 3.17 Vector & Cartesian equations of a plane',
        hlOnly: true,
        detail:
          'A plane with normal n = (a, b, c) through point r₀ obeys r · n = r₀ · n, written in Cartesian form ax + by + cz = d (or parametrically r = a + λb + μc).',
      },
      {
        heading: 'HL 3.18 Intersections & angles between lines and planes',
        hlOnly: true,
        detail:
          'Substitute parametric line into plane ax + by + cz = d to locate intersection. Angle between line direction d and plane normal n satisfies sin α = |d · n| / (|d||n|); shortest distance projects vector along unit normal.',
      },
    ],
    workedExample: {
      scenario: 'Find the Cartesian equation of the plane through (1, 2, −1) with normal n = (3, −1, 2).',
      analysis: '3x − y + 2z = 3(1) − 1(2) + 2(−1) = −1 -> 3x − y + 2z = −1.',
    },
    markschemeChecklist: [
      'Angle between a LINE and a PLANE uses sin θ = |d · n| / (|d||n|); angle between TWO PLANES uses cos θ between their normals.',
      'Verify that the cross product v × w is perpendicular to both vectors via dot products, and remember triangle area is ½|AB × AC|.',
      'When finding a line–plane intersection, substitute the full parametric coordinates (x(λ), y(λ), z(λ)) into ax + by + cz = d and check for parallel or contained cases.',
    ],
    quickCheck: {
      question: 'What is the geometric meaning of ½|AB × AC| for three points A, B, C in 3D space?',
      options: ['The area of triangle ABC', 'The perimeter of triangle ABC', 'The distance between A and B'],
      correctIndex: 0,
      explanation: '|AB × AC| equals the parallelogram spanned by AB and AC; half gives triangle ABC’s exact area.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TOPIC 4: STATISTICS & PROBABILITY (4 sections · 12 SL + 2 HL = 14)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'math-4',
    subIndex: 0,
    title: '4.1–4.4 Sampling, descriptive statistics & linear regression',
    summary:
      'Representative sampling, central tendency, standard deviation, and least-squares regression lines quantify real-world datasets.',
    concepts: [
      {
        heading: 'SL 4.1 Populations, sampling methods & bias',
        detail:
          'Compare simple random, systematic, stratified, quota, and convenience sampling, identifying selection bias and outliers (values beyond Q1 − 1.5 IQR or Q3 + 1.5 IQR).',
      },
      {
        heading: 'SL 4.2 Data presentation: histograms, cumulative frequency & box plots',
        detail:
          'Read medians, quartiles (Q1, Q3), percentiles, and skewness directly from cumulative frequency curves and box-and-whisker diagrams.',
      },
      {
        heading: 'SL 4.3 Mean, median, mode, variance & standard deviation',
        detail:
          'Measure center (mean, median, mode) and spread (range, IQR, variance σ², standard deviation σ). Linear scaling y = ax + b shifts mean by ax + b and scales σ by |a|.',
      },
      {
        heading: 'SL 4.4 Bivariate correlation (Pearson’s r) & linear regression',
        detail:
          'Pearson’s r (−1 ≤ r ≤ 1) measures linear strength; the y-on-x regression line ALWAYS passes through mean point (x̄, ȳ). Use ONLY for interpolation (extrapolation risks unreliable predictions) and distinguish correlation from causation.',
      },
    ],
    workedExample: {
      scenario: 'Every exam score in a class (mean 65, SD 8) is increased by 5 bonus points. Find the new mean and SD.',
      analysis: 'Adding a constant shifts every score equally: new mean = 70, while spread is unchanged so new SD = 8.',
    },
    markschemeChecklist: [
      'Always use y-on-x regression to predict y from x, and x-on-y (not inverted y-on-x!) to predict x from y.',
      'Check IQR outlier threshold: Q3 + 1.5(IQR) and Q1 − 1.5(IQR).',
    ],
    quickCheck: {
      question: 'Which point MUST every least-squares linear regression line pass through?',
      options: ['The origin (0, 0)', 'The mean point (x̄, ȳ)', 'The single largest outlier'],
      correctIndex: 1,
      explanation: 'Minimizing squared vertical residuals mathematically guarantees the regression line passes through (x̄, ȳ).',
    },
  },
  {
    topicId: 'math-4',
    subIndex: 1,
    title: '4.5–4.7 Probability, Venn/tree diagrams & discrete variables',
    summary:
      'Sample spaces, conditional probability laws, independence tests, and expected value model uncertain outcomes cleanly.',
    concepts: [
      {
        heading: 'SL 4.5 Sample spaces, Venn diagrams & combined events',
        detail:
          'P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Mutually exclusive events cannot happen simultaneously: P(A ∩ B) = 0.',
      },
      {
        heading: 'SL 4.6 Tree diagrams, conditional probability & independence',
        detail:
          'Conditional probability obeys P(A | B) = P(A ∩ B) / P(B). Events A and B are independent if and only if P(A ∩ B) = P(A)P(B) (equivalently P(A | B) = P(A)).',
      },
      {
        heading: 'SL 4.7 Discrete random variables & expected value E(X)',
        detail:
          'A valid probability distribution satisfies ΣP(X = x) = 1. Expected value E(X) = Σ x·P(X = x) defines long-run average outcome (a fair game has expected net gain = 0).',
      },
    ],
    workedExample: {
      scenario: 'Given P(A) = 0.5, P(B) = 0.4, and P(A ∪ B) = 0.7, test whether A and B are independent.',
      analysis: 'P(A ∩ B) = 0.5 + 0.4 − 0.7 = 0.20. Check P(A)P(B) = 0.5 × 0.4 = 0.20 -> YES, A and B are independent.',
    },
    markschemeChecklist: [
      'Never confuse mutually exclusive events (P(A ∩ B) = 0) with independent events (P(A ∩ B) = P(A)P(B)).',
      'Show explicit numerical verification of P(A ∩ B) = P(A)P(B) or P(A | B) = P(A) whenever asked to test independence.',
      'Confirm that probabilities in any discrete distribution table sum to 1 before computing expected value E(X) = Σ x·P(X = x).',
    ],
    quickCheck: {
      question: 'If P(A) = 0.3 and P(B) = 0.6 are two INDEPENDENT events, what is P(A ∩ B)?',
      options: ['0.18', '0.90', '0.00'],
      correctIndex: 0,
      explanation: 'Independence multiplies probabilities directly: 0.3 × 0.6 = 0.18.',
    },
  },
  {
    topicId: 'math-4',
    subIndex: 2,
    title: '4.8–4.12 Binomial distribution, Normal distribution & z-scores',
    summary:
      'Binomial trials model discrete success counts while Normal bell curves and z-score standardization model continuous real-world measurements.',
    concepts: [
      {
        heading: 'SL 4.8 Binomial distribution X ~ B(n, p)',
        detail:
          'Models exact success counts across n independent identical trials with fixed probability p: P(X = r) = C(n, r) p^r (1 − p)^(n−r), mean E(X) = np, variance Var(X) = np(1 − p).',
      },
      {
        heading: 'SL 4.9 Normal distribution bell curve & symmetry',
        detail:
          'X ~ N(μ, σ²) is symmetric about mean μ (~68% within ±1σ, ~95% within ±2σ, ~99.7% within ±3σ) with total area 1 and P(X = exact value) = 0.',
      },
      {
        heading: 'SL 4.10 Calculating Normal probabilities with GDC',
        detail:
          'Sketch the shaded bell curve region first, state X ~ N(μ, σ²), and compute cumulative probabilities P(a < X < b) accurately to 3 s.f.',
      },
      {
        heading: 'SL 4.11 Inverse Normal calculations for quantiles',
        detail:
          'Given a left-tail area probability p, use inverse Normal to locate threshold values k (always converting right-tail P(X > k) = α into left-tail 1 − α when required).',
      },
      {
        heading: 'SL 4.12 Standardization z = (X − μ) / σ & unknown μ, σ',
        detail:
          'Transform any Normal variable into standard Normal Z ~ N(0, 1) via z = (x − μ)/σ to solve for unknown μ or σ using simultaneous equations.',
      },
    ],
    workedExample: {
      scenario: 'Scores follow X ~ N(μ, 10²) and 15% exceed 80. Find μ.',
      analysis: 'P(X < 80) = 0.85 -> z = invNorm(0.85) = 1.036. Thus (80 − μ)/10 = 1.036 -> μ = 80 − 10.36 = 69.6.',
    },
    markschemeChecklist: [
      'Watch discrete binomial inequalities carefully: P(X ≥ 3) = 1 − P(X ≤ 2), NOT 1 − P(X ≤ 3)!',
      'Always write variance σ² (not σ) inside N(μ, σ²).',
    ],
    quickCheck: {
      question: 'For X ~ B(10, 0.3), what are the mean and variance of X?',
      options: ['Mean = 3.0, Variance = 2.1', 'Mean = 3.0, Variance = 3.0', 'Mean = 7.0, Variance = 0.3'],
      correctIndex: 0,
      explanation: 'E(X) = np = 3.0 and Var(X) = np(1 − p) = 10(0.3)(0.7) = 2.1.',
    },
  },
  {
    topicId: 'math-4',
    subIndex: 3,
    title: '4.13–4.14 Bayes’ theorem & continuous random variables (HL)',
    summary:
      'Bayes’ theorem reverses conditional probabilities for diagnostic testing, while calculus integrates continuous probability density functions (PDFs).',
    concepts: [
      {
        heading: 'HL 4.13 Bayes’ Theorem for up to three mutually exclusive events',
        hlOnly: true,
        detail:
          'Bayes’ theorem updates prior probabilities given new evidence: P(Bi | A) = [P(Bi)P(A | Bi)] / Σ[P(Bj)P(A | Bj)]—best organized cleanly on a two-stage probability tree.',
      },
      {
        heading: 'HL 4.14 Continuous PDFs: mean, variance, median & mode',
        hlOnly: true,
        detail:
          'A valid PDF satisfies f(x) ≥ 0 and ∫ f(x) dx = 1. Mean μ = ∫ x f(x) dx, Variance Var(X) = ∫ x² f(x) dx − μ², median m solves ∫(−∞ to m) f(x) dx = 0.5, and mode maximizes f(x).',
      },
    ],
    workedExample: {
      scenario: 'Find constant k so f(x) = kx² is a valid PDF on [0, 3], then find E(X).',
      analysis: '∫₀³ kx² dx = k[x³/3]₀³ = 9k = 1 -> k = 1/9. E(X) = ∫₀³ (1/9)x³ dx = (1/9)[81/4] = 9/4 = 2.25.',
    },
    markschemeChecklist: [
      'Remember linear scaling rules: E(aX + b) = aE(X) + b and Var(aX + b) = a² Var(X) (the constant b drops out and a squares).',
      'Organize Bayes’ theorem questions on a labeled two-stage probability tree so every branch in the total-probability denominator Σ P(Bj)P(A | Bj) is accounted for.',
      'Always solve ∫ f(x) dx = 1 over the stated domain first to determine any unknown normalization constant k before computing mean or median.',
    ],
    quickCheck: {
      question: 'If Var(X) = 4, what is Var(3X − 7)?',
      options: ['36', '12', '5'],
      correctIndex: 0,
      explanation: 'Var(3X − 7) = 3² Var(X) = 9 × 4 = 36.',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TOPIC 5: CALCULUS (5 sections · 11 SL + 8 HL = 19)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    topicId: 'math-5',
    subIndex: 0,
    title: '5.1–5.4 Limits, derivatives, tangents & curve optimization',
    summary:
      'Derivatives measure instantaneous rate of change and tangent slope, locating maxima, minima, and inflection points to optimize real problems.',
    concepts: [
      {
        heading: 'SL 5.1 Limits, convergence & derivative as gradient function',
        detail:
          'The derivative f′(x) = lim(h→0) [f(x+h) − f(x)]/h captures exact instantaneous slope and rate of change at any smooth point on a curve.',
      },
      {
        heading: 'SL 5.2 Increasing/decreasing functions & power rule differentiation',
        detail:
          'Differentiate polynomials term-by-term via d/dx(x^n) = nx^(n−1). A curve rises where f′(x) > 0 and falls where f′(x) < 0.',
      },
      {
        heading: 'SL 5.3 Tangents, normals & stationary points',
        detail:
          'At x = a, tangent slope is mT = f′(a) and perpendicular normal slope is mN = −1/f′(a). Stationary points occur wherever f′(x) = 0.',
      },
      {
        heading: 'SL 5.4 Second derivative, concavity, inflection & optimization',
        detail:
          'f″(x) > 0 indicates concave up (local minimum at f′ = 0); f″(x) < 0 indicates concave down (local maximum). Points of inflection require f″(x) = 0 AND a sign change in f″(x).',
      },
    ],
    workedExample: {
      scenario: 'Find and classify the stationary points of f(x) = x³ − 3x + 2.',
      analysis: 'f′(x) = 3x² − 3 = 0 -> x = ±1. f″(x) = 6x: at x = −1, f″ = −6 < 0 (local max (−1, 4)); at x = 1, f″ = +6 > 0 (local min (1, 0)).',
    },
    markschemeChecklist: [
      'Always JUSTIFY max/min nature using a first-derivative sign chart or second-derivative test!',
      'Verify a SIGN CHANGE in f″(x) before declaring an inflection point (e.g., y = x⁴ has f″(0) = 0 but NO inflection).',
    ],
    quickCheck: {
      question: 'At x = 2, a curve has f′(2) = 0 and f″(2) = −5. What feature lies at x = 2?',
      options: ['A local maximum', 'A local minimum', 'A vertical asymptote'],
      correctIndex: 0,
      explanation: 'Zero slope combined with downward concavity (f″ < 0) confirms a local maximum.',
    },
  },
  {
    topicId: 'math-5',
    subIndex: 1,
    title: '5.5–5.8 Chain/product/quotient rules, kinematics & definite integrals',
    summary:
      'Differentiation rules handle composite, multiplied, and divided functions, while integration reverses differentiation to compute displacement and area.',
    concepts: [
      {
        heading: 'SL 5.5 Indefinite integration & boundary conditions (+ C)',
        detail:
          'Reverse differentiation via ∫ x^n dx = x^(n+1)/(n+1) + C (n ≠ −1), ∫ (1/x) dx = ln|x| + C, ∫ e^x dx = e^x + C. Use a known point to solve for C.',
      },
      {
        heading: 'SL 5.6 Chain, product & quotient differentiation rules',
        detail:
          'Chain: d/dx[f(g(x))] = f′(g(x))·g′(x); Product: (uv)′ = u′v + uv′; Quotient: (u/v)′ = (u′v − uv′)/v². Apply smoothly to e^x, ln x, sin x, cos x, tan x.',
      },
      {
        heading: 'SL 5.7 Kinematics with calculus: displacement, velocity & acceleration',
        detail:
          'v = ds/dt and a = dv/dt. Displacement = ∫ v dt, whereas TOTAL DISTANCE traveled = ∫ |v(t)| dt (splitting at every t where v = 0!).',
      },
      {
        heading: 'SL 5.8 Definite integrals & signed area under curves',
        detail:
          '∫_a^b f(x) dx = F(b) − F(a). Remember areas BELOW the x-axis evaluate negative—take absolute value or flip sign when total geometric area is requested.',
      },
    ],
    workedExample: {
      scenario: 'Differentiate y = x² e^(3x).',
      analysis: 'Product + Chain rule: dy/dx = (2x)e^(3x) + x²(3e^(3x)) = x e^(3x)(2 + 3x).',
    },
    markschemeChecklist: [
      'Distinguish DISPLACEMENT (∫ v dt) from TOTAL DISTANCE (∫ |v| dt) on every kinematics question.',
      'Never drop the constant of integration + C on indefinite integrals.',
    ],
    quickCheck: {
      question: 'Differentiate y = ln(5x² + 1) using the chain rule.',
      options: ['10x / (5x² + 1)', '1 / (5x² + 1)', '10x ln(5x² + 1)'],
      correctIndex: 0,
      explanation: 'Outer derivative 1/(5x² + 1) times inner derivative 10x yields 10x / (5x² + 1).',
    },
  },
  {
    topicId: 'math-5',
    subIndex: 2,
    title: '5.9–5.11 Substitution, area between curves & further differentiation',
    summary:
      'Integration by substitution reverses the chain rule, while intersecting curves define exact enclosed areas.',
    concepts: [
      {
        heading: 'SL 5.9 Integration by inspection & u-substitution',
        detail:
          'Recognize ∫ f′(g(x))g′(x) dx by setting u = g(x) and du = g′(x) dx—and remember to convert definite integral limits to u-values (or substitute x back).',
      },
      {
        heading: 'SL 5.10 Area enclosed between two curves',
        detail:
          'Find intersection limits a and b first, then integrate ∫_a^b (y_upper − y_lower) dx (splitting into sub-intervals if the curves cross inside the region).',
      },
      {
        heading: 'SL 5.11 Connecting f, f′ and f″ graphs visually',
        detail:
          'Translate seamlessly between graphs: zeros of f′ match extrema of f; extrema of f′ match inflection points of f; positive f′ means f is rising.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate ∫₀¹ 2x(x² + 1)³ dx via u-substitution.',
      analysis: 'Let u = x² + 1 -> du = 2x dx; limits x = 0 → u = 1, x = 1 → u = 2. ∫₁² u³ du = [u⁴/4]₁² = (16 − 1)/4 = 15/4.',
    },
    markschemeChecklist: [
      'When changing variables to u in a definite integral, always convert both upper and lower limits to u (or clearly substitute back in terms of x before evaluating).',
      'For area between two curves, solve f(x) = g(x) to locate every intersection point and integrate (y_upper − y_lower) over each sub-interval separately.',
      'Relate f, f′, and f″ graphs explicitly: sign changes of f′ locate local extrema of f, and extrema of f′ locate inflection points of f.',
    ],
    quickCheck: {
      question: 'On a graph of f′(x), what does an x-intercept where f′(x) crosses from negative to positive indicate about the original function f(x)?',
      options: ['A local minimum of f(x)', 'A local maximum of f(x)', 'A point of inflection of f(x)'],
      correctIndex: 0,
      explanation: 'Slope switching from downward (−) through zero to upward (+) defines a local trough (minimum).',
    },
  },
  {
    topicId: 'math-5',
    subIndex: 3,
    title: '5.12–5.15 L’Hôpital, implicit differentiation, related rates & parts (HL)',
    summary:
      'First principles, L’Hôpital’s rule, implicit and related-rates differentiation, and integration by parts/partial fractions equip HL calculus.',
    concepts: [
      {
        heading: 'HL 5.12 First principles, continuity & L’Hôpital’s Rule',
        hlOnly: true,
        detail:
          'Differentiate polynomials, sin x, and e^x from first principles. For indeterminate limits 0/0 or ∞/∞ ONLY, L’Hôpital’s rule states lim f(x)/g(x) = lim f′(x)/g′(x).',
      },
      {
        heading: 'HL 5.13 Implicit differentiation & inverse trig derivatives',
        hlOnly: true,
        detail:
          'Differentiate curves like x² + xy + y³ = 7 term-by-term applying chain rule dy/dx to every y-term; master derivatives of arcsin x, arccos x, arctan x, sec x, csc x, cot x.',
      },
      {
        heading: 'HL 5.14 Related rates of change',
        hlOnly: true,
        detail:
          'Link geometric quantities (e.g., V = (4/3)πr³ or cone similarity) and differentiate implicitly with respect to time t using dV/dt = (dV/dr)(dr/dt) BEFORE substituting numerical snapshots.',
      },
      {
        heading: 'HL 5.15 Integration by parts & partial fraction integrals',
        hlOnly: true,
        detail:
          '∫ u dv = uv − ∫ v du choosing u via LIATE (Logs, Inverse trig, Algebraic, Trig, Exponential)—including cyclic repeat-parts for ∫ e^x sin x dx—plus partial fractions and trig substitutions.',
      },
    ],
    workedExample: {
      scenario: 'Evaluate ∫ x e^x dx using integration by parts.',
      analysis: 'Choose u = x (du = dx) and dv = e^x dx (v = e^x): x e^x − ∫ e^x dx = x e^x − e^x + C.',
    },
    markschemeChecklist: [
      'ALWAYS verify 0/0 or ∞/∞ explicitly before applying L’Hôpital’s Rule.',
      'In related rates, substitute the specific instant value (e.g., r = 5) ONLY AFTER differentiating!',
    ],
    quickCheck: {
      question: 'Using L’Hôpital’s Rule, what is lim(x→0) [sin(3x) / x]?',
      options: ['3', '0', '1/3'],
      correctIndex: 0,
      explanation: 'Indeterminate 0/0 -> differentiate top and bottom: lim(x→0) [3 cos(3x) / 1] = 3.',
    },
  },
  {
    topicId: 'math-5',
    subIndex: 4,
    title: '5.16–5.19 Volumes of revolution, differential equations & Maclaurin series (HL)',
    summary:
      'Rotating curves sweeps 3D volumes, first-order differential equations model dynamic systems, and Maclaurin series approximate transcendental functions with polynomials.',
    concepts: [
      {
        heading: 'HL 5.16 Volumes of revolution about the x- and y-axes',
        hlOnly: true,
        detail:
          'Rotating y = f(x) around the x-axis sweeps V = π ∫_a^b y² dx; rotating around the y-axis sweeps V = π ∫_c^d x² dy (use outer² − inner² for hollow washers).',
      },
      {
        heading: 'HL 5.17 Separable & homogeneous first-order differential equations',
        hlOnly: true,
        detail:
          'Separate variables g(y) dy = f(x) dx and integrate both sides (solving for C from initial condition). For homogeneous dy/dx = F(y/x), substitute y = vx so dy/dx = v + x(dv/dx).',
      },
      {
        heading: 'HL 5.18 Integrating factor & Euler’s numerical method',
        hlOnly: true,
        detail:
          'Linear ODEs dy/dx + P(x)y = Q(x) multiply through by integrating factor I(x) = e^(∫ P(x) dx) to collapse the LHS into d/dx[I(x)y]. Euler’s method steps numerically via yn+1 = yn + h·f(xn, yn).',
      },
      {
        heading: 'HL 5.19 Maclaurin series expansions & differential approximations',
        hlOnly: true,
        detail:
          'Expand smooth functions about x = 0 via f(x) = f(0) + f′(0)x + f″(0)x²/2! + ... Build standard expansions for e^x, sin x, cos x, ln(1+x), and arctan x by substitution, differentiation, or integration.',
      },
    ],
    workedExample: {
      scenario: 'Find the integrating factor for dy/dx + (2/x)y = x³ (x > 0).',
      analysis: 'I(x) = e^(∫ 2/x dx) = e^(2 ln x) = x². Multiplying through gives d/dx(x²y) = x⁵ -> x²y = x⁶/6 + C.',
    },
    markschemeChecklist: [
      'Don’t forget π AND squaring y² (or x²) in volume of revolution formulas!',
      'Divide by the leading coefficient of dy/dx FIRST so P(x) is accurate before computing the integrating factor.',
    ],
    quickCheck: {
      question: 'What are the first three non-zero terms of the Maclaurin series for cos(x)?',
      options: ['1 − x²/2! + x⁴/4!', 'x − x³/3! + x⁵/5!', '1 + x + x²/2!'],
      correctIndex: 0,
      explanation: 'Because cos(x) is an even function with cos(0) = 1, its Maclaurin series contains alternating even powers.',
    },
  },
];

export const LESSONS_MATH_AA = buildSubtopicLessonMap(MATH_AA_SPECS);
