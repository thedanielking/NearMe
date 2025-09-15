import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import PaymentOutlinedIcon from "@mui/icons-material/PaymentOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useBusiness } from "../../context/BusinessContext";


function SideBar() {
    const {id} = useParams();
    const {setUser} = useBusiness();

    const navigate = useNavigate();

    const handleLogout = ()=>{
        setUser({})
        navigate("/", {replace: true})
    }

    return (
        <div className="min-h-screen flex-1 shadow-lg">
                <div>
                    <Link to="/">
                    <p className="text-2xl p-5 text-center text-[var(--clr--primary--200)] font-bold">NearMe.com</p>
                    </Link>
                    <hr className="border-gray-300"/>
                </div>
                <div className="px-3 py-10 flex flex-col justify-start h-full space-y-5">                    
                    <Link className="active:bg-gray-200" to={`/user/${id}`}>
                        <div className="flex items-center gap-2 py-4 px-2 hover:bg-gray-50 rounded transition-all duration-200 ease-in hover:translate-x-2 cursor-pointer active:bg-gray-300">
                            <DashboardOutlinedIcon className="text-[var(--clr--secondary--100)]" />
                            <span className="text-lg text-[var(--clr--secondary--100)]">Dashboard</span>
                        </div>
                    </Link>
                    <Link className="active:bg-gray-200" to={`/user/${id}/profile`}>
                        <div className="flex items-center gap-2 py-4 px-2 hover:bg-gray-50 rounded transition-all duration-200 ease-in hover:translate-x-2 cursor-pointer active:bg-gray-300">
                            <PeopleOutlineOutlinedIcon className="text-[var(--clr--secondary--100)]" />
                            <span className="text-lg text-[var(--clr--secondary--100)]">Profile</span>
                        </div>
                    </Link>
                    <Link className="active:bg-gray-200" to={`/user/${id}/products`}>
                        <div className="flex items-center gap-2 py-4 px-2 hover:bg-gray-50 rounded transition-all duration-200 ease-in hover:translate-x-2 cursor-pointer active:bg-gray-300">
                            <Inventory2OutlinedIcon className="text-[var(--clr--secondary--100)]" />
                            <span className="text-lg text-[var(--clr--secondary--100)]">Business</span>
                        </div>
                    </Link>
                    <div className="flex items-center gap-2 py-4 px-2 hover:bg-gray-50 rounded transition-all duration-200 ease-in hover:translate-x-2 cursor-pointer">
                        <HistoryOutlinedIcon className="text-[var(--clr--secondary--100)]" />
                        <span className="text-lg text-[var(--clr--secondary--100)]">History</span>
                    </div>
                    <div className="flex items-center gap-2 py-4 px-2 hover:bg-gray-50 rounded transition-all duration-200 ease-in hover:translate-x-2 cursor-pointer">
                        <PaymentOutlinedIcon className="text-[var(--clr--secondary--100)]" />
                        <span className="text-lg text-[var(--clr--secondary--100)]">Payments</span>
                    </div>
                    <div className="flex items-center gap-2 py-4 px-2 hover:bg-gray-50 rounded transition-all duration-200 ease-in hover:translate-x-2 cursor-pointer">
                        <SettingsOutlinedIcon className="text-[var(--clr--secondary--100)]" />
                        <span className="text-lg text-[var(--clr--secondary--100)]">Settings</span>
                    </div>
                    <div className="flex items-center gap-2 py-4 px-2 hover:bg-gray-50 rounded transition-all duration-200 ease-in hover:translate-x-2 cursor-pointer" onClick={handleLogout}>
                        <ExitToAppOutlinedIcon className="text-[var(--clr--secondary--100)]" />
                        <span className="text-lg text-[var(--clr--secondary--100)]">Logout</span>
                    </div>
                </div>
            </div>
    )
}

export default SideBar
