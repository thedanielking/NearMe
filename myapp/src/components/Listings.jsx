import StarRating from "./StarRating"

function Listings({firm}) {
    return (
        <li className="flex bg-[var(--clr--neutral--100)] rounded w-full">
            <img src={firm.img} alt={firm.name} className=" w-30 h-40 object-cover " />
            <div className="flex flex-col justify-around px-3 flex-3">
                <div>
                    <h3 className="text-[var(--clr--secondary--100)] text-lg font-semibold ">{firm.name}</h3>
                    <p className="text-sm">{firm.description}</p>
                </div>
                <div className="flex justify-between items-center ">
                    <StarRating maxRating={5} defaultRating={firm.rating} size="16" />
                    <span className="bg-[var(--clr--primary--200)] text-white rounded-full w-fit py-1 px-4 text-sm">
                        {firm.distance || 12}km
                    </span>
                </div>
            </div>
        </li>
    )
}

export default Listings
