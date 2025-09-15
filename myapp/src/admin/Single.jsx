import { Link, useParams } from "react-router-dom"
import useApi from "../hooks/useApi"
import NavBar from "./Components/NavBar"
import SideBar from "./Components/SideBar"
import Spinner from "../components/Spinner";
import Chart from "./Components/Chart";
import List from "./Components/list";


function Single() {
    const {id} = useParams();
    const {data: user,} = useApi(`/businessUsers?id=${id}`)
    const {data: business,} = useApi(`/businesses?ownerId=${id}`)
    
    if(user.length < 1) return <Spinner />
    const [{name, avatar, followers, suspended, role, email, }] = user


    return (
        <div className="flex">

           <SideBar />

           <div className="flex-6 ">

            <NavBar />
            <div className="space-y-5">
                <div className="flex flex-col p-4 gap-5  lg:flex-row">

                    <div className="relative shadow-md p-3 space-y-3 lg:flex-1 ">
                        <h2 className="text-2xl text-[var(--clr--secondary--100)] font-semibold">Information</h2>
                        <Link to="edit">
                        <span className="absolute top-0 right-5 bg-[var(--clr--secondary--100)] py-2 px-6 text-white rounded cursor-pointer hover:opacity-90">Edit</span>
                        </Link>
                        <div className="flex gap-3">
                            <img src={`/${avatar}`} alt={name} className="rounded-full w-[150px] h-[150px] object-cover lg:w-[200px] lg:h-[200px]" />
                            <div className="space-y-2">
                                <h3 className="text-lg font-semibold">{name}</h3>
                                <div>
                                    <span className="font-semibold mr-1">Email:</span>
                                    <span>{email}</span>
                                </div>
                                <div>
                                    <span className="font-semibold mr-1">Role:</span>
                                    <span >{role}</span>
                                </div>
                                <div>
                                    <span className="font-semibold mr-1">Followers:</span>
                                    <span>{followers}</span>
                                </div>
                                <div>
                                    <span className="font-semibold mr-1">Status:</span>
                                    <span className={suspended ? `text-red-600 bg-red-200 p-2 `: `text-green-600 bg-green-300 p-2 `}>{suspended ? "Suspended" : "Active"}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="shadow-md p-3 lg:flex-2">
                        <Chart title={`${name}'s Transactions (Last 6 months)`} aspect={3/1} />
                    </div>
                </div>

                <div className="space-y-3 mt-50 p-5 shadow-md lg:mt-10">
                        <h2 className="text-lg text-[var(--clr--secondary--100)] font-semibold">{name}'s Business Transactions</h2>
                        <List rows={business} edit={"Edit Business"} />                        
                </div>
            </div>

           </div>
        </div>
    )
}

export default Single
