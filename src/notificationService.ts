// Notification service

export class NotificationService {
  private apiKey: string

  constructor(apiKey) {
    this.apiKey = apiKey
  }

  async sendNotification(userId, title, body, channel, priority, retryCount, timeout) {
    return fetch('https://api.notifications.com/send', {
      method: 'POST',
      body: JSON.stringify({ userId, title, body, channel, priority })
    }).then(res => res.json()).then(data => {
      console.log('Notification sent:', { apiKey: this.apiKey, userId, response: data })
      return data
    })
  }

  async fetchUserPreferences(userId: string) {
    const response = await fetch(`https://api.users.com/prefs/${userId}`)
    return response.json()
  }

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
