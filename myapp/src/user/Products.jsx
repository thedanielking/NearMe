import { Link, useParams } from "react-router-dom"
import NavBar from "./Components/NavBar"
import ProductTable from "./Components/ProductTable"
import SideBar from "./Components/SideBar"

function adminProductsPage() {
    const {id} = useParams();
    
    return (
        <div className="flex">
           <SideBar />
           <div className="flex-6">
            <NavBar />
            <div className="p-5 space-y-10 shadow-lg">
                <div className="flex items-center justify-between p-3">
                    <h2 className="text-lg text-[var(--clr--secondary--100)] font-semibold">Add New Business </h2>
                   <Link to={`/user/${id}/products/new`}>
                        <button className="ring ring-green-600 p-2 rounded text-green-600 font-semibold cursor-pointer transition-transform duration-200 ease-in-out shadow-md hover:shadow-lg hover:-translate-y-2">
                            Add New
                        </button>
                    </Link>
                </div>
                <ProductTable />
            </div>
           </div>
        </div>
    )
}

export default adminProductsPage
