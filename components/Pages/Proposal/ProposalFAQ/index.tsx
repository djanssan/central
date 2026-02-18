import { AnimatePresence, motion } from 'framer-motion'
import { FC, useState } from 'react'
import { Container } from '~/components/General/Container'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'Is this a real website?',
    answer: "Yes, we'd be happy to show you the code and how we wrote it.",
  },
  {
    question: 'What are the savings compared to?',
    answer:
      'We treat the price you pay with us compared to our competitors as money saved. Competitors are more expensive because they take longer to get your site up.',
  },
  {
    question: 'What is the cost of maintaining the website?',
    answer: 'The cost is the hosting which is $10 per month.',
  },
  {
    question: 'Will there be an agreement or contract?',
    answer: 'Of course, we do all business through our ABN.',
  },
  {
    question: 'Is this offer really ending in a week?',
    answer:
      'Yes, we are proud of our work and although we made it for you, we are sure someone else would like this design.',
  },
  {
    question: 'What is the difference between hosting and domain?',
    answer:
      'Domain is the cost of having a custom website URL like backyardbarber.shop, while hosting is the cost of keeping the site running.',
  },
  {
    question: 'How is it possible to make this in under 24 hours?',
    answer:
      'We move quickly and have automated a lot of setup processes our competitors still do manually.',
  },
  {
    question: 'Can I change the colours to match my brand?',
    answer: 'Of course, this is complimentary in whatever package you end up choosing.',
  },
  {
    question: 'Can I upgrade my package later?',
    answer:
      'Yes, you can choose Optimal and still get a redesign or any other Premium features later. This will be organised and billed separately.',
  },
  {
    question: 'Who manages the website after the sale is complete?',
    answer: 'We will manage the website, setup and maintenance.',
  },
  {
    question: 'What if I want to change some text or image in half a year?',
    answer:
      "Changing a sentence takes less than 5 minutes to have the changes live. We won't charge you for this.",
  },
  {
    question: 'What if I want significant changes to the website?',
    answer:
      'We would recommend Premium, otherwise we will charge based on our hourly rate (much cheaper than other agencies).',
  },
  {
    question: 'How does the booking system work?',
    answer: 'You and your employees will be able to manage bookings from an admin portal.',
  },
  {
    question: 'Why do SMS notifications cost?',
    answer: 'This is because we use an external provider.',
  },
  {
    question: 'What if I need changes after launch?',
    answer: "We'll handle updates on an hourly basis if they fall outside your package inclusions.",
  },
  {
    question: 'What are the next steps?',
    answer: 'Reach out to us via email or text and we will get back to you ASAP.',
  },
]

const ProposalFAQ: FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="border-t border-mid-grey">
      <Container className="py-[120px]">
        <div className="mx-auto max-w-[800px]">
          <div className="mb-12 text-center">
            <small className="text-caption-caps text-dark-grey">FAQ</small>
            <h2 className="text-display-l mt-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-mid-grey rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-extra-light-grey"
                >
                  <span className="text-subheading pr-4">{faq.question}</span>
                  <motion.span
                    className="text-2xl"
                    animate={{ rotate: openIndex === index ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="border-t border-mid-grey bg-extra-light-grey overflow-hidden"
                    >
                      <div className="px-6 py-6">
                        <p className="text-mid-grey">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ProposalFAQ
