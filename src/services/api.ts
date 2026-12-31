import axios from 'axios'

export const DELAY_ARTIFICIAL_MS = 1200

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
  timeout: 10000,
})

export function esperar(milisegundos: number = DELAY_ARTIFICIAL_MS): Promise<void> {
  return new Promise((resolver) => {
    setTimeout(resolver, milisegundos)
  })
}
