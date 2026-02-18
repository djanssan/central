import { Fragment } from 'react'
import { Container } from '~/components/General/Container'
import { OutgoingLink } from '~/components/General/OutgoingLink'
import { footerColumns } from '~/components/Nav/Footer/presets'

const Footer = () => {
  return (
    <>
      <Spacer />
      <footer className="fixed bottom-0 left-0 w-full overflow-hidden bg-extra-light-grey">
        <Container className="text-caption py-6 sm:py-8 lg:py-10 text-mid-grey w-full">
          <h4 className="text-caption-bold mb-2 text-base sm:text-lg">
            {process.env.NEXT_PUBLIC_SITE_TITLE_UPPERCASE === 'TRUE'
              ? process.env.NEXT_PUBLIC_SITE_TITLE?.toUpperCase()
              : process.env.NEXT_PUBLIC_SITE_TITLE}
          </h4>
          <div className="flex flex-col items-start gap-y-8 py-3 md:[align-items:unset] lg:flex-row lg:justify-between lg:gap-x-4">
            <LeftColumn />
            <RightColumn />
          </div>
          <BottomBar />
        </Container>
      </footer>
    </>
  )
}

const Spacer = () => (
  <div className="pointer-events-none h-[324px] min-[634px]:h-[356px] min-[744px]:h-[367px] min-[824px]:h-[320px] min-[840px]:h-[356px] min-[1020px]:h-[320px] min-[1028px]:h-[260px]" />
)

const LeftColumn = () => {
  const placeId = process.env.NEXT_PUBLIC_PLACEID

  const handleAddressClick = () => {
    if (placeId) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('place_id:' + placeId)}&query_place_id=${placeId}`, '_blank')
    }
  }

  return (
    <div className="flex flex-col items-start gap-y-3 sm:gap-y-4 text-xs sm:text-sm w-full lg:w-auto break-words">
      <button
        onClick={handleAddressClick}
        className="break-words text-left hover:underline cursor-pointer"
      >
        {process.env.NEXT_PUBLIC_BUSINESS_ADDRESS}
      </button>
      <a
        href={`tel:${process.env.NEXT_PUBLIC_BUSINESS_PHONE}`}
        className="break-words hover:underline"
      >
        {process.env.NEXT_PUBLIC_BUSINESS_PHONE}
      </a>
      <span className="break-words">{process.env.NEXT_PUBLIC_BUSINESS_EMAIL}</span>
    </div>
  )
}

const RightColumn = () => (
  <div className="grid grid-cols-2 gap-x-6 sm:gap-x-8 md:gap-x-12 lg:gap-x-16 gap-y-4 sm:gap-y-6 w-full lg:w-auto break-words">
    {footerColumns.map(({ items }, i) => (
      <div
        key={i}
        className="w-full break-words"
      >
        <div className="flex flex-col items-start gap-y-2 text-xs sm:text-sm break-words">
          {items.map((item, i) => (
            <Fragment key={i}>{item}</Fragment>
          ))}
        </div>
      </div>
    ))}
  </div>
)

const BottomBar = () => (
  <div className="flex items-end justify-between gap-x-4 mt-8 sm:mt-10 lg:mt-12 w-full">
    <span></span>
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-x-1 text-xs sm:text-sm break-words">
      <span>Produced by</span>
      <OutgoingLink href="https://lancaster-digital.com">
        <p className="font-extrabold">LANCASTER DIGITAL</p>
      </OutgoingLink>
    </div>
  </div>
)
export default Footer
