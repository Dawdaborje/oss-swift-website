<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		BUILTIN_FUNCTIONS,
		COMPONENT_FIELDS,
		CRATES,
		DEMO_RUN_SNIPPET,
		PAYROLL_DOC_SECTIONS,
		STRUCTURE_FIELDS
	} from '../../../lib/data/payroll-docs';
	import { ArrowRight, ArrowUpRight } from '@lucide/svelte';
</script>

<svelte:head>
	<title>Swift Payroll Engine Documentation — OSS Swift</title>
	<meta
		name="description"
		content="Complete technical documentation for Swift Payroll Engine: CLI modes, calculation model, CEL-style expressions, data schemas, rule packs, and bindings."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
	<div class="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
		<!-- Sidebar Navigation -->
		<aside class="mb-8 lg:mb-0">
			<div class="lg:sticky lg:top-20">
				<p class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
					Swift Payroll Engine
				</p>
				<p class="mt-1 text-xs text-slate-500">v0.3.0 · Rust / MIT</p>

				<nav aria-label="Documentation sections" class="mt-4 flex flex-wrap gap-1.5 lg:flex-col lg:gap-0.5">
					{#each PAYROLL_DOC_SECTIONS as section (section.id)}
						<a
							href={`#${section.id}`}
							class="rounded-md px-2.5 py-1.5 text-sm text-slate-600 transition hover:bg-slate-200/60 hover:text-slate-950"
						>
							{section.title}
						</a>
					{/each}
				</nav>

				<div class="mt-6 hidden border-t border-slate-200 pt-4 text-xs text-slate-500 lg:block">
					<a
						href={resolve('/demo')}
						class="mb-2 block rounded-md bg-teal-700 px-2.5 py-1.5 text-center font-semibold text-white transition hover:bg-teal-800"
					>
						<span class="inline-flex items-center gap-1">Try Live Wasm Demo <ArrowRight size={14} aria-hidden="true" /></span>
					</a>
					<a
						href="https://github.com/Dawdaborje/swift_payroll_engine"
						target="_blank"
						rel="noopener noreferrer"
						class="block py-1 hover:text-slate-900"
					>
						<span class="inline-flex items-center gap-1">Source Repository <ArrowUpRight size={14} aria-hidden="true" /></span>
					</a>
					<a
						href="https://github.com/borjes-tech/swift_tax_rules"
						target="_blank"
						rel="noopener noreferrer"
						class="block py-1 hover:text-slate-900"
					>
						<span class="inline-flex items-center gap-1">swift_tax_rules <ArrowUpRight size={14} aria-hidden="true" /></span>
					</a>
				</div>
			</div>
		</aside>

		<!-- Main Documentation Content -->
		<div class="min-w-0 space-y-12 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
			<!-- Header -->
			<div class="border-b border-slate-200 pb-6">
				<div class="flex flex-wrap items-center gap-2">
					<span class="rounded-full bg-teal-50 px-2.5 py-0.5 font-mono text-xs font-medium text-teal-800 ring-1 ring-teal-200">
						v0.3.0
					</span>
					<span class="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
						Rust 1.85+
					</span>
					<span class="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
						MIT License
					</span>
				</div>
				<h1 class="mt-3 text-3xl font-bold tracking-tight text-slate-950">
					Swift Payroll Engine
				</h1>
				<p class="mt-2 text-base text-slate-600">
					A deterministic payroll calculation engine in Rust. A <strong>salary structure</strong> (earnings,
					deductions, employer contributions, working figures) goes in with employee inputs;
					<strong>payslips</strong> come out as reproducible decimal amounts.
				</p>
			</div>

			<!-- 1. Overview & Scope -->
			<section id="overview" class="scroll-mt-20 space-y-4">
				<h2 class="text-xl font-semibold tracking-tight text-slate-950">Overview &amp; Scope</h2>
				<p class="text-sm leading-relaxed text-slate-700">
					Swift Payroll Engine calculates <strong>one pay period for one person, with no memory of other periods</strong>.
					Every amount is computed using exact decimal arithmetic (<code>rust_decimal</code>)—nothing passes
					through binary floating point, so <code>0.1 + 0.2</code> is always <code>0.3</code> and a payslip can be
					reproduced years later.
				</p>

				<div class="rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
					<p class="font-semibold">What the engine deliberately does not do</p>
					<ul class="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-amber-900">
						<li>Know pay dates, calendars, or pay frequencies (pass period counts or days worked as inputs).</li>
						<li>Store year-to-date figures or compute cumulative tax (pass YTD figures in as inputs).</li>
						<li>Re-run past periods for retroactive pay or arrears (re-run with corrected inputs and compare).</li>
						<li>Mix multiple currencies in a single structure.</li>
						<li>Provide legal or tax advice—whoever configures a structure is responsible for compliance.</li>
					</ul>
				</div>
			</section>

			<!-- 2. Quickstart & CLI -->
			<section id="quickstart" class="scroll-mt-20 space-y-4">
				<h2 class="text-xl font-semibold tracking-tight text-slate-950">Quickstart &amp; CLI</h2>
				<p class="text-sm leading-relaxed text-slate-700">
					Run the workspace tests, execute the worked demo, or validate tax rule packs from the repository root:
				</p>
				<pre class="overflow-x-auto rounded-lg bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100"><code>cargo test --workspace
cargo run -- --input example_data/demo_run.json --explain
cargo run -- check-rules ../swift_tax_rules/countries</code></pre>

				<div class="grid gap-4 sm:grid-cols-2">
					<div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
						<h3 class="text-sm font-semibold text-slate-900">Batch Mode</h3>
						<p class="mt-1 text-xs text-slate-600">
							Reads one JSON file containing both <code>structure</code> and <code>employees</code>, and prints a JSON array in input order.
						</p>
						<pre class="mt-2 overflow-x-auto rounded bg-slate-900 p-2.5 font-mono text-[11px] text-slate-100"><code>cargo run -- --input run.json [--explain]</code></pre>
					</div>
					<div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
						<h3 class="text-sm font-semibold text-slate-900">Streaming NDJSON Mode</h3>
						<p class="mt-1 text-xs text-slate-600">
							Reads a separate structure and newline-delimited JSON employees (use <code>-</code> for stdin). Supports <code>--window N</code> (default 4096) and <code>--summary</code>.
						</p>
						<pre class="mt-2 overflow-x-auto rounded bg-slate-900 p-2.5 font-mono text-[11px] text-slate-100"><code>cargo run -- --structure s.json --employees people.ndjson</code></pre>
					</div>
				</div>

				<p class="text-xs text-slate-600">
					<strong>Exit codes:</strong> <code>0</code> if all results succeed, <code>1</code> for a fatal file/argument/structure error,
					and <code>2</code> if any individual employee or malformed record failed (the demo intentionally omits <code>E-003</code>'s required <code>base_salary</code> to demonstrate status 2).
				</p>
			</section>

			<!-- 3. Calculation Model -->
			<section id="calculation-model" class="scroll-mt-20 space-y-4">
				<h2 class="text-xl font-semibold tracking-tight text-slate-950">Calculation Model</h2>
				<p class="text-sm leading-relaxed text-slate-700">
					Components are sorted topologically by their formula dependencies and <code>total("tag")</code> references
					before any employee runs. Cycles, unknown names, and misspelled JSON keys are rejected at compile time.
					Each line is rounded by its own rule (default: 2 digits, <code>half_up</code>), then summarized:
				</p>
				<pre class="overflow-x-auto rounded-lg bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100"><code>gross      = sum of earnings
deductions = sum of deductions taken from pay
net        = gross - deductions
employer   = sum of employer contributions   (on top of pay, not in net)
shortfall  = deductions that could not be taken when negative_net is "zero"</code></pre>

				<div class="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
					<p class="font-semibold text-slate-900">Holding net pay at zero (<code>"negative_net": "zero"</code>)</p>
					<p class="mt-1">
						Every line is first calculated in full. If deductions exceed gross pay, deductions are taken in
						<code>priority</code> order (lowest number first; unprioritized items follow in written order) until pay
						runs out. Uncollected amounts are reported as <code>shortfall</code> on the line and payslip, while
						<code>gross - deductions = net</code> still holds. Structures using <code>"zero"</code> may not reference
						a deduction in any formula or condition.
					</p>
				</div>
			</section>

			<!-- 4. Data Format & Schemas -->
			<section id="data-format" class="scroll-mt-20 space-y-6">
				<div>
					<h2 class="text-xl font-semibold tracking-tight text-slate-950">Data Format &amp; Schemas</h2>
					<p class="mt-1 text-sm text-slate-600">
						JSON Schemas are provided in <code>schemas/</code> (<code>structure.schema.json</code>, <code>input.schema.json</code>,
						<code>run.schema.json</code>, <code>payslip.schema.json</code>). Every object rejects unknown fields.
					</p>
				</div>

				<div>
					<h3 class="text-sm font-semibold text-slate-900">Structure Fields</h3>
					<div class="mt-2 overflow-x-auto rounded-lg border border-slate-200">
						<table class="min-w-full divide-y divide-slate-200 text-left text-xs">
							<thead class="bg-slate-50 text-slate-700">
								<tr>
									<th class="px-3.5 py-2.5 font-semibold">Field</th>
									<th class="px-3.5 py-2.5 font-semibold">Meaning</th>
								</tr>
							</thead>
							<tbody class="divide-y divide-slate-100 bg-white text-slate-700">
								{#each STRUCTURE_FIELDS as row (row.field)}
									<tr>
										<td class="whitespace-nowrap px-3.5 py-2 font-mono text-slate-900">{row.field}</td>
										<td class="px-3.5 py-2">{row.meaning}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>

				<div>
					<h3 class="text-sm font-semibold text-slate-900">Component Fields</h3>
					<div class="mt-2 overflow-x-auto rounded-lg border border-slate-200">
						<table class="min-w-full divide-y divide-slate-200 text-left text-xs">
							<thead class="bg-slate-50 text-slate-700">
								<tr>
									<th class="px-3.5 py-2.5 font-semibold">Field</th>
									<th class="px-3.5 py-2.5 font-semibold">Meaning</th>
								</tr>
							</thead>
							<tbody class="divide-y divide-slate-100 bg-white text-slate-700">
								{#each COMPONENT_FIELDS as row (row.field)}
									<tr>
										<td class="whitespace-nowrap px-3.5 py-2 font-mono text-slate-900">{row.field}</td>
										<td class="px-3.5 py-2">{row.meaning}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>

				<div>
					<h3 class="text-sm font-semibold text-slate-900">Worked Example (<code>example_data/demo_run.json</code>)</h3>
					<p class="mt-1 text-xs text-slate-600">
						Defines earnings, pre-tax social security, progressive PAYE via <code>bracket(...)</code>, conditional loan repayment, and employer contributions:
					</p>
					<pre class="mt-2 overflow-x-auto rounded-lg bg-slate-950 p-4 font-mono text-[11px] leading-relaxed text-slate-100"><code>{DEMO_RUN_SNIPPET}</code></pre>
				</div>
			</section>

			<!-- 5. Expression Language -->
			<section id="expressions" class="scroll-mt-20 space-y-4">
				<h2 class="text-xl font-semibold tracking-tight text-slate-950">
					Expression Language (<code>swift_payroll_expr</code>)
				</h2>
				<p class="text-sm leading-relaxed text-slate-700">
					Formulas use a CEL-style syntax with exact decimal literals, lists (<code>[1, 2]</code>), maps,
					arithmetic (<code>* / % + -</code>), comparisons (<code>&lt; &lt;= &gt; &gt;= == !=</code>), membership (<code>in</code>),
					boolean logic (<code>&amp;&amp; || !</code>), ternaries (<code>cond ? a : b</code>), and <code>//</code> comments.
					There are no loops or side effects. Comparing values of different kinds (except <code>null</code>) is a type error.
				</p>

				<div class="overflow-x-auto rounded-lg border border-slate-200">
					<table class="min-w-full divide-y divide-slate-200 text-left text-xs">
						<thead class="bg-slate-50 text-slate-700">
							<tr>
								<th class="px-3.5 py-2.5 font-semibold">Function</th>
								<th class="px-3.5 py-2.5 font-semibold">Behavior</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-slate-100 bg-white text-slate-700">
							{#each BUILTIN_FUNCTIONS as fn (fn.sig)}
								<tr>
									<td class="whitespace-nowrap px-3.5 py-2 font-mono text-slate-900">{fn.sig}</td>
									<td class="px-3.5 py-2">{fn.desc}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</section>

			<!-- 6. Rule Packs -->
			<section id="rule-packs" class="scroll-mt-20 space-y-4">
				<h2 class="text-xl font-semibold tracking-tight text-slate-950">Rule Packs</h2>
				<p class="text-sm leading-relaxed text-slate-700">
					Tax and contribution rules live as data (a <code>.sfl</code> expression plus a <code>.json</code> metadata &amp; test file)
					in the companion
					<a
						href="https://github.com/borjes-tech/swift_tax_rules"
						target="_blank"
						rel="noopener noreferrer"
						class="font-medium text-teal-700 underline underline-offset-2 hover:text-teal-900"
					>
						swift_tax_rules
					</a>
					repository. <code>RulePack::as_component</code> validates packs through <code>PackChecks</code>:
				</p>
				<ul class="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
					<li><strong>Verification:</strong> Unverified packs are refused unless explicitly allowed for tests/demos.</li>
					<li><strong>Currency match:</strong> The pack's currency must match the salary structure's currency.</li>
					<li><strong>Validity window:</strong> Must be in force on the pay date supplied via <code>PackChecks::on</code> (preventing stale tax tables from running silently).</li>
					<li><strong>Built-in test runner:</strong> <code>cargo run -- check-rules &lt;dir&gt;</code> executes every pack's embedded test cases.</li>
				</ul>
			</section>

			<!-- 7. Python & JS/TS Bindings -->
			<section id="bindings" class="scroll-mt-20 space-y-4">
				<h2 class="text-xl font-semibold tracking-tight text-slate-950">Python &amp; JS/TS Bindings</h2>
				<p class="text-sm leading-relaxed text-slate-700">
					Both bindings expose the same <code>Payroll(structure)</code> API: compile once, then call <code>run(employee)</code> or
					<code>run_all</code> / <code>runAll</code>. Amounts are returned as decimal strings (e.g. <code>"54800.00"</code>).
				</p>

				<div class="grid gap-4 lg:grid-cols-2">
					<div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
						<h3 class="text-sm font-semibold text-slate-900">Python (PyO3 + maturin)</h3>
						<p class="mt-1 text-xs text-slate-600">
							Pass <code>Decimal</code> values so numbers reach the engine exactly without float conversion.
						</p>
						<pre class="mt-2.5 overflow-x-auto rounded bg-slate-950 p-3 font-mono text-[11px] text-slate-100"><code>from decimal import Decimal
from swift_payroll_engine import Payroll

payroll = Payroll(structure)
slip = payroll.run(&#123;
    "employee_id": "e1",
    "variables": &#123;"base_salary": Decimal("50000")&#125;
&#125;)
results = payroll.run_all(employees)</code></pre>
					</div>

					<div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
						<h3 class="text-sm font-semibold text-slate-900">JavaScript / TypeScript (Wasm)</h3>
						<p class="mt-1 text-xs text-slate-600">
							Built with <code>wasm-pack --target nodejs</code>. Pass amounts above 2<sup>53</sup> as strings.
						</p>
						<pre class="mt-2.5 overflow-x-auto rounded bg-slate-950 p-3 font-mono text-[11px] text-slate-100"><code>import &#123; Payroll &#125; from "swift-payroll-engine";

const payroll = new Payroll(structure);
const slip = payroll.run(&#123;
  employee_id: "e1",
  variables: &#123; base_salary: "50000" &#125;
&#125;);
const results = payroll.runAll(employees);</code></pre>
					</div>
				</div>
			</section>

			<!-- 8. Crates & Verification -->
			<section id="crates" class="scroll-mt-20 space-y-4">
				<h2 class="text-xl font-semibold tracking-tight text-slate-950">Crates &amp; Verification</h2>
				<div class="grid gap-4 sm:grid-cols-3">
					{#each CRATES as crate (crate.name)}
						<div class="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
							<p class="font-mono text-xs font-semibold text-teal-800">{crate.name}</p>
							<p class="mt-1 text-xs font-medium text-slate-900">{crate.role}</p>
							<p class="mt-1.5 text-xs leading-relaxed text-slate-600">{crate.detail}</p>
						</div>
					{/each}
				</div>
				<p class="text-xs leading-relaxed text-slate-600">
					Correctness is backed by hand-verified golden payslips (<code>crates/swift_payroll_core/tests/golden/</code>),
					property-based tests (<code>proptest</code>), coverage-guided fuzz targets (<code>fuzz/</code>), a 100k+ employee stress
					oracle, JSON Schema checks (<code>schemas/check.py</code>), and Kani formal verification harnesses (<code>kani/</code>).
				</p>
			</section>
		</div>
	</div>
</div>
