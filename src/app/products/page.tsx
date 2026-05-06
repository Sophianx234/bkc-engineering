import Hero from '@/components/about-hero'
import RecentProducts from '@/components/recent-products'
import StatsBanner from '@/components/stats-banner'
import React from 'react'

export default function Page() {
  return (
    <div>
                <Hero title='Our Products' imageUrl="https://images.pexels.com/photos/8853534/pexels-photo-8853534.jpeg?q=80&w=2000&auto=format&fit=crop"/>
                <StatsBanner/>
                <RecentProducts/>
        
    </div>
  )
}
