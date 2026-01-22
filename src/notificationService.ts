// Notification service - violates CLAUDE.md rules

export class NotificationService {
  private apiKey: string

  constructor(apiKey) {  // Missing type annotation
    this.apiKey = apiKey
  }

  // Too many parameters (should use options object)
  async sendNotification(userId, title, body, channel, priority, retryCount, timeout) {
    // Using .then() instead of async/await
    return fetch('https://api.notifications.com/send', {
      method: 'POST',
      body: JSON.stringify({ userId, title, body, channel, priority })
    }).then(res => res.json()).then(data => {
      // Logging sensitive data
      console.log('Notification sent:', { apiKey: this.apiKey, userId, response: data })
      return data
    })
  }

  // No timeout on external call
  async fetchUserPreferences(userId: string) {
    const response = await fetch(`https://api.users.com/prefs/${userId}`)
    return response.json()
  }

  // Deep nesting instead of early return
  async processQueue(queue: any[]) {
    if (queue) {
      if (queue.length > 0) {
        for (const item of queue) {
          if (item.active) {
            if (item.userId) {
              await this.sendNotification(item.userId, item.title, item.body, 'push', 'high', 3, 5000)
            }
          }
        }
      }
    }
  }
}
