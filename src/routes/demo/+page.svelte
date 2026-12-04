<script lang="ts">
	import { resolve } from '$app/paths';
	import PayrollPlayground from '../../lib/components/PayrollPlayground.svelte';
	import { ArrowRight } from '@lucide/svelte';
</script>

<svelte:head>
	<title>Interactive Payroll Demo — OSS Swift Apps</title>
	<meta
		name="description"
		content="Build a salary structure with modular building blocks and compute exact-decimal payslips live in your browser using Swift Payroll Engine WebAssembly."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
	<div class="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
		<div>
			<p class="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
				WebAssembly Live Demo
			</p>
			<h1 class="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
				Payroll Building-Blocks Playground
			</h1>
			<p class="mt-2 max-w-2xl text-sm text-slate-600">
				Compose earnings, deductions, working figures, and employer contributions below. Every change
				compiles and executes live in your browser via the <code>swift-payroll-engine</code> JavaScript/Wasm binding.
			</p>
		</div>
		<a
			href={resolve('/docs/swift-payroll-engine')}
			class="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
		>
			<span class="inline-flex items-center gap-1.5">Read Documentation <ArrowRight size={14} aria-hidden="true" /></span>
		</a>
	</div>

	<PayrollPlayground />
</div>
