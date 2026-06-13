import {
  CompaniesSection,
  CtaSection,
  FeaturedQuestions,
  FeaturesSection,
  Hero,
} from '@/components/home-sections'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CompaniesSection />
      <FeaturedQuestions />
      <FeaturesSection />
      <CtaSection />
    </>
  )
}
