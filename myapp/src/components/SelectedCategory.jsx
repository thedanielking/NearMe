import { useOutletContext, useParams } from "react-router-dom";
import useApi from "../hooks/useApi";
import { Firms } from "./Firms";
import Spinner from "./Spinner";

//using one component for all categories
function SelectedCategory() {
    const {filterBy} = useOutletContext();

    const {slug} = useParams(); //reading from url
    
    const {data: business, isLoading} = useApi(slug === "all" ? `/businesses`: `/businesses?categorySlug=${slug}`)


    let sortedBusiness;
    if(filterBy === "none") sortedBusiness = business; 
    
    if(filterBy === "likes") sortedBusiness = [...business].sort((a,b)=> b.likes -a.likes) 
        
    if(filterBy === "reviews") sortedBusiness = [...business].sort((a,b)=> b.review - a.review) 
            
    if(filterBy === "distance") sortedBusiness = [...business].sort((a,b)=> a.distance -b.distance)
    
    
    
    
    
    if(isLoading) return <Spinner />
    return (
        <div className="space-y-3">
            <h2 className="font-bold text-xl md:text-2xl capitalize">{slug} Category</h2>
            <ul className="grid grid-cols-1 place-items-center  gap-10 md:grid-cols-2 lg:grid-cols-4">
                {sortedBusiness.map((firm, i)=> <Firms key={i} firm={firm}/> )
                   
                }
            </ul>
        </div>
    )
}

export default SelectedCategory
