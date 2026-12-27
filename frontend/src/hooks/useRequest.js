import { useEffect, useReducer } from 'react'
import { initialRequest, requestReducer } from '../utils/requestState'

// Pass a stable service function or a memoized callback.
export function useRequest(load) {
  const [state, dispatch] = useReducer(requestReducer, initialRequest)
  const [attempt, retry] = useReducer(n => n + 1, 0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    async function run() {
      dispatch({ type: 'start' })
      try {
        const data = await load(signal)
        if (!signal.aborted) dispatch({ type: 'success', data })
      } catch {
        if (!signal.aborted) dispatch({ type: 'error' })
      }
    }
    run()
    return () => controller.abort()
  }, [load, attempt])

  return { ...state, retry }
}
