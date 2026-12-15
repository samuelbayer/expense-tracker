type Props = React.ComponentProps<'input'>

export default function Input({ className = '', ...props }: Props) {
  return <input className={`rounded bg-zinc-950 px-3 py-2 border border-zinc-700 ${className}`} {...props} />
}