module.exports = {
  trailingSlash: false,
  reactStrictMode: true,
  env: {
    siteDomain: process.env.NEXT_PUBLIC_SITE_DOMAIN,
    siteTitle: process.env.NEXT_PUBLIC_SITE_TITLE,
    siteDescription: process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
    siteURL: process.env.NEXT_PUBLIC_SITE_URL,
    siteImagePreviewURL: process.env.NEXT_PUBLIC_SITE_IMAGE_PREVIEW,
    NEXT_PUBLIC_OFFER_EXPIRY: process.env.NEXT_PUBLIC_OFFER_EXPIRY,
  },

  images: {
    imageSizes: [16, 32, 48, 64],
    deviceSizes: [96, 128, 256, 384, 512, 640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    loader: 'default',
    domains: ['cdn.shopify.com'],
  },

  // async redirects() {
  //   return [
  //     {
  //       source: '/',
  //       destination: '/product/acne-skincare-serum',
  //       permanent: false,
  //     },
  //     {
  //       source: '/product',
  //       destination: '/product/acne-skincare-serum',
  //       permanent: false,
  //     },
  //   ]
  // },

  webpack(config) {
    config.module.rules.push(
      {
        test: /\.(png|jpg|gif|eot|ttf|woff|woff2)$/,
        use: {
          loader: 'url-loader',
          options: {
            limit: 100000,
          },
        },
      },
      {
        test: /\.svg$/,
        use: [{ loader: '@svgr/webpack', options: { titleProp: true } }],
      },
    )

    return config
  },
}
