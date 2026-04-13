import clsx from 'clsx'

export function GlassCard({ className, children }) {
  return (
    <div className={clsx('glass-card rounded-2xl border border-white/20', className)}>
      {children}
    </div>
  )
}
