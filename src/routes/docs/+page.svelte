<script lang="ts">
	import { SOFTWARE_SUITE } from '../../lib/data/software';
	import { Card } from 'flowbite-svelte';
	import { ArrowUpRight } from '@lucide/svelte';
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
			<Card href={item.docsPath} size="xl" shadow="xs" class="group !max-w-none !rounded-xl !border-slate-200 !bg-white !p-5 !shadow-none transition hover:!border-teal-300 hover:!shadow-xs">
				<div class="flex items-center justify-between">
					<div class="flex items-center gap-2.5">
						<h2 class="text-base font-semibold text-slate-950 group-hover:text-teal-800">
							{item.name}
						</h2>
					</div>
					<span class="inline-flex items-center gap-1 text-sm font-medium text-teal-700">Read project <ArrowUpRight size={15} aria-hidden="true" /></span>
				</div>
				<p class="mt-2 text-sm text-slate-600">{item.tagline}</p>
			</Card>
		{/each}
	</div>
</div>
