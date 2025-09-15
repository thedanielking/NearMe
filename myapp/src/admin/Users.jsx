import { Link } from "react-router-dom"
import Datatable from "./Components/Datatable"
import NavBar from "./Components/NavBar"
import SideBar from "./Components/SideBar"

function AdminUsersPage() {
    return (
        <div className="flex">
           <SideBar />
           <div className="flex-6">
            <NavBar />
            <div className="p-5 space-y-10">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg text-[var(--clr--secondary--100)] font-semibold">Add New User </h2>
                    <Link to="/admin/users/new">
                        <button className="ring ring-green-600 p-2 rounded text-green-600 font-semibold cursor-pointer transition-transform duration-200 ease-in-out shadow-md hover:shadow-lg hover:-translate-y-2">Add New</button>
                    </Link>
                </div>
                <Datatable />
            </div>
           </div>
        </div>
    )
}

export default AdminUsersPage
