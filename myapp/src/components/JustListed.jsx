import Listings from "./Listings";
// import { useBusinessData } from "../hooks/useBusinessData";
// import { useBusiness } from "../context/BusinessContext";
import Spinner from "./Spinner";
import useApi from "../hooks/useApi";

function JustListed() {


    // const {isLoading, business} = useBusiness();
    const {data: business, isLoading } = useApi( "/businesses?_limit=8&isJustListed=true&_sort=rating&_order=desc")

    return (
        <div className="space-y-5 px-5 lg:px-30">
            <h2 className="text-2xl font-semibold">JustListed</h2>
            {isLoading ? <Spinner /> : (
            <ul className="grid grid-cols-1 place-items-center gap-10 md:grid-cols-2 lg:grid-cols-4 ">
                {business.map((firm, i)=> 
                    <Listings key={i} firm={firm} />                  
                )}
            </ul>
            )}
        </div>
    )
}

export default JustListed
