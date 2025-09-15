import { useOutletContext } from "react-router-dom";
import { Firms } from "./Firms";
import Spinner from "./Spinner";

function Bookstores() {
    const {isLoading, sortedBusiness} = useOutletContext();
    

   if(isLoading) return <Spinner />
    return (
        <div className="space-y-3">
            {/* <h2 className="font-bold text-xl md:text-2xl">Others You May Be Interested In</h2> */}
            <ul className="grid grid-cols-1 place-items-center gap-4 md:grid-cols-2 lg:grid-cols-4">
                {sortedBusiness.filter(firm =>  firm.category === "bookstore").map((firm, i)=> <Firms key={i} firm={firm}/> )
                   
                }
            </ul>
        </div>
    )
}

export default Bookstores
