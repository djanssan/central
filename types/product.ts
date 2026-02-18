export interface ShopifyProductByHandleResponse {
  productByHandle: Product
}

export interface ProductResponse {
  node: Product
}

// Product Details export interface
export interface Product {
  id: string
  title: string
  handle: string
  descriptionHtml: string
  images: ImageConnection
  tags: string[]
  options: ProductOption[]
  variants: VariantConnection

  // Subscription plans
  sellingPlanGroups: SellingPlanGroupConnection

  // Media including images and videos
  media: MediaConnection

  // Metafields
  estimatedUsePeriod: Metafield
  sellingPoints: Metafield
  productBenefits: Metafield
  ingredients: Metafield
  whatDoesItDo: Metafield
  howToUse: Metafield
  whatToExpectBlock?: Metafield
  whatToExpectSteps?: Metafield
  uniqueToBiomiqBlock?: Metafield
  uniqueToBiomiqPoints?: Metafield
  typicalUsage: MetafieldWithImageReferences
  resultsTimelineText: Metafield
  resultsTimelineImages: MetafieldWithImageReferences
  mainTestimonialImage: MetafieldWithImageReference
  mainTestimonialContent: Metafield
  testimonials: Metafield
  productRange: Metafield
  productRangeUrl: MetafieldWithImageReference
  blogUrl: MetafieldWithImageReference
  learnMoreUrl: MetafieldWithImageReference
  dosageAndStorage?: Metafield
}

export interface Testimonial {
  quote: string
  author: string
  age: number
}

// START SELLING PLANS
export interface SellingPlanGroupConnection {
  edges: SellingPlanGroupEdge[]
}

export interface SellingPlanGroupEdge {
  node: SellingPlanGroup
}

export interface SellingPlanGroup {
  name: string
  sellingPlans: SellingPlanConnection
}

export interface SellingPlanConnection {
  edges: SellingPlanEdge[]
}

export interface SellingPlanEdge {
  node: SellingPlan
}

export interface SellingPlan {
  id: string
  name: string
  options: SellingPlanOption[]
}

export interface SellingPlanOption {
  name: string
  value: string
}
// END SELLING PLANS

export interface MetafieldWithImageReference extends Metafield {
  reference: {
    image: {
      originalSrc: string
    }
  }
}

export interface MetafieldWithImageReferences extends Metafield {
  references: {
    nodes: {
      image: {
        originalSrc: string
      }
    }[]
  }
}

// Media Connection Interface
export interface MediaConnection {
  edges: MediaEdge[]
}

// Media Edge Interface
export interface MediaEdge {
  node: Media
}

// Media Interface (Union Type)
export type Media = MediaImage | Video

// Media Image Interface
export interface MediaImage {
  id: string
  originalSrc: string
  altText: string | null
  height: number
  width: number
}

// Video Interface
export interface Video {
  id: string
  sources: VideoSource[]
}

// Video Source Interface
export interface VideoSource {
  url: string
  mimeType: string
  format: string
  height: number
  width: number
}

// Image Connection export interface
export interface ImageConnection {
  edges: ImageEdge[]
}

// Image Edge export interface
export interface ImageEdge {
  node: ProductImage
}

// Product Image export interface
export interface ProductImage {
  id: string
  originalSrc: string
  height: number
  width: number
  altText: string | null
}

// Product Option export interface
export interface ProductOption {
  name: string
  values: string[]
}

// Variant Connection export interface
export interface VariantConnection {
  edges: VariantEdge[]
}

// Variant Edge export interface
export interface VariantEdge {
  node: ProductVariant
}

// Product Variant export interface
export interface ProductVariant {
  id: string
  title: string
  price: Price
  sku: string
  compareAtPrice: Price | null // Nullable if compareAtPrice is not set
  quantityAvailable: number
  image: ProductImage
}

// Price export interface
export interface Price {
  amount: string
  currencyCode: string
}

// Metafield export interface
export interface Metafield {
  value: string // Assuming all metafields are type of string
  // valueType has been omitted, but it could be added as `valueType?: string;` if needed.
}
