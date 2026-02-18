import cx from 'classnames'
import { FC } from 'react'
import { Container } from '~/components/General/Container'
import { OptimisedImage } from '~/components/General/OptimisedImage'
import { OutgoingLink } from '~/components/General/OutgoingLink'
import { educationLinks } from '~/components/Nav/Navbar/EducationMenu/presets'

interface EducationMenuProps {
  isVisible: boolean
}

const EducationMenu: FC<EducationMenuProps> = ({ isVisible }) => (
  <div
    className={cx(
      'pointer-events-none absolute left-0 top-[calc(100%+1px)] z-50 hidden w-full translate-y-2 transform-gpu bg-white pb-4 pt-5 opacity-0 transition-[transform,opacity] duration-500 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 xl:block 2xl:border-b',
      {
        'pointer-events-none translate-y-2 opacity-0': !isVisible,
      }
    )}
  >
    <Container className="xxs:max-w-[1700px]">
      <ul className="grid w-full grid-cols-3 gap-x-4">
        {educationLinks.map(({ label, image, href }, i) => (
          <li key={label}>
            <OutgoingLink
              href={href}
              className="group/link flex h-full flex-col items-start"
            >
              <img
                src="/img/icons/general.svg"
                alt="General"
                className="mb-2 size-[11px]"
              />
              <small className="text-base uppercase leading-7">FEATURED</small>
              <h4 className="education-title-preview mb-10 text-[25px] leading-[35px] decoration-mid-grey decoration-[1.5px] underline-offset-8 group-hover/link:underline 2xl:mb-20 2xl:max-w-[400px] 2xl:text-[30px] 2xl:leading-10">
                {label}
              </h4>
              <div className="flex w-full flex-grow items-end">
                <OptimisedImage
                  src={image}
                  alt={label}
                  layout="cover"
                  imgClassName="max-w-full xxs:transition-[transform,opacity] ease-out group-hover/link:-rotate-[2deg] group-hover/link:scale-110 xxs:duration-500"
                  className="h-[270px] w-full max-w-full overflow-hidden 2xl:h-[392px]"
                />
              </div>
            </OutgoingLink>
          </li>
        ))}
      </ul>
    </Container>
  </div>
)

export default EducationMenu
