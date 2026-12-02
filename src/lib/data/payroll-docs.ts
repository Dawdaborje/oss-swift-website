export interface DocSection {
	id: string;
	title: string;
}

export const PAYROLL_DOC_SECTIONS: DocSection[] = [
	{ id: 'overview', title: 'Overview & Scope' },
	{ id: 'quickstart', title: 'Quickstart & CLI' },
	{ id: 'calculation-model', title: 'Calculation Model' },
	{ id: 'data-format', title: 'Data Format & Schemas' },
	{ id: 'expressions', title: 'Expression Language' },
	{ id: 'rule-packs', title: 'Rule Packs' },
	{ id: 'bindings', title: 'Python & JS/TS Bindings' },
	{ id: 'crates', title: 'Crates & Verification' }
];

export const STRUCTURE_FIELDS = [
	{ field: '$schema', meaning: 'Optional JSON Schema reference for editors; ignored by the engine.' },
	{ field: 'id, version, currency', meaning: 'Identify the structure; version and currency are copied onto each payslip.' },
	{
		field: 'rounding',
		meaning: 'Defaults to { "digits": 2, "mode": "half_up" }. digits: 0–8. Modes: half_up, half_even, down, up.'
	},
	{
		field: 'precision',
		meaning: 'round (default) rounds results exceeding 28 digits far below a cent; exact makes such a result an error.'
	},
	{
		field: 'negative_net',
		meaning: 'error (default) rejects negative net pay; zero holds net at 0 by priority and reports shortfall; allow permits negative net.'
	},
	{
		field: 'inputs',
		meaning: 'Declared inputs with optional default and type (any, number, text, bool).'
	},
	{
		field: 'constants',
		meaning: 'Named JSON values such as tax bracket tables and rates that formulas read by name.'
	},
	{
		field: 'components',
		meaning: 'Payslip lines (at least one required). Evaluated in dependency order, displayed in written order.'
	}
];

export const COMPONENT_FIELDS = [
	{ field: 'id, label', meaning: 'id is the identifier formulas reference; label is shown on the payslip.' },
	{ field: 'kind', meaning: 'earning, deduction, employer, or info.' },
	{
		field: 'formula | amount | input',
		meaning: 'Exactly one must be set: a CEL-style expression, a fixed decimal/number, or a declared input name.'
	},
	{ field: 'when', meaning: 'Optional boolean condition. If false, the line amount is zero and applied is false.' },
	{ field: 'tags', meaning: 'Extra group names for total("tag"). The component kind is always an implicit tag.' },
	{ field: 'round', meaning: 'Overrides the structure rounding for this line using { "digits", "mode" }.' },
	{ field: 'allow_negative', meaning: 'Permits negative values for earning, deduction, or employer lines (default: false).' },
	{
		field: 'priority',
		meaning: 'Whole number >= 0 for deductions under negative_net: "zero". Lower numbers are deducted first.'
	}
];

export const BUILTIN_FUNCTIONS = [
	{ sig: 'min(a, b, ...) / max(a, b, ...)', desc: 'Least or greatest number; also accepts a single list.' },
	{ sig: 'abs(x), floor(x), ceil(x), trunc(x)', desc: 'Absolute value and integer rounding operations.' },
	{ sig: 'round(x[, digits])', desc: 'Round half away from zero; digits is 0–10 (default 0).' },
	{ sig: 'round_even(x[, digits])', desc: 'Round ties to even; digits is 0–10 (default 0).' },
	{ sig: 'clamp(x, low, high)', desc: 'Clamp x to inclusive bounds; errors if low > high.' },
	{ sig: 'between(x, low, high)', desc: 'Returns true if x is within inclusive [low, high].' },
	{ sig: 'pct(x, p)', desc: 'Returns p percent of x (e.g. pct(1000, 5) == 50).' },
	{ sig: 'prorate(amount, part, whole)', desc: 'Returns amount * part / whole; whole > 0 and 0 <= part <= whole.' },
	{ sig: 'bracket(x, table)', desc: 'Progressive tax bands [[upper, rate], ...]; only last upper may be null.' },
	{ sig: 'rate_at(x, table)', desc: 'Returns the rate for the band containing x.' },
	{ sig: 'sum(list)', desc: 'Sum a list of numbers (or multiple number arguments).' },
	{ sig: 'size(x)', desc: 'Count list/map entries, or Unicode characters in a string.' },
	{ sig: 'coalesce(a, b, ...)', desc: 'Returns the first non-null value, or null.' },
	{ sig: 'dec(text) / string(x)', desc: 'Parse numeric text as decimal / convert a value to text.' },
	{ sig: 'total("tag")', desc: 'Engine-provided: sums rounded amounts of applied lines with that tag.' }
];

export const CRATES = [
	{
		name: 'swift_payroll_expr',
		role: 'Expression language',
		detail: 'Exact-decimal CEL-style parser, validator, and evaluator with zero floating-point math.'
	},
	{
		name: 'swift_payroll_core',
		role: 'Payroll kernel',
		detail: 'Structure compilation, dependency sorting, golden payslip tests, and rule-pack verification.'
	},
	{
		name: 'swift_payroll_engine',
		role: 'CLI & benchmarks',
		detail: 'Batch and streaming NDJSON CLI, check-rules command, plus stress and Wasm benchmarks.'
	}
];

export const DEMO_RUN_SNIPPET = `{
  "structure": {
    "id": "demo", "version": "1", "currency": "GMD",
    "inputs": [
      { "name": "base_salary" },
      { "name": "transport", "default": 0 },
      { "name": "periods_per_year", "default": 12 },
      { "name": "loan_amount", "default": 0 }
    ],
    "constants": {
      "paye_table": [[288000, 0], [576000, 0.10], [null, 0.20]]
    },
    "components": [
      { "id": "base", "label": "Base salary", "kind": "earning", "input": "base_salary", "tags": ["pensionable"] },
      { "id": "transport_allowance", "label": "Transport", "kind": "earning", "input": "transport" },
      { "id": "housing", "label": "Housing (20% of base)", "kind": "earning", "formula": "pct(base, 20)" },
      { "id": "gross", "label": "Gross", "kind": "info", "formula": "total(\\"earning\\")" },
      { "id": "social", "label": "Social security (5%)", "kind": "deduction", "tags": ["pre_tax"], "formula": "pct(total(\\"pensionable\\"), 5)" },
      { "id": "taxable", "label": "Taxable pay", "kind": "info", "formula": "gross - total(\\"pre_tax\\")" },
      { "id": "paye", "label": "Income tax", "kind": "deduction", "formula": "bracket(taxable * periods_per_year, paye_table) / periods_per_year" },
      { "id": "loan", "label": "Loan repayment", "kind": "deduction", "input": "loan_amount", "when": "loan_amount > 0" },
      { "id": "employer_social", "label": "Employer social (10%)", "kind": "employer", "formula": "pct(total(\\"pensionable\\"), 10)" }
    ]
  },
  "employees": [
    { "employee_id": "E-001", "variables": { "base_salary": 50000, "transport": 2000 } },
    { "employee_id": "E-002", "variables": { "base_salary": 120000.50, "loan_amount": 1500 } },
    { "employee_id": "E-003", "variables": {} }
  ]
}`;
