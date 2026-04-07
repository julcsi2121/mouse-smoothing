type Props = {
  label: string
  color: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function Toggle({ label, color, checked, onChange }: Props) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span
        className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center transition-colors ${checked ? 'border-transparent' : 'border-gray-300 bg-white'}`}
        style={checked ? { backgroundColor: color } : undefined}
      >
        {checked && (
          <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none">
            <path
              d="M1.5 5l2.5 2.5 4.5-4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  )
}
