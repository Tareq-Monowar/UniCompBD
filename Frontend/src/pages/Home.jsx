import Hero from '../components/home/Hero'
import QuickStats from '../components/home/QuickStats'
import UpcomingEvents from '../components/home/UpcomingEvents'
import CategorySection from '../components/home/CategorySection'
import WhyUniCompBD from '../components/home/WhyUniCompBD'
import HowItWorks from '../components/home/HowItWorks'
import HomeCTA from '../components/home/HomeCTA'

function Home() {
  return (
    <main>
      <Hero />

      <QuickStats />

      <UpcomingEvents />

      <CategorySection />

      <WhyUniCompBD />

      <HowItWorks />

      <HomeCTA />
    </main>
  )
}

export default Home