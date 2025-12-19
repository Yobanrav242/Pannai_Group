import AnnouncementsSection from "./components/AnnouncementsSection"
import Footer from "./components/Footer"
import Header from "./components/Header"
import HeroSlider from "./components/HeroSlider"
import MarqueeAnnouncements from "./components/MarqueeAnnouncements"
import SchoolsSection from "./components/SchoolsSection"


function App() {
  return (
    <>
    <Header />
    <HeroSlider />
    <MarqueeAnnouncements />
    <SchoolsSection/>
    <AnnouncementsSection />
    <Footer />
    </>
  )
}

export default App
