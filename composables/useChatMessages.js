import { ref, reactive, nextTick } from 'vue'
import { useId } from '#imports'

export const useChatMessages = (opts = {}) => {
  const pruneLength = opts.pruneLength ?? 20
  const admins = opts.admins ?? [
    'EpicKittyXP',
    'grazedpoem',
    'crazedpoem',
    'robotpoem',
    'TheLegendaryNarrator',
  ]

  const messages = ref([])
  const oddEven = ref(false)
  const easterEggs = reactive({
    flip: false,
    tilt: true,
    party: false,
    debugBackground: false,
    halloween: false,
  })

  const { newId } = useId()

  const pruneIfNeeded = async () => {
    if (messages.value.length > pruneLength) {
      const removeCount = messages.value.length - pruneLength
      await nextTick()
      messages.value.splice(0, removeCount)
    }
  }

  const sanitizeMessage = (text) => {
    // Remove 7TV invisible chars and trim end
    return text.replace(/\uDB40/g, '').replace(/\uDC00/g, '').trimEnd()
  }

  const safeDisplayName = (name) => {
    if (!name) return ''
    return name.length > 20 ? name.substring(0, 20) + '...' : name
  }

  const pushMessage = ({ tags, message, stvEmotes }) => {
    const id = tags?.id || newId('msg')
    const username = safeDisplayName(tags?.['display-name'] || '')
    const clean = sanitizeMessage(message)
    const hexMessage = clean.split('').map((c) => c.charCodeAt(0).toString(16)).join(' ')

    messages.value.push({
      type: 'message',
      id,
      username,
      message: clean,
      hexMessage,
      tags,
      stvEmotes,
      oddEven: oddEven.value,
    })
    oddEven.value = !oddEven.value
    return pruneIfNeeded()
  }

  const pushNotice = ({ id, username, message, fancy }) => {
    messages.value.push({
      type: 'notice',
      id: id || newId('notice'),
      username,
      message,
      fancy,
      oddEven: oddEven.value,
    })
    oddEven.value = !oddEven.value
    return pruneIfNeeded()
  }

  const deleteById = (targetId) => {
    if (!targetId) return
    messages.value = messages.value.filter((m) => m.id !== targetId)
  }

  const handleAdminCommand = (tags, text) => {
    if (!admins.includes(tags?.['display-name'])) return false
    switch (text) {
      case '~reload':
        pushNotice({ id: tags.id, username: tags['display-name'], message: 'is reloading the chat...' })
        setTimeout(() => { try { window.location.reload() } catch (_) {} }, 5000)
        return true
      case '~flip':
        easterEggs.flip = !easterEggs.flip
        return true
      case '~tilt':
        easterEggs.tilt = !easterEggs.tilt
        return true
      case '~party':
        easterEggs.party = !easterEggs.party
        return true
      case '~bg':
        easterEggs.debugBackground = !easterEggs.debugBackground
        return true
      case '~spooky':
        easterEggs.halloween = !easterEggs.halloween
        return true
      case '~fakesub':
        pushNotice({ id: tags.id, fancy: 'sub', username: tags['display-name'], message: 'Subscribed!' })
        return true
      case '~fakebits':
        pushNotice({ id: tags.id, fancy: 'cheer', username: tags['display-name'], message: 'Cheered 100 bits!' })
        return true
      case '~fakegiftsub':
        pushNotice({ id: tags.id, fancy: 'sub', username: tags['display-name'], message: 'Gifted a subscription to EpicKittyXP!' })
        return true
      case '~fakeraid':
        pushNotice({ id: newId('raided'), fancy: 'raid', username: tags['display-name'], message: 'has raided with 100 viewers!' })
        return true
      case '~fakemysterygift':
        pushNotice({ id: tags.id, fancy: 'sub', username: tags['display-name'], message: 'Gifted 5 Tier 1 Subscriptions!' })
        ;['SillyUser1','SillyUser2','SillyUser3','SillyUser4','SillyUser5'].forEach(u =>
          pushNotice({ id: newId('gift'), fancy: 'sub', username: u, message: 'Subscribed!' })
        )
        return true
      default:
        return false
    }
  }

  return { messages, oddEven, easterEggs, pushMessage, pushNotice, deleteById, handleAdminCommand }
}

