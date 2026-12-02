export type ComponentKind = 'earning' | 'deduction' | 'employer' | 'info';

export interface PayslipLine {
	id: string;
	label: string;
	kind: ComponentKind;
	amount: string;
	applied: boolean;
	tags: string[];
	shortfall?: string;
	explain?: {
		source: string;
		reads: string[];
	};
}

export interface Payslip {
	employee_id: string;
	structure: string;
	structure_version: string;
	currency: string;
	lines: PayslipLine[];
	gross: string;
	deductions: string;
	net: string;
	employer_cost: string;
	shortfall: string;
}

export type RunResult =
	| { ok: true; payslip: Payslip; warnings: string[] }
	| { ok: false; error: string };

let initPromise: Promise<typeof import('../wasm/swift_payroll/swift_payroll_engine.js')> | null =
	null;

async function getWasmModule() {
	if (typeof window === 'undefined') {
		throw new Error('Swift Payroll Engine Wasm only runs in the browser.');
	}
	if (!initPromise) {
		initPromise = (async () => {
			const mod = await import('../wasm/swift_payroll/swift_payroll_engine.js');
			await mod.default();
			return mod;
		})();
	}
	return initPromise;
}

export async function runPayrollDemo(
	structure: unknown,
	employee: unknown,
	explain = true
): Promise<RunResult> {
	try {
		const { Payroll } = await getWasmModule();
		const payroll = new Payroll(structure);
		try {
			const warnings = payroll.warnings;
			const payslip = payroll.run(employee, explain) as Payslip;
			return { ok: true, payslip, warnings };
		} finally {
			payroll.free();
		}
	} catch (err) {
		return {
			ok: false,
			error: err instanceof Error ? err.message : String(err)
		};
	}
}
