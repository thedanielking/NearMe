import StarRating from "./StarRating"


function Business({firm}) {
    return (
        <li className="shadow cursor-pointer relative rounded w-full px-3 py-6 space-y-4 transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-md">
            <div className="flex flex-col gap-3">
                <img src={firm.img} alt={firm.name} className="rounded-full w-[140px] h-[140px] m-auto" />
                <h3 className="text-center text-[var(--clr--secondary--100)] text-lg font-semibold ">{firm.name}</h3>
                <span className="absolute z-5 right-3 top-3 flex flex-col items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="ionicon" viewBox="0 0 512 512" width={25}><path d="M352.92 80C288 80 256 144 256 144s-32-64-96.92-64c-52.76 0-94.54 44.14-95.08 96.81-1.1 109.33 86.73 187.08 183 252.42a16 16 0 0018 0c96.26-65.34 184.09-143.09 183-252.42-.54-52.67-42.32-96.81-95.08-96.81z" fill="none" stroke="var(--clr--primary--100)" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/></svg>
                    <p className="text-[var(--clr--neutral--300)]">{firm.likes || 30}</p>
                </span>
            </div>
            
            <div className="flex justify-between items-center w-full">
                <div>
                    <StarRating maxRating={5} defaultRating={firm.rating} size="15" showRating = "false"  />
                    <p className="text-[var(--clr--neutral--300)] text-sm">({firm.review} review)</p>
                </div>
                <span className="text-sm">
                    {firm.distance || 1}km
                </span>
            </div>
        </li>
    )
}

export default Business
