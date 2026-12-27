export default function ConnectionStatus({ status, onRetry }) {
  return (
    <section aria-label="API connection">
      <p role="status">
        {status === 'loading' && 'Checking connection…'}
        {status === 'success' && 'Claims API connected'}
        {status === 'error' && 'Could not reach the claims API.'}
      </p>
      <button disabled={status === 'loading'} onClick={onRetry}>
        {status === 'error' ? 'Try again' : 'Check again'}
      </button>
    </section>
  )
}
