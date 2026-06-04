import type { AccessLink, Client, ServiceType } from '../domain/entities'
import type { WorkflowRepository } from '../domain/repositories'

const DAY_IN_MS = 24 * 60 * 60 * 1000

const createId = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`

export class WorkflowService {
  private readonly repository: WorkflowRepository

  constructor(repository: WorkflowRepository) {
    this.repository = repository
  }

  createClient(name: string, serviceType: ServiceType): Client {
    const client: Client = {
      id: createId(),
      name: name.trim(),
      serviceType,
      createdAt: new Date().toISOString(),
    }

    this.repository.saveClient(client)
    return client
  }

  createAccessLink(clientId: string): AccessLink {
    const now = Date.now()
    const link: AccessLink = {
      token: createId(),
      clientId,
      createdAt: new Date(now).toISOString(),
      expiresAt: new Date(now + DAY_IN_MS).toISOString(),
    }

    this.repository.saveLink(link)
    return link
  }

  validateAccessLink(token: string):
    | { isValid: true; client: Client }
    | { isValid: false; reason: string } {
    const link = this.repository.getLink(token)
    if (!link) {
      return { isValid: false, reason: 'Este enlace no existe.' }
    }

    if (new Date(link.expiresAt).getTime() < Date.now()) {
      return {
        isValid: false,
        reason: 'Este enlace expiró. Solicita uno nuevo a tu proveedor.',
      }
    }

    const client = this.repository.listClients().find((item) => item.id === link.clientId)
    if (!client) {
      return { isValid: false, reason: 'No se encontró el cliente asociado al enlace.' }
    }

    return { isValid: true, client }
  }

  addProviderNote(clientId: string, note: string): void {
    this.repository.saveFollowUp({
      id: createId(),
      clientId,
      note: note.trim(),
      createdAt: new Date().toISOString(),
      createdBy: 'provider',
    })
  }

  addClientUpdate(clientId: string, note: string): void {
    this.repository.saveFollowUp({
      id: createId(),
      clientId,
      note: note.trim(),
      createdAt: new Date().toISOString(),
      createdBy: 'client',
    })
  }

  listClients() {
    return this.repository.listClients()
  }

  listFollowUps(clientId: string) {
    return this.repository.listFollowUps(clientId)
  }

  listClientLinks(clientId: string) {
    return this.repository.listLinksByClient(clientId)
  }
}
