import { NavLink } from "react-router-dom"



function ShopNav() {
    return (
         <nav className="">
                <ul className="flex items-center justify-evenly p-1 text-xl  lg:gap-2 shadow-sm ">
                    <li >
                        <NavLink to="Shop-profile" className="py-1 px-4 text-lg"  >
                            Profile
                        </NavLink>
                    </li>
                    <li  >
                        <NavLink to="Shop-review" className="py-1 px-4 text-lg" >
                            Review
                        </NavLink>
                    </li>
                    <li  >
                        <NavLink to="Shop-contact" className="py-1 px-4 text-lg" >
                            Contact
                        </NavLink>
                    </li>
                </ul>
                
            </nav>
    )
}

export default ShopNav
