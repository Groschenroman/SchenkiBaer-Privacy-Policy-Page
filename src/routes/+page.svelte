<script lang="ts">
	import Bear from './Bear.svelte';

	function toggleTheme() {
		const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// Private browsing: the choice lasts until the page is left.
		}
	}
</script>

<svelte:head>
	<title>SchenkiBär – Datenschutz / Privacy Policy</title>
	<meta
		name="description"
		content="Die SchenkiBär App sammelt keinerlei Daten. The SchenkiBär app does not collect any data."
	/>
</svelte:head>

<div class="relative flex min-h-dvh flex-col">
	<button
		type="button"
		onclick={toggleTheme}
		class="absolute top-4 right-4 rounded-full p-2.5 text-accent hover:bg-accent/15 focus-visible:outline-2 focus-visible:outline-accent"
	>
		<!-- Shows the theme the button switches to -->
		<span class="light:hidden">
			<svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
				<circle cx="12" cy="12" r="4.5" />
				<path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
			</svg>
			<span class="sr-only" lang="en">Light Mode</span>
		</span>
		<span class="hidden light:inline">
			<svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
				<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
			</svg>
			<span class="sr-only" lang="en">Dark Mode</span>
		</span>
	</button>

	<main class="mx-auto flex max-w-2xl flex-col items-center gap-12 px-6 pt-16 pb-12 text-center">
		<header class="flex flex-col items-center gap-6">
			<img src="/icon.png" alt="" width="160" height="160" class="rounded-[22.5%] light:hidden" />
			<img src="/icon-light.png" alt="" width="160" height="160" class="hidden rounded-[22.5%] light:block" />
			<h1 class="text-5xl font-bold text-accent">SchenkiBär</h1>
		</header>

		<section lang="de" aria-labelledby="de" class="flex flex-col gap-4">
			<h2 id="de" class="text-3xl font-bold">Datenschutz</h2>
			<p class="text-lg leading-relaxed">
				Die »SchenkiBär« App sammelt keinerlei Daten. Null. Das Importieren von Fotos oder Personen
				aus Deinen Kontakten ist optional. Wenn Du Dich ruhigen Gewissens dafür entscheidest, hat die
				App lediglich Zugriff auf diejenigen Fotos und Kontakte, die Du auswählst. Deine Daten bleiben
				immer auf Deinem Gerät.
			</p>
		</section>

		<section lang="en" aria-labelledby="en" class="flex flex-col gap-4">
			<h2 id="en" class="text-3xl font-bold">Privacy Policy</h2>
			<p class="text-lg leading-relaxed">
				The app »SchenkiBär« does not collect any data. Zero. Importing photos or people from your
				contacts is optional. If you choose to do so (with peace of conscience), the contacts and
				photo pickers only hand over what you choose. Your data always stays on your device.
			</p>
		</section>
	</main>

	<!-- Braces himself on the bottom edge and looks up at the text -->
	<div class="mx-auto mt-auto w-full max-w-md px-6">
		<Bear />
	</div>
</div>
