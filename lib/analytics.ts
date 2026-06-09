type EventData = Record<string, string | number | boolean>

type UmamiObject = {
  track?: (eventName: string, eventData?: EventData) => void
}

type AnalyticsWindow = Window & {
  umami?: UmamiObject | ((eventName: string, eventData?: EventData) => void)
}

export function trackEvent(eventName: string, eventData?: EventData) {
  if (typeof window === 'undefined') return

  const { umami } = window as AnalyticsWindow

  if (typeof umami === 'function') {
    umami(eventName, eventData)
    return
  }

  umami?.track?.(eventName, eventData)
}
