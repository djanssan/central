import { FC } from 'react'
import { Container } from '~/components/General/Container'
import { ContactForm } from '~/components/Nav/Footer/ContactForm'
import SectionTitleBlock from '~/components/Pages/CategoryTemplate/SectionTitleBlock'
import { formFields } from '~/components/Pages/Contact/Header/presets'

const ContactHeader: FC = () => {
  return (
    <section
      id="contact-form"
      className="border-t border-mid-grey"
    >
      <Container className="py-[80px]">
        <div className="mx-auto flex w-full max-w-[1132px] flex-col md:flex-row justify-between gap-y-8 md:gap-x-[100px]">
          {/* LEFT SIDE */}
          <div className="flex md:min-w-[380px] flex-1 flex-col justify-between">
            <SectionTitleBlock
              subheading="Get in touch"
              title="Contact Us"
              description="Got a burning question? Or something else entirely? Reach out and ask."
            />
            <div className="pt-8 md:pt-0">
              <p className="text-sm uppercase tracking-wider mb-2 opacity-60">Call us</p>
              <a
                href={`tel:${process.env.NEXT_PUBLIC_BUSINESS_PHONE}`}
                className="inline-block px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition-all text-lg font-medium"
              >
                {process.env.NEXT_PUBLIC_BUSINESS_PHONE}
              </a>
            </div>
          </div>
          {/* RIGHT SIDE */}
          <div className="w-full">
            <ContactForm formFields={formFields} />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ContactHeader
