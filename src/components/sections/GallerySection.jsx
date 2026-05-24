import Reveal from '../ui/Reveal'
import SectionIntro from '../ui/SectionIntro'

function GallerySection({ images }) {
  return (
    <section id="gallery" className="section-gap bg-white/55">
      <div className="section-shell">
        <SectionIntro
          eyebrow="Campus Gallery"
          title="A campus experience that feels polished, warm, and academically alive."
          description="Light-filled classrooms, advanced learning spaces, and purposeful co-curricular settings come together to create an environment students are proud to belong to."
        />

        <Reveal delay={0.08} className="mt-14 columns-1 gap-6 md:columns-2 xl:columns-3">
          {images.map((image) => (
            <figure
              key={image.title}
              className="group relative mb-6 overflow-hidden rounded-[28px] bg-brand-mist shadow-card [break-inside:avoid]"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,35,63,0.03),rgba(16,35,63,0.64))]" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-lg font-semibold text-white">{image.title}</p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-white/78">
                  {image.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default GallerySection
