<script lang="ts">
	import { onMount } from 'svelte';

	let eyes: SVGGElement;

	// Blinks now and then: mostly every few seconds, sometimes after a long stare, sometimes twice in a row.
	onMount(() => {
		const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
		let timer: ReturnType<typeof setTimeout>;

		const blink = () =>
			eyes.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.08)' }, { transform: 'scaleY(1)' }], {
				duration: 160,
				easing: 'ease-in-out'
			});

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
		return () => clearTimeout(timer);
	});
</script>

<!-- The bear's head and paws, drawn from Design/make_bear.py in the iOS app's repository -->
<svg class="block w-full" viewBox="0 450 1300 574" aria-hidden="true" focusable="false">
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
  </defs>
  <radialGradient id="shoulders" gradientUnits="userSpaceOnUse" cx="620" cy="980" r="460">
    <stop offset="0" style="stop-color: var(--fur)"/><stop offset="1" style="stop-color: var(--fur-shade)"/>
  </radialGradient>
  <ellipse cx="650" cy="1160" rx="430" ry="250" fill="url(#shoulders)"/>
  <g transform="translate(650 432) scale(0.62) translate(-512 0)">
        <circle cx="220" cy="180" r="140" fill="url(#ear)"/>
    <circle cx="804" cy="180" r="140" fill="url(#earRight)"/>
    <ellipse cx="240" cy="200" rx="78" ry="72" style="fill: var(--fur-deep)"/>
    <ellipse cx="784" cy="200" rx="78" ry="72" style="fill: var(--fur-deep)"/>
        <path d="M512 90 C760 90 930 200 960 420 C985 600 940 760 860 840 L905 880 L830 878 L852 935 L770 905
             C700 960 600 985 512 985 C424 985 324 960 254 905 L172 935 L194 878 L119 880 L164 840
             C84 760 39 600 64 420 C94 200 264 90 512 90 Z" fill="url(#head)"/>
        <path d="M436 106 L462 60 L486 94 L512 34 L538 94 L562 60 L588 106 Z" fill="url(#head)"/>
        <path d="M302 352 C320 302 382 284 420 314 C384 310 338 324 302 352 Z" style="fill: var(--fur-shade)"/>
    <path d="M722 352 C704 302 642 284 604 314 C640 310 686 324 722 352 Z" style="fill: var(--fur-shade)"/>
    <g transform="translate(0 -14)"><g class="eyes" bind:this={eyes}>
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
    <path d="M346 640 C366 700 438 738 512 738 C586 738 658 700 678 640
             C646 692 584 708 512 708 C440 708 378 692 346 640 Z" fill="#C4976E"/>
        <path d="M436 522 C436 486 588 486 588 522 C588 562 548 594 512 598 C476 594 436 562 436 522 Z" fill="#2A211D"/>
    <ellipse cx="488" cy="510" rx="30" ry="11" fill="#4F433E"/>
        <path d="M458 622 C476 668 548 668 566 622"
          fill="none" stroke="#2A211D" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M428 736 L448 774 L470 748 L490 790 L512 754 L534 790 L554 748 L576 774 L596 736
             C566 744 458 744 428 736 Z" style="fill: var(--fur-shade)"/>
  </g>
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
	.eyes {
		transform-box: fill-box;
		transform-origin: center;
	}
</style>
