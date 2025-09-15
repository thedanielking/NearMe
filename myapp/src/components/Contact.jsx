import { useHandleButton } from "../hooks/useHandleButton"

function Contact() {

    const {uname, setName, email, setEmail, message, errors, setMessage, handleSubmit} = useHandleButton();

    return (
        <div className=" px-5 lg:px-40">
            <h2 className="font-bold text-lg md:text-xl">Contact Us</h2>
            <form className="grid gap-4 py-5 lg:px-10">                      
                <div className="flex flex-col md:flex-row md:justify-between gap-3">
                    <div className="flex flex-col gap-2 w-full">
                        <label className="font-bold" htmlFor="name">
                            Name
                            <span className="text-[var(--clr--primary--200)]">*</span>
                        </label>
                        <input type="text" placeholder="John Doe" className="ring ring-[var(--clr--neutral--200)] p-2 rounded text-gray-400" value={uname} onChange={(e)=>setName(e.target.value)} />
                        {errors && <span className="text-[var(--clr--primary--200)] italic text-sm">{errors.uname}</span>}
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                        <label className="font-bold" htmlFor="email">
                            Email
                            <span className="text-[var(--clr--primary--200)]">*</span>
                        </label>
                        <input type="text" placeholder="JohnDoe@gmail.com" className="ring ring-[var(--clr--neutral--200)] p-2 rounded text-gray-400" value={email} onChange={(e)=>setEmail(e.target.value)} />
                        {errors && <span className="text-[var(--clr--primary--200)] italic text-sm">{errors.email}</span>}
                    </div>
                </div>
                <div className="flex flex-col gap-2 w-full">
                    <label className="font-bold" htmlFor="message">
                        Message
                        <span className="text-[var(--clr--primary--200)]">*</span>
                    </label>
                    <textarea placeholder="Write here..." className="ring ring-[var(--clr--neutral--200)] p-2 rounded text-gray-400" value={message} onChange={(e)=> setMessage(e.target.value)}></textarea> 
                    {errors && <span className="text-[var(--clr--primary--200)] italic text-sm">{errors.message}</span>}
                </div>                       
                <button type="submit" className="bg-[var(--clr--secondary--100)] w-fit p-3 rounded text-white text-md shadow-md cursor-pointer hover:shadow-lg transition-all" onClick={handleSubmit} >
                    Send Message
                </button>
            </form>
        </div>
    )
}

export default Contact
