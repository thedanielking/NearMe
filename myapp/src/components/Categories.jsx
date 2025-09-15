import { Link } from "react-router-dom"
import HealthAndSafetyOutlinedIcon from "@mui/icons-material/HealthAndSafetyOutlined"
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined"
import ComputerOutlinedIcon from "@mui/icons-material/ComputerOutlined"
import CheckroomOutlinedIcon from "@mui/icons-material/CheckroomOutlined"
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined"

function Categories() {
    return (
        <div className="md:flex md:justify-between grid grid-cols-2 gap-4 py-10">

            <Link to="all">
            <div className="flex flex-col items-center gap-2 cursor-pointer">
                <div className=" rounded-full p-2 shadow-md transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg">
                    <CategoryOutlinedIcon fontSize="large" className="text-[var(--clr--secondary--100)]" />
                </div>
                <p>All</p>
            </div>
            </Link>

            <Link to="restaurants">
            <div className="flex flex-col items-center gap-2 cursor-pointer">
                <div className=" rounded-full p-2 shadow-md transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg">
                    <RestaurantOutlinedIcon fontSize="large" className="text-amber-600" />
                </div>
                <p>Restarants</p>
            </div>
            </Link> 

            <Link to="tech">
            <div className="flex flex-col items-center gap-2 cursor-pointer">
                <div className=" rounded-full p-2 shadow-md transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg">
                    <ComputerOutlinedIcon fontSize="large" className="" />
                </div>
                <p>Tech & IT</p>
            </div>
            </Link>

            <Link to="health">
            <div className="flex flex-col items-center gap-2 cursor-pointer">
                <div className=" rounded-full p-2 shadow-md transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg">
                    <HealthAndSafetyOutlinedIcon fontSize="large" className="text-green-600" />
                </div>
                <p>Health & Wellness</p>
            </div>
            </Link>

            <Link to="fashion">
            <div className="flex flex-col items-center gap-2 cursor-pointer">
                <div className=" rounded-full p-2 shadow-md transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-lg">
                    <CheckroomOutlinedIcon fontSize="large" className="text-pink-600" />
                </div>
                <p>Fashion & Beauty</p>
            </div>
            </Link>

        </div>
    )
}

export default Categories
