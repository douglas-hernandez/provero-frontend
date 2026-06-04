import type { AccessLink, Client, FollowUpEntry } from './entities'

export interface WorkflowRepository {
  listClients(): Client[]
  saveClient(client: Client): void
  listFollowUps(clientId: string): FollowUpEntry[]
  saveFollowUp(entry: FollowUpEntry): void
  saveLink(link: AccessLink): void
  getLink(token: string): AccessLink | undefined
  listLinksByClient(clientId: string): AccessLink[]
}
