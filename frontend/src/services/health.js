import { api } from './api'

export async function checkHealth(signal) {
  const { data } = await api.get('health/', { signal })
  if (data?.status !== 'ok') throw new Error('Unexpected health response')
  return data.status
}
