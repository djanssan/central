import { FC } from 'react'
import { Container } from '~/components/General/Container'
import { OptimisedImage } from '~/components/General/OptimisedImage'
import { SEO } from '~/components/SEO'

const imageCount = Number(process.env.NEXT_PUBLIC_GALLERY_IMAGE_COUNT) || 18

const galleryImages = Array.from({ length: imageCount }, (_, i) => ({
  src: `/img/_google/facebook${i + 1}.png`,
  alt: `Gallery image ${i + 1}`,
}))

const GalleryPage: FC = () => {
  return (
    <>
      <SEO title="Gallery" />
      <section className="border-t border-mid-grey">
        <Container className="py-[120px]">
          <div className="mb-[60px]">
            <small className="text-caption-caps text-dark-grey">OUR GALLERY</small>
            <h1 className="text-display-l mt-4">Look at our cuts</h1>
            <p className="text-subheading mt-4 max-w-[648px]">
              See the fresh cuts and styles our clients are rocking. Real cuts, real style, real
              confidence.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image, i) => (
              <div
                key={i}
                className="relative h-[400px] overflow-hidden rounded-lg"
              >
                <OptimisedImage
                  src={image.src}
                  alt={image.alt}
                  layout="cover"
                  className="h-full w-full"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

export default GalleryPage
