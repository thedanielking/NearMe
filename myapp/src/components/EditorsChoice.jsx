import { Firms } from "./Firms"
// import { useBusiness } from "../context/BusinessContext";
import Spinner from "./Spinner";
import useApi from "../hooks/useApi";


function EditorsChoice() {

    // const {isLoading, business} = useBusiness();
    const {data: business, isLoading } = useApi("/businesses?editorsChoice=true&_sort=rating&_order=desc")

    return (
        <div className="space-y-5 px-5 lg:px-30">
            <h2 className="text-2xl font-semibold">Editor's Choice</h2>
            {isLoading ? <Spinner /> : (
            <ul className="grid grid-cols-1 gap-8 place-items-center md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
                {business.map((firm, i)=> 
                   <Firms key={i} firm={firm}/>                   
                )}
            </ul>
            )}
        </div>
    )
}



export default EditorsChoice
