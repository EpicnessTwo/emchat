import tmi from 'tmi.js'

export const useTwitchChat = (channel, handlers = {}) => {
  let client

  const connect = () => {
    if (client) return client
    client = new tmi.Client({
      options: { debug: false },
      connection: { reconnect: true, secure: true },
      channels: [channel]
    })

    if (handlers.onMessage) client.on('message', handlers.onMessage)
    if (handlers.onMessageDeleted) client.on('messagedeleted', handlers.onMessageDeleted)
    if (handlers.onAnonGiftPaidUpgrade) client.on('anongiftpaidupgrade', handlers.onAnonGiftPaidUpgrade)
    if (handlers.onCheer) client.on('cheer', handlers.onCheer)
    if (handlers.onGiftPaidUpgrade) client.on('giftpaidupgrade', handlers.onGiftPaidUpgrade)
    if (handlers.onRaided) client.on('raided', handlers.onRaided)
    if (handlers.onResub) client.on('resub', handlers.onResub)
    if (handlers.onSubgift) client.on('subgift', handlers.onSubgift)
    if (handlers.onSubMysteryGift) client.on('submysterygift', handlers.onSubMysteryGift)
    if (handlers.onSubscription) client.on('subscription', handlers.onSubscription)

    client.connect()
    return client
  }

  const disconnect = () => {
    try { client?.disconnect() } catch (_) {}
    client = undefined
  }

  return { connect, disconnect }
}

