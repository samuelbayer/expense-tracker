type Props = React.ComponentProps<'select'>

export default function Select({ className, children, ...props }: Props) {
  return <select className={`rounded bg-zinc-950 px-3 py-2 border border-zinc-700 ${className}`} {...props}>{children}</select>
}