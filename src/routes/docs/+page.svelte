<script lang="ts">
	import { resolve } from '$app/paths';
	import { SOFTWARE_SUITE } from '../../lib/data/software';
</script>

<svelte:head>
	<title>Documentation — OSS Swift</title>
</svelte:head>

<div class="mx-auto max-w-4xl px-4 py-12 sm:px-6">
	<h1 class="text-2xl font-bold tracking-tight text-slate-950">Documentation</h1>
	<p class="mt-2 text-sm text-slate-600">
		Technical manuals, data formats, and integration guides for the OSS Swift Business Suite.
	</p>

	<div class="mt-8 grid gap-4">
		{#each SOFTWARE_SUITE as item (item.slug)}
			<a
				href={resolve('/docs/swift-payroll-engine')}
				class="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-xs"
			>
				<div class="flex items-center justify-between">
					<div class="flex items-center gap-2.5">
						<h2 class="text-base font-semibold text-slate-950 group-hover:text-teal-800">
							{item.name}
						</h2>
						<span class="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600">
							v{item.version}
						</span>
					</div>
					<span class="text-sm font-medium text-teal-700">Read docs →</span>
				</div>
				<p class="mt-2 text-sm text-slate-600">{item.tagline}</p>
			</a>
		{/each}
	</div>
</div>
