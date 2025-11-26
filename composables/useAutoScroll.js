import { onMounted, onUnmounted, watch, nextTick } from 'vue'

export const useAutoScroll = (elRef, depRef, opts = { intervalMs: 500, lock: true }) => {
  const scrollToBottom = () => {
    const el = elRef?.value
    if (!el) return
    el.scrollTop = el.scrollHeight
  }

  onMounted(() => {
    scrollToBottom()
  })

  // Watch list length so pushes/splices trigger
  watch(() => depRef?.value?.length, async () => {
    await nextTick()
    scrollToBottom()
  })

  // Periodically enforce bottom lock if requested
  let timer
  onMounted(() => {
    if (opts?.lock) {
      timer = setInterval(() => {
        scrollToBottom()
      }, opts?.intervalMs ?? 500)
    }
  })

  onUnmounted(() => {
    if (timer) clearInterval(timer)
  })

  return { scrollToBottom }
}
