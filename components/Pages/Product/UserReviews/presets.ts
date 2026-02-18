export const userReviewContent = [
  {
    video: '/img/product/reviews/1.mp4',
    handle: '@tattylomas',
    name: 'Tatty',
    age: 29,
  },
  {
    video: '/img/product/reviews/2.mp4',
    handle: '@ericanicole',
    name: 'Erica',
    age: 34,
  },
  {
    video: '/img/product/reviews/3.mp4',
    handle: '@jennyinsta',
    name: 'Jenny',
    age: 34,
  },
]

export const reviewsSliderSettings = {
  responsive: [
    {
      breakpoint: 9999,
      settings: 'unslick',
    },
    {
      breakpoint: 1023,
      settings: {
        dots: false,
        infinite: false,
        arrows: false,
        speed: 500,
        slidesToScroll: 1,
        slidesToShow: 1,
        draggable: true,
        variableWidth: true,
      },
    },
  ],
}
