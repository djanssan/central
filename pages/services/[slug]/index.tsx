import { GetStaticPaths, GetStaticProps } from 'next'
import { FC } from 'react'
import { ParallaxProvider } from 'react-scroll-parallax'
import { serviceContent } from '~/components/Pages/Services/presets'
import ServicesPostHeader from '~/components/Pages/Services/Template/Header'
import { SEO } from '~/components/SEO'
import { services } from '~/config/business'

interface ServicesTemplatePageProps {
  slug: string
}

const ServicesTemplatePage: FC<ServicesTemplatePageProps> = ({ slug }) => {
  const content = serviceContent[slug]
  
  return (
    <ParallaxProvider>
      <SEO title={content.title} />
      <ServicesPostHeader 
        subheading={content.subheading}
        title={content.title}
        description={content.description}
        imageCaption={content.imageCaption}
      />
    
    </ParallaxProvider>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  const hasAdvancedServices = process.env.NEXT_PUBLIC_ADVANCED_SERVICES === 'TRUE'
  
  const paths = hasAdvancedServices 
    ? services.map(service => ({
        params: {
          slug: service.slug,
        },
      }))
    : []
  
  return {
    paths,
    fallback: false,
  }
}

export const getStaticProps: GetStaticProps = async ({
  params: { slug },
}: {
  params: {
    slug: string
  }
}) => {
  return {
    props: {
      slug,
    },
  }
}

export default ServicesTemplatePage
