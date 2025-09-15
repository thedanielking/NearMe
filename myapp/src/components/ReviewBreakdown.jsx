function ReviewBreakdown({reviews}) {

    if(!reviews || reviews.length === 0){
        return <p className="text-gray-500">No reviews yet.</p>
    }

    const totalReviews = reviews.length;

    //counting reviews per rating(rounding rating to nearest integer)
    const ratingCounts = [1,2,3,4,5].reduce((acc, rating)=> {
        acc[rating] = reviews.filter(r => Math.round(r.OwnerRating) === rating).length;
        return acc; 
    }, {});

    return (
        <div className="space-y-2">
            {[5,4,3,2,1].map(rating => {
                const count = ratingCounts[rating] || 0;
                const percentage = (count /totalReviews) * 100;

                return (
                    <div key={rating} className="flex items-center gap-3">
                        <span>{rating}</span>
                        <progress className="" value={count} max={10}></progress>
                        <span>{percentage.toFixed(1)}%</span>
                    </div>
                )
            })}            
        </div>
    )
}

export default ReviewBreakdown
