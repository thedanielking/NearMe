import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import useApi from "../../hooks/useApi";
import { Link } from "react-router-dom";


function Widget({type}) {
    const {data: users} = useApi("/businessUsers")
    const {data: businesses} = useApi("/businesses")


    let data;
    let diff = 30;

    switch(type){
        case "users":
            data = {
                title: "USERS",
                link: <>
                        <Link to='/admin/users' className="hover:text-gray-400">
                            See Users
                        </Link>
                      </>,
                icon: <p className="bg-blue-300 text-[var(--clr--secondary--100)] rounded px-3 py-1">
                        <PeopleOutlineOutlinedIcon fontSize="" className="text-2xl" />
                      </p>,
                number: users.length,
            }
            break;
        case "businesses":
            data = {
                title: "BUSINESSES",
                link: <>
                        <Link to='/admin/products' className="hover:text-gray-400">
                            View Business
                        </Link>
                      </>,
                icon: <p className="bg-amber-400 text-amber-800 rounded px-3 py-1">
                        <ShoppingCartOutlinedIcon fontSize="" className="text-2xl" />
                     </p>,                       
                number: businesses.length
            }
            break;
        case "earnings":
            data = {
                title: "TOTAL EARNINGS",
                link: "See details",
                icon: <p className="bg-green-400 text-green-800 rounded px-3 py-1">
                        <AttachMoneyOutlinedIcon fontSize="" className="text-2xl"/>
                      </p>,
                number: "$200,000"
            }
            break;
        case "balance":
            data = {
                title: "BALANCE",
                link: "View in wallet",
                icon: <p className="bg-purple-400 text-purple-800  rounded px-3 py-1">
                        <AccountBalanceWalletOutlinedIcon fontSize="" className="text-2xl"  />
                     </p>,
                number: "$74,000"
            }
            break;
        default:
            break;    
    }

    return (
        <div className="flex flex-1 justify-between shadow-md px-3 py-5 ring ring-[var(--clr--neutral--100)]">

            <div className="flex flex-col gap-5">
                <span className="font-semibold text-lg text-[var(--clr--secondary--100)]">{data.title}</span>
                <span className="text-lg text-[var(--clr--secondary--100)]">
                    {data.number}
                </span>
                <span className="underline cursor-pointer text-gray-600">{data.link}</span>
            </div>

            <div className="flex flex-col justify-between items-center">
                <div className="flex items-center">
                    <KeyboardArrowUpOutlinedIcon />
                    {diff}%
                </div>
                {data.icon}
            </div>

        </div>
    )
}

export default Widget
