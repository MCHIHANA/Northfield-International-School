import { ArrowRight } from 'lucide-react'

const variants = {
  primary: 'button-primary',
  secondary: 'button-secondary',
  light:
    'inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-navy transition duration-300 hover:-translate-y-0.5 hover:bg-[#f5f3ee]',
  secondaryLight:
    'inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/15',
}

function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
  icon = true,
}) {
  return (
    <a href={href} className={`${variants[variant]} ${className}`.trim()}>
      <span>{children}</span>
      {icon ? <ArrowRight className="h-4 w-4" strokeWidth={2.1} /> : null}
    </a>
  )
}

export default ButtonLink
