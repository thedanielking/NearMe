import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined"

import { useState } from "react";
import { useSearchApi } from "../hooks/useSearchApi";
import { Firms } from "./Firms";

function Search() {
    const {searchData, data: businesses, isLoading} = useSearchApi("/businesses")

    const [showSearch, setShowSearch] = useState(false);
    const [query, setQuery] = useState("");

    const handleQuery = (value)=>{
        setQuery(value)
        searchData(value)
    }

    
    return (
        <>
            <div className="hidden lg:flex items-center border border-[var(--clr--neutral--300)] w-3/5 justify-between rounded-full px-4 py-2" onClick={()=> setShowSearch(true)}>
                Search here... 
                <SearchOutlinedIcon />
            </div>

            {showSearch && (
                <div className={`
                 fixed inset-0 z-10150 flex flex-col  overflow-y-scroll p-3 bg-white transition-all duration-600 ease-in-out transform 
                 ${showSearch ? 'opacity-100 translate-y-0': `opacity-0 -translate-y-1000` }                
                `}>
                    <div className="p-3 flex flex-row-reverse">
                        <div className=" flex items-center ring ring-[var(--clr--neutral--300)] w-3/5 m-auto justify-between rounded-full px-4">
                            <input type="text" 
                            autoFocus 
                            placeholder="Search Location or business" className="w-full outline-0 p-2 placeholder:text-gray-400"
                            value={query} onChange={(e)=> handleQuery(e.target.value)}  />
                            <SearchOutlinedIcon className="text-gray-500" />
                        </div>
                        <button className="text-2xl font-bold cursor-pointer" onClick={()=> setShowSearch(false)} >X</button>
                    </div>

                    <ul className={` px-20 py-20 lg:px-40 ${businesses.length > 0 && `grid grid-cols-1 place-items-center gap-4 md:grid-cols-2 lg:grid-cols-4`}`}>
                        {isLoading 
                         ? <p className="text-xl text-gray-400">Searching....</p>
                         : businesses.length > 0 ? businesses.map((firm, i)=> 
                            <Firms key={i} firm={firm} />
                        )
                         : query && businesses.length === 0 
                         ? <li className="flex flex-col items-center justify-center mt-10">
                            <SearchOutlinedIcon fontSize="large" />
                            <p className="text-2xl font-semibold">No results found.</p>
                            <p className="text-xl text-gray-400">We can't find any item matching your search.</p>
                         </li>
                         : !isLoading && query === "" 
                         && <li className="text-xl text-gray-400">Start typing to search...</li>
                        }
                    </ul>

                </div>
            )}
        </>
    )
}

export default Search
