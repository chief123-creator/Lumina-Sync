const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export interface LightsSeries {
  city: string
  years: number[]
  sol: number[]
  units: string
}

export async function getCities(): Promise<string[]> {
  const res = await fetch(`${API_URL}/api/v1/lights/cities`)
  if (!res.ok) throw new Error('Failed to fetch cities')
  return res.json()
}

export async function getLightsSeries(city: string, startYear: number, endYear: number): Promise<LightsSeries> {
  const params = new URLSearchParams({ 
    city, 
    start_year: startYear.toString(), 
    end_year: endYear.toString() 
  })
  const res = await fetch(`${API_URL}/api/v1/lights/series?${params}`)
  if (!res.ok) throw new Error('Failed to fetch lights series')
  return res.json()
}
