import { Link } from "react-router-dom"
import ReorderOutlinedIcon from "@mui/icons-material/ReorderOutlined";

import Search from "./Search"
import { useState } from "react"
import NavBar from "./NavBar";
import Account from "./Account";



function Header() {

  
  const [openNav, setOpenNav] = useState(false);
  

  const handleNav = ()=>{
    setOpenNav((value)=> !value)
  }


    return (
        <header className="flex justify-between items-center px-3 py-3 ">

          <div className="flex items-center gap-2">            
            <ReorderOutlinedIcon className="cursor-pointer" onClick={handleNav} />
            <NavBar openNav={openNav} handleNav={handleNav} />
            <Link className="font-extrabold tracking-widest text-2xl italic text-[var(--clr--primary--200)]" to="/">NearMe</Link> 
          </div>

          <Search />

          <Account />
            
        </header>
    )
}

export default Header
