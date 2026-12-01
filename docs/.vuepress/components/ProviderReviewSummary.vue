<script setup>
import { computed } from 'vue'
import { RouteLink } from 'vuepress/client'
import ProviderLogo from './ProviderLogo.vue'
import { capabilityLabels } from './providerCapabilities.js'

const props = defineProps({
  review: { type: Object, required: true },
})
const tags = computed(() => capabilityLabels(props.review.path).slice(0, 4))
</script>

<template>
  <div class="provider-review-summary">
    <nav aria-label="测评当前位置">
      <RouteLink to="/rankings/">机场排行</RouteLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ review.name }}</span>
    </nav>
    <div class="provider-review-overview">
      <ProviderLogo :path="review.path" />
      <dl>
        <div>
          <dt>记录入门月付</dt>
          <dd>¥{{ review.price }}<small v-if="review.priceNote">{{ review.priceNote }}</small></dd>
        </div>
        <div>
          <dt>报告更新</dt>
          <dd><time :datetime="review.date">{{ review.date }}</time></dd>
        </div>
      </dl>
      <ul v-if="tags.length" class="provider-review-tags" aria-label="部分功能记录">
        <li v-for="tag in tags" :key="tag">{{ tag }}</li>
      </ul>
    </div>
  </div>
</template>
