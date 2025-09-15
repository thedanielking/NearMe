import EditorsChoice from "../components/EditorsChoice"
import Faq from "../components/Faq"
import Footer from "../components/Footer"
import Header from "../components/Header"
import JustListed from "../components/JustListed"
import Map from "../components/Map"
import Recommended from "../components/Recommended"
import TopUsers from "../components/TopUsers"




function Homepage() {
    return (
    <div className="py-2 relative">
      <Header />
      <Map />
      <main className="space-y-40 lg:px-10 py-20 " >
        <EditorsChoice />
        <JustListed />
        <Recommended />
        <TopUsers />
        <Faq />
      </main>
      <Footer />
    </div>
    )
}

export default Homepage
