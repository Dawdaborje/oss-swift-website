export interface SoftwareItem {
	slug: string;
	name: string;
	shortName: string;
	tagline: string;
	description: string;
	version: string;
	status: 'Active' | 'Beta' | 'Planned';
	license: string;
	language: string;
	bindings: string[];
	repoUrl: string;
	companionRepo?: {
		label: string;
		url: string;
	};
	docsPath: string;
	quickCommand: string;
	highlights: {
		title: string;
		detail: string;
	}[];
}

export const SOFTWARE_SUITE: SoftwareItem[] = [
	{
		slug: 'swift-payroll-engine',
		name: 'Swift Payroll Engine',
		shortName: 'Payroll Engine',
		tagline: 'Exact-decimal payroll calculation engine in Rust with a CEL-style formula language.',
		description:
			'A deterministic payroll kernel. Pass a salary structure (earnings, deductions, employer contributions, working figures) and employee inputs; get reproducible decimal payslips with zero binary floating-point drift.',
		version: '0.3.0',
		status: 'Active',
		license: 'MIT',
		language: 'Rust (1.85+)',
		bindings: ['CLI', 'Rust Crate', 'Python (PyO3)', 'JS / TS (Wasm)'],
		repoUrl: 'https://github.com/Dawdaborje/swift_payroll_engine',
		companionRepo: {
			label: 'swift_tax_rules',
			url: 'https://github.com/borjes-tech/swift_tax_rules'
		},
		docsPath: '/docs/swift-payroll-engine',
		quickCommand: 'cargo run -- --input example_data/demo_run.json --explain',
		highlights: [
			{
				title: 'Exact Decimals',
				detail: 'Every amount is a decimal number; nothing goes through binary floating point (0.1 + 0.2 == 0.3).'
			},
			{
				title: 'Dependency-Ordered Components',
				detail: 'Formulas reference other components and total("tag"); cycles and unknown names fail before payroll runs.'
			},
			{
				title: 'Strict Inputs & Schemas',
				detail: 'Missing or unknown inputs and misspelled JSON keys are caught as errors rather than silently zeroed.'
			},
			{
				title: 'Explainable & Auditable',
				detail: 'Use --explain to trace each line’s formula source and every variable or tag it read.'
			}
		]
	},
	{
		slug: 'swift-tax-rules',
		name: 'Swift Tax Rules',
		shortName: 'Tax Rules',
		tagline: 'Open tax rule packs for payroll calculations.',
		description:
			'A companion project for maintaining tax rules used alongside Swift Payroll Engine. Tax rule changes live in a dedicated, reviewable open-source repository.',
		version: 'In development',
		status: 'Active',
		license: 'See repository',
		language: 'Tax rule packs',
		bindings: ['Payroll companion', 'Open source'],
		repoUrl: 'https://github.com/borjes-tech/swift_tax_rules',
		docsPath: 'https://github.com/borjes-tech/swift_tax_rules',
		quickCommand: 'github.com/borjes-tech/swift_tax_rules',
		highlights: [
			{ title: 'Payroll companion', detail: 'Designed to work alongside the Swift Payroll Engine project.' },
			{ title: 'Reviewable rules', detail: 'Tax rule updates are maintained in a dedicated public repository.' }
		]
	}
];

export const SUITE_PRINCIPLES = [
	{
		title: 'Deterministic & Exact',
		description:
			'Business numbers should never suffer from IEEE-754 rounding surprises. Calculations are reproducible bit-for-bit years later.'
	},
	{
		title: 'Fail-Fast Validation',
		description:
			'Typos, missing required fields, type mismatches, and dependency cycles are rejected at compile time before any batch runs.'
	},
	{
		title: 'Embed Anywhere',
		description:
			'Core engines are written in Rust and exposed via CLI, native Rust crates, Python wheels, and WebAssembly for Node.js.'
	}
];
