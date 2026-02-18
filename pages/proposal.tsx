import { FC } from 'react'
import LancasterDigital from '~/components/Pages/Home/LancasterDigital'
import NextSteps from '~/components/Pages/Proposal/NextSteps'
import PricingPlans from '~/components/Pages/Proposal/PricingPlans'
import ProposalFAQ from '~/components/Pages/Proposal/ProposalFAQ'
import ReadyToStart from '~/components/Pages/Proposal/ReadyToStart'
import { SEO } from '~/components/SEO'

const ProposalPage: FC = () => {
  return (
    <>
      <SEO title="Proposal" />
      <LancasterDigital />
      <PricingPlans />
      <NextSteps />
      <ProposalFAQ />
      <ReadyToStart />
    </>
  )
}

export default ProposalPage
