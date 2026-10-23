<script lang="ts">
	import Bear from './Bear.svelte';
	import { asset } from '$app/paths';
</script>

<svelte:head>
	<title>SchenkiBär – Datenschutz / Privacy Policy</title>
	<meta
		name="description"
		content="Die SchenkiBär App sammelt keinerlei Daten. The SchenkiBär app does not collect any data."
	/>
</svelte:head>

<div class="relative flex min-h-dvh flex-col">
	<main class="mx-auto flex max-w-2xl flex-col items-center gap-12 px-6 pt-16 pb-8 text-center">
		<header class="flex flex-col items-center gap-6">
			<img src={asset('icon.png')} alt="" width="160" height="160" class="rounded-[22.5%]" />
			<h1 class="text-5xl font-bold text-accent">SchenkiBär</h1>
		</header>

		<section lang="de" aria-labelledby="de" class="flex flex-col gap-4">
			<h2 id="de" class="text-3xl font-bold">Datenschutz</h2>
			<p class="text-lg leading-relaxed">
				Die »SchenkiBär« App sammelt keinerlei Daten. Null. Fotos oder Personen aus Deinen Kontakten zu importieren,
        ist optional. Die App hat dabei lediglich Zugriff auf diejenigen Fotos und Kontakte, die Du auswählst. Deine Daten bleiben
				immer auf Deinem Gerät.
			</p>
		</section>

		<section lang="en" aria-labelledby="en" class="flex flex-col gap-4">
			<h2 id="en" class="text-3xl font-bold">Privacy Policy</h2>
			<p class="text-lg leading-relaxed">
				The app »SchenkiBär« does not collect any data. Zero. Importing photos or people from your
				contacts is optional. The contacts and
				photo pickers only hand over what you choose. Your data always stays on your device.
			</p>
		</section>
	</main>

	<!-- Below the text on narrow screens, in the lower right corner on wide ones. Not a mailto link, and with
	     hidden decoys between the parts, so that scrapers don't find the address as easily. -->
	<div class="px-6 pb-6 text-center text-text/70 lg:absolute lg:right-8 lg:bottom-6 lg:p-0">
    <h3 class="text-xl font-bold">Kontakt / Contact</h3>
		<span
			class="select-none absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0"
			style="clip: rect(0, 0, 0, 0)" aria-hidden="true">secure</span
		>5h4ex8oa7<span
			class="select-none absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0"
			style="clip: rect(0, 0, 0, 0)" aria-hidden="true">contact</span
		>&#64;<span
			class="select-none absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0"
			style="clip: rect(0, 0, 0, 0)" aria-hidden="true">info</span
		>mozmail<span
			class="select-none absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0"
			style="clip: rect(0, 0, 0, 0)" aria-hidden="true">@</span
		>&period;<span
			class="select-none absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0"
			style="clip: rect(0, 0, 0, 0)" aria-hidden="true">admin</span
		>com<span
			class="select-none absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0"
			style="clip: rect(0, 0, 0, 0)" aria-hidden="true">com</span
		>
	</div>

	<!-- Braces himself on the bottom edge and looks up at the text, in the space the text leaves -->
	<div class="relative mx-auto min-h-28 w-full max-w-md flex-1">
		<Bear />
	</div>
</div>
