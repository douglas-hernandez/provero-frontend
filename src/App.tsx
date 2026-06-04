import { useMemo } from 'react'
import { WorkflowService } from './application/workflowService'
import { LocalStorageWorkflowRepository } from './infrastructure/localStorageWorkflowRepository'
import { ClientPage } from './ui/pages/ClientPage'
import { ProviderPage } from './ui/pages/ProviderPage'
import { AppLayout } from './ui/templates/AppLayout'

function App() {
  const service = useMemo(() => new WorkflowService(new LocalStorageWorkflowRepository()), [])
  const token = new URLSearchParams(window.location.search).get('access')

  return <AppLayout>{token ? <ClientPage token={token} service={service} /> : <ProviderPage service={service} />}</AppLayout>
}

export default App
