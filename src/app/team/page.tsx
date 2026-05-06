import Hero from '@/components/about-hero'
import PartnersSection from '@/components/partnership-section'
import StatsBanner from '@/components/stats-banner'
import Teams from '@/components/teams'
import React from 'react'

export default function Page() {
  return (
    <div>
        <Hero title='Team' imageUrl='https://images.pexels.com/photos/8853539/pexels-photo-8853539.jpeg'/>
        <StatsBanner/>
        <Teams/>
        <PartnersSection/>
    </div>
  )
}
