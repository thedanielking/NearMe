import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import MessageOutlinedIcon from "@mui/icons-material/MessageOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";


function NavBar() {
    return (
        <div className="flex items-center justify-between p-3 gap-4 lg:px-5 ">
            

            <div className="flex ring ring-gray-200 p-3 rounded-full w-1/2 cursor-pointer">
                <input type="text" className="outline-0 w-full text-gray-600" placeholder="Search your Item" />
                <SearchOutlinedIcon className="text-gray-500" />
            </div>

            <div className="flex items-center gap-5">
                <div className="h-[40px] w-[40px] rounded-full flex items-center justify-center p-4 bg-[var(--clr--neutral--100)] relative cursor-pointer">
                    <MessageOutlinedIcon />
                    <span className="bg-[var(--clr--primary--200)] text-white text-sm p-1 rounded-full -top-2 left-6 w-[30px] h-[30px] flex items-center justify-center absolute">12</span>
                </div>
                <div className="h-[40px] w-[40px] rounded-full flex items-center justify-center p-4 bg-[var(--clr--neutral--100)] relative cursor-pointer">
                    <NotificationsOutlinedIcon />
                    <span className="bg-[var(--clr--primary--200)] text-white text-sm p-1 rounded-full -top-2 left-6 w-[30px] h-[30px] flex items-center justify-center absolute">3</span>
                </div>
                <div className="h-[40px] w-[40px] rounded-full flex items-center justify-center p-4 bg-[var(--clr--neutral--100)] cursor-pointer">
                    <SettingsOutlinedIcon />
                </div>
            </div>
        </div>
    )
}

export default NavBar
