import type { ChangeEventHandler } from 'react'

interface InputProps {
  value: string
  placeholder: string
  onChange: ChangeEventHandler<HTMLInputElement>
}

export function Input({ value, placeholder, onChange }: InputProps) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
    />
  )
}
