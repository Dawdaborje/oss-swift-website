<script lang="ts">
	import { resolve } from '$app/paths';
	import { SOFTWARE_SUITE, SUITE_PRINCIPLES } from '../lib/data/software';
	import { Badge, Card } from 'flowbite-svelte';
	import { ArrowRight, ArrowUpRight, Github } from '@lucide/svelte';
</script>

<svelte:head>
	<title>OSS Swift Apps — dependable tools for business</title>
	<meta name="description" content="Open-source software for payroll and tax rules, built for transparent, dependable business calculations." />
</svelte:head>

<section class="relative overflow-hidden bg-[#10251f] text-[#f4f1e8]">
	<div class="absolute -right-28 -top-40 h-[34rem] w-[34rem] rounded-full border border-white/10"></div>
	<div class="absolute -right-12 -top-24 h-[25rem] w-[25rem] rounded-full border border-white/10"></div>
	<div class="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
		<div class="max-w-3xl">
			<p class="font-mono text-xs uppercase tracking-[.24em] text-[#a7d7bb]">Open tools for real work</p>
			<h1 class="mt-6 text-5xl font-semibold leading-[1.04] tracking-[-.05em] sm:text-7xl">Business software should be <span class="text-[#a7d7bb]">easy to trust.</span></h1>
			<p class="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg">OSS Swift builds focused, open-source tools for payroll and tax rules. Clear inputs, inspectable logic, dependable results.</p>
			<div class="mt-9 flex flex-wrap gap-3">
			<a href={resolve('/demo')} class="inline-flex items-center gap-2 rounded-full bg-[#b7e3c8] px-6 py-3 text-sm font-semibold text-[#10251f] transition hover:bg-white">Try the payroll demo <ArrowUpRight size={16} aria-hidden="true" /></a>
				<a href="#projects" class="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Explore the projects</a>
			</div>
		</div>
		<div class="border-l border-white/20 pl-6 lg:mb-2">
			<p class="font-mono text-xs uppercase tracking-[.2em] text-white/50">Built in the open</p>
			<p class="mt-4 text-2xl font-medium leading-snug">Small, composable software. No black-box calculations.</p>
			<a href="https://github.com/borjes-tech" target="_blank" rel="noopener noreferrer" class="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#a7d7bb] hover:text-white"><Github size={16} aria-hidden="true" /> Browse our GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
		</div>
	</div>
</section>

<section id="projects" class="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
	<div class="flex flex-col justify-between gap-4 border-b border-[#dcded7] pb-6 sm:flex-row sm:items-end">
		<div><p class="font-mono text-xs uppercase tracking-[.2em] text-[#507a64]">The suite</p><h2 class="mt-3 text-3xl font-semibold tracking-tight text-[#17241e] sm:text-4xl">Tools with a clear job.</h2></div>
		<p class="max-w-md text-sm leading-6 text-[#66716b]">Each project is built to be used on its own and understood by the people who depend on it.</p>
	</div>

	<div class="mt-8 grid gap-5 lg:grid-cols-2">
		{#each SOFTWARE_SUITE as item, index (item.slug)}
			<Card size="xl" shadow="xs" class="!max-w-none !rounded-2xl !border-[#dcded7] !bg-white !p-6 !shadow-none sm:!p-8">
				<article class="flex h-full flex-col">
				<div class="flex items-start justify-between gap-4">
					<div><p class="font-mono text-xs uppercase tracking-[.17em] text-[#65806e]">0{index + 1} / {item.language}</p><h3 class="mt-3 text-2xl font-semibold tracking-tight text-[#17241e]">{item.name}</h3></div>
					<Badge color="green" rounded class="!bg-[#edf3ed] !px-3 !py-1 !font-mono !text-xs !font-normal !text-[#45614f]">{item.status}</Badge>
				</div>
				<p class="mt-4 text-sm leading-6 text-[#66716b]">{item.description}</p>
				<div class="mt-6 grid gap-3 sm:grid-cols-2">
					{#each item.highlights.slice(0, 2) as h (h.title)}
						<div class="border-t border-[#e5e7e1] pt-3"><h4 class="text-sm font-semibold text-[#26352c]">{h.title}</h4><p class="mt-1 text-xs leading-5 text-[#778078]">{h.detail}</p></div>
					{/each}
				</div>
				<div class="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e7e1] pt-5 mt-7">
					<div class="flex flex-wrap gap-2">{#each item.bindings as binding (binding)}<span class="rounded bg-[#f3f4ef] px-2 py-1 text-[11px] text-[#66716b]">{binding}</span>{/each}</div>
					<div class="flex items-center gap-4 text-sm font-semibold">
						<a href={item.repoUrl} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[#52645a] hover:text-[#17241e]">Source <ArrowUpRight size={14} aria-hidden="true" /></a>
						{#if item.slug === 'swift-payroll-engine'}<a href={resolve('/demo')} class="inline-flex items-center gap-1 text-[#276448] hover:text-[#17241e]">Try demo <ArrowRight size={14} aria-hidden="true" /></a>{/if}
					</div>
				</div>
				</article>
			</Card>
		{/each}
	</div>
</section>

<section class="bg-[#e9eee7]">
	<div class="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
		<div class="grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
			<div><p class="font-mono text-xs uppercase tracking-[.2em] text-[#507a64]">How we build</p><h2 class="mt-3 text-3xl font-semibold tracking-tight text-[#17241e]">Trust is a feature.</h2></div>
			<div class="grid gap-8 sm:grid-cols-3">
				{#each SUITE_PRINCIPLES as principle (principle.title)}<div class="border-t border-[#cbd6ca] pt-4"><h3 class="font-semibold text-[#26352c]">{principle.title}</h3><p class="mt-2 text-sm leading-6 text-[#66716b]">{principle.description}</p></div>{/each}
			</div>
		</div>
	</div>
</section>
