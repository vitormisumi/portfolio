<script lang="ts">
	import 'iconify-icon';
	import { ModeWatcher } from 'mode-watcher';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
    <script defer src="https://umami.vitormisumi.com/script.js" data-website-id="ed8021a5-7ea3-4071-95a8-6ec1bbcc8f0b"></script>

    <script defer src="https://umami.vitormisumi.com/recorder.js" data-website-id="ed8021a5-7ea3-4071-95a8-6ec1bbcc8f0b"></script>
</svelte:head>

<ModeWatcher />
{@render children()}
