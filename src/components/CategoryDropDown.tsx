import type { ChangeEvent } from "react"

export interface DropdownOption {
  key: string | number
  label: string
  value: string
}

interface DropdownProps {
  name: string
  options: DropdownOption[]
  value: string
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void
}



export function Dropdown({ name, options, value, onChange }: DropdownProps) {
  return (
    <select
      name={name}
      value={value}
      onChange={(e) => onChange(e)}
    >
      {options.map((option) => (
        <option key={option.key} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
