import type { PropsWithChildren } from 'react'

interface ButtonProps extends PropsWithChildren {
  type?: 'button' | 'submit'
  variant?: 'primary' | 'secondary'
  onClick?: () => void
}

export function Button({ children, type = 'button', variant = 'primary', onClick }: ButtonProps) {
  const color =
    variant === 'primary'
      ? 'bg-slate-900 text-white hover:bg-slate-700'
      : 'bg-white text-slate-900 ring-1 ring-slate-300 hover:bg-slate-100'

  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition ${color}`}
    >
      {children}
    </button>
  )
}
