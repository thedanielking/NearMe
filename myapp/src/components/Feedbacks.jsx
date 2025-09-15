import Spinner from "./Spinner";
import StarRating from "./StarRating";

function Feedbacks({currentBusiness}) {


    if(currentBusiness.reviewArray === undefined ) return;
   
    return (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold">Customer Feedbacks</h2>
            <div className="flex flex-col gap-3">
               {currentBusiness.reviewArray.map((item)=> 
                    <div key={item.reviewId} className="ring ring-gray-100 rounded-lg p-4 space-y-2">
                        <h3 className="text-md font-semibold">{item.OwnerName}</h3>
                        <StarRating maxRating={5} defaultRating={item.OwnerRating} size="15" />
                        <p className="text-md text-gray-400">{item.OwnerReview}</p>
                    </div>
              )}
            </div>
        </div>
    )
}

export default Feedbacks
