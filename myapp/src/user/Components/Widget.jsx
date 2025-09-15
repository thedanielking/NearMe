import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import useApi from "../../hooks/useApi";
import { Link, useParams } from "react-router-dom";


function Widget({type}) {

    const {id} = useParams();

    const {data: users} = useApi(`/businessUsers?id=${id}`)
    const {data: businesses} = useApi(`/businesses?ownerId=${id}`)



    let data;

    
    const fetchData= ()=>{
        const [{avatar, name}] = users;
        switch(type){
        case "users":
            data = {
                title: `WELCOME BACK👋!`,
                link: <>
                        <Link className="hover:text-gray-400" to={`/user/${id}/profile`}>
                        See profile
                        </Link>
                      </>,
                icon: <img src={avatar} alt="avatar" className="w-[40px] h-[40px] rounded-full" />,
                number: `${name}`,
                
            }
            break;
        case "businesses":
            data = {
                title: "BUSINESSES",
                link: <>
                        <Link className="hover:text-gray-400" to={`/user/${id}/products`}>
                        View Businesses
                        </Link>
                      </>,
                icon:<p className="bg-amber-400 text-amber-800 rounded px-3 py-1">
                        <ShoppingCartOutlinedIcon fontSize="" className="text-2xl" />
                     </p>,
                number: businesses.length,
                diff: 30,
            }
            break;
        case "earnings":
            data = {
                title: "TOTAL EARNINGS",
                link: "See details",
                icon: <p className="bg-green-400 text-green-800 rounded px-3 py-1">
                        <AttachMoneyOutlinedIcon fontSize="" className="text-2xl"/>
                      </p>,
                number: "$30,000",
                diff: 30,
            }
            break;
        case "balance":
            data = {
                title: "BALANCE",
                link: "View in wallet",
                icon: <p className="bg-purple-400 text-purple-800  rounded px-3 py-1">
                        <AccountBalanceWalletOutlinedIcon fontSize="" className="text-2xl"  />
                     </p>,
                number: "$9000",
                diff: 30,
            }
            break;
        default:
            break;    
    }}

    if(users.length < 1 ) return;
    fetchData();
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
                   {data.diff &&( 
                    <>
                    <KeyboardArrowUpOutlinedIcon />
                    {data.diff}%
                    </>
                    )}
                </div>
                {data.icon}
            </div>

        </div>
    )
}

export default Widget
