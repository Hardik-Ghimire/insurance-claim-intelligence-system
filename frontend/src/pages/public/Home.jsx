import ConnectionStatus from '../../components/ConnectionStatus'
import { useRequest } from '../../hooks/useRequest'
import { checkHealth } from '../../services/health'

export default function Home() {
  const { status, retry } = useRequest(checkHealth)
  return (
    <main>
      <small>INSURANCE CLAIM INTELLIGENCE SYSTEM</small>
      <h1>Claimwise</h1>
      <ConnectionStatus status={status} onRetry={retry} />
    </main>
  )
}
