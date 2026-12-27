import test from 'node:test'
import assert from 'node:assert/strict'
import { initialRequest, requestReducer } from '../src/utils/requestState.js'

test('success, failure and retry clear stale data', () => {
  const ready = requestReducer(initialRequest, { type: 'success', data: 'ok' })
  assert.deepEqual(ready, { status: 'success', data: 'ok' })
  const failed = requestReducer(ready, { type: 'error' })
  assert.deepEqual(failed, { status: 'error', data: null })
  assert.deepEqual(requestReducer(failed, { type: 'start' }), initialRequest)
})
