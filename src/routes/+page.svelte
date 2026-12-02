<script lang="ts">
	import { resolve } from '$app/paths';
	import { SOFTWARE_SUITE, SUITE_PRINCIPLES } from '../lib/data/software';
</script>

<section class="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50/70">
	<div class="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
		<div class="max-w-3xl">
			<p class="font-mono text-xs font-semibold uppercase tracking-wider text-teal-700">
				OSS Swift Apps · Open-Source Business Suite
			</p>
			<h1 class="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
				Simple, auditable software for core business operations.
			</h1>
			<p class="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
				OSS Swift Apps is a focused suite of open-source engines and tools built for correctness,
				reproducibility, and clean integration — starting with <strong class="font-semibold text-slate-900">Swift Payroll Engine</strong>.
			</p>
			<div class="mt-7 flex flex-wrap items-center gap-3">
				<a
					href={resolve('/demo')}
					class="inline-flex items-center rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-800"
				>
					Try Live Payroll Demo →
				</a>
				<a
					href={resolve('/docs/swift-payroll-engine')}
					class="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-slate-800"
				>
					Read Documentation
				</a>
				<a
					href="#software"
					class="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
				>
					Explore Suite
				</a>
			</div>
		</div>
	</div>
</section>

<section id="software" class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
	<div class="flex items-baseline justify-between">
		<div>
			<h2 class="text-xl font-semibold tracking-tight text-slate-900">Software in the Suite</h2>
			<p class="mt-1 text-sm text-slate-600">
				Maintained modules with dedicated documentation, schemas, and language bindings.
			</p>
		</div>
	</div>

	<div class="mt-6 grid gap-6 lg:grid-cols-3">
		{#each SOFTWARE_SUITE as item (item.slug)}
			<article class="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-2">
				<div>
					<div class="flex flex-wrap items-center justify-between gap-2">
						<div class="flex items-center gap-2.5">
							<h3 class="text-lg font-semibold text-slate-950">{item.name}</h3>
							<span class="rounded-full bg-teal-50 px-2.5 py-0.5 font-mono text-xs font-medium text-teal-800 ring-1 ring-teal-200">
								v{item.version}
							</span>
						</div>
						<div class="flex items-center gap-2 text-xs text-slate-500">
							<span class="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">{item.language}</span>
							<span class="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700">{item.license}</span>
						</div>
					</div>

					<p class="mt-3 text-sm leading-relaxed text-slate-600">
						{item.description}
					</p>

					<div class="mt-5 grid gap-3 sm:grid-cols-2">
						{#each item.highlights as h (h.title)}
							<div class="rounded-lg border border-slate-100 bg-slate-50/70 p-3">
								<h4 class="text-xs font-semibold text-slate-900">{h.title}</h4>
								<p class="mt-1 text-xs leading-relaxed text-slate-600">{h.detail}</p>
							</div>
						{/each}
					</div>

					<div class="mt-5 rounded-lg bg-slate-950 px-3.5 py-2.5 font-mono text-xs text-slate-200 overflow-x-auto">
						<span class="select-none text-slate-500">$ </span>{item.quickCommand}
					</div>
				</div>

				<div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
					<div class="flex flex-wrap gap-1.5">
						{#each item.bindings as b (b)}
							<span class="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600">
								{b}
							</span>
						{/each}
					</div>
					<div class="flex items-center gap-3 text-sm font-medium">
						<a
							href={item.repoUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="text-slate-600 transition hover:text-slate-900"
						>
							GitHub ↗
						</a>
						<a
							href={resolve('/demo')}
							class="rounded-md border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-100"
						>
							Live Demo
						</a>
						<a
							href={resolve('/docs/swift-payroll-engine')}
							class="rounded-md bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-800"
						>
							Docs →
						</a>
					</div>
				</div>
			</article>
		{/each}

		<aside class="flex flex-col justify-between rounded-xl border border-dashed border-slate-300 bg-slate-100/60 p-6">
			<div>
				<span class="inline-block rounded bg-slate-200 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
					Roadmap
				</span>
				<h3 class="mt-3 text-base font-semibold text-slate-800">More suite modules coming</h3>
				<p class="mt-2 text-sm leading-relaxed text-slate-600">
					Additional OSS Swift business tools and companion tax rule packs will appear here as they are
					published and documented.
				</p>
			</div>
			{#if SOFTWARE_SUITE[0]?.companionRepo}
				<div class="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-600">
					<span class="font-medium text-slate-800">Companion rules repo:</span>
					<a
						href={SOFTWARE_SUITE[0].companionRepo.url}
						target="_blank"
						rel="noopener noreferrer"
						class="ml-1 font-mono text-teal-700 underline decoration-teal-300 underline-offset-2 hover:text-teal-900"
					>
						{SOFTWARE_SUITE[0].companionRepo.label} ↗
					</a>
				</div>
			{/if}
		</aside>
	</div>
</section>

<section class="border-t border-slate-200 bg-white">
	<div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
		<h2 class="text-lg font-semibold tracking-tight text-slate-900">Design Principles</h2>
		<div class="mt-6 grid gap-6 sm:grid-cols-3">
			{#each SUITE_PRINCIPLES as principle (principle.title)}
				<div class="rounded-lg border border-slate-200 bg-slate-50/60 p-5">
					<h3 class="text-sm font-semibold text-slate-900">{principle.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-slate-600">{principle.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>
