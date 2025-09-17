import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Packages from '../components/Packages'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="bg-spotifyBlack text-spotifyWhite">
      <Navbar />
      <Hero />
      <Packages />
      <Footer />
    </div>
  )
}
