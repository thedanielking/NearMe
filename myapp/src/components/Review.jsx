import { useOutletContext } from "react-router-dom";
import { useHandleButton } from "../hooks/useHandleButton";
import StarRating from "./StarRating"
import Feedbacks from "./Feedbacks";
import ReviewBreakdown from "./ReviewBreakdown";


function Review() {
    const {currentBusiness} = useOutletContext();
    

    
    const {uname, setName, email, setEmail, message, setMessage, errors, setOnRating, handleReview} = useHandleButton();

    
    const {rating, review, id, reviewArray} = currentBusiness;
    
        
    return (
        <div className="space-y-10 px-5 lg:px-40">       

            <div className="flex flex-col gap-8 lg:flex-row">
                <div className="ring ring-[var(--clr--neutral--200)] p-3 space-y-5 rounded lg:w-1/2 lg:h-fit ">
                    <h2 className="text-lg font-semibold">Average Rating</h2>
                    <StarRating maxRating={5} defaultRating={rating} size={20} />

                    <ReviewBreakdown reviews={reviewArray} />
                </div>

                <div className="ring ring-[var(--clr--neutral--200)] p-3 space-y-5 rounded lg:w-1/2">
                    <h2 className="text-lg font-semibold">Submit your Review</h2>
                    <form className="grid gap-4">
                        <div>
                            <label className="font-bold" htmlFor="rate">
                                Add your Rating 
                                <span className="text-[var(--clr--primary--200)]">*</span>
                            </label>
                            <StarRating maxRating={5} size={30} setOnRating={setOnRating}  />
                            {errors && <span className="text-[var(--clr--primary--200)] italic text-sm">{errors.rating}</span>}
                        </div>                        
                        <div className="flex flex-col md:flex-row md:justify-between gap-3">
                            <div className="flex flex-col gap-2 w-full">
                                <label className="font-bold" htmlFor="name">
                                    Name
                                    <span className="text-[var(--clr--primary--200)]">*</span>
                                </label>
                                <input type="text" placeholder="John Doe" className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400" value={uname} onChange={(e)=>setName(e.target.value)} />
                                {errors && <span className="text-[var(--clr--primary--200)] italic text-sm">{errors.uname}</span>}
                            </div>
                            <div className="flex flex-col gap-2 w-full">
                                <label className="font-bold" htmlFor="email">
                                    Email
                                    <span className="text-[var(--clr--primary--200)]">*</span>
                                </label>
                                <input type="text" placeholder="JohnDoe@gmail.com" className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400" value={email} onChange={(e)=>setEmail(e.target.value)} />
                                {errors && <span className="text-[var(--clr--primary--200)] italic text-sm">{errors.email}</span>}
                            </div>
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                            <label className="font-bold" htmlFor="message">
                                Message
                                <span className="text-[var(--clr--primary--200)]">*</span>
                            </label>
                            <textarea placeholder="Write here..." className="ring ring-[var(--clr--neutral--200)] p-2 rounded placeholder:text-gray-400" value={message} onChange={(e)=> setMessage(e.target.value)}></textarea> 
                            {errors && <span className="text-[var(--clr--primary--200)] italic text-sm">{errors.message}</span>}
                        </div>                       
                        <button type="submit" className="bg-[var(--clr--secondary--100)] w-fit p-3 rounded text-white text-md shadow-md cursor-pointer hover:shadow-lg transition-all" onClick={(e)=> handleReview(e,rating, review, id)} >
                            Submit Review
                        </button>
                    </form>
                </div>
            </div>

            <Feedbacks currentBusiness={currentBusiness} />
            
        </div>
    )
}

export default Review
