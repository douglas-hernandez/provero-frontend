import type { WorkflowService } from '../../application/workflowService'
import { ClientPortal } from '../organisms/ClientPortal'

interface ClientPageProps {
  service: WorkflowService
  token: string
}

export function ClientPage({ service, token }: ClientPageProps) {
  return <ClientPortal service={service} token={token} />
}
