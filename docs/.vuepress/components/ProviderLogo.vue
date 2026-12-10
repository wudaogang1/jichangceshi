<script setup>
import { computed, ref } from 'vue'
import { withBase } from 'vuepress/client'

const props = defineProps({
  path: { type: String, required: true },
})

const logos = {
  '/posts/andy': '/images/andy-logo.webp',
  '/posts/baoyun': '/images/baoyun-logo.webp',
  '/posts/jinyun': '/images/jinyun-logo.webp',
  '/posts/jiuyun': '/images/jiuyun-logo.webp',
  '/posts/liyun': '/images/liyun-logo.webp',
  '/posts/pandacloud': '/images/pandacloud-logo.webp',
  '/posts/bianyunnode': '/images/provider-logos/bianyunnode.webp',
  '/posts/cocoduck': '/images/provider-logos/cocoduck.webp',
  '/posts/dalaoyun': '/images/provider-logos/dalaoyun.webp',
  '/posts/firefly': '/images/provider-logos/firefly.webp',
  '/posts/flybit': '/images/provider-logos/flybit.png',
  '/posts/guangnianti': '/images/provider-logos/guangnianti.png',
  '/posts/guangsuyun': '/images/provider-logos/guangsuyun.png',
  '/posts/huanqiuti': '/images/provider-logos/huanqiuti.webp',
  '/posts/jisu123': '/images/provider-logos/jisu123.png',
  '/posts/jisucloud': '/images/provider-logos/jisucloud.svg',
  '/posts/kuaili': '/images/provider-logos/kuaili.png',
  '/posts/liulianyun': '/images/provider-logos/liulianyun.webp',
  '/posts/miaomiaoyun': '/images/provider-logos/miaomiaoyun.png',
  '/posts/shandianshu': '/images/provider-logos/shandianshu.webp',
  '/posts/shanshuiyun': '/images/provider-logos/shanshuiyun.png',
  '/posts/shenxing': '/images/shenxing-logo.webp',
  '/posts/sujie': '/images/provider-logos/sujie.png',
  '/posts/wangjikuaiche': '/images/provider-logos/wangjikuaiche.png',
  '/posts/weituyun': '/images/provider-logos/weituyun.png',
  '/posts/wenlianyun': '/images/wenlianyun-logo.svg',
  '/posts/wuyou': '/images/provider-logos/wuyou.jpg',
  '/posts/xiaomingcloud': '/images/provider-logos/xiaomingcloud.png',
  '/posts/xxyun': '/images/provider-logos/xxyun.png',
  '/posts/yihao-one': '/images/yihao-one-logo.svg',
  '/posts/yunjiexian': '/images/provider-logos/yunjiexian.webp',
}

const asset = computed(() => logos[props.path])
const failedAsset = ref('')
</script>

<template>
  <span class="provider-logo" aria-hidden="true">
    <img
      v-if="asset && asset !== failedAsset"
      :src="withBase(asset)"
      alt=""
      width="36"
      height="36"
      loading="lazy"
      decoding="async"
      @error="failedAsset = asset"
    />
  </span>
</template>
