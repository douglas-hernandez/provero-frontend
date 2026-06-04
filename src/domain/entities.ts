export type ServiceType = 'Electricista' | 'Fontanero' | 'General'

export interface Client {
  id: string
  name: string
  serviceType: ServiceType
  createdAt: string
}

export interface FollowUpEntry {
  id: string
  clientId: string
  note: string
  createdAt: string
  createdBy: 'provider' | 'client'
}

export interface AccessLink {
  token: string
  clientId: string
  expiresAt: string
  createdAt: string
}
