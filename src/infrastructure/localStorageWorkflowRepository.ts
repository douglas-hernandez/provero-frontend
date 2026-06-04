import type { AccessLink, Client, FollowUpEntry } from '../domain/entities'
import type { WorkflowRepository } from '../domain/repositories'

interface StorageShape {
  clients: Client[]
  followUps: FollowUpEntry[]
  links: AccessLink[]
}

const KEY = 'provero-workflow-v1'

const fallbackData: StorageShape = {
  clients: [
    {
      id: 'demo-client',
      name: 'Carlos Méndez',
      serviceType: 'Electricista',
      createdAt: new Date().toISOString(),
    },
  ],
  followUps: [
    {
      id: 'demo-follow-up',
      clientId: 'demo-client',
      note: 'Se agendó revisión de tablero para mañana a las 9:00.',
      createdAt: new Date().toISOString(),
      createdBy: 'provider',
    },
  ],
  links: [],
}

const safeParse = (raw: string | null): StorageShape => {
  if (!raw) {
    return fallbackData
  }

  try {
    const parsed = JSON.parse(raw) as StorageShape
    return {
      clients: parsed.clients ?? [],
      followUps: parsed.followUps ?? [],
      links: parsed.links ?? [],
    }
  } catch {
    return fallbackData
  }
}

export class LocalStorageWorkflowRepository implements WorkflowRepository {
  private data: StorageShape

  constructor() {
    this.data = safeParse(localStorage.getItem(KEY))
    this.persist()
  }

  private persist() {
    localStorage.setItem(KEY, JSON.stringify(this.data))
  }

  listClients() {
    return [...this.data.clients]
  }

  saveClient(client: Client) {
    this.data.clients = [client, ...this.data.clients]
    this.persist()
  }

  listFollowUps(clientId: string) {
    return this.data.followUps
      .filter((entry) => entry.clientId === clientId)
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
  }

  saveFollowUp(entry: FollowUpEntry) {
    this.data.followUps = [entry, ...this.data.followUps]
    this.persist()
  }

  saveLink(link: AccessLink) {
    this.data.links = [link, ...this.data.links]
    this.persist()
  }

  getLink(token: string) {
    return this.data.links.find((link) => link.token === token)
  }

  listLinksByClient(clientId: string) {
    return this.data.links
      .filter((link) => link.clientId === clientId)
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
  }
}
