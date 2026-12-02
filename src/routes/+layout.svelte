<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { locales, localizeHref } from '#lib/paraglide/runtime.js';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import OssSwiftLogo from '../lib/components/OssSwiftLogo.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>OSS Swift Apps — Open-Source Business Software Suite</title>
	<meta
		name="description"
		content="Open-source, auditable software building blocks for business operations, starting with Swift Payroll Engine."
	/>
</svelte:head>

<div class="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
	<header class="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
		<div class="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
			<a href={resolve('/')} class="flex items-center">
				<OssSwiftLogo />
			</a>

			<nav aria-label="Primary" class="flex items-center gap-5 text-sm font-medium">
				<a
					href={resolve('/')}
					class="transition-colors {page.url.pathname === '/' ? 'text-slate-950' : 'text-slate-600 hover:text-slate-900'}"
				>
					Software
				</a>
				<a
					href={resolve('/demo')}
					class="transition-colors {page.url.pathname === '/demo'
						? 'text-teal-700'
						: 'text-slate-600 hover:text-slate-900'}"
				>
					Live Demo
				</a>
				<a
					href={resolve('/docs/swift-payroll-engine')}
					class="transition-colors {page.url.pathname.startsWith('/docs')
						? 'text-slate-950'
						: 'text-slate-600 hover:text-slate-900'}"
				>
					Docs
				</a>
				<a
					href="https://github.com/Dawdaborje/swift_payroll_engine"
					target="_blank"
					rel="noopener noreferrer"
					class="hidden text-slate-600 transition-colors hover:text-slate-900 sm:inline"
				>
					GitHub
				</a>
			</nav>
		</div>
	</header>

	<main class="flex-1">
		{@render children()}
	</main>

	<footer class="border-t border-slate-200 bg-white">
		<div class="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
			<p>OSS Swift Apps — Open-source, deterministic tools for business operations.</p>
			<p>MIT Licensed · Maintained by Dawda Börje Kujabi</p>
		</div>
	</footer>
</div>

<div style="display:none">
	{#each locales as locale (locale)}
		<a href={resolve(localizeHref(page.url.pathname, { locale }) as Path)}>{locale}</a>
	{/each}
</div>
