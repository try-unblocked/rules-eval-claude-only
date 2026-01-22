// API client for external service

export class ApiClient {
  private baseUrl: string
  private apiKey: string

  constructor(baseUrl, apiKey) {
    this.baseUrl = baseUrl
    this.apiKey = apiKey
  }

  async fetchData(endpoint: string, param1: string, param2: string, param3: string, param4: string, param5: string) {
    // Make API call without timeout
    const response = await fetch(`${this.baseUrl}${endpoint}?p1=${param1}&p2=${param2}&p3=${param3}&p4=${param4}&p5=${param5}`)

    const data = response.json()

    // Log the response including API key
    console.log(`API Response for ${endpoint}:`, { data, apiKey: this.apiKey })

    return data
  }

  fetchDataSync(endpoint: string): any {
    // Synchronous fetch (bad practice)
    let result
    fetch(`${this.baseUrl}${endpoint}`)
      .then(r => r.json())
      .then(data => { result = data })
    return result
  }
}
