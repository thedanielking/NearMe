import { createContext, useContext, useState } from "react";

const BusinessContext = createContext();

function BusinessProvider({children}){
    const [user, setUser] = useState({});
  

   return (
    <BusinessContext.Provider value={{
        user,
        setUser,
    }}>
        {children}
    </BusinessContext.Provider>
   )


}




function useBusiness(){
    const context = useContext(BusinessContext);
    if(context === undefined) throw new Error("Business Context was used somewhere else!")
    return context;    
}


export {BusinessProvider, useBusiness}









