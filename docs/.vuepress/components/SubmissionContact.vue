<script setup>
import { nextTick, onMounted, ref } from 'vue'
import { RouteLink } from 'vuepress/client'

const ready = ref(false)
const purpose = ref('申请测评')
const subject = ref('')
const publicLink = ref('')
const details = ref('')
const draft = ref('')
const preview = ref(null)
const feedback = ref('')

onMounted(() => { ready.value = true })

async function generateDraft() {
  draft.value = [
    `【${purpose.value}】${subject.value}`,
    publicLink.value ? `公开页面：${publicLink.value}` : '',
    `说明：${details.value}`,
  ].filter(Boolean).join('\n\n')
  feedback.value = ''

  await nextTick()
  preview.value.focus()
}

async function copyDraft() {
  try {
    await navigator.clipboard.writeText(draft.value)
    feedback.value = '已复制草稿。'
  } catch {
    preview.value.focus()
    preview.value.select()
    feedback.value = '已选中草稿，可以手动复制。'
  }
}
</script>

<template>
  <div class="submission-workbench" :class="{ 'submission-ready': ready }">
    <section v-if="ready" class="submission-form-panel" aria-labelledby="submission-form-title">
      <h2 id="submission-form-title">生成联系草稿</h2>
      <p>先从截图和链接中移除账号、付款信息、密码、验证码和订阅凭据。</p>
      <form class="submission-form" @submit.prevent="generateDraft">
        <label class="review-filter-field">
          <span>联系事由</span>
          <select v-model="purpose">
            <option>申请测评</option>
            <option>推广合作</option>
            <option>文章纠错与反馈</option>
          </select>
        </label>
        <label class="review-filter-field">
          <span>服务名称或文章标题</span>
          <input v-model.trim="subject" required maxlength="100" autocomplete="off" />
        </label>
        <label class="review-filter-field">
          <span>公开页面链接（选填）</span>
          <input v-model.trim="publicLink" type="url" pattern="https?://.+" placeholder="https://" maxlength="400" autocomplete="off" />
        </label>
        <label class="review-filter-field">
          <span>具体说明</span>
          <textarea v-model.trim="details" required maxlength="1500" rows="4" placeholder="提供公开资料、具体改动或希望核对的内容。"></textarea>
        </label>
        <button class="site-button site-button-primary" type="submit" :disabled="!subject || !details">生成草稿</button>
      </form>

      <div v-if="draft" class="submission-draft">
        <label class="review-filter-field">
          <span>草稿预览</span>
          <textarea ref="preview" :value="draft" readonly rows="5"></textarea>
        </label>
        <div class="submission-draft-actions">
          <button class="site-button" type="button" @click="copyDraft">复制草稿</button>
          <span class="review-filter-status" role="status">{{ feedback }}</span>
        </div>
        <p>草稿在当前页面生成。复制后，请使用页面上的联系渠道自行发送。</p>
      </div>
    </section>

    <aside class="submission-channels" aria-labelledby="submission-channels-title">
      <h2 id="submission-channels-title">联系渠道</h2>
      <div class="submission-channel">
        <h3>Telegram</h3>
        <p>适合测评申请与推广合作。发送公开资料与希望核对的项目。</p>
        <a class="site-button" href="https://t.me/sellvpn000" target="_blank" rel="noopener noreferrer">联系 @sellvpn000 <span aria-hidden="true">↗</span></a>
      </div>
      <div class="submission-channel">
        <h3>GitHub Issues</h3>
        <p>适合公开纠错与失效链接反馈。附上文章地址、段落和可核对的证据。</p>
        <a class="site-button" href="https://github.com/wudaogang1/jichangceshi/issues" target="_blank" rel="noopener noreferrer">查看问题列表 <span aria-hidden="true">↗</span></a>
      </div>
      <RouteLink to="/about">查看测评方法</RouteLink>
    </aside>
  </div>
</template>

<style scoped>
.submission-workbench {
  display: grid;
  gap: 1rem;
  margin-block-start: 1.7rem;
}

.submission-form-panel,
.submission-channels {
  min-width: 0;
  padding: clamp(0.95rem, 2.6vw, 1.4rem);
  border: 1px solid var(--site-c-border);
  border-radius: 12px;
  background: var(--site-c-surface);
}

.submission-workbench h2,
.submission-workbench h3 {
  margin: 0;
  padding: 0;
  border: 0;
  color: var(--site-c-ink);
  font-size: 1.17rem;
  line-height: 1.45;
}

.submission-workbench h3 {
  font-size: 0.99rem;
}

.submission-workbench p {
  margin: 0.55rem 0 0;
  color: var(--site-c-muted);
  font-size: 0.88rem;
  line-height: 1.65;
}

.submission-workbench :is(h2, h3):first-child + p {
  margin-block-start: 0.55rem;
}

.submission-form,
.submission-draft {
  display: grid;
  gap: 0.85rem;
  margin-block-start: 1rem;
}

.submission-form > button {
  justify-self: start;
}

.submission-form > button:disabled {
  opacity: 0.6;
  cursor: default;
}

.submission-workbench textarea {
  box-sizing: border-box;
  width: 100%;
  padding: 0.6rem 0.65rem;
  border: 1px solid var(--site-c-border);
  border-radius: 8px;
  background: var(--site-c-card);
  color: var(--site-c-ink);
  font: inherit;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5;
  resize: vertical;
}

.submission-workbench textarea::placeholder {
  color: var(--site-c-muted);
}

.submission-workbench textarea:focus {
  border-color: var(--vp-c-accent);
}

.submission-draft {
  padding-block-start: 1rem;
  border-block-start: 1px solid var(--site-c-border);
}

.submission-draft-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 0.75rem;
  align-items: center;
}

.submission-draft p {
  margin: 0;
}

.submission-channels {
  align-self: start;
}

.submission-channel {
  margin-block: 1rem;
  padding-block-end: 1rem;
  border-block-end: 1px solid var(--site-c-border);
}

.submission-channel a:not(.header-anchor) {
  margin-block-start: 0.65rem;
  text-decoration: none;
}

.submission-channels > a {
  font-size: 0.89rem;
  text-underline-offset: 0.2em;
}

@media (min-width: 720px) {
  .submission-ready {
    grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  }
}
</style>
