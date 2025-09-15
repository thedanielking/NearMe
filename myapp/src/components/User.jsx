function User({user}) {
    return (
        <li className="relative bg-gray-50 rounded-lg p-2">
            <div className="flex items-center gap-5 py-7 px-5 ">
                <img src={user.avatar} alt={user.name} className="w-[100px] h-[100px] rounded-full" />
                <div className="space-y-1">
                    <h3 className="text-lg font-semibold text-[var(--clr--secondary--100)]">{user.name}</h3>
                    <div className="flex gap-5">
                        <p className="text-sm text-gray-500">{user.followers} followers</p>
                        <p className="text-sm text-gray-500">{user.points} points</p>
                    </div>
                    <p className="text-sm">
                        {
                        user.info 
                        || "Lorem ipsum dolor sit amet consectetur adipisicing elit."
                        }
                    </p>
                </div>
            </div>

            <button className="absolute top-2 right-4 bg-[var(--clr--primary--200)] rounded-full text-white py-2 px-6 text-sm">
                Follow
            </button>
        </li>
    )
}



export default User
