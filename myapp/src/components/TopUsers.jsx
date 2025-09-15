import User from "./User";
import Spinner from "./Spinner";
import useApi from "../hooks/useApi";




function TopUsers() {


    const {isLoading, data: users } = useApi("/businessUsers?isTop=true&_order=desc");

    return (
        <div className="px-5 lg:px-30">
            {isLoading ? <Spinner /> : (
            <div className="flex flex-col gap-5 lg:flex-row lg:gap-10">
                <div className="space-y-5 flex-4">
                    <h2 className="text-2xl font-semibold">Top User</h2>
                    <ul className="grid grid-cols-1 gap-5 lg:gap-10 md:grid-cols-2">
                        {users.map((user, i)=> 
                            <User key={i} user={user} />
                        )}
                    </ul>
                </div>

                <div  className="bg-[var(--clr--primary--200)] p-6 flex flex-col items-center justify-center flex-2 rounded">
                    <div className="flex flex-col items-center gap-20" >
                        <p className="text-white text-lg italic tracking-widest">By adding your business to NearMe, you increase your business reputation and increase its appearance on search results, making it more visible to potential customers.</p>
                        <button className="bg-white w-fit px-6 py-2 rounded-full flex items-center gap-2 text-lg md:px-8 md:py-2 cursor-pointer text-[var(--clr--primary--200)] font-semibold shadow transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                           <img src="/play-outline.svg" width={20} />
                            <span className="text-md">Add Business</span>
                        </button>
                    </div>
                </div>

            </div>
                )}
        </div>
    )
}

export default TopUsers
