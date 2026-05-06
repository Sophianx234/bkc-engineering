import Hero from '@/components/about-hero'
import ContactSection from '@/components/contact-section'
import LocationMap from '@/components/location-maps'
import StatsBanner from '@/components/stats-banner'
import React from 'react'

export default function Page() {
  return (
    <div>
                <Hero title='Contact Us' imageUrl="https://images.pexels.com/photos/4254168/pexels-photo-4254168.jpeg?q=80&w=2000&auto=format&fit=crop"/>
                <StatsBanner/>
                <ContactSection/>
                <LocationMap/>
        
    </div>
  )
}
