function SectionIntro({ eyebrow, title, description, align = 'left' }) {
  const alignment =
    align === 'center' ? 'mx-auto max-w-3xl text-center items-center' : 'items-start'

  return (
    <div className={`flex flex-col gap-5 ${alignment}`}>
      <span className="eyebrow">{eyebrow}</span>
      <div className="space-y-4">
        <h2 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.9rem] lg:leading-[1.05]">
          {title}
        </h2>
        <p className="max-w-2xl text-base leading-7 sm:text-lg">{description}</p>
      </div>
    </div>
  )
}

export default SectionIntro
