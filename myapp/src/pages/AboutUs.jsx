import { useHandleButton } from "../hooks/useHandleButton";

import Banner from "../components/Banner"
import Footer from "../components/Footer"
import Header from "../components/Header"
const bannerData = [
    {
        id: 1,
        title: "About Us",
        subTitle: "Get to know"
    },
    {
        id: 2,
        title: "About Us",
        subTitle: "Why choose us? Find about"
    },
    {
        id: 3,
        title: "About Us",
        subTitle: "What people say about"
    }
]

function AboutUs() {
    const {uname, setName, email, setEmail, message, setMessage, errors, handleSubmit} = useHandleButton();

    return (
        <div className="">
            <Header />
            <Banner bannerData={bannerData} />

            <div className="space-y-40 px-5 lg:px-40 py-40 ">
                <section className="flex flex-col lg:flex-row gap-5 lg:gap-10">
                    <div className=" w-full rounded overflow-hidden lg:flex-3">
                        <img src="../user2.jpg" alt="nearme" className="w-full object-cover"/>
                    </div>
                    <div className="space-y-2 flex-3">
                        <p className="uppercase text-sm">who we are</p>
                        <h2 className="text-2xl font-semibold">We Work for Your Incredible Success</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. At itaque veniam facere tenetur eligendi pariatur, voluptatibus.</p>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique reprehenderit quibusdam ea soluta nisi doloremque possimus fuga fugit enim officiis nihil velit nemo adipisci porro cupiditate expedita omnis, neque distinctio! Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit, voluptas atque laboriosam nesciunt cupiditate saepe consequuntur, alias in maxime repellendus repudiandae assumenda. Blanditiis odio facere aliquid nemo amet dolores ex!</p>
                        <ul className="space-y-2">
                            <li className="flex gap-2 items-center">
                                <img src="checkmark-outline.svg" width={20} alt="check" />
                                <p>Lorem ipsum dolor sit amet consectetur</p>
                            </li>
                            <li className="flex gap-2 items-center">
                                <img src="checkmark-outline.svg" width={20} alt="check" />
                                <p>Lorem ipsum dolor sit amet consectetur</p>
                            </li>
                            <li className="flex gap-2 items-center">
                                <img src="checkmark-outline.svg" width={20} alt="check" />
                                <p>Lorem ipsum dolor sit amet consectetur</p>
                            </li>
                            <li className="flex gap-2 items-center">
                                <img src="checkmark-outline.svg" width={20} alt="check" />
                                <p>Lorem ipsum dolor sit amet consectetur</p>
                            </li>
                            <li className="flex gap-2 items-center">
                                <img src="checkmark-outline.svg" width={20} alt="check" />
                                <p>Lorem ipsum dolor sit amet consectetur</p>
                            </li>
                        </ul>
                    </div> 
                </section>
                
                <section className="space-y-10">

                    <div className="text-center">
                        <h2 className="text-2xl font-semibold">Why Choose Us?</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium perspiciatis, quasi fugit placeat.</p>
                    </div>

                    <div className="grid grid-cols-1 place-items-center gap-10 md:grid-cols-2 lg:grid-cols-3">

                        <div className="flex flex-col items-center gap-2 ring ring-[var(--clr--neutral--100)] rounded px-3 w-fit py-8 shadow-sm">
                            <img src="newspaper-outline.svg" alt="icon" width={50} />
                            <h3 className="font-semibold text-lg text-[var(--clr--secondary--100)] ">High Quality Products</h3>
                            <p className="text-center text-sm text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Gorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat suscipit repudiandae iusto, sit corrupti non, eius sint laborum unde eligendi numquam nisi ex animi quia quam placeat! Quos, nihil cumque.</p>
                        </div>

                        <div className="flex flex-col items-center gap-2 ring ring-[var(--clr--neutral--100)] rounded px-3 w-fit py-8 shadow-sm">
                            <img src="newspaper-outline.svg" alt="icon" width={50} />
                            <h3 className="font-semibold text-lg text-[var(--clr--secondary--100)] ">Creator's Royalty</h3>
                            <p className="text-center text-sm text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Gorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat suscipit repudiandae iusto, sit corrupti non, eius sint laborum unde eligendi numquam nisi ex animi quia quam placeat! Quos, nihil cumque.</p>
                        </div>

                        <div className="flex flex-col items-center gap-2 ring ring-[var(--clr--neutral--100)] rounded px-3 w-fit py-8 shadow-sm">
                            <img src="newspaper-outline.svg" alt="icon" width={50} />
                            <h3 className="font-semibold text-lg text-[var(--clr--secondary--100)] ">Top Class Product Price</h3>
                            <p className="text-center text-sm text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Gorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat suscipit repudiandae iusto, sit corrupti non, eius sint laborum unde eligendi numquam nisi ex animi quia quam placeat! Quos, nihil cumque.</p>
                        </div>

                        <div className="flex flex-col items-center gap-2 ring ring-[var(--clr--neutral--100)] rounded px-3 w-fit py-8 shadow-sm">
                            <img src="newspaper-outline.svg" alt="icon" width={50} />
                            <h3 className="font-semibold text-lg text-[var(--clr--secondary--100)] ">Support Multiple Currency</h3>
                            <p className="text-center text-sm text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Gorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat suscipit repudiandae iusto, sit corrupti non, eius sint laborum unde eligendi numquam nisi ex animi quia quam placeat! Quos, nihil cumque.</p>
                        </div>

                        <div className="flex flex-col items-center gap-2 ring ring-[var(--clr--neutral--100)] rounded px-3 w-fit py-8 shadow-sm">
                            <img src="newspaper-outline.svg" alt="icon" width={50} />
                            <h3 className="font-semibold text-lg text-[var(--clr--secondary--100)] ">Show All Bidders History</h3>
                            <p className="text-center text-sm text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Gorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat suscipit repudiandae iusto, sit corrupti non, eius sint laborum unde eligendi numquam nisi ex animi quia quam placeat! Quos, nihil cumque.</p>
                        </div>

                        <div className="flex flex-col items-center gap-2 ring ring-[var(--clr--neutral--100)] rounded px-3 w-fit py-8 shadow-sm">
                            <img src="newspaper-outline.svg" alt="icon" width={50} />
                            <h3 className="font-semibold text-lg text-[var(--clr--secondary--100)] ">100% Happy Customer</h3>
                            <p className="text-center text-sm text-gray-600">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Gorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat suscipit repudiandae iusto, sit corrupti non, eius sint laborum unde eligendi numquam nisi ex animi quia quam placeat! Quos, nihil cumque.</p>
                        </div>

                    </div>
                </section>

                <section className="space-y-10">

                    <div className="">
                        <h2 className="text-2xl font-semibold">What Our Clients Say</h2>
                        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nostrum voluptatum perferendis soluta!</p>
                    </div>

                    <div className="grid gap-10 lg:grid-cols-3">

                        <div className="ring ring-[var(--clr--neutral--100)] shadow-sm p-6 space-y-3 ">
                            <div className="flex gap-3">
                                <img src="../user1.jpg" alt="avatar" className="w-[50px] h-[50px] rounded-full" />
                                <div>
                                    <h3 className="font-semibold">Johan Martin</h3>
                                    <p className="text-sm text-gray-500 italic">CEO</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis sunt, veniam repellat modi hic nostrum. Assumenda totam harum tempora aliquam aperiam eaque non esse temporibus saepe officiis. Ratione, sint quasi.</p>
                        </div>

                        <div className="ring ring-[var(--clr--neutral--100)] shadow-sm p-6 space-y-3 ">
                            <div className="flex gap-3">
                                <img src="../user2.jpg" alt="avatar" className="w-[50px] h-[50px] rounded-full" />
                                <div>
                                    <h3 className="font-semibold">David Hindeyin</h3>
                                    <p className="text-sm text-gray-500 italic">Entrepreneur</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis sunt, veniam repellat modi hic nostrum. Assumenda totam harum tempora aliquam aperiam eaque non esse temporibus saepe officiis. Ratione, sint quasi.</p>
                        </div>

                        <div className="ring ring-[var(--clr--neutral--100)] shadow-sm p-6 space-y-3 ">
                            <div className="flex gap-3">
                                <img src="../user3.jpg" alt="avatar" className="w-[50px] h-[50px] rounded-full" />
                                <div>
                                    <h3 className="font-semibold">Sam Altman</h3>
                                    <p className="text-sm text-gray-500 italic">CEO</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis sunt, veniam repellat modi hic nostrum. Assumenda totam harum tempora aliquam aperiam eaque non esse temporibus saepe officiis. Ratione, sint quasi.</p>
                        </div>

                        <div className="ring ring-[var(--clr--neutral--100)] shadow-sm p-6 space-y-3  lg:col-span-2 ">
                            <div className="flex gap-3">
                                <img src="../user4.jpg" alt="avatar" className="w-[50px] h-[50px] rounded-full" />
                                <div>
                                    <h3 className="font-semibold">Victoria Adams</h3>
                                    <p className="text-sm text-gray-500 italic">Sales Co-ordinator</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis sunt, veniam repellat modi hic nostrum. Assumenda totam harum tempora aliquam aperiam eaque non esse temporibus saepe officiis. Ratione, sint quasi.</p>
                        </div>

                        <div className="ring ring-[var(--clr--neutral--100)] shadow-sm p-6 space-y-3 ">
                            <div className="flex gap-3">
                                <img src="../user5.jpg" alt="avatar" className="w-[50px] h-[50px] rounded-full" />
                                <div>
                                    <h3 className="font-semibold">Kingsley Owusu</h3>
                                    <p className="text-sm text-gray-500 italic">Product Manager</p>
                                </div>
                            </div>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis sunt, veniam repellat modi hic nostrum. Assumenda totam harum tempora aliquam aperiam eaque non esse temporibus saepe officiis. Ratione, sint quasi.</p>
                        </div>
                        
                    </div>               

                </section>

                <section>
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
                </section>

            </div>
            
            <Footer />
            
        </div>
    )
}

export default AboutUs
