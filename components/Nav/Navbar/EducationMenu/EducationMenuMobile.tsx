import { FC } from 'react'
import { OutgoingLink } from '~/components/General/OutgoingLink'
import { educationLinks } from '~/components/Nav/Navbar/EducationMenu/presets'

const EducationMenuMobile: FC = () => (
  <div className="w-full border-t border-t-black">
    <ul className="flex w-full flex-col">
      {educationLinks.map(({ label, href }, i) => (
        <li
          key={label}
          className="border-b border-black last:border-b-0"
        >
          <OutgoingLink
            href={href}
            className="group/link flex flex-col items-start p-5"
          >
            <small className="text-sm uppercase leading-6">FEATURED</small>
            <h2 className="max-w-[375px] text-[25px] leading-[30px]">{label}</h2>
          </OutgoingLink>
        </li>
      ))}
    </ul>
  </div>
)

export default EducationMenuMobile
