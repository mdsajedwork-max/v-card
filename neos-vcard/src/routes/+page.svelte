<script lang="ts">
	import { onMount } from 'svelte';
	import { initSnap } from '#lib/snap.js';
	import Hero from '#lib/components/sections/Hero.svelte';
	import CardShowcase from '#lib/components/sections/CardShowcase.svelte';
	import NfcExplainer from '#lib/components/sections/NfcExplainer.svelte';
	import VFeed from '#lib/components/sections/VFeed.svelte';
	import HowItWorks from '#lib/components/sections/HowItWorks.svelte';
	import BusinessDashboard from '#lib/components/sections/BusinessDashboard.svelte';
	import AppShowcase from '#lib/components/sections/AppShowcase.svelte';
	import Comparison from '#lib/components/sections/Comparison.svelte';
	import MaterialGrid from '#lib/components/sections/MaterialGrid.svelte';
	import Reviews from '#lib/components/sections/Reviews.svelte';

	onMount(initSnap);
</script>

<Hero />
<CardShowcase />
<NfcExplainer />
<VFeed />
<HowItWorks />
<BusinessDashboard />
<AppShowcase />
<Comparison />
<MaterialGrid />
<Reviews />
