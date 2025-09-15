import useApi from "../hooks/useApi";
// import { useBusinessData } from "../hooks/useBusinessData"
import Business from "./Business";
import Spinner from "./Spinner";

function Recommended() {

    const {data: business, isLoading} = useApi("/businesses?_limit=10&recommended=true&_sort=rating&_order=desc")
    
    return (
        <div className="space-y-5 px-5 lg:px-30">
            <h2 className="text-2xl font-semibold">Recommended</h2>
            {isLoading ? <Spinner /> : (
                <ul className="grid grid-cols-1 place-items-center gap-10 md:grid-cols-2 lg:grid-cols-5">
                    {business.map((firm, i)=> 
                    <Business key={i} firm={firm} />                 
                    )}
                </ul>
                    )}
        </div>
    )
}

export default Recommended
