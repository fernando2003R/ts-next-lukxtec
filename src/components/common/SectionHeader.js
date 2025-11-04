export default function SectionHeader({
  title = 'Título de sección',
  subtitle = '',
  eyebrow = '',
  centered = true,
  className = '',
}) {
  return (
    <section className={`w-full ${className}`}>
      <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${centered ? 'text-center' : 'text-left'}`}>
        {eyebrow && (
          <p className="text-sm font-semibold tracking-wide text-indigo-600 uppercase mb-1">
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-2 text-base sm:text-lg text-gray-600 ${centered ? 'mx-auto max-w-2xl' : ''}`}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}