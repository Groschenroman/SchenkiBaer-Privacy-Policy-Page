<script lang="ts">
	import { onMount } from 'svelte';

	let head: SVGGElement;
	let crown: SVGElement[] = [];
	let face: SVGGElement;
	let underside: SVGGElement;
	let nose: SVGGElement;
	let brows: SVGGElement;
	let gaze: SVGGElement;
	let eyes: SVGGElement;

	onMount(() => {
		const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
		let timer: ReturnType<typeof setTimeout>;
		let alive = true;

		const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
		const between = (min: number, max: number) => min + Math.random() * (max - min);

		// Distances are in the units of the part's drawing: the canvas for the head, the head for brows and gaze.
		const set = (part: SVGElement, transform: string, ms: number) => {
			part.style.transition = `transform ${ms}ms ease-out`;
			part.style.transform = transform;
		};
		const move = (part: SVGElement, x: number, y: number, ms: number) =>
			set(part, `translate(${x}px, ${y}px)`, ms);

		// Raises the head and tips it back (1) or holds it upright (0). Tipping back shortens the head, moves the
		// face up and the ears and tuft on top down, as they turn away. Seen from below, the snout shows more of its
		// underside, and nose and mouth sit higher on it.
		const tilt = (back: number, ms: number) => {
			set(head, `translate(0px, ${-26 * back}px) scale(1, ${1 - 0.05 * back})`, ms);
			move(face, 0, -22 * back, ms);
			for (const part of crown) move(part, 0, 20 * back, ms);
			set(underside, `scale(1, ${1 + 0.7 * back})`, ms);
			move(nose, 0, -28 * back, ms);
		};

		// Looks up, raising the brows, and reads the text above, line by line: the eyes hop along a line,
		// then sweep back to the start of the next one.
		const read = async (lines: number) => {
			tilt(1, 600);
			move(brows, 0, -32, 400);
			let y = -66;
			for (let line = 0; line < lines && alive; line++) {
				move(gaze, -36, y, 160);
				await wait(between(160, 260));
				const hops = 3 + Math.floor(Math.random() * 3);
				for (let hop = 1; hop <= hops && alive; hop++) {
					move(gaze, -36 + (72 * hop) / hops, y, 70);
					await wait(between(180, 380));
				}
				y += 4;
			}
		};

		// Looks straight at the visitor and nods: yes, that's how it is.
		const approve = async () => {
			move(gaze, 0, 0, 250);
			move(brows, 0, 0, 400);
			tilt(0, 400);
			await wait(between(500, 900));
			const nod = [0, 30, 0, 18, 0].map((y) => ({ transform: `translate(0px, ${y}px)` }));
			await head.animate(nod, { duration: 1000, easing: 'ease-in-out' }).finished;
			await wait(between(500, 1000));
		};

		(async () => {
			while (alive) {
				if (reduceMotion.matches) {
					// Keeps still, looking up at the text.
					tilt(1, 0);
					move(brows, 0, -32, 0);
					move(gaze, 0, -60, 0);
					await wait(1000);
					continue;
				}
				await read(3 + Math.floor(Math.random() * 5));
				if (alive) await approve();
			}
		})();

		const blink = () =>
			eyes.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.08)' }, { transform: 'scaleY(1)' }], {
				duration: 160,
				easing: 'ease-in-out'
			});

		// Blinks now and then: mostly every few seconds, sometimes after a long stare, sometimes twice in a row.
		const schedule = () => {
			const pause = Math.min(1200 - Math.log(Math.random()) * 2800, 10000);
			timer = setTimeout(() => {
				if (!reduceMotion.matches) {
					blink();
					if (Math.random() < 0.2) setTimeout(blink, 260);
				}
				schedule();
			}, pause);
		};

		schedule();
		return () => {
			alive = false;
			clearTimeout(timer);
		};
	});
</script>

<!-- The bear's head and paws, drawn from Design/make_bear.py in the iOS app's repository -->
<svg class="block w-full" viewBox="0 420 1300 604" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="head" gradientUnits="userSpaceOnUse" cx="490" cy="470" r="560" fx="423" fy="369">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="icon" gradientUnits="userSpaceOnUse" cx="490" cy="470" r="720" fx="404" fy="340">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="body" gradientUnits="userSpaceOnUse" cx="470" cy="730" r="330" fx="430" fy="671">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="pawLeft" gradientUnits="userSpaceOnUse" cx="320" cy="840" r="130" fx="304" fy="817">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="pawRight" gradientUnits="userSpaceOnUse" cx="690" cy="840" r="130" fx="674" fy="817">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="footLeft" gradientUnits="userSpaceOnUse" cx="350" cy="1010" r="150" fx="332" fy="983">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="footRight" gradientUnits="userSpaceOnUse" cx="640" cy="1010" r="150" fx="622" fy="983">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="paw" gradientUnits="userSpaceOnUse" cx="250" cy="900" r="260" fx="219" fy="853">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="ear" gradientUnits="userSpaceOnUse" cx="240" cy="170" r="170" fx="220" fy="139">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="earRight" gradientUnits="userSpaceOnUse" cx="784" cy="170" r="170" fx="764" fy="139">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="iconEar" gradientUnits="userSpaceOnUse" cx="112" cy="102" r="150" fx="94" fy="75">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="iconEarRight" gradientUnits="userSpaceOnUse" cx="912" cy="102" r="150" fx="894" fy="75">
      <stop offset="0" style="stop-color: var(--fur-light)"/>
      <stop offset="0.55" style="stop-color: var(--fur)"/>
      <stop offset="1" style="stop-color: var(--fur-shade)"/>
    </radialGradient>
    <radialGradient id="muzzle" gradientUnits="userSpaceOnUse" cx="500" cy="540" r="240">
      <stop offset="0" stop-color="#ECCBA6"/>
      <stop offset="0.6" stop-color="#DDB58C"/>
      <stop offset="1" stop-color="#C4976E"/>
    </radialGradient>
    <clipPath id="muzzleOutline">
      <path d="M512 440 C604 440 664 500 684 562 C704 630 684 702 602 728 C562 740 462 740 422 728
             C340 702 320 630 340 562 C360 500 420 440 512 440 Z"/>
    </clipPath>
  </defs>
  <radialGradient id="shoulders" gradientUnits="userSpaceOnUse" cx="620" cy="980" r="460">
    <stop offset="0" style="stop-color: var(--fur)"/><stop offset="1" style="stop-color: var(--fur-shade)"/>
  </radialGradient>
  <ellipse cx="650" cy="1160" rx="430" ry="250" fill="url(#shoulders)"/>
  <g class="head" bind:this={head} style="transform: translate(0px, -26px) scale(1, 0.95)"><g transform="translate(650 432) scale(0.62) translate(-512 0)">
    <g bind:this={crown[0]} style="transform: translate(0px, 20px)">
    <circle cx="220" cy="180" r="140" fill="url(#ear)"/>
    <circle cx="804" cy="180" r="140" fill="url(#earRight)"/>
    <ellipse cx="240" cy="200" rx="78" ry="72" style="fill: var(--fur-deep)"/>
    <ellipse cx="784" cy="200" rx="78" ry="72" style="fill: var(--fur-deep)"/>
    </g>
        <path d="M512 90 C760 90 930 200 960 420 C985 600 940 760 860 840 L905 880 L830 878 L852 935 L770 905
             C700 960 600 985 512 985 C424 985 324 960 254 905 L172 935 L194 878 L119 880 L164 840
             C84 760 39 600 64 420 C94 200 264 90 512 90 Z" fill="url(#head)"/>
    <path d="M436 106 L462 60 L486 94 L512 34 L538 94 L562 60 L588 106 Z" fill="url(#head)" bind:this={crown[1]} style="transform: translate(0px, 20px)"/>
    <g bind:this={face} style="transform: translate(0px, -22px)">
    <g bind:this={brows} style="transform: translate(0px, -32px)">
    <path d="M302 352 C320 302 382 284 420 314 C384 310 338 324 302 352 Z" style="fill: var(--fur-shade)"/>
    <path d="M722 352 C704 302 642 284 604 314 C640 310 686 324 722 352 Z" style="fill: var(--fur-shade)"/>
    </g>
    <g bind:this={gaze} style="transform: translate(0px, -60px)"><g class="eyes" bind:this={eyes}>
        <ellipse cx="366" cy="424" rx="48" ry="56" fill="#211A16"/>
    <ellipse cx="658" cy="424" rx="48" ry="56" fill="#211A16"/>
    <circle cx="349" cy="402" r="17" fill="#FFFFFF" opacity="0.9"/>
    <circle cx="641" cy="402" r="17" fill="#FFFFFF" opacity="0.9"/>
    <circle cx="383" cy="439" r="7" fill="#FFFFFF" opacity="0.6"/>
    <circle cx="675" cy="439" r="7" fill="#FFFFFF" opacity="0.6"/>
    </g></g>
        <ellipse cx="366" cy="500" rx="72" ry="44" fill="url(#head)"/>
    <ellipse cx="658" cy="500" rx="72" ry="44" fill="url(#head)"/>
        <path d="M512 440 C604 440 664 500 684 562 C704 630 684 702 602 728 C562 740 462 740 422 728
             C340 702 320 630 340 562 C360 500 420 440 512 440 Z" fill="url(#muzzle)"/>
    <g clip-path="url(#muzzleOutline)"><g class="underside" bind:this={underside} style="transform: scale(1, 1.7)">
    <path d="M346 640 C366 700 438 738 512 738 C586 738 658 700 678 640
             C646 692 584 708 512 708 C440 708 378 692 346 640 Z" fill="#C4976E"/>
    </g></g>
    <g bind:this={nose} style="transform: translate(0px, -28px)">
        <path d="M436 522 C436 486 588 486 588 522 C588 562 548 594 512 598 C476 594 436 562 436 522 Z" fill="#2A211D"/>
    <ellipse cx="488" cy="510" rx="30" ry="11" fill="#4F433E"/>
        <path d="M458 622 C476 668 548 668 566 622"
          fill="none" stroke="#2A211D" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
        <path d="M428 736 L448 774 L470 748 L490 790 L512 754 L534 790 L554 748 L576 774 L596 736
             C566 744 458 744 428 736 Z" style="fill: var(--fur-shade)"/>
    </g>
  </g></g>
  <g transform="translate(110 160) scale(0.85)">
      <path d="M50 1060 C40 940 110 840 220 815 C310 796 392 830 408 892 C420 940 410 1000 396 1060 Z" transform="translate(10 -16)" style="fill: var(--fur-deep)" opacity="0.55"/>
      <path d="M50 1060 C40 940 110 840 220 815 C310 796 392 830 408 892 C420 940 410 1000 396 1060 Z" fill="url(#paw)"/>
      <path d="M250 846 C282 858 300 882 304 908 M302 866 C330 882 344 906 346 932 M342 904 C362 920 370 944 368 968"
            fill="none" stroke="#33251E" stroke-width="13" stroke-linecap="round"/></g>
  <g transform="translate(1300 0) scale(-1 1) translate(110 160) scale(0.85)">
      <path d="M50 1060 C40 940 110 840 220 815 C310 796 392 830 408 892 C420 940 410 1000 396 1060 Z" transform="translate(10 -16)" style="fill: var(--fur-deep)" opacity="0.55"/>
      <path d="M50 1060 C40 940 110 840 220 815 C310 796 392 830 408 892 C420 940 410 1000 396 1060 Z" fill="url(#paw)"/>
      <path d="M250 846 C282 858 300 882 304 908 M302 866 C330 882 344 906 346 932 M342 904 C362 920 370 944 368 968"
            fill="none" stroke="#33251E" stroke-width="13" stroke-linecap="round"/></g>
</svg>

<style>
	.head {
		transform-box: fill-box;
		transform-origin: 50% 100%;
	}

	.underside {
		transform-box: fill-box;
		transform-origin: 50% 100%;
	}

	.eyes {
		transform-box: fill-box;
		transform-origin: center;
	}
</style>
