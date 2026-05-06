import Hero from '@/components/about-hero'
import CompanySkills from '@/components/company-skills'
import CoreValues from '@/components/core-values'
import PartnersSection from '@/components/partnership-section'
import StatsBanner from '@/components/stats-banner'
import StrategicChoice from '@/components/strategic-choice'
import TeamSection from '@/components/team'
import Teams from '@/components/teams'
import WhyChooseUs from '@/components/why-choose-us'

export default function page() {
  return (
    <div>
        <Hero title='About Us' imageUrl="https://images.pexels.com/photos/4254168/pexels-photo-4254168.jpeg?q=80&w=2000&auto=format&fit=crop"/>
        <StatsBanner/>
        <StrategicChoice/>
        <WhyChooseUs/>
        <CoreValues/>
        <Teams/>
        <PartnersSection/>
        <CompanySkills/>
    </div>
  )
}
