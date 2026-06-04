import type { ChangeEventHandler } from 'react'

interface TextAreaProps {
  value: string
  placeholder: string
  onChange: ChangeEventHandler<HTMLTextAreaElement>
}

export function TextArea({ value, placeholder, onChange }: TextAreaProps) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={3}
      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
    />
  )
}
