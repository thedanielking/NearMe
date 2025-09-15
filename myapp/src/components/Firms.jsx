import { Link } from "react-router-dom";
import Socials from "./Socials";
import StarRating from "./StarRating";

export function Firms({firm}){

    const {name, img, likes, distance, review, rating, address, description, id,} = firm;


    return (
    <li className="rounded overflow-hidden transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-md">
        <Link to={`/${id}`}>
            <div className="relative space-y-2">
                <img src={`.${img}`} className=" h-60 w-120 lg:w-200 object-cover rounded-lg"  />
                <span className="absolute z-5 right-2 top-4 flex flex-col items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="ionicon" viewBox="0 0 512 512" width={25}><path d="M352.92 80C288 80 256 144 256 144s-32-64-96.92-64c-52.76 0-94.54 44.14-95.08 96.81-1.1 109.33 86.73 187.08 183 252.42a16 16 0 0018 0c96.26-65.34 184.09-143.09 183-252.42-.54-52.67-42.32-96.81-95.08-96.81z" fill="none" stroke="var(--clr--primary--100)" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/></svg>
                    <p className="text-[var(--clr--neutral--100)] text-sm">{likes || 300}</p>
                </span>
                <span className="absolute z-5 bottom-4 right-2 bg-[var(--clr--primary--200)] text-white py-1 px-6 rounded-full text-sm">
                    {distance || 12}km
                </span>
        </div>
        <div className="space-y-3 p-2" >
            <div className="flex justify-between">
                <StarRating maxRating={5} defaultRating={rating} review={`(${review} review)`} size={15} />
                <Socials />
            </div>
            <div className="space-y-1">
                <h3 className="text-[var(--clr--secondary--100)] text-lg font-semibold">
                {name}
                </h3>
                <div className="flex items-center " >
                    <img src="/location-outline.svg" width={17}/>
                    <p className="text-sm">{address || "86 East Pine Street, Rivers Nigeria."}</p>
                </div>
            </div>
            <p className="text-sm">{description}</p>
        </div>
      </Link>
    </li>
    )
}