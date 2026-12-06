<script setup>
import AirportInvite from './AirportInvite.vue'
import ProviderLogo from './ProviderLogo.vue'

defineProps({
  review: { type: Object, required: true },
})
</script>

<template>
  <AirportInvite
    :provider="review.path.slice('/posts/'.length)"
    :aria-label="`在新标签页打开${review.name}官网`"
    class="provider-site-link"
  >
    <ProviderLogo :path="review.path" />
    <span>
      <span class="provider-site-name">{{ review.name }}</span>
      <small>{{ review.focus }}</small>
      <small v-if="review.platformNote">{{ review.platformNote }}</small>
    </span>
  </AirportInvite>
</template>

<style scoped>
.provider-site-link,
.provider-site-link:hover {
  text-decoration: none;
}

.provider-site-name {
  text-decoration: underline;
}

.provider-site-link:is(:hover, :focus-visible) .provider-site-name {
  color: var(--vp-c-accent);
}
</style>
