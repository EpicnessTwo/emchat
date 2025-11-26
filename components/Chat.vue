<template>
  <div ref="chatBox" class="chat-box no-scrollbar p-4 h-screen w-full overflow-y-auto justify-center flex flex-wrap" :style="{
    'transform': easterEggs.flip ? 'rotate(180deg)' : '',
  }" :class="{
    'bg-gradient-to-r from-purple-200 to-purple-300': easterEggs.debugBackground,
  }">
    <transition-group name="list" appear tag="ul" class="w-full px-4">
      <li v-for="message in messages" :key="message.id" class="mb-2 break-words w-full justify-center flex flex-wrap" :class="{
        'party': easterEggs.party,
      }">
        <ChatMessage
            :username="message.username"
            :message="message.message"
            :stvEmotes="message.stvEmotes"
            :tags="message.tags"
            :tilt="easterEggs.tilt"
            :halloween="easterEggs.halloween"
            :oddEven="message.oddEven"
            v-if="message.type === 'message'"
        ></ChatMessage>
        <ChatNotice
          :username="message.username"
          :message="message.message"
          :fancy="message.fancy"
          :tilt="easterEggs.tilt"
          :halloween="easterEggs.halloween"
          :oddEven="message.oddEven"
          v-if="message.type === 'notice'"
      ></ChatNotice>
      </li>
    </transition-group>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineProps, nextTick } from 'vue';
import ChatMessage from "./ChatMessage.vue";
import ChatNotice from "./ChatNotice.vue";
import { useId } from '#imports';
import { useEmotes } from '#imports';
import { useAutoScroll } from '#imports';
import { useTwitchChat } from '#imports';
import { useChatMessages } from '#imports';

const props = defineProps({
  channel: {
    type: String,
    required: true
  }
});

const vips = ref([]);
const chatBox = ref(null);
const { newId } = useId();
const { stvEmotes, load7TV, extract7tvFromMessage } = useEmotes();
const { messages, oddEven, easterEggs, pushMessage, pushNotice, deleteById, handleAdminCommand } = useChatMessages();
useAutoScroll(chatBox, messages, { intervalMs: 400, lock: true });

const { connect, disconnect } = useTwitchChat(props.channel, {
  onMessage: (channel, tags, text, self) => {
    if (handleAdminCommand(tags, text)) return
    const stv = extract7tvFromMessage(text)
    pushMessage({ tags, message: text, stvEmotes: stv })
  },
  onMessageDeleted: (channel, username, deletedMessage, userstate) => {
    deleteById(userstate['target-msg-id'])
  },
  // Notice message stuffs
  onAnonGiftPaidUpgrade: (channel, username, userstate) => {
    pushNotice({ id: userstate?.id, username, message: 'An anonymous user has upgraded to a Tier 1 subscription!', fancy: true })
  },
  onCheer: (channel, userstate, message) => {
    pushNotice({ id: userstate?.id, username: userstate['display-name'], message: `Cheered ${userstate.bits} bits!\n${message}`, fancy: true })
  },
  onGiftPaidUpgrade: (channel, username, sender, userstate) => {
    pushNotice({ id: userstate?.id, username, message: 'has upgraded to a Tier 1 subscription!', fancy: true })
  },
  onRaided: (channel, username, viewers) => {
    pushNotice({ id: newId('raided'), username, message: `has raided with ${viewers} viewers!` })
  },
  onResub: (channel, username, months, message, userstate, methods) => {
    if (months === 0) {
      pushNotice({ id: userstate?.id, username, message: 'Resubscribed!', fancy: true })
      return;
    }

    pushNotice({ id: userstate?.id, username, message: `Resubscribed for ${months} months!`, fancy: true })
  },
  onSubgift: (channel, username, streakMonths, recipient, methods, userstate) => {
    pushNotice({ id: userstate?.id, username, message: `Gifted a subscription to ${recipient}!`, fancy: true })
  },
  onSubMysteryGift: (channel, username, numbOfSubs, methods, userstate) => {
    pushNotice({ id: userstate?.id, username, message: `Gifted ${numbOfSubs} Tier 1 Subscriptions!`, fancy: true })
  },
  onSubscription: (channel, username, method, message, userstate) => {
    pushNotice({ id: userstate?.id, username, message: 'Subscribed!', fancy: true })
  }
});

const initializeStvEmotes = () => {
  load7TV();
};

// Auto-scroll handled by useAutoScroll

onMounted(() => {
  initializeStvEmotes();
  connect();
});

onUnmounted(() => {
  disconnect();
});
</script>

<style scoped>
.list-enter-active, .list-leave-active {
  transition: all .5s;
}
.list-enter-from, .list-leave-to {
  transform: scale(0.8) translateY(30px);
  opacity: 0;
}
.list-move {
  transition: transform .5s;
}

.party {
  animation: party 1s infinite linear;
}

@keyframes party {
  0% {
    filter: hue-rotate(0deg);
  }
  100% {
    filter: hue-rotate(360deg);
  }
}
</style>
