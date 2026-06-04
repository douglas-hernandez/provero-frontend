import type { ChangeEvent, FormEvent } from 'react'
import { useMemo, useState } from 'react'
import type { Client, ServiceType } from '../../domain/entities'
import type { WorkflowService } from '../../application/workflowService'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'
import { TextArea } from '../atoms/TextArea'
import { FollowUpTimeline } from '../molecules/FollowUpTimeline'

interface ProviderDashboardProps {
  service: WorkflowService
}

const serviceOptions: ServiceType[] = ['Electricista', 'Fontanero', 'General']

export function ProviderDashboard({ service }: ProviderDashboardProps) {
  const [name, setName] = useState('')
  const [serviceType, setServiceType] = useState<ServiceType>('Electricista')
  const [clients, setClients] = useState<Client[]>(() => service.listClients())
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [generatedLinks, setGeneratedLinks] = useState<Record<string, string>>({})

  const sortedClients = useMemo(
    () => [...clients].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)),
    [clients],
  )

  const refreshClients = () => {
    setClients(service.listClients())
  }

  const onCreateClient = (event: FormEvent) => {
    event.preventDefault()

    if (!name.trim()) {
      return
    }

    service.createClient(name, serviceType)
    setName('')
    refreshClients()
  }

  const onCreateLink = (clientId: string) => {
    const link = service.createAccessLink(clientId)
    const url = `${window.location.origin}?access=${encodeURIComponent(link.token)}`

    setGeneratedLinks((current) => ({ ...current, [clientId]: url }))
  }

  const onAddFollowUp = (clientId: string) => {
    const note = (notes[clientId] ?? '').trim()
    if (!note) {
      return
    }

    service.addProviderNote(clientId, note)
    setNotes((current) => ({ ...current, [clientId]: '' }))
    refreshClients()
  }

  const onNoteChange = (clientId: string, event: ChangeEvent<HTMLTextAreaElement>) => {
    setNotes((current) => ({ ...current, [clientId]: event.target.value }))
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Nuevo cliente</h2>
        <form className="space-y-3" onSubmit={onCreateClient}>
          <Input
            value={name}
            placeholder="Nombre del cliente"
            onChange={(event) => setName(event.target.value)}
          />
          <label className="block text-sm text-slate-600">
            Servicio
            <select
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              value={serviceType}
              onChange={(event) => setServiceType(event.target.value as ServiceType)}
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <Button type="submit">Registrar cliente</Button>
        </form>
      </section>

      <section className="space-y-4">
        {sortedClients.map((client) => {
          const entries = service.listFollowUps(client.id)
          const latestLink = service.listClientLinks(client.id)[0]

          return (
            <article key={client.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{client.name}</h3>
                  <p className="text-sm text-slate-600">{client.serviceType}</p>
                </div>
                <Button variant="secondary" onClick={() => onCreateLink(client.id)}>
                  Generar enlace 24h
                </Button>
              </div>

              {generatedLinks[client.id] && (
                <p className="mb-3 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700">
                  Enlace único: {generatedLinks[client.id]}
                </p>
              )}

              {latestLink && (
                <p className="mb-3 text-xs text-slate-500">
                  Último enlace expira: {new Date(latestLink.expiresAt).toLocaleString()}
                </p>
              )}

              <div className="mb-4">
                <TextArea
                  value={notes[client.id] ?? ''}
                  placeholder="Agregar nota de seguimiento"
                  onChange={(event) => onNoteChange(client.id, event)}
                />
                <div className="mt-2">
                  <Button onClick={() => onAddFollowUp(client.id)}>Guardar seguimiento</Button>
                </div>
              </div>

              <FollowUpTimeline entries={entries} />
            </article>
          )
        })}
      </section>
    </div>
  )
}
