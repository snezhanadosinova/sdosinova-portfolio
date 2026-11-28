type UmamiTracker = {
  track: (event: string) => Promise<unknown> | undefined
}

export function trackEvent(event: string) {
  const umami = (window as Window & { umami?: UmamiTracker }).umami
  void umami?.track(event)?.catch(() => {})
}

export function startAnalytics() {
  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim()
  if (!import.meta.env.PROD || location.hostname !== 'sdosinova.com' || !websiteId) return

  const tracker = document.createElement('script')
  tracker.async = true
  tracker.src = 'https://cloud.umami.is/script.js'
  tracker.dataset.websiteId = websiteId
  tracker.dataset.domains = 'sdosinova.com'
  tracker.addEventListener('load', trackVisibleTime, { once: true })
  document.head.append(tracker)
}

function trackVisibleTime() {
  const milestones = [30, 60]
  let elapsed = 0
  let startedAt: number | undefined
  let timer: number | undefined

  function update() {
    window.clearTimeout(timer)
    const now = performance.now()
    if (startedAt !== undefined) elapsed += now - startedAt
    startedAt = document.visibilityState === 'visible' ? now : undefined

    while (milestones.length && elapsed >= milestones[0] * 1000) {
      trackEvent('visible-' + milestones.shift() + 's')
    }

    if (!milestones.length) {
      document.removeEventListener('visibilitychange', update)
    } else if (startedAt !== undefined) {
      timer = window.setTimeout(update, milestones[0] * 1000 - elapsed)
    }
  }

  document.addEventListener('visibilitychange', update)
  update()
}
