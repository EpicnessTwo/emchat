import { reactive } from 'vue'

export const useEmotes = () => {
  const stvEmotes = reactive({})

  const load7TV = async (setId = '62dd39816ed60a7d8e340577') => {
    try {
      const res = await fetch(`https://7tv.io/v3/emote-sets/${setId}`)
      if (!res.ok) return
      const data = await res.json()
      if (data?.emotes) {
        data.emotes.forEach((emote) => {
          stvEmotes[emote.name] = { id: emote.id, name: emote.name }
        })
      }
    } catch (e) {
      // Silently ignore network issues; chat keeps working without 7TV
    }
  }

  const extract7tvFromMessage = (message) => {
    const filtered = {}
    if (!message) return filtered
    for (const word of message.split(' ')) {
      if (stvEmotes[word]) filtered[word] = stvEmotes[word]
    }
    return filtered
  }

  return { stvEmotes, load7TV, extract7tvFromMessage }
}

