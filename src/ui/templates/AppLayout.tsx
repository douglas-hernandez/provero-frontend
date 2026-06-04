import type { PropsWithChildren } from 'react'

export function AppLayout({ children }: PropsWithChildren) {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900">
      <div className="mx-auto mb-6 max-w-6xl">
        <h1 className="text-2xl font-bold">Provero Frontend</h1>
        <p className="text-sm text-slate-600">
          Seguimiento de clientes para proveedores de servicios con enlaces únicos de 24 horas.
        </p>
      </div>
      <div className="mx-auto max-w-6xl">{children}</div>
    </main>
  )
}
