<script lang="ts">
	interface Props {
		size?: number;
		showWordmark?: boolean;
	}

	let { size = 30, showWordmark = true }: Props = $props();
</script>

<span class="inline-flex items-center gap-2.5 select-none">
	<svg
		width={size}
		height={size}
		viewBox="0 0 32 32"
		fill="none"
		aria-hidden="true"
		class="shrink-0"
	>
		<rect width="32" height="32" rx="7" fill="#0F172A" />
		<path d="M8 9.5L19.5 7L24 10.5L12.5 13L8 9.5Z" fill="#2DD4BF" />
		<path d="M7 15.5L19.5 13L25 16.5L12.5 19L7 15.5Z" fill="#0D9488" />
		<path d="M9.5 21.5L20 19.5L23.5 22.5L13 24.5L9.5 21.5Z" fill="#F8FAFC" />
	</svg>

	{#if showWordmark}
		<span class="flex items-center gap-2">
			<span class="font-semibold tracking-tight text-slate-950">OSS Swift</span>
			<span
				class="rounded border border-teal-200 bg-teal-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-teal-800"
			>
				Apps
			</span>
		</span>
	{/if}
</span>
