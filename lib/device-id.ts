// Generate a unique device ID for tracking without login
let deviceId: string | null = null

export function getDeviceId(): string {
  if (deviceId) {
    return deviceId
  }

  // Check if we already have a device ID in localStorage
  const stored = localStorage.getItem('lokgitew_device_id')
  if (stored) {
    deviceId = stored
    return deviceId
  }

  // Generate a new device ID
  const newId = generateDeviceId()
  localStorage.setItem('lokgitew_device_id', newId)
  deviceId = newId
  return newId
}

function generateDeviceId(): string {
  // Create a unique ID using timestamp and random string
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 15)
  return `dev_${timestamp}_${random}`
}

export function getDeviceInfo() {
  const ua = navigator.userAgent
  const isMobile = /Mobile|Android|iPhone|iPad|iPod/i.test(ua)

  return {
    deviceId: getDeviceId(),
    userAgent: ua,
    isMobile,
    platform: navigator.platform,
    language: navigator.language,
  }
}
