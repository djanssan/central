import type { DocumentProps } from 'next/document'
import { Head, Html, Main, NextScript } from 'next/document'
import { FC } from 'react'

export const Document: FC<DocumentProps> = () => (
  <Html lang="en">
    <Head />
    <body>
      <Main />
      <NextScript />
    </body>
  </Html>
)

export default Document
