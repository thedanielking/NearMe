import { useState } from "react"
import { useBusiness } from "../context/BusinessContext";
import { Link } from "react-router-dom"

import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import ExitToAppOutlinedIcon from "@mui/icons-material/ExitToAppOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import LoginOutlinedIcon from "@mui/icons-material/LoginOutlined";

function Account() {
    const {user, setUser} = useBusiness();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = ()=>{
        setUser({})
    }
    return (
        <>
            { user.length > 0  ? (
            <div className="relative cursor-pointer">
              <div className="w-[40px] h-[40px] rounded-full overflow-hidden">
                <img src={user[0].avatar} alt="avatar" className="w-full h-full object-cover" onClick={()=> setIsOpen((prev)=> !prev) } />
              </div>
              {isOpen && <div className="absolute z-10 top-8 right-0 w-[250px] bg-white p-3 rounded-xl shadow-lg">
              <Link to={`/user/${user[0].id}`}>
              <div className="flex items-center gap-2 p-2 border-b border-b-gray-100">
                <DashboardOutlinedIcon />                
                <span>Dashboard</span>
              </div>
              </Link> 
              <div className="flex items-center gap-2 p-2" onClick={handleLogout}>
                <ExitToAppOutlinedIcon />
                <span>Logout</span>
              </div>
            </div>}
            </div>
            ) 
            : (
            <div className="relative cursor-pointer">  
              <AccountCircleOutlinedIcon fontSize="large" className="cursor-pointer" onClick={()=> setIsOpen((prev)=> !prev) } />
              {isOpen && <div className="absolute z-10 top-8 right-0 w-[250px] bg-white p-3 rounded-xl shadow-lg">
              <Link to="/login">
              <div className="flex items-center gap-2 p-2 border-b border-b-gray-100">
                <LoginOutlinedIcon />
                <span>Sign in</span>
              </div>
              </Link> 
              <Link to="/register">
              <div className="flex items-center gap-2 p-2 border-b border-b-gray-100">
                <LoginOutlinedIcon />
                <span>Sign up</span>
              </div>
              </Link>
              <div className="flex items-center gap-2 p-2">
                <LoginOutlinedIcon />
                <span>Forgot Password</span>
              </div>
            </div>
            }
          </div>
              )
          }
        </>
    )
}

export default Account
