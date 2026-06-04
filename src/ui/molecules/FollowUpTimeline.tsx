import type { FollowUpEntry } from '../../domain/entities'
import { Badge } from '../atoms/Badge'

interface FollowUpTimelineProps {
  entries: FollowUpEntry[]
}

export function FollowUpTimeline({ entries }: FollowUpTimelineProps) {
  if (!entries.length) {
    return <p className="text-sm text-slate-500">Aún no hay seguimiento registrado.</p>
  }

  return (
    <ul className="space-y-3">
      {entries.map((entry) => (
        <li key={entry.id} className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <Badge>{entry.createdBy === 'provider' ? 'Proveedor' : 'Cliente'}</Badge>
            <span className="text-xs text-slate-500">
              {new Date(entry.createdAt).toLocaleString()}
            </span>
          </div>
          <p className="text-sm text-slate-700">{entry.note}</p>
        </li>
      ))}
    </ul>
  )
}
