import { useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";
import Header from "../components/Header";
import ShopNav from "../components/ShopNav";

import Footer from "../components/Footer";
import StarRating from "../components/StarRating";
import { Firms } from "../components/Firms";
import Spinner from "../components/Spinner";
import useApi from "../hooks/useApi";

import CallOutlinedIcon from "@mui/icons-material/CallOutlined";

function Shop() {

    const {id} = useParams();

    const {getBusiness, currentBusiness, isLoading, data: business} = useApi("/businesses");

    useEffect(function(){
        getBusiness(id)
    }, [id, getBusiness])

    const{description, name, img,  review, rating, } = currentBusiness;




    if(isLoading) return <Spinner />

    return (
        <div className="space-y-10">
           <Header />
            <div className="w-screen h-[300px] relative md:h-[600px]">
                    <img src={`.${img}`} alt={name} className="w-full h-full object-cover" />
                    <div className="absolute w-20 h-20 lg:h-40 lg:w-40 rounded-full overflow-hidden -bottom-10">
                        <img src={`.${img}`} alt={name} className="w-full h-full object-cover" />
                    </div>
            </div>
           <div className="space-y-4 p-2">
                <div className="flex justify-between">
                    <h1 className="font-semibold text-lg lg:text-xl">{name}</h1>
                    <div>
                        <StarRating maxRating={5} defaultRating={rating} size={16} />
                        <p>{`(${review} review)`}</p>
                    </div>
                </div>
                <p>{description}</p>
                <button className="bg-[var(--clr--secondary--100)] p-4 rounded text-white shadow-lg flex items-center gap-1 ">
                    <CallOutlinedIcon />
                    <span>Call now</span>
                </button>
            </div>

            <ShopNav />
            <Outlet context={{currentBusiness}} />

            <div className="space-y-5 px-5 lg:px-40">
                <h2 className="text-lg font-semibold">Others You May Be Interested In</h2>
                <ul className="grid grid-cols-1 place-items-center gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {business.map((firm, i)=> 
                        <Firms key={i} firm={firm}/>                   
                    )}
                </ul>
            </div>
            
            <Footer />



        </div>
    )
}




export default Shop
