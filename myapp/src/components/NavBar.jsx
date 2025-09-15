import { Link } from "react-router-dom"
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import ContactSupportOutlinedIcon from "@mui/icons-material/ContactSupportOutlined";


function NavBar({openNav, handleNav}) {
    return (
        <div className={`bg-[black]/50 fixed w-screen h-screen z-10000 top-0 left-0 transform transition-transform duration-200 ease-in-out 
              ${openNav ? "translate-x-0": "-translate-x-full"} `
              }>
                <div className={`w-1/2 lg:w-1/5 bg-white h-screen p-3 space-y-10 delay-200 transition-transform duration-200 transform 
                  ${openNav ? "translate-x-0 ease-in": "-translate-x-full ease-out"}`} 
                  onClick={handleNav}>
                  <CloseOutlinedIcon fontSize="" className="text-black ring  font-extrabold mt-3 cursor-pointer hover:text-[var(--clr--primary--200)] text-3xl lg:text-4xl" />
                  <ul className="flex flex-col gap-20">

                    <Link to="/">
                      <div className="flex gap-2 items-end cursor-pointer hover:bg-gray-50 p-3 rounded transition-all duration-200 ease-in hover:translate-x-2">
                      <HomeOutlinedIcon fontSize="" className="text-[var(--clr--secondary--100)] text-3xl lg:text-4xl" />
                      <li className="text-[var(--clr--secondary--100)] text-lg lg:text-2xl ">Home</li>
                    </div>
                    </Link>

                    <Link to="/explore">
                    <div className="flex gap-2 items-end cursor-pointer hover:bg-gray-50 p-3 rounded transition-all duration-200 ease-in hover:translate-x-2">
                      <ExploreOutlinedIcon fontSize="" className="text-[var(--clr--secondary--100)] text-3xl lg:text-4xl" />
                      <li className="text-[var(--clr--secondary--100)] text-lg lg:text-2xl">Explore</li>
                    </div>
                    </Link>
                    
                    <Link to="/aboutUs">
                    <div className="flex gap-2 items-end cursor-pointer hover:bg-gray-50 p-3 rounded transition-all duration-200 ease-in hover:translate-x-2">
                      <GroupsOutlinedIcon fontSize="" className="text-[var(--clr--secondary--100)] text-3xl lg:text-4xl" />
                      <li className="text-[var(--clr--secondary--100)] text-lg lg:text-2xl">About</li>
                    </div>
                    </Link>

                    <Link to="/contactUs">
                    <div className="flex gap-2 items-end cursor-pointer hover:bg-gray-50 p-3 rounded transition-all duration-200 ease-in hover:translate-x-2">                     
                      <ContactSupportOutlinedIcon fontSize="" className="text-[var(--clr--secondary--100)] text-3xl lg:text-4xl" />
                      <li className="text-[var(--clr--secondary--100)] text-lg lg:text-2xl">Contact</li>
                    </div>
                    </Link>

                  </ul>
                </div>
              </div>
    )
}

export default NavBar
