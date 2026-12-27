export const initialRequest = { status: 'loading', data: null }

export function requestReducer(state, action) {
  switch (action.type) {
    case 'start': return initialRequest
    case 'success': return { status: 'success', data: action.data }
    case 'error': return { status: 'error', data: null }
    default: return state
  }
}
