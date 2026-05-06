import Hero from '@/components/about-hero'
import Services from '@/components/services'
import StatsBanner from '@/components/stats-banner'

export default function Page() {
  return (
    <div>
                <Hero title='Services' imageUrl="https://images.pexels.com/photos/4254161/pexels-photo-4254161.jpeg?q=80&w=2000&auto=format&fit=crop"/>
        <StatsBanner/>
        <Services/>
    </div>
  )
}
