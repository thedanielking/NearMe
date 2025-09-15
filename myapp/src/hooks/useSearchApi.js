import { useCallback, useState } from "react";


const BASE_URL = "http://localhost:8000";

export function useSearchApi(endpoint){

        const [data, setData] = useState([])
        const [isLoading, setIsLoading] = useState(false);

    
        const searchData = useCallback(async function searchData(value){
                try{
                    setIsLoading(true);
                    const res = await fetch(`${BASE_URL}${endpoint}`);
                    const data = await res.json();

                    const result = data.filter((item)=> 
                        item.name.toLowerCase().includes(value.toLowerCase())
                    )
                    value ? setData(result) : setData([]);
                    }catch(error){
                        console.error(error.message)
                    }finally{
                        setIsLoading(false);
                    }
         }, [endpoint])
        
    
    
    return { isLoading, data, searchData }
    
}