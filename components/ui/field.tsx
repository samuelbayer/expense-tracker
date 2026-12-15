type Props = {
  className?: string
  label: string
  error?: string
  children: React.ReactNode
}

export default function Field({ className = '', label, error, children }: Props) {
  return (
    <label className={`flex flex-col gap-1 text-sm text-zinc-400 ${className}`}>
      {label}
      {children}
      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}
    </label>
  )
}