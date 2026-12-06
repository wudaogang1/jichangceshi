<script setup>
import { computed } from 'vue'
import { capabilityGroups, matchesCapabilities } from './providerCapabilities.js'

const props = defineProps({
  paths: { type: Array, required: true },
  compact: Boolean,
})
const selected = defineModel({ type: Array, default: () => [] })

const groups = computed(() => capabilityGroups.map(({ label, options }) => ({
  label,
  options: options.filter(([id]) => props.paths.some((path) => matchesCapabilities(path, [id]))),
})).filter(({ options }) => options.length))

function toggle(capability) {
  selected.value = selected.value.includes(capability)
    ? selected.value.filter((item) => item !== capability)
    : [...selected.value, capability]
}
</script>

<template>
  <component
    :is="compact ? 'details' : 'section'"
    v-if="groups.length"
    class="provider-capability-filters"
    :class="{ 'provider-capability-compact': compact }"
    aria-label="按功能筛选"
  >
    <summary v-if="compact">
      按功能筛选<span v-if="selected.length"> · 已选 {{ selected.length }} 项</span>
    </summary>
    <div v-else class="provider-capability-title">
      <strong>按功能筛选</strong>
      <span v-if="selected.length">已选 {{ selected.length }} 项</span>
    </div>
    <div class="provider-capability-groups">
      <div v-for="{ label, options } in groups" :key="label" class="provider-capability-row" role="group" :aria-label="label">
        <span class="provider-capability-label" aria-hidden="true">{{ label }}</span>
        <div class="provider-capability-choices">
          <button
            v-for="[id, name] in options"
            :key="id"
            type="button"
            :aria-pressed="selected.includes(id)"
            @click="toggle(id)"
          >{{ name }}</button>
        </div>
      </div>
    </div>
    <div class="provider-capability-note">
      多选时需同时满足。支持平台按机场收录，包含本站标注和节点测试记录。具体节点的对话或播放结果见单项测评。
    </div>
  </component>
</template>
