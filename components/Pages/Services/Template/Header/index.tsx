import { FC } from 'react'
import { IoIosArrowDropleft } from 'react-icons/io'
import { Parallax } from 'react-scroll-parallax'
import { Container } from '~/components/General/Container'
import { OptimisedImage } from '~/components/General/OptimisedImage'
import { PageLink } from '~/components/General/PageLink'
import SectionTitleBlock from '~/components/Pages/CategoryTemplate/SectionTitleBlock'

interface ServicesPostHeaderProps {
  subheading: string
  title: string
  description: string
  imageCaption: string
}

const ServicesPostHeader: FC<ServicesPostHeaderProps> = ({ subheading, title, description, imageCaption }) => {
  return (
    <section className="border-b bg-extra-light-grey">
      <Container className="pb-[150px] pt-[100px]">
        <div className="mx-auto flex max-w-[1130px] items-center gap-x-20">
          <div>
            <PageLink href="/services" className="mb-6 inline-flex items-center gap-2 text-sm text-mid-grey hover:text-black transition-colors">
              {(IoIosArrowDropleft as any)({ size: 32 })}
             SERVICES
            </PageLink>
            <SectionTitleBlock
              subheading={subheading}
              title={title}
              description={description}
              className="mb-4"
            />
          </div>
          <div className="relative h-[557px] w-full max-w-[672px] overflow-hidden rounded-2xl">
            <Parallax translateY={[0, -40]}>
              <OptimisedImage
                src="/img/research/template/header.jpg"
                alt=""
                layout="cover"
                className="h-full w-full"
              />
            </Parallax>
            <div className="absolute inset-0 flex items-end justify-center p-4 text-center text-white">
              <p className="max-w-[460px]">
                {imageCaption}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ServicesPostHeader
