import { Outlet } from "react-router-dom"
import Categories from "../components/Categories"
import Header from "../components/Header"
import { useState } from "react";
import Footer from "../components/Footer";
import Banner from "../components/Banner";
import { useHandleButton } from "../hooks/useHandleButton";

const bannerData = [
    {
        id: 1,
        title: "Explore All Businesses",
        subTitle: "Searching for a business? Find"
    },
    {
        id: 2,
        title: "Different Categories, Different Businesses",
        subTitle: "Searching for a business? Find"
    },
    {
        id: 3,
        title: "Filter Based on Preference",
        subTitle: "Searching for a business? Find"
    }
]



function Explore() {
    const {uname, setName, email, setEmail, message, setMessage, errors, handleSubmit} = useHandleButton();
    const [filterBy, setFilterBy] = useState("none");

    return (
        <div>
            <Header />
            <Banner bannerData={bannerData} />

            <div className="space-y-10 px-5 lg:px-40">

                <Categories />

                <div className="flex items-center justify-end gap-2 ">
                    <p className="text-right text-md italic">Filter:</p>
                    <select value={filterBy} onChange={(e)=> setFilterBy(e.target.value)} className="p-2 text-md cursor-pointer rounded ring">
                        <option value="none" className="">None</option>
                        <option value="likes" className="">Likes</option>
                        <option value="reviews" className="">Reviews</option>
                        <option value="distance" className="">Distance</option>
                    </select>
                </div>

                <Outlet context={{filterBy}} />

                <div className="flex flex-col gap-10 md:flex-row md:justify-between py-30 "> 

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


            </div>

            <Footer />
            
        </div>
    )
}

export default Explore
