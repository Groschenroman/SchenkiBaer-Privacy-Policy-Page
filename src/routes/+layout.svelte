<script lang="ts">
	import './layout.css';
	import { asset } from '$app/paths';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={asset('icon.png')} />
	<link rel="apple-touch-icon" href={asset('icon.png')} />
</svelte:head>

{@render children()}
