import Head from 'next/head'
import { useRouter } from 'next/router'
import { FC } from 'react'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  author?: string
  publishedTime?: string
}

export const SEO: FC<SEOProps> = ({ title, description, image, author, publishedTime }) => {
  const router = useRouter()
  const siteURL = process.env.siteURL

  const siteDomain = process.env.siteDomain
  const metaTitle = !!title ? `${title} | ${process.env.siteTitle}` : process.env.siteTitle
  const metaDescription = description || process.env.siteDescription
  const imagePreview = image
    ? image.includes('https://')
      ? image
      : `${process.env.siteURL}${image}`
    : `${process.env.siteURL}${image || process.env.siteImagePreviewURL}`

  return (
    <Head>
      <meta charSet="utf-8" />
      <meta
        httpEquiv="X-UA-Compatible"
        content="IE=edge"
      />
      <meta
        property="title"
        content={metaTitle}
      />
      <meta
        name="description"
        content={metaDescription}
      />
      {publishedTime && (
        <meta
          name="publish_date"
          property="og:publish_date"
          content={publishedTime}
        />
      )}
      {author && (
        <meta
          name="author"
          content={author}
        />
      )}
      <link
        href="/img/logos/logo.png"
        rel="icon"
      />

      {/* Open Graph */}
      <meta
        property="og:title"
        content={metaTitle}
        key="ogtitle"
      />
      <meta
        name="image"
        property="og:image"
        content={imagePreview}
        key="ogimage"
      />
      <meta
        property="og:site_name"
        content={process.env.siteTitle}
        key="ogsitename"
      />
      <meta
        property="og:description"
        content={metaDescription}
        key="ogdesc"
      />
      <meta
        property="og:type"
        content="website"
      />

      {/* <!-- Facebook Meta Tags --> */}
      <meta
        property="og:url"
        content={`${siteURL}${router.pathname}`}
      />

      {/* <!-- Twitter Meta Tags --> */}
      <meta
        property="twitter:domain"
        content={siteDomain}
      />
      <meta
        property="twitter:url"
        content={siteURL}
      />
      <meta
        name="twitter:card"
        content="summary_large_image"
      />
      <meta
        name="twitter:title"
        content={metaTitle}
      />
      <meta
        name="twitter:description"
        content={metaDescription}
      />
      <meta
        name="twitter:image"
        content={imagePreview}
      />

      {/* Tab theme colour */}
      <meta
        name="theme-color"
        content="#2E2E2E"
      />

      <title>{metaTitle}</title>
    </Head>
  )
}
