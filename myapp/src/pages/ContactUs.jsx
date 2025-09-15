import Banner from "../components/Banner"
import Footer from "../components/Footer";
import Header from "../components/Header"
import { useHandleButton } from "../hooks/useHandleButton";
import "leaflet/dist/leaflet.css";
import { Marker, MapContainer, TileLayer, Popup } from "react-leaflet";



const bannerData = [
    {
        id: 1,
        title: "Contact Us",
        subTitle: "Have any issues? Contact"
    },
    {
        id: 2,
        title: "Send A Message",
        subTitle: "Reach out to "
    },
    {
        id: 3,
        title: "Visit Us",
        subTitle: "Your problems are our priorities at"
    }
]

function ContactUs() {
    const {uname, setName, email, setEmail, message, setMessage, errors, handleSubmit} = useHandleButton();
    const lat =4.7356
    const lng = 3.6577
    const rating = 4.3 
    const name = "NearMe"

    return (
        <div className="">
            <Header />
            <Banner bannerData={bannerData} />

            <section className="space-y-40 px-5 lg:px-40 py-40">

              <div className="flex flex-col gap-10 md:flex-row md:justify-between "> 

                <div className="ring ring-[var(--clr--secondary--100)] rounded p-6 space-y-4 md:w-full">
                    <h2 className="text-xl font-semibold">
                        Need More Information?
                        <br />Get in Touch
                    </h2>
                    <p>Contact us today for tailored marketing strategies and expert advice. We're eager to help your business grow!</p>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-start gap-2">
                            <img src="../call-outline.svg" alt="call" width={20} />
                            <div>
                                <p className="font-semibold">Phone Number </p>
                                <p>+234 60989856</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <img src="../mail-outline.svg" alt="call" width={20} />
                            <div>
                                <p className="font-semibold">Email Address </p>
                                <p>info@near.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <img src="../location-outline.svg" alt="call" width={20} />
                            <div>
                                <p className="font-semibold">Office Location</p>
                                <p>Off NTA road, Port Harcourt, Rivers State.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <form className="grid gap-4 md:w-full">                      
                <div className="flex flex-col md:flex-row md:justify-between gap-3">
                    <div className="flex flex-col gap-2 w-full">
                        <label className="font-bold" htmlFor="name">
                            Name
                            <span className="text-[var(--clr--primary--200)]">*</span>
                        </label>
                        <input type="text" placeholder="John Doe" className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400" value={uname} onChange={(e)=>setName(e.target.value)} />
                        {errors && <span className="text-[var(--clr--primary--200)]">{errors.uname}</span>}
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                        <label className="font-bold" htmlFor="email">
                            Email
                            <span className="text-[var(--clr--primary--200)]">*</span>
                        </label>
                        <input type="text" placeholder="JohnDoe@gmail.com" className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400" value={email} onChange={(e)=>setEmail(e.target.value)} />
                        {errors && <span className="text-[var(--clr--primary--200)]">{errors.email}</span>}
                    </div>
                </div>
                <div className="flex flex-col gap-2 w-full">
                    <label className="font-bold" htmlFor="message">
                        Message
                        <span className="text-[var(--clr--primary--200)]">*</span>
                    </label>
                    <textarea placeholder="Write here..." className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400" value={message} onChange={(e)=> setMessage(e.target.value)}></textarea>
                    {errors && <span className="text-[var(--clr--primary--200)]">{errors.message}</span>} 
                </div>                       
                <button type="submit" className="bg-[var(--clr--secondary--100)] w-fit p-3 rounded text-white text-lg shadow-md cursor-pointer hover:shadow-lg transition-all duration-200 ease-in-out hover:-translate-y-2" onClick={handleSubmit} >
                    Send Message
                </button>
            </form>

           </div> 


           <div className="h-[200px] lg:h-[400px] bg-[var(--clr--secondary--100)] m-auto">
              <MapContainer center={[lat,lng]} zoom={7} scrollWheelZoom={true} className="w-screen">
                      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"/>
                       <Marker position={[lat , lng]}>
                            <Popup className="bg-red-300">
                               <div className="flex gap-2 text-[10px]">
                                 <p>{rating} Rating</p>
                                <p className="font-bold">{name}</p>
                               </div>
                            </Popup>
                       </Marker>
                </MapContainer>
            </div>

            </section>

            <Footer />

        </div>
    )
}

export default ContactUs
