import DriveFolderUploadOutlinedIcon from "@mui/icons-material/DriveFolderUploadOutlined"

import NavBar from "./Components/NavBar"
import SideBar from "./Components/SideBar"
import Form from "./Components/Form";
import { useState } from "react";
import { useParams } from "react-router-dom";
import useApi from "../hooks/useApi";

function New({inputs, title , name}) {
    const {id, productId} = useParams();
    let user;
    let business;
    const {data: users} = useApi(`/businessUsers?id=${id}`)
    const {data: businesses} = useApi(`/businesses?ownerId=${id}&id=${productId}`)
    const {editUser} = useApi(id ? `/businessUsers/${id}` : `/businessUsers`)
    const {editProduct} = useApi(id ? `/businesses/${productId}` : `/businesses`)
    const {addProduct} = useApi(`/businesses`)
    const {addUser} = useApi(`/businessUsers`)
    if(name === "users") user = users.at(0);
    if(name === "businesses") business = businesses.at(0);

    
   

    const [file, setFile] = useState("");

    const handleSubmit = (data)=>{
        let reformedData
        if(name === "users"){
            reformedData = {
                ...data, 
                name: data.firstName + " " + data.lastName , 
                avatar: `/../${file.name || user.avatar }`,
            }

            if(file.name || user.avatar ) {
            if(id) {
                editUser(reformedData)
            }else{
                addUser(reformedData)
            }
          }
        }
        if(name === "businesses"){
           reformedData = {...data, 
               img: `/../${file.name || business.img}`,
               ownerId: {productId}
           }
           if(file.name || business.img ) {
            if(id) {
                editProduct(reformedData)
            }else{
                addProduct(reformedData)       
            }
        }
        }   
        
        
    }


    
    return (
       <div className="flex">
           <SideBar />
           <div className="flex-6">
            <NavBar />

            <div className="p-5 space-y-5">
                <h2 className="text-2xl font-semibold text-[var(--clr--secondary--100)]">{title}</h2>

                <div className="ring ring-gray-300 rounded shadow-md p-3 flex flex-col gap-5 lg:flex-row items-center">
                    
                    <div className="flex-3">
                        <div className={`ring ring-gray-300 w-[100px] h-[150px] rounded-full flex items-center justify-center overflow-hidden m-auto p-2 lg:w-2/5 lg:h-2/5 ${file || user || business ? `ring-green-300`: `ring-red-300`}`}>
                            <img src={
                                file ? URL.createObjectURL(file) 
                                : user? `/../${user.avatar}`
                                : business ? `/../${business.img}` 
                                : `/./defaultperson.png`
                            } 
                                className="w-full object-cover" alt="default Picture" />
                        </div>
                        <div className="flex items-center justify-center gap-1 mt-3">
                            <label htmlFor="file">
                                Image <DriveFolderUploadOutlinedIcon />: 
                            </label>
                            <input type="file" onChange={(e)=> setFile(e.target.files[0])} className="ring rounded ring-gray-300 cursor-pointer" />
                        </div>
                    </div>

                    <Form inputs={inputs} onSubmit={handleSubmit} content={user ||business} />
                </div>
            </div>

           </div>
        </div>
    )
}

export default New

