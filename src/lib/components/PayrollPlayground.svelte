<script lang="ts">
	import { onMount } from 'svelte';
	import { runPayrollDemo, type ComponentKind, type RunResult } from '../payroll/engine';

	interface BuildingBlock {
		uid: string;
		enabled: boolean;
		editing?: boolean;
		id: string;
		label: string;
		summary: string;
		kind: ComponentKind;
		mode: 'formula' | 'input' | 'amount';
		value: string;
		when: string;
		tags: string;
		priority?: string;
	}

	const INITIAL_BLOCKS: BuildingBlock[] = [
		{
			uid: 'b-base',
			enabled: true,
			id: 'base',
			label: 'Base salary',
			summary: 'Reads base_salary input (tagged pensionable)',
			kind: 'earning',
			mode: 'input',
			value: 'base_salary',
			when: '',
			tags: 'pensionable'
		},
		{
			uid: 'b-transport',
			enabled: true,
			id: 'transport_allowance',
			label: 'Transport allowance',
			summary: 'Reads transport input',
			kind: 'earning',
			mode: 'input',
			value: 'transport',
			when: '',
			tags: ''
		},
		{
			uid: 'b-housing',
			enabled: true,
			id: 'housing',
			label: 'Housing allowance',
			summary: '20% of base salary',
			kind: 'earning',
			mode: 'formula',
			value: 'pct(base, 20)',
			when: '',
			tags: ''
		},
		{
			uid: 'b-gross',
			enabled: true,
			id: 'gross',
			label: 'Gross pay',
			summary: 'Sum of all earnings',
			kind: 'info',
			mode: 'formula',
			value: 'total("earning")',
			when: '',
			tags: ''
		},
		{
			uid: 'b-social',
			enabled: true,
			id: 'social',
			label: 'Social security (5%)',
			summary: '5% of pensionable pay (pre-tax)',
			kind: 'deduction',
			mode: 'formula',
			value: 'pct(total("pensionable"), 5)',
			when: '',
			tags: 'pre_tax',
			priority: '1'
		},
		{
			uid: 'b-taxable',
			enabled: true,
			id: 'taxable',
			label: 'Taxable pay',
			summary: 'Gross minus pre-tax deductions',
			kind: 'info',
			mode: 'formula',
			value: 'gross - total("pre_tax")',
			when: '',
			tags: ''
		},
		{
			uid: 'b-paye',
			enabled: true,
			id: 'paye',
			label: 'Income tax (PAYE)',
			summary: 'Progressive tax brackets on annualized taxable pay',
			kind: 'deduction',
			mode: 'formula',
			value: 'bracket(taxable * periods_per_year, paye_table) / periods_per_year',
			when: '',
			tags: '',
			priority: '0'
		},
		{
			uid: 'b-loan',
			enabled: true,
			id: 'loan',
			label: 'Loan repayment',
			summary: 'Deducted only when loan_amount > 0',
			kind: 'deduction',
			mode: 'input',
			value: 'loan_amount',
			when: 'loan_amount > 0',
			tags: '',
			priority: '2'
		},
		{
			uid: 'b-emp-social',
			enabled: true,
			id: 'employer_social',
			label: 'Employer social (10%)',
			summary: '10% employer contribution on pensionable pay',
			kind: 'employer',
			mode: 'formula',
			value: 'pct(total("pensionable"), 10)',
			when: '',
			tags: ''
		}
	];

	const PRESET_BLOCKS: Omit<BuildingBlock, 'uid' | 'enabled'>[] = [
		{
			id: 'meal_allowance',
			label: 'Meal allowance',
			summary: 'Fixed 1,500 earning',
			kind: 'earning',
			mode: 'amount',
			value: '1500',
			when: '',
			tags: ''
		},
		{
			id: 'performance_bonus',
			label: 'Performance bonus',
			summary: '10% of base salary',
			kind: 'earning',
			mode: 'formula',
			value: 'pct(base, 10)',
			when: 'base > 0',
			tags: ''
		},
		{
			id: 'union_dues',
			label: 'Union dues',
			summary: 'Fixed 500 deduction',
			kind: 'deduction',
			mode: 'amount',
			value: '500',
			when: '',
			tags: '',
			priority: '3'
		}
	];

	interface Scenario {
		id: string;
		name: string;
		hint: string;
		baseSalary: string;
		transport: string;
		loanAmount: string;
		negativeNet: 'error' | 'zero' | 'allow';
	}

	const SCENARIOS: Scenario[] = [
		{
			id: 'standard',
			name: 'Standard Monthly Pay',
			hint: 'Normal salary with housing, PAYE tax, and loan.',
			baseSalary: '50000',
			transport: '2000',
			loanAmount: '1500',
			negativeNet: 'zero'
		},
		{
			id: 'shortfall',
			name: 'Protected Net (Shortfall)',
			hint: 'Loan exceeds pay — net is held at 0 and shortfall is tracked.',
			baseSalary: '8000',
			transport: '0',
			loanAmount: '12000',
			negativeNet: 'zero'
		},
		{
			id: 'strict',
			name: 'Strict Error Policy',
			hint: 'Same low pay, but negative_net: "error" rejects the payslip.',
			baseSalary: '8000',
			transport: '0',
			loanAmount: '12000',
			negativeNet: 'error'
		}
	];

	let blocks = $state<BuildingBlock[]>(structuredClone(INITIAL_BLOCKS));
	let activeScenario = $state('standard');
	let currency = $state('GMD');
	let negativeNet = $state<'error' | 'zero' | 'allow'>('zero');
	let explain = $state(false);
	let showJson = $state(false);

	// Employee inputs
	let employeeId = $state('E-001');
	let baseSalary = $state('50000');
	let transport = $state('2000');
	let loanAmount = $state('1500');
	let periodsPerYear = $state('12');

	let result = $state<RunResult | null>(null);
	let running = $state(false);
	let mounted = $state(false);

	function buildStructure() {
		const activeBlocks = blocks.filter((b) => b.enabled);
		const components = activeBlocks.map((b) => {
			const comp: Record<string, unknown> = {
				id: b.id.trim(),
				label: b.label.trim() || b.id.trim(),
				kind: b.kind
			};
			if (b.mode === 'formula') comp.formula = b.value;
			else if (b.mode === 'input') comp.input = b.value.trim();
			else {
				const num = Number(b.value);
				comp.amount = Number.isFinite(num) && b.value.trim() !== '' ? b.value.trim() : b.value;
			}
			if (b.when.trim()) comp.when = b.when.trim();
			const tagList = b.tags
				.split(',')
				.map((t) => t.trim())
				.filter(Boolean);
			if (tagList.length > 0) comp.tags = tagList;
			if (b.kind === 'deduction' && b.priority !== undefined && b.priority.trim() !== '') {
				const p = Number.parseInt(b.priority.trim(), 10);
				if (!Number.isNaN(p) && p >= 0) comp.priority = p;
			}
			return comp;
		});

		return {
			id: 'playground',
			version: '1',
			currency,
			negative_net: negativeNet,
			inputs: [
				{ name: 'base_salary', type: 'number', default: 0 },
				{ name: 'transport', type: 'number', default: 0 },
				{ name: 'loan_amount', type: 'number', default: 0 },
				{ name: 'periods_per_year', type: 'number', default: 12 }
			],
			constants: {
				paye_table: [
					[288000, 0],
					[576000, 0.1],
					[null, 0.2]
				]
			},
			components
		};
	}

	function buildEmployee() {
		return {
			employee_id: employeeId.trim() || 'E-001',
			variables: {
				base_salary: baseSalary.trim() || '0',
				transport: transport.trim() || '0',
				loan_amount: loanAmount.trim() || '0',
				periods_per_year: periodsPerYear.trim() || '12'
			}
		};
	}

	async function calculate() {
		if (!mounted) return;
		running = true;
		const structure = buildStructure();
		const employee = buildEmployee();
		result = await runPayrollDemo(structure, employee, true);
		running = false;
	}

	function applyScenario(s: Scenario) {
		activeScenario = s.id;
		baseSalary = s.baseSalary;
		transport = s.transport;
		loanAmount = s.loanAmount;
		negativeNet = s.negativeNet;
		calculate();
	}

	function addPreset(preset: Omit<BuildingBlock, 'uid' | 'enabled'>) {
		const suffix = blocks.some((b) => b.id === preset.id) ? `_${blocks.length + 1}` : '';
		blocks = [
			...blocks,
			{
				...preset,
				uid: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
				id: `${preset.id}${suffix}`,
				enabled: true,
				editing: false
			}
		];
		calculate();
	}

	function addCustomBlock() {
		const idx = blocks.length + 1;
		blocks = [
			...blocks,
			{
				uid: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
				enabled: true,
				editing: true,
				id: `custom_${idx}`,
				label: `Custom line ${idx}`,
				summary: 'Custom fixed amount',
				kind: 'earning',
				mode: 'amount',
				value: '1000',
				when: '',
				tags: ''
			}
		];
		calculate();
	}

	function removeBlock(uid: string) {
		blocks = blocks.filter((b) => b.uid !== uid);
		calculate();
	}

	function toggleEdit(uid: string) {
		blocks = blocks.map((b) => (b.uid === uid ? { ...b, editing: !b.editing } : b));
	}

	function resetDefaults() {
		blocks = structuredClone(INITIAL_BLOCKS);
		currency = 'GMD';
		periodsPerYear = '12';
		applyScenario(SCENARIOS[0]);
	}

	function kindBadgeClass(kind: ComponentKind) {
		switch (kind) {
			case 'earning':
				return 'bg-emerald-50 text-emerald-800 ring-emerald-200';
			case 'deduction':
				return 'bg-rose-50 text-rose-800 ring-rose-200';
			case 'employer':
				return 'bg-indigo-50 text-indigo-800 ring-indigo-200';
			case 'info':
				return 'bg-slate-100 text-slate-700 ring-slate-200';
		}
	}

	function kindLabel(kind: ComponentKind) {
		switch (kind) {
			case 'earning':
				return 'Earning';
			case 'deduction':
				return 'Deduction';
			case 'employer':
				return 'Employer';
			case 'info':
				return 'Working';
		}
	}

	onMount(() => {
		mounted = true;
		calculate();
	});
</script>

<!-- Scenario Quick-Start Bar -->
<div class="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
	<div class="flex flex-wrap items-center justify-between gap-2">
		<span class="text-xs font-semibold uppercase tracking-wider text-slate-500">
			Try a Scenario
		</span>
		<button
			type="button"
			onclick={resetDefaults}
			class="text-xs font-medium text-slate-500 transition hover:text-slate-900"
		>
			Reset all
		</button>
	</div>
	<div class="mt-3 grid gap-2.5 sm:grid-cols-3">
		{#each SCENARIOS as s (s.id)}
			<button
				type="button"
				onclick={() => applyScenario(s)}
				class="rounded-lg border p-3 text-left transition {activeScenario === s.id
					? 'border-teal-600 bg-teal-50/60 ring-1 ring-teal-600'
					: 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'}"
			>
				<p class="text-xs font-semibold text-slate-950">{s.name}</p>
				<p class="mt-0.5 text-[11px] leading-snug text-slate-600">{s.hint}</p>
			</button>
		{/each}
	</div>
</div>

<div class="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
	<!-- Left: Inputs & Visual Building Blocks -->
	<div class="space-y-6">
		<!-- Step 1: Employee Numbers -->
		<div class="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
			<h2 class="text-sm font-semibold text-slate-950">1. Employee Figures</h2>
			<p class="mt-0.5 text-xs text-slate-500">
				Change any figure below to see the payslip update instantly.
			</p>

			<div class="mt-4 grid gap-3 sm:grid-cols-3">
				<label class="block text-xs">
					<span class="font-medium text-slate-700">Base Salary</span>
					<input
						type="text"
						bind:value={baseSalary}
						oninput={() => {
							activeScenario = 'custom';
							calculate();
						}}
						class="mt-1 w-full rounded-md border-slate-300 font-mono text-sm shadow-2xs focus:border-teal-600 focus:ring-teal-600"
					/>
				</label>
				<label class="block text-xs">
					<span class="font-medium text-slate-700">Transport</span>
					<input
						type="text"
						bind:value={transport}
						oninput={() => {
							activeScenario = 'custom';
							calculate();
						}}
						class="mt-1 w-full rounded-md border-slate-300 font-mono text-sm shadow-2xs focus:border-teal-600 focus:ring-teal-600"
					/>
				</label>
				<label class="block text-xs">
					<span class="font-medium text-slate-700">Loan Repayment</span>
					<input
						type="text"
						bind:value={loanAmount}
						oninput={() => {
							activeScenario = 'custom';
							calculate();
						}}
						class="mt-1 w-full rounded-md border-slate-300 font-mono text-sm shadow-2xs focus:border-teal-600 focus:ring-teal-600"
					/>
				</label>
			</div>

			<div class="mt-3 grid gap-3 sm:grid-cols-3">
				<label class="block text-xs">
					<span class="font-medium text-slate-700">Currency</span>
					<select
						bind:value={currency}
						onchange={calculate}
						class="mt-1 w-full rounded-md border-slate-300 text-xs shadow-2xs focus:border-teal-600 focus:ring-teal-600"
					>
						<option value="GMD">GMD</option>
						<option value="USD">USD</option>
						<option value="EUR">EUR</option>
						<option value="GBP">GBP</option>
					</select>
				</label>
				<label class="block text-xs">
					<span class="font-medium text-slate-700">If Deductions &gt; Gross</span>
					<select
						bind:value={negativeNet}
						onchange={() => {
							activeScenario = 'custom';
							calculate();
						}}
						class="mt-1 w-full rounded-md border-slate-300 text-xs shadow-2xs focus:border-teal-600 focus:ring-teal-600"
					>
						<option value="zero">Hold net at 0 (track shortfall)</option>
						<option value="error">Reject as error</option>
						<option value="allow">Allow negative net</option>
					</select>
				</label>
				<label class="block text-xs">
					<span class="font-medium text-slate-700">Periods / Year</span>
					<input
						type="text"
						bind:value={periodsPerYear}
						oninput={calculate}
						class="mt-1 w-full rounded-md border-slate-300 font-mono text-xs shadow-2xs focus:border-teal-600 focus:ring-teal-600"
					/>
				</label>
			</div>
		</div>

		<!-- Step 2: Building Blocks -->
		<div class="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
			<div class="flex flex-wrap items-center justify-between gap-2">
				<div>
					<h2 class="text-sm font-semibold text-slate-950">2. Salary Building Blocks</h2>
					<p class="mt-0.5 text-xs text-slate-500">
						Toggle blocks on/off or click <strong>Edit</strong> to customize formulas.
					</p>
				</div>
			</div>

			<div class="mt-4 space-y-2">
				{#each blocks as block (block.uid)}
					<div
						class="rounded-lg border transition {block.enabled
							? 'border-slate-200 bg-white'
							: 'border-slate-100 bg-slate-50/50 opacity-60'}"
					>
						<!-- Compact Summary Row -->
						<div class="flex items-center justify-between gap-3 px-3.5 py-2.5">
							<div class="flex min-w-0 items-center gap-3">
								<input
									type="checkbox"
									bind:checked={block.enabled}
									onchange={calculate}
									aria-label={`Enable ${block.label}`}
									class="h-4 w-4 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
								/>
								<div class="min-w-0">
									<div class="flex flex-wrap items-center gap-2">
										<span class="text-sm font-medium text-slate-900">{block.label}</span>
										<span
											class="rounded px-1.5 py-0.5 text-[10px] font-semibold ring-1 {kindBadgeClass(
												block.kind
											)}"
										>
											{kindLabel(block.kind)}
										</span>
									</div>
									<p class="truncate text-xs text-slate-500">
										{block.summary || `${block.mode}: ${block.value}`}
									</p>
								</div>
							</div>

							<div class="flex shrink-0 items-center gap-2">
								<button
									type="button"
									onclick={() => toggleEdit(block.uid)}
									class="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 transition hover:bg-slate-100"
								>
									{block.editing ? 'Done' : 'Edit'}
								</button>
							</div>
						</div>

						<!-- Expandable Editor -->
						{#if block.editing}
							<div class="space-y-2.5 border-t border-slate-100 bg-slate-50/70 px-3.5 py-3">
								<div class="grid gap-2 sm:grid-cols-3">
									<label class="block text-[11px]">
										<span class="font-medium text-slate-600">Label</span>
										<input
											type="text"
											bind:value={block.label}
											oninput={calculate}
											class="mt-0.5 w-full rounded border-slate-300 bg-white px-2 py-1 text-xs"
										/>
									</label>
									<label class="block text-[11px]">
										<span class="font-medium text-slate-600">ID (used in formulas)</span>
										<input
											type="text"
											bind:value={block.id}
											oninput={calculate}
											class="mt-0.5 w-full rounded border-slate-300 bg-white px-2 py-1 font-mono text-xs"
										/>
									</label>
									<label class="block text-[11px]">
										<span class="font-medium text-slate-600">Kind</span>
										<select
											bind:value={block.kind}
											onchange={calculate}
											class="mt-0.5 w-full rounded border-slate-300 bg-white px-2 py-1 text-xs"
										>
											<option value="earning">earning</option>
											<option value="deduction">deduction</option>
											<option value="employer">employer</option>
											<option value="info">info</option>
										</select>
									</label>
								</div>

								<div class="grid gap-2 sm:grid-cols-[110px_1fr]">
									<label class="block text-[11px]">
										<span class="font-medium text-slate-600">Source</span>
										<select
											bind:value={block.mode}
											onchange={calculate}
											class="mt-0.5 w-full rounded border-slate-300 bg-white px-2 py-1 text-xs"
										>
											<option value="formula">formula</option>
											<option value="input">input</option>
											<option value="amount">amount</option>
										</select>
									</label>
									<label class="block text-[11px]">
										<span class="font-medium text-slate-600">Expression / Value</span>
										<input
											type="text"
											bind:value={block.value}
											oninput={calculate}
											class="mt-0.5 w-full rounded border-slate-300 bg-white px-2 py-1 font-mono text-xs"
										/>
									</label>
								</div>

								<div class="grid gap-2 sm:grid-cols-2">
									<label class="block text-[11px]">
										<span class="font-medium text-slate-600">Condition (when)</span>
										<input
											type="text"
											bind:value={block.when}
											oninput={calculate}
											placeholder="optional, e.g. base > 0"
											class="mt-0.5 w-full rounded border-slate-300 bg-white px-2 py-1 font-mono text-xs"
										/>
									</label>
									<label class="block text-[11px]">
										<span class="font-medium text-slate-600">Tags (comma-separated)</span>
										<input
											type="text"
											bind:value={block.tags}
											oninput={calculate}
											placeholder="optional, e.g. pensionable"
											class="mt-0.5 w-full rounded border-slate-300 bg-white px-2 py-1 font-mono text-xs"
										/>
									</label>
								</div>

								<div class="flex justify-end">
									<button
										type="button"
										onclick={() => removeBlock(block.uid)}
										class="text-[11px] font-medium text-rose-600 hover:text-rose-800"
									>
										Remove block
									</button>
								</div>
							</div>
						{/if}
					</div>
				{/each}
			</div>

			<!-- Add More Blocks -->
			<div class="mt-4 border-t border-slate-100 pt-4">
				<p class="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
					Add a Building Block
				</p>
				<div class="mt-2 flex flex-wrap gap-1.5">
					{#each PRESET_BLOCKS as preset (preset.id)}
						<button
							type="button"
							onclick={() => addPreset(preset)}
							class="rounded-md border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800 transition hover:bg-teal-100"
						>
							+ {preset.label}
						</button>
					{/each}
					<button
						type="button"
						onclick={addCustomBlock}
						class="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-200"
					>
						+ Custom Block
					</button>
				</div>
			</div>
		</div>
	</div>

	<!-- Right: Live Pay Stub -->
	<div>
		<div class="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:sticky lg:top-20">
			<div class="flex items-center justify-between border-b border-slate-100 pb-3">
				<div>
					<h2 class="text-sm font-semibold text-slate-950">3. Live Pay Stub</h2>
					<p class="text-[11px] text-slate-500">Computed in-browser via WebAssembly</p>
				</div>
				<label class="flex cursor-pointer items-center gap-1.5 text-xs text-slate-600">
					<input
						type="checkbox"
						bind:checked={explain}
						class="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
					/>
					<span>Show formulas</span>
				</label>
			</div>

			{#if running && !result}
				<p class="py-10 text-center text-xs text-slate-500">Loading WebAssembly engine...</p>
			{:else if result && !result.ok}
				<div class="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900">
					<p class="font-semibold">Engine Rejected This Run</p>
					<p class="mt-1 font-mono leading-relaxed">{result.error}</p>
				</div>
			{:else if result && result.ok}
				{#if result.warnings.length > 0}
					<div class="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
						{#each result.warnings as w (w)}
							<p>{w}</p>
						{/each}
					</div>
				{/if}

				<!-- Hero Net Pay Card -->
				<div class="mt-4 rounded-xl bg-slate-950 p-4 text-white">
					<p class="text-[11px] font-medium uppercase tracking-wider text-slate-400">Net Take-Home Pay</p>
					<p class="mt-1 font-mono text-2xl font-bold tracking-tight text-teal-300">
						{result.payslip.currency} {result.payslip.net}
					</p>
					<div class="mt-3 grid grid-cols-3 gap-2 border-t border-slate-800 pt-3 text-xs">
						<div>
							<p class="text-[10px] text-slate-400">Gross</p>
							<p class="font-mono font-semibold text-white">{result.payslip.gross}</p>
						</div>
						<div>
							<p class="text-[10px] text-slate-400">Deductions</p>
							<p class="font-mono font-semibold text-rose-300">-{result.payslip.deductions}</p>
						</div>
						<div>
							<p class="text-[10px] text-slate-400">Employer</p>
							<p class="font-mono font-semibold text-indigo-300">{result.payslip.employer_cost}</p>
						</div>
					</div>
				</div>

				{#if result.payslip.shortfall !== '0.00' && result.payslip.shortfall !== '0'}
					<div class="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
						<p class="font-semibold">Net held at zero</p>
						<p class="mt-0.5">
							Deductions exceeded gross pay, so <strong class="font-mono">{result.payslip.currency} {result.payslip.shortfall}</strong> could not be taken and is reported as shortfall.
						</p>
					</div>
				{/if}

				<!-- Line Breakdown -->
				<div class="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200">
					{#each result.payslip.lines as line (line.id)}
						<div class="px-3.5 py-2.5 text-xs {!line.applied ? 'opacity-50' : ''}">
							<div class="flex items-center justify-between gap-2">
								<div class="flex items-center gap-2">
									<span
										class="rounded px-1.5 py-0.5 text-[10px] font-semibold ring-1 {kindBadgeClass(
											line.kind
										)}"
									>
										{kindLabel(line.kind)}
									</span>
									<span class="font-medium text-slate-900">{line.label}</span>
								</div>
								<div class="text-right">
									<span class="font-mono font-semibold text-slate-900">
										{line.kind === 'deduction' && line.applied ? '-' : ''}{line.amount}
									</span>
									{#if line.shortfall}
										<p class="font-mono text-[10px] text-amber-700">shortfall: {line.shortfall}</p>
									{/if}
								</div>
							</div>

							{#if explain && line.explain}
								<div class="mt-1.5 rounded bg-slate-50 px-2 py-1 font-mono text-[10px] text-slate-600">
									<div>source: {line.explain.source}</div>
									{#if line.explain.reads.length > 0}
										<div>reads: {line.explain.reads.join(', ')}</div>
									{/if}
								</div>
							{/if}
						</div>
					{/each}
				</div>
			{/if}

			<div class="mt-4 border-t border-slate-100 pt-3">
				<button
					type="button"
					onclick={() => (showJson = !showJson)}
					class="text-xs font-medium text-teal-700 hover:text-teal-900"
				>
					{showJson ? 'Hide' : 'View'} generated structure JSON
				</button>
				{#if showJson}
					<pre class="mt-2 max-h-64 overflow-auto rounded-lg bg-slate-950 p-3 font-mono text-[11px] text-slate-200"><code>{JSON.stringify(buildStructure(), null, 2)}</code></pre>
				{/if}
			</div>
		</div>
	</div>
</div>
