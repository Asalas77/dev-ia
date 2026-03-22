type Listener = (payload: Record<string, any>) => void

class CountProgressStream {
  private channels = new Map<number, Set<Listener>>()

  subscribe(countId: number, listener: Listener) {
    const set = this.channels.get(countId) ?? new Set<Listener>()
    set.add(listener)
    this.channels.set(countId, set)

    return () => {
      const current = this.channels.get(countId)
      if (!current) return
      current.delete(listener)
      if (!current.size) {
        this.channels.delete(countId)
      }
    }
  }

  publish(countId: number, payload: Record<string, any>) {
    const listeners = this.channels.get(countId)
    if (!listeners?.size) return

    for (const listener of listeners) {
      listener(payload)
    }
  }
}

export default new CountProgressStream()
