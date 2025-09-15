import StarRating from "./StarRating"

function PopupDetails({business}) {
    return (
        <div>
            <div className="flex items-center gap-2">
                <img src="./car.jpg" alt="Image" width={30} height={30} className="rounded-full" />
                <h4 className="text-xl">{business.name}</h4>
            </div>
            <p className="text-lg">{business.description}</p>
            <StarRating maxRating={5} defaultRating={business.rating} review={`${business.review} reviews`} size="20" fontSize="15" />
        </div>
    )
}

export default PopupDetails
