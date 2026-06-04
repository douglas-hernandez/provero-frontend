import type { FormEvent } from 'react'
import { useMemo, useState } from 'react'
import type { WorkflowService } from '../../application/workflowService'
import { Button } from '../atoms/Button'
import { TextArea } from '../atoms/TextArea'
import { FollowUpTimeline } from '../molecules/FollowUpTimeline'

interface ClientPortalProps {
  token: string
  service: WorkflowService
}

export function ClientPortal({ token, service }: ClientPortalProps) {
  const validation = useMemo(() => service.validateAccessLink(token), [service, token])
  const [note, setNote] = useState('')
  const [version, setVersion] = useState(0)

  if (!validation.isValid) {
    return (
      <section className="mx-auto max-w-xl rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
        <h2 className="mb-2 text-lg font-semibold text-rose-700">Enlace no disponible</h2>
        <p className="text-sm text-rose-600">{validation.reason}</p>
      </section>
    )
  }

  const entries = service.listFollowUps(validation.client.id)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()

    if (!note.trim()) {
      return
    }

    service.addClientUpdate(validation.client.id, note)
    setNote('')
    setVersion((current) => current + 1)
  }

  return (
    <section className="mx-auto max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <header>
        <h2 className="text-lg font-semibold text-slate-900">Hola, {validation.client.name}</h2>
        <p className="text-sm text-slate-600">
          Comparte aquí avances con tu proveedor de {validation.client.serviceType.toLowerCase()}.
        </p>
      </header>

      <form onSubmit={onSubmit} className="space-y-2">
        <TextArea
          value={note}
          placeholder="Describe el estado actual del trabajo"
          onChange={(event) => setNote(event.target.value)}
        />
        <Button type="submit">Enviar actualización</Button>
      </form>

      <div key={version}>
        <FollowUpTimeline entries={entries} />
      </div>
    </section>
  )
}
