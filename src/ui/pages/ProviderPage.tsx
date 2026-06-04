import type { WorkflowService } from '../../application/workflowService'
import { ProviderDashboard } from '../organisms/ProviderDashboard'

interface ProviderPageProps {
  service: WorkflowService
}

export function ProviderPage({ service }: ProviderPageProps) {
  return <ProviderDashboard service={service} />
}
