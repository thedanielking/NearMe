import { useCallback, useEffect, useState } from "react";
import { useBusiness } from "../context/BusinessContext";
import { useNavigate } from "react-router-dom";


const BASE_URL = "http://localhost:8000";



export default function useApi(endpoint){
    const navigate = useNavigate();
    
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState([]);
    const [currentBusiness, setCurrentBusiness] = useState({});

    const {setUser} = useBusiness();
    

    const fetchData = useCallback(()=>{
       try{
        setIsLoading(true)
        fetch(`${BASE_URL}${endpoint}`)
        .then((res)=> {
            if(!res.ok) throw new Error("Fetch was unsuccessful!")
            return res.json();        
        })
        .then((data)=> {
            setData(data)
            setIsLoading(false);
        })
       } 
       catch(e){
        setError(e.message)
        setIsLoading(false)
       }
       finally{
        setIsLoading(false)
        setError([])
       }       
    }, [endpoint])

    useEffect(()=>{
        fetchData();
    }, [fetchData]);


    const getBusiness = useCallback(async function getBusiness(id){
        try{
            setIsLoading(true);
            const res = await fetch(`${BASE_URL}${endpoint}/${id}`);
            const data = await res.json();
            setCurrentBusiness(data)
            }catch(error){
                console.error(error.message)
            }finally{
                setIsLoading(false);
            }
     }, [endpoint])


     const addUser = useCallback(async (newUser) => {
            const res = await fetch(`${BASE_URL}${endpoint}`, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(newUser)
            })
            if(!res.ok) throw new Error("something went wrong with adding user!")
          }, [endpoint])


     const addProduct = useCallback(async (newUser) => {
            const res = await fetch(`${BASE_URL}${endpoint}`, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(newUser)
            })
            if(!res.ok) throw new Error("something went wrong with adding product!")
          }, [endpoint])


     const editUser = useCallback(async (newUser) => {
            const res = await fetch(`${BASE_URL}${endpoint}`, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(newUser)
            })
            if(!res.ok) throw new Error("something went wrong with editing user!")
          }, [endpoint])


     const editProduct = useCallback(async (newProduct) => {
            const res = await fetch(`${BASE_URL}${endpoint}`, {
                method: "PUT",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(newProduct)
            })
            if(!res.ok) throw new Error("something went wrong with editing product!")
          }, [endpoint])

    const deleteUser = useCallback(async (id) => {
            const res = await fetch(`${BASE_URL}${endpoint}/${id}`, {
                method: "DELETE",
                headers: {"Content-Type": "application/json"},
            })
            if(!res.ok) throw new Error("FAILED TO DELETE USER !")
          }, [endpoint])      

    
     const loginUser  = useCallback(async (user)=>{
        const res = await fetch(`${BASE_URL}/businessUsers?name=${user.name}&email=${user.email}`)
        const result = await res.json();

        if(!res.ok) throw new Error("something went wrong with signing in user!")
        if(result.length > 0){
            if(result[0].role === "admin"){
                navigate("/admin", {replace: true})
            }else{
                setUser(result);
                navigate("/", {replace: true});
            }
        }     
          
     },[setUser, navigate])  
     
     
     const updateReview = useCallback(async (id, updates) => {
         const res = await fetch(`${BASE_URL}${endpoint}/${id}`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(updates)
        })
        if(!res.ok) throw new Error("something went wrong with updating review!")
         }, [endpoint]) 

     const updateReviewArray = useCallback(async (id, updates) => {
         const res = await fetch(`${BASE_URL}${endpoint}/${id}`)
         const business = await res.json();

        //  ensures reviewArray exists.
         const currentReviews = business.reviewArray || [];

        //  generating a review id
        const maxId = currentReviews.length > 0
        ? Math.max(...currentReviews.map(r => r.reviewId || 0))
        : 0;
        const reviewWithId = {reviewId: maxId + 1, ...updates};
        
        //appending the review
        const updatedReviews = [...currentReviews, reviewWithId];

        const updatedRes = await fetch(`${BASE_URL}${endpoint}/${id}`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({reviewArray: updatedReviews})
        })


        if(!updatedRes.ok) throw new Error("something went wrong with updating reviewArray!")
         }, [endpoint]) 


    return {data, isLoading, error, getBusiness, currentBusiness, addUser, editUser, addProduct, editProduct, loginUser, deleteUser, updateReview, updateReviewArray  }
}